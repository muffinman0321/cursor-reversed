class xht extends $2 {
      constructor(t) {
        super(), this.family = "", this.discoveryUrl = "", this.adapter = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xht().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xht().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xht().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xht, t, r);
      }
      static $() {
        return ["LlmGatewayModelDiscoverySource|1 family 9|2 discovery_url 9|3 adapter 9"];
      }
    }
    class Eht extends $2 {
      constructor(t) {
        super(), this.enabled = !1, this.sources = [], this.scope = B4.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Eht().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Eht().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Eht().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Eht, t, r);
      }
      static $() {
        return ["LlmGatewayModelDiscovery|1 enabled 8|2 sources #0*|3 scope #1", xht, B4];
      }
    }
    class Rht extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Rht().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Rht().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Rht().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Rht, t, r);
      }
      static $() {
        return ["UpdateTeamLlmGatewayModelDiscoveryRequest|1 team_id 5|2 model_discovery #0", Eht];
      }
    }
    class Cht extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Cht().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Cht().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Cht().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Cht, t, r);
      }
      static $() {
        return ["UpdateTeamLlmGatewayModelDiscoveryResponse|1 model_discovery #0", Eht];
      }
    }
    class Uht extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.endpoints = {}, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Uht().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Uht().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Uht().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Uht, t, r);
      }
      static $() {
        return ["UpdateTeamLlmGatewayProviderEndpointsRequest|1 team_id 5|2 endpoints 9,9"];
      }
    }
    class Aht extends $2 {
      constructor(t) {
        super(), this.endpoints = {}, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Aht().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Aht().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Aht().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Aht, t, r);
      }
      static $() {
        return ["UpdateTeamLlmGatewayProviderEndpointsResponse|1 endpoints 9,9"];
      }
    }
    class Oht extends $2 {
      constructor(t) {
        super(), this.enabled = !1, this.endpoints = {}, this.outboundModelPrefixes = {}, this.outboundModelRewrites = {}, this.audience = "", this.canEnable = !1, this.authMode = w4.UNSPECIFIED, this.credentialSourceStrategy = S4.UNSPECIFIED, this.routingMode = J4.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Oht().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Oht().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Oht().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Oht, t, r);
      }
      static $() {
        return ["LlmGatewaySettings|1 enabled 8|2 endpoints 9,9|9 outbound_model_prefixes 9,9|10 outbound_model_rewrites 9,9|3 audience 9|4 routing #0|5 can_enable 8|6 auth_mode #1|7 team_credential_status #2|8 credential_source_strategy #3|11 model_discovery #4|12 routing_mode #5", Nht, w4, Jht, S4, Eht, J4];
      }
    }
    class Nht extends $2 {
      constructor(t) {
        super(), this.providers = {}, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Nht().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Nht().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Nht().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Nht, t, r);
      }
      static $() {
        return ["LlmGatewayRouting|1 providers 9,#0", Mht];
      }
    }
    class Mht extends $2 {
      constructor(t) {
        super(), this.enabled = !1, this.models = {}, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Mht().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Mht().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Mht().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Mht, t, r);
      }
      static $() {
        return ["LlmGatewayRoutingProviderEntry|1 enabled 8|2 models 9,#0", $ht];
      }
    }
    class $ht extends $2 {
      constructor(t) {
        super(), this.enabled = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $ht().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $ht().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $ht().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($ht, t, r);
      }
      static $() {
        return ["LlmGatewayRoutedModelEntry|1 enabled 8"];
      }
    }
    class Dht extends $2 {
      constructor(t) {
        super(), this.issuedAtMs = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Dht().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Dht().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Dht().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Dht, t, r);
      }
      static $() {
        return ["AutoReviewRunModeReset|1 issued_at_ms 3"];
      }
    }
    class Fht extends $2 {
      constructor(t) {
        super(), this.cidr = "", this.description = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Fht().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Fht().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Fht().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Fht, t, r);
      }
      static $() {
        return ["InboundIpAllowlistEntry|1 cidr 9|2 description 9|3 enabled 8?"];
      }
    }
    class Lht extends $2 {
      constructor(t) {
        super(), this.enabled = !1, this.entries = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Lht().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Lht().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Lht().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Lht, t, r);
      }
      static $() {
        return ["InboundIpAllowlist|1 enabled 8|2 entries #0*", Fht];
      }
    }
    class Ght extends $2 {
      constructor(t) {
        super(), this.allowedModels = [], this.blockedModels = [], this.dotCursorProtection = !1, this.browserOriginAllowlist = [], this.networkDenylist = [], this.networkAllowlist = [], this.cloudAgentEgressAllowlist = [], this.remotePermissionsFilePaths = [], this.localPermissionsFilePath = [], this.sandGroupAccessMode = q4.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ght().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ght().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ght().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ght, t, r);
      }
      static $() {
        return ["GetTeamAdminSettingsResponse|1 allowed_models 9*|2 blocked_models 9*|3 auto_run_controls #0|4 cursor_ignore_controls #1|5 dot_cursor_protection 8|6 allowed_mcp_configuration #2?|7 background_agent_settings #3?|8 cli_settings #4?|9 mcp_controls #5?|10 prompt_deeplink_controls #6?|11 command_deeplink_controls #7?|12 deeplink_controls #8?|13 github_integration_settings #9?|14 slack_integration_settings #10?|15 linear_integration_settings #11?|16 workspace_trust_controls #12?|17 gitlab_integration_settings #13?|18 browser_features 8?|23 browser_origin_allowlist 9*|19 byok_disabled 8?|20 dashboard_analytics_requires_admin 8?|21 shared_conversation_settings #14?|22 allowed_extensions 9?|24 disable_conversation_insights 8?|25 cursor_blame_settings #15?|26 network_denylist 9*|27 network_allowlist 9*|28 extension_signing_settings #16?|29 enforce_invite_domain_on_accept 8?|30 first_party_plugin_configuration #17?|31 attribution_controls #18?|32 allow_third_party_plugin_imports 8?|44 allow_user_local_plugin_imports 8?|33 glass_settings #19?|34 new_chat_model_reset_settings #20?|35 model_allowlist #21?|36 jira_integration_settings #22?|37 pull_request_preferences #23?|38 browser_settings #24?|39 cloud_agent_egress_allowlist 9*|40 mirror_sandbox_allowlist_for_egress 8?|49 auto_review #25|60 local_tool_controls #26?|64 sand_network_controls #27?|61 sand_action_audit_settings #28?|41 remote_permissions_file_path 9?|46 remote_permissions_file_paths 9*|45 local_permissions_file_path 9*|47 permissions_file_overrides_auto_run 8?|42 shared_canvas_settings #29?|43 invite_link_max_ttl_seconds 5?|48 extension_install_cooldown_settings #30?|50 public_profile_settings #31?|51 bitbucket_integration_settings #32?|52 marketplace_leaderboard_disabled 8?|53 new_chat_nudge_all_to_smart_auto 8?|54 models_auto_only 8?|55 new_chat_nudge_all_to_smart_auto_optimize_for 9?|56 restrict_invites_to_admins 8?|57 viewer_can_invite_members 8?|58 enforce_hooks_readiness 8?|59 llm_gateway #33?|62 sand_onboarding #34?|63 origin_disabled 8?|65 user_agent_store_skills_sync_settings #35?|66 auto_review_run_mode_reset #36|67 enterprise_grok_bot_trial_available 8?|68 sand_group_access_mode #37|69 sand_auto_review_controls #38?|71 remote_control_v2_policy #39|72 sand_local_egress_controls #40?|73 inbound_ip_allowlist #41?|74 projects_settings #42?|75 allow_skills_cli_installs 8?|76 grok_bot_agent_email_controls #43?|77 sand_box_sudo_controls #44?|78 sand_box_restart #45?|79 origin_allow_public_repos 8?|80 cloud_agent_group_access_mode #46?|81 allow_unlisted_plugins_and_mcp_servers 8?|82 team_list_enforced 8?|83 grok_bot_secret_forwarding_controls #47?|84 grok_bot_meetings_controls #48?|85 team_list_available 8?|86 grok_bot_pages_sharing_controls #49?", Oft, Mft, Dft, Xft, ept, ipt, apt, upt, cpt, lpt, fpt, ppt, gpt, mpt, _pt, Jpt, Ppt, Fft, Tpt, cht, Cpt, ght, hpt, Lft, spt, Nft, Upt, Apt, Opt, ypt, Ipt, wpt, dpt, Oht, Qht, Bpt, Dht, q4, Npt, C2, Mpt, Lht, Spt, jht, Kht, zht, b4, Vht, Hht, Wht];
      }
    }
    class zht extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zht().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zht().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zht().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zht, t, r);
      }
      static $() {
        return ["SandBoxRestart|1 required_at_ms 3?"];
      }
    }
    class Kht extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Kht().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Kht().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Kht().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Kht, t, r);
      }
      static $() {
        return ["SandBoxSudoControls|1 disallowed 8?"];
      }
    }
    class jht extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jht().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jht().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jht().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jht, t, r);
      }
      static $() {
        return ["GrokBotAgentEmailControls|1 allowed 8?"];
      }
    }
    class Vht extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Vht().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Vht().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Vht().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Vht, t, r);
      }
      static $() {
        return ["GrokBotSecretForwardingControls|1 allowed 8?"];
      }
    }
    class Hht extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Hht().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Hht().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Hht().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Hht, t, r);
      }
      static $() {
        return ["GrokBotMeetingsControls|1 allowed 8?"];
      }
    }
    class Wht extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Wht().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Wht().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Wht().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Wht, t, r);
      }
      static $() {
        return ["GrokBotPagesSharingControls|1 team_sharing_allowed 8?"];
      }
    }
    class Qht extends $2 {
      constructor(t) {
        super(), this.completed = !1, this.seen = !1, this.checkedSetupChecklistItems = [], this.skippedSetupChecklistItems = [], this.hasEverCompleted = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Qht().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Qht().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Qht().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Qht, t, r);
      }
      static $() {
        return ["SandOnboardingState|1 completed 8|2 seen 8|3 checked_setup_checklist_items 9*|4 skipped_setup_checklist_items 9*|5 has_ever_completed 8"];
      }
    }
    class Yht extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Yht().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Yht().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Yht().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Yht, t, r);
      }
      static $() {
        return ["GetBaseTeamAdminSettingsRequest|1 team_id 5"];
      }
    }
    class Xht extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.allowedModels = [], this.blockedModels = [], this.dotCursorProtection = !1, this.browserOriginAllowlist = [], this.networkDenylist = [], this.networkAllowlist = [], this.firstPartyWindowDecisionMcids = [], this.cloudAgentEgressAllowlist = [], this.remotePermissionsFilePaths = [], this.localPermissionsFilePath = [], this.sandGroupAccessEnabledGroupIds = [], this.cloudAgentGroupAccessEnabledGroupIds = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Xht().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Xht().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Xht().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Xht, t, r);
      }
      static $() {
        return ["UpdateTeamAdminSettingsRequest|1 team_id 5|2 allowed_models 9*|3 blocked_models 9*|4 auto_run_controls #0|5 cursor_ignore_controls #1|6 dot_cursor_protection 8|7 allowed_mcp_configuration #2?|8 background_agent_settings #3?|9 cli_settings #4?|10 mcp_controls #5?|11 prompt_deeplink_controls #6?|12 command_deeplink_controls #7?|13 deeplink_controls #8?|14 github_integration_settings #9?|15 slack_integration_settings #10?|16 linear_integration_settings #11?|17 workspace_trust_controls #12?|18 gitlab_integration_settings #13?|19 browser_features 8?|24 browser_origin_allowlist 9*|20 byok_disabled 8?|21 dashboard_analytics_requires_admin 8?|22 shared_conversation_settings #14?|23 allowed_extensions 9?|25 disable_conversation_insights 8?|26 cursor_blame_settings #15?|27 network_denylist 9*|28 network_allowlist 9*|29 extension_signing_settings #16?|30 enforce_invite_domain_on_accept 8?|31 first_party_plugin_configuration #17?|32 attribution_controls #18?|33 allow_third_party_plugin_imports 8?|44 allow_user_local_plugin_imports 8?|34 glass_settings #19?|59 local_tool_controls #20?|60 sand_action_audit_settings #21?|35 new_chat_model_reset_settings #22?|36 model_allowlist #23?|76 first_party_window_decision_mcids 9*|37 jira_integration_settings #24?|38 pull_request_preferences #25?|39 browser_settings #26?|40 cloud_agent_egress_allowlist 9*|41 mirror_sandbox_allowlist_for_egress 8?|49 auto_review #27|42 remote_permissions_file_path 9?|46 remote_permissions_file_paths 9*|45 local_permissions_file_path 9*|47 permissions_file_overrides_auto_run 8?|57 update_permissions_file_paths 8?|43 shared_canvas_settings #28?|48 extension_install_cooldown_settings #29?|50 public_profile_settings #30?|51 bitbucket_integration_settings #31?|52 marketplace_leaderboard_disabled 8?|53 new_chat_nudge_all_to_smart_auto 8?|54 models_auto_only 8?|55 new_chat_nudge_all_to_smart_auto_optimize_for 9?|56 enforce_hooks_readiness 8?|58 llm_gateway #32?|63 origin_disabled 8?|64 user_agent_store_skills_sync_settings #33?|65 sand_group_access_mode #34?|66 sand_group_access_enabled_group_ids 3*|67 update_sand_group_access_groups 8?|69 sand_auto_review_controls #35?|74 projects_settings #36?|75 allow_skills_cli_installs 8?|79 cloud_agent_group_access_mode #37?|80 cloud_agent_group_access_enabled_group_ids 3*|81 update_cloud_agent_group_access_groups 8?|82 allow_unlisted_plugins_and_mcp_servers 8?", Oft, Mft, Dft, Xft, ept, ipt, apt, upt, cpt, lpt, fpt, ppt, gpt, mpt, _pt, Jpt, Ppt, Fft, Tpt, cht, Upt, Opt, Cpt, ght, hpt, Lft, spt, Nft, ypt, Ipt, wpt, dpt, Oht, Bpt, q4, Npt, Spt, b4];
      }
    }
    class Zht extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Zht().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Zht().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Zht().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Zht, t, r);
      }
      static $() {
        return ["UpdateTeamAdminSettingsResponse"];
      }
    }
    class tgt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.inviteLinkMaxTtlSeconds = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new tgt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new tgt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new tgt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(tgt, t, r);
      }
      static $() {
        return ["UpdateTeamInviteLinkTTLSettingRequest|1 team_id 5|2 invite_link_max_ttl_seconds 5"];
      }
    }
    class rgt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rgt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rgt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rgt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rgt, t, r);
      }
      static $() {
        return ["UpdateTeamInviteLinkTTLSettingResponse"];
      }
    }
    class egt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.restrictInvitesToAdmins = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new egt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new egt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new egt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(egt, t, r);
      }
      static $() {
        return ["UpdateTeamMemberInviteSettingRequest|1 team_id 5|2 restrict_invites_to_admins 8"];
      }
    }
    class ngt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ngt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ngt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ngt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ngt, t, r);
      }
      static $() {
        return ["UpdateTeamMemberInviteSettingResponse"];
      }
    }
    class sgt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new sgt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new sgt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new sgt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(sgt, t, r);
      }
      static $() {
        return ["UpdateTeamDefaultMemberBillingTierRequest|1 team_id 5|2 billing_tier #0?", N5];
      }
    }
    class igt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new igt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new igt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new igt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(igt, t, r);
      }
      static $() {
        return ["UpdateTeamDefaultMemberBillingTierResponse"];
      }
    }
    class ogt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.completed = !1, this.source = k4.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ogt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ogt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ogt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ogt, t, r);
      }
      static $() {
        return ["UpdateTeamSandOnboardingCompletedRequest|1 team_id 5|2 completed 8|3 source #0", k4];
      }
    }
    class agt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new agt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new agt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new agt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(agt, t, r);
      }
      static $() {
        return ["UpdateTeamSandOnboardingCompletedResponse"];
      }
    }
    class ugt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.itemId = "", this.state = v4.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ugt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ugt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ugt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ugt, t, r);
      }
      static $() {
        return ["UpdateTeamSandSetupChecklistItemRequest|1 team_id 5|2 item_id 9|3 state #0", v4];
      }
    }
    class cgt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cgt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cgt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cgt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cgt, t, r);
      }
      static $() {
        return ["UpdateTeamSandSetupChecklistItemResponse"];
      }
    }
    class lgt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lgt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lgt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lgt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lgt, t, r);
      }
      static $() {
        return ["MarkTeamSandOnboardingSeenRequest|1 team_id 5"];
      }
    }
    class mgt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mgt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mgt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mgt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mgt, t, r);
      }
      static $() {
        return ["MarkTeamSandOnboardingSeenResponse"];
      }
    }
    class dgt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dgt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dgt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dgt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dgt, t, r);
      }
      static $() {
        return ["GetTeamGrokBotEligibleUserIdsRequest|1 team_id 5"];
      }
    }
    class fgt extends $2 {
      constructor(t) {
        super(), this.userIds = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fgt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fgt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fgt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fgt, t, r);
      }
      static $() {
        return ["GetTeamGrokBotEligibleUserIdsResponse|1 user_ids 5*"];
      }
    }
    class pgt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.userIds = [], this.groupPublicIds = [], this.directoryGroupIds = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pgt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pgt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pgt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pgt, t, r);
      }
      static $() {
        return ["SendTeamSandOnboardingInvitesRequest|1 team_id 5|2 user_ids 5*|3 group_public_ids 9*|4 directory_group_ids 5*"];
      }
    }
    class hgt extends $2 {
      constructor(t) {
        super(), this.sentCount = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hgt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hgt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hgt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hgt, t, r);
      }
      static $() {
        return ["SendTeamSandOnboardingInvitesResponse|1 sent_count 5"];
      }
    }
    class ggt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ggt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ggt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ggt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ggt, t, r);
      }
      static $() {
        return ["CreateTeamFreeTrialCodeRequest|1 trial_type #0?|2 code_purpose #1?|3 mint_actor 9?", P4, I4];
      }
    }
    class _gt extends $2 {
      constructor(t) {
        super(), this.code = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _gt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _gt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _gt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_gt, t, r);
      }
      static $() {
        return ["CreateTeamFreeTrialCodeResponse|1 code 9"];
      }
    }
    class ygt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ygt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ygt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ygt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ygt, t, r);
      }
      static $() {
        return ["SetTrialSpendLimitOverrideInternalRequest|1 team_id 5|2 override_dollars 5?|3 clear 8?|4 changed_by 9?"];
      }
    }
    class wgt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.effectiveLimitDollars = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wgt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wgt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wgt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wgt, t, r);
      }
      static $() {
        return ["SetTrialSpendLimitOverrideInternalResponse|1 team_id 5|2 override_dollars 5?|3 effective_limit_dollars 5"];
      }
    }
    class Jgt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Jgt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Jgt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Jgt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Jgt, t, r);
      }
      static $() {
        return ["GetTrialSpendLimitInternalRequest|1 team_id 5"];
      }
    }
    class Sgt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.isTokenBasedContractTrial = !1, this.defaultLimitDollars = 0, this.effectiveLimitDollars = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Sgt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Sgt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Sgt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Sgt, t, r);
      }
      static $() {
        return ["GetTrialSpendLimitInternalResponse|1 team_id 5|2 is_token_based_contract_trial 8|3 override_dollars 5?|4 default_limit_dollars 5|5 effective_limit_dollars 5|6 membership_start_ms 3?|7 membership_expiration_ms 3?"];
      }
    }
    class Bgt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Bgt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Bgt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Bgt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Bgt, t, r);
      }
      static $() {
        return ["GetOrganizationEnterpriseTrialExtendContextInternalRequest|1 team_id 5"];
      }
    }
    class qgt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.membershipType = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qgt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qgt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qgt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qgt, t, r);
      }
      static $() {
        return ["OrganizationEnterpriseTrialTeam|1 team_id 5|2 membership_type 9|3 membership_expiration_ms 3?|4 subscription_status 9?|5 customer_id 9?"];
      }
    }
    class bgt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.teams = [], this.convertSelfServeEnabled = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bgt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bgt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bgt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bgt, t, r);
      }
      static $() {
        return ["GetOrganizationEnterpriseTrialExtendContextInternalResponse|1 team_id 5|2 organization_id 3?|3 organization_name 9?|4 enterprise_trial_end_ms 3?|5 teams #0*|6 convert_self_serve_enabled 8", qgt];
      }
    }
    class vgt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.enterpriseTrialEndMs = a.protoInt64.zero, this.denormTeamIds = [], this.convertTeamIds = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vgt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vgt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vgt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vgt, t, r);
      }
      static $() {
        return ["ApplyOrganizationEnterpriseTrialEndInternalRequest|1 team_id 5|2 enterprise_trial_end_ms 3|3 changed_by 9?|4 denorm_team_ids 5*|5 convert_team_ids 5*|6 convert_membership_type 9?"];
      }
    }