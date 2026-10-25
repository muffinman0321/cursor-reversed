const TaskArgs = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.TaskArgs", () => [{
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
      name: "subagent_type",
      kind: "message",
      T: _subagents_pb_js__WEBPACK_IMPORTED_MODULE_1__.SubagentType
    }, {
      no: 4,
      name: "model",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "resume",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "agent_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 7,
      name: "attachments",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 8,
      name: "mode",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(_subagents_pb_js__WEBPACK_IMPORTED_MODULE_1__.TaskMode)
    }, {
      no: 9,
      name: "responding_to_message_ids",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 10,
      name: "environment",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(_subagents_pb_js__WEBPACK_IMPORTED_MODULE_1__.SubagentExecutionEnvironment)
    }, {
      no: 11,
      name: "machine",
      kind: "message",
      T: TargetMachine,
      opt: true
    }]);

    /**
     * Which machine a subagent runs on. Exactly one arm is set; an absent
     * TargetMachine is equivalent to `same_machine`, the pre-existing default.
     *
     * This replaces three flat, interdependent Task tool args (`environment`,
     * `cloud_base_branch`, `cloud_requested_environment_build_id`) whose legal
     * combinations previously had to be validated after parsing. Every field that
     * applies to only one placement now lives inside that placement's message, so
     * an illegal combination is unrepresentable rather than rejected.
     *
     * @generated from message agent.v1.TargetMachine
     */
    const TargetMachine = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.TargetMachine", () => [{
      no: 1,
      name: "same_machine",
      kind: "message",
      T: SameMachineTarget,
      oneof: "machine"
    }, {
      no: 2,
      name: "new_cloud_vm",
      kind: "message",
      T: NewCloudVmTarget,
      oneof: "machine"
    }, {
      no: 3,
      name: "self_hosted_worker",
      kind: "message",
      T: SelfHostedWorkerTarget,
      oneof: "machine"
    }, {
      no: 4,
      name: "self_hosted_pool",
      kind: "message",
      T: SelfHostedPoolTarget,
      oneof: "machine"
    }]);

    /**
     * Run on the parent's machine — a cloud pod or, for a private-worker parent,
     * that worker. Shares the parent's checkout and branch.
     *
     * @generated from message agent.v1.SameMachineTarget
     */
    const SameMachineTarget = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.SameMachineTarget", []);

    /**
     * Run on a dedicated cloud pod with its own clone and generated branch.
     *
     * @generated from message agent.v1.NewCloudVmTarget
     */
    const NewCloudVmTarget = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.NewCloudVmTarget", () => [{
      no: 1,
      name: "environment_build_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 2,
      name: "base_branch",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * Run on one specific self-hosted worker, named by id. Worker selection is
     * scoped to the parent's owning user. A shared-assignment worker accepts the
     * child alongside its siblings; the child inherits the worker's existing
     * checkout and branch, so it cannot be given a base branch.
     *
     * @generated from message agent.v1.SelfHostedWorkerTarget
     */
    const SelfHostedWorkerTarget = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.SelfHostedWorkerTarget", () => [{
      no: 1,
      name: "worker_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * Run on any free worker in a self-hosted pool. Pool workers are claimed
     * exclusively, so a child waits its turn rather than running concurrently.
     *
     * @generated from message agent.v1.SelfHostedPoolTarget
     */
    const SelfHostedPoolTarget = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.SelfHostedPoolTarget", () => [{
      no: 1,
      name: "pool",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 2,
      name: "labels",
      kind: "message",
      T: SelfHostedWorkerLabel,
      repeated: true
    }]);

    /**
     * A key/value label used to select self-hosted workers. Mirrors
     * aiserver.v1.PrivateWorkerLabel, redeclared here so agent.proto does not
     * depend on background_composer.proto.
     *
     * @generated from message agent.v1.SelfHostedWorkerLabel
     */
    const SelfHostedWorkerLabel = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.SelfHostedWorkerLabel", () => [{
      no: 1,
      name: "key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "value",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message agent.v1.TaskSuccess
     */
    const TaskSuccess = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.TaskSuccess", () => [{
      no: 1,
      name: "conversation_steps",
      kind: "message",
      T: ConversationStep,
      repeated: true
    }, {
      no: 2,
      name: "agent_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "is_background",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "duration_ms",
      kind: "scalar",
      T: 4 /* ScalarType.UINT64 */,
      opt: true
    }, {
      no: 5,
      name: "result_suffix",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "background_reason",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(_subagents_pb_js__WEBPACK_IMPORTED_MODULE_1__.SubagentBackgroundReason)
    }, {
      no: 7,
      name: "transcript_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message agent.v1.TaskError
     */
    const TaskError = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.TaskError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message agent.v1.TaskResult
     */
    const TaskResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.TaskResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: TaskSuccess,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: TaskError,
      oneof: "result"
    }]);

    /**
     * @generated from message agent.v1.TaskToolCall
     */
    const TaskToolCall = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.TaskToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: TaskArgs
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: TaskResult
    }, {
      no: 3,
      name: "cloud_agent_bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message agent.v1.TaskToolCallDelta
     */
    const TaskToolCallDelta = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.TaskToolCallDelta", () => [{
      no: 1,
      name: "interaction_update",
      kind: "message",
      T: InteractionUpdate
    }]);

    /**
     * @generated from message agent.v1.SetActiveBranchArgs
     */
    const SetActiveBranchArgs = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.SetActiveBranchArgs", () => [{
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
     * @generated from message agent.v1.SetActiveBranchSuccess
     */
    const SetActiveBranchSuccess = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.SetActiveBranchSuccess", []);

    /**
     * @generated from message agent.v1.SetActiveBranchError
     */
    const SetActiveBranchError = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.SetActiveBranchError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message agent.v1.SetActiveBranchResult
     */
    const SetActiveBranchResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.SetActiveBranchResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: SetActiveBranchSuccess,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: SetActiveBranchError,
      oneof: "result"
    }]);

    /**
     * @generated from message agent.v1.SetActiveBranchToolCall
     */
    const SetActiveBranchToolCall = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.SetActiveBranchToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: SetActiveBranchArgs
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: SetActiveBranchResult
    }]);

    /**
     * Tool messages (from tool.proto)
     *
     * @generated from message agent.v1.ToolCall
     */
    const ToolCall = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.ToolCall", () => [{
      no: 1,
      name: "shell_tool_call",
      kind: "message",
      T: _shell_tool_pb_js__WEBPACK_IMPORTED_MODULE_2__.ShellToolCall,
      oneof: "tool"
    }, {
      no: 3,
      name: "delete_tool_call",
      kind: "message",
      T: _delete_tool_pb_js__WEBPACK_IMPORTED_MODULE_3__.DeleteToolCall,
      oneof: "tool"
    }, {
      no: 4,
      name: "glob_tool_call",
      kind: "message",
      T: _glob_tool_pb_js__WEBPACK_IMPORTED_MODULE_4__.GlobToolCall,
      oneof: "tool"
    }, {
      no: 5,
      name: "grep_tool_call",
      kind: "message",
      T: _grep_tool_pb_js__WEBPACK_IMPORTED_MODULE_5__.GrepToolCall,
      oneof: "tool"
    }, {
      no: 8,
      name: "read_tool_call",
      kind: "message",
      T: _read_tool_pb_js__WEBPACK_IMPORTED_MODULE_6__.ReadToolCall,
      oneof: "tool"
    }, {
      no: 9,
      name: "update_todos_tool_call",
      kind: "message",
      T: _todo_tool_pb_js__WEBPACK_IMPORTED_MODULE_7__.UpdateTodosToolCall,
      oneof: "tool"
    }, {
      no: 10,
      name: "read_todos_tool_call",
      kind: "message",
      T: _todo_tool_pb_js__WEBPACK_IMPORTED_MODULE_7__.ReadTodosToolCall,
      oneof: "tool"
    }, {
      no: 12,
      name: "edit_tool_call",
      kind: "message",
      T: _edit_tool_pb_js__WEBPACK_IMPORTED_MODULE_8__.EditToolCall,
      oneof: "tool"
    }, {
      no: 13,
      name: "ls_tool_call",
      kind: "message",
      T: _ls_tool_pb_js__WEBPACK_IMPORTED_MODULE_9__.LsToolCall,
      oneof: "tool"
    }, {
      no: 14,
      name: "read_lints_tool_call",
      kind: "message",
      T: _read_lints_tool_pb_js__WEBPACK_IMPORTED_MODULE_10__.ReadLintsToolCall,
      oneof: "tool"
    }, {
      no: 15,
      name: "mcp_tool_call",
      kind: "message",
      T: _mcp_tool_pb_js__WEBPACK_IMPORTED_MODULE_11__.McpToolCall,
      oneof: "tool"
    }, {
      no: 16,
      name: "sem_search_tool_call",
      kind: "message",
      T: _semsearch_tool_pb_js__WEBPACK_IMPORTED_MODULE_12__.SemSearchToolCall,
      oneof: "tool"
    }, {
      no: 17,
      name: "create_plan_tool_call",
      kind: "message",
      T: _create_plan_tool_pb_js__WEBPACK_IMPORTED_MODULE_13__.CreatePlanToolCall,
      oneof: "tool"
    }, {
      no: 18,
      name: "web_search_tool_call",
      kind: "message",
      T: _web_search_tool_pb_js__WEBPACK_IMPORTED_MODULE_14__.WebSearchToolCall,
      oneof: "tool"
    }, {
      no: 19,
      name: "task_tool_call",
      kind: "message",
      T: TaskToolCall,
      oneof: "tool"
    }, {
      no: 20,
      name: "list_mcp_resources_tool_call",
      kind: "message",
      T: _mcp_resource_tool_pb_js__WEBPACK_IMPORTED_MODULE_15__.ListMcpResourcesToolCall,
      oneof: "tool"
    }, {
      no: 21,
      name: "read_mcp_resource_tool_call",
      kind: "message",
      T: _mcp_resource_tool_pb_js__WEBPACK_IMPORTED_MODULE_15__.ReadMcpResourceToolCall,
      oneof: "tool"
    }, {
      no: 22,
      name: "apply_agent_diff_tool_call",
      kind: "message",
      T: _apply_agent_diff_tool_pb_js__WEBPACK_IMPORTED_MODULE_16__.ApplyAgentDiffToolCall,
      oneof: "tool"
    }, {
      no: 23,
      name: "ask_question_tool_call",
      kind: "message",
      T: _ask_question_tool_pb_js__WEBPACK_IMPORTED_MODULE_17__.AskQuestionToolCall,
      oneof: "tool"
    }, {
      no: 24,
      name: "fetch_tool_call",
      kind: "message",
      T: _fetch_tool_pb_js__WEBPACK_IMPORTED_MODULE_18__.FetchToolCall,
      oneof: "tool"
    }, {
      no: 25,
      name: "switch_mode_tool_call",
      kind: "message",
      T: _switch_mode_tool_pb_js__WEBPACK_IMPORTED_MODULE_19__.SwitchModeToolCall,
      oneof: "tool"
    }, {
      no: 28,
      name: "generate_image_tool_call",
      kind: "message",
      T: _generate_image_tool_pb_js__WEBPACK_IMPORTED_MODULE_20__.GenerateImageToolCall,
      oneof: "tool"
    }, {
      no: 29,
      name: "record_screen_tool_call",
      kind: "message",
      T: _record_screen_tool_pb_js__WEBPACK_IMPORTED_MODULE_21__.RecordScreenToolCall,
      oneof: "tool"
    }, {
      no: 30,
      name: "computer_use_tool_call",
      kind: "message",
      T: _computer_use_tool_pb_js__WEBPACK_IMPORTED_MODULE_22__.ComputerUseToolCall,
      oneof: "tool"
    }, {
      no: 31,
      name: "write_shell_stdin_tool_call",
      kind: "message",
      T: _write_shell_stdin_tool_pb_js__WEBPACK_IMPORTED_MODULE_23__.WriteShellStdinToolCall,
      oneof: "tool"
    }, {
      no: 32,
      name: "reflect_tool_call",
      kind: "message",
      T: _reflect_tool_pb_js__WEBPACK_IMPORTED_MODULE_24__.ReflectToolCall,
      oneof: "tool"
    }, {
      no: 33,
      name: "setup_vm_environment_tool_call",
      kind: "message",
      T: _setup_vm_environment_tool_pb_js__WEBPACK_IMPORTED_MODULE_25__.SetupVmEnvironmentToolCall,
      oneof: "tool"
    }, {
      no: 34,
      name: "truncated_tool_call",
      kind: "message",
      T: TruncatedToolCall,
      oneof: "tool"
    }, {
      no: 35,
      name: "start_grind_execution_tool_call",
      kind: "message",
      T: _start_grind_execution_tool_pb_js__WEBPACK_IMPORTED_MODULE_26__.StartGrindExecutionToolCall,
      oneof: "tool"
    }, {
      no: 36,
      name: "start_grind_planning_tool_call",
      kind: "message",
      T: _start_grind_planning_tool_pb_js__WEBPACK_IMPORTED_MODULE_27__.StartGrindPlanningToolCall,
      oneof: "tool"
    }, {
      no: 37,
      name: "web_fetch_tool_call",
      kind: "message",
      T: _web_fetch_tool_pb_js__WEBPACK_IMPORTED_MODULE_28__.WebFetchToolCall,
      oneof: "tool"
    }, {
      no: 38,
      name: "report_bugfix_results_tool_call",
      kind: "message",
      T: _report_bugfix_results_tool_pb_js__WEBPACK_IMPORTED_MODULE_29__.ReportBugfixResultsToolCall,
      oneof: "tool"
    }, {
      no: 39,
      name: "ai_attribution_tool_call",
      kind: "message",
      T: _ai_attribution_tool_pb_js__WEBPACK_IMPORTED_MODULE_30__.AiAttributionToolCall,
      oneof: "tool"
    }, {
      no: 40,
      name: "pr_management_tool_call",
      kind: "message",
      T: _pr_management_tool_pb_js__WEBPACK_IMPORTED_MODULE_31__.PrManagementToolCall,
      oneof: "tool"
    }, {
      no: 41,
      name: "mcp_auth_tool_call",
      kind: "message",
      T: _mcp_auth_tool_pb_js__WEBPACK_IMPORTED_MODULE_32__.McpAuthToolCall,
      oneof: "tool"
    }, {
      no: 42,
      name: "await_tool_call",
      kind: "message",
      T: _await_tool_pb_js__WEBPACK_IMPORTED_MODULE_33__.AwaitToolCall,
      oneof: "tool"
    }, {
      no: 43,
      name: "blame_by_file_path_tool_call",
      kind: "message",
      T: _blame_by_file_path_tool_pb_js__WEBPACK_IMPORTED_MODULE_34__.BlameByFilePathToolCall,
      oneof: "tool"
    }, {
      no: 44,
      name: "get_mcp_tools_tool_call",
      kind: "message",
      T: _get_mcp_tools_tool_pb_js__WEBPACK_IMPORTED_MODULE_35__.GetMcpToolsToolCall,
      oneof: "tool"
    }, {
      no: 45,
      name: "report_bug_tool_call",
      kind: "message",
      T: _report_bug_tool_pb_js__WEBPACK_IMPORTED_MODULE_36__.ReportBugToolCall,
      oneof: "tool"
    }, {
      no: 46,
      name: "set_active_branch_tool_call",
      kind: "message",
      T: SetActiveBranchToolCall,
      oneof: "tool"
    }, {
      no: 48,
      name: "communicate_update_tool_call",
      kind: "message",
      T: _communicate_update_tool_pb_js__WEBPACK_IMPORTED_MODULE_37__.CommunicateUpdateToolCall,
      oneof: "tool"
    }, {
      no: 49,
      name: "send_final_summary_tool_call",
      kind: "message",
      T: _send_final_summary_tool_pb_js__WEBPACK_IMPORTED_MODULE_38__.SendFinalSummaryToolCall,
      oneof: "tool"
    }, {
      no: 51,
      name: "replace_env_tool_call",
      kind: "message",
      T: _replace_env_tool_pb_js__WEBPACK_IMPORTED_MODULE_39__.ReplaceEnvToolCall,
      oneof: "tool"
    }, {
      no: 52,
      name: "edit_pr_labels_tool_call",
      kind: "message",
      T: _edit_pr_labels_tool_pb_js__WEBPACK_IMPORTED_MODULE_40__.EditPrLabelsToolCall,
      oneof: "tool"
    }, {
      no: 53,
      name: "record_ci_investigation_findings_tool_call",
      kind: "message",
      T: _record_ci_investigation_findings_tool_pb_js__WEBPACK_IMPORTED_MODULE_41__.RecordCiInvestigationFindingsToolCall,
      oneof: "tool"
    }, {
      no: 55,
      name: "send_message_tool_call",
      kind: "message",
      T: _send_message_tool_pb_js__WEBPACK_IMPORTED_MODULE_42__.SendMessageToolCall,
      oneof: "tool"
    }, {
      no: 56,
      name: "fetch_cloud_agent_data_tool_call",
      kind: "message",
      T: _fetch_cloud_agent_data_tool_pb_js__WEBPACK_IMPORTED_MODULE_43__.FetchCloudAgentDataToolCall,
      oneof: "tool"
    }, {
      no: 58,
      name: "send_to_user_tool_call",
      kind: "message",
      T: _send_to_user_tool_pb_js__WEBPACK_IMPORTED_MODULE_44__.SendToUserToolCall,
      oneof: "tool"
    }, {
      no: 61,
      name: "pi_read_tool_call",
      kind: "message",
      T: _pi_read_tool_pb_js__WEBPACK_IMPORTED_MODULE_45__.PiReadToolCall,
      oneof: "tool"
    }, {
      no: 62,
      name: "pi_bash_tool_call",
      kind: "message",
      T: _pi_bash_tool_pb_js__WEBPACK_IMPORTED_MODULE_46__.PiBashToolCall,
      oneof: "tool"
    }, {
      no: 63,
      name: "pi_edit_tool_call",
      kind: "message",
      T: _pi_edit_tool_pb_js__WEBPACK_IMPORTED_MODULE_47__.PiEditToolCall,
      oneof: "tool"
    }, {
      no: 64,
      name: "pi_write_tool_call",
      kind: "message",
      T: _pi_write_tool_pb_js__WEBPACK_IMPORTED_MODULE_48__.PiWriteToolCall,
      oneof: "tool"
    }, {
      no: 65,
      name: "pi_grep_tool_call",
      kind: "message",
      T: _pi_grep_tool_pb_js__WEBPACK_IMPORTED_MODULE_49__.PiGrepToolCall,
      oneof: "tool"
    }, {
      no: 66,
      name: "pi_find_tool_call",
      kind: "message",
      T: _pi_find_tool_pb_js__WEBPACK_IMPORTED_MODULE_50__.PiFindToolCall,
      oneof: "tool"
    }, {
      no: 67,
      name: "pi_ls_tool_call",
      kind: "message",
      T: _pi_ls_tool_pb_js__WEBPACK_IMPORTED_MODULE_51__.PiLsToolCall,
      oneof: "tool"
    }, {
      no: 68,
      name: "connect_scm_tool_call",
      kind: "message",
      T: _connect_scm_tool_pb_js__WEBPACK_IMPORTED_MODULE_52__.ConnectScmToolCall,
      oneof: "tool"
    }, {
      no: 69,
      name: "search_conversations_tool_call",
      kind: "message",
      T: _search_conversations_tool_pb_js__WEBPACK_IMPORTED_MODULE_53__.SearchConversationsToolCall,
      oneof: "tool"
    }, {
      no: 70,
      name: "create_goal_tool_call",
      kind: "message",
      T: _goal_tool_pb_js__WEBPACK_IMPORTED_MODULE_54__.CreateGoalToolCall,
      oneof: "tool"
    }, {
      no: 71,
      name: "update_goal_tool_call",
      kind: "message",
      T: _goal_tool_pb_js__WEBPACK_IMPORTED_MODULE_54__.UpdateGoalToolCall,
      oneof: "tool"
    }, {
      no: 73,
      name: "get_agent_status_tool_call",
      kind: "message",
      T: _coordinator_tools_pb_js__WEBPACK_IMPORTED_MODULE_55__.GetAgentStatusToolCall,
      oneof: "tool"
    }, {
      no: 74,
      name: "send_to_agent_tool_call",
      kind: "message",
      T: _coordinator_tools_pb_js__WEBPACK_IMPORTED_MODULE_55__.SendToAgentToolCall,
      oneof: "tool"
    }, {
      no: 75,
      name: "read_agent_transcript_tool_call",
      kind: "message",
      T: _coordinator_tools_pb_js__WEBPACK_IMPORTED_MODULE_55__.ReadAgentTranscriptToolCall,
      oneof: "tool"
    }, {
      no: 76,
      name: "create_agent_tool_call",
      kind: "message",
      T: _coordinator_tools_pb_js__WEBPACK_IMPORTED_MODULE_55__.CreateAgentToolCall,
      oneof: "tool"
    }, {
      no: 77,
      name: "stop_agent_tool_call",
      kind: "message",
      T: _coordinator_tools_pb_js__WEBPACK_IMPORTED_MODULE_55__.StopAgentToolCall,
      oneof: "tool"
    }, {
      no: 79,
      name: "write_canvas_tool_call",
      kind: "message",
      T: _cloud_canvas_tool_pb_js__WEBPACK_IMPORTED_MODULE_56__.WriteCanvasToolCall,
      oneof: "tool"
    }, {
      no: 80,
      name: "read_canvas_tool_call",
      kind: "message",
      T: _cloud_canvas_tool_pb_js__WEBPACK_IMPORTED_MODULE_56__.ReadCanvasToolCall,
      oneof: "tool"
    }, {
      no: 81,
      name: "generate_video_tool_call",
      kind: "message",
      T: _generate_video_tool_pb_js__WEBPACK_IMPORTED_MODULE_57__.GenerateVideoToolCall,
      oneof: "tool"
    }, {
      no: 82,
      name: "x_search_tool_call",
      kind: "message",
      T: _x_search_tool_pb_js__WEBPACK_IMPORTED_MODULE_58__.XSearchToolCall,
      oneof: "tool"
    }, {
      no: 83,
      name: "get_origin_pr_code_tour_tool_call",
      kind: "message",
      T: _get_pr_code_tour_tool_pb_js__WEBPACK_IMPORTED_MODULE_59__.GetPrCodeTourToolCall,
      oneof: "tool"
    }, {
      no: 84,
      name: "update_origin_pr_code_tour_tool_call",
      kind: "message",
      T: _update_pr_code_tour_tool_pb_js__WEBPACK_IMPORTED_MODULE_60__.UpdatePrCodeTourToolCall,
      oneof: "tool"
    }, {
      no: 85,
      name: "list_tracked_tasks_tool_call",
      kind: "message",
      T: _coordinator_tools_pb_js__WEBPACK_IMPORTED_MODULE_55__.ListTrackedTasksToolCall,
      oneof: "tool"
    }, {
      no: 86,
      name: "create_tracked_tasks_tool_call",
      kind: "message",
      T: _coordinator_tools_pb_js__WEBPACK_IMPORTED_MODULE_55__.CreateTrackedTasksToolCall,
      oneof: "tool"
    }, {
      no: 87,
      name: "update_tracked_tasks_tool_call",
      kind: "message",
      T: _coordinator_tools_pb_js__WEBPACK_IMPORTED_MODULE_55__.UpdateTrackedTasksToolCall,
      oneof: "tool"
    }, {
      no: 88,
      name: "delete_tracked_tasks_tool_call",
      kind: "message",
      T: _coordinator_tools_pb_js__WEBPACK_IMPORTED_MODULE_55__.DeleteTrackedTasksToolCall,
      oneof: "tool"
    }, {
      no: 89,
      name: "update_tracked_task_statuses_tool_call",
      kind: "message",
      T: _coordinator_tools_pb_js__WEBPACK_IMPORTED_MODULE_55__.UpdateTrackedTaskStatusesToolCall,
      oneof: "tool"
    }, {
      no: 54,
      name: "hook_additional_contexts",
      kind: "message",
      T: _hook_additional_context_pb_js__WEBPACK_IMPORTED_MODULE_61__.HookAdditionalContext,
      repeated: true
    }, {
      no: 57,
      name: "tool_call_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 59,
      name: "started_at_ms",
      kind: "scalar",
      T: 4 /* ScalarType.UINT64 */,
      opt: true
    }, {
      no: 60,
      name: "completed_at_ms",
      kind: "scalar",
      T: 4 /* ScalarType.UINT64 */,
      opt: true
    }]);

    /**
     * @generated from message agent.v1.TruncatedToolCallArgs
     */
    const TruncatedToolCallArgs = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.TruncatedToolCallArgs", []);

    /**
     * @generated from message agent.v1.TruncatedToolCallSuccess
     */
    const TruncatedToolCallSuccess = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.TruncatedToolCallSuccess", []);

    /**
     * @generated from message agent.v1.TruncatedToolCallError
     */
    const TruncatedToolCallError = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.TruncatedToolCallError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message agent.v1.TruncatedToolCallResult
     */
    const TruncatedToolCallResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.TruncatedToolCallResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: TruncatedToolCallSuccess,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: TruncatedToolCallError,
      oneof: "result"
    }]);

    /**
     * Placeholder for tool calls that were truncated due to size limits.
     *
     * @generated from message agent.v1.TruncatedToolCall
     */
    const TruncatedToolCall = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.TruncatedToolCall", () => [{
      no: 1,
      name: "original_step_blob_id",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */
    }, {
      no: 2,
      name: "args",
      kind: "message",
      T: TruncatedToolCallArgs
    }, {
      no: 3,
      name: "result",
      kind: "message",
      T: TruncatedToolCallResult
    }, {
      no: 4,
      name: "original_step_size_bytes",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 5,
      name: "preview",
      kind: "message",
      T: ToolCall
    }]);

    /**
     * @generated from message agent.v1.ToolCallDelta
     */
    const ToolCallDelta = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.ToolCallDelta", () => [{
      no: 1,
      name: "shell_tool_call_delta",
      kind: "message",
      T: _shell_tool_pb_js__WEBPACK_IMPORTED_MODULE_2__.ShellToolCallDelta,
      oneof: "delta"
    }, {
      no: 2,
      name: "task_tool_call_delta",
      kind: "message",
      T: TaskToolCallDelta,
      oneof: "delta"
    }, {
      no: 3,
      name: "edit_tool_call_delta",
      kind: "message",
      T: _edit_tool_pb_js__WEBPACK_IMPORTED_MODULE_8__.EditToolCallDelta,
      oneof: "delta"
    }, {
      no: 4,
      name: "replace_env_tool_call_delta",
      kind: "message",
      T: _replace_env_tool_pb_js__WEBPACK_IMPORTED_MODULE_39__.ReplaceEnvToolCallDelta,
      oneof: "delta"
    }]);

    /**
     * @generated from message agent.v1.ConversationStep
     */
    const ConversationStep = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.ConversationStep", () => [{
      no: 1,
      name: "assistant_message",
      kind: "message",
      T: AssistantMessage,
      oneof: "message"
    }, {
      no: 2,
      name: "tool_call",
      kind: "message",
      T: ToolCall,
      oneof: "message"
    }, {
      no: 3,
      name: "thinking_message",
      kind: "message",
      T: ThinkingMessage,
      oneof: "message"
    }]);

    /**
     * @generated from message agent.v1.ConversationAction
     */
    const ConversationAction = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.ConversationAction", () => [{
      no: 1,
      name: "user_message_action",
      kind: "message",
      T: UserMessageAction,
      oneof: "action"
    }, {
      no: 2,
      name: "resume_action",
      kind: "message",
      T: ResumeAction,
      oneof: "action"
    }, {
      no: 3,
      name: "cancel_action",
      kind: "message",
      T: CancelAction,
      oneof: "action"
    }, {
      no: 4,
      name: "summarize_action",
      kind: "message",
      T: SummarizeAction,
      oneof: "action"
    }, {
      no: 5,
      name: "shell_command_action",
      kind: "message",
      T: ShellCommandAction,
      oneof: "action"
    }, {
      no: 6,
      name: "start_plan_action",
      kind: "message",
      T: StartPlanAction,
      oneof: "action"
    }, {
      no: 7,
      name: "execute_plan_action",
      kind: "message",
      T: ExecutePlanAction,
      oneof: "action"
    }, {
      no: 8,
      name: "async_ask_question_completion_action",
      kind: "message",
      T: AsyncAskQuestionCompletionAction,
      oneof: "action"
    }, {
      no: 10,
      name: "cancel_subagent_action",
      kind: "message",
      T: CancelSubagentAction,
      oneof: "action"
    }, {
      no: 12,
      name: "background_task_completion_action",
      kind: "message",
      T: BackgroundTaskCompletionAction,
      oneof: "action"
    }, {
      no: 13,
      name: "background_shell_action",
      kind: "message",
      T: BackgroundShellAction,
      oneof: "action"
    }, {
      no: 14,
      name: "background_subagent_action",
      kind: "message",
      T: BackgroundSubagentAction,
      oneof: "action"
    }, {
      no: 16,
      name: "subscription_notification_action",
      kind: "message",
      T: SubscriptionNotificationAction,
      oneof: "action"
    }, {
      no: 18,
      name: "goal_continuation_action",
      kind: "message",
      T: GoalContinuationAction,
      oneof: "action"
    }, {
      no: 19,
      name: "inject_context_action",
      kind: "message",
      T: InjectContextAction,
      oneof: "action"
    }, {
      no: 11,
      name: "triggering_auth_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 15,
      name: "triggering_user_info",
      kind: "message",
      T: TriggeringUserInfo,
      opt: true
    }, {
      no: 17,
      name: "request_context_parts",
      kind: "message",
      T: _request_context_exec_pb_js__WEBPACK_IMPORTED_MODULE_62__.RequestContextPartReferences,
      opt: true
    }]);

    /**
     * @generated from message agent.v1.TriggeringUserInfo
     */
    const TriggeringUserInfo = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.TriggeringUserInfo", () => [{
      no: 1,
      name: "auth_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 2,
      name: "user_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message agent.v1.BackgroundTaskCompletionAction
     */
    const BackgroundTaskCompletionAction = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.BackgroundTaskCompletionAction", () => [{
      no: 1,
      name: "completions",
      kind: "message",
      T: BackgroundTaskCompletion,
      repeated: true
    }, {
      no: 2,
      name: "system_reminder",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "request_context",
      kind: "message",
      T: _request_context_exec_pb_js__WEBPACK_IMPORTED_MODULE_62__.RequestContext
    }]);

    /**
     * @generated from message agent.v1.BackgroundTaskCompletion
     */
    const BackgroundTaskCompletion = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.BackgroundTaskCompletion", () => [{
      no: 1,
      name: "task_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "kind",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(BackgroundTaskKind)
    }, {
      no: 3,
      name: "status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(BackgroundTaskStatus)
    }, {
      no: 4,
      name: "title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "detail",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "output_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 7,
      name: "thread_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 8,
      name: "reason",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(_subagents_pb_js__WEBPACK_IMPORTED_MODULE_1__.BackgroundTaskCompletionReason)
    }, {
      no: 9,
      name: "subagent_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 10,
      name: "tool_call_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 11,
      name: "notification_context",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(BackgroundTaskNotificationContext)
    }, {
      no: 12,
      name: "completed_at_ms",
      kind: "scalar",
      T: 4 /* ScalarType.UINT64 */,
      opt: true
    }, {
      no: 13,
      name: "record_only",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);