InboundIpAllowlistEntry = class _InboundIpAllowlistEntry extends __protoMessage3116 {
      constructor(data) {
        super();
        this.cidr = "";
        this.description = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InboundIpAllowlistEntry().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InboundIpAllowlistEntry().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InboundIpAllowlistEntry().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InboundIpAllowlistEntry, a, b2);
      }
      static $() {
        return ["InboundIpAllowlistEntry|1 cidr 9|2 description 9|3 enabled 8?"];
      }
    };
    InboundIpAllowlist = class _InboundIpAllowlist extends __protoMessage3116 {
      constructor(data) {
        super();
        this.enabled = false;
        this.entries = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InboundIpAllowlist().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InboundIpAllowlist().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InboundIpAllowlist().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InboundIpAllowlist, a, b2);
      }
      static $() {
        return ["InboundIpAllowlist|1 enabled 8|2 entries #0*", InboundIpAllowlistEntry];
      }
    };
    GetTeamAdminSettingsResponse = class _GetTeamAdminSettingsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.allowedModels = [];
        this.blockedModels = [];
        this.dotCursorProtection = false;
        this.browserOriginAllowlist = [];
        this.networkDenylist = [];
        this.networkAllowlist = [];
        this.cloudAgentEgressAllowlist = [];
        this.remotePermissionsFilePaths = [];
        this.localPermissionsFilePath = [];
        this.sandGroupAccessMode = SandGroupAccessMode.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamAdminSettingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamAdminSettingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamAdminSettingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamAdminSettingsResponse, a, b2);
      }
      static $() {
        return ["GetTeamAdminSettingsResponse|1 allowed_models 9*|2 blocked_models 9*|3 auto_run_controls #0|4 cursor_ignore_controls #1|5 dot_cursor_protection 8|6 allowed_mcp_configuration #2?|7 background_agent_settings #3?|8 cli_settings #4?|9 mcp_controls #5?|10 prompt_deeplink_controls #6?|11 command_deeplink_controls #7?|12 deeplink_controls #8?|13 github_integration_settings #9?|14 slack_integration_settings #10?|15 linear_integration_settings #11?|16 workspace_trust_controls #12?|17 gitlab_integration_settings #13?|18 browser_features 8?|23 browser_origin_allowlist 9*|19 byok_disabled 8?|20 dashboard_analytics_requires_admin 8?|21 shared_conversation_settings #14?|22 allowed_extensions 9?|24 disable_conversation_insights 8?|25 cursor_blame_settings #15?|26 network_denylist 9*|27 network_allowlist 9*|28 extension_signing_settings #16?|29 enforce_invite_domain_on_accept 8?|30 first_party_plugin_configuration #17?|31 attribution_controls #18?|32 allow_third_party_plugin_imports 8?|44 allow_user_local_plugin_imports 8?|33 glass_settings #19?|34 new_chat_model_reset_settings #20?|35 model_allowlist #21?|36 jira_integration_settings #22?|37 pull_request_preferences #23?|38 browser_settings #24?|39 cloud_agent_egress_allowlist 9*|40 mirror_sandbox_allowlist_for_egress 8?|49 auto_review #25|60 local_tool_controls #26?|64 sand_network_controls #27?|61 sand_action_audit_settings #28?|41 remote_permissions_file_path 9?|46 remote_permissions_file_paths 9*|45 local_permissions_file_path 9*|47 permissions_file_overrides_auto_run 8?|42 shared_canvas_settings #29?|43 invite_link_max_ttl_seconds 5?|48 extension_install_cooldown_settings #30?|50 public_profile_settings #31?|51 bitbucket_integration_settings #32?|52 marketplace_leaderboard_disabled 8?|53 new_chat_nudge_all_to_smart_auto 8?|54 models_auto_only 8?|55 new_chat_nudge_all_to_smart_auto_optimize_for 9?|56 restrict_invites_to_admins 8?|57 viewer_can_invite_members 8?|58 enforce_hooks_readiness 8?|59 llm_gateway #33?|62 sand_onboarding #34?|63 origin_disabled 8?|65 user_agent_store_skills_sync_settings #35?|66 auto_review_run_mode_reset #36|67 enterprise_grok_bot_trial_available 8?|68 sand_group_access_mode #37|69 sand_auto_review_controls #38?|71 remote_control_v2_policy #39|72 sand_local_egress_controls #40?|73 inbound_ip_allowlist #41?|74 projects_settings #42?|75 allow_skills_cli_installs 8?|76 grok_bot_agent_email_controls #43?|77 sand_box_sudo_controls #44?|78 sand_box_restart #45?|79 origin_allow_public_repos 8?|80 cloud_agent_group_access_mode #46?|81 allow_unlisted_plugins_and_mcp_servers 8?|82 team_list_enforced 8?|83 grok_bot_secret_forwarding_controls #47?|84 grok_bot_meetings_controls #48?|85 team_list_available 8?|86 grok_bot_pages_sharing_controls #49?", AutoRunControls, CursorIgnoreControls, AllowedMCPConfiguration, BackgroundAgentSettings, CliSettings, MCPControls, PromptDeeplinkControls, CommandDeeplinkControls, DeeplinkControls, GithubIntegrationSettings, SlackIntegrationSettings, LinearIntegrationSettings, WorkspaceTrustControls, GitlabIntegrationSettings, SharedConversationSettings, CursorBlameSettings, ExtensionSigningSettings, FirstPartyPluginConfiguration, AttributionControls, GlassSettings, TeamAdminNewChatModelResetSettings, ModelAllowlist, JiraIntegrationSettings, PullRequestPreferences, BrowserSettings, AutoReviewInstructions, LocalToolControls, SandNetworkControls, SandActionAuditSettings, SharedCanvasSettings, ExtensionInstallCooldownSettings, PublicProfileSettings, BitbucketIntegrationSettings, LlmGatewaySettings, SandOnboardingState, UserAgentStoreSkillsSyncSettings, AutoReviewRunModeReset, SandGroupAccessMode, SandAutoReviewControls, RemoteControlV2Policy, SandLocalEgressControls, InboundIpAllowlist, ProjectsSettings, GrokBotAgentEmailControls, SandBoxSudoControls, SandBoxRestart, CloudAgentGroupAccessMode, GrokBotSecretForwardingControls, GrokBotMeetingsControls, GrokBotPagesSharingControls];
      }
    };
    SandBoxRestart = class _SandBoxRestart extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SandBoxRestart().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SandBoxRestart().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SandBoxRestart().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SandBoxRestart, a, b2);
      }
      static $() {
        return ["SandBoxRestart|1 required_at_ms 3?"];
      }
    };
    SandBoxSudoControls = class _SandBoxSudoControls extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SandBoxSudoControls().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SandBoxSudoControls().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SandBoxSudoControls().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SandBoxSudoControls, a, b2);
      }
      static $() {
        return ["SandBoxSudoControls|1 disallowed 8?"];
      }
    };
    GrokBotAgentEmailControls = class _GrokBotAgentEmailControls extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GrokBotAgentEmailControls().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GrokBotAgentEmailControls().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GrokBotAgentEmailControls().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GrokBotAgentEmailControls, a, b2);
      }
      static $() {
        return ["GrokBotAgentEmailControls|1 allowed 8?"];
      }
    };
    GrokBotSecretForwardingControls = class _GrokBotSecretForwardingControls extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GrokBotSecretForwardingControls().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GrokBotSecretForwardingControls().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GrokBotSecretForwardingControls().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GrokBotSecretForwardingControls, a, b2);
      }
      static $() {
        return ["GrokBotSecretForwardingControls|1 allowed 8?"];
      }
    };
    GrokBotMeetingsControls = class _GrokBotMeetingsControls extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GrokBotMeetingsControls().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GrokBotMeetingsControls().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GrokBotMeetingsControls().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GrokBotMeetingsControls, a, b2);
      }
      static $() {
        return ["GrokBotMeetingsControls|1 allowed 8?"];
      }
    };
    GrokBotPagesSharingControls = class _GrokBotPagesSharingControls extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GrokBotPagesSharingControls().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GrokBotPagesSharingControls().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GrokBotPagesSharingControls().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GrokBotPagesSharingControls, a, b2);
      }
      static $() {
        return ["GrokBotPagesSharingControls|1 team_sharing_allowed 8?"];
      }
    };
    SandOnboardingState = class _SandOnboardingState extends __protoMessage3116 {
      constructor(data) {
        super();
        this.completed = false;
        this.seen = false;
        this.checkedSetupChecklistItems = [];
        this.skippedSetupChecklistItems = [];
        this.hasEverCompleted = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SandOnboardingState().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SandOnboardingState().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SandOnboardingState().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SandOnboardingState, a, b2);
      }
      static $() {
        return ["SandOnboardingState|1 completed 8|2 seen 8|3 checked_setup_checklist_items 9*|4 skipped_setup_checklist_items 9*|5 has_ever_completed 8"];
      }
    };
    GetBaseTeamAdminSettingsRequest = class _GetBaseTeamAdminSettingsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetBaseTeamAdminSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetBaseTeamAdminSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetBaseTeamAdminSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBaseTeamAdminSettingsRequest, a, b2);
      }
      static $() {
        return ["GetBaseTeamAdminSettingsRequest|1 team_id 5"];
      }
    };
    UpdateTeamAdminSettingsRequest = class _UpdateTeamAdminSettingsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.allowedModels = [];
        this.blockedModels = [];
        this.dotCursorProtection = false;
        this.browserOriginAllowlist = [];
        this.networkDenylist = [];
        this.networkAllowlist = [];
        this.firstPartyWindowDecisionMcids = [];
        this.cloudAgentEgressAllowlist = [];
        this.remotePermissionsFilePaths = [];
        this.localPermissionsFilePath = [];
        this.sandGroupAccessEnabledGroupIds = [];
        this.cloudAgentGroupAccessEnabledGroupIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamAdminSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamAdminSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamAdminSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamAdminSettingsRequest, a, b2);
      }
      static $() {
        return ["UpdateTeamAdminSettingsRequest|1 team_id 5|2 allowed_models 9*|3 blocked_models 9*|4 auto_run_controls #0|5 cursor_ignore_controls #1|6 dot_cursor_protection 8|7 allowed_mcp_configuration #2?|8 background_agent_settings #3?|9 cli_settings #4?|10 mcp_controls #5?|11 prompt_deeplink_controls #6?|12 command_deeplink_controls #7?|13 deeplink_controls #8?|14 github_integration_settings #9?|15 slack_integration_settings #10?|16 linear_integration_settings #11?|17 workspace_trust_controls #12?|18 gitlab_integration_settings #13?|19 browser_features 8?|24 browser_origin_allowlist 9*|20 byok_disabled 8?|21 dashboard_analytics_requires_admin 8?|22 shared_conversation_settings #14?|23 allowed_extensions 9?|25 disable_conversation_insights 8?|26 cursor_blame_settings #15?|27 network_denylist 9*|28 network_allowlist 9*|29 extension_signing_settings #16?|30 enforce_invite_domain_on_accept 8?|31 first_party_plugin_configuration #17?|32 attribution_controls #18?|33 allow_third_party_plugin_imports 8?|44 allow_user_local_plugin_imports 8?|34 glass_settings #19?|59 local_tool_controls #20?|60 sand_action_audit_settings #21?|35 new_chat_model_reset_settings #22?|36 model_allowlist #23?|76 first_party_window_decision_mcids 9*|37 jira_integration_settings #24?|38 pull_request_preferences #25?|39 browser_settings #26?|40 cloud_agent_egress_allowlist 9*|41 mirror_sandbox_allowlist_for_egress 8?|49 auto_review #27|42 remote_permissions_file_path 9?|46 remote_permissions_file_paths 9*|45 local_permissions_file_path 9*|47 permissions_file_overrides_auto_run 8?|57 update_permissions_file_paths 8?|43 shared_canvas_settings #28?|48 extension_install_cooldown_settings #29?|50 public_profile_settings #30?|51 bitbucket_integration_settings #31?|52 marketplace_leaderboard_disabled 8?|53 new_chat_nudge_all_to_smart_auto 8?|54 models_auto_only 8?|55 new_chat_nudge_all_to_smart_auto_optimize_for 9?|56 enforce_hooks_readiness 8?|58 llm_gateway #32?|63 origin_disabled 8?|64 user_agent_store_skills_sync_settings #33?|65 sand_group_access_mode #34?|66 sand_group_access_enabled_group_ids 3*|67 update_sand_group_access_groups 8?|69 sand_auto_review_controls #35?|74 projects_settings #36?|75 allow_skills_cli_installs 8?|79 cloud_agent_group_access_mode #37?|80 cloud_agent_group_access_enabled_group_ids 3*|81 update_cloud_agent_group_access_groups 8?|82 allow_unlisted_plugins_and_mcp_servers 8?", AutoRunControls, CursorIgnoreControls, AllowedMCPConfiguration, BackgroundAgentSettings, CliSettings, MCPControls, PromptDeeplinkControls, CommandDeeplinkControls, DeeplinkControls, GithubIntegrationSettings, SlackIntegrationSettings, LinearIntegrationSettings, WorkspaceTrustControls, GitlabIntegrationSettings, SharedConversationSettings, CursorBlameSettings, ExtensionSigningSettings, FirstPartyPluginConfiguration, AttributionControls, GlassSettings, LocalToolControls, SandActionAuditSettings, TeamAdminNewChatModelResetSettings, ModelAllowlist, JiraIntegrationSettings, PullRequestPreferences, BrowserSettings, AutoReviewInstructions, SharedCanvasSettings, ExtensionInstallCooldownSettings, PublicProfileSettings, BitbucketIntegrationSettings, LlmGatewaySettings, UserAgentStoreSkillsSyncSettings, SandGroupAccessMode, SandAutoReviewControls, ProjectsSettings, CloudAgentGroupAccessMode];
      }
    };
    UpdateTeamAdminSettingsResponse = class _UpdateTeamAdminSettingsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamAdminSettingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamAdminSettingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamAdminSettingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamAdminSettingsResponse, a, b2);
      }
      static $() {
        return ["UpdateTeamAdminSettingsResponse"];
      }
    };
    UpdateTeamInviteLinkTTLSettingRequest = class _UpdateTeamInviteLinkTTLSettingRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.inviteLinkMaxTtlSeconds = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamInviteLinkTTLSettingRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamInviteLinkTTLSettingRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamInviteLinkTTLSettingRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamInviteLinkTTLSettingRequest, a, b2);
      }
      static $() {
        return ["UpdateTeamInviteLinkTTLSettingRequest|1 team_id 5|2 invite_link_max_ttl_seconds 5"];
      }
    };
    UpdateTeamInviteLinkTTLSettingResponse = class _UpdateTeamInviteLinkTTLSettingResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamInviteLinkTTLSettingResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamInviteLinkTTLSettingResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamInviteLinkTTLSettingResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamInviteLinkTTLSettingResponse, a, b2);
      }
      static $() {
        return ["UpdateTeamInviteLinkTTLSettingResponse"];
      }
    };
    UpdateTeamMemberInviteSettingRequest = class _UpdateTeamMemberInviteSettingRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.restrictInvitesToAdmins = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamMemberInviteSettingRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamMemberInviteSettingRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamMemberInviteSettingRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamMemberInviteSettingRequest, a, b2);
      }
      static $() {
        return ["UpdateTeamMemberInviteSettingRequest|1 team_id 5|2 restrict_invites_to_admins 8"];
      }
    };
    UpdateTeamMemberInviteSettingResponse = class _UpdateTeamMemberInviteSettingResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamMemberInviteSettingResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamMemberInviteSettingResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamMemberInviteSettingResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamMemberInviteSettingResponse, a, b2);
      }
      static $() {
        return ["UpdateTeamMemberInviteSettingResponse"];
      }
    };
    UpdateTeamDefaultMemberBillingTierRequest = class _UpdateTeamDefaultMemberBillingTierRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamDefaultMemberBillingTierRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamDefaultMemberBillingTierRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamDefaultMemberBillingTierRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamDefaultMemberBillingTierRequest, a, b2);
      }
      static $() {
        return ["UpdateTeamDefaultMemberBillingTierRequest|1 team_id 5|2 billing_tier #0?", TeamMemberBillingTier];
      }
    };
    UpdateTeamDefaultMemberBillingTierResponse = class _UpdateTeamDefaultMemberBillingTierResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamDefaultMemberBillingTierResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamDefaultMemberBillingTierResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamDefaultMemberBillingTierResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamDefaultMemberBillingTierResponse, a, b2);
      }
      static $() {
        return ["UpdateTeamDefaultMemberBillingTierResponse"];
      }
    };
    UpdateTeamSandOnboardingCompletedRequest = class _UpdateTeamSandOnboardingCompletedRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.completed = false;
        this.source = SandOnboardingCompletionSource.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamSandOnboardingCompletedRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamSandOnboardingCompletedRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamSandOnboardingCompletedRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamSandOnboardingCompletedRequest, a, b2);
      }
      static $() {
        return ["UpdateTeamSandOnboardingCompletedRequest|1 team_id 5|2 completed 8|3 source #0", SandOnboardingCompletionSource];
      }
    };
    UpdateTeamSandOnboardingCompletedResponse = class _UpdateTeamSandOnboardingCompletedResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamSandOnboardingCompletedResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamSandOnboardingCompletedResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamSandOnboardingCompletedResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamSandOnboardingCompletedResponse, a, b2);
      }
      static $() {
        return ["UpdateTeamSandOnboardingCompletedResponse"];
      }
    };
    UpdateTeamSandSetupChecklistItemRequest = class _UpdateTeamSandSetupChecklistItemRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.itemId = "";
        this.state = SandSetupChecklistItemState.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamSandSetupChecklistItemRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamSandSetupChecklistItemRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamSandSetupChecklistItemRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamSandSetupChecklistItemRequest, a, b2);
      }
      static $() {
        return ["UpdateTeamSandSetupChecklistItemRequest|1 team_id 5|2 item_id 9|3 state #0", SandSetupChecklistItemState];
      }
    };
    UpdateTeamSandSetupChecklistItemResponse = class _UpdateTeamSandSetupChecklistItemResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamSandSetupChecklistItemResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamSandSetupChecklistItemResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamSandSetupChecklistItemResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamSandSetupChecklistItemResponse, a, b2);
      }
      static $() {
        return ["UpdateTeamSandSetupChecklistItemResponse"];
      }
    };
    MarkTeamSandOnboardingSeenRequest = class _MarkTeamSandOnboardingSeenRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _MarkTeamSandOnboardingSeenRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _MarkTeamSandOnboardingSeenRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _MarkTeamSandOnboardingSeenRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MarkTeamSandOnboardingSeenRequest, a, b2);
      }
      static $() {
        return ["MarkTeamSandOnboardingSeenRequest|1 team_id 5"];
      }
    };
    MarkTeamSandOnboardingSeenResponse = class _MarkTeamSandOnboardingSeenResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _MarkTeamSandOnboardingSeenResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _MarkTeamSandOnboardingSeenResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _MarkTeamSandOnboardingSeenResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MarkTeamSandOnboardingSeenResponse, a, b2);
      }
      static $() {
        return ["MarkTeamSandOnboardingSeenResponse"];
      }
    };
    GetTeamGrokBotEligibleUserIdsRequest = class _GetTeamGrokBotEligibleUserIdsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamGrokBotEligibleUserIdsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamGrokBotEligibleUserIdsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamGrokBotEligibleUserIdsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamGrokBotEligibleUserIdsRequest, a, b2);
      }
      static $() {
        return ["GetTeamGrokBotEligibleUserIdsRequest|1 team_id 5"];
      }
    };
    GetTeamGrokBotEligibleUserIdsResponse = class _GetTeamGrokBotEligibleUserIdsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.userIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamGrokBotEligibleUserIdsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamGrokBotEligibleUserIdsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamGrokBotEligibleUserIdsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamGrokBotEligibleUserIdsResponse, a, b2);
      }
      static $() {
        return ["GetTeamGrokBotEligibleUserIdsResponse|1 user_ids 5*"];
      }
    };
    SendTeamSandOnboardingInvitesRequest = class _SendTeamSandOnboardingInvitesRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.userIds = [];
        this.groupPublicIds = [];
        this.directoryGroupIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SendTeamSandOnboardingInvitesRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SendTeamSandOnboardingInvitesRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SendTeamSandOnboardingInvitesRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SendTeamSandOnboardingInvitesRequest, a, b2);
      }
      static $() {
        return ["SendTeamSandOnboardingInvitesRequest|1 team_id 5|2 user_ids 5*|3 group_public_ids 9*|4 directory_group_ids 5*"];
      }
    };
    SendTeamSandOnboardingInvitesResponse = class _SendTeamSandOnboardingInvitesResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.sentCount = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SendTeamSandOnboardingInvitesResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SendTeamSandOnboardingInvitesResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SendTeamSandOnboardingInvitesResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SendTeamSandOnboardingInvitesResponse, a, b2);
      }
      static $() {
        return ["SendTeamSandOnboardingInvitesResponse|1 sent_count 5"];
      }
    };
    CreateTeamFreeTrialCodeRequest = class _CreateTeamFreeTrialCodeRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateTeamFreeTrialCodeRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateTeamFreeTrialCodeRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateTeamFreeTrialCodeRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateTeamFreeTrialCodeRequest, a, b2);
      }
      static $() {
        return ["CreateTeamFreeTrialCodeRequest|1 trial_type #0?|2 code_purpose #1?|3 mint_actor 9?", TrialType, FreeTrialCodePurpose];
      }
    };
    CreateTeamFreeTrialCodeResponse = class _CreateTeamFreeTrialCodeResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.code = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateTeamFreeTrialCodeResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateTeamFreeTrialCodeResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateTeamFreeTrialCodeResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateTeamFreeTrialCodeResponse, a, b2);
      }
      static $() {
        return ["CreateTeamFreeTrialCodeResponse|1 code 9"];
      }
    };
    SetTrialSpendLimitOverrideInternalRequest = class _SetTrialSpendLimitOverrideInternalRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetTrialSpendLimitOverrideInternalRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetTrialSpendLimitOverrideInternalRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetTrialSpendLimitOverrideInternalRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetTrialSpendLimitOverrideInternalRequest, a, b2);
      }
      static $() {
        return ["SetTrialSpendLimitOverrideInternalRequest|1 team_id 5|2 override_dollars 5?|3 clear 8?|4 changed_by 9?"];
      }
    };