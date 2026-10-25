BackgroundComposerQuickActionSettings = class _BackgroundComposerQuickActionSettings extends __protoMessage3146 {
      constructor(data) {
        super();
        this.quickActionSubagentSlots = [];
        this.quickActionSubagentSlotsExplicitlySet = false;
        this.quickActionSubagentTemplates = [];
        this.quickActionSubagentTemplateMutations = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BackgroundComposerQuickActionSettings().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BackgroundComposerQuickActionSettings().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BackgroundComposerQuickActionSettings().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundComposerQuickActionSettings, a, b2);
      }
      static $() {
        return ["BackgroundComposerQuickActionSettings|1 quick_action_subagent_slots #0*|2 quick_action_subagent_slots_explicitly_set 8|3 quick_action_subagent_catalog_version 13?|4 quick_action_subagent_templates #1*|5 quick_action_subagent_template_mutations #2*", BackgroundComposerQuickActionSubagentSlot, BackgroundComposerQuickActionSubagentTemplate, BackgroundComposerQuickActionSubagentTemplateMutation];
      }
    };
    BackgroundComposerDefaultEnvironmentSetting = class _BackgroundComposerDefaultEnvironmentSetting extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BackgroundComposerDefaultEnvironmentSetting().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BackgroundComposerDefaultEnvironmentSetting().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BackgroundComposerDefaultEnvironmentSetting().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundComposerDefaultEnvironmentSetting, a, b2);
      }
      static $() {
        return ["BackgroundComposerDefaultEnvironmentSetting|1 repo_config #0?|2 environment_public_id 9?", EnvironmentRepoConfig];
      }
    };
    UpdateBackgroundComposerUserSettingsRequest = class _UpdateBackgroundComposerUserSettingsRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.defaultEnvironmentSettings = [];
        this.sidebarNamedAgentIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateBackgroundComposerUserSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateBackgroundComposerUserSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateBackgroundComposerUserSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateBackgroundComposerUserSettingsRequest, a, b2);
      }
      static $() {
        return ["UpdateBackgroundComposerUserSettingsRequest|1 model_name 9?|2 slack_notifications_for_web_enabled 8?|3 ci_failure_followup_enabled 8?|4 browser_use_enabled 8?|5 auto_create_pr_setting #0?|6 pr_review_open_destination #1?|7 github_artifact_posting #2?|8 egress_protection_mode #3?|9 egress_policy #4?|10 branch_prefix 9?|11 quick_action_settings #5?|12 allow_private_workers 8?|13 bc_id 9?|14 default_environment_public_id 9?|15 default_environment_settings #6*|16 remote_control_enabled 8?|17 pr_review_open_surface #7?|18 sidebar_named_agent_ids 9*|19 sidebar_named_agent_ids_explicitly_set 8?|20 default_model_selection #8?|21 ask_question_auto_answer_timeout_minutes 5?|22 expected_scope #9", AutoCreatePrSetting, PrReviewOpenDestinationMode, GithubArtifactPostingMode, CloudAgentEgressProtectionMode, BackgroundComposerUserEgressPolicy, BackgroundComposerQuickActionSettings, BackgroundComposerDefaultEnvironmentSetting, PrReviewOpenSurfaceMode, CloudAgentModelSelection, CloudAgentRequestScope];
      }
    };
    UpdateBackgroundComposerUserSettingsResponse = class _UpdateBackgroundComposerUserSettingsResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateBackgroundComposerUserSettingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateBackgroundComposerUserSettingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateBackgroundComposerUserSettingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateBackgroundComposerUserSettingsResponse, a, b2);
      }
      static $() {
        return ["UpdateBackgroundComposerUserSettingsResponse"];
      }
    };
    GetBackgroundComposerUserSettingsRequest = class _GetBackgroundComposerUserSettingsRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetBackgroundComposerUserSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetBackgroundComposerUserSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetBackgroundComposerUserSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBackgroundComposerUserSettingsRequest, a, b2);
      }
      static $() {
        return ["GetBackgroundComposerUserSettingsRequest|1 expected_scope #0", CloudAgentRequestScope];
      }
    };
    GetBackgroundComposerUserSettingsResponse = class _GetBackgroundComposerUserSettingsResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.defaultEnvironmentSettings = [];
        this.sidebarNamedAgentIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetBackgroundComposerUserSettingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetBackgroundComposerUserSettingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetBackgroundComposerUserSettingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBackgroundComposerUserSettingsResponse, a, b2);
      }
      static $() {
        return ["GetBackgroundComposerUserSettingsResponse|1 model_name 9?|2 slack_notifications_for_web_enabled 8?|3 ci_failure_followup_enabled 8?|4 browser_use_enabled 8?|5 auto_create_pr_setting #0?|6 pr_review_open_destination #1?|7 github_artifact_posting #2?|8 egress_protection_mode #3?|9 egress_policy #4?|10 branch_prefix 9?|11 quick_action_settings #5?|12 allow_private_workers 8?|13 default_environment_public_id 9?|14 default_environment_settings #6*|15 remote_control_enabled 8?|16 pr_review_open_surface #7?|17 sidebar_named_agent_ids 9*|18 default_model_selection #8?|19 ask_question_auto_answer_timeout_minutes 5?|22 max_multi_repo_environment_repos 5?", AutoCreatePrSetting, PrReviewOpenDestinationMode, GithubArtifactPostingMode, CloudAgentEgressProtectionMode, BackgroundComposerUserEgressPolicy, BackgroundComposerQuickActionSettings, BackgroundComposerDefaultEnvironmentSetting, PrReviewOpenSurfaceMode, CloudAgentModelSelection];
      }
    };
    GetRepositoryBranchesRequest = class _GetRepositoryBranchesRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.repoUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetRepositoryBranchesRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetRepositoryBranchesRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetRepositoryBranchesRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetRepositoryBranchesRequest, a, b2);
      }
      static $() {
        return ["GetRepositoryBranchesRequest|1 repo_url 9|2 page 5?|3 query 9?|4 only_user_branches 8?|5 team_id 5?"];
      }
    };
    GetRepositoryBranchesResponse = class _GetRepositoryBranchesResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.branches = [];
        this.hasMore = false;
        this.page = 0;
        this.isEmptyRepo = false;
        this.bootstrapBranch = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetRepositoryBranchesResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetRepositoryBranchesResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetRepositoryBranchesResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetRepositoryBranchesResponse, a, b2);
      }
      static $() {
        return ["GetRepositoryBranchesResponse|1 branches #0*|2 has_more 8|3 page 5|4 is_empty_repo 8|5 bootstrap_branch 9", GetRepositoryBranchesResponse_Branch];
      }
    };
    GetRepositoryBranchesResponse_Branch = class _GetRepositoryBranchesResponse_Branch extends __protoMessage3146 {
      constructor(data) {
        super();
        this.name = "";
        this.isDefault = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetRepositoryBranchesResponse_Branch().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetRepositoryBranchesResponse_Branch().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetRepositoryBranchesResponse_Branch().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetRepositoryBranchesResponse_Branch, a, b2);
      }
      static $() {
        return ["GetRepositoryBranchesResponse.Branch|1 name 9|2 is_default 8"];
      }
    };
    GetRepositoryDefaultBranchRequest = class _GetRepositoryDefaultBranchRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.repoUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetRepositoryDefaultBranchRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetRepositoryDefaultBranchRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetRepositoryDefaultBranchRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetRepositoryDefaultBranchRequest, a, b2);
      }
      static $() {
        return ["GetRepositoryDefaultBranchRequest|1 repo_url 9|2 team_id 5?"];
      }
    };
    GetRepositoryDefaultBranchResponse = class _GetRepositoryDefaultBranchResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.defaultBranch = "";
        this.isEmptyRepo = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetRepositoryDefaultBranchResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetRepositoryDefaultBranchResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetRepositoryDefaultBranchResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetRepositoryDefaultBranchResponse, a, b2);
      }
      static $() {
        return ["GetRepositoryDefaultBranchResponse|1 default_branch 9|2 is_empty_repo 8"];
      }
    };
    GetPullRequestMergeStatusRequest = class _GetPullRequestMergeStatusRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.prUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetPullRequestMergeStatusRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetPullRequestMergeStatusRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetPullRequestMergeStatusRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPullRequestMergeStatusRequest, a, b2);
      }
      static $() {
        return ["GetPullRequestMergeStatusRequest|1 pr_url 9|2 include_behind_count 8?"];
      }
    };
    GetPullRequestMergeStatusResponse = class _GetPullRequestMergeStatusResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.isMerged = false;
        this.isClosed = false;
        this.mergeableState = "";
        this.state = "";
        this.isDraft = false;
        this.title = "";
        this.baseBranch = "";
        this.behindBy = 0;
        this.canUpdateBranch = false;
        this.isAutoMergeEnabled = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetPullRequestMergeStatusResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetPullRequestMergeStatusResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetPullRequestMergeStatusResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPullRequestMergeStatusResponse, a, b2);
      }
      static $() {
        return ["GetPullRequestMergeStatusResponse|1 is_merged 8|2 is_closed 8|3 mergeable_state 9|4 state 9|5 is_draft 8|6 title 9|7 base_branch 9|8 behind_by 5|9 can_update_branch 8|10 is_auto_merge_enabled 8|11 viewer_can_enable_auto_merge 8?"];
      }
    };
    GetDetailedPullRequestStatusRequest = class _GetDetailedPullRequestStatusRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.prUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetDetailedPullRequestStatusRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetDetailedPullRequestStatusRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetDetailedPullRequestStatusRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetDetailedPullRequestStatusRequest, a, b2);
      }
      static $() {
        return ["GetDetailedPullRequestStatusRequest|1 pr_url 9|2 cache_expiration_seconds 5?"];
      }
    };
    PRDeploymentPreviewStatus = class _PRDeploymentPreviewStatus extends __protoMessage3146 {
      constructor(data) {
        super();
        this.environmentUrl = "";
        this.logUrl = "";
        this.state = PRDeploymentStatusState.PR_DEPLOYMENT_STATUS_STATE_UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PRDeploymentPreviewStatus().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PRDeploymentPreviewStatus().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PRDeploymentPreviewStatus().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PRDeploymentPreviewStatus, a, b2);
      }
      static $() {
        return ["PRDeploymentPreviewStatus|1 environment_url 9|2 log_url 9|3 state #0", PRDeploymentStatusState];
      }
    };
    PRDeploymentPreview = class _PRDeploymentPreview extends __protoMessage3146 {
      constructor(data) {
        super();
        this.environment = "";
        this.state = PRDeploymentState.PR_DEPLOYMENT_STATE_UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PRDeploymentPreview().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PRDeploymentPreview().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PRDeploymentPreview().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PRDeploymentPreview, a, b2);
      }
      static $() {
        return ["PRDeploymentPreview|1 environment 9|2 state #0|3 latest_status #1", PRDeploymentState, PRDeploymentPreviewStatus];
      }
    };
    GetDetailedPullRequestStatusResponse = class _GetDetailedPullRequestStatusResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.isMerged = false;
        this.isClosed = false;
        this.mergeableState = "";
        this.state = "";
        this.isDraft = false;
        this.title = "";
        this.baseBranch = "";
        this.behindBy = 0;
        this.canUpdateBranch = false;
        this.isAutoMergeEnabled = false;
        this.deploymentPreviews = [];
        this.reviewers = [];
        this.requestedReviewers = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetDetailedPullRequestStatusResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetDetailedPullRequestStatusResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetDetailedPullRequestStatusResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetDetailedPullRequestStatusResponse, a, b2);
      }
      static $() {
        return ["GetDetailedPullRequestStatusResponse|1 is_merged 8|2 is_closed 8|3 mergeable_state 9|4 state 9|5 is_draft 8|6 title 9|7 base_branch 9|8 behind_by 5|9 can_update_branch 8|10 check_status #0?|11 review_decision 9?|12 is_auto_merge_enabled 8|13 head_sha 9?|14 base_sha 9?|15 viewer_can_enable_auto_merge 8?|16 deployment_previews #1*|17 additions 5?|18 deletions 5?|19 commit_count 5?|20 review_count 5?|21 reviewers #2*|22 requested_reviewers #3*|23 requires_merge_queue 8?|24 is_in_merge_queue 8?|26 mergeability_verdict #4?|27 merge_queue #5?", PRCheckStatus, PRDeploymentPreview, PRReviewSummary, PRRequestedReviewer, SCMPullRequestMergeabilityVerdict, SCMMergeQueueStatus];
      }
    };
    PRReviewSummary = class _PRReviewSummary extends __protoMessage3146 {
      constructor(data) {
        super();
        this.authorLogin = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PRReviewSummary().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PRReviewSummary().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PRReviewSummary().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PRReviewSummary, a, b2);
      }
      static $() {
        return ["PRReviewSummary|1 author_login 9|2 author_name 9?|3 author_avatar_url 9?|4 state 9?"];
      }
    };
    PRRequestedReviewer = class _PRRequestedReviewer extends __protoMessage3146 {
      constructor(data) {
        super();
        this.login = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PRRequestedReviewer().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PRRequestedReviewer().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PRRequestedReviewer().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PRRequestedReviewer, a, b2);
      }
      static $() {
        return ["PRRequestedReviewer|1 login 9|2 name 9?|3 avatar_url 9?|4 kind 9?"];
      }
    };
    CheckPullRequestMergeabilityRequest = class _CheckPullRequestMergeabilityRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.prUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CheckPullRequestMergeabilityRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CheckPullRequestMergeabilityRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CheckPullRequestMergeabilityRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CheckPullRequestMergeabilityRequest, a, b2);
      }
      static $() {
        return ["CheckPullRequestMergeabilityRequest|1 pr_url 9"];
      }
    };
    CheckPullRequestMergeabilityResponse = class _CheckPullRequestMergeabilityResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.canMerge = false;
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CheckPullRequestMergeabilityResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CheckPullRequestMergeabilityResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CheckPullRequestMergeabilityResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CheckPullRequestMergeabilityResponse, a, b2);
      }
      static $() {
        return ["CheckPullRequestMergeabilityResponse|1 can_merge 8|2 error 9|3 mergeable_state 9?"];
      }
    };
    PRReviewComment = class _PRReviewComment extends __protoMessage3146 {
      constructor(data) {
        super();
        this.id = "";
        this.authorLogin = "";
        this.avatarUrl = "";
        this.body = "";
        this.createdAt = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PRReviewComment().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PRReviewComment().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PRReviewComment().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PRReviewComment, a, b2);
      }
      static $() {
        return ["PRReviewComment|1 id 9|2 author_login 9|3 avatar_url 9|4 body 9|5 created_at 9|6 diff_hunk 9?|7 body_html 9?|8 author_name 9?"];
      }
    };
    PRReviewThread = class _PRReviewThread extends __protoMessage3146 {
      constructor(data) {
        super();
        this.id = "";
        this.path = "";
        this.diffSide = "";
        this.isResolved = false;
        this.isOutdated = false;
        this.comments = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PRReviewThread().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PRReviewThread().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PRReviewThread().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PRReviewThread, a, b2);
      }
      static $() {
        return ["PRReviewThread|1 id 9|2 path 9|3 line 5?|4 start_line 5?|5 original_line 5?|6 original_start_line 5?|7 diff_side 9|8 is_resolved 8|9 is_outdated 8|10 comments #0*|11 pull_request_review_id 9?", PRReviewComment];
      }
    };
    PRTopLevelComment = class _PRTopLevelComment extends __protoMessage3146 {
      constructor(data) {
        super();
        this.id = "";
        this.authorLogin = "";
        this.avatarUrl = "";
        this.body = "";
        this.createdAt = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PRTopLevelComment().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PRTopLevelComment().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PRTopLevelComment().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PRTopLevelComment, a, b2);
      }
      static $() {
        return ["PRTopLevelComment|1 id 9|2 author_login 9|3 avatar_url 9|4 body 9|5 created_at 9|6 body_html 9?|7 author_name 9?"];
      }
    };
    PRCommitUser = class _PRCommitUser extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PRCommitUser().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PRCommitUser().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PRCommitUser().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PRCommitUser, a, b2);
      }
      static $() {
        return ["PRCommitUser|1 name 9?|2 email 9?|3 avatar_url 9?"];
      }
    };
    PRCommit = class _PRCommit extends __protoMessage3146 {
      constructor(data) {
        super();
        this.sha = "";
        this.message = "";
        this.committedDate = "";
        this.additions = 0;
        this.deletions = 0;
        this.authors = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PRCommit().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PRCommit().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PRCommit().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PRCommit, a, b2);
      }
      static $() {
        return ["PRCommit|1 sha 9|2 message 9|3 committed_date 9|4 additions 5|5 deletions 5|6 changed_files 5?|7 author #0|8 committer #0|9 authors #0*", PRCommitUser];
      }
    };
    GetPullRequestDiscussionsRequest = class _GetPullRequestDiscussionsRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.prUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetPullRequestDiscussionsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetPullRequestDiscussionsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetPullRequestDiscussionsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPullRequestDiscussionsRequest, a, b2);
      }
      static $() {
        return ["GetPullRequestDiscussionsRequest|1 pr_url 9|2 skip_cache 8?"];
      }
    };
    GetPullRequestDiscussionsResponse = class _GetPullRequestDiscussionsResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.threads = [];
        this.topLevelComments = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetPullRequestDiscussionsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetPullRequestDiscussionsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetPullRequestDiscussionsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPullRequestDiscussionsResponse, a, b2);
      }
      static $() {
        return ["GetPullRequestDiscussionsResponse|1 threads #0*|2 top_level_comments #1*|3 check_status #2?", PRReviewThread, PRTopLevelComment, PRCheckStatus];
      }
    };
    GetPullRequestCommitsRequest = class _GetPullRequestCommitsRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.prUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetPullRequestCommitsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetPullRequestCommitsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetPullRequestCommitsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPullRequestCommitsRequest, a, b2);
      }
      static $() {
        return ["GetPullRequestCommitsRequest|1 pr_url 9|2 after_cursor 9?"];
      }
    };
    GetPullRequestCommitsResponse = class _GetPullRequestCommitsResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.commits = [];
        this.hasNextPage = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetPullRequestCommitsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetPullRequestCommitsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetPullRequestCommitsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPullRequestCommitsResponse, a, b2);
      }
      static $() {
        return ["GetPullRequestCommitsResponse|1 commits #0*|2 has_next_page 8|3 end_cursor 9?", PRCommit];
      }
    };
    GetPullRequestTimelineEventsRequest = class _GetPullRequestTimelineEventsRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.prUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetPullRequestTimelineEventsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetPullRequestTimelineEventsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetPullRequestTimelineEventsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPullRequestTimelineEventsRequest, a, b2);
      }
      static $() {
        return ["GetPullRequestTimelineEventsRequest|1 pr_url 9|2 page 5?"];
      }
    };
    GetPullRequestTimelineEventsResponse = class _GetPullRequestTimelineEventsResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.events = [];
        this.hasNextPage = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetPullRequestTimelineEventsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetPullRequestTimelineEventsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetPullRequestTimelineEventsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPullRequestTimelineEventsResponse, a, b2);
      }
      static $() {
        return ["GetPullRequestTimelineEventsResponse|1 events #0*|2 has_next_page 8|3 next_page 5?", PRTimelineEvent];
      }
    };
    PRTimelineEvent = class _PRTimelineEvent extends __protoMessage3146 {
      constructor(data) {
        super();
        this.id = "";
        this.eventType = "";
        this.createdAt = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PRTimelineEvent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PRTimelineEvent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PRTimelineEvent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PRTimelineEvent, a, b2);
      }
      static $() {
        return ["PRTimelineEvent|1 id 9|2 event_type 9|3 created_at 9|4 actor #0?|5 label 9?|6 body 9?", PRTimelineActor];
      }
    };
    PRTimelineActor = class _PRTimelineActor extends __protoMessage3146 {
      constructor(data) {
        super();
        this.login = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PRTimelineActor().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PRTimelineActor().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PRTimelineActor().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PRTimelineActor, a, b2);
      }
      static $() {
        return ["PRTimelineActor|1 login 9|2 avatar_url 9?|3 name 9?"];
      }
    };
    ReplyToReviewThreadRequest = class _ReplyToReviewThreadRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.prUrl = "";
        this.threadId = "";
        this.body = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReplyToReviewThreadRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReplyToReviewThreadRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReplyToReviewThreadRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReplyToReviewThreadRequest, a, b2);
      }
      static $() {
        return ["ReplyToReviewThreadRequest|1 pr_url 9|2 thread_id 9|3 body 9"];
      }
    };