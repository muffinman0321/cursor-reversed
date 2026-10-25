CloudAgentState = class _CloudAgentState extends __protoMessage3146 {
      constructor(data) {
        super();
        this.numPriorInteractionUpdates = 0;
        this.prBody = new Uint8Array(0);
        this.summary = new Uint8Array(0);
        this.branchName = new Uint8Array(0);
        this.prUrl = new Uint8Array(0);
        this.agentName = new Uint8Array(0);
        this.lastInteractionUpdateOffsetKey = "";
        this.config = new Uint8Array(0);
        this.originalPromptBlobId = new Uint8Array(0);
        this.repositoryInfoBlobId = new Uint8Array(0);
        this.originalConversationActionBlobId = new Uint8Array(0);
        this.videoAnnotationsBlobId = new Uint8Array(0);
        this.turnStartTodoIds = [];
        this.commits = [];
        this.numCompletedTurns = 0;
        this.startRequestBlobId = new Uint8Array(0);
        this.commitReminderStateBlobId = new Uint8Array(0);
        this.grindModeTrackingStateBlobId = new Uint8Array(0);
        this.workflowControlStateBlobId = new Uint8Array(0);
        this.workerCreations = [];
        this.resolvedEgressPolicyBlobId = new Uint8Array(0);
        this.pendingPrBlobId = new Uint8Array(0);
        this.nextTurnSystemRemindersBlobId = new Uint8Array(0);
        this.cloudPluginManifestBlobId = new Uint8Array(0);
        this.perBranchOptimizedDiffs = {};
        this.startupWarnings = [];
        this.pendingSummarizationStateBlobId = new Uint8Array(0);
        this.pendingSummarizationSnapshotBlobId = new Uint8Array(0);
        this.admittedCustomModeStateBlobId = new Uint8Array(0);
        this.suggestedRepoNames = [];
        this.voiceCallsBlobId = new Uint8Array(0);
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CloudAgentState().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CloudAgentState().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CloudAgentState().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CloudAgentState, a, b2);
      }
      static $() {
        return ["CloudAgentState|1 conversation_state #0|2 num_prior_interaction_updates 13|3 pr_body 12|4 summary 12|5 branch_name 12|6 pr_url 12|8 agent_name 12|7 last_interaction_update_offset_key 9|9 starting_commit 9?|10 base_branch 9?|11 config 12|12 local_state_branch 9?|13 original_prompt_blob_id 12|14 repository_info_blob_id 12|15 original_conversation_action_blob_id 12|16 video_annotations_blob_id 12|17 last_user_turn_commit 9?|18 last_followup_source #1?|19 continue_rebase 8?|20 turn_start_todo_ids 9*|21 original_request_start_unix_ms 3?|22 initial_turn_latency_reported 8?|23 agent_session_id 9?|24 kickoff_message_id 9?|25 grind_mode_config #2?|26 commits #3*|27 commit_count 5?|28 user_facing_error_details #4?|29 initial_source #1?|30 num_completed_turns 13|31 synthesis_subagent_config #5?|32 start_request_blob_id 12|33 commit_reminder_state_blob_id 12|34 grind_mode_tracking_state_blob_id 12|35 workflow_control_state_blob_id 12|36 worker_creations #6*|37 is_time_limit_expired 8?|38 resolved_egress_policy_blob_id 12|39 optimized_diff #7?|40 pending_pr_blob_id 12|41 is_pod_finalized 8?|42 next_turn_system_reminders_blob_id 12|43 cloud_plugin_manifest_blob_id 12|44 per_branch_optimized_diffs 9,#7|45 startup_warnings #8*|46 private_workspace_identifier #9?|49 conversation_rewind_epoch 13?|50 pending_summarization_state_blob_id 12|51 pending_summarization_snapshot_blob_id 12|52 admitted_custom_mode_state_blob_id 12|53 agent_store_artifacts_symlink_enabled 8?|54 project_details #10?|55 uses_coordinator_membership 8?|56 suggested_repo_names 9*|57 resolved_environment_mcp_server_allowlist #11?|58 new_project_seeded_empty_root 8?|59 manager_spawn_kind #12?|60 carried_request_context #13?|61 voice_calls_blob_id 12", ConversationStateStructure, BackgroundComposerSource, GrindModeConfig, BackgroundComposerCommit, CloudAgentErrorDetails, SynthesisSubagentConfig, WorkerCreation, OptimizedDiffState, CloudAgentStartupWarning, PrivateWorkspaceIdentifier, ProjectDetails, EnvironmentMcpServerAllowlist, ManagerSpawnKind, CarriedRequestContext];
      }
    };
    CarriedRequestContext = class _CarriedRequestContext extends __protoMessage3146 {
      constructor(data) {
        super();
        this.blobId = new Uint8Array(0);
        this.teamOwnedHookSteps = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CarriedRequestContext().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CarriedRequestContext().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CarriedRequestContext().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CarriedRequestContext, a, b2);
      }
      static $() {
        return ["CarriedRequestContext|1 blob_id 12|2 pod_id 9?|4 captured_at_unix_ms 3?|5 source #0?|6 was_complete 8?|7 conversation_rewind_epoch 13?|8 team_owned_hook_steps 9*|9 mcp_correction_streak 13?", CarriedRequestContextSource];
      }
    };
    EnvironmentMcpServerAllowlist = class _EnvironmentMcpServerAllowlist extends __protoMessage3146 {
      constructor(data) {
        super();
        this.entries = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EnvironmentMcpServerAllowlist().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EnvironmentMcpServerAllowlist().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EnvironmentMcpServerAllowlist().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EnvironmentMcpServerAllowlist, a, b2);
      }
      static $() {
        return ["EnvironmentMcpServerAllowlist|1 entries #0*|2 disable_all_mcp_servers 8?", EnvironmentMcpServerAllowlist_Entry];
      }
    };
    EnvironmentMcpServerAllowlist_Entry = class _EnvironmentMcpServerAllowlist_Entry extends __protoMessage3146 {
      constructor(data) {
        super();
        this.toolAllowlist = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EnvironmentMcpServerAllowlist_Entry().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EnvironmentMcpServerAllowlist_Entry().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EnvironmentMcpServerAllowlist_Entry().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EnvironmentMcpServerAllowlist_Entry, a, b2);
      }
      static $() {
        return ["EnvironmentMcpServerAllowlist.Entry|1 server_url 9?|2 command 9?|3 tool_allowlist 9*"];
      }
    };
    OptimizedDiffState = class _OptimizedDiffState extends __protoMessage3146 {
      constructor(data) {
        super();
        this.state = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _OptimizedDiffState().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _OptimizedDiffState().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _OptimizedDiffState().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_OptimizedDiffState, a, b2);
      }
      static $() {
        return ["OptimizedDiffState|1 pending #0 state|2 diff_blob_id 12 state|3 branch_name 9?|4 base_branch 9?|5 repo_url 9?", Empty];
      }
    };
    WorkerCreation = class _WorkerCreation extends __protoMessage3146 {
      constructor(data) {
        super();
        this.workerIndex = 0;
        this.createdAtUnixMs = protoInt64.zero;
        this.numCompletedTurns = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WorkerCreation().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WorkerCreation().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WorkerCreation().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WorkerCreation, a, b2);
      }
      static $() {
        return ["WorkerCreation|1 worker_index 13|2 created_at_unix_ms 3|3 num_completed_turns 13"];
      }
    };
    SynthesisSubagentConfig = class _SynthesisSubagentConfig extends __protoMessage3146 {
      constructor(data) {
        super();
        this.additionalModelNames = [];
        this.originalUserPromptBlobId = new Uint8Array(0);
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SynthesisSubagentConfig().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SynthesisSubagentConfig().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SynthesisSubagentConfig().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SynthesisSubagentConfig, a, b2);
      }
      static $() {
        return ["SynthesisSubagentConfig|1 additional_model_names 9*|2 original_user_prompt_blob_id 12"];
      }
    };
    TransientError = class _TransientError extends __protoMessage3146 {
      constructor(data) {
        super();
        this.errorMessage = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TransientError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TransientError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TransientError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TransientError, a, b2);
      }
      static $() {
        return ["TransientError|1 error_message 9"];
      }
    };
    OpenInteractionSettlement = class _OpenInteractionSettlement extends __protoMessage3146 {
      constructor(data) {
        super();
        this.interactionId = "";
        this.skippedQuestionIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _OpenInteractionSettlement().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _OpenInteractionSettlement().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _OpenInteractionSettlement().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_OpenInteractionSettlement, a, b2);
      }
      static $() {
        return ["OpenInteractionSettlement|1 interaction_id 9|2 answered #0?|3 skipped_question_ids 9*", AskQuestionResult];
      }
    };
    CloudAgentErrorDetails = class _CloudAgentErrorDetails extends __protoMessage3146 {
      constructor(data) {
        super();
        this.errorMessage = "";
        this.errorCode = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CloudAgentErrorDetails().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CloudAgentErrorDetails().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CloudAgentErrorDetails().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CloudAgentErrorDetails, a, b2);
      }
      static $() {
        return ["CloudAgentErrorDetails|1 error_message 9|2 error_code 9|3 dev_only_message 9?|4 error_details #0?", ErrorDetails];
      }
    };
    CloudAgentStartupWarning = class _CloudAgentStartupWarning extends __protoMessage3146 {
      constructor(data) {
        super();
        this.warningType = CloudAgentStartupWarningType.UNSPECIFIED;
        this.userFacingMessage = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CloudAgentStartupWarning().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CloudAgentStartupWarning().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CloudAgentStartupWarning().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CloudAgentStartupWarning, a, b2);
      }
      static $() {
        return ["CloudAgentStartupWarning|1 warning_type #0|2 user_facing_message 9", CloudAgentStartupWarningType];
      }
    };
    GetBackgroundComposerVmUsageRequest = class _GetBackgroundComposerVmUsageRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetBackgroundComposerVmUsageRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetBackgroundComposerVmUsageRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetBackgroundComposerVmUsageRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBackgroundComposerVmUsageRequest, a, b2);
      }
      static $() {
        return ["GetBackgroundComposerVmUsageRequest|1 bc_id 9"];
      }
    };
    GetBackgroundComposerVmUsageResponse = class _GetBackgroundComposerVmUsageResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.totalDurationMs = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetBackgroundComposerVmUsageResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetBackgroundComposerVmUsageResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetBackgroundComposerVmUsageResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBackgroundComposerVmUsageResponse, a, b2);
      }
      static $() {
        return ["GetBackgroundComposerVmUsageResponse|1 total_duration_ms 3"];
      }
    };
    BackgroundComposerCommit = class _BackgroundComposerCommit extends __protoMessage3146 {
      constructor(data) {
        super();
        this.sha = "";
        this.message = "";
        this.authorName = "";
        this.authorEmail = "";
        this.timestamp = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BackgroundComposerCommit().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BackgroundComposerCommit().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BackgroundComposerCommit().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundComposerCommit, a, b2);
      }
      static $() {
        return ["BackgroundComposerCommit|1 sha 9|2 message 9|3 author_name 9|4 author_email 9|5 timestamp 9"];
      }
    };
    GetCloudAgentDebugDetailsRequest = class _GetCloudAgentDebugDetailsRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetCloudAgentDebugDetailsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetCloudAgentDebugDetailsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetCloudAgentDebugDetailsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetCloudAgentDebugDetailsRequest, a, b2);
      }
      static $() {
        return ["GetCloudAgentDebugDetailsRequest|1 bc_id 9|2 agent_blob_id 12?|3 blob_id 12?"];
      }
    };
    CloudAgentVmHistory = class _CloudAgentVmHistory extends __protoMessage3146 {
      constructor(data) {
        super();
        this.entries = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CloudAgentVmHistory().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CloudAgentVmHistory().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CloudAgentVmHistory().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CloudAgentVmHistory, a, b2);
      }
      static $() {
        return ["CloudAgentVmHistory|1 entries #0*", CloudAgentVmHistoryEntry];
      }
    };
    CloudAgentVmHistoryEntry = class _CloudAgentVmHistoryEntry extends __protoMessage3146 {
      constructor(data) {
        super();
        this.workerIndex = 0;
        this.isCurrentWorker = false;
        this.info = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CloudAgentVmHistoryEntry().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CloudAgentVmHistoryEntry().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CloudAgentVmHistoryEntry().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CloudAgentVmHistoryEntry, a, b2);
      }
      static $() {
        return ["CloudAgentVmHistoryEntry|1 worker_index 5|2 is_current_worker 8|3 environment_version_id 3?|4 replaced_at_unix_ms 3?|5 anyrun #0 info|6 anyrun_pending_docker_build #1 info", CloudAgentAnyrunVmInfo, CloudAgentAnyrunPendingDockerBuildVmInfo];
      }
    };
    CloudAgentAnyrunVmInfo = class _CloudAgentAnyrunVmInfo extends __protoMessage3146 {
      constructor(data) {
        super();
        this.tenantId = "";
        this.podId = "";
        this.anyrunCluster = "";
        this.workspaceRootPath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CloudAgentAnyrunVmInfo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CloudAgentAnyrunVmInfo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CloudAgentAnyrunVmInfo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CloudAgentAnyrunVmInfo, a, b2);
      }
      static $() {
        return ["CloudAgentAnyrunVmInfo|1 tenant_id 9|2 pod_id 9|3 anyrun_cluster 9|4 workspace_root_path 9|5 docker_build_events_redis_stream_key 9?|6 setup_events_redis_stream_key 9?|7 prewarm_workflow_id 9?|8 environment_build_boot_info #0?", EnvironmentBuildBootInfo];
      }
    };
    CloudAgentAnyrunPendingDockerBuildVmInfo = class _CloudAgentAnyrunPendingDockerBuildVmInfo extends __protoMessage3146 {
      constructor(data) {
        super();
        this.anyrunCluster = "";
        this.dockerBuildEventsRedisStreamKey = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CloudAgentAnyrunPendingDockerBuildVmInfo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CloudAgentAnyrunPendingDockerBuildVmInfo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CloudAgentAnyrunPendingDockerBuildVmInfo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CloudAgentAnyrunPendingDockerBuildVmInfo, a, b2);
      }
      static $() {
        return ["CloudAgentAnyrunPendingDockerBuildVmInfo|1 anyrun_cluster 9|2 docker_build_events_redis_stream_key 9"];
      }
    };
    GetCloudAgentDebugDetailsResponse = class _GetCloudAgentDebugDetailsResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.cloudAgentStateBlobId = new Uint8Array(0);
        this.streamMessages = [];
        this.preFetchedBlobs = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetCloudAgentDebugDetailsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetCloudAgentDebugDetailsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetCloudAgentDebugDetailsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetCloudAgentDebugDetailsResponse, a, b2);
      }
      static $() {
        return ["GetCloudAgentDebugDetailsResponse|1 cloud_agent_state_blob_id 12|2 cloud_agent_state #0|3 stream_messages #1*|4 pre_fetched_blobs #2*|5 vm_history #3", CloudAgentState, StreamConversationResponse, PreFetchedBlob2, CloudAgentVmHistory];
      }
    };
    ProvisionSyntheticsServiceAccountsRequest = class _ProvisionSyntheticsServiceAccountsRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.count = 0;
        this.namePrefix = "";
        this.poolName = "";
        this.createdBy = "";
        this.provisionOriginRepos = false;
        this.originNamespace = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ProvisionSyntheticsServiceAccountsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ProvisionSyntheticsServiceAccountsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ProvisionSyntheticsServiceAccountsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ProvisionSyntheticsServiceAccountsRequest, a, b2);
      }
      static $() {
        return ["ProvisionSyntheticsServiceAccountsRequest|1 team_id 5|2 count 5|3 name_prefix 9|4 pool_name 9|5 created_by 9|6 provision_origin_repos 8|7 origin_namespace 9"];
      }
    };
    ProvisionedSyntheticsIdentity = class _ProvisionedSyntheticsIdentity extends __protoMessage3146 {
      constructor(data) {
        super();
        this.identityId = "";
        this.serviceAccountId = "";
        this.serviceAccountName = "";
        this.maskedApiKey = "";
        this.repoUrl = "";
        this.repoRef = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ProvisionedSyntheticsIdentity().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ProvisionedSyntheticsIdentity().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ProvisionedSyntheticsIdentity().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ProvisionedSyntheticsIdentity, a, b2);
      }
      static $() {
        return ["ProvisionedSyntheticsIdentity|1 identity_id 9|2 service_account_id 9|3 service_account_name 9|4 masked_api_key 9|5 repo_url 9|6 repo_ref 9"];
      }
    };
    ProvisionSyntheticsServiceAccountsResponse = class _ProvisionSyntheticsServiceAccountsResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.identities = [];
        this.poolId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ProvisionSyntheticsServiceAccountsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ProvisionSyntheticsServiceAccountsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ProvisionSyntheticsServiceAccountsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ProvisionSyntheticsServiceAccountsResponse, a, b2);
      }
      static $() {
        return ["ProvisionSyntheticsServiceAccountsResponse|1 identities #0*|2 pool_id 9", ProvisionedSyntheticsIdentity];
      }
    };
    CloudAgentSyntheticsScenarioInput = class _CloudAgentSyntheticsScenarioInput extends __protoMessage3146 {
      constructor(data) {
        super();
        this.name = "";
        this.prompt = "";
        this.model = "";
        this.repoUrl = "";
        this.repoRef = "";
        this.canary = false;
        this.maxDurationSec = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CloudAgentSyntheticsScenarioInput().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CloudAgentSyntheticsScenarioInput().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CloudAgentSyntheticsScenarioInput().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CloudAgentSyntheticsScenarioInput, a, b2);
      }
      static $() {
        return ["CloudAgentSyntheticsScenarioInput|1 name 9|2 prompt 9|3 model 9|4 repo_url 9|5 repo_ref 9|6 canary 8|7 max_duration_sec 13"];
      }
    };
    StartCloudAgentLoadTestRequest = class _StartCloudAgentLoadTestRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.scenarioName = "";
        this.poolId = "";
        this.count = 0;
        this.perIdentityCreatePerMin = 0;
        this.rampUpSec = 0;
        this.createdBy = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StartCloudAgentLoadTestRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StartCloudAgentLoadTestRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StartCloudAgentLoadTestRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartCloudAgentLoadTestRequest, a, b2);
      }
      static $() {
        return ["StartCloudAgentLoadTestRequest|1 scenario_name 9|2 custom_scenario #0|3 pool_id 9|4 count 13|5 per_identity_create_per_min 13|6 ramp_up_sec 13|7 created_by 9", CloudAgentSyntheticsScenarioInput];
      }
    };
    StartCloudAgentLoadTestResponse = class _StartCloudAgentLoadTestResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.temporalWorkflowId = "";
        this.temporalRunId = "";
        this.loadTestRunId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StartCloudAgentLoadTestResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StartCloudAgentLoadTestResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StartCloudAgentLoadTestResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartCloudAgentLoadTestResponse, a, b2);
      }
      static $() {
        return ["StartCloudAgentLoadTestResponse|1 temporal_workflow_id 9|2 temporal_run_id 9|3 load_test_run_id 9"];
      }
    };
    EnsureModelRoutingLoadTestStartedRequest = class _EnsureModelRoutingLoadTestStartedRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.runId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EnsureModelRoutingLoadTestStartedRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EnsureModelRoutingLoadTestStartedRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EnsureModelRoutingLoadTestStartedRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EnsureModelRoutingLoadTestStartedRequest, a, b2);
      }
      static $() {
        return ["EnsureModelRoutingLoadTestStartedRequest|1 run_id 9"];
      }
    };
    EnsureModelRoutingLoadTestStartedResponse = class _EnsureModelRoutingLoadTestStartedResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.temporalRunId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EnsureModelRoutingLoadTestStartedResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EnsureModelRoutingLoadTestStartedResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EnsureModelRoutingLoadTestStartedResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EnsureModelRoutingLoadTestStartedResponse, a, b2);
      }
      static $() {
        return ["EnsureModelRoutingLoadTestStartedResponse|1 temporal_run_id 9"];
      }
    };
    CancelModelRoutingLoadTestRequest = class _CancelModelRoutingLoadTestRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.runId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CancelModelRoutingLoadTestRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CancelModelRoutingLoadTestRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CancelModelRoutingLoadTestRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CancelModelRoutingLoadTestRequest, a, b2);
      }
      static $() {
        return ["CancelModelRoutingLoadTestRequest|1 run_id 9"];
      }
    };
    CancelModelRoutingLoadTestResponse = class _CancelModelRoutingLoadTestResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.outcome = ModelRoutingLoadTestCancelOutcome.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CancelModelRoutingLoadTestResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CancelModelRoutingLoadTestResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CancelModelRoutingLoadTestResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CancelModelRoutingLoadTestResponse, a, b2);
      }
      static $() {
        return ["CancelModelRoutingLoadTestResponse|1 outcome #0", ModelRoutingLoadTestCancelOutcome];
      }
    };
    MintCustomerPrivatelinkProxyTokenRequest = class _MintCustomerPrivatelinkProxyTokenRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.allowedHosts = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _MintCustomerPrivatelinkProxyTokenRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _MintCustomerPrivatelinkProxyTokenRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _MintCustomerPrivatelinkProxyTokenRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MintCustomerPrivatelinkProxyTokenRequest, a, b2);
      }
      static $() {
        return ["MintCustomerPrivatelinkProxyTokenRequest|1 team_id 5|2 allowed_hosts 9*"];
      }
    };
    MintCustomerPrivatelinkProxyTokenResponse = class _MintCustomerPrivatelinkProxyTokenResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.proxyUsername = "";
        this.token = "";
        this.allowedHosts = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _MintCustomerPrivatelinkProxyTokenResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _MintCustomerPrivatelinkProxyTokenResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _MintCustomerPrivatelinkProxyTokenResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MintCustomerPrivatelinkProxyTokenResponse, a, b2);
      }
      static $() {
        return ["MintCustomerPrivatelinkProxyTokenResponse|1 proxy_username 9|2 token 9|3 allowed_hosts 9*"];
      }
    };
    ListCustomerPrivatelinkAllowedHostsRequest = class _ListCustomerPrivatelinkAllowedHostsRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListCustomerPrivatelinkAllowedHostsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListCustomerPrivatelinkAllowedHostsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListCustomerPrivatelinkAllowedHostsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListCustomerPrivatelinkAllowedHostsRequest, a, b2);
      }
      static $() {
        return ["ListCustomerPrivatelinkAllowedHostsRequest|1 team_id 5"];
      }
    };
    ListCustomerPrivatelinkAllowedHostsResponse = class _ListCustomerPrivatelinkAllowedHostsResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.destinations = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListCustomerPrivatelinkAllowedHostsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListCustomerPrivatelinkAllowedHostsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListCustomerPrivatelinkAllowedHostsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListCustomerPrivatelinkAllowedHostsResponse, a, b2);
      }
      static $() {
        return ["ListCustomerPrivatelinkAllowedHostsResponse|1 destinations 9*"];
      }
    };