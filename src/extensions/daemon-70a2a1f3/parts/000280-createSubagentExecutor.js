function createSubagentExecutor(adapter) {
  const inFlightByToolCall = new Map();
  const completedByToolCall = new Map();
  async function runExecute(ctx, args, options2) {
    let agentId;
    try {
      agentId = await adapter.createOrResumeSession(ctx, args);
      const outcome = await adapter.runSession(ctx, agentId, args, {
        execId: options2?.execId
      });
      if (outcome.status === "error") {
        return new SubagentResult({
          result: {
            case: "error",
            value: new SubagentError({
              agentId,
              error: outcome.error
            })
          }
        });
      }
      if (outcome.status === "aborted") {
        return new SubagentResult({
          result: {
            case: "error",
            value: new SubagentError({
              agentId,
              error: outcome.error ?? "Subagent was aborted by the user"
            })
          }
        });
      }
      if (outcome.status === "background") {
        return new SubagentResult({
          result: {
            case: "success",
            value: new SubagentSuccess({
              agentId,
              finalMessage: outcome.finalMessage,
              toolCallCount: outcome.toolCallCount ?? 0,
              backgroundReason: outcome.backgroundReason,
              transcriptPath: outcome.transcriptPath
            })
          }
        });
      }
      return new SubagentResult({
        result: {
          case: "success",
          value: new SubagentSuccess({
            agentId,
            finalMessage: outcome.finalMessage,
            toolCallCount: outcome.toolCallCount ?? 0
          })
        }
      });
    } catch (error3) {
      if (agentId && adapter.releaseSession) {
        adapter.releaseSession(agentId);
      }
      if (error3 instanceof DeferredInteractionResponseError) {
        throw error3;
      }
      const errorMessage4 = error3 instanceof Error ? error3.message : String(error3);
      const errorAgentId = agentId ?? extractAgentIdFromError(error3) ?? args.resumeAgentId;
      return new SubagentResult({
        result: {
          case: "error",
          value: new SubagentError({
            ...(errorAgentId ? {
              agentId: errorAgentId
            } : {}),
            error: errorMessage4
          })
        }
      });
    }
  }
  return {
    execute(ctx, args, options2) {
      const key = getInFlightKey(args);
      if (key === void 0) {
        return runExecute(ctx, args, options2);
      }
      const completed = completedByToolCall.get(key);
      if (completed !== void 0) {
        return Promise.resolve(completed);
      }
      const existing = inFlightByToolCall.get(key);
      if (existing !== void 0) {
        return existing;
      }
      const promise = runExecute(ctx, args, options2).then(result => {
        if (result.result.case === "success") {
          completedByToolCall.set(key, result);
          if (completedByToolCall.size > MAX_COMPLETED_TOOL_CALL_RESULTS) {
            completedByToolCall.delete(completedByToolCall.keys().next().value);
          }
        }
        return result;
      }).finally(() => {
        inFlightByToolCall.delete(key);
      });
      inFlightByToolCall.set(key, promise);
      return promise;
    }
  };
}
var RUNNING_SUBAGENT_FOLLOWUP_ERROR, pendingSubagentReplayKey, RUNNING_SUBAGENT_INTERRUPT_RETRY_HINT, SubagentHostError, MAX_COMPLETED_TOOL_CALL_RESULTS, subagentExecutorResource;
var init_subagent = __esm({
  "../agent-exec/dist/subagent.js"() {
    "use strict";

    init_dist7();
    init_dist();
    init_subagent_exec_pb();
    init_controlled2();
    init_remote();
    init_resource_names();
    init_resource_provider();
    init_serialization();
    init_subagent_exec_pb();
    init_subagents_pb();
    RUNNING_SUBAGENT_FOLLOWUP_ERROR = "Sub-agent is currently running. You may send the follow-up message when it has completed.";
    pendingSubagentReplayKey = createKey(Symbol("pendingSubagentReplay"), void 0);
    RUNNING_SUBAGENT_INTERRUPT_RETRY_HINT = "If you intended to interrupt this agent, you may retry with `interrupt` set to true";
    SubagentHostError = class extends Error {
      constructor(message, options2) {
        super(message);
        this.name = "SubagentHostError";
        this.agentId = options2?.agentId;
        this.cause = options2?.cause;
      }
    };
    MAX_COMPLETED_TOOL_CALL_RESULTS = 1e3;
    subagentExecutorResource = createResource(RESOURCE_NAMES.subagentExecutor, execManager => new ExecutorResource(execManager, createServerSerializer("subagentArgs"), createClientDeserializer("subagentResult")), (implementation, controlledExecManager) => {
      controlledExecManager.register(new SimpleControlledExecHandler(implementation, createServerDeserializer("subagentArgs"), createClientSerializer("subagentResult")));
    });
  }
});
var subagentAwaitExecutorResource;
var init_subagent_await = __esm({
  "../agent-exec/dist/subagent-await.js"() {
    "use strict";

    init_controlled2();
    init_remote();
    init_resource_names();
    init_resource_provider();
    init_serialization();
    subagentAwaitExecutorResource = createResource(RESOURCE_NAMES.subagentAwaitExecutor, execManager => new ExecutorResource(execManager, createServerSerializer("subagentAwaitArgs"), createClientDeserializer("subagentAwaitResult")), (implementation, controlledExecManager) => {
      controlledExecManager.register(new SimpleControlledExecHandler(implementation, createServerDeserializer("subagentAwaitArgs"), createClientSerializer("subagentAwaitResult")));
    });
  }
});
var forceBackgroundSubagentExecutorResource;
var init_subagent_control = __esm({
  "../agent-exec/dist/subagent-control.js"() {
    "use strict";

    init_controlled2();
    init_remote();
    init_resource_names();
    init_resource_provider();
    init_serialization();
    forceBackgroundSubagentExecutorResource = createResource(RESOURCE_NAMES.forceBackgroundSubagentExecutor, execManager => new ExecutorResource(execManager, createServerSerializer("forceBackgroundSubagentArgs"), createClientDeserializer("forceBackgroundSubagentResult")), (implementation, controlledExecManager) => {
      controlledExecManager.register(new SimpleControlledExecHandler(implementation, createServerDeserializer("forceBackgroundSubagentArgs"), createClientSerializer("forceBackgroundSubagentResult")));
    });
  }
});
function getNonEmptyTrimmed(value) {
  const trimmed = value?.trim();
  return trimmed && trimmed.length > 0 ? trimmed : void 0;
}
function getFinalSummaryFromToolCall(toolCall) {
  switch (toolCall?.tool.case) {
    case "sendFinalSummaryToolCall":
    case "communicateUpdateToolCall":
      return getNonEmptyTrimmed(toolCall.tool.value.args?.finalSummary);
    default:
      return void 0;
  }
}
function renderPlanFromToolCall(toolCall) {
  if (toolCall?.tool.case !== "createPlanToolCall") {
    return void 0;
  }
  const planContents = toolCall.tool.value.args?.plan;
  if (typeof planContents !== "string" || planContents.trim().length === 0) {
    return void 0;
  }
  const planFile = toolCall.tool.value.result?.planUri?.trim() || "unknown plan file";
  return `Plan written to ${planFile}:
${planContents}`;
}
var EMPTY_SUBAGENT_FINAL_MESSAGE_SNAPSHOT, SubagentFinalMessageAccumulator;
var init_subagent_final_message = __esm({
  "../agent-exec/dist/subagent-final-message.js"() {
    "use strict";

    EMPTY_SUBAGENT_FINAL_MESSAGE_SNAPSHOT = {
      segmentChunks: [],
      assistantCandidate: void 0,
      candidateDisplacedByPlan: void 0,
      finalSummary: void 0
    };
    SubagentFinalMessageAccumulator = class {
      constructor() {
        this.currentSegmentChunks = [];
      }
      onUpdate(update) {
        switch (update.message.case) {
          case "textDelta":
            this.currentSegmentChunks.push(update.message.value.text);
            return;
          case "toolCallStarted":
          case "toolCallCompleted":
            {
              this.closeSegment();
              const {
                callId,
                toolCall
              } = update.message.value;
              const summary = getFinalSummaryFromToolCall(toolCall);
              if (summary !== void 0) {
                this.finalSummary = summary;
              }
              const plan = renderPlanFromToolCall(toolCall);
              if (plan !== void 0) {
                if (this.assistantCandidate?.kind !== "plan" || this.assistantCandidate.callId !== callId) {
                  this.candidateDisplacedByPlan = this.assistantCandidate;
                }
                this.assistantCandidate = {
                  kind: "plan",
                  callId,
                  value: plan
                };
              } else if (this.assistantCandidate?.kind === "plan" && this.assistantCandidate.callId === callId) {
                this.assistantCandidate = this.candidateDisplacedByPlan;
                this.candidateDisplacedByPlan = void 0;
              }
              return;
            }
          case "stepCompleted":
          case "turnEnded":
            this.closeSegment();
            return;
          default:
            return;
        }
      }
      snapshot() {
        return {
          segmentChunks: [...this.currentSegmentChunks],
          assistantCandidate: this.assistantCandidate,
          candidateDisplacedByPlan: this.candidateDisplacedByPlan,
          finalSummary: this.finalSummary
        };
      }
      restore(snapshot) {
        this.currentSegmentChunks = [...snapshot.segmentChunks];
        this.assistantCandidate = snapshot.assistantCandidate;
        this.candidateDisplacedByPlan = snapshot.candidateDisplacedByPlan;
        this.finalSummary = snapshot.finalSummary;
      }
      finalize() {
        this.closeSegment();
        let assistantMessage = this.assistantCandidate?.value;
        if (assistantMessage === void 0) {
          if (this.finalSummary === void 0) {
            return void 0;
          }
          assistantMessage = "No output";
        }
        if (this.finalSummary === void 0) {
          return assistantMessage;
        }
        return ["<user_visible_high_level_summary>", this.finalSummary, "</user_visible_high_level_summary>", "<response>", assistantMessage, "</response>"].join("\n");
      }
      closeSegment() {
        if (this.currentSegmentChunks.length === 0) {
          return;
        }
        const segment = this.currentSegmentChunks.join("");
        this.currentSegmentChunks = [];
        if (segment.trim() !== "") {
          this.assistantCandidate = {
            kind: "text",
            value: segment
          };
        }
      }
    };
  }
});
function createIdleSubagentLifecycleState() {
  return {
    status: "idle"
  };
}
function isSubagentLifecycleBusy(state) {
  return state.status !== "idle";
}
function transitionSubagentLifecycle(state, event) {
  switch (state.status) {
    case "idle":
      {
        return transitionFromIdleState(state, event);
      }
    case "running":
      {
        return transitionFromRunningState(state, event);
      }
    case "runningWithQueuedResume":
      {
        return transitionFromRunningWithQueuedResumeState(state, event);
      }
    default:
      {
        const exhaustiveCheck = state;
        return {
          nextState: exhaustiveCheck,
          effects: []
        };
      }
  }
}
function transitionFromIdleState(state, event) {
  switch (event.type) {
    case "startRun":
      return {
        nextState: {
          status: "running",
          runId: event.runId,
          abort: event.abort
        },
        effects: []
      };
    case "queueResume":
      if (event.targetRunId === void 0) {
        return {
          nextState: state,
          effects: []
        };
      }
      return {
        nextState: {
          status: "runningWithQueuedResume",
          runId: event.targetRunId,
          queuedResume: event.queuedResume
        },
        effects: []
      };
    case "runFinished":
    case "clearQueuedResume":
    case "abort":
    case "release":
      return {
        nextState: state,
        effects: []
      };
    default:
      {
        const exhaustiveCheck = event;
        throw new Error(`Unhandled idle-state event: ${String(exhaustiveCheck)}`);
      }
  }
}
function transitionFromRunningState(state, event) {
  switch (event.type) {
    case "startRun":
      return {
        nextState: {
          status: "running",
          runId: event.runId,
          abort: event.abort
        },
        effects: [{
          type: "abortActiveRun",
          abort: state.abort
        }]
      };
    case "queueResume":
      return {
        nextState: {
          status: "runningWithQueuedResume",
          runId: state.runId,
          abort: state.abort,
          queuedResume: event.queuedResume
        },
        effects: []
      };
    case "runFinished":
      if (event.runId !== state.runId) {
        return {
          nextState: state,
          effects: []
        };
      }
      return {
        nextState: {
          status: "idle"
        },
        effects: []
      };
    case "clearQueuedResume":
      return {
        nextState: state,
        effects: []
      };
    case "abort":
      return {
        nextState: {
          status: "idle"
        },
        effects: [{
          type: "abortActiveRun",
          abort: state.abort
        }]
      };
    case "release":
      return {
        nextState: state,
        effects: []
      };
    default:
      {
        const exhaustiveCheck = event;
        throw new Error(`Unhandled running-state event: ${String(exhaustiveCheck)}`);
      }
  }
}
function transitionFromRunningWithQueuedResumeState(state, event) {
  switch (event.type) {
    case "startRun":
      return {
        nextState: {
          status: "runningWithQueuedResume",
          runId: event.runId,
          abort: event.abort,
          queuedResume: state.queuedResume
        },
        effects: [{
          type: "abortActiveRun",
          abort: state.abort
        }]
      };
    case "queueResume":
      return {
        nextState: {
          ...state,
          queuedResume: event.mergeQueuedResume(state.queuedResume, event.queuedResume)
        },
        effects: []
      };
    case "runFinished":
      if (event.runId !== state.runId) {
        return {
          nextState: state,
          effects: []
        };
      }
      return {
        nextState: {
          status: "running",
          runId: state.runId,
          abort: state.abort
        },
        effects: [{
          type: "startQueuedRun",
          sourceRunId: state.runId,
          queuedResume: state.queuedResume
        }]
      };
    case "clearQueuedResume":
      return {
        nextState: {
          status: "running",
          runId: state.runId,
          abort: state.abort
        },
        effects: []
      };
    case "abort":
      return {
        nextState: {
          status: "idle"
        },
        effects: [{
          type: "abortActiveRun",
          abort: state.abort
        }]
      };
    case "release":
      return {
        nextState: state,
        effects: []
      };
    default:
      {
        const exhaustiveCheck = event;
        throw new Error(`Unhandled runningWithQueuedResume-state event: ${String(exhaustiveCheck)}`);
      }
  }
}
var init_subagent_lifecycle_state_machine = __esm({
  "../agent-exec/dist/subagent-lifecycle-state-machine.js"() {
    "use strict";
  }
});
var SubagentLifecycleManager;
var init_subagent_lifecycle_store = __esm({
  "../agent-exec/dist/subagent-lifecycle-store.js"() {
    "use strict";

    init_subagent_lifecycle_state_machine();
    SubagentLifecycleManager = class {
      constructor(options2 = {}) {
        this.options = options2;
        this.states = new Map();
        this.runCounterBySession = new Map();
        this.dispatchQueueBySession = new Map();
        this.dispatchInProgress = new Set();
        this.releaseRequestedBySession = new Set();
      }
      getState(sessionId) {
        return this.states.get(sessionId) ?? createIdleSubagentLifecycleState();
      }
      isBusy(sessionId) {
        return isSubagentLifecycleBusy(this.getState(sessionId));
      }
      startRun(sessionId, args) {
        const runId = this.nextRunId(sessionId);
        this.enqueueEvent(sessionId, {
          type: "startRun",
          runId,
          abort: args?.abort
        });
        return runId;
      }
      queueResume(sessionId, args) {
        this.enqueueEvent(sessionId, {
          type: "queueResume",
          queuedResume: args.queuedResume,
          targetRunId: args.targetRunId,
          mergeQueuedResume: args.mergeQueuedResume
        });
      }
      finishRun(sessionId, runId) {
        this.enqueueEvent(sessionId, {
          type: "runFinished",
          runId
        });
      }
      clearQueuedResume(sessionId) {
        this.enqueueEvent(sessionId, {
          type: "clearQueuedResume"
        });
      }
      abort(sessionId) {
        this.enqueueEvent(sessionId, {
          type: "abort"
        });
      }
      release(sessionId) {
        this.enqueueEvent(sessionId, {
          type: "release"
        });
      }
      nextRunId(sessionId) {
        const current = this.runCounterBySession.get(sessionId) ?? 0;
        const next = current + 1;
        this.runCounterBySession.set(sessionId, next);
        return next;
      }
      enqueueEvent(sessionId, event) {
        const queue = this.dispatchQueueBySession.get(sessionId) ?? [];
        queue.push(event);
        this.dispatchQueueBySession.set(sessionId, queue);
        this.drainEventQueue(sessionId);
      }
      drainEventQueue(sessionId) {
        if (this.dispatchInProgress.has(sessionId)) {
          return;
        }
        this.dispatchInProgress.add(sessionId);
        let firstError;
        try {
          const queue = this.dispatchQueueBySession.get(sessionId);
          if (!queue) {
            return;
          }
          while (queue.length > 0) {
            const event = queue.shift();
            if (!event) {
              continue;
            }
            try {
              this.processEvent(sessionId, event);
            } catch (error3) {
              firstError ??= error3;
            }
          }
        } finally {
          this.dispatchQueueBySession.delete(sessionId);
          this.dispatchInProgress.delete(sessionId);
        }
        if (firstError) {
          throw firstError;
        }
      }
      processEvent(sessionId, event) {
        const previousState = this.getState(sessionId);
        const {
          nextState,
          effects
        } = transitionSubagentLifecycle(previousState, event);
        this.states.set(sessionId, nextState);
        this.options.onStateChange?.({
          sessionId,
          previousState,
          nextState
        });
        for (const effect of effects) {
          switch (effect.type) {
            case "abortActiveRun":
              {
                effect.abort?.();
                break;
              }
            case "startQueuedRun":
              {
                this.options.onQueuedRunReady?.({
                  sessionId,
                  sourceRunId: effect.sourceRunId,
                  queuedResume: effect.queuedResume
                });
                break;
              }
            default:
              {
                const exhaustiveCheck = effect;
                throw new Error(`Unhandled lifecycle manager effect: ${String(exhaustiveCheck)}`);
              }
          }
        }
        const finalState = this.getState(sessionId);
        if (event.type === "release" && finalState.status !== "idle") {
          this.releaseRequestedBySession.add(sessionId);
        }
        if (finalState.status === "idle" && (event.type === "release" || this.releaseRequestedBySession.has(sessionId))) {
          this.states.delete(sessionId);
          this.runCounterBySession.delete(sessionId);
          this.releaseRequestedBySession.delete(sessionId);
        }
      }
    };
  }
});
function hasSubagentPrompt(prompt) {
  return typeof prompt === "string" && prompt.trim().length > 0;
}
var init_subagent_queue = __esm({
  "../agent-exec/dist/subagent-queue.js"() {
    "use strict";
  }
});
function requiredGlobalCommandSentinel(commandName) {
  return `--- Cursor Command: ${commandName} ---`;
}
function prependRequiredGlobalCommands(prompt, commands) {
  const missing = commands.filter(command => command.content.length > 0 && !prompt.includes(requiredGlobalCommandSentinel(command.name)));
  if (missing.length === 0) {
    return prompt;
  }
  const sections = missing.map(command => `${requiredGlobalCommandSentinel(command.name)}
${command.content}
--- End Command ---`).join("\n");
  return `<cursor_commands>
${sections}
</cursor_commands>

${prompt}`;
}
var init_subagent_required_global_commands = __esm({
  "../agent-exec/dist/subagent-required-global-commands.js"() {
    "use strict";
  }
});
var webFetchAllowlistPrecheckExecutorResource;
var init_web_fetch_allowlist_precheck = __esm({
  "../agent-exec/dist/web-fetch-allowlist-precheck.js"() {
    "use strict";

    init_controlled2();
    init_remote();
    init_resource_names();
    init_resource_provider();
    init_serialization();
    init_web_fetch_allowlist_precheck_exec_pb();
    webFetchAllowlistPrecheckExecutorResource = createResource(RESOURCE_NAMES.webFetchAllowlistPrecheckExecutor, execManager => new ExecutorResource(execManager, createServerSerializer("webFetchAllowlistPrecheckArgs"), createClientDeserializer("webFetchAllowlistPrecheckResult")), (implementation, controlledExecManager) => {
      controlledExecManager.register(new SimpleControlledExecHandler(implementation, createServerDeserializer("webFetchAllowlistPrecheckArgs"), createClientSerializer("webFetchAllowlistPrecheckResult")));
    });
  }
});
var init_dist8 = __esm({
  "../agent-exec/dist/index.js"() {
    "use strict";

    init_agent_skill_metadata();
    init_agent_skill_parse_error();
    init_agent_skill_warnings();
    init_agent_store_conflict();
    init_agent_store_conflict_notice();
    init_await_outcome();
    init_background_completion_dispatch();
    init_background_shell();
    init_background_work_metadata();
    init_background_work_registry();
    init_canvas_diagnostics();
    init_common();
    init_computer_use();
    init_controlled2();
    init_conversation_search();
    init_delete();
    init_diagnostics2();
    init_exec_error();
    init_exec_metadata();
    init_execution_timing();
    init_fetch();
    init_git_diff2();
    init_grep();
    init_hook_executor();
    init_hook_metadata();
    init_ls();
    init_mcp2();
    init_mcp_allowlist_precheck();
    init_mcp_disk_catalog();
    init_symbolic_path_args();
    init_mini_swe_agent_bash();
    init_pi_bash();
    init_pi_edit();
    init_pi_find();
    init_pi_grep();
    init_pi_ls();
    init_pi_read();
    init_pi_write();
    init_read();
    init_readonly_resource_accessor();
    init_record_screen();
    init_remote();
    init_request_context();
    init_request_context_parts();
    init_resource_provider();
    init_resource_names();
    init_serialization();
    init_shell();
    init_shell_allowlist_precheck();
    init_shell_control();
    init_shell_hook_approval();
    init_shell_stream();
    init_smart_mode_classifier2();
    init_subagent();
    init_subagent_await();
    init_subagent_control();
    init_subagent_final_message();
    init_subagent_lifecycle_state_machine();
    init_subagent_lifecycle_store();
    init_subagent_queue();
    init_subagent_required_global_commands();
    init_wakeup();
    init_web_fetch_allowlist_precheck();
    init_write();
  }
});
function isSubagentRun(options2) {
  return options2.subagentTypeName !== void 0 && options2.subagentTypeName !== "";
}
function buildLineageRequestHeaders(options2) {
  return {
    ...(options2.parentRequestId !== void 0 ? {
      "x-parent-request-id": sanitizeHeaderValue(options2.parentRequestId)
    } : {}),
    ...(options2.rootParentRequestId !== void 0 ? {
      "x-root-parent-request-id": sanitizeHeaderValue(options2.rootParentRequestId)
    } : {}),
    ...(options2.parentAgentToolCallId !== void 0 ? {
      "x-parent-agent-tool-call-id": sanitizeHeaderValue(options2.parentAgentToolCallId)
    } : {}),
    ...(options2.directMetaParentChildSubagent === true ? {
      "x-direct-meta-parent-child-subagent": "true"
    } : {})
  };
}
function buildInferenceProxyJwtHeaders() {
  const env = globalThis.process?.env;
  const jwt = env?.INFERENCE_PROXY_JWT?.trim();
  if (jwt === void 0 || jwt === "" || jwt.startsWith("$")) {
    return {};
  }
  return {
    [INFERENCE_AUTHENTICATION_JWT_HEADER_NAME]: jwt
  };
}
var sanitizeHeaderValue, INFERENCE_AUTHENTICATION_JWT_HEADER_NAME;
var init_common2 = __esm({
  "../agent-client/dist/common.js"() {
    "use strict";

    init_dist8();
    sanitizeHeaderValue = value => String(value).replace(/[\r\n]/g, "");
    INFERENCE_AUTHENTICATION_JWT_HEADER_NAME = "x-inference-authentication-jwt";
  }
});
var __protoPackage107, __protoMessage3106, LocalPromptQualityInvocationStatus, LocalAgentMailboxGapReason, LocalAgentMailboxEndedReason, ClientHeartbeat, PrewarmRequest, AgentClientMessage, TtftBreakdown, AgentServerMessage, NameAgentRequest, NameAgentResponse, UpdateConversationMetadataRequest, UpdateConversationMetadataResponse, GetPromptContextUsageRequest, GetPromptContextUsageResponse, CreateTranscriptOverviewRequest, CreateTranscriptOverviewResponse, GetUsableModelsRequest, GetUsableModelsResponse, GetDefaultModelForCliRequest, GetDefaultModelForCliResponse, GetAllowedModelIntentsRequest, GetAllowedModelIntentsResponse, BlobEntry, UploadConversationBlobsRequest, UploadConversationBlobsResponse, LocalPromptQualityInvocation, UploadLocalAgentRunToPromptQualityRequest, UploadLocalAgentRunToPromptQualityResponse, GetSignedUrlForAttachedMediaRequest, GetSignedUrlForAttachedMediaResponse, NotifyConversationCloneRequest, NotifyConversationCloneResponse, GetNewChatNudgeLegacyModelPickerRequest, GetNewChatNudgeLegacyModelPickerResponse, NudgeBumpVariant, NudgeAskVariant, NudgeSilentSwitchVariant, NewChatNudge, ListLocalSubscriptionToolsRequest, LocalSubscriptionToolDefinition, ListLocalSubscriptionToolsResponse, CallLocalSubscriptionToolRequest, CallLocalSubscriptionToolResponse, SubscriptionDeliveryEntry, SubscriptionRemovedEntry, LocalAgentMailboxEntry, StreamLocalAgentMailboxRequest, StreamLocalAgentMailboxRequest_ConversationCursor, LocalAgentMailboxDelivery, LocalAgentMailboxGap, LocalAgentMailboxEnded, StreamLocalAgentMailboxHeartbeat, StreamLocalAgentMailboxResponse, GetNewChatNudgeParameterizedModelPickerRequest, GetNewChatNudgeParameterizedModelPickerResponse, NewChatNudgeV2;