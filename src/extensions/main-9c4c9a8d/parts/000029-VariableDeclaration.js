const StartBackgroundComposerFromSnapshotRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StartBackgroundComposerFromSnapshotRequest", () => [{
      no: 1,
      name: "snapshot_name_or_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 11,
      name: "devcontainer_starting_point",
      kind: "message",
      T: DevcontainerStartingPoint
    }, {
      no: 2,
      name: "prompt",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 17,
      name: "rich_prompt",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "files",
      kind: "message",
      T: StartBackgroundComposerFromSnapshotRequest_File,
      repeated: true
    }, {
      no: 4,
      name: "model_details",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_1__.ModelDetails
    }, {
      no: 16,
      name: "additional_model_details",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_1__.ModelDetails,
      repeated: true
    }, {
      no: 58,
      name: "requested_models",
      kind: "message",
      T: _agent_v1_requested_model_pb_js__WEBPACK_IMPORTED_MODULE_9__.RequestedModel,
      repeated: true
    }, {
      no: 5,
      name: "repository_info",
      kind: "message",
      T: HeadlessAgenticComposerRepositoryInfo
    }, {
      no: 6,
      name: "snapshot_workspace_root_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 8,
      name: "start_for_auth_id_on_team",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 9,
      name: "auto_branch",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 10,
      name: "return_immediately",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 12,
      name: "force_vm_backend",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 15,
      name: "force_cluster",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 29,
      name: "force_machine_template",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 13,
      name: "images",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_1__.ImageProto,
      repeated: true
    }, {
      no: 14,
      name: "repo_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 18,
      name: "conversation_history",
      kind: "message",
      T: _chat_pb_js__WEBPACK_IMPORTED_MODULE_11__.ConversationMessage,
      repeated: true
    }, {
      no: 23,
      name: "source",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(BackgroundComposerSource),
      opt: true
    }, {
      no: 19,
      name: "documentation_identifiers",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 20,
      name: "use_web",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 21,
      name: "external_links",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_1__.ComposerExternalLink,
      repeated: true
    }, {
      no: 22,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 24,
      name: "slack_channel_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 25,
      name: "slack_message_timestamp",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 27,
      name: "slack_team_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 28,
      name: "linear_issue_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 40,
      name: "github_issue_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 26,
      name: "add_initial_message_to_responses",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 30,
      name: "linear_org_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 33,
      name: "linear_issue_identifier",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 94,
      name: "external_source_metadata",
      kind: "message",
      T: ExternalSourceMetadata,
      opt: true
    }, {
      no: 31,
      name: "base_branch",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 38,
      name: "custom_branch_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 32,
      name: "client_ip",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 34,
      name: "prompt_group_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 53,
      name: "should_synthesize",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 35,
      name: "pod_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 36,
      name: "wait_on_branch_name",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 37,
      name: "auto_create_pr",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 39,
      name: "webhook_config",
      kind: "message",
      T: StartBackgroundComposerFromSnapshotRequest_WebhookConfig,
      opt: true
    }, {
      no: 41,
      name: "starting_message_type",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(StartingMessageType),
      opt: true
    }, {
      no: 42,
      name: "open_as_cursor_github_app",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 43,
      name: "skip_reviewer_request",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 44,
      name: "conversation_action",
      kind: "message",
      T: _agent_v1_agent_pb_js__WEBPACK_IMPORTED_MODULE_10__.ConversationAction,
      opt: true
    }, {
      no: 45,
      name: "test_mode_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 60,
      name: "skip_user_install_commands_and_cloud_testing",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 46,
      name: "agent_session_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 47,
      name: "conversation_state",
      kind: "message",
      T: _agent_v1_agent_pb_js__WEBPACK_IMPORTED_MODULE_10__.ConversationStateStructure,
      opt: true
    }, {
      no: 48,
      name: "pre_fetched_blobs",
      kind: "message",
      T: PreFetchedBlob,
      repeated: true
    }, {
      no: 49,
      name: "kickoff_message_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 50,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 51,
      name: "enable_setup_vm_environment_tool",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 52,
      name: "grind_mode_config",
      kind: "message",
      T: GrindModeConfig,
      opt: true
    }, {
      no: 73,
      name: "automation_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 55,
      name: "use_private_worker",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 59,
      name: "labels",
      kind: "message",
      T: PrivateWorkerLabel,
      repeated: true
    }, {
      no: 97,
      name: "private_worker_owner_filter",
      kind: "message",
      T: PrivateWorkerOwnerFilter,
      opt: true
    }, {
      no: 100,
      name: "private_workspace_identifier",
      kind: "message",
      T: PrivateWorkspaceIdentifier,
      opt: true
    }, {
      no: 110,
      name: "workspace_binding",
      kind: "message",
      T: AgentWorkspaceBinding,
      opt: true
    }, {
      no: 56,
      name: "force_non_chargeable",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 57,
      name: "pr_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 75,
      name: "effort_mode",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(_aiserver_pb_js__WEBPACK_IMPORTED_MODULE_12__.CloudAgentEffortMode),
      opt: true
    }, {
      no: 76,
      name: "auto_proceed_after_planning",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 77,
      name: "time_budget_seconds",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 78,
      name: "time_budget_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 79,
      name: "init_empty_repo",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 80,
      name: "skills",
      kind: "message",
      T: _agent_v1_agent_skills_pb_js__WEBPACK_IMPORTED_MODULE_13__.AgentSkill,
      repeated: true
    }, {
      no: 81,
      name: "cloud_plugin_manifest_json",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 82,
      name: "cloud_plugin_snapshot_token",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 95,
      name: "mcp_config_json",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 96,
      name: "custom_subagents",
      kind: "message",
      T: _agent_v1_subagents_pb_js__WEBPACK_IMPORTED_MODULE_14__.CustomSubagent,
      repeated: true
    }, {
      no: 98,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 99,
      name: "cloud_subagent_parent",
      kind: "message",
      T: CloudSubagentParentReference,
      opt: true
    }, {
      no: 101,
      name: "requested_additional_store_ids",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 108,
      name: "store_mounts",
      kind: "message",
      T: _agent_store_pb_js__WEBPACK_IMPORTED_MODULE_15__.AgentStoreMount,
      repeated: true
    }, {
      no: 104,
      name: "is_slack_v2",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 113,
      name: "is_slack_v1_5",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 105,
      name: "named_agent_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 106,
      name: "named_agent_session_key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 107,
      name: "named_agent_session_kind",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 109,
      name: "named_agent_profile",
      kind: "message",
      T: NamedAgentProfile,
      opt: true
    }, {
      no: 111,
      name: "run_env_vars",
      kind: "map",
      K: 9 /* ScalarType.STRING */,
      V: {
        kind: "scalar",
        T: 9 /* ScalarType.STRING */
      }
    }, {
      no: 112,
      name: "selected_private_worker_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 114,
      name: "use_experimental_model_opt_out",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 115,
      name: "forked_from_bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 116,
      name: "requested_environment_build_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 137,
      name: "resolved_environment_build_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 117,
      name: "external_metadata",
      kind: "map",
      K: 9 /* ScalarType.STRING */,
      V: {
        kind: "scalar",
        T: 9 /* ScalarType.STRING */
      }
    }, {
      no: 118,
      name: "environment_setup_run_started_metadata",
      kind: "message",
      T: EnvironmentSetupRunStartedMetadata,
      opt: true
    }, {
      no: 119,
      name: "project_details",
      kind: "message",
      T: _agent_v1_agent_pb_js__WEBPACK_IMPORTED_MODULE_10__.ProjectDetails,
      opt: true
    }, {
      no: 120,
      name: "disable_pr_management_tool",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 121,
      name: "system_prompt_spec",
      kind: "message",
      T: _agent_v1_system_prompt_pb_js__WEBPACK_IMPORTED_MODULE_16__.SystemPromptSpec,
      opt: true
    }, {
      no: 122,
      name: "project_metadata",
      kind: "message",
      T: ProjectMetadata,
      opt: true
    }, {
      no: 123,
      name: "new_project_seeded_empty_root",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 124,
      name: "manager_spawn_kind",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(ManagerSpawnKind),
      opt: true
    }, {
      no: 125,
      name: "grok_bot_handoff_lineage",
      kind: "message",
      T: GrokBotHandoffLineage,
      opt: true
    }, {
      no: 126,
      name: "same_vm_machine_owner_bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 127,
      name: "manager_bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 128,
      name: "manager_tool_call_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 129,
      name: "expected_scope",
      kind: "message",
      T: _cloud_agent_scope_pb_js__WEBPACK_IMPORTED_MODULE_7__.CloudAgentRequestScope
    }, {
      no: 130,
      name: "pr_agent_view",
      kind: "message",
      T: PrAgentView
    }, {
      no: 131,
      name: "placement_grant_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 132,
      name: "agent_store_owner_bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 133,
      name: "staged_project_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 135,
      name: "eval_overrides",
      kind: "message",
      T: CloudAgentEvalOverrides,
      opt: true
    }, {
      no: 136,
      name: "slack_code_channels_admitted",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 138,
      name: "create_tracked_task_list",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 139,
      name: "team_mcp_server_names",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.StartBackgroundComposerFromSnapshotRequest.File
     */
    const StartBackgroundComposerFromSnapshotRequest_File = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StartBackgroundComposerFromSnapshotRequest.File", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "contents",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "StartBackgroundComposerFromSnapshotRequest_File"
    });

    /**
     * Webhook configuration for status updates
     *
     * @generated from message aiserver.v1.StartBackgroundComposerFromSnapshotRequest.WebhookConfig
     */
    const StartBackgroundComposerFromSnapshotRequest_WebhookConfig = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StartBackgroundComposerFromSnapshotRequest.WebhookConfig", () => [{
      no: 1,
      name: "url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "secret",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }], {
      localName: "StartBackgroundComposerFromSnapshotRequest_WebhookConfig"
    });

    /**
     * Identifiers of the Grok Bot turn that launched a cloud agent as a handoff.
     *
     * A handoff is a first-class cloud agent, not a subagent: it is listed
     * normally, delivers no subagent result to the launcher (the Grok Bot harness
     * watches it independently), and inherits nothing from it. This is
     * deliberately separate from `CloudSubagentParentReference`
     * (`AS_SUBAGENT_FROM_CLOUD`), which drives parent-result delivery, approval
     * inheritance, and hidden-from-list behavior. It is only stamped onto the
     * handoff's inference context so its billing / prompt-log rows join back to
     * the launching turn (`parent_request_id`, `root_parent_request_id`,
     * `conversation_group_id`). Side chats opened on a handoff copy its config
     * and so keep the lineage; user forks clear it. IDs only; never contains
     * prompt content.
     *
     * @generated from message aiserver.v1.GrokBotHandoffLineage
     */
    const GrokBotHandoffLineage = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GrokBotHandoffLineage", () => [{
      no: 1,
      name: "grok_bot_agent_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "launching_request_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "launching_root_request_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "launching_tool_call_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * Accepted Get Started env-setup side start. Absence on the
     * onboarding response means the side start was skipped or not accepted.
     *
     * @generated from message aiserver.v1.CloudOnboardingAutoEnvSetupAcceptResult
     */
    const CloudOnboardingAutoEnvSetupAcceptResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CloudOnboardingAutoEnvSetupAcceptResult", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "repo_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.StartBackgroundComposerFromSnapshotResponse
     */
    const StartBackgroundComposerFromSnapshotResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StartBackgroundComposerFromSnapshotResponse", () => [{
      no: 1,
      name: "composer",
      kind: "message",
      T: BackgroundComposer
    }, {
      no: 2,
      name: "was_swapped_to_default",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 3,
      name: "initial_run_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "auto_env_setup",
      kind: "message",
      T: CloudOnboardingAutoEnvSetupAcceptResult,
      opt: true
    }, {
      no: 5,
      name: "owner",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.StartCloudOnboardingRequest
     */
    const StartCloudOnboardingRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StartCloudOnboardingRequest", () => [{
      no: 1,
      name: "start_request",
      kind: "message",
      T: StartBackgroundComposerFromSnapshotRequest
    }, {
      no: 2,
      name: "scm_provider",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "start_from_scratch",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * Change Monitor setup-chat kickoff. The server overwrites start_request.source.
     *
     * @generated from message aiserver.v1.StartChangeMonitorOnboardingRequest
     */
    const StartChangeMonitorOnboardingRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StartChangeMonitorOnboardingRequest", () => [{
      no: 1,
      name: "start_request",
      kind: "message",
      T: StartBackgroundComposerFromSnapshotRequest
    }]);

    /**
     * @generated from message aiserver.v1.EnsureMainBotRequest
     */
    const EnsureMainBotRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.EnsureMainBotRequest", []);

    /**
     * @generated from message aiserver.v1.EnsureMainBotResponse
     */
    const EnsureMainBotResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.EnsureMainBotResponse", () => [{
      no: 1,
      name: "implementation",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(MainBotImplementation)
    }, {
      no: 2,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "created",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * Heuristic env-setup admit. `scm_provider` is the portal selection, not a
     * host inferred from a repo URL. `max_results` defaults to 2.
     *
     * @generated from message aiserver.v1.StartCloudOnboardingHeuristicEnvSetupRequest
     */
    const StartCloudOnboardingHeuristicEnvSetupRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StartCloudOnboardingHeuristicEnvSetupRequest", () => [{
      no: 1,
      name: "scm_provider",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "excluded_repository_keys",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 3,
      name: "excluded_repository_node_ids",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 4,
      name: "max_results",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.StartCloudOnboardingHeuristicEnvSetupResponse
     */
    const StartCloudOnboardingHeuristicEnvSetupResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StartCloudOnboardingHeuristicEnvSetupResponse", () => [{
      no: 1,
      name: "admitted",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.ForkBackgroundComposerRequest
     */
    const ForkBackgroundComposerRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ForkBackgroundComposerRequest", () => [{
      no: 1,
      name: "source_bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "mode",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(ForkBackgroundComposerMode)
    }, {
      no: 3,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "turn_count",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ForkBackgroundComposerResponse
     */
    const ForkBackgroundComposerResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ForkBackgroundComposerResponse", () => [{
      no: 1,
      name: "composer",
      kind: "message",
      T: BackgroundComposer
    }, {
      no: 2,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "source_bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "mode",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(ForkBackgroundComposerMode)
    }, {
      no: 5,
      name: "initial_run_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.AttachBackgroundComposerLogsRequest
     */
    const AttachBackgroundComposerLogsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AttachBackgroundComposerLogsRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "last_event_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "worker_index",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */,
      opt: true
    }, {
      no: 4,
      name: "last_docker_build_event_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "last_setup_event_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "associated_pod_key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 7,
      name: "expected_scope",
      kind: "message",
      T: _cloud_agent_scope_pb_js__WEBPACK_IMPORTED_MODULE_7__.CloudAgentRequestScope
    }]);

    /**
     * @generated from message aiserver.v1.AttachBackgroundComposerLogsResponse
     */
    const AttachBackgroundComposerLogsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AttachBackgroundComposerLogsResponse", () => [{
      no: 1,
      name: "event",
      kind: "message",
      T: AttachBackgroundComposerLogsResponse_Event
    }, {
      no: 2,
      name: "updated_status",
      kind: "message",
      T: _anyrun_v1_pod_pb_js__WEBPACK_IMPORTED_MODULE_3__.PodStatus
    }, {
      no: 3,
      name: "start_error",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_1__.ErrorDetails
    }]);

    /**
     * @generated from message aiserver.v1.AttachBackgroundComposerLogsResponse.Event
     */
    const AttachBackgroundComposerLogsResponse_Event = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AttachBackgroundComposerLogsResponse.Event", () => [{
      no: 1,
      name: "event_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "event",
      kind: "message",
      T: _anyrun_v1_pod_event_pb_js__WEBPACK_IMPORTED_MODULE_4__.PodEvent
    }, {
      no: 3,
      name: "waterfall_update",
      kind: "message",
      T: _waterfall_update_pb_js__WEBPACK_IMPORTED_MODULE_17__.WaterfallUpdate
    }], {
      localName: "AttachBackgroundComposerLogsResponse_Event"
    });

    /**
     * @generated from message aiserver.v1.AttachBackgroundComposerRequest
     */
    const AttachBackgroundComposerRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AttachBackgroundComposerRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "starting_index",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.AttachBackgroundComposerResponse
     */
    const AttachBackgroundComposerResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AttachBackgroundComposerResponse", () => [{
      no: 1,
      name: "headless_agentic_composer_response",
      kind: "message",
      T: HeadlessAgenticComposerResponse
    }, {
      no: 2,
      name: "prompt",
      kind: "message",
      T: HeadlessAgenticComposerPrompt
    }, {
      no: 4,
      name: "starting_commit",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "base_branch",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "status_update",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(BackgroundComposerStatus)
    }, {
      no: 3,
      name: "diff_since_start",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_1__.GitDiff
    }]);

    /**
     * @generated from message aiserver.v1.StreamConversationRequest
     */
    const StreamConversationRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamConversationRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "offset_key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "filter_heavy_step_data",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 4,
      name: "should_send_prefetched_blobs_first",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "pre_fetched_blob_ids",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */,
      repeated: true
    }, {
      no: 6,
      name: "prefetch_only_last_step_per_turn",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 7,
      name: "send_stream_signal_after_prefetch",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 8,
      name: "max_blobs_after_prefetch",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */,
      opt: true
    }, {
      no: 9,
      name: "allow_streaming_when_terminal_status",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 10,
      name: "pre_fetched_blob_filter",
      kind: "message",
      T: PreFetchedBlobFilter,
      opt: true
    }, {
      no: 11,
      name: "include_stream_heartbeats",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 12,
      name: "purpose",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(StreamConversationPurpose),
      opt: true
    }, {
      no: 13,
      name: "expected_scope",
      kind: "message",
      T: _cloud_agent_scope_pb_js__WEBPACK_IMPORTED_MODULE_7__.CloudAgentRequestScope
    }, {
      no: 14,
      name: "max_turns_to_prefetch",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */,
      opt: true
    }, {
      no: 15,
      name: "slim_cloud_agent_state",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 16,
      name: "tail_after_state_cursor",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 17,
      name: "send_caught_up_signal",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 18,
      name: "prefetch_window_steps",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */,
      opt: true
    }, {
      no: 19,
      name: "omit_task_transcripts_in_updates",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 20,
      name: "preview_truncated_steps",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 22,
      name: "omit_edit_full_file_contents",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 23,
      name: "view",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(StreamConversationView),
      opt: true
    }]);

    /**
     * A serialized 3-wise binary fuse filter over 32-byte blob ids, built by
     * @anysphere/utils `serializeBlobPrefetchFilter` and queried server-side via
     * `deserializeBlobPrefetchFilter` / `blobPrefetchFilterContains`. Keys are
     * mapped by slicing the (already uniformly random) blob id digest at
     * byte offset `seed`; fingerprints are packed `fingerprint_bits`-bit values,
     * LSB-first.
     *
     * @generated from message aiserver.v1.PreFetchedBlobFilter
     */
    const PreFetchedBlobFilter = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PreFetchedBlobFilter", () => [{
      no: 1,
      name: "seed",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 2,
      name: "segment_length",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 3,
      name: "segment_count",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 4,
      name: "fingerprint_bits",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 5,
      name: "slot_count",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 6,
      name: "packed_fingerprints",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */
    }]);

    /**
     * This is the representation of what we store in the stream itself, which the
     * server enriches into a StreamConversationResponse.
     *
     * Before these bytes are written to the MemoryDB-backed conversation stream,
     * they are encrypted with V2EncryptionScheme (AES-256-GCM with random IVs).
     * The AES key is a per-composer background composer storage key whose wrapped
     * form is persisted in Postgres and unwrapped with the
     * backgroundComposerStorage KMS key before use.
     *
     * @generated from message aiserver.v1.ConversationStreamMessage
     */
    const ConversationStreamMessage = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ConversationStreamMessage", () => [{
      no: 1,
      name: "interaction_update",
      kind: "message",
      T: _agent_v1_agent_pb_js__WEBPACK_IMPORTED_MODULE_10__.InteractionUpdate,
      oneof: "message"
    }, {
      no: 2,
      name: "cloud_agent_state_blob_id",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */,
      oneof: "message"
    }, {
      no: 3,
      name: "workflow_status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(CloudAgentWorkflowStatus),
      oneof: "message"
    }, {
      no: 4,
      name: "interaction_update_blob_id",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */,
      oneof: "message"
    }, {
      no: 5,
      name: "transient_error",
      kind: "message",
      T: TransientError,
      oneof: "message"
    }, {
      no: 6,
      name: "worker_lifecycle_event",
      kind: "message",
      T: WorkerLifecycleEvent,
      oneof: "message"
    }, {
      no: 7,
      name: "transient_error_blob_id",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */,
      oneof: "message"
    }, {
      no: 8,
      name: "interaction_query",
      kind: "message",
      T: _agent_v1_agent_pb_js__WEBPACK_IMPORTED_MODULE_10__.InteractionQuery,
      oneof: "message"
    }, {
      no: 9,
      name: "read_only_shared_pod_lifecycle_event",
      kind: "message",
      T: ReadOnlySharedPodLifecycleEvent,
      oneof: "message"
    }, {
      no: 10,
      name: "interaction_settled",
      kind: "message",
      T: InteractionSettled,
      oneof: "message"
    }]);