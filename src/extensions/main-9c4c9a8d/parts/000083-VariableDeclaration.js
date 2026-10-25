const SubagentRunState = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.SubagentRunState", () => [{
      no: 1,
      name: "parent_tool_call_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "subagent_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "environment",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(_subagents_pb_js__WEBPACK_IMPORTED_MODULE_1__.SubagentExecutionEnvironment)
    }, {
      no: 4,
      name: "status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(SubagentRunStatus)
    }, {
      no: 5,
      name: "title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "detail",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 7,
      name: "transcript_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 8,
      name: "output_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 9,
      name: "completed_timestamp_ms",
      kind: "scalar",
      T: 4 /* ScalarType.UINT64 */,
      opt: true
    }, {
      no: 10,
      name: "completion_reason",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(_subagents_pb_js__WEBPACK_IMPORTED_MODULE_1__.BackgroundTaskCompletionReason),
      opt: true
    }]);

    /**
     * A step of the turn that dispatched a subagent. Recorded on the turn so a
     * client can recognise the step, and whether its subagent kept running after
     * the call returned, without loading the step blob.
     *
     * @generated from message agent.v1.SubagentDispatchStep
     */
    const SubagentDispatchStep = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.SubagentDispatchStep", () => [{
      no: 1,
      name: "step_index",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 2,
      name: "tool_call_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "tool",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(SubagentDispatchTool)
    }, {
      no: 4,
      name: "backgrounded",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message agent.v1.CancelSubagentAction
     */
    const CancelSubagentAction = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.CancelSubagentAction", () => [{
      no: 1,
      name: "subagent_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message agent.v1.BackgroundShellAction
     */
    const BackgroundShellAction = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.BackgroundShellAction", () => [{
      no: 1,
      name: "tool_call_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message agent.v1.BackgroundSubagentAction
     */
    const BackgroundSubagentAction = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.BackgroundSubagentAction", () => [{
      no: 1,
      name: "tool_call_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message agent.v1.InterruptedPendingToolCallResolution
     */
    const InterruptedPendingToolCallResolution = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.InterruptedPendingToolCallResolution", () => [{
      no: 1,
      name: "tool_call_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "shell_result",
      kind: "message",
      T: _shell_exec_pb_js__WEBPACK_IMPORTED_MODULE_63__.ShellResult,
      oneof: "resolution"
    }, {
      no: 3,
      name: "task_result",
      kind: "message",
      T: TaskResult,
      oneof: "resolution"
    }]);

    /**
     * @generated from message agent.v1.InterruptedPendingToolCallResolutions
     */
    const InterruptedPendingToolCallResolutions = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.InterruptedPendingToolCallResolutions", () => [{
      no: 1,
      name: "resolutions",
      kind: "message",
      T: InterruptedPendingToolCallResolution,
      repeated: true
    }]);

    /**
     * @generated from message agent.v1.ConversationHistory
     */
    const ConversationHistory = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.ConversationHistory", () => [{
      no: 1,
      name: "messages",
      kind: "message",
      T: ConversationHistoryMessage,
      repeated: true
    }, {
      no: 2,
      name: "replace_user_info",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message agent.v1.ConversationHistoryMessage
     */
    const ConversationHistoryMessage = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.ConversationHistoryMessage", () => [{
      no: 1,
      name: "user",
      kind: "message",
      T: ConversationHistoryUserMessage,
      oneof: "message"
    }, {
      no: 2,
      name: "assistant",
      kind: "message",
      T: ConversationHistoryAssistantMessage,
      oneof: "message"
    }, {
      no: 3,
      name: "tool",
      kind: "message",
      T: ConversationHistoryToolMessage,
      oneof: "message"
    }]);

    /**
     * @generated from message agent.v1.ConversationHistoryUserMessage
     */
    const ConversationHistoryUserMessage = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.ConversationHistoryUserMessage", () => [{
      no: 1,
      name: "content",
      kind: "message",
      T: ConversationHistoryUserContent,
      repeated: true
    }]);

    /**
     * @generated from message agent.v1.ConversationHistoryUserContent
     */
    const ConversationHistoryUserContent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.ConversationHistoryUserContent", () => [{
      no: 1,
      name: "text",
      kind: "message",
      T: ConversationHistoryTextContent,
      oneof: "content"
    }, {
      no: 2,
      name: "image",
      kind: "message",
      T: ConversationHistoryImageContent,
      oneof: "content"
    }]);

    /**
     * @generated from message agent.v1.ConversationHistoryTextContent
     */
    const ConversationHistoryTextContent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.ConversationHistoryTextContent", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message agent.v1.ConversationHistoryImageContent
     */
    const ConversationHistoryImageContent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.ConversationHistoryImageContent", () => [{
      no: 1,
      name: "data",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "mime_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message agent.v1.ConversationHistoryAssistantMessage
     */
    const ConversationHistoryAssistantMessage = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.ConversationHistoryAssistantMessage", () => [{
      no: 1,
      name: "content",
      kind: "message",
      T: ConversationHistoryAssistantContent,
      repeated: true
    }]);

    /**
     * @generated from message agent.v1.ConversationHistoryAssistantContent
     */
    const ConversationHistoryAssistantContent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.ConversationHistoryAssistantContent", () => [{
      no: 1,
      name: "text",
      kind: "message",
      T: ConversationHistoryTextContent,
      oneof: "content"
    }, {
      no: 2,
      name: "reasoning",
      kind: "message",
      T: ConversationHistoryReasoningContent,
      oneof: "content"
    }, {
      no: 3,
      name: "redacted_reasoning",
      kind: "message",
      T: ConversationHistoryRedactedReasoningContent,
      oneof: "content"
    }, {
      no: 4,
      name: "tool_call",
      kind: "message",
      T: ConversationHistoryToolCall,
      oneof: "content"
    }]);

    /**
     * @generated from message agent.v1.ConversationHistoryReasoningContent
     */
    const ConversationHistoryReasoningContent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.ConversationHistoryReasoningContent", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "signature",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message agent.v1.ConversationHistoryRedactedReasoningContent
     */
    const ConversationHistoryRedactedReasoningContent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.ConversationHistoryRedactedReasoningContent", () => [{
      no: 1,
      name: "data",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message agent.v1.ConversationHistoryToolCall
     */
    const ConversationHistoryToolCall = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.ConversationHistoryToolCall", () => [{
      no: 1,
      name: "tool_call_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "tool_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "args_json",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message agent.v1.ConversationHistoryToolMessage
     */
    const ConversationHistoryToolMessage = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.ConversationHistoryToolMessage", () => [{
      no: 1,
      name: "tool_call_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "tool_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "content",
      kind: "message",
      T: ConversationHistoryToolResultContent,
      repeated: true
    }, {
      no: 4,
      name: "is_error",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 5,
      name: "hook_additional_contexts",
      kind: "message",
      T: _hook_additional_context_pb_js__WEBPACK_IMPORTED_MODULE_61__.HookAdditionalContext,
      repeated: true
    }]);

    /**
     * @generated from message agent.v1.ConversationHistoryToolResultContent
     */
    const ConversationHistoryToolResultContent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.ConversationHistoryToolResultContent", () => [{
      no: 1,
      name: "text",
      kind: "message",
      T: ConversationHistoryTextContent,
      oneof: "content"
    }, {
      no: 2,
      name: "image",
      kind: "message",
      T: ConversationHistoryImageContent,
      oneof: "content"
    }]);

    /**
     * @generated from message agent.v1.UserMessageAction
     */
    const UserMessageAction = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.UserMessageAction", () => [{
      no: 1,
      name: "user_message",
      kind: "message",
      T: UserMessage
    }, {
      no: 2,
      name: "request_context",
      kind: "message",
      T: _request_context_exec_pb_js__WEBPACK_IMPORTED_MODULE_62__.RequestContext
    }, {
      no: 3,
      name: "send_to_interaction_listener",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 4,
      name: "prepend_user_messages",
      kind: "message",
      T: UserMessage,
      repeated: true
    }, {
      no: 6,
      name: "interrupted_pending_tool_call_resolutions",
      kind: "message",
      T: InterruptedPendingToolCallResolutions,
      opt: true
    }, {
      no: 7,
      name: "conversation_history",
      kind: "message",
      T: ConversationHistory,
      opt: true
    }, {
      no: 8,
      name: "trailing_conversation_history",
      kind: "message",
      T: ConversationHistory,
      opt: true
    }]);

    /**
     * A structurally batchable set of system-generated subscription notifications.
     * The agent adapts these to the user-message handler at its action boundary.
     *
     * @generated from message agent.v1.SubscriptionNotificationAction
     */
    const SubscriptionNotificationAction = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.SubscriptionNotificationAction", () => [{
      no: 1,
      name: "notifications",
      kind: "message",
      T: UserMessage,
      repeated: true
    }, {
      no: 2,
      name: "request_context",
      kind: "message",
      T: _request_context_exec_pb_js__WEBPACK_IMPORTED_MODULE_62__.RequestContext
    }, {
      no: 3,
      name: "send_to_interaction_listener",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * Fieldless: continuation always rereads the conversation's current GoalState.
     *
     * @generated from message agent.v1.GoalContinuationAction
     */
    const GoalContinuationAction = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.GoalContinuationAction", []);

    /**
     * Injects context into the active run at the next safe model-sampling
     * boundary (after the current response and all required foreground tool
     * results, before the next model request) without cancelling in-flight work.
     * See docs/rfcs/RFC-agent-active-context-injection.md.
     *
     * @generated from message agent.v1.InjectContextAction
     */
    const InjectContextAction = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.InjectContextAction", () => [{
      no: 1,
      name: "injection_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "expected_run_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "user_context",
      kind: "message",
      T: UserContextInjection,
      oneof: "payload"
    }, {
      no: 4,
      name: "system_context",
      kind: "message",
      T: SystemContextInjection,
      oneof: "payload"
    }]);

    /**
     * User-authored steer content: the full composer user-content envelope,
     * snapshotted at admission. Delivered as a visible, attributed user turn
     * inside the same run. Steers add context only; run configuration overrides
     * (model, modes, tool configuration) are not valid injection content.
     *
     * @generated from message agent.v1.UserContextInjection
     */
    const UserContextInjection = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.UserContextInjection", () => [{
      no: 1,
      name: "user_message",
      kind: "message",
      T: UserMessage
    }, {
      no: 2,
      name: "request_context",
      kind: "message",
      T: _request_context_exec_pb_js__WEBPACK_IMPORTED_MODULE_62__.RequestContext
    }]);

    /**
     * Hidden prompt context from an allowlisted first-party producer (e.g.
     * Check in). Never merged into a user message; carries no user attribution
     * and grants no authority to third-party content.
     *
     * @generated from message agent.v1.SystemContextInjection
     */
    const SystemContextInjection = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.SystemContextInjection", () => [{
      no: 1,
      name: "producer",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "content",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * Lifecycle of an admitted context injection. Admission is idempotent by
     * injection_id; a delivered injection is checkpointed before the next model
     * sample. All user injections claimed at one safe boundary share a
     * delivery_batch_id and are delivered as one visible user turn and one model
     * sample.
     *
     * @generated from message agent.v1.ContextInjectionState
     */
    const ContextInjectionState = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.ContextInjectionState", () => [{
      no: 1,
      name: "queued",
      kind: "message",
      T: ContextInjectionQueued,
      oneof: "state"
    }, {
      no: 2,
      name: "delivered",
      kind: "message",
      T: ContextInjectionDelivered,
      oneof: "state"
    }, {
      no: 3,
      name: "queued_for_next_turn",
      kind: "message",
      T: ContextInjectionQueuedForNextTurn,
      oneof: "state"
    }, {
      no: 4,
      name: "cancelled",
      kind: "message",
      T: ContextInjectionCancelled,
      oneof: "state"
    }, {
      no: 5,
      name: "rejected",
      kind: "message",
      T: ContextInjectionRejected,
      oneof: "state"
    }]);

    /**
     * @generated from message agent.v1.ContextInjectionQueued
     */
    const ContextInjectionQueued = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.ContextInjectionQueued", []);

    /**
     * @generated from message agent.v1.ContextInjectionDelivered
     */
    const ContextInjectionDelivered = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.ContextInjectionDelivered", () => [{
      no: 1,
      name: "step",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "delivery_batch_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "delivered_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }]);

    /**
     * @generated from message agent.v1.ContextInjectionQueuedForNextTurn
     */
    const ContextInjectionQueuedForNextTurn = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.ContextInjectionQueuedForNextTurn", []);

    /**
     * @generated from message agent.v1.ContextInjectionCancelled
     */
    const ContextInjectionCancelled = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.ContextInjectionCancelled", []);

    /**
     * @generated from message agent.v1.ContextInjectionRejected
     */
    const ContextInjectionRejected = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.ContextInjectionRejected", () => [{
      no: 1,
      name: "reason",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message agent.v1.SubmittedCustomMode
     */
    const SubmittedCustomMode = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.SubmittedCustomMode", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "label",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "source",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(CustomModeSource)
    }, {
      no: 6,
      name: "source_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 7,
      name: "source_hash",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 10,
      name: "managed_skill_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 11,
      name: "plugin_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 12,
      name: "plugin_snapshot_token",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message agent.v1.CustomModeDescriptor
     */
    const CustomModeDescriptor = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.CustomModeDescriptor", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "label",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "icon",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "color",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "source",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(CustomModeSource)
    }, {
      no: 7,
      name: "source_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 8,
      name: "source_hash",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 9,
      name: "managed_skill_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 10,
      name: "plugin_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 11,
      name: "plugin_snapshot_token",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message agent.v1.SubmittedExitedCustomMode
     */
    const SubmittedExitedCustomMode = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.SubmittedExitedCustomMode", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "label",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message agent.v1.CustomModeExitIntent
     */
    const CustomModeExitIntent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.CustomModeExitIntent", () => [{
      no: 1,
      name: "next_mode",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(AgentMode)
    }, {
      no: 2,
      name: "exited_mode",
      kind: "message",
      T: SubmittedExitedCustomMode
    }]);

    /**
     * @generated from message agent.v1.CustomModeIntent
     */
    const CustomModeIntent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.CustomModeIntent", () => [{
      no: 1,
      name: "enter",
      kind: "message",
      T: SubmittedCustomMode,
      oneof: "intent"
    }, {
      no: 2,
      name: "exit",
      kind: "message",
      T: CustomModeExitIntent,
      oneof: "intent"
    }]);

    /**
     * @generated from message agent.v1.CancelAction
     */
    const CancelAction = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.CancelAction", () => [{
      no: 1,
      name: "reason",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "interrupted_pending_tool_call_resolutions",
      kind: "message",
      T: InterruptedPendingToolCallResolutions,
      opt: true
    }]);

    /**
     * @generated from message agent.v1.ResumeAction
     */
    const ResumeAction = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.ResumeAction", () => [{
      no: 2,
      name: "request_context",
      kind: "message",
      T: _request_context_exec_pb_js__WEBPACK_IMPORTED_MODULE_62__.RequestContext
    }]);

    /**
     * @generated from message agent.v1.AsyncAskQuestionCompletionAction
     */
    const AsyncAskQuestionCompletionAction = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.AsyncAskQuestionCompletionAction", () => [{
      no: 1,
      name: "original_tool_call_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "original_args",
      kind: "message",
      T: _ask_question_tool_pb_js__WEBPACK_IMPORTED_MODULE_17__.AskQuestionArgs
    }, {
      no: 3,
      name: "result",
      kind: "message",
      T: _ask_question_tool_pb_js__WEBPACK_IMPORTED_MODULE_17__.AskQuestionResult
    }, {
      no: 4,
      name: "request_context",
      kind: "message",
      T: _request_context_exec_pb_js__WEBPACK_IMPORTED_MODULE_62__.RequestContext
    }]);

    /**
     * @generated from message agent.v1.SummarizeAction
     */
    const SummarizeAction = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.SummarizeAction", []);

    /**
     * @generated from message agent.v1.ShellCommandAction
     */
    const ShellCommandAction = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.ShellCommandAction", () => [{
      no: 1,
      name: "shell_command",
      kind: "message",
      T: ShellCommand
    }, {
      no: 2,
      name: "exec_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * Deprecated: use UserMessageAction with UserMessage.mode = AGENT_MODE_PLAN.
     *
     * @generated from message agent.v1.StartPlanAction
     * @deprecated
     */
    const StartPlanAction = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.StartPlanAction", () => [{
      no: 1,
      name: "user_message",
      kind: "message",
      T: UserMessage
    }, {
      no: 2,
      name: "request_context",
      kind: "message",
      T: _request_context_exec_pb_js__WEBPACK_IMPORTED_MODULE_62__.RequestContext
    }, {
      no: 3,
      name: "is_spec",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message agent.v1.ExecutePlanAction
     */
    const ExecutePlanAction = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.ExecutePlanAction", () => [{
      no: 1,
      name: "request_context",
      kind: "message",
      T: _request_context_exec_pb_js__WEBPACK_IMPORTED_MODULE_62__.RequestContext
    }, {
      no: 2,
      name: "plan",
      kind: "message",
      T: ConversationPlan,
      opt: true
    }, {
      no: 3,
      name: "plan_file_uri",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "plan_file_content",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "execution_mode",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(AgentMode)
    }, {
      no: 6,
      name: "kickoff_message_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 7,
      name: "plan_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 8,
      name: "plan_file_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message agent.v1.InteractionResponseMetadata
     */
    const InteractionResponseMetadata = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.InteractionResponseMetadata", () => [{
      no: 1,
      name: "interaction_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "response",
      kind: "message",
      T: InteractionResponse,
      opt: true
    }, {
      no: 3,
      name: "skipped_question_ids",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * Event-time display for a subscription delivery. Cross-source fields only
     * (Slack + GitHub + CI + timers). Stamped from delivery content already in
     * hand — not subscribe-time EventSubscriptionMetadata.
     *
     * @generated from message agent.v1.SubscriptionEventDisplay
     */
    const SubscriptionEventDisplay = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.SubscriptionEventDisplay", () => [{
      no: 1,
      name: "display_label",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 2,
      name: "resource_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "subscription_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message agent.v1.UserDisplayInfo
     */
    const UserDisplayInfo = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.UserDisplayInfo", () => [{
      no: 1,
      name: "user_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "display_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "email",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "profile_picture_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message agent.v1.ExecutePlanInfo
     */
    const ExecutePlanInfo = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.ExecutePlanInfo", () => [{
      no: 1,
      name: "plan_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "plan_title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message agent.v1.ProjectDetails
     */
    const ProjectDetails = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.ProjectDetails", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 2,
      name: "subagent",
      kind: "message",
      T: ProjectSubagentDetails,
      opt: true
    }, {
      no: 3,
      name: "side_chat",
      kind: "message",
      T: ProjectSideChatDetails,
      opt: true
    }, {
      no: 4,
      name: "init_description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message agent.v1.ProjectSubagentDetails
     */
    const ProjectSubagentDetails = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.ProjectSubagentDetails", () => [{
      no: 2,
      name: "store_dir",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message agent.v1.ProjectSideChatDetails
     */
    const ProjectSideChatDetails = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.ProjectSideChatDetails", () => [{
      no: 1,
      name: "store_dir",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);