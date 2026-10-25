function resumedDescendantHandles(child, callingParentSessionId) {
  const hostParentSessionId = child.parent?.parentSessionId;
  if (hostParentSessionId === void 0 || hostParentSessionId === callingParentSessionId) {
    return {};
  }
  return {
    resumedDescendant: {
      get parentSessionId() {
        return child.parent?.parentSessionId ?? hostParentSessionId;
      },
      taskLineage: () => ({
        parentRequestId: child.lastTurnModel?.parentRequestId ?? child.parent?.parentSessionId ?? hostParentSessionId
      })
    }
  };
}
function hostedChildTranscriptWriter(child, subagentTranscripts) {
  if (child.subagentTranscriptWriter !== void 0) {
    return {
      transcriptWriter: child.subagentTranscriptWriter
    };
  }
  const hostParentSessionId = child.parent?.parentSessionId;
  if (hostParentSessionId === void 0) {
    return {};
  }
  const projectDir = resolveSubagentTranscriptsProjectDir(subagentTranscripts, hostParentSessionId);
  if (projectDir === void 0) {
    return {};
  }
  const transcriptWriter = createSubagentTranscriptWriter({
    spec: {
      projectDir
    },
    conversationId: child.sessionId,
    parentConversationId: hostParentSessionId,
    blobStore: child.store.getBlobStore()
  });
  if (transcriptWriter === void 0) {
    return {};
  }
  child.subagentTranscriptWriter = transcriptWriter;
  return {
    transcriptWriter
  };
}
function resolveSubagentTranscriptsProjectDir(subagentTranscripts, sessionId) {
  if (subagentTranscripts === void 0) {
    return void 0;
  }
  const projectDir = subagentTranscripts.projectDir;
  if (typeof projectDir === "string") {
    return projectDir || void 0;
  }
  try {
    return projectDir({
      sessionId
    }) || void 0;
  } catch {
    return void 0;
  }
}
var init_session_wiring = __esm({
  "../agent-host/dist/factory/session-wiring.js"() {
    "use strict";

    init_dist8();
    init_dist5();
    init_dist2();
    init_agent_host_pb();
    init_agent_pb();
    init_request_context_exec_pb();
    init_requested_model_pb();
    init_background_task_completion();
    init_background_work_registry2();
    init_client_replace_re2js();
    init_gateway_request_lifecycle();
    init_hosted_child_lineage();
    init_hosted_child_last_turn_model();
    init_hosted_child_smart_auto();
    init_hosted_child_request_context();
    init_overlay_from_request_context();
    init_request_context_overlay_pull();
    init_request_context_from_action();
    init_request_context_decoration();
    init_resolve_host_owned_request_context();
    init_session_runner();
    init_store();
    init_subagent_transcript_writer();
    init_subagent_background_await();
    init_subagent_host_adapter();
    init_subagent_interaction_policy();
    init_action_adapters();
    init_background_work_watchers();
    init_goal_continuation2();
    init_goal_revision();
    init_goal_tokens();
    init_interaction_listener2();
    init_interaction_registry();
    init_proto_clone();
    init_session_event_log();
    init_session_list_helpers();
    init_turn_lifecycle_watchers();
    init_turn_queue();
    init_blob_read_source();
    init_persisted_subagent_progress();
  }
});
function createForwardingAgentEventTracker() {
  let sink;
  let bound = false;
  let buffered = [];
  let boundCtx = createContext();
  const deliver = (ctx, methodName, optionsJson, clientReportedAtMs) => {
    if (sink === void 0) {
      agentEventOutcomes.increment(ctx, 1, {
        outcome: "no_sink",
        method: methodName
      });
      return "declined";
    }
    try {
      const taken = sink.emit(methodName, optionsJson, clientReportedAtMs);
      agentEventOutcomes.increment(ctx, 1, {
        outcome: taken ? "forwarded" : "sink_declined",
        method: methodName
      });
      return taken ? "forwarded" : "declined";
    } catch (error3) {
      agentEventOutcomes.increment(ctx, 1, {
        outcome: "sink_threw",
        method: methodName
      });
      logger136.debug(ctx, "Local loop agent event sink threw; event dropped", {
        methodName,
        error: errorMessage(error3)
      });
      return "dropped";
    }
  };
  const serialize = (ctx, methodName, options2) => {
    const optionsJson = serializeAgentEventOptions(methodName, options2, field2 => agentEventFieldTruncated.increment(ctx, 1, {
      method: methodName,
      field: field2
    }));
    if (optionsJson === void 0) {
      agentEventOutcomes.increment(ctx, 1, {
        outcome: "oversized",
        method: methodName
      });
    }
    return optionsJson;
  };
  const forward = (ctx, methodName, options2) => {
    const clientReportedAtMs = Date.now();
    const optionsJson = serialize(ctx, methodName, options2);
    if (optionsJson === void 0) {
      return;
    }
    if (!bound) {
      if (buffered !== void 0 && buffered.length < MAX_BUFFERED_EVENTS) {
        buffered.push({
          ctx,
          methodName,
          optionsJson,
          clientReportedAtMs
        });
      } else {
        agentEventOutcomes.increment(ctx, 1, {
          outcome: "buffer_full",
          method: methodName
        });
      }
      return;
    }
    deliver(ctx, methodName, optionsJson, clientReportedAtMs);
  };
  const forwardOrDecline = (methodName, options2) => {
    if (!bound) {
      return "declined";
    }
    const clientReportedAtMs = Date.now();
    const optionsJson = serialize(boundCtx, methodName, options2);
    if (optionsJson === void 0) {
      return "dropped";
    }
    return deliver(boundCtx, methodName, optionsJson, clientReportedAtMs);
  };
  const tracker = {
    trackUnfinishedTodos: (ctx, options2) => forward(ctx, "trackUnfinishedTodos", options2),
    trackUnfinishedTodosWhenCreatedTodos: (ctx, options2) => forward(ctx, "trackUnfinishedTodosWhenCreatedTodos", options2),
    trackUnfinishedTodosWhenHadUnfinishedTodosAtStart: (ctx, options2) => forward(ctx, "trackUnfinishedTodosWhenHadUnfinishedTodosAtStart", options2),
    trackSummarizationTriggered: (ctx, options2) => forward(ctx, "trackSummarizationTriggered", options2),
    trackSummaryLifecycle: () => {},
    trackPromptTokens: (ctx, options2) => forward(ctx, "trackPromptTokens", options2),
    trackNumberOfToolCalls: (ctx, options2) => forward(ctx, "trackNumberOfToolCalls", options2),
    trackToolCallStarted: (ctx, options2) => forward(ctx, "trackToolCallStarted", options2),
    trackToolCallResult: (ctx, options2) => forward(ctx, "trackToolCallResult", options2),
    trackComputerUseExecution: (ctx, options2) => forward(ctx, "trackComputerUseExecution", options2),
    trackRecordScreenExecution: (ctx, options2) => forward(ctx, "trackRecordScreenExecution", options2),
    trackLoopDetected: (ctx, options2) => forward(ctx, "trackLoopDetected", options2),
    trackSubagentCreated: (ctx, options2) => forward(ctx, "trackSubagentCreated", options2),
    trackSubagentCompleted: (ctx, options2) => forward(ctx, "trackSubagentCompleted", options2),
    trackShellSandboxResult: (ctx, options2) => forward(ctx, "trackShellSandboxResult", options2),
    trackSkillUsed: (ctx, options2) => forward(ctx, "trackSkillUsed", options2),
    trackSkillApplied: (ctx, options2) => forward(ctx, "trackSkillApplied", options2),
    trackHookExecuted: (ctx, options2) => forward(ctx, "trackHookExecuted", options2),
    trackSmartModeClassifierCall: (ctx, options2) => forward(ctx, "trackSmartModeClassifierCall", options2),
    trackUnauthorizedAccessJudgeVerdict: (ctx, options2) => forward(ctx, "trackUnauthorizedAccessJudgeVerdict", options2),
    trackPlanModeModelFinished: (ctx, options2) => forward(ctx, "trackPlanModeModelFinished", options2),
    trackMcpToolCall: (ctx, options2) => forward(ctx, "trackMcpToolCall", options2),
    trackMcpToolCallResult: (ctx, options2) => forward(ctx, "trackMcpToolCallResult", options2),
    trackContextInjectionLifecycle: (ctx, options2) => forward(ctx, "trackContextInjectionLifecycle", options2)
  };
  return {
    tracker,
    bind: (next, ctx) => {
      sink = next;
      bound = true;
      if (ctx !== void 0) {
        boundCtx = ctx;
      }
      const pending = buffered;
      buffered = void 0;
      for (const event of pending ?? []) {
        deliver(event.ctx, event.methodName, event.optionsJson, event.clientReportedAtMs);
      }
    },
    forwardOrDecline
  };
}
function hasDefaultAgentEventTracker(ctx) {
  return ctx.get(agentEventTrackerKey) === createContext().get(agentEventTrackerKey);
}
var logger136, agentEventOutcomes, agentEventFieldTruncated, MAX_BUFFERED_EVENTS;
var init_local_loop_agent_event_tracker = __esm({
  "../agent-host/dist/agentAdapter/local/local-loop-agent-event-tracker.js"() {
    "use strict";

    init_dist33();
    init_dist();
    init_dist4();
    init_error_message();
    logger136 = createLogger("@anysphere/agent-host:local-loop-agent-event-tracker");
    agentEventOutcomes = createCounter("agent_host.local_loop.agent_event", {
      description: "AgentEventTracker calls made by the local loop, by what happened to them: forwarded to the backend, declined by an attempt whose sink would not take them, or dropped and why",
      labelNames: ["outcome", "method"]
    });
    agentEventFieldTruncated = createCounter("agent_host.local_loop.agent_event.field_truncated", {
      description: "Text fields on local loop tracker calls cut to the wire cap before forwarding, so the event is recorded truncated rather than dropped",
      labelNames: ["method", "field"]
    });
    MAX_BUFFERED_EVENTS = 256;
  }
});
function nalClientModelSlug(requestedModel) {
  const isAutoSmartCost = requestedModel.modelId === AUTO_SMART_MODEL_ID && requestedModel.parameters.some(parameter => parameter.id === OPTIMIZE_FOR_PARAMETER_ID && parameter.value === OPTIMIZE_FOR_COST);
  return isAutoSmartCost ? AUTO_MODEL_SLUG : requestedModel.modelId;
}
function createLocalLoopAttemptContext(ctx, runOptions, requestedModel, attemptRequestId) {
  const conversationId = runOptions.conversationId;
  const composerId = runOptions.conversationGroupId ?? conversationId;
  const clientModelSlug = nalClientModelSlug(requestedModel);
  const displayModelName = clientModelSlug.replaceAll(".", "-");
  return ctx.with(agentLoopRuntimeKey, "local_loop").with(requestIdKey, attemptRequestId).with(parentRequestIdKey, runOptions.parentRequestId).with(rootParentRequestIdKey, runOptions.rootParentRequestId).with(parentAgentToolCallIdKey, runOptions.parentAgentToolCallId).with(conversationIdKey, conversationId).with(conversationGroupIdKey, composerId).with(requestModelNameKey, requestedModel.modelId).with(maxModeKey, requestedModel.maxMode).with(isAutoKey, clientModelSlug === AUTO_MODEL_SLUG).with(isPremiumKey, displayModelName === PREMIUM_MODEL_SLUG).with(callingConversationStreamMetadataKey, {
    conversationId,
    composerId,
    requestId: attemptRequestId,
    modelName: requestedModel.modelId,
    ...(runOptions.parentAgentToolCallId ? {
      parentToolCallId: runOptions.parentAgentToolCallId
    } : {})
  });
}
var AUTO_MODEL_SLUG, PREMIUM_MODEL_SLUG, AUTO_SMART_MODEL_ID, OPTIMIZE_FOR_PARAMETER_ID, OPTIMIZE_FOR_COST;
var init_local_loop_attempt_context = __esm({
  "../agent-host/dist/agentAdapter/local/local-loop-attempt-context.js"() {
    "use strict";

    init_dist33();
    init_calling_conversation_stream_metadata();
    AUTO_MODEL_SLUG = "default";
    PREMIUM_MODEL_SLUG = "premium";
    AUTO_SMART_MODEL_ID = "auto-smart";
    OPTIMIZE_FOR_PARAMETER_ID = "optimize_for";
    OPTIMIZE_FOR_COST = "cost";
  }
});
var __classPrivateFieldGet7, __classPrivateFieldSet4, _LocalLoopAttemptRelease_instances, _LocalLoopAttemptRelease_held, _LocalLoopAttemptRelease_settled, _LocalLoopAttemptRelease_finish, logger137, LOCAL_LOOP_TURN_NOT_COMPLETED, LocalLoopAttemptRelease;
var init_local_loop_attempt_release = __esm({
  "../agent-host/dist/agentAdapter/local/local-loop-attempt-release.js"() {
    "use strict";

    init_dist();
    __classPrivateFieldGet7 = function (receiver, state, kind, f2) {
      if (kind === "a" && !f2) throw new TypeError("Private accessor was defined without a getter");
      if (typeof state === "function" ? receiver !== state || !f2 : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return kind === "m" ? f2 : kind === "a" ? f2.call(receiver) : f2 ? f2.value : state.get(receiver);
    };
    __classPrivateFieldSet4 = function (receiver, state, value, kind, f2) {
      if (kind === "m") throw new TypeError("Private method is not writable");
      if (kind === "a" && !f2) throw new TypeError("Private accessor was defined without a setter");
      if (typeof state === "function" ? receiver !== state || !f2 : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return kind === "a" ? f2.call(receiver, value) : f2 ? f2.value = value : state.set(receiver, value), value;
    };
    logger137 = createLogger("@anysphere/agent-host:local-loop-attempt-release");
    LOCAL_LOOP_TURN_NOT_COMPLETED = {
      turnCompleted: false
    };
    LocalLoopAttemptRelease = class {
      constructor(ctx) {
        _LocalLoopAttemptRelease_instances.add(this);
        this.ctx = ctx;
        _LocalLoopAttemptRelease_held.set(this, void 0);
        _LocalLoopAttemptRelease_settled.set(this, Promise.resolve());
      }
      hold(attempt) {
        if (__classPrivateFieldGet7(this, _LocalLoopAttemptRelease_held, "f") !== void 0) {
          void this.release(LOCAL_LOOP_TURN_NOT_COMPLETED);
        }
        __classPrivateFieldSet4(this, _LocalLoopAttemptRelease_held, attempt, "f");
      }
      release(outcome) {
        const attempt = __classPrivateFieldGet7(this, _LocalLoopAttemptRelease_held, "f");
        __classPrivateFieldSet4(this, _LocalLoopAttemptRelease_held, void 0, "f");
        if (attempt !== void 0) {
          __classPrivateFieldSet4(this, _LocalLoopAttemptRelease_settled, __classPrivateFieldGet7(this, _LocalLoopAttemptRelease_settled, "f").then(() => __classPrivateFieldGet7(this, _LocalLoopAttemptRelease_instances, "m", _LocalLoopAttemptRelease_finish).call(this, attempt, outcome)), "f");
        }
        return __classPrivateFieldGet7(this, _LocalLoopAttemptRelease_settled, "f");
      }
      async park(until, timeoutMs, outcome) {
        const attempt = __classPrivateFieldGet7(this, _LocalLoopAttemptRelease_held, "f");
        __classPrivateFieldSet4(this, _LocalLoopAttemptRelease_held, void 0, "f");
        if (attempt === void 0) {
          return;
        }
        const [waitCtx, stopWaiting] = this.ctx.withDetached().withTimeoutAndCancel(timeoutMs);
        const timedOut = new Promise(resolve31 => {
          waitCtx.signal.addEventListener("abort", () => resolve31("timeout"), {
            once: true
          });
        });
        try {
          const holdEnd = await Promise.race([until.then(() => "settled", () => "settled"), timedOut]);
          logger137.info(this.ctx, "[summarization-hold] Releasing the held attempt", {
            outcome: holdEnd
          });
        } finally {
          stopWaiting();
          await __classPrivateFieldGet7(this, _LocalLoopAttemptRelease_instances, "m", _LocalLoopAttemptRelease_finish).call(this, attempt, outcome);
        }
      }
    };
    _LocalLoopAttemptRelease_held = new WeakMap(), _LocalLoopAttemptRelease_settled = new WeakMap(), _LocalLoopAttemptRelease_instances = new WeakSet(), _LocalLoopAttemptRelease_finish = async function _LocalLoopAttemptRelease_finish2(attempt, outcome) {
      try {
        await attempt.finish(outcome);
      } catch (error3) {
        logger137.warn(this.ctx, "Local loop attempt finish failed", {
          error: error3 instanceof Error ? error3.stack ?? error3.message : String(error3)
        });
      }
    };
  }
});
function isLocalLoopAttemptStall(error3) {
  let current = error3;
  for (let depth = 0; depth < MAX_CAUSE_DEPTH && current !== void 0; depth++) {
    if (current instanceof LocalLoopAttemptStalledError) {
      return true;
    }
    current = current instanceof Error ? current.cause : void 0;
  }
  return false;
}
var LocalLoopAttemptStalledError, MAX_CAUSE_DEPTH;
var init_local_loop_attempt_stall_error = __esm({
  "../agent-host/dist/agentAdapter/local/local-loop-attempt-stall-error.js"() {
    "use strict";

    init_esm3();
    LocalLoopAttemptStalledError = class extends ConnectError {
      constructor(message, thresholdMs) {
        super(message, Code.Unavailable);
        this.thresholdMs = thresholdMs;
      }
    };
    MAX_CAUSE_DEPTH = 10;
  }
});
function toContextInjectionLifecycleOptions(injectionId, state, runId) {
  return {
    injectionId,
    outcome: state.kind,
    ...(state.kind === "rejected" ? {
      reason: state.reason
    } : {}),
    runId
  };
}
var __classPrivateFieldSet5, __classPrivateFieldGet8, _LocalLoopInjectionLifecycleRelay_instances, _LocalLoopInjectionLifecycleRelay_runId, _LocalLoopInjectionLifecycleRelay_carrier, _LocalLoopInjectionLifecycleRelay_held, _LocalLoopInjectionLifecycleRelay_forwardOrHold, MAX_HELD_TRANSITIONS, LocalLoopInjectionLifecycleRelay;
var init_local_loop_injection_lifecycle = __esm({
  "../agent-host/dist/agentAdapter/local/local-loop-injection-lifecycle.js"() {
    "use strict";

    __classPrivateFieldSet5 = function (receiver, state, value, kind, f2) {
      if (kind === "m") throw new TypeError("Private method is not writable");
      if (kind === "a" && !f2) throw new TypeError("Private accessor was defined without a setter");
      if (typeof state === "function" ? receiver !== state || !f2 : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return kind === "a" ? f2.call(receiver, value) : f2 ? f2.value = value : state.set(receiver, value), value;
    };
    __classPrivateFieldGet8 = function (receiver, state, kind, f2) {
      if (kind === "a" && !f2) throw new TypeError("Private accessor was defined without a getter");
      if (typeof state === "function" ? receiver !== state || !f2 : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return kind === "m" ? f2 : kind === "a" ? f2.call(receiver) : f2 ? f2.value : state.get(receiver);
    };
    MAX_HELD_TRANSITIONS = 64;
    LocalLoopInjectionLifecycleRelay = class {
      constructor(runId) {
        _LocalLoopInjectionLifecycleRelay_instances.add(this);
        _LocalLoopInjectionLifecycleRelay_runId.set(this, void 0);
        _LocalLoopInjectionLifecycleRelay_carrier.set(this, void 0);
        _LocalLoopInjectionLifecycleRelay_held.set(this, []);
        __classPrivateFieldSet5(this, _LocalLoopInjectionLifecycleRelay_runId, runId, "f");
      }
      record(injectionId, state) {
        __classPrivateFieldGet8(this, _LocalLoopInjectionLifecycleRelay_instances, "m", _LocalLoopInjectionLifecycleRelay_forwardOrHold).call(this, toContextInjectionLifecycleOptions(injectionId, state, __classPrivateFieldGet8(this, _LocalLoopInjectionLifecycleRelay_runId, "f")));
      }
      attach(carrier) {
        __classPrivateFieldSet5(this, _LocalLoopInjectionLifecycleRelay_carrier, carrier, "f");
        for (const options2 of __classPrivateFieldGet8(this, _LocalLoopInjectionLifecycleRelay_held, "f").splice(0)) {
          __classPrivateFieldGet8(this, _LocalLoopInjectionLifecycleRelay_instances, "m", _LocalLoopInjectionLifecycleRelay_forwardOrHold).call(this, options2);
        }
      }
    };
    _LocalLoopInjectionLifecycleRelay_runId = new WeakMap(), _LocalLoopInjectionLifecycleRelay_carrier = new WeakMap(), _LocalLoopInjectionLifecycleRelay_held = new WeakMap(), _LocalLoopInjectionLifecycleRelay_instances = new WeakSet(), _LocalLoopInjectionLifecycleRelay_forwardOrHold = function _LocalLoopInjectionLifecycleRelay_forwardOrHold2(options2) {
      if (__classPrivateFieldGet8(this, _LocalLoopInjectionLifecycleRelay_carrier, "f") === void 0 || __classPrivateFieldGet8(this, _LocalLoopInjectionLifecycleRelay_carrier, "f").forwardOrDecline("trackContextInjectionLifecycle", options2) === "declined") {
        if (__classPrivateFieldGet8(this, _LocalLoopInjectionLifecycleRelay_held, "f").length < MAX_HELD_TRANSITIONS) {
          __classPrivateFieldGet8(this, _LocalLoopInjectionLifecycleRelay_held, "f").push(options2);
        }
      }
    };
  }
});
function withLocalLoopRequestContextPreparation(resources, ctx, prepare) {
  if (prepare === void 0) {
    return resources;
  }
  const preparing = {
    async execute(executeCtx, args, options2) {
      const result = await resources.get(requestContextExecutorResource).execute(executeCtx, args, options2);
      const requestContext = result.result.case === "success" ? result.result.value.requestContext : void 0;
      if (requestContext !== void 0) {
        await prepare(ctx, requestContext);
      }
      return result;
    }
  };
  return new CombinedResourceAccessor(resources, [resourceEntry(requestContextExecutorResource, preparing)]);
}
var init_local_loop_request_context_preparation = __esm({
  "../agent-host/dist/agentAdapter/local/local-loop-request-context-preparation.js"() {
    "use strict";

    init_dist8();
  }
});
function withLocalLoopSmartModeClassifier(baseAccessor, binding) {
  if (binding === void 0) {
    return baseAccessor;
  }
  const withClassifier = cursor_auto_review_exports.withSmartModeMcpApprovalStore(cursor_auto_review_exports.withSmartModeShellApprovalStore(new CombinedResourceAccessor(baseAccessor, [resourceEntry(smartModeClassifierExecutorResource, binding.executor)]), new cursor_auto_review_exports.InMemorySmartModeShellApprovalStore()), new cursor_auto_review_exports.InMemorySmartModeMcpApprovalStore());
  if (!binding.enforceReadOnlyCap) {
    return withClassifier;
  }
  return new CombinedResourceAccessor(withClassifier, [resourceEntry(mcpExecutorResource, createReadOnlyCapMcpExecutor(baseAccessor.get(mcpExecutorResource)))]);
}
function createReadOnlyCapMcpExecutor(base) {
  const isBackendRouted = base.isBackendRouted?.bind(base);
  return {
    execute(ctx, args, options2) {
      if (!args.skipApproval) {
        return base.execute(ctx, args, options2);
      }
      const gated = args.clone();
      gated.skipApproval = false;
      return base.execute(ctx, gated, options2);
    },
    ...(isBackendRouted === void 0 ? {} : {
      isBackendRouted
    })
  };
}
var init_local_loop_smart_mode_classifier = __esm({
  "../agent-host/dist/agentAdapter/local/local-loop-smart-mode-classifier.js"() {
    "use strict";

    init_dist33();
    init_dist8();
  }
});
function summarizationMaxPromptChars(contextWindowTokens) {
  if (contextWindowTokens === void 0 || !Number.isFinite(contextWindowTokens) || contextWindowTokens <= 0 || contextWindowTokens >= SUMMARIZATION_REFERENCE_CONTEXT_WINDOW) {
    return SUMMARIZATION_MAX_PROMPT_CHARS;
  }
  return Math.floor(SUMMARIZATION_MAX_PROMPT_CHARS * (contextWindowTokens / SUMMARIZATION_REFERENCE_CONTEXT_WINDOW));
}
function createLocalLoopSummarizationHandler(input) {
  const {
    summarization
  } = input;
  if (summarization !== void 0) {
    return new SummarizationHandler(summarization.promptSession, summarization.isFallbackToMainModel, {
      ...LOCAL_LOOP_SUMMARIZATION_HANDLER_OPTIONS,
      maxPromptChars: summarization.maxPromptChars ?? summarizationMaxPromptChars(summarization.isFallbackToMainModel ? input.contextWindowTokens : void 0)
    });
  }
  return new SummarizationHandler(input.promptSession, true, {
    ...LOCAL_LOOP_SUMMARIZATION_HANDLER_OPTIONS,
    maxPromptChars: summarizationMaxPromptChars(input.contextWindowTokens)
  });
}
var SUMMARIZATION_MAX_PROMPT_CHARS, SUMMARIZATION_REFERENCE_CONTEXT_WINDOW, LOCAL_LOOP_SUMMARIZATION_HANDLER_OPTIONS, LOCAL_LOOP_SELF_SUMMARY_RETRY_OPTIONS, LOCAL_LOOP_ORPHANED_SUMMARY_HOLD_MS;
var init_local_loop_summarization = __esm({
  "../agent-host/dist/agentAdapter/local/local-loop-summarization.js"() {
    "use strict";

    init_dist19();
    SUMMARIZATION_MAX_PROMPT_CHARS = 28e5;
    SUMMARIZATION_REFERENCE_CONTEXT_WINDOW = 1e6;
    LOCAL_LOOP_SUMMARIZATION_HANDLER_OPTIONS = {
      enableRetryUncategorizedErrors: true,
      enableReduceInputsRetry: true,
      useRelaxedSplitIndexGuard: false,
      preserveLastUserMessage: true,
      summaryAfterUnfinishedRequest: true,
      maxOutputTokens: 32e3,
      throwOnRetryExhaustion: false,
      alwaysRetryOutputTokenLimit: true,
      enableDeterministicFallback: true,
      deterministicFallbackWindowRatio: .02
    };
    LOCAL_LOOP_SELF_SUMMARY_RETRY_OPTIONS = {
      enableReduceInputsRetry: false,
      enableRetryUncategorizedErrors: true,
      enableRetryNoSummaryResponse: true,
      openAiCompactionEnableRetryNoSummaryResponse: false,
      anthropicCompactionEnableRetryNoSummaryResponse: false
    };
    LOCAL_LOOP_ORPHANED_SUMMARY_HOLD_MS = 5 * 6e4;
  }
});
var logger138, TELEMETRY_BLOB_FLUSH_BATCH_SIZE, telemetryBlobFlushCount, telemetryBlobDedupedCount, telemetryBlobDroppedCount, LocalLoopTelemetryBlobStore;
var init_local_loop_telemetry_blob_store = __esm({
  "../agent-host/dist/agentAdapter/local/local-loop-telemetry-blob-store.js"() {
    "use strict";

    init_dist5();
    init_dist();
    init_dist4();
    init_error_message();
    logger138 = createLogger("@anysphere/agent-host:local-loop-telemetry-blob-store");
    TELEMETRY_BLOB_FLUSH_BATCH_SIZE = 100;
    telemetryBlobFlushCount = createHistogram("agent_client.local_loop.kvblob_telemetry.flush.blob_count", {
      description: "Blobs per conversation-blob telemetry upload from the local loop",
      labelNames: ["outcome"]
    });
    telemetryBlobDedupedCount = createCounter("agent_client.local_loop.kvblob_telemetry.deduped_blob_count", {
      description: "Blob writes the local loop's telemetry mirror skipped as already published this turn"
    });
    telemetryBlobDroppedCount = createCounter("agent_client.local_loop.kvblob_telemetry.dropped_blob_count", {
      description: "Buffered blobs the local loop dropped because the server declined the telemetry"
    });
    LocalLoopTelemetryBlobStore = class {
      constructor(options2) {
        this.options = options2;
        this.pending = new Map();
        this.published = new Set();
        this.sequenceNumber = 0;
        this.inflight = new Set();
      }
      decide(ctx, enabled) {
        if (this.decision !== void 0) {
          return;
        }
        this.decision = enabled;
        if (!enabled && this.pending.size > 0) {
          telemetryBlobDroppedCount.increment(ctx, this.pending.size);
          this.pending.clear();
        }
      }
      setAttemptRequestId(attemptRequestId) {
        this.attemptRequestId = attemptRequestId;
      }
      async getBlob(_ctx, _blobId) {
        return void 0;
      }
      async setBlob(ctx, blobId, blobData) {
        if (this.decision === false) {
          return;
        }
        const key = toBase64(blobId);
        if (this.published.has(key)) {
          telemetryBlobDedupedCount.increment(ctx, 1);
          return;
        }
        this.pending.set(key, {
          id: blobId,
          value: blobData
        });
      }
      async setBlobLocallyOnly(ctx, blobId, blobData) {
        return this.setBlob(ctx, blobId, blobData);
      }
      async flush(ctx) {
        if (this.pending.size <= TELEMETRY_BLOB_FLUSH_BATCH_SIZE) {
          return;
        }
        this.flushAllPending(ctx);
      }
      flushAllPending(ctx) {
        if (this.decision !== true || this.pending.size === 0) {
          return;
        }
        const attemptRequestId = this.attemptRequestId;
        if (attemptRequestId === void 0) {
          return;
        }
        const batch = Array.from(this.pending.values());
        const keys = Array.from(this.pending.keys());
        this.pending = new Map();
        for (const key of keys) {
          this.published.add(key);
        }
        const sequenceNumber = this.sequenceNumber;
        this.sequenceNumber += 1;
        const upload = this.options.uploader.upload(ctx, {
          conversationId: this.options.conversationId,
          attemptRequestId,
          sequenceNumber,
          blobs: batch
        }).then(() => {
          telemetryBlobFlushCount.histogram(ctx, batch.length, {
            outcome: "uploaded"
          });
        }, error3 => {
          telemetryBlobFlushCount.histogram(ctx, batch.length, {
            outcome: "failed"
          });
          logger138.warn(ctx, "Conversation blob telemetry upload failed; dropped", {
            conversationId: this.options.conversationId,
            attemptRequestId,
            sequenceNumber,
            blobCount: batch.length,
            error: errorMessage(error3)
          });
        });
        this.inflight.add(upload);
        void upload.finally(() => {
          this.inflight.delete(upload);
        });
      }
      async settled() {
        while (this.inflight.size > 0) {
          await Promise.all(Array.from(this.inflight));
        }
      }
    };
  }
});
function bytesEqual2(a, b2) {
  if (a.byteLength !== b2.byteLength) {
    return false;
  }
  for (let i = 0; i < a.byteLength; i++) {
    if (a[i] !== b2[i]) {
      return false;
    }
  }
  return true;
}
var logger139, ROOT_PROMPT_BLOB_CACHE_MAX_BYTES, ROOT_PROMPT_BLOB_CACHE_MAX_ENTRY_BYTES, RootPromptBlobCache, RootPromptBlobCachingStore;
var init_root_prompt_blob_cache = __esm({
  "../agent-host/dist/agentAdapter/local/root-prompt-blob-cache.js"() {
    "use strict";

    init_dist5();
    init_dist();
    logger139 = createLogger("@anysphere/agent-host:root-prompt-blob-cache");
    ROOT_PROMPT_BLOB_CACHE_MAX_BYTES = 32 * 1024 * 1024;
    ROOT_PROMPT_BLOB_CACHE_MAX_ENTRY_BYTES = 8 * 1024 * 1024;
    RootPromptBlobCache = class {
      constructor(maxBytes = ROOT_PROMPT_BLOB_CACHE_MAX_BYTES, maxEntryBytes = ROOT_PROMPT_BLOB_CACHE_MAX_ENTRY_BYTES) {
        this.maxBytes = maxBytes;
        this.maxEntryBytes = maxEntryBytes;
        this.entries = new Map();
        this.keptBytes = 0;
        this.turns = 0;
      }
      wrap(store) {
        this.turns += 1;
        return new RootPromptBlobCachingStore(store, this, this.turns);
      }
      get size() {
        return this.keptBytes;
      }
      get(key, turn) {
        const kept = this.entries.get(key);
        if (kept === void 0) {
          return void 0;
        }
        this.entries.delete(key);
        this.entries.set(key, kept);
        kept.turn = turn;
        return kept.bytes.slice();
      }
      async admit(key, blobId, blob, turn) {
        if (!this.mayKeep(key, blob.byteLength, turn)) {
          return;
        }
        const copy = blob.slice();
        const hash = await getBlobId(copy);
        if (!bytesEqual2(hash, blobId) || !this.mayKeep(key, copy.byteLength, turn)) {
          return;
        }
        for (const [otherKey, other] of this.entries) {
          if (this.keptBytes + copy.byteLength <= this.maxBytes) {
            break;
          }
          this.entries.delete(otherKey);
          this.keptBytes -= other.bytes.byteLength;
        }
        this.entries.set(key, {
          bytes: copy,
          turn
        });
        this.keptBytes += copy.byteLength;
      }
      mayKeep(key, byteLength2, turn) {
        if (byteLength2 > this.maxEntryBytes || this.entries.has(key)) {
          return false;
        }
        let bytes = this.keptBytes;
        for (const kept of this.entries.values()) {
          if (bytes + byteLength2 <= this.maxBytes || kept.turn === turn) {
            break;
          }
          bytes -= kept.bytes.byteLength;
        }
        return bytes + byteLength2 <= this.maxBytes;
      }
    };
    RootPromptBlobCachingStore = class {
      constructor(inner, cache2, turn) {
        this.inner = inner;
        this.cache = cache2;
        this.turn = turn;
        this.readBodies = [];
      }
      async getBlob(ctx, blobId) {
        if (ctx.get(BLOB_READ_KIND_KEY) !== "root_prompt_message") {
          return this.inner.getBlob(ctx, blobId);
        }
        const key = toHex(blobId);
        const kept = this.cache.get(key, this.turn);
        if (kept !== void 0) {
          return kept;
        }
        const blob = await this.inner.getBlob(ctx, blobId);
        if (blob !== void 0) {
          this.readBodies.push({
            key,
            blobId,
            blob
          });
        }
        return blob;
      }
      async keepReadBodies(ctx) {
        const read = this.readBodies;
        this.readBodies = [];
        try {
          for (const {
            key,
            blobId,
            blob
          } of read) {
            await this.cache.admit(key, blobId, blob, this.turn);
          }
        } catch (error3) {
          logger139.warn(ctx, "Failed to keep root prompt message bodies", {
            error: error3
          });
        }
      }
      setBlob(ctx, blobId, blobData) {
        return this.inner.setBlob(ctx, blobId, blobData);
      }
      setBlobLocallyOnly(ctx, blobId, blobData) {
        return this.inner.setBlobLocallyOnly(ctx, blobId, blobData);
      }
      flush(ctx) {
        return this.inner.flush(ctx);
      }
      isBlobDurable(blobId) {
        return this.inner.isBlobDurable?.(blobId) ?? true;
      }
    };
  }
});
function resolveRequestedModel(modelDetails, runOptions) {
  if (runOptions.requestedModel?.modelId) {
    return runOptions.requestedModel.clone();
  }
  if (modelDetails?.modelId) {
    return new RequestedModel({
      modelId: modelDetails.modelId,
      maxMode: modelDetails.maxMode ?? false
    });
  }
  throw new NonRetriableError("Local agent requires a model");
}
function localLoopAbortOrigin(error3) {
  return isLocalLoopAttemptStall(error3) ? "stall_detector" : "none";
}
function toCancelledError(error3, requestId) {
  return error3 instanceof CancelledError ? error3 : new CancelledError("Local agent request cancelled", {
    cause: error3 instanceof Error ? error3 : void 0,
    requestId
  });
}
function localLoopAttemptFailure(error3) {
  const {
    errorName,
    underlyingConnectError: underlyingConnectError2
  } = getConnectErrorDiagnostics(error3);
  return {
    errorName: errorName ?? typeof error3,
    stallAborted: isLocalLoopAttemptStall(error3),
    connectCode: underlyingConnectError2?.code,
    connectCodeName: underlyingConnectError2?.codeName,
    connectCause: underlyingConnectError2?.cause
  };
}
function localLoopRelayedFailure(error3) {
  return relayedFailures.get(error3) ?? {
    transport: false,
    ...localLoopAttemptFailure(error3)
  };
}
function localLoopRetryDiagnostics(error3) {
  return {
    ...transportLineFailureFields(localLoopAttemptFailure(error3)),
    abortOrigin: localLoopAbortOrigin(error3)
  };
}
var MAX_BUFFERED_CONVERSATION_ACTIONS, logger140, agentEventTrackerUnboundCount, LocalLoopAgentClient, relayedFailures;