const ClientLlmGatewayCredential = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.ClientLlmGatewayCredential", () => [{
      no: 1,
      name: "bearer_token",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message agent.v1.ModelDetails
     */
    const ModelDetails = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.ModelDetails", () => [{
      no: 1,
      name: "model_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "display_model_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "display_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "display_name_short",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "aliases",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 2,
      name: "thinking_details",
      kind: "message",
      T: ThinkingDetails,
      opt: true
    }, {
      no: 7,
      name: "max_mode",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 8,
      name: "api_key_credentials",
      kind: "message",
      T: _requested_model_pb_js__WEBPACK_IMPORTED_MODULE_65__.ApiKeyCredentials,
      oneof: "credentials"
    }, {
      no: 9,
      name: "azure_credentials",
      kind: "message",
      T: _requested_model_pb_js__WEBPACK_IMPORTED_MODULE_65__.AzureCredentials,
      oneof: "credentials"
    }, {
      no: 10,
      name: "bedrock_credentials",
      kind: "message",
      T: _requested_model_pb_js__WEBPACK_IMPORTED_MODULE_65__.BedrockCredentials,
      oneof: "credentials"
    }]);

    /**
     * @generated from message agent.v1.SubagentModelOverride
     */
    const SubagentModelOverride = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.SubagentModelOverride", () => [{
      no: 1,
      name: "subagent_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "model",
      kind: "message",
      T: _requested_model_pb_js__WEBPACK_IMPORTED_MODULE_65__.RequestedModel,
      oneof: "selection"
    }, {
      no: 3,
      name: "inherit",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      oneof: "selection"
    }, {
      no: 4,
      name: "disabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      oneof: "selection"
    }]);

    /**
     * Bytes for blob IDs already referenced by `conversation_state` on the IDE client.
     * When sent, the agent server primes its blob cache before deserialization so it does not
     * pull these blobs from the client over the KV channel (reduces latency, especially on HTTP/1).
     *
     * @generated from message agent.v1.PreFetchedBlob
     */
    const PreFetchedBlob = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.PreFetchedBlob", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */
    }, {
      no: 2,
      name: "value",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */
    }]);

    /**
     * @generated from message agent.v1.AgentRunRequest
     */
    const AgentRunRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.AgentRunRequest", () => [{
      no: 1,
      name: "conversation_state",
      kind: "message",
      T: ConversationStateStructure
    }, {
      no: 2,
      name: "action",
      kind: "message",
      T: ConversationAction
    }, {
      no: 3,
      name: "model_details",
      kind: "message",
      T: ModelDetails
    }, {
      no: 9,
      name: "requested_model",
      kind: "message",
      T: _requested_model_pb_js__WEBPACK_IMPORTED_MODULE_65__.RequestedModel,
      opt: true
    }, {
      no: 4,
      name: "mcp_tools",
      kind: "message",
      T: _mcp_pb_js__WEBPACK_IMPORTED_MODULE_66__.McpTools
    }, {
      no: 5,
      name: "conversation_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "mcp_file_system_options",
      kind: "message",
      T: _mcp_pb_js__WEBPACK_IMPORTED_MODULE_66__.McpFileSystemOptions,
      opt: true
    }, {
      no: 7,
      name: "skill_options",
      kind: "message",
      T: _request_context_exec_pb_js__WEBPACK_IMPORTED_MODULE_62__.SkillOptions,
      opt: true
    }, {
      no: 8,
      name: "custom_system_prompt",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 11,
      name: "subagent_type_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 12,
      name: "exclude_workspace_context",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 13,
      name: "harness",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 14,
      name: "selected_subagent_models",
      kind: "message",
      T: _requested_model_pb_js__WEBPACK_IMPORTED_MODULE_65__.RequestedModel,
      repeated: true
    }, {
      no: 15,
      name: "selected_subagent_model_details",
      kind: "message",
      T: ModelDetails,
      repeated: true
    }, {
      no: 16,
      name: "conversation_group_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 17,
      name: "pre_fetched_blobs",
      kind: "message",
      T: PreFetchedBlob,
      repeated: true
    }, {
      no: 18,
      name: "dev_raw_model_slug",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 19,
      name: "client_supports_inline_images",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 20,
      name: "subagent_model_overrides",
      kind: "message",
      T: SubagentModelOverride,
      repeated: true
    }, {
      no: 21,
      name: "can_create_cloud_subagents",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 22,
      name: "suppress_subagent_progress_update_tool",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 23,
      name: "client_supports_send_to_user",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 24,
      name: "computer_use_coordinate_mode",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 25,
      name: "run_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 26,
      name: "agent_session_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 28,
      name: "client_supports_routed_model_update",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 29,
      name: "system_prompt_spec",
      kind: "message",
      T: _system_prompt_pb_js__WEBPACK_IMPORTED_MODULE_67__.SystemPromptSpec,
      opt: true
    }, {
      no: 30,
      name: "client_llm_gateway_credential",
      kind: "message",
      T: ClientLlmGatewayCredential,
      opt: true
    }, {
      no: 31,
      name: "client_supports_preview_card",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 32,
      name: "started_as_new_project",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 33,
      name: "first_project_onboarding",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 34,
      name: "next_interaction_query_id",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */,
      opt: true
    }]);

    /**
     * @generated from message agent.v1.TextDeltaUpdate
     */
    const TextDeltaUpdate = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.TextDeltaUpdate", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "is_server_notice",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * Structured smart-auto routed-model announcement for clients that opted in
     * via client_supports_routed_model_update. Replaces the legacy
     * "> Auto routed to ..." TextDeltaUpdate notice: the client renders the model
     * name as transcript chrome (inline in the completed "Worked for X" header)
     * instead of response text. Sent at most once per turn, before model output,
     * and only when the routed-model notice is eligible to display (smart-auto
     * routed models, user-initiated turns, team/gate settings allow). UI-only and
     * must not end model TTFT: the update itself is never recorded into
     * conversation state; the durable record of the same decision is
     * AgentConversationTurnStructure.routed_model_display_name.
     *
     * @generated from message agent.v1.RoutedModelUpdate
     */
    const RoutedModelUpdate = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.RoutedModelUpdate", () => [{
      no: 1,
      name: "display_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message agent.v1.ToolCallStartedUpdate
     */
    const ToolCallStartedUpdate = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.ToolCallStartedUpdate", () => [{
      no: 1,
      name: "call_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "tool_call",
      kind: "message",
      T: ToolCall
    }, {
      no: 3,
      name: "model_call_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message agent.v1.ToolCallCompletedUpdate
     */
    const ToolCallCompletedUpdate = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.ToolCallCompletedUpdate", () => [{
      no: 1,
      name: "call_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "tool_call",
      kind: "message",
      T: ToolCall
    }, {
      no: 3,
      name: "model_call_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message agent.v1.ToolCallDeltaUpdate
     */
    const ToolCallDeltaUpdate = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.ToolCallDeltaUpdate", () => [{
      no: 1,
      name: "call_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "tool_call_delta",
      kind: "message",
      T: ToolCallDelta
    }, {
      no: 3,
      name: "model_call_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * Streaming update for partial tool call arguments
     *
     * @generated from message agent.v1.PartialToolCallUpdate
     */
    const PartialToolCallUpdate = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.PartialToolCallUpdate", () => [{
      no: 1,
      name: "call_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "tool_call",
      kind: "message",
      T: ToolCall
    }, {
      no: 3,
      name: "args_text_delta",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "model_call_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message agent.v1.ThinkingDeltaUpdate
     */
    const ThinkingDeltaUpdate = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.ThinkingDeltaUpdate", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "thinking_style",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(ThinkingStyle),
      opt: true
    }]);

    /**
     * @generated from message agent.v1.ThinkingCompletedUpdate
     */
    const ThinkingCompletedUpdate = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.ThinkingCompletedUpdate", () => [{
      no: 1,
      name: "thinking_duration_ms",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message agent.v1.TokenDeltaUpdate
     */
    const TokenDeltaUpdate = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.TokenDeltaUpdate", () => [{
      no: 1,
      name: "tokens",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message agent.v1.SummaryUpdate
     */
    const SummaryUpdate = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.SummaryUpdate", () => [{
      no: 1,
      name: "summary",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message agent.v1.SummaryStartedUpdate
     */
    const SummaryStartedUpdate = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.SummaryStartedUpdate", []);

    /**
     * @generated from message agent.v1.HeartbeatUpdate
     */
    const HeartbeatUpdate = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.HeartbeatUpdate", []);

    /**
     * @generated from message agent.v1.SummaryCompletedUpdate
     */
    const SummaryCompletedUpdate = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.SummaryCompletedUpdate", () => [{
      no: 1,
      name: "hook_message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 2,
      name: "failed",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message agent.v1.ShellOutputDeltaUpdate
     */
    const ShellOutputDeltaUpdate = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.ShellOutputDeltaUpdate", () => [{
      no: 1,
      name: "stdout",
      kind: "message",
      T: _shell_exec_pb_js__WEBPACK_IMPORTED_MODULE_63__.ShellStreamStdout,
      oneof: "event"
    }, {
      no: 2,
      name: "stderr",
      kind: "message",
      T: _shell_exec_pb_js__WEBPACK_IMPORTED_MODULE_63__.ShellStreamStderr,
      oneof: "event"
    }, {
      no: 3,
      name: "exit",
      kind: "message",
      T: _shell_exec_pb_js__WEBPACK_IMPORTED_MODULE_63__.ShellStreamExit,
      oneof: "event"
    }, {
      no: 4,
      name: "start",
      kind: "message",
      T: _shell_exec_pb_js__WEBPACK_IMPORTED_MODULE_63__.ShellStreamStart,
      oneof: "event"
    }]);

    /**
     * @generated from message agent.v1.TurnEndedUpdate
     */
    const TurnEndedUpdate = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.TurnEndedUpdate", () => [{
      no: 1,
      name: "input_tokens",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 2,
      name: "output_tokens",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 3,
      name: "cache_read_tokens",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 4,
      name: "cache_write_tokens",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 5,
      name: "reasoning_tokens",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 6,
      name: "ended_at_ms",
      kind: "scalar",
      T: 4 /* ScalarType.UINT64 */,
      opt: true
    }]);

    /**
     * Only: user message appended update
     *
     * @generated from message agent.v1.UserMessageAppendedUpdate
     */
    const UserMessageAppendedUpdate = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.UserMessageAppendedUpdate", () => [{
      no: 1,
      name: "user_message",
      kind: "message",
      T: UserMessage
    }]);

    /**
     * @generated from message agent.v1.StepStartedUpdate
     */
    const StepStartedUpdate = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.StepStartedUpdate", () => [{
      no: 1,
      name: "step_id",
      kind: "scalar",
      T: 4 /* ScalarType.UINT64 */
    }]);

    /**
     * The current runStep finished listing this many tool calls. Not a model
     * step. Agent Serve maps this onto one `actions.requested` once that many
     * starts have arrived. Zero seals any wave that is already open.
     *
     * @generated from message agent.v1.ToolRequestsListedUpdate
     */
    const ToolRequestsListedUpdate = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.ToolRequestsListedUpdate", () => [{
      no: 1,
      name: "call_count",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }]);

    /**
     * @generated from message agent.v1.StepCompletedUpdate
     */
    const StepCompletedUpdate = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.StepCompletedUpdate", () => [{
      no: 1,
      name: "step_id",
      kind: "scalar",
      T: 4 /* ScalarType.UINT64 */
    }, {
      no: 2,
      name: "step_duration_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }]);

    /**
     * @generated from message agent.v1.ActiveBranchChange
     */
    const ActiveBranchChange = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.ActiveBranchChange", () => [{
      no: 1,
      name: "path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "branch_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message agent.v1.FeedbackRequestCategory
     */
    const FeedbackRequestCategory = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.FeedbackRequestCategory", () => [{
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
     * A labeled, multi-select chip group rendered in the feedback tray. Lets us
     * ask multiple distinct questions in the same tray (e.g. one group for intent
     * issues, another for communication issues) without proto-flat-list hacks.
     *
     * @generated from message agent.v1.FeedbackRequestCategoryGroup
     */
    const FeedbackRequestCategoryGroup = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.FeedbackRequestCategoryGroup", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "prompt",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "categories",
      kind: "message",
      T: FeedbackRequestCategory,
      repeated: true
    }]);

    /**
     * Post-turn signal asking the client to show a feedback UI for the given
     * request. The client reports back via AiService.ReportAgentFeedback.
     *
     * @generated from message agent.v1.FeedbackRequestUpdate
     */
    const FeedbackRequestUpdate = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.FeedbackRequestUpdate", () => [{
      no: 1,
      name: "request_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "canonical_model_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "categories",
      kind: "message",
      T: FeedbackRequestCategory,
      repeated: true
    }, {
      no: 4,
      name: "category_groups",
      kind: "message",
      T: FeedbackRequestCategoryGroup,
      repeated: true
    }, {
      no: 5,
      name: "show_form_immediately",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 6,
      name: "title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 7,
      name: "negative_title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 8,
      name: "comment_placeholder",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message agent.v1.ResponseComparisonStarted
     */
    const ResponseComparisonStarted = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.ResponseComparisonStarted", () => [{
      no: 1,
      name: "display_order",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(ResponseComparisonDisplayOrder)
    }, {
      no: 2,
      name: "parent_invocation_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "alternate_invocation_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "parent_response",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "comparison_config_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "alternate_model_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message agent.v1.ResponseComparisonTextDelta
     */
    const ResponseComparisonTextDelta = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.ResponseComparisonTextDelta", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message agent.v1.ResponseComparisonCompleted
     */
    const ResponseComparisonCompleted = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.ResponseComparisonCompleted", []);

    /**
     * @generated from message agent.v1.ResponseComparisonSkipped
     */
    const ResponseComparisonSkipped = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.ResponseComparisonSkipped", () => [{
      no: 1,
      name: "reason",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(ResponseComparisonSkipReason)
    }]);

    /**
     * Post-turn stream for a sampled alternate final response. This is UI-only:
     * the alternate response is not added to conversation state or checkpoints.
     *
     * @generated from message agent.v1.ResponseComparisonUpdate
     */
    const ResponseComparisonUpdate = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.ResponseComparisonUpdate", () => [{
      no: 1,
      name: "comparison_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "started",
      kind: "message",
      T: ResponseComparisonStarted,
      oneof: "event"
    }, {
      no: 3,
      name: "text_delta",
      kind: "message",
      T: ResponseComparisonTextDelta,
      oneof: "event"
    }, {
      no: 4,
      name: "completed",
      kind: "message",
      T: ResponseComparisonCompleted,
      oneof: "event"
    }, {
      no: 5,
      name: "skipped",
      kind: "message",
      T: ResponseComparisonSkipped,
      oneof: "event"
    }]);

    /**
     * @generated from message agent.v1.InteractionUpdate
     */
    const InteractionUpdate = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.InteractionUpdate", () => [{
      no: 1,
      name: "text_delta",
      kind: "message",
      T: TextDeltaUpdate,
      oneof: "message"
    }, {
      no: 7,
      name: "partial_tool_call",
      kind: "message",
      T: PartialToolCallUpdate,
      oneof: "message"
    }, {
      no: 15,
      name: "tool_call_delta",
      kind: "message",
      T: ToolCallDeltaUpdate,
      oneof: "message"
    }, {
      no: 2,
      name: "tool_call_started",
      kind: "message",
      T: ToolCallStartedUpdate,
      oneof: "message"
    }, {
      no: 3,
      name: "tool_call_completed",
      kind: "message",
      T: ToolCallCompletedUpdate,
      oneof: "message"
    }, {
      no: 4,
      name: "thinking_delta",
      kind: "message",
      T: ThinkingDeltaUpdate,
      oneof: "message"
    }, {
      no: 5,
      name: "thinking_completed",
      kind: "message",
      T: ThinkingCompletedUpdate,
      oneof: "message"
    }, {
      no: 6,
      name: "user_message_appended",
      kind: "message",
      T: UserMessageAppendedUpdate,
      oneof: "message"
    }, {
      no: 8,
      name: "token_delta",
      kind: "message",
      T: TokenDeltaUpdate,
      oneof: "message"
    }, {
      no: 9,
      name: "summary",
      kind: "message",
      T: SummaryUpdate,
      oneof: "message"
    }, {
      no: 10,
      name: "summary_started",
      kind: "message",
      T: SummaryStartedUpdate,
      oneof: "message"
    }, {
      no: 11,
      name: "summary_completed",
      kind: "message",
      T: SummaryCompletedUpdate,
      oneof: "message"
    }, {
      no: 12,
      name: "shell_output_delta",
      kind: "message",
      T: ShellOutputDeltaUpdate,
      oneof: "message"
    }, {
      no: 13,
      name: "heartbeat",
      kind: "message",
      T: HeartbeatUpdate,
      oneof: "message"
    }, {
      no: 14,
      name: "turn_ended",
      kind: "message",
      T: TurnEndedUpdate,
      oneof: "message"
    }, {
      no: 16,
      name: "step_started",
      kind: "message",
      T: StepStartedUpdate,
      oneof: "message"
    }, {
      no: 17,
      name: "step_completed",
      kind: "message",
      T: StepCompletedUpdate,
      oneof: "message"
    }, {
      no: 27,
      name: "tool_requests_listed",
      kind: "message",
      T: ToolRequestsListedUpdate,
      oneof: "message"
    }, {
      no: 19,
      name: "post_request_prompt",
      kind: "message",
      T: PostRequestPromptUpdate,
      oneof: "message"
    }, {
      no: 20,
      name: "active_branch_change",
      kind: "message",
      T: ActiveBranchChange,
      oneof: "message"
    }, {
      no: 21,
      name: "feedback_request",
      kind: "message",
      T: FeedbackRequestUpdate,
      oneof: "message"
    }, {
      no: 22,
      name: "response_comparison",
      kind: "message",
      T: ResponseComparisonUpdate,
      oneof: "message"
    }, {
      no: 23,
      name: "context_injection_state",
      kind: "message",
      T: ContextInjectionStateUpdate,
      oneof: "message"
    }, {
      no: 24,
      name: "routed_model",
      kind: "message",
      T: RoutedModelUpdate,
      oneof: "message"
    }, {
      no: 26,
      name: "grok_bot_nudge",
      kind: "message",
      T: GrokBotNudgeUpdate,
      oneof: "message"
    }, {
      no: 25,
      name: "message_started_at_ms",
      kind: "scalar",
      T: 4 /* ScalarType.UINT64 */,
      opt: true
    }]);

    /**
     * Acknowledges a context injection lifecycle transition to the client
     * surface (queued, delivered, queued_for_next_turn, cancelled, rejected).
     * The client outbox item is removed or retagged only on these
     * acknowledgements, never optimistically.
     *
     * @generated from message agent.v1.ContextInjectionStateUpdate
     */
    const ContextInjectionStateUpdate = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.ContextInjectionStateUpdate", () => [{
      no: 1,
      name: "injection_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "state",
      kind: "message",
      T: ContextInjectionState
    }]);

    /**
     * @generated from message agent.v1.PostRequestPromptUpdate
     */
    const PostRequestPromptUpdate = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.PostRequestPromptUpdate", () => [{
      no: 1,
      name: "title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "button_label",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "button_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * Offers Grok Bot for a turn the server classified as delegated knowledge
     * work. Only sent when the client marked the request eligible, so no
     * classification is spent on a client that cannot render this.
     *
     * Carries no copy the client could compute itself: the title is fixed and the
     * CTA branches on whether Grok Bot is installed locally.
     *
     * @generated from message agent.v1.GrokBotNudgeUpdate
     */
    const GrokBotNudgeUpdate = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.GrokBotNudgeUpdate", () => [{
      no: 1,
      name: "job",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "show_number",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }]);

    /**
     * Interaction query messages for bidirectional communication
     *
     * @generated from message agent.v1.InteractionQuery
     */
    const InteractionQuery = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.InteractionQuery", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 2,
      name: "web_search_request_query",
      kind: "message",
      T: _web_search_tool_pb_js__WEBPACK_IMPORTED_MODULE_14__.WebSearchRequestQuery,
      oneof: "query"
    }, {
      no: 3,
      name: "ask_question_interaction_query",
      kind: "message",
      T: AskQuestionInteractionQuery,
      oneof: "query"
    }, {
      no: 4,
      name: "switch_mode_request_query",
      kind: "message",
      T: _switch_mode_tool_pb_js__WEBPACK_IMPORTED_MODULE_19__.SwitchModeRequestQuery,
      oneof: "query"
    }, {
      no: 7,
      name: "create_plan_request_query",
      kind: "message",
      T: _create_plan_tool_pb_js__WEBPACK_IMPORTED_MODULE_13__.CreatePlanRequestQuery,
      oneof: "query"
    }, {
      no: 8,
      name: "setup_vm_environment_args",
      kind: "message",
      T: _setup_vm_environment_tool_pb_js__WEBPACK_IMPORTED_MODULE_25__.SetupVmEnvironmentArgs,
      oneof: "query"
    }, {
      no: 9,
      name: "web_fetch_request_query",
      kind: "message",
      T: _web_fetch_tool_pb_js__WEBPACK_IMPORTED_MODULE_28__.WebFetchRequestQuery,
      oneof: "query"
    }, {
      no: 10,
      name: "pr_management_request_query",
      kind: "message",
      T: _pr_management_tool_pb_js__WEBPACK_IMPORTED_MODULE_31__.PrManagementRequestQuery,
      oneof: "query"
    }, {
      no: 11,
      name: "mcp_auth_request_query",
      kind: "message",
      T: _mcp_auth_tool_pb_js__WEBPACK_IMPORTED_MODULE_32__.McpAuthRequestQuery,
      oneof: "query"
    }, {
      no: 12,
      name: "generate_image_request_query",
      kind: "message",
      T: _generate_image_tool_pb_js__WEBPACK_IMPORTED_MODULE_20__.GenerateImageRequestQuery,
      oneof: "query"
    }, {
      no: 13,
      name: "replace_env_args",
      kind: "message",
      T: _replace_env_tool_pb_js__WEBPACK_IMPORTED_MODULE_39__.ReplaceEnvArgs,
      oneof: "query"
    }, {
      no: 14,
      name: "connect_scm_request_query",
      kind: "message",
      T: _connect_scm_tool_pb_js__WEBPACK_IMPORTED_MODULE_52__.ConnectScmRequestQuery,
      oneof: "query"
    }]);

    /**
     * @generated from message agent.v1.InteractionResponse
     */
    const InteractionResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.InteractionResponse", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 2,
      name: "web_search_request_response",
      kind: "message",
      T: _web_search_tool_pb_js__WEBPACK_IMPORTED_MODULE_14__.WebSearchRequestResponse,
      oneof: "result"
    }, {
      no: 3,
      name: "ask_question_interaction_response",
      kind: "message",
      T: AskQuestionInteractionResponse,
      oneof: "result"
    }, {
      no: 4,
      name: "switch_mode_request_response",
      kind: "message",
      T: _switch_mode_tool_pb_js__WEBPACK_IMPORTED_MODULE_19__.SwitchModeRequestResponse,
      oneof: "result"
    }, {
      no: 7,
      name: "create_plan_request_response",
      kind: "message",
      T: _create_plan_tool_pb_js__WEBPACK_IMPORTED_MODULE_13__.CreatePlanRequestResponse,
      oneof: "result"
    }, {
      no: 8,
      name: "setup_vm_environment_result",
      kind: "message",
      T: _setup_vm_environment_tool_pb_js__WEBPACK_IMPORTED_MODULE_25__.SetupVmEnvironmentResult,
      oneof: "result"
    }, {
      no: 9,
      name: "web_fetch_request_response",
      kind: "message",
      T: _web_fetch_tool_pb_js__WEBPACK_IMPORTED_MODULE_28__.WebFetchRequestResponse,
      oneof: "result"
    }, {
      no: 10,
      name: "pr_management_result",
      kind: "message",
      T: _pr_management_tool_pb_js__WEBPACK_IMPORTED_MODULE_31__.PrManagementResult,
      oneof: "result"
    }, {
      no: 11,
      name: "mcp_auth_request_response",
      kind: "message",
      T: _mcp_auth_tool_pb_js__WEBPACK_IMPORTED_MODULE_32__.McpAuthRequestResponse,
      oneof: "result"
    }, {
      no: 12,
      name: "generate_image_request_response",
      kind: "message",
      T: _generate_image_tool_pb_js__WEBPACK_IMPORTED_MODULE_20__.GenerateImageRequestResponse,
      oneof: "result"
    }, {
      no: 13,
      name: "replace_env_result",
      kind: "message",
      T: _replace_env_tool_pb_js__WEBPACK_IMPORTED_MODULE_39__.ReplaceEnvResult,
      oneof: "result"
    }, {
      no: 14,
      name: "connect_scm_request_response",
      kind: "message",
      T: _connect_scm_tool_pb_js__WEBPACK_IMPORTED_MODULE_52__.ConnectScmRequestResponse,
      oneof: "result"
    }]);

    /**
     * @generated from message agent.v1.AskQuestionInteractionQuery
     */
    const AskQuestionInteractionQuery = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.AskQuestionInteractionQuery", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: _ask_question_tool_pb_js__WEBPACK_IMPORTED_MODULE_17__.AskQuestionArgs
    }, {
      no: 2,
      name: "tool_call_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message agent.v1.AskQuestionInteractionResponse
     */
    const AskQuestionInteractionResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.AskQuestionInteractionResponse", () => [{
      no: 1,
      name: "result",
      kind: "message",
      T: _ask_question_tool_pb_js__WEBPACK_IMPORTED_MODULE_17__.AskQuestionResult
    }]);