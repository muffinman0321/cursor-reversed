const TeamAdminModelRef_ModelParameterValue = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TeamAdminModelRef.ModelParameterValue", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "value",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "TeamAdminModelRef_ModelParameterValue"
    });

    /**
     * @generated from message aiserver.v1.TeamAdminNewChatModelResetRule
     */
    const TeamAdminNewChatModelResetRule = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TeamAdminNewChatModelResetRule", () => [{
      no: 1,
      name: "source_model",
      kind: "message",
      T: TeamAdminModelRef
    }, {
      no: 2,
      name: "target_model",
      kind: "message",
      T: TeamAdminModelRef
    }]);

    /**
     * @generated from message aiserver.v1.TeamAdminNewChatModelResetSettings
     */
    const TeamAdminNewChatModelResetSettings = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TeamAdminNewChatModelResetSettings", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "rules",
      kind: "message",
      T: TeamAdminNewChatModelResetRule,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.LocalToolControls
     */
    const LocalToolControls = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.LocalToolControls", () => [{
      no: 1,
      name: "permission_ceiling",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(LocalToolPermissionCeiling)
    }]);

    /**
     * @generated from message aiserver.v1.SandNetworkControls
     */
    const SandNetworkControls = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SandNetworkControls", () => [{
      no: 1,
      name: "egress_mode",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(SandEgressMode)
    }, {
      no: 2,
      name: "allowlist",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 3,
      name: "locked",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.SandActionAuditSettings
     */
    const SandActionAuditSettings = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SandActionAuditSettings", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * Team-admin controls for Sand Auto-review. Bot-owned and separate from the
     * IDE-shared `TeamAdminSettings.auto_review`: that field is cleared for
     * NO_STORAGE teams and withheld from members under some Auto Run modes, none
     * of which applies here. On the per-member read, team groups fold onto it
     * most permissive wins (see GrokBotGroupCapabilities): a group may lift the
     * enforce for its members and its rule lists union with the team's.
     *
     * @generated from message aiserver.v1.SandAutoReviewControls
     */
    const SandAutoReviewControls = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SandAutoReviewControls", () => [{
      no: 1,
      name: "enforce_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 2,
      name: "allow_instructions",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 3,
      name: "block_instructions",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 4,
      name: "update_instructions",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * Team-admin control over routing Sand box egress through a member's own
     * desktop. Absent or true lets members decide; false forces their toggle off.
     *
     * @generated from message aiserver.v1.SandLocalEgressControls
     */
    const SandLocalEgressControls = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SandLocalEgressControls", () => [{
      no: 1,
      name: "allowed",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * Team-admin override for public Grok Bot template sharing. Separate from
     * enterprise bulk admin settings so Teams and Enterprise can both write it.
     * Unset `policy` means follow Statsig `sand_share_bot_export_policy`. When
     * set, the enum wins: all, team_only, or none. Portal currently writes only
     * all / team_only.
     *
     * @generated from message aiserver.v1.SandShareBotExportSettings
     */
    const SandShareBotExportSettings = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SandShareBotExportSettings", () => [{
      no: 1,
      name: "policy",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamSandShareBotExportSettingsRequest
     */
    const GetTeamSandShareBotExportSettingsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamSandShareBotExportSettingsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamSandShareBotExportSettingsResponse
     */
    const GetTeamSandShareBotExportSettingsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamSandShareBotExportSettingsResponse", () => [{
      no: 1,
      name: "settings",
      kind: "message",
      T: SandShareBotExportSettings
    }, {
      no: 2,
      name: "effective_policy",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.UpdateTeamSandShareBotExportSettingsRequest
     */
    const UpdateTeamSandShareBotExportSettingsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamSandShareBotExportSettingsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "policy",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.UpdateTeamSandShareBotExportSettingsResponse
     */
    const UpdateTeamSandShareBotExportSettingsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamSandShareBotExportSettingsResponse", []);

    /**
     * @generated from message aiserver.v1.GrokBotAutoReviewRules
     */
    const GrokBotAutoReviewRules = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GrokBotAutoReviewRules", () => [{
      no: 1,
      name: "allow_instructions",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 2,
      name: "block_instructions",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * Field-scoped write for the Grok Bot capability rows; an absent field preserves the stored value.
     *
     * @generated from message aiserver.v1.UpdateTeamGrokBotCapabilitiesRequest
     */
    const UpdateTeamGrokBotCapabilitiesRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamGrokBotCapabilitiesRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "action_recording",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 3,
      name: "enforce_auto_review",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 4,
      name: "auto_review_rules",
      kind: "message",
      T: GrokBotAutoReviewRules
    }, {
      no: 5,
      name: "local_execution_ceiling",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(LocalToolPermissionCeiling),
      opt: true
    }, {
      no: 6,
      name: "local_egress_allowed",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 7,
      name: "agent_email_allowed",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 8,
      name: "box_sudo_disallowed",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 9,
      name: "cloud_agent_secret_forwarding_allowed",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 10,
      name: "meetings_allowed",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 11,
      name: "pages_team_sharing_allowed",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.UpdateTeamGrokBotCapabilitiesResponse
     */
    const UpdateTeamGrokBotCapabilitiesResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamGrokBotCapabilitiesResponse", []);

    /**
     * @generated from message aiserver.v1.SandHibernatedOwnerVmTerminationSettings
     */
    const SandHibernatedOwnerVmTerminationSettings = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SandHibernatedOwnerVmTerminationSettings", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "minimum_hibernation_days",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "deletes_files",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamSandHibernatedOwnerVmTerminationSettingsRequest
     */
    const GetTeamSandHibernatedOwnerVmTerminationSettingsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamSandHibernatedOwnerVmTerminationSettingsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamSandHibernatedOwnerVmTerminationSettingsResponse
     */
    const GetTeamSandHibernatedOwnerVmTerminationSettingsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamSandHibernatedOwnerVmTerminationSettingsResponse", () => [{
      no: 1,
      name: "settings",
      kind: "message",
      T: SandHibernatedOwnerVmTerminationSettings
    }]);

    /**
     * @generated from message aiserver.v1.UpdateTeamSandHibernatedOwnerVmTerminationSettingsRequest
     */
    const UpdateTeamSandHibernatedOwnerVmTerminationSettingsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamSandHibernatedOwnerVmTerminationSettingsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "acknowledged",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "acknowledged_file_deletion",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.UpdateTeamSandHibernatedOwnerVmTerminationSettingsResponse
     */
    const UpdateTeamSandHibernatedOwnerVmTerminationSettingsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamSandHibernatedOwnerVmTerminationSettingsResponse", () => [{
      no: 1,
      name: "settings",
      kind: "message",
      T: SandHibernatedOwnerVmTerminationSettings
    }]);

    /**
     * Who gets a TEAM-visible Grok Bot by default. Both empty = nobody (the bot
     * stays opt-in). all_team wins over group_ids: a write that sets it drops the
     * groups, and a read never returns both.
     *
     * @generated from message aiserver.v1.TeamGrokBotDefaultAudience
     */
    const TeamGrokBotDefaultAudience = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TeamGrokBotDefaultAudience", () => [{
      no: 1,
      name: "all_team",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "group_ids",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.TeamGrokBotDefaultAgent
     */
    const TeamGrokBotDefaultAgent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TeamGrokBotDefaultAgent", () => [{
      no: 1,
      name: "agent_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "avatar_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "avatar_shape",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "avatar_color",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 7,
      name: "owner_display_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 8,
      name: "audience",
      kind: "message",
      T: TeamGrokBotDefaultAudience
    }]);

    /**
     * @generated from message aiserver.v1.ListTeamGrokBotDefaultAgentsRequest
     */
    const ListTeamGrokBotDefaultAgentsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListTeamGrokBotDefaultAgentsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "page_size",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 3,
      name: "page_token",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "query",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ListTeamGrokBotDefaultAgentsResponse
     */
    const ListTeamGrokBotDefaultAgentsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListTeamGrokBotDefaultAgentsResponse", () => [{
      no: 1,
      name: "agents",
      kind: "message",
      T: TeamGrokBotDefaultAgent,
      repeated: true
    }, {
      no: 2,
      name: "next_page_token",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * Replaces the bot's whole audience; an empty audience clears it.
     *
     * @generated from message aiserver.v1.SetTeamGrokBotDefaultAudienceRequest
     */
    const SetTeamGrokBotDefaultAudienceRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetTeamGrokBotDefaultAudienceRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "agent_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "audience",
      kind: "message",
      T: TeamGrokBotDefaultAudience
    }]);

    /**
     * @generated from message aiserver.v1.SetTeamGrokBotDefaultAudienceResponse
     */
    const SetTeamGrokBotDefaultAudienceResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetTeamGrokBotDefaultAudienceResponse", () => [{
      no: 1,
      name: "audience",
      kind: "message",
      T: TeamGrokBotDefaultAudience
    }]);

    /**
     * Who may use a TEAM-visible Grok Bot, in the same contract the bot's access
     * card in the app reads and writes (GrokBotAgentAccessState): the Team row,
     * then each listed person and group with its role. A group row may name a
     * group the team has since deleted; it is still removable.
     *
     * @generated from message aiserver.v1.TeamGrokBotAgentAccess
     */
    const TeamGrokBotAgentAccess = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TeamGrokBotAgentAccess", () => [{
      no: 1,
      name: "agent_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "state",
      kind: "message",
      T: _grok_bot_access_pb_js__WEBPACK_IMPORTED_MODULE_8__.GrokBotAgentAccessState
    }, {
      no: 3,
      name: "creator_user_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.ListTeamGrokBotAgentAccessRequest
     */
    const ListTeamGrokBotAgentAccessRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListTeamGrokBotAgentAccessRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "agent_ids",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 3,
      name: "lists_cross_tier_principals",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.ListTeamGrokBotAgentAccessResponse
     */
    const ListTeamGrokBotAgentAccessResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListTeamGrokBotAgentAccessResponse", () => [{
      no: 1,
      name: "agents",
      kind: "message",
      T: TeamGrokBotAgentAccess,
      repeated: true
    }, {
      no: 2,
      name: "enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "setting_up_agent_ids",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * Makes the bot's access exactly `update.principals`: the Team row is on when
     * a team principal is among them. Refused (FAILED_PRECONDITION) when the Team
     * row is off and nobody else is listed, and (ABORTED) when the bot's access
     * changed since the state the update's token came from, so two admins never
     * half-overwrite each other.
     *
     * @generated from message aiserver.v1.SetTeamGrokBotAgentAccessRequest
     */
    const SetTeamGrokBotAgentAccessRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetTeamGrokBotAgentAccessRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "agent_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "update",
      kind: "message",
      T: _grok_bot_access_pb_js__WEBPACK_IMPORTED_MODULE_8__.GrokBotAgentAccessUpdate
    }]);

    /**
     * @generated from message aiserver.v1.SetTeamGrokBotAgentAccessResponse
     */
    const SetTeamGrokBotAgentAccessResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetTeamGrokBotAgentAccessResponse", () => [{
      no: 1,
      name: "access",
      kind: "message",
      T: TeamGrokBotAgentAccess
    }]);

    /**
     * @generated from message aiserver.v1.GlassSettings
     */
    const GlassSettings = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GlassSettings", () => [{
      no: 1,
      name: "allowed_user_ids",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      repeated: true
    }, {
      no: 2,
      name: "allow_all_team_members",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ModelAllowlistParameterRestriction
     */
    const ModelAllowlistParameterRestriction = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ModelAllowlistParameterRestriction", () => [{
      no: 1,
      name: "allowed_values",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * Grant for catalog values flagged `defaultBlockedInAdminAllowlist` (e.g. Opus
     * 4.7 `cyber=true`). Unlike `ModelAllowlistParameterRestriction` (a *narrowing*
     * of default-allowed values), a grant is a *widening* opt-in for a value that
     * is blocked by default. The two have opposite merge polarity: restrictions
     * intersect across owners (silence = allow-all), grants union across owners
     * (silence = no grant, an opt-in on any owner wins).
     *
     * @generated from message aiserver.v1.ModelAllowlistParameterGrant
     */
    const ModelAllowlistParameterGrant = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ModelAllowlistParameterGrant", () => [{
      no: 1,
      name: "granted_values",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.ModelAllowlistModelEntry
     */
    const ModelAllowlistModelEntry = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ModelAllowlistModelEntry", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "parameter_restrictions",
      kind: "map",
      K: 9 /* ScalarType.STRING */,
      V: {
        kind: "message",
        T: ModelAllowlistParameterRestriction
      }
    }, {
      no: 3,
      name: "parameter_grants",
      kind: "map",
      K: 9 /* ScalarType.STRING */,
      V: {
        kind: "message",
        T: ModelAllowlistParameterGrant
      }
    }, {
      no: 4,
      name: "default_parameter_values",
      kind: "message",
      T: TeamAdminModelRef_ModelParameterValue,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.ModelAllowlistProviderEntry
     */
    const ModelAllowlistProviderEntry = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ModelAllowlistProviderEntry", () => [{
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
        T: ModelAllowlistModelEntry
      }
    }]);

    /**
     * @generated from message aiserver.v1.ModelAllowlistByokEntry
     */
    const ModelAllowlistByokEntry = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ModelAllowlistByokEntry", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "models",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * Per-provider BYOK (Bring Your Own Key) toggles. Each field controls whether
     * team members may use a personal API key of that kind. Only consulted when
     * the ModelAllowlist gates are active AND the master `byok_disabled` switch
     * on TeamAdminSettings is false.
     *
     * @generated from message aiserver.v1.ModelAllowlistByok
     */
    const ModelAllowlistByok = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ModelAllowlistByok", () => [{
      no: 1,
      name: "openai",
      kind: "message",
      T: ModelAllowlistByokEntry,
      opt: true
    }, {
      no: 2,
      name: "anthropic",
      kind: "message",
      T: ModelAllowlistByokEntry,
      opt: true
    }, {
      no: 3,
      name: "google",
      kind: "message",
      T: ModelAllowlistByokEntry,
      opt: true
    }, {
      no: 4,
      name: "azure",
      kind: "message",
      T: ModelAllowlistByokEntry,
      opt: true
    }, {
      no: 5,
      name: "bedrock",
      kind: "message",
      T: ModelAllowlistByokEntry,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ModelAllowlist
     */
    const ModelAllowlist = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ModelAllowlist", () => [{
      no: 1,
      name: "new_provider_default",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(ModelAllowlist_DefaultBehavior)
    }, {
      no: 2,
      name: "new_model_default",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(ModelAllowlist_DefaultBehavior)
    }, {
      no: 3,
      name: "providers",
      kind: "map",
      K: 9 /* ScalarType.STRING */,
      V: {
        kind: "message",
        T: ModelAllowlistProviderEntry
      }
    }, {
      no: 4,
      name: "byok",
      kind: "message",
      T: ModelAllowlistByok,
      opt: true
    }, {
      no: 5,
      name: "new_model_default_enabled_at",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 6,
      name: "new_first_party_model_default",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(ModelAllowlist_FirstPartyModelDefault),
      opt: true
    }, {
      no: 7,
      name: "can_set_first_party_default_manually",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 8,
      name: "new_first_party_model_default_enabled_at",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 9,
      name: "first_party_pending_models",
      kind: "message",
      T: FirstPartyPendingModel,
      repeated: true
    }]);

    /**
     * @generated from enum aiserver.v1.ModelAllowlist.DefaultBehavior
     */
    const ModelAllowlist_DefaultBehavior = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.ModelAllowlist.DefaultBehavior", [{
      no: 0,
      name: "DEFAULT_BEHAVIOR_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "DEFAULT_BEHAVIOR_ENABLED",
      localName: "ENABLED"
    }, {
      no: 2,
      name: "DEFAULT_BEHAVIOR_DISABLED",
      localName: "DISABLED"
    }]);

    /**
     * Default for net-new Cursor (first-party) models with no explicit row.
     * UNSPECIFIED means "unset": writes preserve the stored value (stale
     * clients cannot wipe it) and reads fall back from `new_model_default`
     * (enabled -> immediately, disabled -> manually) so pre-split allowlists
     * keep working.
     *
     * @generated from enum aiserver.v1.ModelAllowlist.FirstPartyModelDefault
     */
    const ModelAllowlist_FirstPartyModelDefault = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.ModelAllowlist.FirstPartyModelDefault", [{
      no: 0,
      name: "FIRST_PARTY_MODEL_DEFAULT_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "FIRST_PARTY_MODEL_DEFAULT_IMMEDIATELY",
      localName: "IMMEDIATELY"
    }, {
      no: 2,
      name: "FIRST_PARTY_MODEL_DEFAULT_AFTER_7_DAYS",
      localName: "AFTER_7_DAYS"
    }, {
      no: 3,
      name: "FIRST_PARTY_MODEL_DEFAULT_MANUALLY",
      localName: "MANUALLY"
    }]);

    /**
     * One unlisted Cursor model awaiting its new-model review window (see
     * `ModelAllowlist.first_party_pending_models`).
     *
     * @generated from message aiserver.v1.FirstPartyPendingModel
     */
    const FirstPartyPendingModel = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.FirstPartyPendingModel", () => [{
      no: 1,
      name: "mcid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "enables_at",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }]);

    /**
     * Response-only non-secret status for the Team-Managed Gateway Credential on
     * team admin settings. Never carries plaintext, ciphertext, prefixes, version,
     * rotation time, or other key material. Ignored on UpdateTeamAdminSettings;
     * credential writes and richer status use the dedicated RPCs below.
     *
     * @generated from message aiserver.v1.LlmGatewayTeamCredentialStatus
     */
    const LlmGatewayTeamCredentialStatus = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.LlmGatewayTeamCredentialStatus", () => [{
      no: 1,
      name: "configured",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * Richer redacted status for the dedicated credential RPCs. Still never
     * carries plaintext, ciphertext, prefixes, wrapping-key ARN, or length.
     *
     * @generated from message aiserver.v1.TeamLlmGatewayCredentialStatus
     */
    const TeamLlmGatewayCredentialStatus = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TeamLlmGatewayCredentialStatus", () => [{
      no: 1,
      name: "configured",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "credential_version",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 3,
      name: "updated_at_epoch_millis",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamLlmGatewayCredentialStatusRequest
     */
    const GetTeamLlmGatewayCredentialStatusRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamLlmGatewayCredentialStatusRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamLlmGatewayCredentialStatusResponse
     */
    const GetTeamLlmGatewayCredentialStatusResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamLlmGatewayCredentialStatusResponse", () => [{
      no: 1,
      name: "status",
      kind: "message",
      T: TeamLlmGatewayCredentialStatus
    }]);

    /**
     * Create the team's first gateway credential. Fails if one already exists
     * (use Replace). Write-only: `credential` is never echoed.
     *
     * @generated from message aiserver.v1.SetTeamLlmGatewayCredentialRequest
     */
    const SetTeamLlmGatewayCredentialRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetTeamLlmGatewayCredentialRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "credential",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.SetTeamLlmGatewayCredentialResponse
     */
    const SetTeamLlmGatewayCredentialResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetTeamLlmGatewayCredentialResponse", () => [{
      no: 1,
      name: "status",
      kind: "message",
      T: TeamLlmGatewayCredentialStatus
    }]);

    /**
     * Rotate an existing team gateway credential. Fails if none exists (use Set).
     *
     * @generated from message aiserver.v1.ReplaceTeamLlmGatewayCredentialRequest
     */
    const ReplaceTeamLlmGatewayCredentialRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReplaceTeamLlmGatewayCredentialRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "credential",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ReplaceTeamLlmGatewayCredentialResponse
     */
    const ReplaceTeamLlmGatewayCredentialResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReplaceTeamLlmGatewayCredentialResponse", () => [{
      no: 1,
      name: "status",
      kind: "message",
      T: TeamLlmGatewayCredentialStatus
    }]);

    /**
     * Delete the team's gateway credential. Idempotent when none exists.
     *
     * @generated from message aiserver.v1.ClearTeamLlmGatewayCredentialRequest
     */
    const ClearTeamLlmGatewayCredentialRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ClearTeamLlmGatewayCredentialRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.ClearTeamLlmGatewayCredentialResponse
     */
    const ClearTeamLlmGatewayCredentialResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ClearTeamLlmGatewayCredentialResponse", () => [{
      no: 1,
      name: "status",
      kind: "message",
      T: TeamLlmGatewayCredentialStatus
    }]);

    /**
     * @generated from message aiserver.v1.LlmGatewayModelDiscoverySource
     */
    const LlmGatewayModelDiscoverySource = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.LlmGatewayModelDiscoverySource", () => [{
      no: 1,
      name: "family",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "discovery_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "adapter",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.LlmGatewayModelDiscovery
     */
    const LlmGatewayModelDiscovery = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.LlmGatewayModelDiscovery", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "sources",
      kind: "message",
      T: LlmGatewayModelDiscoverySource,
      repeated: true
    }, {
      no: 3,
      name: "scope",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(LlmGatewayDiscoveryScope)
    }]);

    /**
     * @generated from message aiserver.v1.UpdateTeamLlmGatewayModelDiscoveryRequest
     */
    const UpdateTeamLlmGatewayModelDiscoveryRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamLlmGatewayModelDiscoveryRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "model_discovery",
      kind: "message",
      T: LlmGatewayModelDiscovery
    }]);