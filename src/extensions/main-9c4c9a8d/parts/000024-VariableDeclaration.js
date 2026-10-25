const UpdateProjectAppearanceRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateProjectAppearanceRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "appearance",
      kind: "message",
      T: ProjectAppearance
    }]);

    /**
     * @generated from message aiserver.v1.UpdateProjectAppearanceResponse
     */
    const UpdateProjectAppearanceResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateProjectAppearanceResponse", () => [{
      no: 1,
      name: "project_metadata",
      kind: "message",
      T: ProjectMetadata
    }]);

    /**
     * A Project the server proposes but the user has not created yet. bc_id is
     * the id the Project will have once promoted, so clients can key the staged
     * row and the real row on one string.
     *
     * @generated from message aiserver.v1.StagedProject
     */
    const StagedProject = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StagedProject", () => [{
      no: 1,
      name: "bc_id",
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
      name: "appearance",
      kind: "message",
      T: ProjectAppearance
    }, {
      no: 5,
      name: "repo_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "environment_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 7,
      name: "environment_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 8,
      name: "created_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 9,
      name: "instant_create_eligible",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 10,
      name: "instant_create_ineligible_reason",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(StagedProject_InstantCreateIneligibleReason)
    }]);

    /**
     * Why a listed row is not eligible for instant create. Each value names a
     * List-time check on the row's own target or on the account that failed.
     * Most mirror a check StartBackgroundComposerFromSnapshot makes;
     * REPO_NOT_IN_ENVIRONMENT is List's own requirement that the environment
     * still hold the row's repository.
     *
     * @generated from enum aiserver.v1.StagedProject.InstantCreateIneligibleReason
     */
    const StagedProject_InstantCreateIneligibleReason = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.StagedProject.InstantCreateIneligibleReason", [{
      no: 0,
      name: "INSTANT_CREATE_INELIGIBLE_REASON_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "INSTANT_CREATE_INELIGIBLE_REASON_ENVIRONMENT_NOT_USABLE",
      localName: "ENVIRONMENT_NOT_USABLE"
    }, {
      no: 2,
      name: "INSTANT_CREATE_INELIGIBLE_REASON_REPO_NOT_IN_ENVIRONMENT",
      localName: "REPO_NOT_IN_ENVIRONMENT"
    }, {
      no: 3,
      name: "INSTANT_CREATE_INELIGIBLE_REASON_ACCOUNT_CANNOT_START",
      localName: "ACCOUNT_CANNOT_START"
    }, {
      no: 4,
      name: "INSTANT_CREATE_INELIGIBLE_REASON_REPO_ACCESS_UNVERIFIED",
      localName: "REPO_ACCESS_UNVERIFIED"
    }, {
      no: 5,
      name: "INSTANT_CREATE_INELIGIBLE_REASON_REPO_PROTECTED_SCOPE",
      localName: "REPO_PROTECTED_SCOPE"
    }]);

    /**
     * One on-device agent chat header the client offers as StagedProjects
     * evidence. The client redacts it before sending (no paths, transcripts, file
     * names, or persisted ids beyond the composer UUID); the server re-normalizes
     * every string, keeps the rows in request memory only, and persists counts.
     *
     * @generated from message aiserver.v1.LocalChatEvidence
     */
    const LocalChatEvidence = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.LocalChatEvidence", () => [{
      no: 1,
      name: "alias",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "branch",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "repo_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "created_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 6,
      name: "last_active_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 7,
      name: "pr_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 8,
      name: "local_conversation_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 9,
      name: "cloud_lineage_bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * Request-scoped local evidence for SeedStagedProjects and
     * PreviewStagedProjects. Absent means cloud-only generation (the previous
     * behavior). At most 30 chats; the server sets the whole payload aside when a
     * cap is exceeded and proceeds cloud-only. Admitted rows join the caller's
     * cloud rows as prompt evidence for this request only.
     *
     * @generated from message aiserver.v1.LocalEvidencePayload
     */
    const LocalEvidencePayload = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.LocalEvidencePayload", () => [{
      no: 1,
      name: "schema_version",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 2,
      name: "consent",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(LocalEvidencePayload_Consent)
    }, {
      no: 3,
      name: "chats",
      kind: "message",
      T: LocalChatEvidence,
      repeated: true
    }, {
      no: 4,
      name: "eligible_count",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 5,
      name: "dropped_not_top_level",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 6,
      name: "dropped_project_lineage",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 7,
      name: "dropped_cloud_lineage",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 8,
      name: "dropped_no_remote",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 9,
      name: "dropped_ambiguous_repo",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 10,
      name: "dropped_stale",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 11,
      name: "dropped_untitled",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 12,
      name: "client_filter_version",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from enum aiserver.v1.LocalEvidencePayload.Consent
     */
    const LocalEvidencePayload_Consent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.LocalEvidencePayload.Consent", [{
      no: 0,
      name: "CONSENT_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "CONSENT_HEADERS_ONLY",
      localName: "HEADERS_ONLY"
    }]);

    /**
     * @generated from message aiserver.v1.SeedStagedProjectsRequest
     */
    const SeedStagedProjectsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SeedStagedProjectsRequest", () => [{
      no: 1,
      name: "local_evidence",
      kind: "message",
      T: LocalEvidencePayload
    }, {
      no: 2,
      name: "allow_existing_projects",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.SeedStagedProjectsResponse
     */
    const SeedStagedProjectsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SeedStagedProjectsResponse", () => [{
      no: 1,
      name: "outcome",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(SeedStagedProjectsResponse_Outcome)
    }, {
      no: 2,
      name: "staged_projects",
      kind: "message",
      T: StagedProject,
      repeated: true
    }]);

    /**
     * @generated from enum aiserver.v1.SeedStagedProjectsResponse.Outcome
     */
    const SeedStagedProjectsResponse_Outcome = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.SeedStagedProjectsResponse.Outcome", [{
      no: 0,
      name: "OUTCOME_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "OUTCOME_SEEDED",
      localName: "SEEDED"
    }, {
      no: 2,
      name: "OUTCOME_ALREADY_SEEDED",
      localName: "ALREADY_SEEDED"
    }, {
      no: 3,
      name: "OUTCOME_INELIGIBLE_GATE",
      localName: "INELIGIBLE_GATE"
    }, {
      no: 4,
      name: "OUTCOME_INELIGIBLE_PRIVACY",
      localName: "INELIGIBLE_PRIVACY"
    }, {
      no: 5,
      name: "OUTCOME_INELIGIBLE_HAS_PROJECTS",
      localName: "INELIGIBLE_HAS_PROJECTS"
    }, {
      no: 6,
      name: "OUTCOME_INELIGIBLE_NO_EVIDENCE",
      localName: "INELIGIBLE_NO_EVIDENCE"
    }, {
      no: 7,
      name: "OUTCOME_INELIGIBLE_NO_SCM_CONNECTION",
      localName: "INELIGIBLE_NO_SCM_CONNECTION"
    }, {
      no: 8,
      name: "OUTCOME_INELIGIBLE_PLAN",
      localName: "INELIGIBLE_PLAN"
    }]);

    /**
     * @generated from message aiserver.v1.ListStagedProjectsRequest
     */
    const ListStagedProjectsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListStagedProjectsRequest", []);

    /**
     * @generated from message aiserver.v1.ListStagedProjectsResponse
     */
    const ListStagedProjectsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListStagedProjectsResponse", () => [{
      no: 1,
      name: "staged_projects",
      kind: "message",
      T: StagedProject,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.DismissStagedProjectRequest
     */
    const DismissStagedProjectRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DismissStagedProjectRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.DismissStagedProjectResponse
     */
    const DismissStagedProjectResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DismissStagedProjectResponse", []);

    /**
     * @generated from message aiserver.v1.PreviewStagedProjectsRequest
     */
    const PreviewStagedProjectsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PreviewStagedProjectsRequest", () => [{
      no: 1,
      name: "local_evidence",
      kind: "message",
      T: LocalEvidencePayload
    }]);

    /**
     * @generated from message aiserver.v1.DeleteStagedProjectsRequest
     */
    const DeleteStagedProjectsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeleteStagedProjectsRequest", []);

    /**
     * @generated from message aiserver.v1.DeleteStagedProjectsResponse
     */
    const DeleteStagedProjectsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeleteStagedProjectsResponse", () => [{
      no: 1,
      name: "deleted_staged_projects",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 2,
      name: "deleted_seeds",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }]);

    /**
     * One Project the preview run proposed. Evidence is named by the chat aliases
     * the prompt used (c1, c4, ...), which are local to this response.
     *
     * @generated from message aiserver.v1.PreviewStagedProjectCandidate
     */
    const PreviewStagedProjectCandidate = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PreviewStagedProjectCandidate", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "icon",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "init_description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "repo_label",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "environment_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 7,
      name: "target_key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 8,
      name: "evidence_aliases",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 9,
      name: "evidence_count",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }]);

    /**
     * Counts and provenance from one generation run. Set for the outcomes that
     * ran generation (GENERATED, NO_EVIDENCE, MALFORMED). INELIGIBLE_PRIVACY
     * carries privacy_mode only. Absent for INELIGIBLE_GATE, which only older
     * servers return.
     *
     * @generated from message aiserver.v1.PreviewStagedProjectsDiagnostics
     */
    const PreviewStagedProjectsDiagnostics = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PreviewStagedProjectsDiagnostics", () => [{
      no: 1,
      name: "prompt_attribution",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "model",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "latency_ms",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 4,
      name: "evidence_chat_count",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 5,
      name: "group_count",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 6,
      name: "denied_group_count",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 7,
      name: "selected_chat_count",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 8,
      name: "result_text_count",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 9,
      name: "rejected_count",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 10,
      name: "result_text_policy",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(PreviewStagedProjectsDiagnostics_ResultTextPolicy)
    }, {
      no: 11,
      name: "guidance_source",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(PreviewStagedProjectsDiagnostics_GuidanceSource)
    }, {
      no: 12,
      name: "has_root_projects",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 13,
      name: "already_seeded",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 14,
      name: "malformed_shape",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(PreviewStagedProjectsDiagnostics_MalformedShape)
    }, {
      no: 15,
      name: "malformed_has_projects_key",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 16,
      name: "malformed_top_level_key_count",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 17,
      name: "reply_length",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 18,
      name: "reply_sha8",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 19,
      name: "rejected_unknown_group",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 20,
      name: "rejected_bad_field",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 21,
      name: "rejected_too_few_chats",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 22,
      name: "rejected_overlapping_chats",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 23,
      name: "rejected_duplicate_name",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 24,
      name: "local_evidence_policy",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(PreviewStagedProjectsDiagnostics_LocalEvidencePolicy)
    }, {
      no: 25,
      name: "local_payload_rejection",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(PreviewStagedProjectsDiagnostics_LocalPayloadRejection)
    }, {
      no: 26,
      name: "local_chat_count_received",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 27,
      name: "local_chat_count_admitted",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 28,
      name: "local_dropped_cloud_lineage",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 29,
      name: "local_dropped_bad_title",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 30,
      name: "local_dropped_unsafe_text",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 31,
      name: "local_dropped_bad_repo",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 32,
      name: "local_dropped_stale",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 33,
      name: "local_dropped_duplicate",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 34,
      name: "local_dropped_moved_to_cloud",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 35,
      name: "local_dropped_not_owned",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 36,
      name: "local_selected_chat_count",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 37,
      name: "mixed_group_count",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 38,
      name: "local_only_group_count",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 39,
      name: "no_evidence_reason",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(PreviewStagedProjectsDiagnostics_NoEvidenceReason)
    }, {
      no: 40,
      name: "privacy_mode",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(_privacy_mode_pb_js__WEBPACK_IMPORTED_MODULE_2__.PrivacyMode)
    }]);

    /**
     * @generated from enum aiserver.v1.PreviewStagedProjectsDiagnostics.ResultTextPolicy
     */
    const PreviewStagedProjectsDiagnostics_ResultTextPolicy = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.PreviewStagedProjectsDiagnostics.ResultTextPolicy", [{
      no: 0,
      name: "RESULT_TEXT_POLICY_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "RESULT_TEXT_POLICY_TRAINING_ALLOWED",
      localName: "TRAINING_ALLOWED"
    }, {
      no: 2,
      name: "RESULT_TEXT_POLICY_HEADER_ONLY",
      localName: "HEADER_ONLY"
    }]);

    /**
     * @generated from enum aiserver.v1.PreviewStagedProjectsDiagnostics.GuidanceSource
     */
    const PreviewStagedProjectsDiagnostics_GuidanceSource = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.PreviewStagedProjectsDiagnostics.GuidanceSource", [{
      no: 0,
      name: "GUIDANCE_SOURCE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "GUIDANCE_SOURCE_DEFAULT",
      localName: "DEFAULT"
    }, {
      no: 2,
      name: "GUIDANCE_SOURCE_CONFIG",
      localName: "CONFIG"
    }, {
      no: 3,
      name: "GUIDANCE_SOURCE_MIXED",
      localName: "MIXED"
    }]);

    /**
     * How a MALFORMED reply failed to parse. Unspecified for every other outcome.
     *
     * @generated from enum aiserver.v1.PreviewStagedProjectsDiagnostics.MalformedShape
     */
    const PreviewStagedProjectsDiagnostics_MalformedShape = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.PreviewStagedProjectsDiagnostics.MalformedShape", [{
      no: 0,
      name: "MALFORMED_SHAPE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "MALFORMED_SHAPE_NO_OBJECT",
      localName: "NO_OBJECT"
    }, {
      no: 2,
      name: "MALFORMED_SHAPE_UNTERMINATED_OBJECT",
      localName: "UNTERMINATED_OBJECT"
    }, {
      no: 3,
      name: "MALFORMED_SHAPE_INVALID_JSON",
      localName: "INVALID_JSON"
    }, {
      no: 4,
      name: "MALFORMED_SHAPE_NO_PROJECTS_ARRAY",
      localName: "NO_PROJECTS_ARRAY"
    }]);

    /**
     * How the request's local_evidence was handled. UNSPECIFIED when the
     * request carried none.
     *
     * @generated from enum aiserver.v1.PreviewStagedProjectsDiagnostics.LocalEvidencePolicy
     */
    const PreviewStagedProjectsDiagnostics_LocalEvidencePolicy = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.PreviewStagedProjectsDiagnostics.LocalEvidencePolicy", [{
      no: 0,
      name: "LOCAL_EVIDENCE_POLICY_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "LOCAL_EVIDENCE_POLICY_DISALLOWED",
      localName: "DISALLOWED"
    }, {
      no: 2,
      name: "LOCAL_EVIDENCE_POLICY_HEADERS",
      localName: "HEADERS"
    }]);

    /**
     * Why the whole payload was set aside, when it was. UNSPECIFIED when the
     * payload was absent or admitted.
     *
     * @generated from enum aiserver.v1.PreviewStagedProjectsDiagnostics.LocalPayloadRejection
     */
    const PreviewStagedProjectsDiagnostics_LocalPayloadRejection = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.PreviewStagedProjectsDiagnostics.LocalPayloadRejection", [{
      no: 0,
      name: "LOCAL_PAYLOAD_REJECTION_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "LOCAL_PAYLOAD_REJECTION_POLICY",
      localName: "POLICY"
    }, {
      no: 2,
      name: "LOCAL_PAYLOAD_REJECTION_UNKNOWN_SCHEMA",
      localName: "UNKNOWN_SCHEMA"
    }, {
      no: 3,
      name: "LOCAL_PAYLOAD_REJECTION_TOO_MANY_CHATS",
      localName: "TOO_MANY_CHATS"
    }, {
      no: 4,
      name: "LOCAL_PAYLOAD_REJECTION_PAYLOAD_TOO_LARGE",
      localName: "PAYLOAD_TOO_LARGE"
    }, {
      no: 5,
      name: "LOCAL_PAYLOAD_REJECTION_DEDUPE_UNAVAILABLE",
      localName: "DEDUPE_UNAVAILABLE"
    }]);

    /**
     * Why a NO_EVIDENCE run stopped before the model call. Unspecified for
     * every other outcome.
     *
     * @generated from enum aiserver.v1.PreviewStagedProjectsDiagnostics.NoEvidenceReason
     */
    const PreviewStagedProjectsDiagnostics_NoEvidenceReason = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.PreviewStagedProjectsDiagnostics.NoEvidenceReason", [{
      no: 0,
      name: "NO_EVIDENCE_REASON_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "NO_EVIDENCE_REASON_TOO_FEW_CHATS",
      localName: "TOO_FEW_CHATS"
    }, {
      no: 2,
      name: "NO_EVIDENCE_REASON_NO_REPO_GROUP",
      localName: "NO_REPO_GROUP"
    }, {
      no: 3,
      name: "NO_EVIDENCE_REASON_ALL_GROUPS_DENIED",
      localName: "ALL_GROUPS_DENIED"
    }]);

    /**
     * @generated from message aiserver.v1.PreviewStagedProjectsResponse
     */
    const PreviewStagedProjectsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PreviewStagedProjectsResponse", () => [{
      no: 1,
      name: "outcome",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(PreviewStagedProjectsResponse_Outcome)
    }, {
      no: 2,
      name: "candidates",
      kind: "message",
      T: PreviewStagedProjectCandidate,
      repeated: true
    }, {
      no: 3,
      name: "diagnostics",
      kind: "message",
      T: PreviewStagedProjectsDiagnostics
    }]);

    /**
     * @generated from enum aiserver.v1.PreviewStagedProjectsResponse.Outcome
     */
    const PreviewStagedProjectsResponse_Outcome = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.PreviewStagedProjectsResponse.Outcome", [{
      no: 0,
      name: "OUTCOME_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "OUTCOME_GENERATED",
      localName: "GENERATED"
    }, {
      no: 2,
      name: "OUTCOME_NO_EVIDENCE",
      localName: "NO_EVIDENCE"
    }, {
      no: 3,
      name: "OUTCOME_MALFORMED",
      localName: "MALFORMED"
    }, {
      no: 4,
      name: "OUTCOME_INELIGIBLE_GATE",
      localName: "INELIGIBLE_GATE"
    }, {
      no: 5,
      name: "OUTCOME_INELIGIBLE_PRIVACY",
      localName: "INELIGIBLE_PRIVACY"
    }]);

    /**
     * Publish the composer's Origin AGENT_TEMP draft and stamp canonicalRepoUrl.
     * BCS loads the draft identity from composer.repoUrl, calls Origin
     * publishAgentTempRepo as the user, then writes only canonicalRepoUrl.
     *
     * @generated from message aiserver.v1.PublishBackgroundComposerTempRepoRequest
     */
    const PublishBackgroundComposerTempRepoRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PublishBackgroundComposerTempRepoRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "new_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "visibility",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(PublishBackgroundComposerTempRepoRequest_Visibility)
    }]);

    /**
     * @generated from enum aiserver.v1.PublishBackgroundComposerTempRepoRequest.Visibility
     */
    const PublishBackgroundComposerTempRepoRequest_Visibility = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.PublishBackgroundComposerTempRepoRequest.Visibility", [{
      no: 0,
      name: "VISIBILITY_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "VISIBILITY_PRIVATE",
      localName: "PRIVATE"
    }, {
      no: 2,
      name: "VISIBILITY_INTERNAL",
      localName: "INTERNAL"
    }]);

    /**
     * @generated from message aiserver.v1.PublishBackgroundComposerTempRepoResponse
     */
    const PublishBackgroundComposerTempRepoResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PublishBackgroundComposerTempRepoResponse", () => [{
      no: 1,
      name: "owner",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "canonical_repo_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "published",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "visibility",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(PublishBackgroundComposerTempRepoRequest_Visibility)
    }]);

    /**
     * Reparent a listed cloud agent under another cloud agent. parent_agent_id is
     * the parent bcId; parent_agent_type is CLOUD or unspecified.
     * Server does not verify product grouping (e.g. Project-ness).
     *
     * @generated from message aiserver.v1.ReparentBackgroundComposerRequest
     */
    const ReparentBackgroundComposerRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReparentBackgroundComposerRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "parent_agent_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "parent_agent_type",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(CloudSubagentParentAgentType)
    }, {
      no: 4,
      name: "subagent_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ReparentBackgroundComposerResponse
     */
    const ReparentBackgroundComposerResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReparentBackgroundComposerResponse", []);

    /**
     * Upsert the worker's manager membership. Both ids are cloud agent bcIds
     * (managers are cloud-only; cloud Project coordinators are the first user of
     * this relationship). Server enforces depth 1: the worker must not manage
     * other workers, and the manager must not itself be a worker. Nesting may
     * come later.
     *
     * @generated from message aiserver.v1.SetWorkerManagerRequest
     */
    const SetWorkerManagerRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetWorkerManagerRequest", () => [{
      no: 1,
      name: "worker_bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "manager_bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "spawn_kind",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(ManagerSpawnKind)
    }, {
      no: 4,
      name: "tool_call_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.SetWorkerManagerResponse
     */
    const SetWorkerManagerResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetWorkerManagerResponse", []);

    /**
     * @generated from message aiserver.v1.CreateProjectWorkerRequest
     */
    const CreateProjectWorkerRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateProjectWorkerRequest", () => [{
      no: 1,
      name: "manager_bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "creation_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "start_request",
      kind: "message",
      T: StartBackgroundComposerFromSnapshotRequest
    }]);

    /**
     * @generated from message aiserver.v1.CreateProjectWorkerResponse
     */
    const CreateProjectWorkerResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateProjectWorkerResponse", () => [{
      no: 1,
      name: "composer",
      kind: "message",
      T: BackgroundComposer
    }, {
      no: 2,
      name: "was_swapped_to_default",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 3,
      name: "initial_run_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.JoinProjectRequest
     */
    const JoinProjectRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.JoinProjectRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "first_message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "kickoff",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.JoinProjectResponse
     */
    const JoinProjectResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.JoinProjectResponse", () => [{
      no: 1,
      name: "session_bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "created",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.ListProjectSessionsRequest
     */
    const ListProjectSessionsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListProjectSessionsRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ProjectSessionInfo
     */
    const ProjectSessionInfo = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ProjectSessionInfo", () => [{
      no: 1,
      name: "session_bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "display_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "is_root",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "is_caller",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "user_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 6,
      name: "email",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 7,
      name: "profile_picture_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * A teammate invited to a Project who hasn't joined yet.
     *
     * @generated from message aiserver.v1.ProjectInviteeInfo
     */
    const ProjectInviteeInfo = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ProjectInviteeInfo", () => [{
      no: 1,
      name: "user_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "display_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "email",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "profile_picture_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);