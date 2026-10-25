DeleteProtectedGitScopeRequest = class _DeleteProtectedGitScopeRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.scopeId = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteProtectedGitScopeRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteProtectedGitScopeRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteProtectedGitScopeRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteProtectedGitScopeRequest, a, b2);
      }
      static $() {
        return ["DeleteProtectedGitScopeRequest|1 team_id 5|2 scope_id 3"];
      }
    };
    DeleteProtectedGitScopeResponse = class _DeleteProtectedGitScopeResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteProtectedGitScopeResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteProtectedGitScopeResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteProtectedGitScopeResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteProtectedGitScopeResponse, a, b2);
      }
      static $() {
        return ["DeleteProtectedGitScopeResponse"];
      }
    };
    GetTeamAdminSettingsRequest = class _GetTeamAdminSettingsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamAdminSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamAdminSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamAdminSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamAdminSettingsRequest, a, b2);
      }
      static $() {
        return ["GetTeamAdminSettingsRequest|1 team_id 5?"];
      }
    };
    GetTeamOriginDisabledRequest = class _GetTeamOriginDisabledRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamOriginDisabledRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamOriginDisabledRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamOriginDisabledRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamOriginDisabledRequest, a, b2);
      }
      static $() {
        return ["GetTeamOriginDisabledRequest|1 team_id 5?"];
      }
    };
    GetTeamOriginDisabledResponse = class _GetTeamOriginDisabledResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.originDisabled = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamOriginDisabledResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamOriginDisabledResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamOriginDisabledResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamOriginDisabledResponse, a, b2);
      }
      static $() {
        return ["GetTeamOriginDisabledResponse|1 origin_disabled 8"];
      }
    };
    AdminCommandDenylist = class _AdminCommandDenylist extends __protoMessage3116 {
      constructor(data) {
        super();
        this.rules = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AdminCommandDenylist().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AdminCommandDenylist().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AdminCommandDenylist().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AdminCommandDenylist, a, b2);
      }
      static $() {
        return ["AdminCommandDenylist|1 rules 9*"];
      }
    };
    AutoRunControls = class _AutoRunControls extends __protoMessage3116 {
      constructor(data) {
        super();
        this.enabled = false;
        this.allowed = [];
        this.blocked = [];
        this.disableMcpAutoRun = false;
        this.deleteFileProtection = false;
        this.enableRunEverything = false;
        this.mcpToolAllowlist = [];
        this.browserProtection = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AutoRunControls().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AutoRunControls().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AutoRunControls().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AutoRunControls, a, b2);
      }
      static $() {
        return ["AutoRunControls|1 enabled 8|2 allowed 9*|3 blocked 9*|4 disable_mcp_auto_run 8|5 delete_file_protection 8|6 enable_run_everything 8|7 mcp_tool_allowlist 9*|8 sandboxing_controls #0|9 browser_protection 8|10 enable_smart_auto 8?|11 enable_allowlist_mode 8?|12 admin_command_denylist #1|13 admin_command_denylist_replaces_team 8?", AutoRunSandboxingControls, AdminCommandDenylist];
      }
    };
    AutoReviewInstructions = class _AutoReviewInstructions extends __protoMessage3116 {
      constructor(data) {
        super();
        this.allowInstructions = [];
        this.blockInstructions = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AutoReviewInstructions().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AutoReviewInstructions().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AutoReviewInstructions().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AutoReviewInstructions, a, b2);
      }
      static $() {
        return ["AutoReviewInstructions|1 allow_instructions 9*|2 block_instructions 9*"];
      }
    };
    CursorIgnoreControls = class _CursorIgnoreControls extends __protoMessage3116 {
      constructor(data) {
        super();
        this.hierarchicalEnabled = false;
        this.ignoreSymlinks = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CursorIgnoreControls().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CursorIgnoreControls().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CursorIgnoreControls().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CursorIgnoreControls, a, b2);
      }
      static $() {
        return ["CursorIgnoreControls|1 hierarchical_enabled 8|2 ignore_symlinks 8"];
      }
    };
    AllowedMCPServer = class _AllowedMCPServer extends __protoMessage3116 {
      constructor(data) {
        super();
        this.networkAllowlist = [];
        this.toolAllowlist = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AllowedMCPServer().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AllowedMCPServer().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AllowedMCPServer().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AllowedMCPServer, a, b2);
      }
      static $() {
        return ["AllowedMCPServer|1 command 9?|2 server_url 9?|3 name 9?|4 network_allowlist 9*|5 tool_allowlist 9*|6 network_mode 9?|7 tool_allowlist_mode 9?|8 builtin_server 9?|9 is_derived 8?"];
      }
    };
    AllowedMCPConfiguration = class _AllowedMCPConfiguration extends __protoMessage3116 {
      constructor(data) {
        super();
        this.allowedMcpServers = [];
        this.deniedMcpServers = [];
        this.builtinMcpServers = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AllowedMCPConfiguration().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AllowedMCPConfiguration().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AllowedMCPConfiguration().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AllowedMCPConfiguration, a, b2);
      }
      static $() {
        return ["AllowedMCPConfiguration|1 disable_all 8?|2 allowed_mcp_servers #0*|3 require_mcp_servers_in_team_network_allowlist 8?|4 allow_user_override_mcp_servers 8?|10 denied_mcp_servers #0*|11 enable_cursor_cloud_mcp 8?|12 builtin_mcp_servers #0*", AllowedMCPServer];
      }
    };
    FirstPartyPluginConfiguration = class _FirstPartyPluginConfiguration extends __protoMessage3116 {
      constructor(data) {
        super();
        this.mode = FirstPartyPluginMode.UNSPECIFIED;
        this.allowedPluginIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FirstPartyPluginConfiguration().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FirstPartyPluginConfiguration().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FirstPartyPluginConfiguration().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FirstPartyPluginConfiguration, a, b2);
      }
      static $() {
        return ["FirstPartyPluginConfiguration|1 mode #0|2 allowed_plugin_ids 9*", FirstPartyPluginMode];
      }
    };
    PullRequestPreferences = class _PullRequestPreferences extends __protoMessage3116 {
      constructor(data) {
        super();
        this.prReviewOpenDestination = PrReviewOpenDestinationMode.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PullRequestPreferences().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PullRequestPreferences().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PullRequestPreferences().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PullRequestPreferences, a, b2);
      }
      static $() {
        return ["PullRequestPreferences|1 pr_review_open_destination #0", PrReviewOpenDestinationMode];
      }
    };
    GetRepoSourcePreferenceRequest = class _GetRepoSourcePreferenceRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetRepoSourcePreferenceRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetRepoSourcePreferenceRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetRepoSourcePreferenceRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetRepoSourcePreferenceRequest, a, b2);
      }
      static $() {
        return ["GetRepoSourcePreferenceRequest|1 team_id 5?"];
      }
    };
    GetRepoSourcePreferenceResponse = class _GetRepoSourcePreferenceResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.userPreference = PreferredRepoSourceMode.UNSPECIFIED;
        this.teamPreference = PreferredRepoSourceMode.UNSPECIFIED;
        this.effectivePreference = PreferredRepoSourceMode.UNSPECIFIED;
        this.canConfigure = false;
        this.originReposEnabled = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetRepoSourcePreferenceResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetRepoSourcePreferenceResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetRepoSourcePreferenceResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetRepoSourcePreferenceResponse, a, b2);
      }
      static $() {
        return ["GetRepoSourcePreferenceResponse|1 user_preference #0|2 team_preference #0|3 effective_preference #0|4 can_configure 8|5 origin_repos_enabled 8", PreferredRepoSourceMode];
      }
    };
    UpdateUserRepoSourcePreferenceRequest = class _UpdateUserRepoSourcePreferenceRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.preference = PreferredRepoSourceMode.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateUserRepoSourcePreferenceRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateUserRepoSourcePreferenceRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateUserRepoSourcePreferenceRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateUserRepoSourcePreferenceRequest, a, b2);
      }
      static $() {
        return ["UpdateUserRepoSourcePreferenceRequest|1 preference #0", PreferredRepoSourceMode];
      }
    };
    UpdateUserRepoSourcePreferenceResponse = class _UpdateUserRepoSourcePreferenceResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateUserRepoSourcePreferenceResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateUserRepoSourcePreferenceResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateUserRepoSourcePreferenceResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateUserRepoSourcePreferenceResponse, a, b2);
      }
      static $() {
        return ["UpdateUserRepoSourcePreferenceResponse"];
      }
    };
    UpdateTeamRepoSourcePreferenceRequest = class _UpdateTeamRepoSourcePreferenceRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.preference = PreferredRepoSourceMode.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamRepoSourcePreferenceRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamRepoSourcePreferenceRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamRepoSourcePreferenceRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamRepoSourcePreferenceRequest, a, b2);
      }
      static $() {
        return ["UpdateTeamRepoSourcePreferenceRequest|1 team_id 5|2 preference #0", PreferredRepoSourceMode];
      }
    };
    UpdateTeamRepoSourcePreferenceResponse = class _UpdateTeamRepoSourcePreferenceResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamRepoSourcePreferenceResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamRepoSourcePreferenceResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamRepoSourcePreferenceResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamRepoSourcePreferenceResponse, a, b2);
      }
      static $() {
        return ["UpdateTeamRepoSourcePreferenceResponse"];
      }
    };
    ResolvePrCreationForgeRequest = class _ResolvePrCreationForgeRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.repoUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ResolvePrCreationForgeRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ResolvePrCreationForgeRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ResolvePrCreationForgeRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ResolvePrCreationForgeRequest, a, b2);
      }
      static $() {
        return ["ResolvePrCreationForgeRequest|1 repo_url 9|2 team_id 5?"];
      }
    };
    ResolvePrCreationForgeResponse = class _ResolvePrCreationForgeResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.forge = ResolvePrCreationForgeResponse_PrCreationForge.UNSPECIFIED;
        this.repoUrl = "";
        this.switched = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ResolvePrCreationForgeResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ResolvePrCreationForgeResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ResolvePrCreationForgeResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ResolvePrCreationForgeResponse, a, b2);
      }
      static $() {
        return ["ResolvePrCreationForgeResponse|1 forge #0|2 repo_url 9|3 switched 8", ResolvePrCreationForgeResponse_PrCreationForge];
      }
    };
    ResolvePrCreationForgeResponse_PrCreationForge = enumType2(proto3, __protoPackage120, "ResolvePrCreationForgeResponse.PrCreationForge", [[0, "UNSPECIFIED"], [1, "GITHUB"], [2, "ORIGIN"]], 1);
    BackgroundAgentSettings = class _BackgroundAgentSettings extends __protoMessage3116 {
      constructor(data) {
        super();
        this.allowlist = [];
        this.allowlistConfig = AllowlistConfig.UNSPECIFIED;
        this.teamFollowupEnabled = false;
        this.autoCreatePr = AutoCreatePrMode.UNSPECIFIED;
        this.prReviewOpenDestination = PrReviewOpenDestinationMode.UNSPECIFIED;
        this.githubArtifactPosting = GithubArtifactPostingMode.UNSPECIFIED;
        this.egressProtectionMode = CloudAgentEgressProtectionMode.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BackgroundAgentSettings().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BackgroundAgentSettings().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BackgroundAgentSettings().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundAgentSettings, a, b2);
      }
      static $() {
        return ["BackgroundAgentSettings|1 allowlist 9*|2 allowlist_config #0|3 team_followup_enabled 8|4 auto_create_pr #1|5 pr_review_open_destination #2|6 require_private_workers 8?|7 github_artifact_posting #3|8 team_followup_enabled_v2 #4?|9 enable_long_running_agent_mode 8?|10 egress_protection_mode #5|11 lock_egress_protection_mode 8?|12 enable_cloud_agent_testing 8?|13 restrict_team_secrets_to_admins 8?|14 enable_automations 8?|15 allow_vm_sharing 8?|16 allow_private_workers 8?|17 public_artifact_sharing #6?|18 ci_failure_followup_enabled 8?|19 data_retention #7|20 restrict_team_environment_writes_to_admins 8?|21 allow_remote_control 8?|22 allow_private_worker_github_token_mint 8?|23 allow_private_worker_secret_sync 8?|24 disable_cloud_agents_in_sand 8?|25 automation_default_visibility #8?|26 auto_allow_project_placements 8?", AllowlistConfig, AutoCreatePrMode, PrReviewOpenDestinationMode, GithubArtifactPostingMode, TeamFollowupEnabledMode, CloudAgentEgressProtectionMode, PublicArtifactSharingMode, DataRetentionPolicy, AutomationDefaultVisibility];
      }
    };
    DataRetentionPolicy = class _DataRetentionPolicy extends __protoMessage3116 {
      constructor(data) {
        super();
        this.kind = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DataRetentionPolicy().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DataRetentionPolicy().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DataRetentionPolicy().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DataRetentionPolicy, a, b2);
      }
      static $() {
        return ["DataRetentionPolicy|1 indefinite #0 kind|2 limited #1 kind", DataRetentionPolicy_Indefinite, DataRetentionPolicy_Limited];
      }
    };
    DataRetentionPolicy_Indefinite = class _DataRetentionPolicy_Indefinite extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DataRetentionPolicy_Indefinite().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DataRetentionPolicy_Indefinite().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DataRetentionPolicy_Indefinite().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DataRetentionPolicy_Indefinite, a, b2);
      }
      static $() {
        return ["DataRetentionPolicy.Indefinite"];
      }
    };
    DataRetentionPolicy_Limited = class _DataRetentionPolicy_Limited extends __protoMessage3116 {
      constructor(data) {
        super();
        this.hours = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DataRetentionPolicy_Limited().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DataRetentionPolicy_Limited().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DataRetentionPolicy_Limited().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DataRetentionPolicy_Limited, a, b2);
      }
      static $() {
        return ["DataRetentionPolicy.Limited|1 hours 13"];
      }
    };
    CliSettings = class _CliSettings extends __protoMessage3116 {
      constructor(data) {
        super();
        this.allowlist = [];
        this.allowlistConfig = AllowlistConfig.UNSPECIFIED;
        this.disableHeadless = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CliSettings().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CliSettings().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CliSettings().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CliSettings, a, b2);
      }
      static $() {
        return ["CliSettings|1 allowlist 9*|2 allowlist_config #0|3 disable_headless 8", AllowlistConfig];
      }
    };
    BrowserAccessControl = class _BrowserAccessControl extends __protoMessage3116 {
      constructor(data) {
        super();
        this.allowlist = [];
        this.allowlistConfig = AllowlistConfig.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BrowserAccessControl().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BrowserAccessControl().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BrowserAccessControl().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BrowserAccessControl, a, b2);
      }
      static $() {
        return ["BrowserAccessControl|1 allowlist 9*|2 allowlist_config #0", AllowlistConfig];
      }
    };
    BrowserSettings = class _BrowserSettings extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BrowserSettings().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BrowserSettings().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BrowserSettings().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BrowserSettings, a, b2);
      }
      static $() {
        return ["BrowserSettings|1 access_control #0", BrowserAccessControl];
      }
    };
    MCPControls = class _MCPControls extends __protoMessage3116 {
      constructor(data) {
        super();
        this.enabled = false;
        this.allowedTools = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _MCPControls().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _MCPControls().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _MCPControls().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MCPControls, a, b2);
      }
      static $() {
        return ["MCPControls|1 enabled 8|2 allowed_tools 9*"];
      }
    };
    AutoRunSandboxingControls = class _AutoRunSandboxingControls extends __protoMessage3116 {
      constructor(data) {
        super();
        this.sandboxing = SandboxingMode.UNSPECIFIED;
        this.sandboxNetworking = NetworkingMode.UNSPECIFIED;
        this.sandboxGit = GitMode.UNSPECIFIED;
        this.sandboxReadBoundary = SandboxReadBoundaryMode.UNSPECIFIED;
        this.sandboxReadAllowlistPaths = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AutoRunSandboxingControls().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AutoRunSandboxingControls().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AutoRunSandboxingControls().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AutoRunSandboxingControls, a, b2);
      }
      static $() {
        return ["AutoRunSandboxingControls|1 sandboxing #0|2 sandbox_networking #1|3 sandbox_git #2|4 sandbox_read_boundary #3|5 sandbox_read_allowlist_paths 9*|6 allow_user_override_sandbox_read_allowlist 8?", SandboxingMode, NetworkingMode, GitMode, SandboxReadBoundaryMode];
      }
    };
    PromptDeeplinkControls = class _PromptDeeplinkControls extends __protoMessage3116 {
      constructor(data) {
        super();
        this.enabled = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PromptDeeplinkControls().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PromptDeeplinkControls().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PromptDeeplinkControls().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PromptDeeplinkControls, a, b2);
      }
      static $() {
        return ["PromptDeeplinkControls|1 enabled 8"];
      }
    };
    CommandDeeplinkControls = class _CommandDeeplinkControls extends __protoMessage3116 {
      constructor(data) {
        super();
        this.enabled = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CommandDeeplinkControls().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CommandDeeplinkControls().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CommandDeeplinkControls().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CommandDeeplinkControls, a, b2);
      }
      static $() {
        return ["CommandDeeplinkControls|1 enabled 8"];
      }
    };
    DeeplinkControls = class _DeeplinkControls extends __protoMessage3116 {
      constructor(data) {
        super();
        this.enabled = false;
        this.allowPublicDeeplinks = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeeplinkControls().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeeplinkControls().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeeplinkControls().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeeplinkControls, a, b2);
      }
      static $() {
        return ["DeeplinkControls|1 enabled 8|2 allow_public_deeplinks 8"];
      }
    };
    GithubIntegrationSettings = class _GithubIntegrationSettings extends __protoMessage3116 {
      constructor(data) {
        super();
        this.hidden = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GithubIntegrationSettings().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GithubIntegrationSettings().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GithubIntegrationSettings().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GithubIntegrationSettings, a, b2);
      }
      static $() {
        return ["GithubIntegrationSettings|1 hidden 8"];
      }
    };
    GitlabIntegrationSettings = class _GitlabIntegrationSettings extends __protoMessage3116 {
      constructor(data) {
        super();
        this.hidden = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GitlabIntegrationSettings().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GitlabIntegrationSettings().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GitlabIntegrationSettings().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GitlabIntegrationSettings, a, b2);
      }
      static $() {
        return ["GitlabIntegrationSettings|1 hidden 8"];
      }
    };
    BitbucketIntegrationSettings = class _BitbucketIntegrationSettings extends __protoMessage3116 {
      constructor(data) {
        super();
        this.hidden = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BitbucketIntegrationSettings().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BitbucketIntegrationSettings().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BitbucketIntegrationSettings().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BitbucketIntegrationSettings, a, b2);
      }
      static $() {
        return ["BitbucketIntegrationSettings|1 hidden 8"];
      }
    };
    SlackIntegrationSettings = class _SlackIntegrationSettings extends __protoMessage3116 {
      constructor(data) {
        super();
        this.hidden = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SlackIntegrationSettings().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SlackIntegrationSettings().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SlackIntegrationSettings().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SlackIntegrationSettings, a, b2);
      }
      static $() {
        return ["SlackIntegrationSettings|1 hidden 8"];
      }
    };
    LinearIntegrationSettings = class _LinearIntegrationSettings extends __protoMessage3116 {
      constructor(data) {
        super();
        this.hidden = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _LinearIntegrationSettings().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _LinearIntegrationSettings().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _LinearIntegrationSettings().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LinearIntegrationSettings, a, b2);
      }
      static $() {
        return ["LinearIntegrationSettings|1 hidden 8"];
      }
    };
    JiraIntegrationSettings = class _JiraIntegrationSettings extends __protoMessage3116 {
      constructor(data) {
        super();
        this.hidden = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _JiraIntegrationSettings().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _JiraIntegrationSettings().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _JiraIntegrationSettings().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_JiraIntegrationSettings, a, b2);
      }
      static $() {
        return ["JiraIntegrationSettings|1 hidden 8"];
      }
    };