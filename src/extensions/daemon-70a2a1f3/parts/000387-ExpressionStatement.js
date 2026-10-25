GithubPermissionInfo = class _GithubPermissionInfo extends __protoMessage3116 {
      constructor(data) {
        super();
        this.hasPermission = false;
        this.permissionSettingsUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GithubPermissionInfo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GithubPermissionInfo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GithubPermissionInfo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GithubPermissionInfo, a, b2);
      }
      static $() {
        return ["GithubPermissionInfo|1 has_permission 8|2 permission_settings_url 9"];
      }
    };
    GetInstallationGithubUsersResponse = class _GetInstallationGithubUsersResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.githubUsers = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetInstallationGithubUsersResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetInstallationGithubUsersResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetInstallationGithubUsersResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetInstallationGithubUsersResponse, a, b2);
      }
      static $() {
        return ["GetInstallationGithubUsersResponse|1 github_users #0*|2 permission_info #1?", GithubUser, GithubPermissionInfo];
      }
    };
    GetUserAdminOrganizationsRequest = class _GetUserAdminOrganizationsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetUserAdminOrganizationsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetUserAdminOrganizationsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetUserAdminOrganizationsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetUserAdminOrganizationsRequest, a, b2);
      }
      static $() {
        return ["GetUserAdminOrganizationsRequest|1 ghe_application_uuid 9?"];
      }
    };
    GetUserAdminOrganizationsResponse = class _GetUserAdminOrganizationsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizations = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetUserAdminOrganizationsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetUserAdminOrganizationsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetUserAdminOrganizationsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetUserAdminOrganizationsResponse, a, b2);
      }
      static $() {
        return ["GetUserAdminOrganizationsResponse|1 organizations #0*", GetUserAdminOrganizationsResponse_Organization];
      }
    };
    GetUserAdminOrganizationsResponse_Organization = class _GetUserAdminOrganizationsResponse_Organization extends __protoMessage3116 {
      constructor(data) {
        super();
        this.login = "";
        this.hostname = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetUserAdminOrganizationsResponse_Organization().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetUserAdminOrganizationsResponse_Organization().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetUserAdminOrganizationsResponse_Organization().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetUserAdminOrganizationsResponse_Organization, a, b2);
      }
      static $() {
        return ["GetUserAdminOrganizationsResponse.Organization|1 login 9|2 hostname 9"];
      }
    };
    GetTeamGithubUsersRequest = class _GetTeamGithubUsersRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamGithubUsersRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamGithubUsersRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamGithubUsersRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamGithubUsersRequest, a, b2);
      }
      static $() {
        return ["GetTeamGithubUsersRequest|1 team_id 5|3 ghe_application 9?"];
      }
    };
    GetTeamGithubUsersResponse = class _GetTeamGithubUsersResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.users = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamGithubUsersResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamGithubUsersResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamGithubUsersResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamGithubUsersResponse, a, b2);
      }
      static $() {
        return ["GetTeamGithubUsersResponse|1 users #0*", GithubUser];
      }
    };
    AddGithubUsersToTeamRequest = class _AddGithubUsersToTeamRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.installationId = protoInt64.zero;
        this.githubUsers = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AddGithubUsersToTeamRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AddGithubUsersToTeamRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AddGithubUsersToTeamRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AddGithubUsersToTeamRequest, a, b2);
      }
      static $() {
        return ["AddGithubUsersToTeamRequest|1 installation_id 3|2 github_users #0*|4 ghe_application 9?", GithubUser];
      }
    };
    AddGithubUsersToTeamResponse = class _AddGithubUsersToTeamResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.addedUserCount = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AddGithubUsersToTeamResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AddGithubUsersToTeamResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AddGithubUsersToTeamResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AddGithubUsersToTeamResponse, a, b2);
      }
      static $() {
        return ["AddGithubUsersToTeamResponse|1 added_user_count 5"];
      }
    };
    ResolveGithubIdentitiesRequest = class _ResolveGithubIdentitiesRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.scope = {
          case: void 0
        };
        this.identities = [];
        this.resolveLoginsViaGithub = false;
        this.export = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ResolveGithubIdentitiesRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ResolveGithubIdentitiesRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ResolveGithubIdentitiesRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ResolveGithubIdentitiesRequest, a, b2);
      }
      static $() {
        return ["ResolveGithubIdentitiesRequest|1 team_id 3 scope|2 org_id 3 scope|3 identities #0*|4 resolve_logins_via_github 8|5 export 8", ResolveGithubIdentitiesRequest_Identity];
      }
    };
    ResolveGithubIdentitiesRequest_Identity = class _ResolveGithubIdentitiesRequest_Identity extends __protoMessage3116 {
      constructor(data) {
        super();
        this.identity = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ResolveGithubIdentitiesRequest_Identity().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ResolveGithubIdentitiesRequest_Identity().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ResolveGithubIdentitiesRequest_Identity().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ResolveGithubIdentitiesRequest_Identity, a, b2);
      }
      static $() {
        return ["ResolveGithubIdentitiesRequest.Identity|1 github_user_node_id 9 identity|2 github_user_database_id 3 identity|3 login 9 identity"];
      }
    };
    ResolveGithubIdentitiesResponse = class _ResolveGithubIdentitiesResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.results = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ResolveGithubIdentitiesResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ResolveGithubIdentitiesResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ResolveGithubIdentitiesResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ResolveGithubIdentitiesResponse, a, b2);
      }
      static $() {
        return ["ResolveGithubIdentitiesResponse|1 results #0*", ResolveGithubIdentitiesResponse_Result];
      }
    };
    ResolveGithubIdentitiesResponse_Team = class _ResolveGithubIdentitiesResponse_Team extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamPublicId = "";
        this.teamName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ResolveGithubIdentitiesResponse_Team().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ResolveGithubIdentitiesResponse_Team().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ResolveGithubIdentitiesResponse_Team().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ResolveGithubIdentitiesResponse_Team, a, b2);
      }
      static $() {
        return ["ResolveGithubIdentitiesResponse.Team|1 team_public_id 9|2 team_name 9"];
      }
    };
    ResolveGithubIdentitiesResponse_Match = class _ResolveGithubIdentitiesResponse_Match extends __protoMessage3116 {
      constructor(data) {
        super();
        this.publicId = "";
        this.displayName = "";
        this.email = "";
        this.profileHandle = "";
        this.teams = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ResolveGithubIdentitiesResponse_Match().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ResolveGithubIdentitiesResponse_Match().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ResolveGithubIdentitiesResponse_Match().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ResolveGithubIdentitiesResponse_Match, a, b2);
      }
      static $() {
        return ["ResolveGithubIdentitiesResponse.Match|1 public_id 9|2 display_name 9|3 email 9|4 profile_handle 9|5 teams #0*", ResolveGithubIdentitiesResponse_Team];
      }
    };
    ResolveGithubIdentitiesResponse_Result = class _ResolveGithubIdentitiesResponse_Result extends __protoMessage3116 {
      constructor(data) {
        super();
        this.githubUserNodeId = "";
        this.matches = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ResolveGithubIdentitiesResponse_Result().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ResolveGithubIdentitiesResponse_Result().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ResolveGithubIdentitiesResponse_Result().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ResolveGithubIdentitiesResponse_Result, a, b2);
      }
      static $() {
        return ["ResolveGithubIdentitiesResponse.Result|1 request #0|2 github_user_node_id 9|3 matches #1*|4 resolved_at #2", ResolveGithubIdentitiesRequest_Identity, ResolveGithubIdentitiesResponse_Match, Timestamp];
      }
    };
    GetUserPullRequestsRequest = class _GetUserPullRequestsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetUserPullRequestsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetUserPullRequestsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetUserPullRequestsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetUserPullRequestsRequest, a, b2);
      }
      static $() {
        return ["GetUserPullRequestsRequest|1 repository_filter 9?|2 git_application 9?|3 page 5?|4 page_size 5?|5 search_query 9?|6 author_filter 9?|7 state_filter 9?|8 pr_number 5?"];
      }
    };
    GetUserPullRequestsResponse = class _GetUserPullRequestsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.pullRequests = [];
        this.hasMore = false;
        this.hasGitConnection = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetUserPullRequestsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetUserPullRequestsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetUserPullRequestsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetUserPullRequestsResponse, a, b2);
      }
      static $() {
        return ["GetUserPullRequestsResponse|1 pull_requests #0*|2 has_more 8|3 total_count 5?|4 has_git_connection 8|5 current_user_login 9?", UserPullRequest];
      }
    };
    PullRequestLabel = class _PullRequestLabel extends __protoMessage3116 {
      constructor(data) {
        super();
        this.id = protoInt64.zero;
        this.nodeId = "";
        this.url = "";
        this.name = "";
        this.description = "";
        this.color = "";
        this.isDefault = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PullRequestLabel().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PullRequestLabel().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PullRequestLabel().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PullRequestLabel, a, b2);
      }
      static $() {
        return ["PullRequestLabel|1 id 3|2 node_id 9|3 url 9|4 name 9|5 description 9|6 color 9|7 is_default 8"];
      }
    };
    UserPullRequest = class _UserPullRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.number = 0;
        this.title = "";
        this.state = "";
        this.url = "";
        this.repository = "";
        this.createdAt = "";
        this.updatedAt = "";
        this.isDraft = false;
        this.author = "";
        this.description = "";
        this.labels = [];
        this.headRef = "";
        this.baseRef = "";
        this.comments = 0;
        this.reviewComments = 0;
        this.mergedAt = "";
        this.closedAt = "";
        this.descriptionRaw = "";
        this.headSha = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UserPullRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UserPullRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UserPullRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UserPullRequest, a, b2);
      }
      static $() {
        return ["UserPullRequest|1 number 5|2 title 9|3 state 9|4 url 9|5 repository 9|6 created_at 9|7 updated_at 9|8 is_draft 8|9 author 9|10 description 9|11 labels #0*|12 head_ref 9|13 base_ref 9|14 comments 5|15 review_comments 5|16 merged_at 9|17 closed_at 9|18 description_raw 9|19 head_sha 9", PullRequestLabel];
      }
    };
    GetUserReviewRequestsRequest = class _GetUserReviewRequestsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetUserReviewRequestsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetUserReviewRequestsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetUserReviewRequestsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetUserReviewRequestsRequest, a, b2);
      }
      static $() {
        return ["GetUserReviewRequestsRequest|1 repository_filter 9?|2 git_application 9?|3 page 5?|4 page_size 5?|5 search_query 9?|6 state_filter 9?"];
      }
    };
    GetUserReviewRequestsResponse = class _GetUserReviewRequestsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.pullRequests = [];
        this.hasMore = false;
        this.hasGitConnection = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetUserReviewRequestsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetUserReviewRequestsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetUserReviewRequestsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetUserReviewRequestsResponse, a, b2);
      }
      static $() {
        return ["GetUserReviewRequestsResponse|1 pull_requests #0*|2 has_more 8|3 total_count 5?|4 has_git_connection 8|5 current_user_login 9?", UserPullRequest];
      }
    };
    GetBugbotUserSettingsRequest = class _GetBugbotUserSettingsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetBugbotUserSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetBugbotUserSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetBugbotUserSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBugbotUserSettingsRequest, a, b2);
      }
      static $() {
        return ["GetBugbotUserSettingsRequest|1 team_id 5?"];
      }
    };
    GetBugbotUserSettingsResponse = class _GetBugbotUserSettingsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.manualTriggerOnly = false;
        this.runOnlyOnce = false;
        this.suppressNoBugsComments = false;
        this.bugbotAutofixMode = BugbotAutofixMode.UNSPECIFIED;
        this.enableVmRun = false;
        this.failGithubActionOnBugbotFindings = false;
        this.bugbotAutofixSeverityFilter = [];
        this.installationDefaultBugbotAutofixMode = BugbotAutofixMode.UNSPECIFIED;
        this.installationDefaultBugbotAutofixSeverityFilter = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetBugbotUserSettingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetBugbotUserSettingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetBugbotUserSettingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBugbotUserSettingsResponse, a, b2);
      }
      static $() {
        return ["GetBugbotUserSettingsResponse|1 manual_trigger_only 8|2 run_only_once 8|3 suppress_no_bugs_comments 8|4 enable_draft 8?|5 is_pr_summary_enabled 8?|6 bugbot_autofix_mode #0|7 enable_vm_run 8|8 fail_github_action_on_bugbot_findings 8|9 bugbot_autofix_severity_filter 9*|10 installation_default_enable_draft 8?|11 installation_default_is_pr_summary_enabled 8?|12 installation_default_bugbot_autofix_mode #0|13 installation_default_bugbot_autofix_severity_filter 9*|14 is_incremental_review_enabled 8?|15 team_default_is_incremental_review_enabled 8?|16 is_pr_risk_score_enabled 8?|17 installation_default_is_pr_risk_score_enabled 8?", BugbotAutofixMode];
      }
    };
    UpdateBugbotUserSettingsRequest = class _UpdateBugbotUserSettingsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.manualTriggerOnly = false;
        this.runOnlyOnce = false;
        this.suppressNoBugsComments = false;
        this.bugbotAutofixMode = BugbotAutofixMode.UNSPECIFIED;
        this.enableVmRun = false;
        this.failGithubActionOnBugbotFindings = false;
        this.bugbotAutofixSeverityFilter = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateBugbotUserSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateBugbotUserSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateBugbotUserSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateBugbotUserSettingsRequest, a, b2);
      }
      static $() {
        return ["UpdateBugbotUserSettingsRequest|1 manual_trigger_only 8|2 run_only_once 8|3 suppress_no_bugs_comments 8|4 enable_draft 8?|5 is_pr_summary_enabled 8?|6 bugbot_autofix_mode #0|7 enable_vm_run 8|8 fail_github_action_on_bugbot_findings 8|9 bugbot_autofix_severity_filter 9*|10 is_incremental_review_enabled 8?|11 is_pr_risk_score_enabled 8?", BugbotAutofixMode];
      }
    };
    UpdateBugbotUserSettingsResponse = class _UpdateBugbotUserSettingsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateBugbotUserSettingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateBugbotUserSettingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateBugbotUserSettingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateBugbotUserSettingsResponse, a, b2);
      }
      static $() {
        return ["UpdateBugbotUserSettingsResponse"];
      }
    };
    GetFullSelfDrivingUserSettingsRequest = class _GetFullSelfDrivingUserSettingsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetFullSelfDrivingUserSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetFullSelfDrivingUserSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetFullSelfDrivingUserSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetFullSelfDrivingUserSettingsRequest, a, b2);
      }
      static $() {
        return ["GetFullSelfDrivingUserSettingsRequest"];
      }
    };
    GetFullSelfDrivingUserSettingsResponse = class _GetFullSelfDrivingUserSettingsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.defaultMode = FullSelfDrivingMode.UNSPECIFIED;
        this.onlyCloudAgentPrs = false;
        this.globallyDisabled = false;
        this.autoCreateOnFirstPrPush = false;
        this.slackNotificationsEnabled = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetFullSelfDrivingUserSettingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetFullSelfDrivingUserSettingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetFullSelfDrivingUserSettingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetFullSelfDrivingUserSettingsResponse, a, b2);
      }
      static $() {
        return ["GetFullSelfDrivingUserSettingsResponse|1 default_mode #0|2 only_cloud_agent_prs 8|3 globally_disabled 8|4 auto_create_on_first_pr_push 8|5 slack_notifications_enabled 8|6 fsd_slack_channel_id 9?|7 default_model 9?", FullSelfDrivingMode];
      }
    };
    UpdateFullSelfDrivingUserSettingsRequest = class _UpdateFullSelfDrivingUserSettingsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateFullSelfDrivingUserSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateFullSelfDrivingUserSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateFullSelfDrivingUserSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateFullSelfDrivingUserSettingsRequest, a, b2);
      }
      static $() {
        return ["UpdateFullSelfDrivingUserSettingsRequest|1 default_mode #0?|2 only_cloud_agent_prs 8?|3 globally_disabled 8?|4 auto_create_on_first_pr_push 8?|5 slack_notifications_enabled 8?|6 fsd_slack_channel_id 9?|7 default_model 9?", FullSelfDrivingMode];
      }
    };
    UpdateFullSelfDrivingUserSettingsResponse = class _UpdateFullSelfDrivingUserSettingsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.defaultMode = FullSelfDrivingMode.UNSPECIFIED;
        this.onlyCloudAgentPrs = false;
        this.globallyDisabled = false;
        this.autoCreateOnFirstPrPush = false;
        this.slackNotificationsEnabled = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateFullSelfDrivingUserSettingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateFullSelfDrivingUserSettingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateFullSelfDrivingUserSettingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateFullSelfDrivingUserSettingsResponse, a, b2);
      }
      static $() {
        return ["UpdateFullSelfDrivingUserSettingsResponse|1 default_mode #0|2 only_cloud_agent_prs 8|3 globally_disabled 8|4 auto_create_on_first_pr_push 8|5 slack_notifications_enabled 8|6 fsd_slack_channel_id 9?|7 default_model 9?", FullSelfDrivingMode];
      }
    };
    FullSelfDrivingRepoSetting = class _FullSelfDrivingRepoSetting extends __protoMessage3116 {
      constructor(data) {
        super();
        this.scmProvider = ProtectedGitProvider.UNSPECIFIED;
        this.scmRepoNodeId = "";
        this.repoUrl = "";
        this.enabled = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FullSelfDrivingRepoSetting().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FullSelfDrivingRepoSetting().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FullSelfDrivingRepoSetting().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FullSelfDrivingRepoSetting, a, b2);
      }
      static $() {
        return ["FullSelfDrivingRepoSetting|1 scm_provider #0|2 git_enterprise_uuid 9?|3 scm_repo_node_id 9|4 repo_url 9|5 enabled 8", ProtectedGitProvider];
      }
    };
    ListFullSelfDrivingRepoSettingsRequest = class _ListFullSelfDrivingRepoSettingsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListFullSelfDrivingRepoSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListFullSelfDrivingRepoSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListFullSelfDrivingRepoSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListFullSelfDrivingRepoSettingsRequest, a, b2);
      }
      static $() {
        return ["ListFullSelfDrivingRepoSettingsRequest"];
      }
    };
    ListFullSelfDrivingRepoSettingsResponse = class _ListFullSelfDrivingRepoSettingsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.repos = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListFullSelfDrivingRepoSettingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListFullSelfDrivingRepoSettingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListFullSelfDrivingRepoSettingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListFullSelfDrivingRepoSettingsResponse, a, b2);
      }
      static $() {
        return ["ListFullSelfDrivingRepoSettingsResponse|1 repos #0*", FullSelfDrivingRepoSetting];
      }
    };
    SetFullSelfDrivingRepoEnabledRequest = class _SetFullSelfDrivingRepoEnabledRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.scmProvider = ProtectedGitProvider.UNSPECIFIED;
        this.scmRepoNodeId = "";
        this.repoUrl = "";
        this.enabled = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetFullSelfDrivingRepoEnabledRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetFullSelfDrivingRepoEnabledRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetFullSelfDrivingRepoEnabledRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetFullSelfDrivingRepoEnabledRequest, a, b2);
      }
      static $() {
        return ["SetFullSelfDrivingRepoEnabledRequest|1 scm_provider #0|2 git_enterprise_uuid 9?|3 scm_repo_node_id 9|4 repo_url 9|5 enabled 8", ProtectedGitProvider];
      }
    };
    SetFullSelfDrivingRepoEnabledResponse = class _SetFullSelfDrivingRepoEnabledResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetFullSelfDrivingRepoEnabledResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetFullSelfDrivingRepoEnabledResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetFullSelfDrivingRepoEnabledResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetFullSelfDrivingRepoEnabledResponse, a, b2);
      }
      static $() {
        return ["SetFullSelfDrivingRepoEnabledResponse|1 repo #0", FullSelfDrivingRepoSetting];
      }
    };
    FullSelfDrivingTeamSettings = class _FullSelfDrivingTeamSettings extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.defaultMode = FullSelfDrivingMode.UNSPECIFIED;
        this.onlyCloudAgentPrs = false;
        this.globallyDisabled = false;
        this.autoCreateOnFirstPrPush = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FullSelfDrivingTeamSettings().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FullSelfDrivingTeamSettings().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FullSelfDrivingTeamSettings().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FullSelfDrivingTeamSettings, a, b2);
      }
      static $() {
        return ["FullSelfDrivingTeamSettings|1 team_id 5|2 default_mode #0|3 only_cloud_agent_prs 8|4 globally_disabled 8|5 auto_create_on_first_pr_push 8", FullSelfDrivingMode];
      }
    };