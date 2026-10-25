const GrokAdminFeatureControls = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GrokAdminFeatureControls", () => [{
      no: 1,
      name: "enable_file_uploads",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "enable_image_uploads",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "enable_web_search",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "enable_x_search",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "enable_voice_mode",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 6,
      name: "enable_imagine",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 7,
      name: "enable_imagine_chat",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 8,
      name: "enable_grok_chat",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 9,
      name: "enable_dictation",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 10,
      name: "enable_bots",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetGrokAdminFeatureControlsRequest
     */
    const GetGrokAdminFeatureControlsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetGrokAdminFeatureControlsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.GetGrokAdminFeatureControlsResponse
     */
    const GetGrokAdminFeatureControlsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetGrokAdminFeatureControlsResponse", () => [{
      no: 1,
      name: "status",
      kind: "message",
      T: GrokAdminCallStatus
    }, {
      no: 2,
      name: "controls",
      kind: "message",
      T: GrokAdminFeatureControls
    }]);

    /**
     * @generated from message aiserver.v1.UpdateGrokAdminFeatureControlsRequest
     */
    const UpdateGrokAdminFeatureControlsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateGrokAdminFeatureControlsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "field",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(GrokAdminFeatureControlField)
    }, {
      no: 3,
      name: "enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.UpdateGrokAdminFeatureControlsResponse
     */
    const UpdateGrokAdminFeatureControlsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateGrokAdminFeatureControlsResponse", () => [{
      no: 1,
      name: "status",
      kind: "message",
      T: GrokAdminCallStatus
    }, {
      no: 2,
      name: "controls",
      kind: "message",
      T: GrokAdminFeatureControls
    }]);

    /**
     * @generated from message aiserver.v1.GetGrokUserDataControlsRequest
     */
    const GetGrokUserDataControlsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetGrokUserDataControlsRequest", []);

    /**
     * @generated from message aiserver.v1.UpdateGrokUserDataControlsRequest
     */
    const UpdateGrokUserDataControlsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateGrokUserDataControlsRequest", () => [{
      no: 1,
      name: "exclude_from_training",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 2,
      name: "enable_memory",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetGrokUserDataControlsResponse
     */
    const GetGrokUserDataControlsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetGrokUserDataControlsResponse", () => [{
      no: 1,
      name: "status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(GrokUserDataControlsStatus)
    }, {
      no: 2,
      name: "exclude_from_training",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 3,
      name: "enable_memory",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 4,
      name: "exclude_from_training_locked",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.UpdateGrokUserDataControlsResponse
     */
    const UpdateGrokUserDataControlsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateGrokUserDataControlsResponse", () => [{
      no: 1,
      name: "exclude_from_training",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 2,
      name: "enable_memory",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GrokAdminSharingCeiling
     */
    const GrokAdminSharingCeiling = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GrokAdminSharingCeiling", () => [{
      no: 1,
      name: "conversations",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(GrokAdminConversationSharingScope)
    }, {
      no: 2,
      name: "projects",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(GrokAdminProjectSharingScope)
    }, {
      no: 3,
      name: "skills",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(GrokAdminSkillSharingScope)
    }]);

    /**
     * @generated from message aiserver.v1.GetGrokAdminTeamSettingsRequest
     */
    const GetGrokAdminTeamSettingsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetGrokAdminTeamSettingsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.GetGrokAdminTeamSettingsResponse
     */
    const GetGrokAdminTeamSettingsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetGrokAdminTeamSettingsResponse", () => [{
      no: 1,
      name: "status",
      kind: "message",
      T: GrokAdminCallStatus
    }, {
      no: 2,
      name: "conversations_retention_period_days",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 3,
      name: "conversations_retention_period_disabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "conversation_sharing",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(GrokAdminConversationSharingScope)
    }, {
      no: 5,
      name: "project_sharing",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(GrokAdminProjectSharingScope)
    }, {
      no: 6,
      name: "skill_sharing",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(GrokAdminSkillSharingScope)
    }, {
      no: 7,
      name: "organization_ceiling",
      kind: "message",
      T: GrokAdminSharingCeiling
    }]);

    /**
     * @generated from message aiserver.v1.UpdateGrokAdminTeamSettingsRequest
     */
    const UpdateGrokAdminTeamSettingsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateGrokAdminTeamSettingsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "conversations_retention_period_days",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 3,
      name: "conversations_retention_period_disabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 4,
      name: "conversation_sharing",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(GrokAdminConversationSharingScope),
      opt: true
    }, {
      no: 5,
      name: "project_sharing",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(GrokAdminProjectSharingScope),
      opt: true
    }, {
      no: 6,
      name: "skill_sharing",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(GrokAdminSkillSharingScope),
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.UpdateGrokAdminTeamSettingsResponse
     */
    const UpdateGrokAdminTeamSettingsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateGrokAdminTeamSettingsResponse", () => [{
      no: 1,
      name: "status",
      kind: "message",
      T: GrokAdminCallStatus
    }, {
      no: 2,
      name: "conversations_retention_period_days",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 3,
      name: "conversations_retention_period_disabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "conversation_sharing",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(GrokAdminConversationSharingScope)
    }, {
      no: 5,
      name: "project_sharing",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(GrokAdminProjectSharingScope)
    }, {
      no: 6,
      name: "skill_sharing",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(GrokAdminSkillSharingScope)
    }, {
      no: 7,
      name: "organization_ceiling",
      kind: "message",
      T: GrokAdminSharingCeiling
    }]);

    /**
     * @generated from message aiserver.v1.GetGrokAdminOrganizationControlsRequest
     */
    const GetGrokAdminOrganizationControlsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetGrokAdminOrganizationControlsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * Days unset and disabled false means the organization has not set an override.
     *
     * @generated from message aiserver.v1.GetGrokAdminOrganizationControlsResponse
     */
    const GetGrokAdminOrganizationControlsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetGrokAdminOrganizationControlsResponse", () => [{
      no: 1,
      name: "status",
      kind: "message",
      T: GrokAdminCallStatus
    }, {
      no: 2,
      name: "conversations_retention_period_days",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 3,
      name: "conversations_retention_period_disabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "conversation_sharing",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(GrokAdminConversationSharingScope)
    }, {
      no: 5,
      name: "project_sharing",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(GrokAdminProjectSharingScope)
    }, {
      no: 6,
      name: "skill_sharing",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(GrokAdminSkillSharingScope)
    }, {
      no: 7,
      name: "disable_dictation",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 8,
      name: "disable_bots",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 9,
      name: "disable_private_chats",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.UpdateGrokAdminOrganizationControlsRequest
     */
    const UpdateGrokAdminOrganizationControlsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateGrokAdminOrganizationControlsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "retention",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(GrokAdminOrganizationRetentionUpdate)
    }, {
      no: 3,
      name: "conversations_retention_period_days",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 4,
      name: "conversation_sharing",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(GrokAdminConversationSharingScope),
      opt: true
    }, {
      no: 5,
      name: "project_sharing",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(GrokAdminProjectSharingScope),
      opt: true
    }, {
      no: 6,
      name: "skill_sharing",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(GrokAdminSkillSharingScope),
      opt: true
    }, {
      no: 7,
      name: "disable_dictation",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 8,
      name: "disable_bots",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 9,
      name: "disable_private_chats",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.UpdateGrokAdminOrganizationControlsResponse
     */
    const UpdateGrokAdminOrganizationControlsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateGrokAdminOrganizationControlsResponse", () => [{
      no: 1,
      name: "status",
      kind: "message",
      T: GrokAdminCallStatus
    }, {
      no: 2,
      name: "conversations_retention_period_days",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 3,
      name: "conversations_retention_period_disabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "conversation_sharing",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(GrokAdminConversationSharingScope)
    }, {
      no: 5,
      name: "project_sharing",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(GrokAdminProjectSharingScope)
    }, {
      no: 6,
      name: "skill_sharing",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(GrokAdminSkillSharingScope)
    }, {
      no: 7,
      name: "disable_dictation",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 8,
      name: "disable_bots",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 9,
      name: "disable_private_chats",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.GrokAdminGuardrail
     */
    const GrokAdminGuardrail = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GrokAdminGuardrail", () => [{
      no: 1,
      name: "guardrail_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "guardrail_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "guardrail_description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "guardrail_content",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "is_active",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.ListGrokAdminGuardrailsRequest
     */
    const ListGrokAdminGuardrailsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListGrokAdminGuardrailsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.ListGrokAdminGuardrailsResponse
     */
    const ListGrokAdminGuardrailsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListGrokAdminGuardrailsResponse", () => [{
      no: 1,
      name: "status",
      kind: "message",
      T: GrokAdminCallStatus
    }, {
      no: 2,
      name: "guardrails",
      kind: "message",
      T: GrokAdminGuardrail,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.GetGrokAdminGuardrailRequest
     */
    const GetGrokAdminGuardrailRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetGrokAdminGuardrailRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "guardrail_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetGrokAdminGuardrailResponse
     */
    const GetGrokAdminGuardrailResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetGrokAdminGuardrailResponse", () => [{
      no: 1,
      name: "status",
      kind: "message",
      T: GrokAdminCallStatus
    }, {
      no: 2,
      name: "guardrail",
      kind: "message",
      T: GrokAdminGuardrail
    }]);

    /**
     * @generated from message aiserver.v1.CreateGrokAdminGuardrailRequest
     */
    const CreateGrokAdminGuardrailRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateGrokAdminGuardrailRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "guardrail_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "guardrail_description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "guardrail_content",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.CreateGrokAdminGuardrailResponse
     */
    const CreateGrokAdminGuardrailResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateGrokAdminGuardrailResponse", () => [{
      no: 1,
      name: "status",
      kind: "message",
      T: GrokAdminCallStatus
    }, {
      no: 2,
      name: "guardrail",
      kind: "message",
      T: GrokAdminGuardrail
    }]);

    /**
     * @generated from message aiserver.v1.UpdateGrokAdminGuardrailRequest
     */
    const UpdateGrokAdminGuardrailRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateGrokAdminGuardrailRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "guardrail_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "guardrail_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "guardrail_description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "guardrail_content",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.UpdateGrokAdminGuardrailResponse
     */
    const UpdateGrokAdminGuardrailResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateGrokAdminGuardrailResponse", () => [{
      no: 1,
      name: "status",
      kind: "message",
      T: GrokAdminCallStatus
    }, {
      no: 2,
      name: "guardrail",
      kind: "message",
      T: GrokAdminGuardrail
    }]);

    /**
     * @generated from message aiserver.v1.RemoveGrokAdminGuardrailRequest
     */
    const RemoveGrokAdminGuardrailRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RemoveGrokAdminGuardrailRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "guardrail_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.RemoveGrokAdminGuardrailResponse
     */
    const RemoveGrokAdminGuardrailResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RemoveGrokAdminGuardrailResponse", () => [{
      no: 1,
      name: "status",
      kind: "message",
      T: GrokAdminCallStatus
    }]);

    /**
     * @generated from message aiserver.v1.SetGrokAdminGuardrailActiveRequest
     */
    const SetGrokAdminGuardrailActiveRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetGrokAdminGuardrailActiveRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "guardrail_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.SetGrokAdminGuardrailActiveResponse
     */
    const SetGrokAdminGuardrailActiveResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetGrokAdminGuardrailActiveResponse", () => [{
      no: 1,
      name: "status",
      kind: "message",
      T: GrokAdminCallStatus
    }, {
      no: 2,
      name: "guardrails",
      kind: "message",
      T: GrokAdminGuardrail,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.DeactivateGrokAdminGuardrailRequest
     */
    const DeactivateGrokAdminGuardrailRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeactivateGrokAdminGuardrailRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "guardrail_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.DeactivateGrokAdminGuardrailResponse
     */
    const DeactivateGrokAdminGuardrailResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeactivateGrokAdminGuardrailResponse", () => [{
      no: 1,
      name: "status",
      kind: "message",
      T: GrokAdminCallStatus
    }, {
      no: 2,
      name: "guardrails",
      kind: "message",
      T: GrokAdminGuardrail,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.GrokAdminBlockedUrlInfo
     */
    const GrokAdminBlockedUrlInfo = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GrokAdminBlockedUrlInfo", () => [{
      no: 1,
      name: "has_blocklist",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "entry_count",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 3,
      name: "uploaded_at",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 4,
      name: "file_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "version",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.GetGrokAdminBlockedUrlsRequest
     */
    const GetGrokAdminBlockedUrlsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetGrokAdminBlockedUrlsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.GetGrokAdminBlockedUrlsResponse
     */
    const GetGrokAdminBlockedUrlsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetGrokAdminBlockedUrlsResponse", () => [{
      no: 1,
      name: "status",
      kind: "message",
      T: GrokAdminCallStatus
    }, {
      no: 2,
      name: "info",
      kind: "message",
      T: GrokAdminBlockedUrlInfo
    }]);

    /**
     * @generated from message aiserver.v1.UploadGrokAdminBlockedUrlsRequest
     */
    const UploadGrokAdminBlockedUrlsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UploadGrokAdminBlockedUrlsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "file_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "content",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */
    }]);

    /**
     * @generated from message aiserver.v1.UploadGrokAdminBlockedUrlsResponse
     */
    const UploadGrokAdminBlockedUrlsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UploadGrokAdminBlockedUrlsResponse", () => [{
      no: 1,
      name: "status",
      kind: "message",
      T: GrokAdminCallStatus
    }, {
      no: 2,
      name: "info",
      kind: "message",
      T: GrokAdminBlockedUrlInfo
    }]);

    /**
     * @generated from message aiserver.v1.DeleteGrokAdminBlockedUrlsRequest
     */
    const DeleteGrokAdminBlockedUrlsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeleteGrokAdminBlockedUrlsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.DeleteGrokAdminBlockedUrlsResponse
     */
    const DeleteGrokAdminBlockedUrlsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeleteGrokAdminBlockedUrlsResponse", () => [{
      no: 1,
      name: "status",
      kind: "message",
      T: GrokAdminCallStatus
    }]);

    /**
     * @generated from message aiserver.v1.GrokAdminOnboardingPrompt
     */
    const GrokAdminOnboardingPrompt = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GrokAdminOnboardingPrompt", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "prompt_text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "source",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "connector_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ListGrokAdminOnboardingPromptsRequest
     */
    const ListGrokAdminOnboardingPromptsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListGrokAdminOnboardingPromptsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.ListGrokAdminOnboardingPromptsResponse
     */
    const ListGrokAdminOnboardingPromptsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListGrokAdminOnboardingPromptsResponse", () => [{
      no: 1,
      name: "status",
      kind: "message",
      T: GrokAdminCallStatus
    }, {
      no: 2,
      name: "prompts",
      kind: "message",
      T: GrokAdminOnboardingPrompt,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.CreateGrokAdminOnboardingPromptRequest
     */
    const CreateGrokAdminOnboardingPromptRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateGrokAdminOnboardingPromptRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "prompt_text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "source",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "connector_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.CreateGrokAdminOnboardingPromptResponse
     */
    const CreateGrokAdminOnboardingPromptResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateGrokAdminOnboardingPromptResponse", () => [{
      no: 1,
      name: "status",
      kind: "message",
      T: GrokAdminCallStatus
    }, {
      no: 2,
      name: "prompt",
      kind: "message",
      T: GrokAdminOnboardingPrompt
    }]);

    /**
     * @generated from message aiserver.v1.UpdateGrokAdminOnboardingPromptRequest
     */
    const UpdateGrokAdminOnboardingPromptRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateGrokAdminOnboardingPromptRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "prompt_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "prompt_text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "source",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "connector_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.UpdateGrokAdminOnboardingPromptResponse
     */
    const UpdateGrokAdminOnboardingPromptResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateGrokAdminOnboardingPromptResponse", () => [{
      no: 1,
      name: "status",
      kind: "message",
      T: GrokAdminCallStatus
    }, {
      no: 2,
      name: "prompt",
      kind: "message",
      T: GrokAdminOnboardingPrompt
    }]);

    /**
     * @generated from message aiserver.v1.DeleteGrokAdminOnboardingPromptRequest
     */
    const DeleteGrokAdminOnboardingPromptRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeleteGrokAdminOnboardingPromptRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "prompt_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.DeleteGrokAdminOnboardingPromptResponse
     */
    const DeleteGrokAdminOnboardingPromptResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeleteGrokAdminOnboardingPromptResponse", () => [{
      no: 1,
      name: "status",
      kind: "message",
      T: GrokAdminCallStatus
    }]);

    /**
     * @generated from message aiserver.v1.XaiManagementApiKey
     */
    const XaiManagementApiKey = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.XaiManagementApiKey", () => [{
      no: 1,
      name: "api_key_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "masked_key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "acls",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 5,
      name: "created_at",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 6,
      name: "updated_at",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }]);

    /**
     * @generated from message aiserver.v1.XaiManagementApiKeyEndpointAcl
     */
    const XaiManagementApiKeyEndpointAcl = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.XaiManagementApiKeyEndpointAcl", () => [{
      no: 1,
      name: "acl",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ListXaiManagementApiKeysRequest
     */
    const ListXaiManagementApiKeysRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListXaiManagementApiKeysRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.ListXaiManagementApiKeysResponse
     */
    const ListXaiManagementApiKeysResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListXaiManagementApiKeysResponse", () => [{
      no: 1,
      name: "api_keys",
      kind: "message",
      T: XaiManagementApiKey,
      repeated: true
    }, {
      no: 2,
      name: "team_linked",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.CreateXaiManagementApiKeyRequest
     */
    const CreateXaiManagementApiKeyRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateXaiManagementApiKeyRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "acls",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 4,
      name: "ip_ranges",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);