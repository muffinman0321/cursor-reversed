const TaskToolCallArgsProto = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.TaskToolCallArgsProto", () => [{
      no: 1,
      name: "description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "prompt",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "model",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "subagent_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "resume",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "readonly",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 7,
      name: "run_in_background",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 8,
      name: "attachments",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 9,
      name: "environment",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(_subagents_pb_js__WEBPACK_IMPORTED_MODULE_1__.SubagentExecutionEnvironment)
    }, {
      no: 10,
      name: "cloud_base_branch",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 11,
      name: "cloud_requested_environment_build_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 12,
      name: "machine",
      kind: "message",
      T: TargetMachine,
      opt: true
    }, {
      no: 13,
      name: "interrupt",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * BYOK credentials for the subagent model.
     *
     * @generated from message agent.v1.SubagentCredentials
     */
    const SubagentCredentials = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.SubagentCredentials", () => [{
      no: 1,
      name: "api_key_credentials",
      kind: "message",
      T: _requested_model_pb_js__WEBPACK_IMPORTED_MODULE_65__.ApiKeyCredentials,
      oneof: "credentials"
    }, {
      no: 2,
      name: "azure_credentials",
      kind: "message",
      T: _requested_model_pb_js__WEBPACK_IMPORTED_MODULE_65__.AzureCredentials,
      oneof: "credentials"
    }, {
      no: 3,
      name: "bedrock_credentials",
      kind: "message",
      T: _requested_model_pb_js__WEBPACK_IMPORTED_MODULE_65__.BedrockCredentials,
      oneof: "credentials"
    }]);

    /**
     * Parent context stamped at Task prepare so a first-class child skips
     * parent agent-state / ancestry reads at group start.
     *
     * @generated from message agent.v1.CloudSubagentInheritedContext
     */
    const CloudSubagentInheritedContext = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.CloudSubagentInheritedContext", () => [{
      no: 1,
      name: "automation_run_bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "inline_mcp_config_json",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "resolved",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "inline_mcp_config_blob_id",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */
    }, {
      no: 6,
      name: "team_mcp_server_names",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * Serializable payload describing a task subagent that has been prepared
     * but not yet started.  Persisted across Temporal activity boundaries.
     *
     * @generated from message agent.v1.PreparedTaskSubagent
     */
    const PreparedTaskSubagent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.PreparedTaskSubagent", () => [{
      no: 1,
      name: "subagent_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "subagent_type_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "subagent_type",
      kind: "message",
      T: _subagents_pb_js__WEBPACK_IMPORTED_MODULE_1__.SubagentType
    }, {
      no: 4,
      name: "analytics_subagent_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "resolved_model_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "effective_readonly",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 7,
      name: "use_ask_mode_for_subagent",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 8,
      name: "conversation_state",
      kind: "message",
      T: ConversationStateStructure
    }, {
      no: 9,
      name: "initial_action",
      kind: "message",
      T: ConversationAction
    }, {
      no: 10,
      name: "initial_turns_count",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 11,
      name: "subagent_request_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 12,
      name: "tool_call_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 13,
      name: "is_resume",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 14,
      name: "parent_request_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 15,
      name: "root_parent_request_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 16,
      name: "task_prompt",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 17,
      name: "task_description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 18,
      name: "selected_context",
      kind: "message",
      T: _selected_context_pb_js__WEBPACK_IMPORTED_MODULE_64__.SelectedContext,
      opt: true
    }, {
      no: 19,
      name: "plugin",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 20,
      name: "marketplace",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 21,
      name: "parent_model_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 22,
      name: "raw_args",
      kind: "message",
      T: TaskToolCallArgsProto
    }, {
      no: 23,
      name: "subagent_credentials",
      kind: "message",
      T: SubagentCredentials
    }, {
      no: 25,
      name: "result_suffix",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 26,
      name: "enable_execute_hook_exec",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 27,
      name: "configured_steps",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 28,
      name: "readonly_shell_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 29,
      name: "tool_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 30,
      name: "prepared_timestamp_unix_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 31,
      name: "plugin_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 32,
      name: "marketplace_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 33,
      name: "subagent_source",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 34,
      name: "cloud_subagent_bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 35,
      name: "provider_tool_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 36,
      name: "inherited_context",
      kind: "message",
      T: CloudSubagentInheritedContext,
      opt: true
    }, {
      no: 37,
      name: "usage_uuid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 38,
      name: "resolved_model_parameters",
      kind: "message",
      T: _requested_model_pb_js__WEBPACK_IMPORTED_MODULE_65__.RequestedModel_ModelParameterValue,
      repeated: true
    }]);