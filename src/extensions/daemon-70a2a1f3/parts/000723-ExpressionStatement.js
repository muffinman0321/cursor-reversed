MakePRBackgroundComposerResponse = class _MakePRBackgroundComposerResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.prUrl = "";
        this.branchName = "";
        this.hasCommits = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _MakePRBackgroundComposerResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _MakePRBackgroundComposerResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _MakePRBackgroundComposerResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MakePRBackgroundComposerResponse, a, b2);
      }
      static $() {
        return ["MakePRBackgroundComposerResponse|1 pr_url 9|2 branch_name 9|3 has_commits 8|4 owner 9?|5 repo 9?"];
      }
    };
    OpenPRBackgroundComposerRequest = class _OpenPRBackgroundComposerRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        this.agentStateBlobId = new Uint8Array(0);
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _OpenPRBackgroundComposerRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _OpenPRBackgroundComposerRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _OpenPRBackgroundComposerRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_OpenPRBackgroundComposerRequest, a, b2);
      }
      static $() {
        return ["OpenPRBackgroundComposerRequest|1 bc_id 9|2 title 9?|3 body 9?|4 base_branch 9?|5 draft 8?|6 open_as_cursor_github_app 8?|7 skip_reviewer_request 8?|8 agent_state_blob_id 12|9 workflow_id 9?|10 branch_name 9?|11 repo_url 9?"];
      }
    };
    OpenPRBackgroundComposerResponse = class _OpenPRBackgroundComposerResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.prUrl = "";
        this.prNumber = 0;
        this.branchName = "";
        this.baseBranch = "";
        this.success = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _OpenPRBackgroundComposerResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _OpenPRBackgroundComposerResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _OpenPRBackgroundComposerResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_OpenPRBackgroundComposerResponse, a, b2);
      }
      static $() {
        return ["OpenPRBackgroundComposerResponse|1 pr_url 9|2 pr_number 5|3 branch_name 9|4 base_branch 9|5 success 8|6 error 9?"];
      }
    };
    ListBackgroundComposersRequest = class _ListBackgroundComposersRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.n = 0;
        this.includeTeamWide = false;
        this.additionalRepoUrls = [];
        this.includeStatus = false;
        this.includeSources = [];
        this.includeHiddenSources = [];
        this.includeBackgroundAgentAccessAggregate = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListBackgroundComposersRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListBackgroundComposersRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListBackgroundComposersRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListBackgroundComposersRequest, a, b2);
      }
      static $() {
        return ["ListBackgroundComposersRequest|1 n 5|2 include_team_wide 8|3 bc_id 9?|4 preferred_repo_url 9?|5 additional_repo_urls 9*|6 include_status 8|7 include_sources #0*|8 owner_filter #1?|9 last_message_activity_at_ms_offset 1?|10 include_archived 8?|11 should_include_collaborators 8?|12 team_id 5?|13 include_hidden_sources #0*|14 preferred_workspace_binding_id 9?|15 include_pinned_state 8?|16 include_workers 8?|17 include_subagents 8?|18 use_page_tokens 8?|19 page_token 9?|21 include_background_agent_access_aggregate 8|22 inbox_section_runs_only 8?|23 project_filter #2?|24 archived_filter #3?|25 include_stored_prs 8?", BackgroundComposerSource, OwnerFilter, ListBackgroundComposersRequest_ProjectFilter, ListBackgroundComposersRequest_ArchivedFilter];
      }
    };
    ListBackgroundComposersRequest_ProjectFilter = enumType2(proto3, __protoPackage155, "ListBackgroundComposersRequest.ProjectFilter", [[0, "UNSPECIFIED"], [1, "PROJECTS_ONLY"], [2, "EXCLUDE_PROJECTS"]], 1);
    ListBackgroundComposersRequest_ArchivedFilter = enumType2(proto3, __protoPackage155, "ListBackgroundComposersRequest.ArchivedFilter", [[0, "UNSPECIFIED"], [1, "EXCLUDE_ARCHIVED"], [2, "ARCHIVED_ONLY"]], 1);
    BackgroundComposer = class _BackgroundComposer extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        this.createdAtMs = 0;
        this.updatedAtMs = 0;
        this.workspaceRootPath = "";
        this.isOwnedByDifferentTeamMember = false;
        this.name = "";
        this.branchName = "";
        this.hasStartedVm = false;
        this.repoUrl = "";
        this.isArchived = false;
        this.nId = "";
        this.isKilled = false;
        this.status = BackgroundComposerStatus.UNSPECIFIED;
        this.workflowStatus = CloudAgentWorkflowStatus.UNSPECIFIED;
        this.isUnread = false;
        this.source = BackgroundComposerSource.UNSPECIFIED;
        this.githubIssueId = "";
        this.slackChannelId = "";
        this.slackMessageTimestamp = "";
        this.slackTeamId = "";
        this.linearIssueId = "";
        this.linearOrgId = "";
        this.promptGroupId = "";
        this.prUrl = "";
        this.isPrMerged = false;
        this.triggeredPrincipalType = "";
        this.triggeredPrincipalId = "";
        this.visibility = "";
        this.ensembleStatus = EnsembleStatus.UNSPECIFIED;
        this.participantUserIds = [];
        this.repoUrls = [];
        this.initiatedEnvSetup = false;
        this.startedAsNewProject = false;
        this.hasPendingInteraction = false;
        this.runsOnAnotherAgentsMachine = false;
        this.storedPrs = [];
        this.readOnlyForViewer = false;
        this.usesTrackedTasks = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BackgroundComposer().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BackgroundComposer().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BackgroundComposer().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundComposer, a, b2);
      }
      static $() {
        return ["BackgroundComposer|1 bc_id 9|2 created_at_ms 1|20 updated_at_ms 1|3 workspace_root_path 9|4 is_owned_by_different_team_member 8|5 name 9|6 branch_name 9|7 has_started_vm 8|8 repo_url 9|9 is_archived 8|10 n_id 9|11 is_killed 8|12 status #0|77 workflow_status #1|13 is_unread 8|14 source #2|24 github_issue_id 9|15 slack_channel_id 9|16 slack_message_timestamp 9|17 slack_team_id 9|18 linear_issue_id 9|19 linear_org_id 9|21 prompt_group_id 9|22 pr_url 9|23 is_pr_merged 8|25 lines_added 5?|26 lines_removed 5?|27 files_changed 5?|28 model_details #3?|29 triggered_principal_type 9|30 triggered_principal_id 9|31 visibility 9|32 ensemble_status #4|33 workflow_id 9?|34 agent_session_id 9?|35 kickoff_message_id 9?|36 grind_phase 9?|37 commit_count 5?|38 latest_commit_sha 9?|39 latest_commit_message 9?|40 last_message_activity_at_ms 1?|41 owning_service_account 9?|42 owning_service_account_name 9?|43 pr_status #5?|57 external_source_metadata #6?|58 worker_id 9?|59 requested_model #7?|60 use_private_worker 8?|45 participant_user_ids 5*|61 cloud_subagent_parent #8?|62 repo_urls 9*|63 environment_name 9?|64 private_workspace_identifier #9?|65 private_worker_display_name 9?|66 workspace_binding #10?|67 use_experimental_model_opt_out 8?|68 side_chat_info #11?|69 manager_agent_id 9?|70 initiated_env_setup 8|71 started_as_new_project 8|72 project_metadata #12?|73 environment_public_id 9?|74 publish_button_hidden 8?|75 publish_button_reconnect 8?|76 has_pending_interaction 8|78 last_read_at_ms 3?|79 runs_on_another_agents_machine 8|80 stored_prs #13*|81 shared_project_root_bc_id 9?|82 read_only_for_viewer 8|83 uses_tracked_tasks 8", BackgroundComposerStatus, CloudAgentWorkflowStatus, BackgroundComposerSource, ModelDetails, EnsembleStatus, PRStatus, ExternalSourceMetadata, RequestedModel, CloudSubagentParentReference, PrivateWorkspaceIdentifier, AgentWorkspaceBinding, SideChatInfo, ProjectMetadata, BackgroundComposerPr];
      }
    };
    BackgroundComposerParticipant = class _BackgroundComposerParticipant extends __protoMessage3146 {
      constructor(data) {
        super();
        this.userId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BackgroundComposerParticipant().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BackgroundComposerParticipant().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BackgroundComposerParticipant().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundComposerParticipant, a, b2);
      }
      static $() {
        return ["BackgroundComposerParticipant|1 user_id 5|2 display_name 9?|3 email 9?|4 profile_picture_url 9?"];
      }
    };
    NamedAgentProfile = class _NamedAgentProfile extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _NamedAgentProfile().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _NamedAgentProfile().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _NamedAgentProfile().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_NamedAgentProfile, a, b2);
      }
      static $() {
        return ["NamedAgentProfile|1 profile_picture_url 9?"];
      }
    };
    NamedAgentSession = class _NamedAgentSession extends __protoMessage3146 {
      constructor(data) {
        super();
        this.namedAgentId = "";
        this.bcId = "";
        this.sessionKey = "";
        this.sessionKind = "";
        this.createdAtMs = 0;
        this.updatedAtMs = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _NamedAgentSession().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _NamedAgentSession().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _NamedAgentSession().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_NamedAgentSession, a, b2);
      }
      static $() {
        return ["NamedAgentSession|1 named_agent_id 9|2 bc_id 9|3 session_key 9|4 session_kind 9|10 created_at_ms 1|11 updated_at_ms 1|12 last_awakened_at_ms 1?|13 slack_channel_id 9?|14 slack_channel_name 9?|15 slack_permalink 9?"];
      }
    };
    NamedAgent = class _NamedAgent extends __protoMessage3146 {
      constructor(data) {
        super();
        this.namedAgentId = "";
        this.homeBcId = "";
        this.name = "";
        this.createdAtMs = 0;
        this.updatedAtMs = 0;
        this.pinned = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _NamedAgent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _NamedAgent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _NamedAgent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_NamedAgent, a, b2);
      }
      static $() {
        return ["NamedAgent|1 named_agent_id 9|2 home_bc_id 9|3 name 9|4 creator #0?|5 created_at_ms 1|6 updated_at_ms 1|7 pinned 8|8 profile #1?", BackgroundComposerParticipant, NamedAgentProfile];
      }
    };
    ListNamedAgentsRequest = class _ListNamedAgentsRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListNamedAgentsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListNamedAgentsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListNamedAgentsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListNamedAgentsRequest, a, b2);
      }
      static $() {
        return ["ListNamedAgentsRequest"];
      }
    };
    ListNamedAgentsResponse = class _ListNamedAgentsResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.agents = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListNamedAgentsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListNamedAgentsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListNamedAgentsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListNamedAgentsResponse, a, b2);
      }
      static $() {
        return ["ListNamedAgentsResponse|1 agents #0*", NamedAgent];
      }
    };
    ListNamedAgentSessionsRequest = class _ListNamedAgentSessionsRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.namedAgentId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListNamedAgentSessionsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListNamedAgentSessionsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListNamedAgentSessionsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListNamedAgentSessionsRequest, a, b2);
      }
      static $() {
        return ["ListNamedAgentSessionsRequest|1 named_agent_id 9|2 page_size 5?|3 page_token 9?"];
      }
    };
    ListNamedAgentSessionsResponse = class _ListNamedAgentSessionsResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.sessions = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListNamedAgentSessionsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListNamedAgentSessionsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListNamedAgentSessionsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListNamedAgentSessionsResponse, a, b2);
      }
      static $() {
        return ["ListNamedAgentSessionsResponse|1 sessions #0*|2 next_page_token 9?", NamedAgentSession];
      }
    };
    EventSubscription = class _EventSubscription extends __protoMessage3146 {
      constructor(data) {
        super();
        this.subscriptionId = "";
        this.subscriptionType = "";
        this.subscriptionArgsJson = "";
        this.openTimeMs = 0;
        this.expiresAtMs = 0;
        this.deliveryCount = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EventSubscription().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EventSubscription().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EventSubscription().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EventSubscription, a, b2);
      }
      static $() {
        return ["EventSubscription|1 subscription_id 9|2 subscription_type 9|3 subscription_args_json 9|4 subscription_metadata_json 9?|10 open_time_ms 1|11 expires_at_ms 1|12 last_delivered_at_ms 1?|13 delivery_count 5"];
      }
    };
    ListEventSubscriptionsRequest = class _ListEventSubscriptionsRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.namedAgentId = "";
        this.bcId = "";
        this.conversationId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListEventSubscriptionsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListEventSubscriptionsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListEventSubscriptionsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListEventSubscriptionsRequest, a, b2);
      }
      static $() {
        return ["ListEventSubscriptionsRequest|1 named_agent_id 9|2 bc_id 9|3 conversation_id 9"];
      }
    };
    ListEventSubscriptionsResponse = class _ListEventSubscriptionsResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.subscriptions = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListEventSubscriptionsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListEventSubscriptionsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListEventSubscriptionsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListEventSubscriptionsResponse, a, b2);
      }
      static $() {
        return ["ListEventSubscriptionsResponse|1 subscriptions #0*", EventSubscription];
      }
    };
    CloseEventSubscriptionRequest = class _CloseEventSubscriptionRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.namedAgentId = "";
        this.subscriptionId = "";
        this.bcId = "";
        this.conversationId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CloseEventSubscriptionRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CloseEventSubscriptionRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CloseEventSubscriptionRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CloseEventSubscriptionRequest, a, b2);
      }
      static $() {
        return ["CloseEventSubscriptionRequest|1 named_agent_id 9|2 subscription_id 9|3 bc_id 9|4 conversation_id 9"];
      }
    };
    CloseEventSubscriptionResponse = class _CloseEventSubscriptionResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.closed = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CloseEventSubscriptionResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CloseEventSubscriptionResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CloseEventSubscriptionResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CloseEventSubscriptionResponse, a, b2);
      }
      static $() {
        return ["CloseEventSubscriptionResponse|1 closed 8"];
      }
    };
    ExternalSourceMetadata = class _ExternalSourceMetadata extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ExternalSourceMetadata().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ExternalSourceMetadata().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ExternalSourceMetadata().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ExternalSourceMetadata, a, b2);
      }
      static $() {
        return ["ExternalSourceMetadata|1 slack #0?|2 linear #1?|3 github #2?|4 gitlab #3?", SlackSourceMetadata, LinearSourceMetadata, GithubSourceMetadata, GitlabSourceMetadata];
      }
    };
    PrivateWorkspaceIdentifier = class _PrivateWorkspaceIdentifier extends __protoMessage3146 {
      constructor(data) {
        super();
        this.id = "";
        this.uri = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PrivateWorkspaceIdentifier().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PrivateWorkspaceIdentifier().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PrivateWorkspaceIdentifier().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PrivateWorkspaceIdentifier, a, b2);
      }
      static $() {
        return ["PrivateWorkspaceIdentifier|1 id 9|2 uri 9"];
      }
    };
    AgentWorkspaceBinding = class _AgentWorkspaceBinding extends __protoMessage3146 {
      constructor(data) {
        super();
        this.id = "";
        this.displayName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentWorkspaceBinding().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentWorkspaceBinding().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentWorkspaceBinding().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentWorkspaceBinding, a, b2);
      }
      static $() {
        return ["AgentWorkspaceBinding|1 id 9|2 display_name 9|3 private_workspace_identifier #0?", PrivateWorkspaceIdentifier];
      }
    };
    CloudSubagentTaskLineage = class _CloudSubagentTaskLineage extends __protoMessage3146 {
      constructor(data) {
        super();
        this.parentToolCallId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CloudSubagentTaskLineage().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CloudSubagentTaskLineage().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CloudSubagentTaskLineage().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CloudSubagentTaskLineage, a, b2);
      }
      static $() {
        return ["CloudSubagentTaskLineage|1 parent_tool_call_id 9"];
      }
    };
    CloudSubagentSubscriptionResourceLineage = class _CloudSubagentSubscriptionResourceLineage extends __protoMessage3146 {
      constructor(data) {
        super();
        this.routeId = "";
        this.routeKind = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CloudSubagentSubscriptionResourceLineage().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CloudSubagentSubscriptionResourceLineage().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CloudSubagentSubscriptionResourceLineage().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CloudSubagentSubscriptionResourceLineage, a, b2);
      }
      static $() {
        return ["CloudSubagentSubscriptionResourceLineage|1 route_id 9|2 route_kind 9"];
      }
    };
    CloudSubagentParentReference = class _CloudSubagentParentReference extends __protoMessage3146 {
      constructor(data) {
        super();
        this.parentAgentId = "";
        this.parentToolCallId = "";
        this.parentAgentType = CloudSubagentParentAgentType.UNSPECIFIED;
        this.lineage = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CloudSubagentParentReference().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CloudSubagentParentReference().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CloudSubagentParentReference().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CloudSubagentParentReference, a, b2);
      }
      static $() {
        return ["CloudSubagentParentReference|1 parent_agent_id 9|2 parent_tool_call_id 9|3 parent_agent_type #0|5 subagent_type_name 9?|6 parent_spawn_kind #1?|7 parent_spawn_id 9?|8 task #2 lineage|9 subscription_resource #3 lineage", CloudSubagentParentAgentType, CloudSubagentParentSpawnKind, CloudSubagentTaskLineage, CloudSubagentSubscriptionResourceLineage];
      }
    };
    SlackSourceMetadata = class _SlackSourceMetadata extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SlackSourceMetadata().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SlackSourceMetadata().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SlackSourceMetadata().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SlackSourceMetadata, a, b2);
      }
      static $() {
        return ["SlackSourceMetadata|1 channel_id 9?|2 channel_name 9?|3 team_id 9?|4 message_timestamp 9?|5 message_permalink 9?"];
      }
    };
    LinearSourceMetadata = class _LinearSourceMetadata extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _LinearSourceMetadata().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _LinearSourceMetadata().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _LinearSourceMetadata().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LinearSourceMetadata, a, b2);
      }
      static $() {
        return ["LinearSourceMetadata|1 issue_id 9?|2 org_id 9?|3 issue_identifier 9?|4 issue_title 9?"];
      }
    };
    GithubSourceMetadata = class _GithubSourceMetadata extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GithubSourceMetadata().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GithubSourceMetadata().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GithubSourceMetadata().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GithubSourceMetadata, a, b2);
      }
      static $() {
        return ["GithubSourceMetadata|1 issue_id 9?|2 pr_number 5?|3 pr_title 9?|4 issue_title 9?|5 issue_url 9?"];
      }
    };
    GitlabSourceMetadata = class _GitlabSourceMetadata extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GitlabSourceMetadata().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GitlabSourceMetadata().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GitlabSourceMetadata().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GitlabSourceMetadata, a, b2);
      }
      static $() {
        return ["GitlabSourceMetadata|1 mr_iid 5?|2 mr_title 9?|3 mr_web_url 9?"];
      }
    };
    PinBackgroundComposersRequest = class _PinBackgroundComposersRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PinBackgroundComposersRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PinBackgroundComposersRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PinBackgroundComposersRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PinBackgroundComposersRequest, a, b2);
      }
      static $() {
        return ["PinBackgroundComposersRequest|1 bc_ids 9*"];
      }
    };
    PinBackgroundComposersResponse = class _PinBackgroundComposersResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PinBackgroundComposersResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PinBackgroundComposersResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PinBackgroundComposersResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PinBackgroundComposersResponse, a, b2);
      }
      static $() {
        return ["PinBackgroundComposersResponse"];
      }
    };
    UnpinBackgroundComposersRequest = class _UnpinBackgroundComposersRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UnpinBackgroundComposersRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UnpinBackgroundComposersRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UnpinBackgroundComposersRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UnpinBackgroundComposersRequest, a, b2);
      }
      static $() {
        return ["UnpinBackgroundComposersRequest|1 bc_ids 9*"];
      }
    };
    UnpinBackgroundComposersResponse = class _UnpinBackgroundComposersResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UnpinBackgroundComposersResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UnpinBackgroundComposersResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UnpinBackgroundComposersResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UnpinBackgroundComposersResponse, a, b2);
      }
      static $() {
        return ["UnpinBackgroundComposersResponse"];
      }
    };
    ListBackgroundComposersResponse = class _ListBackgroundComposersResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.composers = [];
        this.didLoadStatus = false;
        this.hasMore = false;
        this.participants = [];
        this.pinnedBcIds = [];
        this.didLoadPinnedState = false;
        this.canUseBackgroundAgents = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListBackgroundComposersResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListBackgroundComposersResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListBackgroundComposersResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListBackgroundComposersResponse, a, b2);
      }
      static $() {
        return ["ListBackgroundComposersResponse|1 composers #0*|2 did_load_status 8|3 has_more 8|4 next_page_offset 1?|5 participants #1*|6 pinned_bc_ids 9*|7 did_load_pinned_state 8|8 next_page_token 9?|10 can_use_background_agents 8", BackgroundComposer, BackgroundComposerParticipant];
      }
    };
    EnvironmentRepoEntry = class _EnvironmentRepoEntry extends __protoMessage3146 {
      constructor(data) {
        super();
        this.repoUrl = "";
        this.scmRepoNodeId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EnvironmentRepoEntry().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EnvironmentRepoEntry().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EnvironmentRepoEntry().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EnvironmentRepoEntry, a, b2);
      }
      static $() {
        return ["EnvironmentRepoEntry|1 repo_url 9|2 scm_repo_node_id 9|3 git_enterprise_uuid 9?"];
      }
    };
    EnvironmentJsonFileLocation = class _EnvironmentJsonFileLocation extends __protoMessage3146 {
      constructor(data) {
        super();
        this.repoUrl = "";
        this.path = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EnvironmentJsonFileLocation().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EnvironmentJsonFileLocation().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EnvironmentJsonFileLocation().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EnvironmentJsonFileLocation, a, b2);
      }
      static $() {
        return ["EnvironmentJsonFileLocation|1 repo_url 9|2 path 9"];
      }
    };