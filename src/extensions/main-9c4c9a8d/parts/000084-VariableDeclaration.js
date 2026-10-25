const UserMessage = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.UserMessage", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "message_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "selected_context",
      kind: "message",
      T: _selected_context_pb_js__WEBPACK_IMPORTED_MODULE_64__.SelectedContext,
      opt: true
    }, {
      no: 4,
      name: "mode",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(AgentMode)
    }, {
      no: 5,
      name: "is_simulated_msg",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 6,
      name: "best_of_n_group_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 7,
      name: "try_use_best_of_n_promotion",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 8,
      name: "rich_text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 9,
      name: "simulated_msg_reason",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(SimulatedMsgReason),
      opt: true
    }, {
      no: 10,
      name: "conversation_state_blob_id",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */
    }, {
      no: 11,
      name: "subagent_system_reminder",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 13,
      name: "triggering_user_info",
      kind: "message",
      T: TriggeringUserInfo,
      opt: true
    }, {
      no: 14,
      name: "execute_plan_info",
      kind: "message",
      T: ExecutePlanInfo,
      opt: true
    }, {
      no: 15,
      name: "simulated_message_metadata",
      kind: "message",
      T: UserMessage_SimulatedMessageMetadata,
      opt: true
    }, {
      no: 16,
      name: "prompt_reference_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 17,
      name: "thread_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 18,
      name: "text_blob_id",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */,
      opt: true
    }, {
      no: 19,
      name: "rich_text_blob_id",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */,
      opt: true
    }, {
      no: 21,
      name: "hook_additional_contexts",
      kind: "message",
      T: _hook_additional_context_pb_js__WEBPACK_IMPORTED_MODULE_61__.HookAdditionalContext,
      repeated: true
    }, {
      no: 22,
      name: "custom_mode_intent",
      kind: "message",
      T: CustomModeIntent,
      opt: true
    }, {
      no: 23,
      name: "project_details",
      kind: "message",
      T: ProjectDetails,
      opt: true
    }, {
      no: 24,
      name: "turn_steer",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 25,
      name: "started_at_ms",
      kind: "scalar",
      T: 4 /* ScalarType.UINT64 */,
      opt: true
    }, {
      no: 26,
      name: "completed_at_ms",
      kind: "scalar",
      T: 4 /* ScalarType.UINT64 */,
      opt: true
    }, {
      no: 27,
      name: "sent_by_agent_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 28,
      name: "sent_by_voice_call",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 29,
      name: "sender",
      kind: "message",
      T: MessageSender,
      opt: true
    }, {
      no: 30,
      name: "forked_context",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 31,
      name: "reply_to",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message agent.v1.UserMessage.SimulatedMessageMetadata
     */
    const UserMessage_SimulatedMessageMetadata = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.UserMessage.SimulatedMessageMetadata", () => [{
      no: 1,
      name: "title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 2,
      name: "task_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "fsd_finding_action",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "subscription_source",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(SubscriptionSource),
      opt: true
    }, {
      no: 6,
      name: "subscription_event_display",
      kind: "message",
      T: SubscriptionEventDisplay,
      opt: true
    }, {
      no: 7,
      name: "interaction_response",
      kind: "message",
      T: InteractionResponseMetadata,
      opt: true
    }], {
      localName: "UserMessage_SimulatedMessageMetadata"
    });

    /**
     * A non-human author of a message, as the server resolved it.
     *
     * @generated from message agent.v1.MessageSender
     */
    const MessageSender = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.MessageSender", () => [{
      no: 1,
      name: "kind",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(MessageSender_Kind)
    }, {
      no: 2,
      name: "id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "display_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from enum agent.v1.MessageSender.Kind
     */
    const MessageSender_Kind = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("agent.v1.MessageSender.Kind", [{
      no: 0,
      name: "KIND_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "KIND_AGENT",
      localName: "AGENT"
    }, {
      no: 2,
      name: "KIND_VOICE_CALL",
      localName: "VOICE_CALL"
    }, {
      no: 3,
      name: "KIND_MAIN_BOT",
      localName: "MAIN_BOT"
    }, {
      no: 4,
      name: "KIND_PROJECT",
      localName: "PROJECT"
    }]);

    /**
     * @generated from message agent.v1.AssistantMessage
     */
    const AssistantMessage = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.AssistantMessage", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "started_at_ms",
      kind: "scalar",
      T: 4 /* ScalarType.UINT64 */,
      opt: true
    }, {
      no: 3,
      name: "completed_at_ms",
      kind: "scalar",
      T: 4 /* ScalarType.UINT64 */,
      opt: true
    }]);

    /**
     * @generated from message agent.v1.ThinkingMessage
     */
    const ThinkingMessage = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.ThinkingMessage", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "duration_ms",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 3,
      name: "started_at_ms",
      kind: "scalar",
      T: 4 /* ScalarType.UINT64 */,
      opt: true
    }, {
      no: 4,
      name: "completed_at_ms",
      kind: "scalar",
      T: 4 /* ScalarType.UINT64 */,
      opt: true
    }]);

    /**
     * @generated from message agent.v1.ShellCommand
     */
    const ShellCommand = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.ShellCommand", () => [{
      no: 1,
      name: "command",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message agent.v1.ShellOutput
     */
    const ShellOutput = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.ShellOutput", () => [{
      no: 1,
      name: "stdout",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "stderr",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "exit_code",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message agent.v1.ConversationTurn
     */
    const ConversationTurn = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.ConversationTurn", () => [{
      no: 1,
      name: "agent_conversation_turn",
      kind: "message",
      T: AgentConversationTurn,
      oneof: "turn"
    }, {
      no: 2,
      name: "shell_conversation_turn",
      kind: "message",
      T: ShellConversationTurn,
      oneof: "turn"
    }]);

    /**
     * @generated from message agent.v1.ConversationPlan
     */
    const ConversationPlan = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.ConversationPlan", () => [{
      no: 1,
      name: "plan",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message agent.v1.PlanRegistryEntry
     */
    const PlanRegistryEntry = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.PlanRegistryEntry", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * The conversation's durable goal. Stored entirely in conversation state; it
     * is the sole durable source of truth for goal continuation (there is no
     * on-disk goal file). Scratchpads and progress notes stay in ordinary files.
     *
     * @generated from message agent.v1.GoalState
     */
    const GoalState = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.GoalState", () => [{
      no: 1,
      name: "conversation_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "goal_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "objective",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(_goal_tool_pb_js__WEBPACK_IMPORTED_MODULE_54__.GoalStatus)
    }, {
      no: 5,
      name: "idle_continuations_without_tool_calls",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 6,
      name: "active_duration_ms",
      kind: "scalar",
      T: 4 /* ScalarType.UINT64 */,
      opt: true
    }, {
      no: 7,
      name: "last_accrued_at_ms",
      kind: "scalar",
      T: 4 /* ScalarType.UINT64 */,
      opt: true
    }, {
      no: 8,
      name: "continuation_count",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 9,
      name: "agent_session_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 11,
      name: "context_tokens_added",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }]);

    /**
     * @generated from message agent.v1.ConversationTurnStructure
     */
    const ConversationTurnStructure = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.ConversationTurnStructure", () => [{
      no: 1,
      name: "agent_conversation_turn",
      kind: "message",
      T: AgentConversationTurnStructure,
      oneof: "turn"
    }, {
      no: 2,
      name: "shell_conversation_turn",
      kind: "message",
      T: ShellConversationTurnStructure,
      oneof: "turn"
    }]);

    /**
     * @generated from message agent.v1.AgentConversationTurn
     */
    const AgentConversationTurn = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.AgentConversationTurn", () => [{
      no: 1,
      name: "user_message",
      kind: "message",
      T: UserMessage
    }, {
      no: 2,
      name: "steps",
      kind: "message",
      T: ConversationStep,
      repeated: true
    }, {
      no: 3,
      name: "request_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message agent.v1.AgentConversationTurnStructure
     */
    const AgentConversationTurnStructure = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.AgentConversationTurnStructure", () => [{
      no: 1,
      name: "user_message",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */
    }, {
      no: 2,
      name: "steps",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */,
      repeated: true
    }, {
      no: 3,
      name: "request_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "encrypted_model",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "dynamic_tool_count",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */,
      opt: true
    }, {
      no: 6,
      name: "send_message_step_indices",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */,
      repeated: true
    }, {
      no: 7,
      name: "routed_model_display_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 8,
      name: "subagent_dispatch_steps",
      kind: "message",
      T: SubagentDispatchStep,
      repeated: true
    }, {
      no: 9,
      name: "dynamic_tool_names",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 10,
      name: "user_message_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 11,
      name: "long_reasoning_reminder",
      kind: "message",
      T: LongReasoningReminderState,
      opt: true
    }, {
      no: 12,
      name: "long_reasoning_reminder_exposure_logged",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 13,
      name: "assistant_text_step_indices",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */,
      repeated: true
    }, {
      no: 14,
      name: "assistant_text_steps_recorded",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 15,
      name: "app_secrets_request_step_indices",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */,
      repeated: true
    }]);

    /**
     * @generated from message agent.v1.LongReasoningReminderState
     */
    const LongReasoningReminderState = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.LongReasoningReminderState", () => [{
      no: 1,
      name: "remaining_delay_calls",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }]);

    /**
     * @generated from message agent.v1.ShellConversationTurn
     */
    const ShellConversationTurn = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.ShellConversationTurn", () => [{
      no: 1,
      name: "shell_command",
      kind: "message",
      T: ShellCommand
    }, {
      no: 2,
      name: "shell_output",
      kind: "message",
      T: ShellOutput
    }]);

    /**
     * @generated from message agent.v1.ShellConversationTurnStructure
     */
    const ShellConversationTurnStructure = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.ShellConversationTurnStructure", () => [{
      no: 1,
      name: "shell_command",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */
    }, {
      no: 2,
      name: "shell_output",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */
    }]);

    /**
     * @generated from message agent.v1.ConversationSummary
     */
    const ConversationSummary = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.ConversationSummary", () => [{
      no: 1,
      name: "summary",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message agent.v1.ConversationSummaryArchive
     */
    const ConversationSummaryArchive = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.ConversationSummaryArchive", () => [{
      no: 1,
      name: "summarized_messages",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */,
      repeated: true
    }, {
      no: 2,
      name: "summary",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "window_tail",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 4,
      name: "summary_message",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */
    }]);

    /**
     * @generated from message agent.v1.PromptTokenBreakdownCategory
     */
    const PromptTokenBreakdownCategory = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.PromptTokenBreakdownCategory", () => [{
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
      name: "estimated_tokens",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 4,
      name: "character_count",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */,
      opt: true
    }]);

    /**
     * @generated from message agent.v1.PromptTokenBreakdownSnapshot
     */
    const PromptTokenBreakdownSnapshot = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.PromptTokenBreakdownSnapshot", () => [{
      no: 1,
      name: "total_used_tokens",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 2,
      name: "max_tokens",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 3,
      name: "categories",
      kind: "message",
      T: PromptTokenBreakdownCategory,
      repeated: true
    }]);

    /**
     * @generated from message agent.v1.PromptContextSourceRef
     */
    const PromptContextSourceRef = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.PromptContextSourceRef", () => [{
      no: 1,
      name: "source_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "message_index",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 4,
      name: "content_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "start_offset",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 6,
      name: "end_offset",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }]);

    /**
     * @generated from message agent.v1.PromptContextNode
     */
    const PromptContextNode = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.PromptContextNode", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "parent_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "kind",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "label",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "category_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "estimated_tokens",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 7,
      name: "character_count",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 9,
      name: "content_available",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 11,
      name: "source",
      kind: "message",
      T: PromptContextSourceRef,
      opt: true
    }, {
      no: 12,
      name: "inline_content",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message agent.v1.PromptContextUsageTree
     */
    const PromptContextUsageTree = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.PromptContextUsageTree", () => [{
      no: 1,
      name: "schema_version",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 2,
      name: "nodes",
      kind: "message",
      T: PromptContextNode,
      repeated: true
    }]);

    /**
     * @generated from message agent.v1.ConversationTokenDetails
     */
    const ConversationTokenDetails = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.ConversationTokenDetails", () => [{
      no: 1,
      name: "used_tokens",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 2,
      name: "max_tokens",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 3,
      name: "breakdown",
      kind: "message",
      T: PromptTokenBreakdownSnapshot,
      opt: true
    }, {
      no: 4,
      name: "prompt_context_usage_tree",
      kind: "message",
      T: PromptContextUsageTree,
      opt: true
    }]);

    /**
     * @generated from message agent.v1.FileState
     */
    const FileState = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.FileState", () => [{
      no: 1,
      name: "content",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 2,
      name: "initial_content",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message agent.v1.FileStateStructure
     */
    const FileStateStructure = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.FileStateStructure", () => [{
      no: 1,
      name: "content",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */,
      opt: true
    }, {
      no: 2,
      name: "initial_content",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */,
      opt: true
    }]);

    /**
     * @generated from message agent.v1.StepTiming
     */
    const StepTiming = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.StepTiming", () => [{
      no: 1,
      name: "duration_ms",
      kind: "scalar",
      T: 4 /* ScalarType.UINT64 */
    }, {
      no: 2,
      name: "timestamp_ms",
      kind: "scalar",
      T: 4 /* ScalarType.UINT64 */
    }]);

    /**
     * @generated from message agent.v1.TurnTelemetryState
     */
    const TurnTelemetryState = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.TurnTelemetryState", () => [{
      no: 1,
      name: "completed_turn_count_capped",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 2,
      name: "last_completed_turn_timestamp_ms",
      kind: "scalar",
      T: 4 /* ScalarType.UINT64 */,
      opt: true
    }]);

    /**
     * @generated from message agent.v1.ConversationState
     */
    const ConversationState = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.ConversationState", () => [{
      no: 1,
      name: "root_prompt_messages_json",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 8,
      name: "turns",
      kind: "message",
      T: ConversationTurn,
      repeated: true
    }, {
      no: 3,
      name: "todos",
      kind: "message",
      T: _todo_tool_pb_js__WEBPACK_IMPORTED_MODULE_7__.TodoItem,
      repeated: true
    }, {
      no: 4,
      name: "pending_tool_calls",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 5,
      name: "token_details",
      kind: "message",
      T: ConversationTokenDetails
    }, {
      no: 6,
      name: "summary",
      kind: "message",
      T: ConversationSummary,
      opt: true
    }, {
      no: 7,
      name: "plan",
      kind: "message",
      T: ConversationPlan,
      opt: true
    }, {
      no: 9,
      name: "summary_archive",
      kind: "message",
      T: ConversationSummaryArchive,
      opt: true
    }, {
      no: 10,
      name: "file_states",
      kind: "map",
      K: 9 /* ScalarType.STRING */,
      V: {
        kind: "message",
        T: FileState
      }
    }, {
      no: 11,
      name: "summary_archives",
      kind: "message",
      T: ConversationSummaryArchive,
      repeated: true
    }, {
      no: 12,
      name: "plans",
      kind: "map",
      K: 9 /* ScalarType.STRING */,
      V: {
        kind: "message",
        T: PlanRegistryEntry
      }
    }, {
      no: 13,
      name: "communicate_update_history",
      kind: "message",
      T: CommunicateUpdateHistoryEntry,
      repeated: true
    }, {
      no: 14,
      name: "communicate_update_final_summary",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 15,
      name: "communicate_update_completed_subtitle",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 16,
      name: "communicate_update_states_by_parent_tool_call_id",
      kind: "map",
      K: 9 /* ScalarType.STRING */,
      V: {
        kind: "message",
        T: CommunicateUpdateTurnState
      }
    }]);

    /**
     * @generated from message agent.v1.CommunicateUpdateHistoryEntry
     */
    const CommunicateUpdateHistoryEntry = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.CommunicateUpdateHistoryEntry", () => [{
      no: 1,
      name: "step",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "message_index",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }]);

    /**
     * @generated from message agent.v1.CommunicateUpdateTurnState
     */
    const CommunicateUpdateTurnState = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.CommunicateUpdateTurnState", () => [{
      no: 1,
      name: "history",
      kind: "message",
      T: CommunicateUpdateHistoryEntry,
      repeated: true
    }, {
      no: 2,
      name: "final_summary",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "completed_subtitle",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message agent.v1.SubagentPersistedState
     */
    const SubagentPersistedState = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.SubagentPersistedState", () => [{
      no: 1,
      name: "conversation_state",
      kind: "message",
      T: ConversationStateStructure
    }, {
      no: 2,
      name: "created_timestamp_ms",
      kind: "scalar",
      T: 4 /* ScalarType.UINT64 */
    }, {
      no: 3,
      name: "last_used_timestamp_ms",
      kind: "scalar",
      T: 4 /* ScalarType.UINT64 */
    }, {
      no: 4,
      name: "subagent_type",
      kind: "message",
      T: _subagents_pb_js__WEBPACK_IMPORTED_MODULE_1__.SubagentType
    }, {
      no: 5,
      name: "model_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "environment",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(_subagents_pb_js__WEBPACK_IMPORTED_MODULE_1__.SubagentExecutionEnvironment)
    }, {
      no: 7,
      name: "cloud_subagent",
      kind: "message",
      T: CloudSubagentReference,
      opt: true
    }, {
      no: 8,
      name: "first_class_bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 9,
      name: "cloud_requested_environment_build_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 10,
      name: "machine",
      kind: "message",
      T: TargetMachine,
      opt: true
    }]);

    /**
     * @generated from message agent.v1.CloudSubagentReference
     */
    const CloudSubagentReference = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.CloudSubagentReference", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "transcript_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message agent.v1.TrackedGitRepo
     */
    const TrackedGitRepo = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.TrackedGitRepo", () => [{
      no: 1,
      name: "repo_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "branch_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message agent.v1.ConversationStateStructure
     */
    const ConversationStateStructure = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.ConversationStateStructure", () => [{
      no: 1,
      name: "root_prompt_messages_json",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */,
      repeated: true
    }, {
      no: 8,
      name: "turns",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */,
      repeated: true
    }, {
      no: 3,
      name: "todos",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */,
      repeated: true
    }, {
      no: 4,
      name: "pending_tool_calls",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 5,
      name: "token_details",
      kind: "message",
      T: ConversationTokenDetails
    }, {
      no: 6,
      name: "summary",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */,
      opt: true
    }, {
      no: 7,
      name: "plan",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */,
      opt: true
    }, {
      no: 9,
      name: "previous_workspace_uris",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 10,
      name: "mode",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(AgentMode),
      opt: true
    }, {
      no: 11,
      name: "summary_archive",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */,
      opt: true
    }, {
      no: 12,
      name: "file_states",
      kind: "map",
      K: 9 /* ScalarType.STRING */,
      V: {
        kind: "scalar",
        T: 12 /* ScalarType.BYTES */
      }
    }, {
      no: 15,
      name: "file_states_v2",
      kind: "map",
      K: 9 /* ScalarType.STRING */,
      V: {
        kind: "message",
        T: FileStateStructure
      }
    }, {
      no: 13,
      name: "summary_archives",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */,
      repeated: true
    }, {
      no: 14,
      name: "turn_timings",
      kind: "message",
      T: StepTiming,
      repeated: true
    }, {
      no: 16,
      name: "subagent_states",
      kind: "map",
      K: 9 /* ScalarType.STRING */,
      V: {
        kind: "message",
        T: SubagentPersistedState
      }
    }, {
      no: 17,
      name: "self_summary_count",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 18,
      name: "read_paths",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 19,
      name: "active_branch_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 20,
      name: "plans",
      kind: "map",
      K: 9 /* ScalarType.STRING */,
      V: {
        kind: "message",
        T: PlanRegistryEntry
      }
    }, {
      no: 21,
      name: "tracked_git_repo_branches",
      kind: "message",
      T: TrackedGitRepo,
      repeated: true
    }, {
      no: 22,
      name: "agent_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 23,
      name: "communicate_update_history",
      kind: "message",
      T: CommunicateUpdateHistoryEntry,
      repeated: true
    }, {
      no: 24,
      name: "subagent_threads",
      kind: "map",
      K: 9 /* ScalarType.STRING */,
      V: {
        kind: "scalar",
        T: 9 /* ScalarType.STRING */
      }
    }, {
      no: 25,
      name: "communicate_update_final_summary",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 28,
      name: "communicate_update_completed_subtitle",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 29,
      name: "communicate_update_states_by_parent_tool_call_id",
      kind: "map",
      K: 9 /* ScalarType.STRING */,
      V: {
        kind: "message",
        T: CommunicateUpdateTurnState
      }
    }, {
      no: 30,
      name: "subagent_runs_by_parent_tool_call_id",
      kind: "map",
      K: 9 /* ScalarType.STRING */,
      V: {
        kind: "message",
        T: SubagentRunState
      }
    }, {
      no: 26,
      name: "conversation_started_timestamp_ms",
      kind: "scalar",
      T: 4 /* ScalarType.UINT64 */,
      opt: true
    }, {
      no: 27,
      name: "conversation_started_time_zone",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 31,
      name: "subagent_state_refs",
      kind: "map",
      K: 9 /* ScalarType.STRING */,
      V: {
        kind: "scalar",
        T: 12 /* ScalarType.BYTES */
      }
    }, {
      no: 32,
      name: "goal_state",
      kind: "message",
      T: GoalState,
      opt: true
    }, {
      no: 33,
      name: "is_root_project_conversation",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 34,
      name: "completed_ask_question_tool_call_ids",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 35,
      name: "durable_skill_blocks",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 36,
      name: "durable_custom_mode_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 37,
      name: "message_count_at_last_compaction",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */,
      opt: true
    }, {
      no: 38,
      name: "recent_user_message_ids",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 39,
      name: "recent_user_message_ids_older_turn_count",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */,
      opt: true
    }, {
      no: 40,
      name: "turn_telemetry",
      kind: "message",
      T: TurnTelemetryState,
      opt: true
    }, {
      no: 42,
      name: "mentioned_agent_ids",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message agent.v1.ThinkingDetails
     */
    const ThinkingDetails = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.ThinkingDetails", []);