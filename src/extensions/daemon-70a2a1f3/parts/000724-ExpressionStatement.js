EnvironmentRepoConfig = class _EnvironmentRepoConfig extends __protoMessage3146 {
      constructor(data) {
        super();
        this.repos = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EnvironmentRepoConfig().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EnvironmentRepoConfig().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EnvironmentRepoConfig().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EnvironmentRepoConfig, a, b2);
      }
      static $() {
        return ["EnvironmentRepoConfig|1 repos #0*|2 environment_json_location #1?", EnvironmentRepoEntry, EnvironmentJsonFileLocation];
      }
    };
    RepoStartingRef = class _RepoStartingRef extends __protoMessage3146 {
      constructor(data) {
        super();
        this.repoUrl = "";
        this.ref = "";
        this.baseRef = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RepoStartingRef().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RepoStartingRef().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RepoStartingRef().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RepoStartingRef, a, b2);
      }
      static $() {
        return ["RepoStartingRef|1 repo_url 9|2 ref 9|3 base_ref 9"];
      }
    };
    DevcontainerStartingPoint = class _DevcontainerStartingPoint extends __protoMessage3146 {
      constructor(data) {
        super();
        this.url = "";
        this.ref = "";
        this.userExtensions = [];
        this.cursorServerCommit = "";
        this.environmentJsonOverride = "";
        this.dontAllowReadingEnvironmentJsonFromDatabase = false;
        this.skipBuildCaches = false;
        this.startingRefs = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DevcontainerStartingPoint().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DevcontainerStartingPoint().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DevcontainerStartingPoint().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DevcontainerStartingPoint, a, b2);
      }
      static $() {
        return ["DevcontainerStartingPoint|1 url 9|2 ref 9|4 user_extensions 9*|5 cursor_server_commit 9|6 environment_json_override 9|8 git_diff_to_apply #0|9 dont_allow_reading_environment_json_from_database 8|10 skip_build_caches 8|11 repo_config #1?|12 environment_name 9?|13 environment_id 3?|15 environment_public_id 9?|14 starting_refs #2*|17 target_selection #3?|18 use_hidden_no_repo_environment 8?", GitDiff, EnvironmentRepoConfig, RepoStartingRef, StartTargetSelection];
      }
    };
    GrindModeConfig = class _GrindModeConfig extends __protoMessage3146 {
      constructor(data) {
        super();
        this.timeBudgetMs = protoInt64.zero;
        this.phase = GrindModeConfig_Phase.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GrindModeConfig().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GrindModeConfig().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GrindModeConfig().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GrindModeConfig, a, b2);
      }
      static $() {
        return ["GrindModeConfig|1 time_budget_ms 3|2 start_time_unix_ms 3?|3 phase #0|4 auto_proceed_after_planning 8?|5 time_budget_seconds 3?|6 grind_prompt_calibrate_effort 8?", GrindModeConfig_Phase];
      }
    };
    GrindModeConfig_Phase = enumType2(proto3, __protoPackage155, "GrindModeConfig.Phase", [[0, "UNSPECIFIED"], [1, "PLANNING"], [2, "EXECUTING"], [3, "CONTROLLER"]], 1);
    EnvironmentSetupRunStartedMetadata = class _EnvironmentSetupRunStartedMetadata extends __protoMessage3146 {
      constructor(data) {
        super();
        this.setupSessionId = "";
        this.resumedSession = false;
        this.repoUrls = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EnvironmentSetupRunStartedMetadata().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EnvironmentSetupRunStartedMetadata().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EnvironmentSetupRunStartedMetadata().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EnvironmentSetupRunStartedMetadata, a, b2);
      }
      static $() {
        return ["EnvironmentSetupRunStartedMetadata|1 setup_session_id 9|2 surface 9?|3 entrypoint 9?|4 resumed_session 8|5 repo_url 9?|6 repo_urls 9*"];
      }
    };
    CloudAgentEvalOverrides = class _CloudAgentEvalOverrides extends __protoMessage3146 {
      constructor(data) {
        super();
        this.rollout = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CloudAgentEvalOverrides().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CloudAgentEvalOverrides().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CloudAgentEvalOverrides().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CloudAgentEvalOverrides, a, b2);
      }
      static $() {
        return ["CloudAgentEvalOverrides|1 rollout 8|2 snapshot 9?"];
      }
    };
    StartBackgroundComposerFromSnapshotRequest = class _StartBackgroundComposerFromSnapshotRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.snapshotNameOrId = "";
        this.prompt = "";
        this.richPrompt = "";
        this.files = [];
        this.additionalModelDetails = [];
        this.requestedModels = [];
        this.snapshotWorkspaceRootPath = "";
        this.startForAuthIdOnTeam = "";
        this.autoBranch = false;
        this.returnImmediately = false;
        this.images = [];
        this.conversationHistory = [];
        this.documentationIdentifiers = [];
        this.externalLinks = [];
        this.bcId = "";
        this.preFetchedBlobs = [];
        this.labels = [];
        this.skills = [];
        this.customSubagents = [];
        this.requestedAdditionalStoreIds = [];
        this.storeMounts = [];
        this.runEnvVars = {};
        this.externalMetadata = {};
        this.teamMcpServerNames = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StartBackgroundComposerFromSnapshotRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StartBackgroundComposerFromSnapshotRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StartBackgroundComposerFromSnapshotRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartBackgroundComposerFromSnapshotRequest, a, b2);
      }
      static $() {
        return ["StartBackgroundComposerFromSnapshotRequest|1 snapshot_name_or_id 9|11 devcontainer_starting_point #0|2 prompt 9|17 rich_prompt 9|3 files #1*|4 model_details #2|16 additional_model_details #2*|58 requested_models #3*|5 repository_info #4|6 snapshot_workspace_root_path 9|8 start_for_auth_id_on_team 9|9 auto_branch 8|10 return_immediately 8|12 force_vm_backend 9?|15 force_cluster 9?|29 force_machine_template 9?|13 images #5*|14 repo_url 9?|18 conversation_history #6*|23 source #7?|19 documentation_identifiers 9*|20 use_web 8?|21 external_links #8*|22 bc_id 9|24 slack_channel_id 9?|25 slack_message_timestamp 9?|27 slack_team_id 9?|28 linear_issue_id 9?|40 github_issue_id 9?|26 add_initial_message_to_responses 8?|30 linear_org_id 9?|33 linear_issue_identifier 9?|94 external_source_metadata #9?|31 base_branch 9?|38 custom_branch_name 9?|32 client_ip 9?|34 prompt_group_id 9?|53 should_synthesize 8?|35 pod_id 9?|36 wait_on_branch_name 8?|37 auto_create_pr 8?|39 webhook_config #10?|41 starting_message_type #11?|42 open_as_cursor_github_app 8?|43 skip_reviewer_request 8?|44 conversation_action #12?|45 test_mode_enabled 8?|60 skip_user_install_commands_and_cloud_testing 8?|46 agent_session_id 9?|47 conversation_state #13?|48 pre_fetched_blobs #14*|49 kickoff_message_id 9?|50 name 9?|51 enable_setup_vm_environment_tool 8?|52 grind_mode_config #15?|73 automation_id 9?|55 use_private_worker 8?|59 labels #16*|97 private_worker_owner_filter #17?|100 private_workspace_identifier #18?|110 workspace_binding #19?|56 force_non_chargeable 8?|57 pr_url 9?|75 effort_mode #20?|76 auto_proceed_after_planning 8?|77 time_budget_seconds 3?|78 time_budget_ms 3?|79 init_empty_repo 8?|80 skills #21*|81 cloud_plugin_manifest_json 9?|82 cloud_plugin_snapshot_token 9?|95 mcp_config_json 9?|96 custom_subagents #22*|98 team_id 5?|99 cloud_subagent_parent #23?|101 requested_additional_store_ids 9*|108 store_mounts #24*|104 is_slack_v2 8?|113 is_slack_v1_5 8?|105 named_agent_id 9?|106 named_agent_session_key 9?|107 named_agent_session_kind 9?|109 named_agent_profile #25?|111 run_env_vars 9,9|112 selected_private_worker_id 9?|114 use_experimental_model_opt_out 8?|115 forked_from_bc_id 9?|116 requested_environment_build_id 9?|137 resolved_environment_build_id 9?|117 external_metadata 9,9|118 environment_setup_run_started_metadata #26?|119 project_details #27?|120 disable_pr_management_tool 8?|121 system_prompt_spec #28?|122 project_metadata #29?|123 new_project_seeded_empty_root 8?|124 manager_spawn_kind #30?|125 grok_bot_handoff_lineage #31?|126 same_vm_machine_owner_bc_id 9?|127 manager_bc_id 9?|128 manager_tool_call_id 9?|129 expected_scope #32|130 pr_agent_view #33|131 placement_grant_id 9?|132 agent_store_owner_bc_id 9?|133 staged_project_id 9?|135 eval_overrides #34?|136 slack_code_channels_admitted 8?|138 create_tracked_task_list 8?|139 team_mcp_server_names 9*", DevcontainerStartingPoint, StartBackgroundComposerFromSnapshotRequest_File, ModelDetails, RequestedModel, HeadlessAgenticComposerRepositoryInfo, ImageProto, ConversationMessage, BackgroundComposerSource, ComposerExternalLink, ExternalSourceMetadata, StartBackgroundComposerFromSnapshotRequest_WebhookConfig, StartingMessageType, ConversationAction, ConversationStateStructure, PreFetchedBlob2, GrindModeConfig, PrivateWorkerLabel, PrivateWorkerOwnerFilter, PrivateWorkspaceIdentifier, AgentWorkspaceBinding, CloudAgentEffortMode, AgentSkill, CustomSubagent, CloudSubagentParentReference, AgentStoreMount, NamedAgentProfile, EnvironmentSetupRunStartedMetadata, ProjectDetails, SystemPromptSpec, ProjectMetadata, ManagerSpawnKind, GrokBotHandoffLineage, CloudAgentRequestScope, PrAgentView, CloudAgentEvalOverrides];
      }
    };
    StartBackgroundComposerFromSnapshotRequest_File = class _StartBackgroundComposerFromSnapshotRequest_File extends __protoMessage3146 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.contents = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StartBackgroundComposerFromSnapshotRequest_File().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StartBackgroundComposerFromSnapshotRequest_File().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StartBackgroundComposerFromSnapshotRequest_File().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartBackgroundComposerFromSnapshotRequest_File, a, b2);
      }
      static $() {
        return ["StartBackgroundComposerFromSnapshotRequest.File|1 relative_workspace_path 9|2 contents 9"];
      }
    };
    StartBackgroundComposerFromSnapshotRequest_WebhookConfig = class _StartBackgroundComposerFromSnapshotRequest_WebhookConfig extends __protoMessage3146 {
      constructor(data) {
        super();
        this.url = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StartBackgroundComposerFromSnapshotRequest_WebhookConfig().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StartBackgroundComposerFromSnapshotRequest_WebhookConfig().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StartBackgroundComposerFromSnapshotRequest_WebhookConfig().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartBackgroundComposerFromSnapshotRequest_WebhookConfig, a, b2);
      }
      static $() {
        return ["StartBackgroundComposerFromSnapshotRequest.WebhookConfig|1 url 9|2 secret 9?"];
      }
    };
    GrokBotHandoffLineage = class _GrokBotHandoffLineage extends __protoMessage3146 {
      constructor(data) {
        super();
        this.grokBotAgentId = "";
        this.launchingRequestId = "";
        this.launchingRootRequestId = "";
        this.launchingToolCallId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GrokBotHandoffLineage().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GrokBotHandoffLineage().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GrokBotHandoffLineage().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GrokBotHandoffLineage, a, b2);
      }
      static $() {
        return ["GrokBotHandoffLineage|1 grok_bot_agent_id 9|2 launching_request_id 9|3 launching_root_request_id 9|4 launching_tool_call_id 9"];
      }
    };
    CloudOnboardingAutoEnvSetupAcceptResult = class _CloudOnboardingAutoEnvSetupAcceptResult extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        this.repoUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CloudOnboardingAutoEnvSetupAcceptResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CloudOnboardingAutoEnvSetupAcceptResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CloudOnboardingAutoEnvSetupAcceptResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CloudOnboardingAutoEnvSetupAcceptResult, a, b2);
      }
      static $() {
        return ["CloudOnboardingAutoEnvSetupAcceptResult|1 bc_id 9|2 repo_url 9"];
      }
    };
    StartBackgroundComposerFromSnapshotResponse = class _StartBackgroundComposerFromSnapshotResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StartBackgroundComposerFromSnapshotResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StartBackgroundComposerFromSnapshotResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StartBackgroundComposerFromSnapshotResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartBackgroundComposerFromSnapshotResponse, a, b2);
      }
      static $() {
        return ["StartBackgroundComposerFromSnapshotResponse|1 composer #0|2 was_swapped_to_default 8?|3 initial_run_id 9?|4 auto_env_setup #1?|5 owner 9?", BackgroundComposer, CloudOnboardingAutoEnvSetupAcceptResult];
      }
    };
    StartCloudOnboardingRequest = class _StartCloudOnboardingRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.scmProvider = "";
        this.startFromScratch = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StartCloudOnboardingRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StartCloudOnboardingRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StartCloudOnboardingRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartCloudOnboardingRequest, a, b2);
      }
      static $() {
        return ["StartCloudOnboardingRequest|1 start_request #0|2 scm_provider 9|3 start_from_scratch 8", StartBackgroundComposerFromSnapshotRequest];
      }
    };
    StartChangeMonitorOnboardingRequest = class _StartChangeMonitorOnboardingRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StartChangeMonitorOnboardingRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StartChangeMonitorOnboardingRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StartChangeMonitorOnboardingRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartChangeMonitorOnboardingRequest, a, b2);
      }
      static $() {
        return ["StartChangeMonitorOnboardingRequest|1 start_request #0", StartBackgroundComposerFromSnapshotRequest];
      }
    };
    EnsureMainBotRequest = class _EnsureMainBotRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EnsureMainBotRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EnsureMainBotRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EnsureMainBotRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EnsureMainBotRequest, a, b2);
      }
      static $() {
        return ["EnsureMainBotRequest"];
      }
    };
    EnsureMainBotResponse = class _EnsureMainBotResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.implementation = MainBotImplementation.UNSPECIFIED;
        this.created = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EnsureMainBotResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EnsureMainBotResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EnsureMainBotResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EnsureMainBotResponse, a, b2);
      }
      static $() {
        return ["EnsureMainBotResponse|1 implementation #0|2 bc_id 9?|3 created 8", MainBotImplementation];
      }
    };
    StartCloudOnboardingHeuristicEnvSetupRequest = class _StartCloudOnboardingHeuristicEnvSetupRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.scmProvider = "";
        this.excludedRepositoryKeys = [];
        this.excludedRepositoryNodeIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StartCloudOnboardingHeuristicEnvSetupRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StartCloudOnboardingHeuristicEnvSetupRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StartCloudOnboardingHeuristicEnvSetupRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartCloudOnboardingHeuristicEnvSetupRequest, a, b2);
      }
      static $() {
        return ["StartCloudOnboardingHeuristicEnvSetupRequest|1 scm_provider 9|2 excluded_repository_keys 9*|3 excluded_repository_node_ids 9*|4 max_results 5?"];
      }
    };
    StartCloudOnboardingHeuristicEnvSetupResponse = class _StartCloudOnboardingHeuristicEnvSetupResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.admitted = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StartCloudOnboardingHeuristicEnvSetupResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StartCloudOnboardingHeuristicEnvSetupResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StartCloudOnboardingHeuristicEnvSetupResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartCloudOnboardingHeuristicEnvSetupResponse, a, b2);
      }
      static $() {
        return ["StartCloudOnboardingHeuristicEnvSetupResponse|1 admitted 8"];
      }
    };
    ForkBackgroundComposerRequest = class _ForkBackgroundComposerRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.sourceBcId = "";
        this.mode = ForkBackgroundComposerMode.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ForkBackgroundComposerRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ForkBackgroundComposerRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ForkBackgroundComposerRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ForkBackgroundComposerRequest, a, b2);
      }
      static $() {
        return ["ForkBackgroundComposerRequest|1 source_bc_id 9|2 mode #0|3 name 9?|4 turn_count 13?", ForkBackgroundComposerMode];
      }
    };
    ForkBackgroundComposerResponse = class _ForkBackgroundComposerResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        this.sourceBcId = "";
        this.mode = ForkBackgroundComposerMode.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ForkBackgroundComposerResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ForkBackgroundComposerResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ForkBackgroundComposerResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ForkBackgroundComposerResponse, a, b2);
      }
      static $() {
        return ["ForkBackgroundComposerResponse|1 composer #0|2 bc_id 9|3 source_bc_id 9|4 mode #1|5 initial_run_id 9?", BackgroundComposer, ForkBackgroundComposerMode];
      }
    };
    AttachBackgroundComposerLogsRequest = class _AttachBackgroundComposerLogsRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AttachBackgroundComposerLogsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AttachBackgroundComposerLogsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AttachBackgroundComposerLogsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AttachBackgroundComposerLogsRequest, a, b2);
      }
      static $() {
        return ["AttachBackgroundComposerLogsRequest|1 bc_id 9|2 last_event_id 9?|3 worker_index 13?|4 last_docker_build_event_id 9?|5 last_setup_event_id 9?|6 associated_pod_key 9?|7 expected_scope #0", CloudAgentRequestScope];
      }
    };
    AttachBackgroundComposerLogsResponse = class _AttachBackgroundComposerLogsResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AttachBackgroundComposerLogsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AttachBackgroundComposerLogsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AttachBackgroundComposerLogsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AttachBackgroundComposerLogsResponse, a, b2);
      }
      static $() {
        return ["AttachBackgroundComposerLogsResponse|1 event #0|2 updated_status #1|3 start_error #2", AttachBackgroundComposerLogsResponse_Event, PodStatus, ErrorDetails];
      }
    };
    AttachBackgroundComposerLogsResponse_Event = class _AttachBackgroundComposerLogsResponse_Event extends __protoMessage3146 {
      constructor(data) {
        super();
        this.eventId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AttachBackgroundComposerLogsResponse_Event().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AttachBackgroundComposerLogsResponse_Event().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AttachBackgroundComposerLogsResponse_Event().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AttachBackgroundComposerLogsResponse_Event, a, b2);
      }
      static $() {
        return ["AttachBackgroundComposerLogsResponse.Event|1 event_id 9|2 event #0|3 waterfall_update #1", PodEvent, WaterfallUpdate];
      }
    };
    AttachBackgroundComposerRequest = class _AttachBackgroundComposerRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AttachBackgroundComposerRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AttachBackgroundComposerRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AttachBackgroundComposerRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AttachBackgroundComposerRequest, a, b2);
      }
      static $() {
        return ["AttachBackgroundComposerRequest|1 bc_id 9|2 starting_index 5?"];
      }
    };
    AttachBackgroundComposerResponse = class _AttachBackgroundComposerResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.startingCommit = "";
        this.baseBranch = "";
        this.statusUpdate = BackgroundComposerStatus.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AttachBackgroundComposerResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AttachBackgroundComposerResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AttachBackgroundComposerResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AttachBackgroundComposerResponse, a, b2);
      }
      static $() {
        return ["AttachBackgroundComposerResponse|1 headless_agentic_composer_response #0|2 prompt #1|4 starting_commit 9|5 base_branch 9|6 status_update #2|3 diff_since_start #3", HeadlessAgenticComposerResponse, HeadlessAgenticComposerPrompt, BackgroundComposerStatus, GitDiff];
      }
    };
    StreamConversationRequest = class _StreamConversationRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        this.shouldSendPrefetchedBlobsFirst = false;
        this.preFetchedBlobIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamConversationRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamConversationRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamConversationRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamConversationRequest, a, b2);
      }
      static $() {
        return ["StreamConversationRequest|1 bc_id 9|2 offset_key 9?|3 filter_heavy_step_data 8?|4 should_send_prefetched_blobs_first 8|5 pre_fetched_blob_ids 12*|6 prefetch_only_last_step_per_turn 8?|7 send_stream_signal_after_prefetch 8?|8 max_blobs_after_prefetch 13?|9 allow_streaming_when_terminal_status 8?|10 pre_fetched_blob_filter #0?|11 include_stream_heartbeats 8?|12 purpose #1?|13 expected_scope #2|14 max_turns_to_prefetch 13?|15 slim_cloud_agent_state 8?|16 tail_after_state_cursor 8?|17 send_caught_up_signal 8?|18 prefetch_window_steps 13?|19 omit_task_transcripts_in_updates 8?|20 preview_truncated_steps 8?|22 omit_edit_full_file_contents 8?|23 view #3?", PreFetchedBlobFilter, StreamConversationPurpose, CloudAgentRequestScope, StreamConversationView];
      }
    };
    PreFetchedBlobFilter = class _PreFetchedBlobFilter extends __protoMessage3146 {
      constructor(data) {
        super();
        this.seed = 0;
        this.segmentLength = 0;
        this.segmentCount = 0;
        this.fingerprintBits = 0;
        this.slotCount = 0;
        this.packedFingerprints = new Uint8Array(0);
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PreFetchedBlobFilter().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PreFetchedBlobFilter().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PreFetchedBlobFilter().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PreFetchedBlobFilter, a, b2);
      }
      static $() {
        return ["PreFetchedBlobFilter|1 seed 13|2 segment_length 13|3 segment_count 13|4 fingerprint_bits 13|5 slot_count 13|6 packed_fingerprints 12"];
      }
    };
    ReadOnlySharedPodLifecycleEvent = class _ReadOnlySharedPodLifecycleEvent extends __protoMessage3146 {
      constructor(data) {
        super();
        this.phase = ReadOnlySharedPodLifecycleEvent_Phase.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadOnlySharedPodLifecycleEvent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadOnlySharedPodLifecycleEvent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadOnlySharedPodLifecycleEvent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadOnlySharedPodLifecycleEvent, a, b2);
      }
      static $() {
        return ["ReadOnlySharedPodLifecycleEvent|1 phase #0", ReadOnlySharedPodLifecycleEvent_Phase];
      }
    };
    ReadOnlySharedPodLifecycleEvent_Phase = enumType2(proto3, __protoPackage155, "ReadOnlySharedPodLifecycleEvent.Phase", [[0, "UNSPECIFIED"], [2, "AWAITING_FULL_POD"], [3, "INACTIVE"]], 1);
    WorkerLifecycleEvent = class _WorkerLifecycleEvent extends __protoMessage3146 {
      constructor(data) {
        super();
        this.workerIndex = 0;
        this.event = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WorkerLifecycleEvent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WorkerLifecycleEvent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WorkerLifecycleEvent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WorkerLifecycleEvent, a, b2);
      }
      static $() {
        return ["WorkerLifecycleEvent|1 worker_index 13|2 creating #0 event|3 pinned_worker_offline #0 event|4 pinned_worker_reconnected #0 event", Empty];
      }
    };
    PreFetchedBlob2 = class _PreFetchedBlob extends __protoMessage3146 {
      constructor(data) {
        super();
        this.id = new Uint8Array(0);
        this.value = new Uint8Array(0);
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PreFetchedBlob().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PreFetchedBlob().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PreFetchedBlob().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PreFetchedBlob, a, b2);
      }
      static $() {
        return ["PreFetchedBlob|1 id 12|2 value 12"];
      }
    };