"use strict";

    import_node_url7 = require("node:url");
    init_dist8();
    init_dist5();
    init_dist19();
    init_dist2();
    init_dist();
    init_dist20();
    init_dist4();
    init_agent_pb();
    init_selected_context_pb();
    init_todo_tool_pb();
    init_privacy_mode_pb();
    init_agent_v1();
    init_dist12();
    init_dist3();
    init_synthetic_user_message();
    init_common5();
    init_context_processing();
    init_conversation_image_presence();
    init_mode_processing();
    init_project_send_message_visibility_reminder();
    init_project_prompt();
    init_recent_user_message_ids();
    init_serde2();
    init_struct_binary_chunks();
    init_subagent_dispatch_step();
    init_subagent_run_completion();
    init_subagent_config();
    init_prompt_reference_contract();
    init_user_turn_text();
    init_agent_config();
    init_prompt_context_usage_tree_retention();
    init_prompt_xml_escape();
    init_request_id();
    __addDisposableResource58 = function (env, value, async) {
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
    __disposeResources58 = (function (SuppressedError2) {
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
    __classPrivateFieldGet2 = function (receiver, state, kind, f2) {
      if (kind === "a" && !f2) throw new TypeError("Private accessor was defined without a getter");
      if (typeof state === "function" ? receiver !== state || !f2 : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return kind === "m" ? f2 : kind === "a" ? f2.call(receiver) : f2 ? f2.value : state.get(receiver);
    };
    _logger3 = createLogger("@anysphere/agent:state");
    textDecoder2 = new TextDecoder();
    MODEL_SWITCH_REMINDER = `<system_reminder>
Earlier turns were produced by a different AI model. It may have called tools that are no longer available to you. Call only the tools currently defined for you, using your current schemas, and follow your own response style rather than imitating the prior model's behavior.
</system_reminder>`;
    NO_SIMULATED_MESSAGE_FIELDS = {
      isSimulatedMsg: void 0,
      simulatedMsgReason: void 0
    };
    DYNAMIC_TOOL_OFFLOAD_REMINDER_MIN_GROWTH = 2;
    PREVIOUS_RECORDED_DYNAMIC_TOOL_COUNT_SCAN_LIMIT = 16;
    SERIALIZE_MESSAGE_SLOW_THRESHOLD_MS = 1;
    stateSnapshotDuration = createHistogram("agent.ttft.createTurn.stateSnapshotMs", {
      description: "Time for computeNewStructure + serialize + getBlobId at the start of createAgentTurn",
      labelNames: ["overlap"]
    });
    snapshotJoinWaitDuration = createHistogram("agent.ttft.createTurn.snapshotJoinWaitMs", {
      description: "Time the overlap treatment waits for the pre-turn snapshot after selected-context processing"
    });
    overlapSavedDuration = createHistogram("agent.ttft.createTurn.overlapSavedMs", {
      description: "Wall-clock pre-turn snapshot time hidden by concurrent turn preparation in the overlap treatment"
    });
    dynamicToolsOffloadReminderInjected = createCounter("agent.dynamic_tools.offload_reminder_injected", {
      description: "Turns whose prompt received the dynamic-tools offload system reminder",
      labelNames: ["named", "user.is_dev"]
    });
    userMessageBlobDuration = createHistogram("agent.ttft.createTurn.userMessageBlobMs", {
      description: "Time to serialize, hash, and persist the user message blob at the end of createAgentTurn"
    });
    previousRecordedDynamicToolCountScanTurns = createHistogram("agent.dynamic_tool_count.scan_turns", {
      description: "Turns inspected looking for the previous recorded dynamic tool count.",
      labelNames: ["outcome"]
    });
    conversationStateRestoreDurationMs = createHistogram("agent.conversation_state.restore.duration_ms", {
      description: "Wall time for fromConversationStateStructure (KV blob loads + handle setup).",
      labelNames: ["crossed_large_threshold"]
    });
    conversationStateRestoreRootPromptMessageCount = createHistogram("agent.conversation_state.restore.root_prompt_message_count", {
      description: "Count of root prompt message blobs loaded (one getBlob per persisted message).",
      labelNames: ["crossed_large_threshold"]
    });
    conversationStateRestoreTurnReferenceCount = createHistogram("agent.conversation_state.restore.turn_reference_count", {
      description: "Count of lazy turn references in persisted state (not materialized here).",
      labelNames: ["crossed_large_threshold"]
    });
    conversationStateRestoreFileStatePathCount = createHistogram("agent.conversation_state.restore.file_state_path_count", {
      description: "Number of paths in file_states_v2.",
      labelNames: ["crossed_large_threshold"]
    });
    conversationStateRestoreTotalBytes = createHistogram("agent.conversation_state.restore.total_restored_bytes", {
      description: "Bytes eagerly loaded during restore (root prompt blobs).",
      labelNames: ["crossed_large_threshold"]
    });
    conversationStateRestorePhaseMs = createHistogram("agent.conversation_state.restore.phase_ms", {
      description: "Wall time for each phase of fromConversationStateStructure (root prompt blob loads, file-state wiring, subagent state refs, other setup). Sum \u2248 restore.duration_ms.",
      labelNames: ["phase", "crossed_large_threshold"]
    });
    conversationStateRestoreBlobFetchConcurrency = createHistogram("agent.conversation_state.restore.blob_fetch_concurrency", {
      description: "Effective max concurrent blob reads for this restore (agent_state_restore_config.blob_fetch_concurrency after schema validation; the 32 fallback means the console value was absent or failed to parse)."
    });
    conversationStateComputeRootPromptMode = createCounter("agent.conversation_state.compute.root_prompt_mode", {
      description: "Counts whether computeNewStructure rebuilt root prompt blobs or reused a persisted prefix.",
      labelNames: ["mode"]
    });
    askQuestionStepSettlement = createCounter("agent.conversation_state.ask_question_settlement", {
      description: "Delivered ask_question answers by whether their open `async` step was rewritten, had already settled, or was not found within the search bounds.",
      labelNames: ["outcome"]
    });
    ASK_QUESTION_SETTLEMENT_MAX_TURNS = 20;
    ASK_QUESTION_SETTLEMENT_MAX_STEP_READS = 400;
    LARGE_RESTORE_TOTAL_BYTES = 2 * 1024 * 1024;
    LARGE_RESTORE_IMAGE_BYTES = 512 * 1024;
    SLOW_RESTORE_DURATION_MS = 200;
    RESTORE_BLOB_FETCH_CONCURRENCY = 32;
    MENTIONED_AGENT_IDS_LIMIT = 256;
    serializedMessageCache = new WeakMap();
    coreToRedactedMap = new WeakMap();
    serializedSubagentStateCache = new WeakMap();
    ShellConversationTurnHandle = class extends Writeable {
      constructor(blobStore, serdes, turnStructure, blobId = void 0) {
        super();
        this.blobStore = blobStore;
        this.serdes = serdes;
        this.turnStructure = turnStructure;
        this.blobId = blobId;
        this.dirty = false;
        this.mutations = 0;
        this.shellCommand = new LazyReference(serdes.shellCommand, blobStore, this.turnStructure.shellCommand);
        this.shellOutput = new LazyReference(serdes.shellOutput, blobStore, this.turnStructure.shellOutput);
      }
      serialize() {
        return conversationTurnStructureSerde2.serialize(new ConversationTurnStructure({
          turn: {
            case: "shellConversationTurn",
            value: this.turnStructure
          }
        }));
      }
      markDirty() {
        this.dirty = true;
        this.mutations += 1;
      }
      async writeToBlobStore(ctx) {
        if (!this.dirty && this.blobId !== void 0) {
          return this.blobId;
        }
        const mutations = this.mutations;
        const newShellCommandBlobId = await this.shellCommand.writeToBlobStore(ctx);
        const newShellOutputBlobId = await this.shellOutput.writeToBlobStore(ctx);
        const newTurnStructure = new ShellConversationTurnStructure({
          shellCommand: new Uint8Array(newShellCommandBlobId),
          shellOutput: new Uint8Array(newShellOutputBlobId)
        });
        const serializedWrapper = conversationTurnStructureSerde2.serialize(new ConversationTurnStructure({
          turn: {
            case: "shellConversationTurn",
            value: newTurnStructure
          }
        }));
        const newBlobId = await getBlobId(serializedWrapper);
        if (this.blobId !== void 0 && isEqual(this.blobId, newBlobId)) {
          if (this.mutations === mutations) this.dirty = false;
          return this.blobId;
        }
        getBlobMetadataCallback(this.blobStore)?.({
          blobId: newBlobId,
          blobType: {
            kind: "proto",
            typeName: "agent.v1.ConversationTurnStructure"
          }
        });
        await this.blobStore.setBlob(ctx, newBlobId, serializedWrapper);
        if (this.mutations === mutations) {
          this.turnStructure = newTurnStructure;
          this.blobId = newBlobId;
          this.dirty = false;
        }
        return newBlobId;
      }
      recordShellOutput(shellOutput) {
        this.shellOutput.set(shellOutput);
        this.markDirty();
      }
    };
    AgentConversationTurnHandle = class extends Writeable {
      constructor(blobStore, serdes, privacyMode, turnStructure, rootPromptBuilder, blobId = void 0) {
        super();
        this.blobStore = blobStore;
        this.serdes = serdes;
        this.privacyMode = privacyMode;
        this.turnStructure = turnStructure;
        this.rootPromptBuilder = rootPromptBuilder;
        this.blobId = blobId;
        this.dirty = false;
        this.mutations = 0;
        this.userMessage = new LazyReference(serdes.userMessage, blobStore, turnStructure.userMessage);
        this.steps = turnStructure.steps.map(blobId2 => new LazyReference(serdes.conversationStep, blobStore, blobId2));
        this.sendMessageStepIndices = turnStructure.sendMessageStepIndices.filter(index => index < this.steps.length);
        this.appSecretsRequestStepIndices = turnStructure.appSecretsRequestStepIndices.filter(index => index < this.steps.length);
        this.subagentDispatchSteps = turnStructure.subagentDispatchSteps.filter(dispatch => dispatch.stepIndex < this.steps.length);
      }
      getInnerStructure() {
        return this.turnStructure;
      }
      hasSendMessageCall() {
        return this.sendMessageStepIndices.length > 0;
      }
      getPendingLongReasoningReminder() {
        const pending = this.turnStructure.longReasoningReminder;
        return pending === void 0 ? void 0 : {
          remainingDelayCalls: pending.remainingDelayCalls
        };
      }
      setPendingLongReasoningReminder(pending) {
        this.turnStructure.longReasoningReminder = pending === void 0 ? void 0 : new LongReasoningReminderState({
          remainingDelayCalls: pending.remainingDelayCalls
        });
        this.markDirty();
      }
      hasLoggedLongReasoningReminderExposure() {
        return this.turnStructure.longReasoningReminderExposureLogged;
      }
      markLongReasoningReminderExposureLogged() {
        if (this.turnStructure.longReasoningReminderExposureLogged) {
          return;
        }
        this.turnStructure.longReasoningReminderExposureLogged = true;
        this.markDirty();
      }
      setUserMessage(userMessage) {
        this.userMessage.set(userMessage);
        this.markDirty();
      }
      completeOpenMessageStep(completedAtMs) {
        const open8 = this.openMessageStep;
        if (open8 === void 0) {
          return;
        }
        const message = open8.step.message;
        switch (message.case) {
          case "assistantMessage":
          case "thinkingMessage":
            {
              if (message.value.completedAtMs === void 0) {
                message.value.completedAtMs = completedAtMs;
                open8.reference.set(open8.step);
                this.markDirty();
              }
              break;
            }
          case "toolCall":
          case void 0:
            break;
          default:
            {
              const _exhaustive = message;
              throw new TypeError(`Unhandled conversation step: ${_exhaustive}`);
            }
        }
        this.openMessageStep = void 0;
      }
      trackOpenMessageStep(reference, step) {
        const message = step.message;
        if ((message.case === "assistantMessage" || message.case === "thinkingMessage") && message.value.completedAtMs === void 0) {
          this.openMessageStep = {
            reference,
            step
          };
        } else {
          this.openMessageStep = void 0;
        }
      }
      pushMessageStep(step) {
        const redactedStep = toRedactedConversationStep(step, this.privacyMode);
        const reference = new EagerReference(this.serdes.conversationStep, this.blobStore, redactedStep);
        this.steps.push(reference);
        this.trackOpenMessageStep(reference, redactedStep);
      }
      serialize() {
        return conversationTurnStructureSerde2.serialize(new ConversationTurnStructure({
          turn: {
            case: "agentConversationTurn",
            value: this.turnStructure
          }
        }));
      }
      appendPromptMessages(messages) {
        this.rootPromptBuilder.appendMessages(messages);
      }
      createToolCallStep(toolCall, toolCallId) {
        const toolCallWithId = toolCallId !== void 0 ? {
          ...toolCall,
          toolCallId
        } : toolCall;
        return {
          _privacyMode: this.privacyMode,
          message: {
            case: "toolCall",
            value: toolCallWithId
          }
        };
      }
      noteSubagentDispatchStep(step, stepIndex) {
        if (step.message.case !== "toolCall") {
          return;
        }
        const dispatch = subagentDispatchStepFromToolCall(step.message.value, stepIndex);
        const existingIndex = this.subagentDispatchSteps.findIndex(entry => entry.stepIndex === stepIndex);
        if (dispatch === void 0) {
          if (existingIndex !== -1) {
            this.subagentDispatchSteps.splice(existingIndex, 1);
          }
          return;
        }
        if (existingIndex === -1) {
          this.subagentDispatchSteps.push(dispatch);
        } else {
          this.subagentDispatchSteps[existingIndex] = dispatch;
        }
      }
      appendToolCallStep(step) {
        const index = this.steps.length;
        if (isSendMessageStep(step)) {
          this.sendMessageStepIndices.push(index);
        }
        if (isAppSecretsRequestStep(step)) {
          this.appSecretsRequestStepIndices.push(index);
        }
        this.noteSubagentDispatchStep(step, index);
        this.steps.push(new EagerReference(this.serdes.conversationStep, this.blobStore, step));
        this.markDirty();
      }
      recordToolCall(toolCall, toolCallId) {
        this.completeOpenMessageStep(toolCall.startedAtMs ?? BigInt(Date.now()));
        const redactedStep = this.createToolCallStep(toolCall, toolCallId);
        this.appendToolCallStep(redactedStep);
      }
      async upsertToolCall(ctx, toolCall, toolCallId) {
        this.completeOpenMessageStep(toolCall.startedAtMs ?? BigInt(Date.now()));
        const redactedStep = this.createToolCallStep(toolCall, toolCallId);
        for (let i = this.steps.length - 1; i >= 0; i--) {
          const step = await this.steps[i].get(ctx);
          if (step.message.case === "toolCall" && step.message.value.toolCallId === toolCallId) {
            this.steps[i].set(redactedStep);
            this.noteSubagentDispatchStep(redactedStep, i);
            this.markDirty();
            return;
          }
        }
        this.appendToolCallStep(redactedStep);
      }
      async settleAsyncAskQuestionSteps(ctx, pending, budget) {
        let rewritten = 0;
        for (let i = this.steps.length - 1; i >= 0 && pending.size > 0; i--) {
          if (budget.stepReads <= 0) {
            break;
          }
          budget.stepReads -= 1;
          const reference = this.steps[i];
          const step = await reference.get(ctx);
          if (step.message.case !== "toolCall") {
            continue;
          }
          const toolCall = step.message.value;
          const toolCallId = toolCall.toolCallId ?? "";
          const result = pending.get(toolCallId);
          if (result === void 0) {
            continue;
          }
          pending.delete(toolCallId);
          if (toolCall.tool.case !== "askQuestionToolCall" || toolCall.tool.value.result?.result.case !== "async") {
            continue;
          }
          reference.set({
            ...step,
            message: {
              case: "toolCall",
              value: {
                ...toolCall,
                tool: {
                  case: "askQuestionToolCall",
                  value: {
                    ...toolCall.tool.value,
                    result
                  }
                }
              }
            }
          });
          this.markDirty();
          rewritten += 1;
        }
        return rewritten;
      }
      async recordThinking(ctx, text4, durationMs2, startedAtMs, completedAtMs) {
        if (this.steps.length > 0) {
          const lastStepReference = this.steps.at(-1);
          const lastStep = await lastStepReference.get(ctx);
          if (lastStep.message.case === "thinkingMessage" && lastStep.message.value.completedAtMs === void 0 && !((lastStep.message.value.durationMs ?? 0) > 0)) {
            const newStep = {
              _privacyMode: this.privacyMode,
              message: {
                case: "thinkingMessage",
                value: {
                  _privacyMode: this.privacyMode,
                  text: lastStep.message.value.text.safeTransform(existingText => existingText + text4),
                  durationMs: durationMs2 ?? 0,
                  startedAtMs: lastStep.message.value.startedAtMs ?? startedAtMs ?? BigInt(Date.now()),
                  completedAtMs
                }
              }
            };
            lastStepReference.set(newStep);
            this.trackOpenMessageStep(lastStepReference, newStep);
          } else {
            if (text4.length === 0) {
              return;
            }
            const newStep = new ConversationStep({
              message: {
                case: "thinkingMessage",
                value: new ThinkingMessage({
                  text: text4,
                  durationMs: durationMs2,
                  startedAtMs: startedAtMs ?? BigInt(Date.now()),
                  completedAtMs
                })
              }
            });
            this.pushMessageStep(newStep);
          }
        } else {
          if (text4.length === 0) {
            return;
          }
          const newStep = new ConversationStep({
            message: {
              case: "thinkingMessage",
              value: new ThinkingMessage({
                text: text4,
                durationMs: durationMs2,
                startedAtMs: startedAtMs ?? BigInt(Date.now()),
                completedAtMs
              })
            }
          });
          this.pushMessageStep(newStep);
        }
        this.markDirty();
      }
      async recordText(ctx, text4, startedAtMs, completedAtMs) {
        if (this.steps.length > 0) {
          const lastStepReference = this.steps.at(-1);
          const lastStep = await lastStepReference.get(ctx);
          if (lastStep.message.case === "assistantMessage" && lastStep.message.value.completedAtMs === void 0) {
            const newStep = {
              _privacyMode: this.privacyMode,
              message: {
                case: "assistantMessage",
                value: {
                  _privacyMode: this.privacyMode,
                  text: lastStep.message.value.text.safeTransform(existingText => existingText + text4),
                  startedAtMs: lastStep.message.value.startedAtMs ?? startedAtMs ?? BigInt(Date.now()),
                  completedAtMs
                }
              }
            };
            lastStepReference.set(newStep);
            this.trackOpenMessageStep(lastStepReference, newStep);
          } else {
            if (text4.length === 0) {
              return;
            }
            const newStep = new ConversationStep({
              message: {
                case: "assistantMessage",
                value: new AssistantMessage({
                  text: text4,
                  startedAtMs: startedAtMs ?? BigInt(Date.now()),
                  completedAtMs
                })
              }
            });
            this.pushMessageStep(newStep);
          }
        } else {
          if (text4.length === 0) {
            return;
          }
          const newStep = new ConversationStep({
            message: {
              case: "assistantMessage",
              value: new AssistantMessage({
                text: text4,
                startedAtMs: startedAtMs ?? BigInt(Date.now()),
                completedAtMs
              })
            }
          });
          this.pushMessageStep(newStep);
        }
        this.markDirty();
      }
      markDirty() {
        this.dirty = true;
        this.mutations += 1;
      }
      async writeToBlobStore(ctx) {
        if (!this.dirty && this.blobId !== void 0) {
          return this.blobId;
        }
        const mutations = this.mutations;
        const steps = [...this.steps];
        const sendMessageStepIndices = [...this.sendMessageStepIndices];
        const appSecretsRequestStepIndices = [...this.appSecretsRequestStepIndices];
        const subagentDispatchSteps = [...this.subagentDispatchSteps];
        const newUserMessageBlobId = await this.userMessage.writeToBlobStore(ctx);
        const newStepsBlobIds = await Promise.all(steps.map(step => step.writeToBlobStore(ctx)));
        const newInnerStructure = new AgentConversationTurnStructure({
          userMessage: new Uint8Array(newUserMessageBlobId),
          steps: newStepsBlobIds,
          sendMessageStepIndices,
          appSecretsRequestStepIndices,
          subagentDispatchSteps,
          ...(this.turnStructure.requestId && {
            requestId: this.turnStructure.requestId
          }),
          ...(this.turnStructure.encryptedModel !== void 0 && this.turnStructure.encryptedModel.length > 0 ? {
            encryptedModel: this.turnStructure.encryptedModel
          } : {}),
          ...(this.turnStructure.dynamicToolCount !== void 0 ? {
            dynamicToolCount: this.turnStructure.dynamicToolCount,
            dynamicToolNames: [...this.turnStructure.dynamicToolNames]
          } : {}),
          ...(this.turnStructure.routedModelDisplayName !== void 0 && this.turnStructure.routedModelDisplayName.length > 0 ? {
            routedModelDisplayName: this.turnStructure.routedModelDisplayName
          } : {}),
          ...(this.turnStructure.userMessageId !== void 0 && this.turnStructure.userMessageId.trim().length > 0 ? {
            userMessageId: this.turnStructure.userMessageId.trim()
          } : {}),
          ...(this.turnStructure.longReasoningReminder === void 0 ? {} : {
            longReasoningReminder: new LongReasoningReminderState({
              remainingDelayCalls: this.turnStructure.longReasoningReminder.remainingDelayCalls
            })
          }),
          longReasoningReminderExposureLogged: this.turnStructure.longReasoningReminderExposureLogged
        });
        const serializedWrapper = conversationTurnStructureSerde2.serialize(new ConversationTurnStructure({
          turn: {
            case: "agentConversationTurn",
            value: newInnerStructure
          }
        }));
        const newBlobId = await getBlobId(serializedWrapper);
        if (this.blobId !== void 0 && isEqual(this.blobId, newBlobId)) {
          if (this.mutations === mutations) this.dirty = false;
          return this.blobId;
        }
        getBlobMetadataCallback(this.blobStore)?.({
          blobId: newBlobId,
          blobType: {
            kind: "proto",
            typeName: "agent.v1.ConversationTurnStructure"
          }
        });
        await this.blobStore.setBlob(ctx, newBlobId, serializedWrapper);
        if (this.mutations === mutations) {
          this.turnStructure = newInnerStructure;
          this.blobId = newBlobId;
          this.dirty = false;
        }
        return newBlobId;
      }
    };