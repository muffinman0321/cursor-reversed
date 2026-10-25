const ImportTeamGroupMcpAllowlistRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ImportTeamGroupMcpAllowlistRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "group_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "file_json",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "dry_run",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "base_fingerprint",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "use_file_row_keys",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 7,
      name: "acknowledge_replaces_team_policy",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.ImportTeamGroupMcpAllowlistResponse
     */
    const ImportTeamGroupMcpAllowlistResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ImportTeamGroupMcpAllowlistResponse", () => [{
      no: 1,
      name: "result",
      kind: "message",
      T: McpAllowlistImportResult
    }]);

    /**
     * @generated from message aiserver.v1.ResetTeamGroupAgentRunModeToAutoReviewRequest
     */
    const ResetTeamGroupAgentRunModeToAutoReviewRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ResetTeamGroupAgentRunModeToAutoReviewRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "group_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }]);

    /**
     * @generated from message aiserver.v1.ResetTeamGroupAgentRunModeToAutoReviewResponse
     */
    const ResetTeamGroupAgentRunModeToAutoReviewResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ResetTeamGroupAgentRunModeToAutoReviewResponse", () => [{
      no: 1,
      name: "issued_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamGroupModelAllowlistRequest
     */
    const GetTeamGroupModelAllowlistRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamGroupModelAllowlistRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "group_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamGroupModelAllowlistResponse
     */
    const GetTeamGroupModelAllowlistResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamGroupModelAllowlistResponse", () => [{
      no: 1,
      name: "model_allowlist",
      kind: "message",
      T: ModelAllowlist,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.UpdateTeamGroupModelAllowlistRequest
     */
    const UpdateTeamGroupModelAllowlistRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamGroupModelAllowlistRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "group_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 3,
      name: "model_allowlist",
      kind: "message",
      T: ModelAllowlist,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.UpdateTeamGroupModelAllowlistResponse
     */
    const UpdateTeamGroupModelAllowlistResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamGroupModelAllowlistResponse", []);

    /**
     * @generated from message aiserver.v1.GetTeamGroupAutoReviewSettingsRequest
     */
    const GetTeamGroupAutoReviewSettingsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamGroupAutoReviewSettingsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "group_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamGroupAutoReviewSettingsResponse
     */
    const GetTeamGroupAutoReviewSettingsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamGroupAutoReviewSettingsResponse", () => [{
      no: 1,
      name: "auto_review",
      kind: "message",
      T: AutoReviewInstructions
    }]);

    /**
     * @generated from message aiserver.v1.UpdateTeamGroupAutoReviewSettingsRequest
     */
    const UpdateTeamGroupAutoReviewSettingsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamGroupAutoReviewSettingsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "group_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 3,
      name: "auto_review",
      kind: "message",
      T: AutoReviewInstructions
    }]);

    /**
     * @generated from message aiserver.v1.UpdateTeamGroupAutoReviewSettingsResponse
     */
    const UpdateTeamGroupAutoReviewSettingsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamGroupAutoReviewSettingsResponse", []);

    /**
     * @generated from message aiserver.v1.GetTeamSandNetworkSettingsRequest
     */
    const GetTeamSandNetworkSettingsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamSandNetworkSettingsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamSandNetworkSettingsResponse
     */
    const GetTeamSandNetworkSettingsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamSandNetworkSettingsResponse", () => [{
      no: 1,
      name: "sand_network_controls",
      kind: "message",
      T: SandNetworkControls
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamGrokBotTrialRequest
     */
    const GetTeamGrokBotTrialRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamGrokBotTrialRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamGrokBotTrialResponse
     */
    const GetTeamGrokBotTrialResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamGrokBotTrialResponse", () => [{
      no: 1,
      name: "active",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "expires_at",
      kind: "message",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.Timestamp
    }]);

    /**
     * Server-side filter for the team-admin Grok Bot agent inventory. All
     * dimensions compose (AND); the *_UNSPECIFIED zero values mean "no
     * constraint".
     *
     * @generated from message aiserver.v1.TeamGrokBotAdminAgentFilter
     */
    const TeamGrokBotAdminAgentFilter = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TeamGrokBotAdminAgentFilter", () => [{
      no: 1,
      name: "state",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(TeamGrokBotAdminAgentFilter_State)
    }, {
      no: 2,
      name: "shareability",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(TeamGrokBotAdminAgentFilter_Shareability)
    }, {
      no: 3,
      name: "owner_user_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "kind",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(TeamGrokBotAdminAgentFilter_Kind)
    }, {
      no: 5,
      name: "name_query",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from enum aiserver.v1.TeamGrokBotAdminAgentFilter.State
     */
    const TeamGrokBotAdminAgentFilter_State = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.TeamGrokBotAdminAgentFilter.State", [{
      no: 0,
      name: "STATE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "STATE_ACTIVE",
      localName: "ACTIVE"
    }, {
      no: 2,
      name: "STATE_DELETED",
      localName: "DELETED"
    }]);

    /**
     * @generated from enum aiserver.v1.TeamGrokBotAdminAgentFilter.Shareability
     */
    const TeamGrokBotAdminAgentFilter_Shareability = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.TeamGrokBotAdminAgentFilter.Shareability", [{
      no: 0,
      name: "SHAREABILITY_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "SHAREABILITY_PERSONAL",
      localName: "PERSONAL"
    }, {
      no: 2,
      name: "SHAREABILITY_TEAM_SHARED",
      localName: "TEAM_SHARED"
    }]);

    /**
     * @generated from enum aiserver.v1.TeamGrokBotAdminAgentFilter.Kind
     */
    const TeamGrokBotAdminAgentFilter_Kind = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.TeamGrokBotAdminAgentFilter.Kind", [{
      no: 0,
      name: "KIND_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "KIND_AGENT",
      localName: "AGENT"
    }, {
      no: 2,
      name: "KIND_ROOM",
      localName: "ROOM"
    }]);

    /**
     * @generated from message aiserver.v1.ListTeamGrokBotAgentsAdminRequest
     */
    const ListTeamGrokBotAgentsAdminRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListTeamGrokBotAgentsAdminRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "page_size",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "page_token",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "filter",
      kind: "message",
      T: TeamGrokBotAdminAgentFilter
    }]);

    /**
     * A room an agent is seated in. Computed at read time from
     * grok_bot_room_member (the single source of truth for seats) — never stored
     * or denormalized.
     *
     * @generated from message aiserver.v1.TeamGrokBotAdminRoomRef
     */
    const TeamGrokBotAdminRoomRef = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TeamGrokBotAdminRoomRef", () => [{
      no: 1,
      name: "room_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.TeamGrokBotAdminAgentRow
     */
    const TeamGrokBotAdminAgentRow = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TeamGrokBotAdminAgentRow", () => [{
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
      name: "owner_user_email",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "owner_user_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 6,
      name: "is_team_agent",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 7,
      name: "kind",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 8,
      name: "created_at",
      kind: "message",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.Timestamp
    }, {
      no: 9,
      name: "deleted_at",
      kind: "message",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.Timestamp
    }, {
      no: 10,
      name: "rooms",
      kind: "message",
      T: TeamGrokBotAdminRoomRef,
      repeated: true
    }, {
      no: 11,
      name: "owner_display_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 12,
      name: "avatar_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 13,
      name: "avatar_shape",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 14,
      name: "avatar_color",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 15,
      name: "audience",
      kind: "message",
      T: TeamGrokBotDefaultAudience
    }, {
      no: 16,
      name: "is_published",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.ListTeamGrokBotAgentsAdminResponse
     */
    const ListTeamGrokBotAgentsAdminResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListTeamGrokBotAgentsAdminResponse", () => [{
      no: 1,
      name: "rows",
      kind: "message",
      T: TeamGrokBotAdminAgentRow,
      repeated: true
    }, {
      no: 2,
      name: "next_page_token",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "team_default_bots_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.UpdateTeamSandNetworkSettingsRequest
     */
    const UpdateTeamSandNetworkSettingsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamSandNetworkSettingsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "sand_network_controls",
      kind: "message",
      T: SandNetworkControls
    }]);

    /**
     * @generated from message aiserver.v1.UpdateTeamSandNetworkSettingsResponse
     */
    const UpdateTeamSandNetworkSettingsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamSandNetworkSettingsResponse", []);

    /**
     * @generated from message aiserver.v1.GetTeamGroupSandNetworkSettingsRequest
     */
    const GetTeamGroupSandNetworkSettingsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamGroupSandNetworkSettingsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "group_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamGroupSandNetworkSettingsResponse
     */
    const GetTeamGroupSandNetworkSettingsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamGroupSandNetworkSettingsResponse", () => [{
      no: 1,
      name: "sand_network_controls",
      kind: "message",
      T: SandNetworkControls
    }, {
      no: 2,
      name: "team_sand_network_controls",
      kind: "message",
      T: SandNetworkControls
    }]);

    /**
     * @generated from message aiserver.v1.UpdateTeamGroupSandNetworkSettingsRequest
     */
    const UpdateTeamGroupSandNetworkSettingsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamGroupSandNetworkSettingsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "group_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 3,
      name: "sand_network_controls",
      kind: "message",
      T: SandNetworkControls
    }]);

    /**
     * @generated from message aiserver.v1.UpdateTeamGroupSandNetworkSettingsResponse
     */
    const UpdateTeamGroupSandNetworkSettingsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamGroupSandNetworkSettingsResponse", []);

    /**
     * The stored GROUP row for Grok Bot capabilities. Every field is an opinion
     * the group holds on top of the team; INHERIT / UNSPECIFIED ceiling / empty
     * lists state no opinion. Resolution is most permissive wins: Cloud Agents
     * and local egress are allowed if the team OR any opinionated group allows,
     * the ceiling is the loosest across owners, and Auto-review is enforced only
     * when every opinionated owner enforces it (an explicit OFF lifts the team's
     * enforce for this group's members). Rule lists union with the team's.
     *
     * @generated from message aiserver.v1.GrokBotGroupCapabilities
     */
    const GrokBotGroupCapabilities = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GrokBotGroupCapabilities", () => [{
      no: 1,
      name: "cloud_agents",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(GrokBotGroupTriState)
    }, {
      no: 2,
      name: "local_execution_ceiling",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(LocalToolPermissionCeiling)
    }, {
      no: 3,
      name: "local_egress_allowed",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(GrokBotGroupTriState)
    }, {
      no: 4,
      name: "enforce_auto_review",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(GrokBotGroupTriState)
    }, {
      no: 5,
      name: "auto_review_rules",
      kind: "message",
      T: GrokBotAutoReviewRules
    }, {
      no: 6,
      name: "agent_email",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(GrokBotGroupTriState)
    }]);

    /**
     * The team's own Grok Bot capability values, returned alongside a group row
     * so the dashboard can show what a member of the group actually gets and
     * label the group's "Use team setting" state without a second read.
     *
     * @generated from message aiserver.v1.GrokBotTeamCapabilities
     */
    const GrokBotTeamCapabilities = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GrokBotTeamCapabilities", () => [{
      no: 1,
      name: "cloud_agents_allowed",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "local_execution_ceiling",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(LocalToolPermissionCeiling)
    }, {
      no: 3,
      name: "local_egress_allowed",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "enforce_auto_review",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "auto_review_rules",
      kind: "message",
      T: GrokBotAutoReviewRules
    }, {
      no: 6,
      name: "agent_email_allowed",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamGroupGrokBotCapabilitiesRequest
     */
    const GetTeamGroupGrokBotCapabilitiesRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamGroupGrokBotCapabilitiesRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "group_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamGroupGrokBotCapabilitiesResponse
     */
    const GetTeamGroupGrokBotCapabilitiesResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamGroupGrokBotCapabilitiesResponse", () => [{
      no: 1,
      name: "capabilities",
      kind: "message",
      T: GrokBotGroupCapabilities
    }, {
      no: 2,
      name: "team_capabilities",
      kind: "message",
      T: GrokBotTeamCapabilities
    }]);

    /**
     * Field-scoped write for one group's Grok Bot capability row. An UNSPECIFIED
     * tri-state, an absent ceiling, or an absent rules message preserves the
     * stored value; INHERIT (or an UNSPECIFIED ceiling when present) clears the
     * group's opinion back to "use team setting".
     *
     * @generated from message aiserver.v1.UpdateTeamGroupGrokBotCapabilitiesRequest
     */
    const UpdateTeamGroupGrokBotCapabilitiesRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamGroupGrokBotCapabilitiesRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "group_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 3,
      name: "cloud_agents",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(GrokBotGroupTriState)
    }, {
      no: 4,
      name: "local_execution_ceiling",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(LocalToolPermissionCeiling),
      opt: true
    }, {
      no: 5,
      name: "local_egress_allowed",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(GrokBotGroupTriState)
    }, {
      no: 6,
      name: "enforce_auto_review",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(GrokBotGroupTriState)
    }, {
      no: 7,
      name: "auto_review_rules",
      kind: "message",
      T: GrokBotAutoReviewRules
    }, {
      no: 8,
      name: "agent_email",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(GrokBotGroupTriState)
    }]);

    /**
     * @generated from message aiserver.v1.UpdateTeamGroupGrokBotCapabilitiesResponse
     */
    const UpdateTeamGroupGrokBotCapabilitiesResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamGroupGrokBotCapabilitiesResponse", []);

    /**
     * @generated from message aiserver.v1.GetTeamGroupSmartAutoSettingsRequest
     */
    const GetTeamGroupSmartAutoSettingsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamGroupSmartAutoSettingsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "group_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamGroupSmartAutoSettingsResponse
     */
    const GetTeamGroupSmartAutoSettingsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamGroupSmartAutoSettingsResponse", () => [{
      no: 1,
      name: "settings",
      kind: "message",
      T: SmartAutoSettings
    }, {
      no: 2,
      name: "can_enable",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "new_chat_nudge_all_to_smart_auto",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 4,
      name: "models_auto_only",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 5,
      name: "new_chat_nudge_all_to_smart_auto_optimize_for",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.UpdateTeamGroupSmartAutoSettingsRequest
     */
    const UpdateTeamGroupSmartAutoSettingsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamGroupSmartAutoSettingsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "group_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 3,
      name: "settings",
      kind: "message",
      T: SmartAutoSettings
    }, {
      no: 4,
      name: "new_chat_nudge_all_to_smart_auto",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 5,
      name: "models_auto_only",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 6,
      name: "new_chat_nudge_all_to_smart_auto_optimize_for",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.UpdateTeamGroupSmartAutoSettingsResponse
     */
    const UpdateTeamGroupSmartAutoSettingsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamGroupSmartAutoSettingsResponse", []);

    /**
     * @generated from message aiserver.v1.CreateTeamGroupAnthropicCyberEnrollmentUrlRequest
     */
    const CreateTeamGroupAnthropicCyberEnrollmentUrlRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateTeamGroupAnthropicCyberEnrollmentUrlRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "group_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }]);

    /**
     * @generated from message aiserver.v1.CreateTeamGroupAnthropicCyberEnrollmentUrlResponse
     */
    const CreateTeamGroupAnthropicCyberEnrollmentUrlResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateTeamGroupAnthropicCyberEnrollmentUrlResponse", () => [{
      no: 1,
      name: "enrollment_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "user_profile_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.RequestTeamGroupAnthropicEfsRequest
     */
    const RequestTeamGroupAnthropicEfsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RequestTeamGroupAnthropicEfsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "group_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }]);

    /**
     * @generated from message aiserver.v1.RequestTeamGroupAnthropicEfsResponse
     */
    const RequestTeamGroupAnthropicEfsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RequestTeamGroupAnthropicEfsResponse", () => [{
      no: 1,
      name: "anthropic_efs_status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(AnthropicEfsStatus)
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamAnthropicEfsStatusRequest
     */
    const GetTeamAnthropicEfsStatusRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamAnthropicEfsStatusRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamAnthropicEfsStatusResponse
     */
    const GetTeamAnthropicEfsStatusResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamAnthropicEfsStatusResponse", () => [{
      no: 1,
      name: "organization_anthropic_efs_status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(AnthropicEfsStatus)
    }, {
      no: 2,
      name: "can_request_anthropic_efs",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.ListTeamGroupScimDirectoriesRequest
     */
    const ListTeamGroupScimDirectoriesRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListTeamGroupScimDirectoriesRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.ListTeamGroupScimDirectoriesResponse
     */
    const ListTeamGroupScimDirectoriesResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListTeamGroupScimDirectoriesResponse", () => [{
      no: 1,
      name: "directories",
      kind: "message",
      T: ScimDirectory,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.ListTeamGroupScimGroupsFromUpstreamRequest
     */
    const ListTeamGroupScimGroupsFromUpstreamRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListTeamGroupScimGroupsFromUpstreamRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "scim_directory_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }]);

    /**
     * @generated from message aiserver.v1.ListTeamGroupScimGroupsFromUpstreamResponse
     */
    const ListTeamGroupScimGroupsFromUpstreamResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListTeamGroupScimGroupsFromUpstreamResponse", () => [{
      no: 1,
      name: "groups",
      kind: "message",
      T: ScimUpstreamGroup,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.ListTeamGroupScimTargetMappingsRequest
     */
    const ListTeamGroupScimTargetMappingsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListTeamGroupScimTargetMappingsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "group_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ListTeamGroupScimTargetMappingsResponse
     */
    const ListTeamGroupScimTargetMappingsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListTeamGroupScimTargetMappingsResponse", () => [{
      no: 1,
      name: "mappings",
      kind: "message",
      T: ScimTargetMapping,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.CreateTeamGroupScimTargetMappingRequest
     */
    const CreateTeamGroupScimTargetMappingRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateTeamGroupScimTargetMappingRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "group_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 3,
      name: "scim_directory_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 4,
      name: "scim_group_external_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.CreateTeamGroupScimTargetMappingResponse
     */
    const CreateTeamGroupScimTargetMappingResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateTeamGroupScimTargetMappingResponse", () => [{
      no: 1,
      name: "mapping",
      kind: "message",
      T: ScimTargetMapping
    }]);

    /**
     * @generated from message aiserver.v1.DeleteTeamGroupScimTargetMappingRequest
     */
    const DeleteTeamGroupScimTargetMappingRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeleteTeamGroupScimTargetMappingRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "group_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 3,
      name: "scim_target_mapping_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }]);

    /**
     * @generated from message aiserver.v1.DeleteTeamGroupScimTargetMappingResponse
     */
    const DeleteTeamGroupScimTargetMappingResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeleteTeamGroupScimTargetMappingResponse", []);

    /**
     * @generated from message aiserver.v1.SwitchTeamPrivacyModeRequest
     */
    const SwitchTeamPrivacyModeRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SwitchTeamPrivacyModeRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "privacy_mode_forced",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "privacy_mode",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(_privacy_mode_pb_js__WEBPACK_IMPORTED_MODULE_2__.PrivacyMode)
    }]);

    /**
     * @generated from message aiserver.v1.SwitchTeamPrivacyModeResponse
     */
    const SwitchTeamPrivacyModeResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SwitchTeamPrivacyModeResponse", []);

    /**
     * @generated from message aiserver.v1.GetTeamPrivacyModeForcedRequest
     */
    const GetTeamPrivacyModeForcedRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamPrivacyModeForcedRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamPrivacyModeForcedResponse
     */
    const GetTeamPrivacyModeForcedResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamPrivacyModeForcedResponse", () => [{
      no: 1,
      name: "privacy_mode_forced",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "privacy_mode",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(_privacy_mode_pb_js__WEBPACK_IMPORTED_MODULE_2__.PrivacyMode)
    }, {
      no: 3,
      name: "privacy_mode_migration_opted_out",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);