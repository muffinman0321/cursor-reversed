"use strict";

    import_node_crypto31 = require("node:crypto");
    init_dist7();
    init_server();
    init_dist8();
    init_dist19();
    init_dist17();
    init_dist2();
    init_dist();
    init_dist6();
    init_dist4();
    init_agent_pb();
    init_request_context_exec_pb();
    init_todo_tool_pb();
    init_privacy_mode_pb();
    init_agent_v1();
    init_dist12();
    init_esm3();
    init_index_esm();
    init_interaction_handler();
    init_long_reasoning_reminder();
    init_agent_loop_detector();
    init_pending_tool_call_contract();
    init_project_send_message_visibility_reminder();
    init_apply_reminders();
    init_shim();
    init_state();
    init_steer_idle_sample_preemption();
    init_summarization_lifecycle();
    init_summarization_orchestrator();
    init_summarization_pending_store();
    init_summarization_stale_tokens();
    init_error_class_name();
    init_tool_counting_middleware();
    init_tool_stream_executor();
    init_common4();
    init_connect_error2();
    init_file_operation_lock_manager();
    init_remote_hooks();
    init_core2();
    init_task_tool_name();
    init_tool_call_name();
    init_tool_call_id_tagging();
    init_event_tracking();
    init_invocation_id();
    init_mcp_meta_tool();
    init_next_redacted_prompt_context_details();
    init_overridable_config();
    init_prompt_token_tracking();
    init_unwrap_prompt_messages();
    init_request_id();
    init_turn_failure_telemetry();
    init_ask_question_completion();
    init_common12();
    init_summarization_tool_context();
    init_final_assistant_message_ux_stats_timing();
    init_synthetic_user_message();
    init_final_assistant_message_builtin_patterns();
    init_user_message_run_warning();
    init_synthetic_user_message();
    __addDisposableResource62 = function (env, value, async) {
      if (value !== null && value !== void 0) {
        if (typeof value !== "object" && typeof value !== "function") throw new TypeError("Object expected.");
        var dispose2, inner;
        if (async) {
          if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
          dispose2 = value[Symbol.asyncDispose];
        }
        if (dispose2 === void 0) {
          if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
          dispose2 = value[Symbol.dispose];
          if (async) inner = dispose2;
        }
        if (typeof dispose2 !== "function") throw new TypeError("Object not disposable.");
        if (inner) dispose2 = function () {
          try {
            inner.call(this);
          } catch (e) {
            return Promise.reject(e);
          }
        };
        env.stack.push({
          value,
          dispose: dispose2,
          async
        });
      } else if (async) {
        env.stack.push({
          async: true
        });
      }
      return value;
    };
    __disposeResources62 = (function (SuppressedError2) {
      return function (env) {
        function fail2(e) {
          env.error = env.hasError ? new SuppressedError2(e, env.error, "An error was suppressed during disposal.") : e;
          env.hasError = true;
        }
        var r,
          s3 = 0;
        function next() {
          while (r = env.stack.pop()) {
            try {
              if (!r.async && s3 === 1) return s3 = 0, env.stack.push(r), Promise.resolve().then(next);
              if (r.dispose) {
                var result = r.dispose.call(r.value);
                if (r.async) return s3 |= 2, Promise.resolve(result).then(next, function (e) {
                  fail2(e);
                  return next();
                });
              } else s3 |= 1;
            } catch (e) {
              fail2(e);
            }
          }
          if (s3 === 1) return env.hasError ? Promise.reject(env.error) : Promise.resolve();
          if (env.hasError) throw env.error;
        }
        return next();
      };
    })(typeof SuppressedError === "function" ? SuppressedError : function (error3, suppressed, message) {
      var e = new Error(message);
      return e.name = "SuppressedError", e.error = error3, e.suppressed = suppressed, e;
    });
    logger73 = createLogger("@anysphere/agent");
    singleMessageLoopRetry = defineShim({
      name: "single_message_loop_retry"
    });
    singleMessageLoopKeep = defineShim({
      name: "single_message_loop_keep"
    });
    DEFAULT_CLI_REFLECT_GENERAL_REMINDER_INTERVAL = 10;
    DEFAULT_CLI_REFLECT_GENERAL_MAX_FOLLOW_UPS_PER_TURN = -1;
    DEFAULT_CLI_REFLECT_GENERAL_REMINDER_TEXT = "<system_reminder>You MUST now use the Reflect tool to reflect on your current progress</system_reminder>";
    IMAGE_SUMMARIZATION_TRIGGER_COUNT = 85;
    AGENT_RESPONSE_COMPARISON_TIMEOUT_MS = 6e4;
    MAX_RESPONSE_COMPARISON_WARMUPS_PER_TURN = 5;
    FINAL_ASSISTANT_MESSAGE_UX_STAT_NAMES = ["character_count", "word_count", "line_count", "paragraph_count", "sentence_count", "heading_count", "list_item_count", "code_block_count", "inline_code_count", "link_count"];
    agentStepCount = createCounter("agent.step.count", {
      description: "The number of steps taken by the agent"
    });
    agentStoreConflictBarrier = createCounter("agent.store.conflict_barrier", {
      description: "Local-sync conflict turn-end barrier outcomes",
      labelNames: ["outcome", "timed_out"]
    });
    steerIdleSamplePreempted = createCounter("agent.context_injection.idle_sample_preempted", {
      description: "Model samples abandoned for a pending steer before any tool call or visible text",
      labelNames: ["phase"]
    });
    steerIdleSamplePreemptedAfterMs = createHistogram("agent.context_injection.idle_sample_preempted_after_ms", {
      description: "Sample age (ms since the model request was sent) when a steer preempted it"
    });
    firstStepSetupDuration = createHistogram("agent.ttft.firstStepSetupMs", {
      description: "Time from runStep entry to executeToolStream call (tool generation, message preparation) on the first step only"
    });
    agentTurnDuration = createHistogram("agent.turn.duration_ms", {
      description: "Duration of agent turn execution in milliseconds"
    });
    agentTurnResult = createCounter("agent.turn.result", {
      description: "Result status of agent turn execution",
      labelNames: ["outcome", "error_class", "newConversation", "isauto", "ispremium", "isanysphereteam", "isuserapikey", "issubagent", "autoroutingreason"]
    });
    agentToolCallsPerTurn = createHistogram("agent.turn.tool_calls", {
      description: "Total number of tool calls executed in a turn",
      labelNames: ["outcome", "clientversion", "clienttype", "sdkflavor", "user.is_dev"]
    });
    finalAssistantMessageCharacters = createHistogram("agent.turn.final_assistant_message_chars", {
      description: "Character count of the final assistant message when a turn completes"
    });
    finalAssistantMessageUxStatsMetric = createHistogram("agent.turn.final_assistant_message_ux_stats", {
      description: "UX stats for the final assistant message when a turn completes",
      labelNames: ["stat"]
    });
    unifiedHandlerNumberOfToolCalls = createHistogram("agent.unified_handler_number_of_tool_calls", {
      description: "Number of tool calls in unified handler",
      labelNames: ["model", "hasFailedToolCalls", "hasUnexpectedToolCallErrors", "success", "errorName"]
    });
    unfinishedTodosMetric = createCounter("agent.turn.unfinished_todos", {
      description: "Number of unfinished todos at the end of a turn"
    });
    emptyResponseRetryClassification = createCounter("nal.empty_response.retry_classification", {
      description: "Retry classification for empty model responses",
      labelNames: ["retryAction", "didRetry"]
    });
    projectSendMessageMissingAfterReminder = createCounter("nal.project_send_message_missing_after_reminder", {
      description: "A root Project coordinator stopped without SendMessage after the request's reminder to call it",
      labelNames: ["awaitingMessageSenderAnswer", "keepsResponse"]
    });
    loopRetryOutcome = createCounter("nal.loop.retry_outcome", {
      description: "Outcome of the NAL single-message loop in-step retry (observe only)",
      labelNames: ["outcome", "loop_kind", "looped_again_action"]
    });
    providerDecodeRetryOutcome = createCounter("nal.provider_decode_error.retry_outcome", {
      description: "Outcome of the one-shot step retry after a provider output-decode error",
      labelNames: ["outcome"]
    });
    EMPTY_RESPONSE_CONTINUATION_MESSAGE = "<system_reminder>Please continue. Respond to the user or make tool calls.</system_reminder>";
    EmptyResponseRetryError = class extends Error {
      constructor(retryAction, needsContinuationMessage2, continuationMessage, stoppedStep) {
        super(`Empty model response, retry action: ${retryAction}`);
        this.name = "EmptyResponseRetryError";
        this.retryAction = retryAction;
        this.needsContinuationMessage = needsContinuationMessage2;
        this.continuationMessage = continuationMessage;
        this.stoppedStep = stoppedStep;
      }
    };
    StepRetriesExhaustedError = class extends Error {
      constructor(reason, options2) {
        super("Failed to run step, exceeded max retries", options2);
        this.reason = reason;
        this.isStepRetriesExhausted = true;
        this.name = "StepRetriesExhaustedError";
      }
    };
    MaxStepsReachedError2 = class extends Error {
      constructor(maxSteps, options2) {
        super("Reached maximum number of steps before turn ended (possible looping?)", options2);
        this.maxSteps = maxSteps;
        this.name = "MaxStepsReachedError";
      }
    };
    MAX_RETRY_ITERATIONS = 5;
    MAX_EMPTY_RESPONSE_RETRIES_PER_TURN = 3;
    MAX_KEPT_LOOPED_AGAIN_REPLIES_PER_TURN = 1;
    toolCallArgsOutputTokens = createHistogram("tool_call.args.output_tokens", {
      description: "Output tokens for tool call arguments",
      labelNames: ["toolCallName"]
    });
    toolCallArgsCacheWriteTokens = createHistogram("tool_call.args.cache_write_tokens", {
      description: "Cache write tokens for tool call arguments",
      labelNames: ["toolCallName"]
    });
    toolCallResultInputTokens = createHistogram("tool_call.result.input_tokens", {
      description: "Input tokens for tool call result",
      labelNames: ["toolCallName"]
    });
    toolCallResultCachedReadTokens = createHistogram("tool_call.result.cached_read_tokens", {
      description: "Cached read tokens for tool call result",
      labelNames: ["toolCallName"]
    });
    numberOfParallelToolCalls = createHistogram("agent.unified_handler.model_invocation.number_of_parallel_tool_calls", {
      description: "Number of parallel tool calls in a model invocation",
      labelNames: ["hasFailedToolCalls", "hasUnexpectedToolCallErrors", "success", "errorName"]
    });
    numberOfParallelToolCallsWithAtLeastOneCall = createHistogram("agent.unified_handler.model_invocation.number_of_parallel_tool_calls_with_at_least_one_call", {
      description: "Number of parallel tool calls in a model invocation when there is at least one call",
      labelNames: ["hasFailedToolCalls", "hasUnexpectedToolCallErrors", "success", "errorName", "clientversion", "clienttype", "user.is_dev"]
    });