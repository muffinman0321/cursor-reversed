class f_ extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new f_().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new f_().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new f_().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(f_, e, t);
        }
        static $() {
          return ["GetTeamLlmGatewayCredentialStatusRequest|1 team_id 5"];
        }
      }
      class g_ extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new g_().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new g_().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new g_().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(g_, e, t);
        }
        static $() {
          return ["GetTeamLlmGatewayCredentialStatusResponse|1 status #0", h_];
        }
      }
      class y_ extends R {
        constructor(e) {
          super(), this.teamId = 0, this.credential = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new y_().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new y_().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new y_().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(y_, e, t);
        }
        static $() {
          return ["SetTeamLlmGatewayCredentialRequest|1 team_id 5|2 credential 9"];
        }
      }
      class w_ extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new w_().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new w_().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new w_().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(w_, e, t);
        }
        static $() {
          return ["SetTeamLlmGatewayCredentialResponse|1 status #0", h_];
        }
      }
      class v_ extends R {
        constructor(e) {
          super(), this.teamId = 0, this.credential = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new v_().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new v_().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new v_().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(v_, e, t);
        }
        static $() {
          return ["ReplaceTeamLlmGatewayCredentialRequest|1 team_id 5|2 credential 9"];
        }
      }
      class __ extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new __().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new __().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new __().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(__, e, t);
        }
        static $() {
          return ["ReplaceTeamLlmGatewayCredentialResponse|1 status #0", h_];
        }
      }
      class b_ extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new b_().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new b_().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new b_().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(b_, e, t);
        }
        static $() {
          return ["ClearTeamLlmGatewayCredentialRequest|1 team_id 5"];
        }
      }
      class S_ extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new S_().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new S_().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new S_().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(S_, e, t);
        }
        static $() {
          return ["ClearTeamLlmGatewayCredentialResponse|1 status #0", h_];
        }
      }
      class k_ extends R {
        constructor(e) {
          super(), this.family = "", this.discoveryUrl = "", this.adapter = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new k_().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new k_().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new k_().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(k_, e, t);
        }
        static $() {
          return ["LlmGatewayModelDiscoverySource|1 family 9|2 discovery_url 9|3 adapter 9"];
        }
      }
      class x_ extends R {
        constructor(e) {
          super(), this.enabled = !1, this.sources = [], this.scope = ht.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new x_().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new x_().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new x_().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(x_, e, t);
        }
        static $() {
          return ["LlmGatewayModelDiscovery|1 enabled 8|2 sources #0*|3 scope #1", k_, ht];
        }
      }
      class E_ extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new E_().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new E_().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new E_().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(E_, e, t);
        }
        static $() {
          return ["UpdateTeamLlmGatewayModelDiscoveryRequest|1 team_id 5|2 model_discovery #0", x_];
        }
      }
      class I_ extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new I_().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new I_().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new I_().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(I_, e, t);
        }
        static $() {
          return ["UpdateTeamLlmGatewayModelDiscoveryResponse|1 model_discovery #0", x_];
        }
      }
      class T_ extends R {
        constructor(e) {
          super(), this.teamId = 0, this.endpoints = {}, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new T_().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new T_().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new T_().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(T_, e, t);
        }
        static $() {
          return ["UpdateTeamLlmGatewayProviderEndpointsRequest|1 team_id 5|2 endpoints 9,9"];
        }
      }
      class C_ extends R {
        constructor(e) {
          super(), this.endpoints = {}, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new C_().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new C_().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new C_().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(C_, e, t);
        }
        static $() {
          return ["UpdateTeamLlmGatewayProviderEndpointsResponse|1 endpoints 9,9"];
        }
      }
      class P_ extends R {
        constructor(e) {
          super(), this.enabled = !1, this.endpoints = {}, this.outboundModelPrefixes = {}, this.outboundModelRewrites = {}, this.audience = "", this.canEnable = !1, this.authMode = dt.UNSPECIFIED, this.credentialSourceStrategy = mt.UNSPECIFIED, this.routingMode = pt.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new P_().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new P_().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new P_().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(P_, e, t);
        }
        static $() {
          return ["LlmGatewaySettings|1 enabled 8|2 endpoints 9,9|9 outbound_model_prefixes 9,9|10 outbound_model_rewrites 9,9|3 audience 9|4 routing #0|5 can_enable 8|6 auth_mode #1|7 team_credential_status #2|8 credential_source_strategy #3|11 model_discovery #4|12 routing_mode #5", A_, dt, m_, mt, x_, pt];
        }
      }
      class A_ extends R {
        constructor(e) {
          super(), this.providers = {}, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new A_().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new A_().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new A_().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(A_, e, t);
        }
        static $() {
          return ["LlmGatewayRouting|1 providers 9,#0", R_];
        }
      }
      class R_ extends R {
        constructor(e) {
          super(), this.enabled = !1, this.models = {}, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new R_().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new R_().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new R_().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(R_, e, t);
        }
        static $() {
          return ["LlmGatewayRoutingProviderEntry|1 enabled 8|2 models 9,#0", M_];
        }
      }
      class M_ extends R {
        constructor(e) {
          super(), this.enabled = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new M_().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new M_().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new M_().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(M_, e, t);
        }
        static $() {
          return ["LlmGatewayRoutedModelEntry|1 enabled 8"];
        }
      }
      class J_ extends R {
        constructor(e) {
          super(), this.issuedAtMs = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new J_().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new J_().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new J_().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(J_, e, t);
        }
        static $() {
          return ["AutoReviewRunModeReset|1 issued_at_ms 3"];
        }
      }
      class O_ extends R {
        constructor(e) {
          super(), this.cidr = "", this.description = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new O_().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new O_().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new O_().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(O_, e, t);
        }
        static $() {
          return ["InboundIpAllowlistEntry|1 cidr 9|2 description 9|3 enabled 8?"];
        }
      }
      class B_ extends R {
        constructor(e) {
          super(), this.enabled = !1, this.entries = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new B_().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new B_().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new B_().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(B_, e, t);
        }
        static $() {
          return ["InboundIpAllowlist|1 enabled 8|2 entries #0*", O_];
        }
      }
      class D_ extends R {
        constructor(e) {
          super(), this.allowedModels = [], this.blockedModels = [], this.dotCursorProtection = !1, this.browserOriginAllowlist = [], this.networkDenylist = [], this.networkAllowlist = [], this.cloudAgentEgressAllowlist = [], this.remotePermissionsFilePaths = [], this.localPermissionsFilePath = [], this.sandGroupAccessMode = ft.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new D_().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new D_().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new D_().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(D_, e, t);
        }
        static $() {
          return ["GetTeamAdminSettingsResponse|1 allowed_models 9*|2 blocked_models 9*|3 auto_run_controls #0|4 cursor_ignore_controls #1|5 dot_cursor_protection 8|6 allowed_mcp_configuration #2?|7 background_agent_settings #3?|8 cli_settings #4?|9 mcp_controls #5?|10 prompt_deeplink_controls #6?|11 command_deeplink_controls #7?|12 deeplink_controls #8?|13 github_integration_settings #9?|14 slack_integration_settings #10?|15 linear_integration_settings #11?|16 workspace_trust_controls #12?|17 gitlab_integration_settings #13?|18 browser_features 8?|23 browser_origin_allowlist 9*|19 byok_disabled 8?|20 dashboard_analytics_requires_admin 8?|21 shared_conversation_settings #14?|22 allowed_extensions 9?|24 disable_conversation_insights 8?|25 cursor_blame_settings #15?|26 network_denylist 9*|27 network_allowlist 9*|28 extension_signing_settings #16?|29 enforce_invite_domain_on_accept 8?|30 first_party_plugin_configuration #17?|31 attribution_controls #18?|32 allow_third_party_plugin_imports 8?|44 allow_user_local_plugin_imports 8?|33 glass_settings #19?|34 new_chat_model_reset_settings #20?|35 model_allowlist #21?|36 jira_integration_settings #22?|37 pull_request_preferences #23?|38 browser_settings #24?|39 cloud_agent_egress_allowlist 9*|40 mirror_sandbox_allowlist_for_egress 8?|49 auto_review #25|60 local_tool_controls #26?|64 sand_network_controls #27?|61 sand_action_audit_settings #28?|41 remote_permissions_file_path 9?|46 remote_permissions_file_paths 9*|45 local_permissions_file_path 9*|47 permissions_file_overrides_auto_run 8?|42 shared_canvas_settings #29?|43 invite_link_max_ttl_seconds 5?|48 extension_install_cooldown_settings #30?|50 public_profile_settings #31?|51 bitbucket_integration_settings #32?|52 marketplace_leaderboard_disabled 8?|53 new_chat_nudge_all_to_smart_auto 8?|54 models_auto_only 8?|55 new_chat_nudge_all_to_smart_auto_optimize_for 9?|56 restrict_invites_to_admins 8?|57 viewer_can_invite_members 8?|58 enforce_hooks_readiness 8?|59 llm_gateway #33?|62 sand_onboarding #34?|63 origin_disabled 8?|65 user_agent_store_skills_sync_settings #35?|66 auto_review_run_mode_reset #36|67 enterprise_grok_bot_trial_available 8?|68 sand_group_access_mode #37|69 sand_auto_review_controls #38?|71 remote_control_v2_policy #39|72 sand_local_egress_controls #40?|73 inbound_ip_allowlist #41?|74 projects_settings #42?|75 allow_skills_cli_installs 8?|76 grok_bot_agent_email_controls #43?|77 sand_box_sudo_controls #44?|78 sand_box_restart #45?|79 origin_allow_public_repos 8?|80 cloud_agent_group_access_mode #46?|81 allow_unlisted_plugins_and_mcp_servers 8?|82 team_list_enforced 8?|83 grok_bot_secret_forwarding_controls #47?|84 grok_bot_meetings_controls #48?|85 team_list_available 8?|86 grok_bot_pages_sharing_controls #49?", Pw, Rw, Jw, zw, Vw, Xw, ev, tv, rv, nv, iv, av, lv, sv, uv, mv, _v, Ow, Sv, r_, Iv, l_, cv, Bw, Qw, Aw, Tv, Cv, Pv, dv, bv, pv, ov, P_, j_, fv, J_, ft, Av, k, Rv, B_, hv, F_, N_, q_, gt, U_, L_, $_];
        }
      }
      class q_ extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new q_().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new q_().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new q_().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(q_, e, t);
        }
        static $() {
          return ["SandBoxRestart|1 required_at_ms 3?"];
        }
      }
      class N_ extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new N_().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new N_().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new N_().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(N_, e, t);
        }
        static $() {
          return ["SandBoxSudoControls|1 disallowed 8?"];
        }
      }
      class F_ extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new F_().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new F_().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new F_().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(F_, e, t);
        }
        static $() {
          return ["GrokBotAgentEmailControls|1 allowed 8?"];
        }
      }
      class U_ extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new U_().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new U_().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new U_().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(U_, e, t);
        }
        static $() {
          return ["GrokBotSecretForwardingControls|1 allowed 8?"];
        }
      }
      class L_ extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new L_().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new L_().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new L_().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(L_, e, t);
        }
        static $() {
          return ["GrokBotMeetingsControls|1 allowed 8?"];
        }
      }
      class $_ extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $_().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $_().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $_().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($_, e, t);
        }
        static $() {
          return ["GrokBotPagesSharingControls|1 team_sharing_allowed 8?"];
        }
      }
      class j_ extends R {
        constructor(e) {
          super(), this.completed = !1, this.seen = !1, this.checkedSetupChecklistItems = [], this.skippedSetupChecklistItems = [], this.hasEverCompleted = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new j_().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new j_().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new j_().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(j_, e, t);
        }
        static $() {
          return ["SandOnboardingState|1 completed 8|2 seen 8|3 checked_setup_checklist_items 9*|4 skipped_setup_checklist_items 9*|5 has_ever_completed 8"];
        }
      }
      class G_ extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new G_().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new G_().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new G_().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(G_, e, t);
        }
        static $() {
          return ["GetBaseTeamAdminSettingsRequest|1 team_id 5"];
        }
      }
      class z_ extends R {
        constructor(e) {
          super(), this.teamId = 0, this.allowedModels = [], this.blockedModels = [], this.dotCursorProtection = !1, this.browserOriginAllowlist = [], this.networkDenylist = [], this.networkAllowlist = [], this.firstPartyWindowDecisionMcids = [], this.cloudAgentEgressAllowlist = [], this.remotePermissionsFilePaths = [], this.localPermissionsFilePath = [], this.sandGroupAccessEnabledGroupIds = [], this.cloudAgentGroupAccessEnabledGroupIds = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new z_().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new z_().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new z_().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(z_, e, t);
        }
        static $() {
          return ["UpdateTeamAdminSettingsRequest|1 team_id 5|2 allowed_models 9*|3 blocked_models 9*|4 auto_run_controls #0|5 cursor_ignore_controls #1|6 dot_cursor_protection 8|7 allowed_mcp_configuration #2?|8 background_agent_settings #3?|9 cli_settings #4?|10 mcp_controls #5?|11 prompt_deeplink_controls #6?|12 command_deeplink_controls #7?|13 deeplink_controls #8?|14 github_integration_settings #9?|15 slack_integration_settings #10?|16 linear_integration_settings #11?|17 workspace_trust_controls #12?|18 gitlab_integration_settings #13?|19 browser_features 8?|24 browser_origin_allowlist 9*|20 byok_disabled 8?|21 dashboard_analytics_requires_admin 8?|22 shared_conversation_settings #14?|23 allowed_extensions 9?|25 disable_conversation_insights 8?|26 cursor_blame_settings #15?|27 network_denylist 9*|28 network_allowlist 9*|29 extension_signing_settings #16?|30 enforce_invite_domain_on_accept 8?|31 first_party_plugin_configuration #17?|32 attribution_controls #18?|33 allow_third_party_plugin_imports 8?|44 allow_user_local_plugin_imports 8?|34 glass_settings #19?|59 local_tool_controls #20?|60 sand_action_audit_settings #21?|35 new_chat_model_reset_settings #22?|36 model_allowlist #23?|76 first_party_window_decision_mcids 9*|37 jira_integration_settings #24?|38 pull_request_preferences #25?|39 browser_settings #26?|40 cloud_agent_egress_allowlist 9*|41 mirror_sandbox_allowlist_for_egress 8?|49 auto_review #27|42 remote_permissions_file_path 9?|46 remote_permissions_file_paths 9*|45 local_permissions_file_path 9*|47 permissions_file_overrides_auto_run 8?|57 update_permissions_file_paths 8?|43 shared_canvas_settings #28?|48 extension_install_cooldown_settings #29?|50 public_profile_settings #30?|51 bitbucket_integration_settings #31?|52 marketplace_leaderboard_disabled 8?|53 new_chat_nudge_all_to_smart_auto 8?|54 models_auto_only 8?|55 new_chat_nudge_all_to_smart_auto_optimize_for 9?|56 enforce_hooks_readiness 8?|58 llm_gateway #32?|63 origin_disabled 8?|64 user_agent_store_skills_sync_settings #33?|65 sand_group_access_mode #34?|66 sand_group_access_enabled_group_ids 3*|67 update_sand_group_access_groups 8?|69 sand_auto_review_controls #35?|74 projects_settings #36?|75 allow_skills_cli_installs 8?|79 cloud_agent_group_access_mode #37?|80 cloud_agent_group_access_enabled_group_ids 3*|81 update_cloud_agent_group_access_groups 8?|82 allow_unlisted_plugins_and_mcp_servers 8?", Pw, Rw, Jw, zw, Vw, Xw, ev, tv, rv, nv, iv, av, lv, sv, uv, mv, _v, Ow, Sv, r_, Tv, Pv, Iv, l_, cv, Bw, Qw, Aw, dv, bv, pv, ov, P_, fv, ft, Av, hv, gt];
        }
      }
      class W_ extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new W_().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new W_().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new W_().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(W_, e, t);
        }
        static $() {
          return ["UpdateTeamAdminSettingsResponse"];
        }
      }
      class H_ extends R {
        constructor(e) {
          super(), this.teamId = 0, this.inviteLinkMaxTtlSeconds = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new H_().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new H_().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new H_().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(H_, e, t);
        }
        static $() {
          return ["UpdateTeamInviteLinkTTLSettingRequest|1 team_id 5|2 invite_link_max_ttl_seconds 5"];
        }
      }
      class K_ extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new K_().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new K_().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new K_().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(K_, e, t);
        }
        static $() {
          return ["UpdateTeamInviteLinkTTLSettingResponse"];
        }
      }
      class V_ extends R {
        constructor(e) {
          super(), this.teamId = 0, this.restrictInvitesToAdmins = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new V_().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new V_().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new V_().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(V_, e, t);
        }
        static $() {
          return ["UpdateTeamMemberInviteSettingRequest|1 team_id 5|2 restrict_invites_to_admins 8"];
        }
      }
      class Y_ extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Y_().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Y_().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Y_().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Y_, e, t);
        }
        static $() {
          return ["UpdateTeamMemberInviteSettingResponse"];
        }
      }
      class Q_ extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Q_().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Q_().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Q_().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Q_, e, t);
        }
        static $() {
          return ["UpdateTeamDefaultMemberBillingTierRequest|1 team_id 5|2 billing_tier #0?", Pe];
        }
      }
      class X_ extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new X_().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new X_().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new X_().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(X_, e, t);
        }
        static $() {
          return ["UpdateTeamDefaultMemberBillingTierResponse"];
        }
      }
      class Z_ extends R {
        constructor(e) {
          super(), this.teamId = 0, this.completed = !1, this.source = wt.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Z_().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Z_().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Z_().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Z_, e, t);
        }
        static $() {
          return ["UpdateTeamSandOnboardingCompletedRequest|1 team_id 5|2 completed 8|3 source #0", wt];
        }
      }
      class eb extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new eb().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new eb().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new eb().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(eb, e, t);
        }
        static $() {
          return ["UpdateTeamSandOnboardingCompletedResponse"];
        }
      }
      class tb extends R {
        constructor(e) {
          super(), this.teamId = 0, this.itemId = "", this.state = yt.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new tb().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new tb().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new tb().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(tb, e, t);
        }
        static $() {
          return ["UpdateTeamSandSetupChecklistItemRequest|1 team_id 5|2 item_id 9|3 state #0", yt];
        }
      }
      class rb extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new rb().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new rb().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new rb().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(rb, e, t);
        }
        static $() {
          return ["UpdateTeamSandSetupChecklistItemResponse"];
        }
      }
      class nb extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new nb().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new nb().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new nb().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(nb, e, t);
        }
        static $() {
          return ["MarkTeamSandOnboardingSeenRequest|1 team_id 5"];
        }
      }
      class sb extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new sb().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new sb().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new sb().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(sb, e, t);
        }
        static $() {
          return ["MarkTeamSandOnboardingSeenResponse"];
        }
      }
      class ob extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ob().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ob().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ob().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ob, e, t);
        }
        static $() {
          return ["GetTeamGrokBotEligibleUserIdsRequest|1 team_id 5"];
        }
      }
      class ib extends R {
        constructor(e) {
          super(), this.userIds = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ib().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ib().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ib().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ib, e, t);
        }
        static $() {
          return ["GetTeamGrokBotEligibleUserIdsResponse|1 user_ids 5*"];
        }
      }
      class ab extends R {
        constructor(e) {
          super(), this.teamId = 0, this.userIds = [], this.groupPublicIds = [], this.directoryGroupIds = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ab().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ab().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ab().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ab, e, t);
        }
        static $() {
          return ["SendTeamSandOnboardingInvitesRequest|1 team_id 5|2 user_ids 5*|3 group_public_ids 9*|4 directory_group_ids 5*"];
        }
      }
      class cb extends R {
        constructor(e) {
          super(), this.sentCount = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new cb().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new cb().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new cb().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(cb, e, t);
        }
        static $() {
          return ["SendTeamSandOnboardingInvitesResponse|1 sent_count 5"];
        }
      }
      class lb extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new lb().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new lb().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new lb().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(lb, e, t);
        }
        static $() {
          return ["CreateTeamFreeTrialCodeRequest|1 trial_type #0?|2 code_purpose #1?|3 mint_actor 9?", vt, _t];
        }
      }