const CodeResultWithClassificationInfo_LineNumberClassification = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CodeResultWithClassificationInfo.LineNumberClassification", () => [{
      no: 1,
      name: "detailed_line",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_1__.DetailedLine
    }, {
      no: 2,
      name: "query_computed_for",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "matched_strings",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 4,
      name: "highlight_range",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_1__.SimpleRange
    }], {
      localName: "CodeResultWithClassificationInfo_LineNumberClassification"
    });

    /**
     * @generated from message aiserver.v1.SemSearchResponse
     */
    const SemSearchResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SemSearchResponse", () => [{
      no: 1,
      name: "response",
      kind: "message",
      T: SearchRepositoryResponse
    }, {
      no: 2,
      name: "metadata",
      kind: "message",
      T: SemSearchResponse_SemSearchMetadata,
      opt: true
    }, {
      no: 3,
      name: "code_results",
      kind: "message",
      T: CodeResultWithClassificationInfo,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.SemSearchResponse.SemSearchMetadata
     */
    const SemSearchResponse_SemSearchMetadata = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SemSearchResponse.SemSearchMetadata", () => [{
      no: 1,
      name: "query_embedding_model",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 2,
      name: "server_side_latency_ms",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 3,
      name: "embed_latency_ms",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 4,
      name: "knn_latency_ms",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }], {
      localName: "SemSearchResponse_SemSearchMetadata"
    });

    /**
     * By default they already provide their auth0 id, so this contains
     * no information for now
     *
     * @generated from message aiserver.v1.LoginRequest
     */
    const LoginRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.LoginRequest", []);

    /**
     * @generated from message aiserver.v1.LoginResponse
     */
    const LoginResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.LoginResponse", () => [{
      no: 1,
      name: "login_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.IsLoggedInRequest
     */
    const IsLoggedInRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.IsLoggedInRequest", []);

    /**
     * @generated from message aiserver.v1.IsLoggedInResponse
     */
    const IsLoggedInResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.IsLoggedInResponse", () => [{
      no: 1,
      name: "logged_in",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.PollLoginRequest
     */
    const PollLoginRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PollLoginRequest", []);

    /**
     * @generated from message aiserver.v1.PollLoginResponse
     */
    const PollLoginResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PollLoginResponse", () => [{
      no: 1,
      name: "status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(PollLoginResponse_Status)
    }]);

    /**
     * @generated from enum aiserver.v1.PollLoginResponse.Status
     */
    const PollLoginResponse_Status = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.PollLoginResponse.Status", [{
      no: 0,
      name: "STATUS_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "STATUS_LOGGED_IN",
      localName: "LOGGED_IN"
    }, {
      no: 2,
      name: "STATUS_FAILURE",
      localName: "FAILURE"
    }, {
      no: 3,
      name: "STATUS_CHECKING",
      localName: "CHECKING"
    }]);

    /**
     * @generated from message aiserver.v1.UpgradeScopeRequest
     */
    const UpgradeScopeRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpgradeScopeRequest", () => [{
      no: 2,
      name: "scopes",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.UpgradeScopeResponse
     */
    const UpgradeScopeResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpgradeScopeResponse", () => [{
      no: 1,
      name: "status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(UpgradeScopeResponse_Status)
    }]);

    /**
     * @generated from enum aiserver.v1.UpgradeScopeResponse.Status
     */
    const UpgradeScopeResponse_Status = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.UpgradeScopeResponse.Status", [{
      no: 0,
      name: "STATUS_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "STATUS_SUCCESS",
      localName: "SUCCESS"
    }, {
      no: 2,
      name: "STATUS_FAILURE",
      localName: "FAILURE"
    }]);

    /**
     * Provides a list of available repositories
     *
     * @generated from message aiserver.v1.RepositoriesRequest
     */
    const RepositoriesRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RepositoriesRequest", []);

    /**
     * @generated from message aiserver.v1.RepositoriesResponse
     */
    const RepositoriesResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RepositoriesResponse", () => [{
      no: 1,
      name: "repositories",
      kind: "message",
      T: RepositoryInfo,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.UploadRepositoryRequest
     */
    const UploadRepositoryRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UploadRepositoryRequest", () => [{
      no: 1,
      name: "repository",
      kind: "message",
      T: RepositoryInfo
    }]);

    /**
     * @generated from message aiserver.v1.UploadRepositoryResponse
     */
    const UploadRepositoryResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UploadRepositoryResponse", () => [{
      no: 1,
      name: "status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(UploadRepositoryResponse_Status)
    }]);

    /**
     * The status of the upload
     *
     * @generated from enum aiserver.v1.UploadRepositoryResponse.Status
     */
    const UploadRepositoryResponse_Status = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.UploadRepositoryResponse.Status", [{
      no: 0,
      name: "STATUS_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "STATUS_SUCCESS",
      localName: "SUCCESS"
    }, {
      no: 2,
      name: "STATUS_FAILURE",
      localName: "FAILURE"
    }, {
      no: 3,
      name: "STATUS_AUTH_TOKEN_BAD_PERMISSIONS",
      localName: "AUTH_TOKEN_BAD_PERMISSIONS"
    }, {
      no: 4,
      name: "STATUS_ALREADY_EXISTS",
      localName: "ALREADY_EXISTS"
    }]);

    /**
     * @generated from message aiserver.v1.RepositoryStatusRequest
     */
    const RepositoryStatusRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RepositoryStatusRequest", () => [{
      no: 1,
      name: "repository",
      kind: "message",
      T: RepositoryInfo
    }]);

    /**
     * @generated from message aiserver.v1.RepositoryStatusResponse
     */
    const RepositoryStatusResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RepositoryStatusResponse", () => [{
      no: 1,
      name: "not_found",
      kind: "message",
      T: RepositoryStatusResponse_NotFound,
      oneof: "status"
    }, {
      no: 2,
      name: "uploading",
      kind: "message",
      T: RepositoryStatusResponse_Uploading,
      oneof: "status"
    }, {
      no: 3,
      name: "syncing",
      kind: "message",
      T: RepositoryStatusResponse_Syncing,
      oneof: "status"
    }, {
      no: 4,
      name: "synced",
      kind: "message",
      T: RepositoryStatusResponse_Synced,
      oneof: "status"
    }, {
      no: 5,
      name: "not_subscribed",
      kind: "message",
      T: RepositoryStatusResponse_NotSubscribed,
      oneof: "status"
    }, {
      no: 6,
      name: "too_big",
      kind: "message",
      T: RepositoryStatusResponse_TooBig,
      oneof: "status"
    }, {
      no: 7,
      name: "auth_token_not_found",
      kind: "message",
      T: RepositoryStatusResponse_AuthTokenNotFound,
      oneof: "status"
    }, {
      no: 8,
      name: "auth_token_not_authorized",
      kind: "message",
      T: RepositoryStatusResponse_AuthTokenNotAuthorized,
      oneof: "status"
    }, {
      no: 10,
      name: "error_uploading",
      kind: "message",
      T: RepositoryStatusResponse_EmptyMessage,
      oneof: "status"
    }, {
      no: 11,
      name: "error_syncing",
      kind: "message",
      T: RepositoryStatusResponse_EmptyMessage,
      oneof: "status"
    }, {
      no: 9,
      name: "is_owner",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.RepositoryStatusResponse.NotFound
     */
    const RepositoryStatusResponse_NotFound = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RepositoryStatusResponse.NotFound", [], {
      localName: "RepositoryStatusResponse_NotFound"
    });

    /**
     * @generated from message aiserver.v1.RepositoryStatusResponse.NotSubscribed
     */
    const RepositoryStatusResponse_NotSubscribed = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RepositoryStatusResponse.NotSubscribed", [], {
      localName: "RepositoryStatusResponse_NotSubscribed"
    });

    /**
     * @generated from message aiserver.v1.RepositoryStatusResponse.Uploading
     */
    const RepositoryStatusResponse_Uploading = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RepositoryStatusResponse.Uploading", () => [{
      no: 1,
      name: "progress",
      kind: "scalar",
      T: 2 /* ScalarType.FLOAT */
    }], {
      localName: "RepositoryStatusResponse_Uploading"
    });

    /**
     * @generated from message aiserver.v1.RepositoryStatusResponse.Syncing
     */
    const RepositoryStatusResponse_Syncing = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RepositoryStatusResponse.Syncing", () => [{
      no: 1,
      name: "branch",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "old_commit",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "new_commit",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "progress",
      kind: "scalar",
      T: 2 /* ScalarType.FLOAT */
    }], {
      localName: "RepositoryStatusResponse_Syncing"
    });

    /**
     * @generated from message aiserver.v1.RepositoryStatusResponse.Synced
     */
    const RepositoryStatusResponse_Synced = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RepositoryStatusResponse.Synced", () => [{
      no: 1,
      name: "branch",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "commit",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "RepositoryStatusResponse_Synced"
    });

    /**
     * @generated from message aiserver.v1.RepositoryStatusResponse.TooBig
     */
    const RepositoryStatusResponse_TooBig = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RepositoryStatusResponse.TooBig", () => [{
      no: 1,
      name: "max_size",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }], {
      localName: "RepositoryStatusResponse_TooBig"
    });

    /**
     * @generated from message aiserver.v1.RepositoryStatusResponse.AuthTokenNotFound
     */
    const RepositoryStatusResponse_AuthTokenNotFound = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RepositoryStatusResponse.AuthTokenNotFound", [], {
      localName: "RepositoryStatusResponse_AuthTokenNotFound"
    });

    /**
     * @generated from message aiserver.v1.RepositoryStatusResponse.AuthTokenNotAuthorized
     */
    const RepositoryStatusResponse_AuthTokenNotAuthorized = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RepositoryStatusResponse.AuthTokenNotAuthorized", [], {
      localName: "RepositoryStatusResponse_AuthTokenNotAuthorized"
    });

    /**
     * @generated from message aiserver.v1.RepositoryStatusResponse.EmptyMessage
     */
    const RepositoryStatusResponse_EmptyMessage = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RepositoryStatusResponse.EmptyMessage", [], {
      localName: "RepositoryStatusResponse_EmptyMessage"
    });

    /**
     * TODO: you should be able to override / configure this list in your .vscode
     * settings not exactly sure what that should look like... but i guess you
     * should be able to specify an override URL because we use URLs for identifying
     * repos and maybe you should be able to specify additional buckets too... like
     * in the jane street case: i guess jane street should have some default buckets
     *
     * @generated from message aiserver.v1.RepositoryInfo
     */
    const RepositoryInfo = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RepositoryInfo", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "remote_urls",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 3,
      name: "remote_names",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 4,
      name: "repo_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "repo_owner",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "is_tracked",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 7,
      name: "is_local",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 8,
      name: "num_files",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 9,
      name: "orthogonal_transform_seed",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */,
      opt: true
    }, {
      no: 10,
      name: "preferred_embedding_model",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(_utils_pb_js__WEBPACK_IMPORTED_MODULE_1__.EmbeddingModel),
      opt: true
    }, {
      no: 11,
      name: "workspace_uri",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 12,
      name: "preferred_db_provider",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(DatabaseProvider),
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.SearchRepositoryDeepContextRequest
     */
    const SearchRepositoryDeepContextRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SearchRepositoryDeepContextRequest", () => [{
      no: 1,
      name: "query",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "top_k",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "top_reflections_k",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "index_ids",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 5,
      name: "use_model_on_files",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 6,
      name: "use_reflections",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.NodeResult
     */
    const NodeResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.NodeResult", () => [{
      no: 1,
      name: "node",
      kind: "message",
      T: _symbolic_context_pb_js__WEBPACK_IMPORTED_MODULE_2__.IndexFileData_NodeData
    }, {
      no: 2,
      name: "file",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_1__.File
    }, {
      no: 3,
      name: "score",
      kind: "scalar",
      T: 2 /* ScalarType.FLOAT */
    }]);

    /**
     * @generated from message aiserver.v1.ReflectionResult
     */
    const ReflectionResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReflectionResult", () => [{
      no: 1,
      name: "reflection",
      kind: "message",
      T: _symbolic_context_pb_js__WEBPACK_IMPORTED_MODULE_2__.ReflectionData
    }, {
      no: 2,
      name: "score",
      kind: "scalar",
      T: 2 /* ScalarType.FLOAT */
    }]);

    /**
     * @generated from message aiserver.v1.SearchRepositoryDeepContextResponse
     */
    const SearchRepositoryDeepContextResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SearchRepositoryDeepContextResponse", () => [{
      no: 1,
      name: "top_nodes",
      kind: "message",
      T: NodeResult,
      repeated: true
    }, {
      no: 2,
      name: "reflections",
      kind: "message",
      T: ReflectionResult,
      repeated: true
    }, {
      no: 3,
      name: "index_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetLineNumberClassificationsRequest
     * @deprecated
     */
    const GetLineNumberClassificationsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetLineNumberClassificationsRequest", () => [{
      no: 1,
      name: "query",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "code_results",
      kind: "message",
      T: CodeResult,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.GetLineNumberClassificationsResponse
     * @deprecated
     */
    const GetLineNumberClassificationsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetLineNumberClassificationsResponse", () => [{
      no: 1,
      name: "classified_result",
      kind: "message",
      T: CodeResultWithClassificationInfo
    }]);

    /**
     * @generated from message aiserver.v1.GetCopyStatusRequest
     */
    const GetCopyStatusRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetCopyStatusRequest", () => [{
      no: 1,
      name: "codebase_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "copy_task_handle",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetCopyStatusResponse
     */
    const GetCopyStatusResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetCopyStatusResponse", () => [{
      no: 1,
      name: "phase",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(GetCopyStatusResponse_Phase)
    }, {
      no: 2,
      name: "percent_done",
      kind: "scalar",
      T: 2 /* ScalarType.FLOAT */
    }, {
      no: 3,
      name: "error_message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "completed_status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(GetCopyStatusResponse_CompletedStatus),
      opt: true
    }]);

    /**
     * @generated from enum aiserver.v1.GetCopyStatusResponse.Phase
     */
    const GetCopyStatusResponse_Phase = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.GetCopyStatusResponse.Phase", [{
      no: 0,
      name: "PHASE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "PHASE_INITIALIZING",
      localName: "INITIALIZING"
    }, {
      no: 2,
      name: "PHASE_COPYING",
      localName: "COPYING"
    }, {
      no: 3,
      name: "PHASE_COMPLETED",
      localName: "COMPLETED"
    }, {
      no: 4,
      name: "PHASE_CREATING_SEARCH_FILTERS",
      localName: "CREATING_SEARCH_FILTERS"
    }, {
      no: 5,
      name: "PHASE_COPYING_SEARCH_STATE",
      localName: "COPYING_SEARCH_STATE"
    }, {
      no: 6,
      name: "PHASE_COPYING_TREE_STATE",
      localName: "COPYING_TREE_STATE"
    }, {
      no: 7,
      name: "PHASE_SYNCING_COPY",
      localName: "SYNCING_COPY"
    }]);

    /**
     * @generated from enum aiserver.v1.GetCopyStatusResponse.CompletedStatus
     */
    const GetCopyStatusResponse_CompletedStatus = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.GetCopyStatusResponse.CompletedStatus", [{
      no: 0,
      name: "COMPLETED_STATUS_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "COMPLETED_STATUS_UP_TO_DATE",
      localName: "UP_TO_DATE"
    }, {
      no: 2,
      name: "COMPLETED_STATUS_OUT_OF_SYNC",
      localName: "OUT_OF_SYNC"
    }, {
      no: 3,
      name: "COMPLETED_STATUS_FAILURE",
      localName: "FAILURE"
    }]);

    /**
     * @generated from message aiserver.v1.IndexedFile
     */
    const IndexedFile = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.IndexedFile", () => [{
      no: 1,
      name: "path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "diff",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.IndexedPullRequest
     */
    const IndexedPullRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.IndexedPullRequest", () => [{
      no: 1,
      name: "pr_number",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 2,
      name: "sha",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "changed_files",
      kind: "message",
      T: IndexedFile,
      repeated: true
    }, {
      no: 5,
      name: "generation",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 6,
      name: "commit_secret",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 7,
      name: "unix_timestamp",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 8,
      name: "title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 9,
      name: "author",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.RepoHistoryInitHandshakeRequest
     */
    const RepoHistoryInitHandshakeRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RepoHistoryInitHandshakeRequest", () => [{
      no: 1,
      name: "repository",
      kind: "message",
      T: RepositoryInfo
    }, {
      no: 2,
      name: "origin",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "test_origin_commit",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "test_origin_commit_secret",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "send_copy_candidates",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.RepoHistoryInfo
     */
    const RepoHistoryInfo = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RepoHistoryInfo", () => [{
      no: 1,
      name: "history_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "branch_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "last_indexed_commit",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "last_indexed_commit_generation",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */,
      opt: true
    }, {
      no: 5,
      name: "sync_bitmap",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.RepoHistoryInitHandshakeResponse
     */
    const RepoHistoryInitHandshakeResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RepoHistoryInitHandshakeResponse", () => [{
      no: 1,
      name: "status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(RepoHistoryInitHandshakeResponse_Status)
    }, {
      no: 2,
      name: "histories",
      kind: "message",
      T: RepoHistoryInfo,
      repeated: true
    }, {
      no: 3,
      name: "copy_candidate_nonce",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "copy_candidates",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 5,
      name: "error_message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from enum aiserver.v1.RepoHistoryInitHandshakeResponse.Status
     */
    const RepoHistoryInitHandshakeResponse_Status = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.RepoHistoryInitHandshakeResponse.Status", [{
      no: 0,
      name: "STATUS_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "STATUS_FAILURE",
      localName: "FAILURE"
    }, {
      no: 2,
      name: "STATUS_SUCCESS",
      localName: "SUCCESS"
    }, {
      no: 3,
      name: "STATUS_TEST_CANDIDATES",
      localName: "TEST_CANDIDATES"
    }, {
      no: 4,
      name: "STATUS_NO_INDEXING",
      localName: "NO_INDEXING"
    }]);

    /**
     * @generated from message aiserver.v1.RepoHistorySyncOneRequest
     */
    const RepoHistorySyncOneRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RepoHistorySyncOneRequest", () => [{
      no: 1,
      name: "history_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "pull_requests",
      kind: "message",
      T: IndexedPullRequest,
      repeated: true
    }, {
      no: 3,
      name: "ignore_commits",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.RepoHistorySyncOneResponse
     */
    const RepoHistorySyncOneResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RepoHistorySyncOneResponse", () => [{
      no: 1,
      name: "status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(RepoHistorySyncOneResponse_Status)
    }]);

    /**
     * @generated from enum aiserver.v1.RepoHistorySyncOneResponse.Status
     */
    const RepoHistorySyncOneResponse_Status = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.RepoHistorySyncOneResponse.Status", [{
      no: 0,
      name: "STATUS_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "STATUS_SUCCESS",
      localName: "SUCCESS"
    }, {
      no: 2,
      name: "STATUS_FAILURE",
      localName: "FAILURE"
    }, {
      no: 3,
      name: "STATUS_PARTIAL_SUCCESS",
      localName: "PARTIAL_SUCCESS"
    }, {
      no: 4,
      name: "STATUS_NOT_INDEXING",
      localName: "NOT_INDEXING"
    }]);

    /**
     * @generated from message aiserver.v1.RepoHistorySyncCompleteRequest
     */
    const RepoHistorySyncCompleteRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RepoHistorySyncCompleteRequest", () => [{
      no: 1,
      name: "synced_histories",
      kind: "message",
      T: RepoHistorySyncCompleteRequest_SyncedHistory,
      repeated: true
    }]);

    /**
     * @generated from enum aiserver.v1.RepoHistorySyncCompleteRequest.Status
     */
    const RepoHistorySyncCompleteRequest_Status = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.RepoHistorySyncCompleteRequest.Status", [{
      no: 0,
      name: "STATUS_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "STATUS_SUCCESS",
      localName: "SUCCESS"
    }, {
      no: 2,
      name: "STATUS_FAILURE",
      localName: "FAILURE"
    }, {
      no: 3,
      name: "STATUS_TOTAL_FAILURE",
      localName: "TOTAL_FAILURE"
    }, {
      no: 4,
      name: "STATUS_INTERRUPTED",
      localName: "INTERRUPTED"
    }]);

    /**
     * @generated from message aiserver.v1.RepoHistorySyncCompleteRequest.SyncedHistory
     */
    const RepoHistorySyncCompleteRequest_SyncedHistory = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RepoHistorySyncCompleteRequest.SyncedHistory", () => [{
      no: 1,
      name: "history_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(RepoHistorySyncCompleteRequest_Status)
    }, {
      no: 3,
      name: "last_indexed_commit",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "last_indexed_commit_secret",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "last_indexed_commit_generation",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */,
      opt: true
    }], {
      localName: "RepoHistorySyncCompleteRequest_SyncedHistory"
    });

    /**
     * @generated from message aiserver.v1.RepoHistorySyncCompleteResponse
     */
    const RepoHistorySyncCompleteResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RepoHistorySyncCompleteResponse", []);

    /**
     * @generated from message aiserver.v1.SearchPRHistoryRequest
     */
    const SearchPRHistoryRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SearchPRHistoryRequest", () => [{
      no: 1,
      name: "repository",
      kind: "message",
      T: RepositoryInfo
    }, {
      no: 2,
      name: "query",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "top_k",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * TODO - this should be used to fetch the parts of the diff we
     * may want to show in semantic search results.
     *
     * @generated from message aiserver.v1.PRDiffChunkPointer
     */
    const PRDiffChunkPointer = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PRDiffChunkPointer", () => [{
      no: 1,
      name: "file_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "start_line_number_zero_indexed",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "end_line_number_zero_indexed_exclusive",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.SearchPRHistoryResponse
     */
    const SearchPRHistoryResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SearchPRHistoryResponse", () => [{
      no: 1,
      name: "results",
      kind: "message",
      T: SearchPRHistoryResponse_PRSearchResult,
      repeated: true
    }, {
      no: 2,
      name: "git_height",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.SearchPRHistoryResponse.PRSearchResult
     */
    const SearchPRHistoryResponse_PRSearchResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SearchPRHistoryResponse.PRSearchResult", () => [{
      no: 1,
      name: "commit_hash",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "score",
      kind: "scalar",
      T: 2 /* ScalarType.FLOAT */
    }, {
      no: 3,
      name: "diff_chunks",
      kind: "message",
      T: PRDiffChunkPointer,
      repeated: true
    }, {
      no: 4,
      name: "title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "summary",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "pr_number",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */,
      opt: true
    }, {
      no: 7,
      name: "author",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 8,
      name: "date",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 9,
      name: "changed_files",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }], {
      localName: "SearchPRHistoryResponse_PRSearchResult"
    });

    /**
     * @generated from message aiserver.v1.RemoveRepoHistoryRequest
     */
    const RemoveRepoHistoryRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RemoveRepoHistoryRequest", () => [{
      no: 1,
      name: "repository",
      kind: "message",
      T: RepositoryInfo
    }]);