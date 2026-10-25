const UpdateTeamLlmGatewayModelDiscoveryResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamLlmGatewayModelDiscoveryResponse", () => [{
      no: 1,
      name: "model_discovery",
      kind: "message",
      T: LlmGatewayModelDiscovery
    }]);

    /**
     * @generated from message aiserver.v1.UpdateTeamLlmGatewayProviderEndpointsRequest
     */
    const UpdateTeamLlmGatewayProviderEndpointsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamLlmGatewayProviderEndpointsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "endpoints",
      kind: "map",
      K: 9 /* ScalarType.STRING */,
      V: {
        kind: "scalar",
        T: 9 /* ScalarType.STRING */
      }
    }]);

    /**
     * @generated from message aiserver.v1.UpdateTeamLlmGatewayProviderEndpointsResponse
     */
    const UpdateTeamLlmGatewayProviderEndpointsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamLlmGatewayProviderEndpointsResponse", () => [{
      no: 1,
      name: "endpoints",
      kind: "map",
      K: 9 /* ScalarType.STRING */,
      V: {
        kind: "scalar",
        T: 9 /* ScalarType.STRING */
      }
    }]);

    /**
     * Team LLM gateway configuration (early access, gated on `llm_gateway_beta`).
     * Routes selected third-party model families through the team's own gateway.
     * Authentication mode must be set explicitly; Customer-Managed Authentication
     * uses a separately stored team credential (never in this settings blob).
     *
     * @generated from message aiserver.v1.LlmGatewaySettings
     */
    const LlmGatewaySettings = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.LlmGatewaySettings", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "endpoints",
      kind: "map",
      K: 9 /* ScalarType.STRING */,
      V: {
        kind: "scalar",
        T: 9 /* ScalarType.STRING */
      }
    }, {
      no: 9,
      name: "outbound_model_prefixes",
      kind: "map",
      K: 9 /* ScalarType.STRING */,
      V: {
        kind: "scalar",
        T: 9 /* ScalarType.STRING */
      }
    }, {
      no: 10,
      name: "outbound_model_rewrites",
      kind: "map",
      K: 9 /* ScalarType.STRING */,
      V: {
        kind: "scalar",
        T: 9 /* ScalarType.STRING */
      }
    }, {
      no: 3,
      name: "audience",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "routing",
      kind: "message",
      T: LlmGatewayRouting
    }, {
      no: 5,
      name: "can_enable",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 6,
      name: "auth_mode",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(LlmGatewayAuthMode)
    }, {
      no: 7,
      name: "team_credential_status",
      kind: "message",
      T: LlmGatewayTeamCredentialStatus
    }, {
      no: 8,
      name: "credential_source_strategy",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(LlmGatewayCredentialSourceStrategy)
    }, {
      no: 11,
      name: "model_discovery",
      kind: "message",
      T: LlmGatewayModelDiscovery
    }, {
      no: 12,
      name: "routing_mode",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(LlmGatewayRoutingMode)
    }]);

    /**
     * @generated from message aiserver.v1.LlmGatewayRouting
     */
    const LlmGatewayRouting = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.LlmGatewayRouting", () => [{
      no: 1,
      name: "providers",
      kind: "map",
      K: 9 /* ScalarType.STRING */,
      V: {
        kind: "message",
        T: LlmGatewayRoutingProviderEntry
      }
    }]);

    /**
     * @generated from message aiserver.v1.LlmGatewayRoutingProviderEntry
     */
    const LlmGatewayRoutingProviderEntry = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.LlmGatewayRoutingProviderEntry", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "models",
      kind: "map",
      K: 9 /* ScalarType.STRING */,
      V: {
        kind: "message",
        T: LlmGatewayRoutedModelEntry
      }
    }]);

    /**
     * @generated from message aiserver.v1.LlmGatewayRoutedModelEntry
     */
    const LlmGatewayRoutedModelEntry = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.LlmGatewayRoutedModelEntry", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * One-shot admin directive that clients apply once per issued_at_ms.
     *
     * @generated from message aiserver.v1.AutoReviewRunModeReset
     */
    const AutoReviewRunModeReset = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AutoReviewRunModeReset", () => [{
      no: 1,
      name: "issued_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }]);

    /**
     * One Origin inbound allowlist row. A single IP is stored as /32 or /128.
     *
     * @generated from message aiserver.v1.InboundIpAllowlistEntry
     */
    const InboundIpAllowlistEntry = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.InboundIpAllowlistEntry", () => [{
      no: 1,
      name: "cidr",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * Origin inbound client allowlist as returned by GetTeamAdminSettings.
     * enabled false means off (allow all) and keeps the rows. Writes go through
     * the OriginService namespace inbound IP allowlist RPCs, one row or the flag
     * at a time.
     * Not the sandbox or cloud-agent egress allowlist (`network_allowlist`).
     *
     * @generated from message aiserver.v1.InboundIpAllowlist
     */
    const InboundIpAllowlist = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.InboundIpAllowlist", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "entries",
      kind: "message",
      T: InboundIpAllowlistEntry,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamAdminSettingsResponse
     */
    const GetTeamAdminSettingsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamAdminSettingsResponse", () => [{
      no: 1,
      name: "allowed_models",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 2,
      name: "blocked_models",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 3,
      name: "auto_run_controls",
      kind: "message",
      T: AutoRunControls
    }, {
      no: 4,
      name: "cursor_ignore_controls",
      kind: "message",
      T: CursorIgnoreControls
    }, {
      no: 5,
      name: "dot_cursor_protection",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 6,
      name: "allowed_mcp_configuration",
      kind: "message",
      T: AllowedMCPConfiguration,
      opt: true
    }, {
      no: 7,
      name: "background_agent_settings",
      kind: "message",
      T: BackgroundAgentSettings,
      opt: true
    }, {
      no: 8,
      name: "cli_settings",
      kind: "message",
      T: CliSettings,
      opt: true
    }, {
      no: 9,
      name: "mcp_controls",
      kind: "message",
      T: MCPControls,
      opt: true
    }, {
      no: 10,
      name: "prompt_deeplink_controls",
      kind: "message",
      T: PromptDeeplinkControls,
      opt: true
    }, {
      no: 11,
      name: "command_deeplink_controls",
      kind: "message",
      T: CommandDeeplinkControls,
      opt: true
    }, {
      no: 12,
      name: "deeplink_controls",
      kind: "message",
      T: DeeplinkControls,
      opt: true
    }, {
      no: 13,
      name: "github_integration_settings",
      kind: "message",
      T: GithubIntegrationSettings,
      opt: true
    }, {
      no: 14,
      name: "slack_integration_settings",
      kind: "message",
      T: SlackIntegrationSettings,
      opt: true
    }, {
      no: 15,
      name: "linear_integration_settings",
      kind: "message",
      T: LinearIntegrationSettings,
      opt: true
    }, {
      no: 16,
      name: "workspace_trust_controls",
      kind: "message",
      T: WorkspaceTrustControls,
      opt: true
    }, {
      no: 17,
      name: "gitlab_integration_settings",
      kind: "message",
      T: GitlabIntegrationSettings,
      opt: true
    }, {
      no: 18,
      name: "browser_features",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 23,
      name: "browser_origin_allowlist",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 19,
      name: "byok_disabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 20,
      name: "dashboard_analytics_requires_admin",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 21,
      name: "shared_conversation_settings",
      kind: "message",
      T: SharedConversationSettings,
      opt: true
    }, {
      no: 22,
      name: "allowed_extensions",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 24,
      name: "disable_conversation_insights",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 25,
      name: "cursor_blame_settings",
      kind: "message",
      T: CursorBlameSettings,
      opt: true
    }, {
      no: 26,
      name: "network_denylist",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 27,
      name: "network_allowlist",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 28,
      name: "extension_signing_settings",
      kind: "message",
      T: ExtensionSigningSettings,
      opt: true
    }, {
      no: 29,
      name: "enforce_invite_domain_on_accept",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 30,
      name: "first_party_plugin_configuration",
      kind: "message",
      T: FirstPartyPluginConfiguration,
      opt: true
    }, {
      no: 31,
      name: "attribution_controls",
      kind: "message",
      T: AttributionControls,
      opt: true
    }, {
      no: 32,
      name: "allow_third_party_plugin_imports",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 44,
      name: "allow_user_local_plugin_imports",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 33,
      name: "glass_settings",
      kind: "message",
      T: GlassSettings,
      opt: true
    }, {
      no: 34,
      name: "new_chat_model_reset_settings",
      kind: "message",
      T: TeamAdminNewChatModelResetSettings,
      opt: true
    }, {
      no: 35,
      name: "model_allowlist",
      kind: "message",
      T: ModelAllowlist,
      opt: true
    }, {
      no: 36,
      name: "jira_integration_settings",
      kind: "message",
      T: JiraIntegrationSettings,
      opt: true
    }, {
      no: 37,
      name: "pull_request_preferences",
      kind: "message",
      T: PullRequestPreferences,
      opt: true
    }, {
      no: 38,
      name: "browser_settings",
      kind: "message",
      T: BrowserSettings,
      opt: true
    }, {
      no: 39,
      name: "cloud_agent_egress_allowlist",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 40,
      name: "mirror_sandbox_allowlist_for_egress",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 49,
      name: "auto_review",
      kind: "message",
      T: AutoReviewInstructions
    }, {
      no: 60,
      name: "local_tool_controls",
      kind: "message",
      T: LocalToolControls,
      opt: true
    }, {
      no: 64,
      name: "sand_network_controls",
      kind: "message",
      T: SandNetworkControls,
      opt: true
    }, {
      no: 61,
      name: "sand_action_audit_settings",
      kind: "message",
      T: SandActionAuditSettings,
      opt: true
    }, {
      no: 41,
      name: "remote_permissions_file_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 46,
      name: "remote_permissions_file_paths",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 45,
      name: "local_permissions_file_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 47,
      name: "permissions_file_overrides_auto_run",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 42,
      name: "shared_canvas_settings",
      kind: "message",
      T: SharedCanvasSettings,
      opt: true
    }, {
      no: 43,
      name: "invite_link_max_ttl_seconds",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 48,
      name: "extension_install_cooldown_settings",
      kind: "message",
      T: ExtensionInstallCooldownSettings,
      opt: true
    }, {
      no: 50,
      name: "public_profile_settings",
      kind: "message",
      T: PublicProfileSettings,
      opt: true
    }, {
      no: 51,
      name: "bitbucket_integration_settings",
      kind: "message",
      T: BitbucketIntegrationSettings,
      opt: true
    }, {
      no: 52,
      name: "marketplace_leaderboard_disabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 53,
      name: "new_chat_nudge_all_to_smart_auto",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 54,
      name: "models_auto_only",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 55,
      name: "new_chat_nudge_all_to_smart_auto_optimize_for",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 56,
      name: "restrict_invites_to_admins",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 57,
      name: "viewer_can_invite_members",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 58,
      name: "enforce_hooks_readiness",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 59,
      name: "llm_gateway",
      kind: "message",
      T: LlmGatewaySettings,
      opt: true
    }, {
      no: 62,
      name: "sand_onboarding",
      kind: "message",
      T: SandOnboardingState,
      opt: true
    }, {
      no: 63,
      name: "origin_disabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 65,
      name: "user_agent_store_skills_sync_settings",
      kind: "message",
      T: UserAgentStoreSkillsSyncSettings,
      opt: true
    }, {
      no: 66,
      name: "auto_review_run_mode_reset",
      kind: "message",
      T: AutoReviewRunModeReset
    }, {
      no: 67,
      name: "enterprise_grok_bot_trial_available",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 68,
      name: "sand_group_access_mode",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(SandGroupAccessMode)
    }, {
      no: 69,
      name: "sand_auto_review_controls",
      kind: "message",
      T: SandAutoReviewControls,
      opt: true
    }, {
      no: 71,
      name: "remote_control_v2_policy",
      kind: "message",
      T: _remote_control_settings_pb_js__WEBPACK_IMPORTED_MODULE_9__.RemoteControlV2Policy
    }, {
      no: 72,
      name: "sand_local_egress_controls",
      kind: "message",
      T: SandLocalEgressControls,
      opt: true
    }, {
      no: 73,
      name: "inbound_ip_allowlist",
      kind: "message",
      T: InboundIpAllowlist,
      opt: true
    }, {
      no: 74,
      name: "projects_settings",
      kind: "message",
      T: ProjectsSettings,
      opt: true
    }, {
      no: 75,
      name: "allow_skills_cli_installs",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 76,
      name: "grok_bot_agent_email_controls",
      kind: "message",
      T: GrokBotAgentEmailControls,
      opt: true
    }, {
      no: 77,
      name: "sand_box_sudo_controls",
      kind: "message",
      T: SandBoxSudoControls,
      opt: true
    }, {
      no: 78,
      name: "sand_box_restart",
      kind: "message",
      T: SandBoxRestart,
      opt: true
    }, {
      no: 79,
      name: "origin_allow_public_repos",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 80,
      name: "cloud_agent_group_access_mode",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(CloudAgentGroupAccessMode),
      opt: true
    }, {
      no: 81,
      name: "allow_unlisted_plugins_and_mcp_servers",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 82,
      name: "team_list_enforced",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 83,
      name: "grok_bot_secret_forwarding_controls",
      kind: "message",
      T: GrokBotSecretForwardingControls,
      opt: true
    }, {
      no: 84,
      name: "grok_bot_meetings_controls",
      kind: "message",
      T: GrokBotMeetingsControls,
      opt: true
    }, {
      no: 85,
      name: "team_list_available",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 86,
      name: "grok_bot_pages_sharing_controls",
      kind: "message",
      T: GrokBotPagesSharingControls,
      opt: true
    }]);

    /**
     * Records that Grok Bot boxes need a restart to pick up an admin change.
     *
     * @generated from message aiserver.v1.SandBoxRestart
     */
    const SandBoxRestart = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SandBoxRestart", () => [{
      no: 1,
      name: "required_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }]);

    /**
     * Enterprise team-admin opt-out that takes blanket passwordless sudo away from
     * the agent's `box` user on its own box, leaving it a narrow timezone grant.
     * Unset works like today (sudo on). Read once at box create and pinned into
     * the pod env for its lifetime, so a change applies on the member's NEXT box.
     *
     * @generated from message aiserver.v1.SandBoxSudoControls
     */
    const SandBoxSudoControls = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SandBoxSudoControls", () => [{
      no: 1,
      name: "disallowed",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * Team-admin switch for Grok Bot agent email (an address on the agent-mail
     * domain the bot sends from). False means the member may not claim an
     * address, may not send, and gets no email tools at all; the AND with the
     * per-user `grok_bot_agent_mail` rollout gate still applies. Default OFF for
     * every team, including every team that predates this control.
     *
     * @generated from message aiserver.v1.GrokBotAgentEmailControls
     */
    const GrokBotAgentEmailControls = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GrokBotAgentEmailControls", () => [{
      no: 1,
      name: "allowed",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * Team-admin switch for a team Grok Bot handing its own bot secrets, by name,
     * to a cloud agent it launches or follows up, where they become that agent's
     * redacted environment variables. Default OFF for every team; the per-user
     * rollout gate still applies on top.
     *
     * @generated from message aiserver.v1.GrokBotSecretForwardingControls
     */
    const GrokBotSecretForwardingControls = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GrokBotSecretForwardingControls", () => [{
      no: 1,
      name: "allowed",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GrokBotMeetingsControls
     */
    const GrokBotMeetingsControls = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GrokBotMeetingsControls", () => [{
      no: 1,
      name: "allowed",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GrokBotPagesSharingControls
     */
    const GrokBotPagesSharingControls = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GrokBotPagesSharingControls", () => [{
      no: 1,
      name: "team_sharing_allowed",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * The team's first-run state for the Sand admin onboarding wizard
     * (/sand/onboarding). Team-level: the first admin settles it for everyone.
     *
     * @generated from message aiserver.v1.SandOnboardingState
     */
    const SandOnboardingState = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SandOnboardingState", () => [{
      no: 1,
      name: "completed",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "seen",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "checked_setup_checklist_items",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 4,
      name: "skipped_setup_checklist_items",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 5,
      name: "has_ever_completed",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.GetBaseTeamAdminSettingsRequest
     */
    const GetBaseTeamAdminSettingsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetBaseTeamAdminSettingsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.UpdateTeamAdminSettingsRequest
     */
    const UpdateTeamAdminSettingsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamAdminSettingsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "allowed_models",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 3,
      name: "blocked_models",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 4,
      name: "auto_run_controls",
      kind: "message",
      T: AutoRunControls
    }, {
      no: 5,
      name: "cursor_ignore_controls",
      kind: "message",
      T: CursorIgnoreControls
    }, {
      no: 6,
      name: "dot_cursor_protection",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 7,
      name: "allowed_mcp_configuration",
      kind: "message",
      T: AllowedMCPConfiguration,
      opt: true
    }, {
      no: 8,
      name: "background_agent_settings",
      kind: "message",
      T: BackgroundAgentSettings,
      opt: true
    }, {
      no: 9,
      name: "cli_settings",
      kind: "message",
      T: CliSettings,
      opt: true
    }, {
      no: 10,
      name: "mcp_controls",
      kind: "message",
      T: MCPControls,
      opt: true
    }, {
      no: 11,
      name: "prompt_deeplink_controls",
      kind: "message",
      T: PromptDeeplinkControls,
      opt: true
    }, {
      no: 12,
      name: "command_deeplink_controls",
      kind: "message",
      T: CommandDeeplinkControls,
      opt: true
    }, {
      no: 13,
      name: "deeplink_controls",
      kind: "message",
      T: DeeplinkControls,
      opt: true
    }, {
      no: 14,
      name: "github_integration_settings",
      kind: "message",
      T: GithubIntegrationSettings,
      opt: true
    }, {
      no: 15,
      name: "slack_integration_settings",
      kind: "message",
      T: SlackIntegrationSettings,
      opt: true
    }, {
      no: 16,
      name: "linear_integration_settings",
      kind: "message",
      T: LinearIntegrationSettings,
      opt: true
    }, {
      no: 17,
      name: "workspace_trust_controls",
      kind: "message",
      T: WorkspaceTrustControls,
      opt: true
    }, {
      no: 18,
      name: "gitlab_integration_settings",
      kind: "message",
      T: GitlabIntegrationSettings,
      opt: true
    }, {
      no: 19,
      name: "browser_features",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 24,
      name: "browser_origin_allowlist",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 20,
      name: "byok_disabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 21,
      name: "dashboard_analytics_requires_admin",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 22,
      name: "shared_conversation_settings",
      kind: "message",
      T: SharedConversationSettings,
      opt: true
    }, {
      no: 23,
      name: "allowed_extensions",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 25,
      name: "disable_conversation_insights",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 26,
      name: "cursor_blame_settings",
      kind: "message",
      T: CursorBlameSettings,
      opt: true
    }, {
      no: 27,
      name: "network_denylist",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 28,
      name: "network_allowlist",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 29,
      name: "extension_signing_settings",
      kind: "message",
      T: ExtensionSigningSettings,
      opt: true
    }, {
      no: 30,
      name: "enforce_invite_domain_on_accept",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 31,
      name: "first_party_plugin_configuration",
      kind: "message",
      T: FirstPartyPluginConfiguration,
      opt: true
    }, {
      no: 32,
      name: "attribution_controls",
      kind: "message",
      T: AttributionControls,
      opt: true
    }, {
      no: 33,
      name: "allow_third_party_plugin_imports",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 44,
      name: "allow_user_local_plugin_imports",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 34,
      name: "glass_settings",
      kind: "message",
      T: GlassSettings,
      opt: true
    }, {
      no: 59,
      name: "local_tool_controls",
      kind: "message",
      T: LocalToolControls,
      opt: true
    }, {
      no: 60,
      name: "sand_action_audit_settings",
      kind: "message",
      T: SandActionAuditSettings,
      opt: true
    }, {
      no: 35,
      name: "new_chat_model_reset_settings",
      kind: "message",
      T: TeamAdminNewChatModelResetSettings,
      opt: true
    }, {
      no: 36,
      name: "model_allowlist",
      kind: "message",
      T: ModelAllowlist,
      opt: true
    }, {
      no: 76,
      name: "first_party_window_decision_mcids",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 37,
      name: "jira_integration_settings",
      kind: "message",
      T: JiraIntegrationSettings,
      opt: true
    }, {
      no: 38,
      name: "pull_request_preferences",
      kind: "message",
      T: PullRequestPreferences,
      opt: true
    }, {
      no: 39,
      name: "browser_settings",
      kind: "message",
      T: BrowserSettings,
      opt: true
    }, {
      no: 40,
      name: "cloud_agent_egress_allowlist",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 41,
      name: "mirror_sandbox_allowlist_for_egress",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 49,
      name: "auto_review",
      kind: "message",
      T: AutoReviewInstructions
    }, {
      no: 42,
      name: "remote_permissions_file_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 46,
      name: "remote_permissions_file_paths",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 45,
      name: "local_permissions_file_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 47,
      name: "permissions_file_overrides_auto_run",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 57,
      name: "update_permissions_file_paths",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 43,
      name: "shared_canvas_settings",
      kind: "message",
      T: SharedCanvasSettings,
      opt: true
    }, {
      no: 48,
      name: "extension_install_cooldown_settings",
      kind: "message",
      T: ExtensionInstallCooldownSettings,
      opt: true
    }, {
      no: 50,
      name: "public_profile_settings",
      kind: "message",
      T: PublicProfileSettings,
      opt: true
    }, {
      no: 51,
      name: "bitbucket_integration_settings",
      kind: "message",
      T: BitbucketIntegrationSettings,
      opt: true
    }, {
      no: 52,
      name: "marketplace_leaderboard_disabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 53,
      name: "new_chat_nudge_all_to_smart_auto",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 54,
      name: "models_auto_only",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 55,
      name: "new_chat_nudge_all_to_smart_auto_optimize_for",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 56,
      name: "enforce_hooks_readiness",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 58,
      name: "llm_gateway",
      kind: "message",
      T: LlmGatewaySettings,
      opt: true
    }, {
      no: 63,
      name: "origin_disabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 64,
      name: "user_agent_store_skills_sync_settings",
      kind: "message",
      T: UserAgentStoreSkillsSyncSettings,
      opt: true
    }, {
      no: 65,
      name: "sand_group_access_mode",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(SandGroupAccessMode),
      opt: true
    }, {
      no: 66,
      name: "sand_group_access_enabled_group_ids",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      repeated: true
    }, {
      no: 67,
      name: "update_sand_group_access_groups",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 69,
      name: "sand_auto_review_controls",
      kind: "message",
      T: SandAutoReviewControls,
      opt: true
    }, {
      no: 74,
      name: "projects_settings",
      kind: "message",
      T: ProjectsSettings,
      opt: true
    }, {
      no: 75,
      name: "allow_skills_cli_installs",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 79,
      name: "cloud_agent_group_access_mode",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(CloudAgentGroupAccessMode),
      opt: true
    }, {
      no: 80,
      name: "cloud_agent_group_access_enabled_group_ids",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      repeated: true
    }, {
      no: 81,
      name: "update_cloud_agent_group_access_groups",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 82,
      name: "allow_unlisted_plugins_and_mcp_servers",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.UpdateTeamAdminSettingsResponse
     */
    const UpdateTeamAdminSettingsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamAdminSettingsResponse", []);

    /**
     * @generated from message aiserver.v1.UpdateTeamInviteLinkTTLSettingRequest
     */
    const UpdateTeamInviteLinkTTLSettingRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamInviteLinkTTLSettingRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "invite_link_max_ttl_seconds",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.UpdateTeamInviteLinkTTLSettingResponse
     */
    const UpdateTeamInviteLinkTTLSettingResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamInviteLinkTTLSettingResponse", []);

    /**
     * @generated from message aiserver.v1.UpdateTeamMemberInviteSettingRequest
     */
    const UpdateTeamMemberInviteSettingRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamMemberInviteSettingRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "restrict_invites_to_admins",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.UpdateTeamMemberInviteSettingResponse
     */
    const UpdateTeamMemberInviteSettingResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamMemberInviteSettingResponse", []);

    /**
     * @generated from message aiserver.v1.UpdateTeamDefaultMemberBillingTierRequest
     */
    const UpdateTeamDefaultMemberBillingTierRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamDefaultMemberBillingTierRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "billing_tier",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(TeamMemberBillingTier),
      opt: true
    }]);