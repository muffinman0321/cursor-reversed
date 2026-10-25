const SyncMerkleSubtreeV2Request = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SyncMerkleSubtreeV2Request", () => [{
      no: 1,
      name: "client_repository_info",
      kind: "message",
      T: ClientRepositoryInfo
    }, {
      no: 2,
      name: "codebase_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "local_partial_path",
      kind: "message",
      T: PartialPathItem
    }, {
      no: 4,
      name: "local_partial_paths",
      kind: "message",
      T: PartialPathItem,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.SyncMerkleSubtreeV2Response
     */
    const SyncMerkleSubtreeV2Response = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SyncMerkleSubtreeV2Response", () => [{
      no: 1,
      name: "match",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      oneof: "result"
    }, {
      no: 2,
      name: "mismatch",
      kind: "message",
      T: SyncMerkleSubtreeV2Response_Mismatch,
      oneof: "result"
    }, {
      no: 3,
      name: "results",
      kind: "message",
      T: SyncMerkleSubtreeV2Response_PartialPathResult,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.SyncMerkleSubtreeV2Response.Mismatch
     */
    const SyncMerkleSubtreeV2Response_Mismatch = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SyncMerkleSubtreeV2Response.Mismatch", () => [{
      no: 1,
      name: "children",
      kind: "message",
      T: PartialPathItem,
      repeated: true
    }], {
      localName: "SyncMerkleSubtreeV2Response_Mismatch"
    });

    /**
     * @generated from message aiserver.v1.SyncMerkleSubtreeV2Response.PartialPathResult
     */
    const SyncMerkleSubtreeV2Response_PartialPathResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SyncMerkleSubtreeV2Response.PartialPathResult", () => [{
      no: 1,
      name: "match",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      oneof: "result"
    }, {
      no: 2,
      name: "mismatch",
      kind: "message",
      T: SyncMerkleSubtreeV2Response_Mismatch,
      oneof: "result"
    }, {
      no: 3,
      name: "response_size_limit_exceeded",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      oneof: "result"
    }], {
      localName: "SyncMerkleSubtreeV2Response_PartialPathResult"
    });

    /**
     * @generated from message aiserver.v1.FastUpdateFileRequest
     */
    const FastUpdateFileRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.FastUpdateFileRequest", () => [{
      no: 1,
      name: "repository",
      kind: "message",
      T: RepositoryInfo
    }, {
      no: 2,
      name: "directory",
      kind: "message",
      T: PartialPathItem,
      oneof: "partial_path"
    }, {
      no: 3,
      name: "local_file",
      kind: "message",
      T: FastUpdateFileRequest_LocalFile,
      oneof: "partial_path"
    }, {
      no: 4,
      name: "ancestor_spline",
      kind: "message",
      T: PartialPathItem,
      repeated: true
    }, {
      no: 5,
      name: "update_type",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(FastUpdateFileRequest_UpdateType)
    }]);

    /**
     * @generated from enum aiserver.v1.FastUpdateFileRequest.UpdateType
     */
    const FastUpdateFileRequest_UpdateType = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.FastUpdateFileRequest.UpdateType", [{
      no: 0,
      name: "UPDATE_TYPE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "UPDATE_TYPE_ADD",
      localName: "ADD"
    }, {
      no: 2,
      name: "UPDATE_TYPE_DELETE",
      localName: "DELETE"
    }, {
      no: 3,
      name: "UPDATE_TYPE_MODIFY",
      localName: "MODIFY"
    }]);

    /**
     * @generated from message aiserver.v1.FastUpdateFileRequest.LocalFile
     */
    const FastUpdateFileRequest_LocalFile = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.FastUpdateFileRequest.LocalFile", () => [{
      no: 1,
      name: "file",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_1__.File
    }, {
      no: 2,
      name: "hash",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "unencrypted_relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "FastUpdateFileRequest_LocalFile"
    });

    /**
     * @generated from message aiserver.v1.FastUpdateFileResponse
     */
    const FastUpdateFileResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.FastUpdateFileResponse", () => [{
      no: 1,
      name: "status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(FastUpdateFileResponse_Status)
    }]);

    /**
     * @generated from enum aiserver.v1.FastUpdateFileResponse.Status
     */
    const FastUpdateFileResponse_Status = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.FastUpdateFileResponse.Status", [{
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
      name: "STATUS_EXPECTED_FAILURE",
      localName: "EXPECTED_FAILURE"
    }]);

    /**
     * @generated from message aiserver.v1.FastUpdateFileV2Request
     */
    const FastUpdateFileV2Request = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.FastUpdateFileV2Request", () => [{
      no: 1,
      name: "client_repository_info",
      kind: "message",
      T: ClientRepositoryInfo
    }, {
      no: 2,
      name: "codebase_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "directory",
      kind: "message",
      T: PartialPathItem,
      oneof: "partial_path"
    }, {
      no: 4,
      name: "local_file",
      kind: "message",
      T: FastUpdateFileV2Request_LocalFile,
      oneof: "partial_path"
    }, {
      no: 5,
      name: "ancestor_spline",
      kind: "message",
      T: PartialPathItem,
      repeated: true
    }, {
      no: 6,
      name: "update_type",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(FastUpdateFileV2Request_UpdateType)
    }, {
      no: 7,
      name: "file_updates",
      kind: "message",
      T: FastUpdateFileV2Request_FileUpdate,
      repeated: true
    }]);

    /**
     * @generated from enum aiserver.v1.FastUpdateFileV2Request.UpdateType
     */
    const FastUpdateFileV2Request_UpdateType = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.FastUpdateFileV2Request.UpdateType", [{
      no: 0,
      name: "UPDATE_TYPE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "UPDATE_TYPE_ADD",
      localName: "ADD"
    }, {
      no: 2,
      name: "UPDATE_TYPE_DELETE",
      localName: "DELETE"
    }, {
      no: 3,
      name: "UPDATE_TYPE_MODIFY",
      localName: "MODIFY"
    }, {
      no: 4,
      name: "UPDATE_TYPE_BATCH",
      localName: "BATCH"
    }]);

    /**
     * @generated from message aiserver.v1.FastUpdateFileV2Request.LocalFile
     */
    const FastUpdateFileV2Request_LocalFile = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.FastUpdateFileV2Request.LocalFile", () => [{
      no: 1,
      name: "file",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_1__.File
    }, {
      no: 2,
      name: "hash",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "unencrypted_relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "FastUpdateFileV2Request_LocalFile"
    });

    /**
     * A single file operation that can be included inside `file_updates`.
     *
     * @generated from message aiserver.v1.FastUpdateFileV2Request.FileUpdate
     */
    const FastUpdateFileV2Request_FileUpdate = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.FastUpdateFileV2Request.FileUpdate", () => [{
      no: 1,
      name: "directory",
      kind: "message",
      T: PartialPathItem,
      oneof: "partial_path"
    }, {
      no: 2,
      name: "local_file",
      kind: "message",
      T: FastUpdateFileV2Request_LocalFile,
      oneof: "partial_path"
    }, {
      no: 3,
      name: "ancestor_spline",
      kind: "message",
      T: PartialPathItem,
      repeated: true
    }, {
      no: 4,
      name: "update_type",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(FastUpdateFileV2Request_UpdateType)
    }], {
      localName: "FastUpdateFileV2Request_FileUpdate"
    });

    /**
     * @generated from message aiserver.v1.FastUpdateFileV2Response
     */
    const FastUpdateFileV2Response = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.FastUpdateFileV2Response", () => [{
      no: 1,
      name: "status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(FastUpdateFileV2Response_Status)
    }]);

    /**
     * @generated from enum aiserver.v1.FastUpdateFileV2Response.Status
     */
    const FastUpdateFileV2Response_Status = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.FastUpdateFileV2Response.Status", [{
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
      name: "STATUS_EXPECTED_FAILURE",
      localName: "EXPECTED_FAILURE"
    }]);

    /**
     * @generated from message aiserver.v1.GetUploadLimitsRequest
     */
    const GetUploadLimitsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetUploadLimitsRequest", () => [{
      no: 1,
      name: "repository",
      kind: "message",
      T: RepositoryInfo,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetUploadLimitsResponse
     */
    const GetUploadLimitsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetUploadLimitsResponse", () => [{
      no: 1,
      name: "soft_limit",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "hard_limit",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.GetNumFilesToSendRequest
     */
    const GetNumFilesToSendRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetNumFilesToSendRequest", () => [{
      no: 1,
      name: "repository",
      kind: "message",
      T: RepositoryInfo
    }]);

    /**
     * @generated from message aiserver.v1.GetNumFilesToSendResponse
     */
    const GetNumFilesToSendResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetNumFilesToSendResponse", () => [{
      no: 1,
      name: "num_files",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.GetAvailableChunkingStrategiesRequest
     */
    const GetAvailableChunkingStrategiesRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetAvailableChunkingStrategiesRequest", () => [{
      no: 1,
      name: "repository",
      kind: "message",
      T: RepositoryInfo
    }]);

    /**
     * @generated from message aiserver.v1.GetAvailableChunkingStrategiesResponse
     */
    const GetAvailableChunkingStrategiesResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetAvailableChunkingStrategiesResponse", () => [{
      no: 1,
      name: "chunking_strategies",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(ChunkingStrategy),
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.GetEmbeddingsRequest
     * @deprecated
     */
    const GetEmbeddingsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetEmbeddingsRequest", () => [{
      no: 1,
      name: "texts",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.GetEmbeddingsResponse
     * @deprecated
     */
    const GetEmbeddingsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetEmbeddingsResponse", () => [{
      no: 2,
      name: "embeddings",
      kind: "message",
      T: GetEmbeddingsResponse_Embedding,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.GetEmbeddingsResponse.Embedding
     */
    const GetEmbeddingsResponse_Embedding = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetEmbeddingsResponse.Embedding", () => [{
      no: 1,
      name: "embedding",
      kind: "scalar",
      T: 2 /* ScalarType.FLOAT */,
      repeated: true
    }], {
      localName: "GetEmbeddingsResponse_Embedding"
    });

    /**
     * @generated from message aiserver.v1.AdminRemoveRepositoryRequest
     */
    const AdminRemoveRepositoryRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AdminRemoveRepositoryRequest", () => [{
      no: 1,
      name: "codebase_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.AdminRemoveRepositoryResponse
     */
    const AdminRemoveRepositoryResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AdminRemoveRepositoryResponse", []);

    /**
     * @generated from message aiserver.v1.SyncRepositoryRequest
     */
    const SyncRepositoryRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SyncRepositoryRequest", () => [{
      no: 1,
      name: "codebase_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.SyncRepositoryResponse
     */
    const SyncRepositoryResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SyncRepositoryResponse", []);

    /**
     * @generated from message aiserver.v1.StartUploadRepoRequest
     */
    const StartUploadRepoRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StartUploadRepoRequest", () => [{
      no: 1,
      name: "repository",
      kind: "message",
      T: RepositoryInfo
    }]);

    /**
     * @generated from message aiserver.v1.StartUploadRepoResponse
     */
    const StartUploadRepoResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StartUploadRepoResponse", () => [{
      no: 1,
      name: "status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(StartUploadRepoResponse_Status)
    }, {
      no: 2,
      name: "seen_files",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from enum aiserver.v1.StartUploadRepoResponse.Status
     */
    const StartUploadRepoResponse_Status = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.StartUploadRepoResponse.Status", [{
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
      name: "STATUS_ALREADY_EXISTS",
      localName: "ALREADY_EXISTS"
    }]);

    /**
     * @generated from message aiserver.v1.UploadFileRequest
     */
    const UploadFileRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UploadFileRequest", () => [{
      no: 1,
      name: "repository",
      kind: "message",
      T: RepositoryInfo
    }, {
      no: 2,
      name: "file",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_1__.File
    }, {
      no: 3,
      name: "commit_sha",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "queue_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.UploadFileResponse
     */
    const UploadFileResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UploadFileResponse", () => [{
      no: 1,
      name: "status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(UploadFileResponse_Status)
    }]);

    /**
     * @generated from enum aiserver.v1.UploadFileResponse.Status
     */
    const UploadFileResponse_Status = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.UploadFileResponse.Status", [{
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
      name: "STATUS_EXPECTED_FAILURE",
      localName: "EXPECTED_FAILURE"
    }, {
      no: 4,
      name: "STATUS_QUEUE_BACKED_UP",
      localName: "QUEUE_BACKED_UP"
    }]);

    /**
     * @generated from message aiserver.v1.FinishUploadRepoRequest
     */
    const FinishUploadRepoRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.FinishUploadRepoRequest", () => [{
      no: 1,
      name: "repository",
      kind: "message",
      T: RepositoryInfo
    }]);

    /**
     * @generated from message aiserver.v1.FinishUploadRepoResponse
     */
    const FinishUploadRepoResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.FinishUploadRepoResponse", () => [{
      no: 1,
      name: "status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(FinishUploadRepoResponse_Status)
    }]);

    /**
     * @generated from enum aiserver.v1.FinishUploadRepoResponse.Status
     */
    const FinishUploadRepoResponse_Status = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.FinishUploadRepoResponse.Status", [{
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
     * @generated from message aiserver.v1.StartUpdateRepoRequest
     */
    const StartUpdateRepoRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StartUpdateRepoRequest", () => [{
      no: 1,
      name: "repository",
      kind: "message",
      T: RepositoryInfo
    }]);

    /**
     * @generated from message aiserver.v1.StartUpdateRepoResponse
     */
    const StartUpdateRepoResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StartUpdateRepoResponse", () => [{
      no: 1,
      name: "status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(StartUpdateRepoResponse_Status)
    }]);

    /**
     * @generated from enum aiserver.v1.StartUpdateRepoResponse.Status
     */
    const StartUpdateRepoResponse_Status = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.StartUpdateRepoResponse.Status", [{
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
      name: "STATUS_NOT_FOUND",
      localName: "NOT_FOUND"
    }, {
      no: 4,
      name: "STATUS_ALREADY_SYNCING",
      localName: "ALREADY_SYNCING"
    }]);

    /**
     * @generated from message aiserver.v1.UpdateFileRequest
     */
    const UpdateFileRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateFileRequest", () => [{
      no: 1,
      name: "repository",
      kind: "message",
      T: RepositoryInfo
    }, {
      no: 2,
      name: "added_file",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_1__.File
    }, {
      no: 3,
      name: "deleted_file_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "commit_sha",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "queue_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.UpdateFileResponse
     */
    const UpdateFileResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateFileResponse", () => [{
      no: 1,
      name: "status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(UpdateFileResponse_Status)
    }]);

    /**
     * @generated from enum aiserver.v1.UpdateFileResponse.Status
     */
    const UpdateFileResponse_Status = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.UpdateFileResponse.Status", [{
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
      name: "STATUS_EXPECTED_FAILURE",
      localName: "EXPECTED_FAILURE"
    }, {
      no: 4,
      name: "STATUS_QUEUE_BACKED_UP",
      localName: "QUEUE_BACKED_UP"
    }]);

    /**
     * @generated from message aiserver.v1.FinishUpdateRepoRequest
     */
    const FinishUpdateRepoRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.FinishUpdateRepoRequest", () => [{
      no: 1,
      name: "repository",
      kind: "message",
      T: RepositoryInfo
    }]);

    /**
     * @generated from message aiserver.v1.FinishUpdateRepoResponse
     */
    const FinishUpdateRepoResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.FinishUpdateRepoResponse", () => [{
      no: 1,
      name: "status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(FinishUpdateRepoResponse_Status)
    }]);

    /**
     * @generated from enum aiserver.v1.FinishUpdateRepoResponse.Status
     */
    const FinishUpdateRepoResponse_Status = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.FinishUpdateRepoResponse.Status", [{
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
     * @generated from message aiserver.v1.BatchRepositoryStatusRequest
     */
    const BatchRepositoryStatusRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BatchRepositoryStatusRequest", () => [{
      no: 1,
      name: "requests",
      kind: "message",
      T: RepositoryStatusRequest,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.BatchRepositoryStatusResponse
     */
    const BatchRepositoryStatusResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BatchRepositoryStatusResponse", () => [{
      no: 1,
      name: "responses",
      kind: "message",
      T: RepositoryStatusResponse,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.UnsubscribeRepositoryRequest
     */
    const UnsubscribeRepositoryRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UnsubscribeRepositoryRequest", () => [{
      no: 1,
      name: "repository",
      kind: "message",
      T: RepositoryInfo
    }]);

    /**
     * @generated from message aiserver.v1.UnsubscribeRepositoryResponse
     */
    const UnsubscribeRepositoryResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UnsubscribeRepositoryResponse", () => [{
      no: 1,
      name: "status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(UnsubscribeRepositoryResponse_Status)
    }]);

    /**
     * @generated from enum aiserver.v1.UnsubscribeRepositoryResponse.Status
     */
    const UnsubscribeRepositoryResponse_Status = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.UnsubscribeRepositoryResponse.Status", [{
      no: 0,
      name: "STATUS_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "STATUS_NOT_FOUND",
      localName: "NOT_FOUND"
    }, {
      no: 2,
      name: "STATUS_NOT_SUBSCRIBED",
      localName: "NOT_SUBSCRIBED"
    }, {
      no: 3,
      name: "STATUS_SUCCESS",
      localName: "SUCCESS"
    }]);

    /**
     * @generated from message aiserver.v1.LogoutRequest
     */
    const LogoutRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.LogoutRequest", []);

    /**
     * @generated from message aiserver.v1.LogoutResponse
     */
    const LogoutResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.LogoutResponse", () => [{
      no: 1,
      name: "status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(LogoutResponse_Status)
    }]);

    /**
     * @generated from enum aiserver.v1.LogoutResponse.Status
     */
    const LogoutResponse_Status = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.LogoutResponse.Status", [{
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
      name: "STATUS_NOT_LOGGED_IN",
      localName: "NOT_LOGGED_IN"
    }]);

    /**
     * @generated from message aiserver.v1.RemoveRepositoryRequest
     */
    const RemoveRepositoryRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RemoveRepositoryRequest", () => [{
      no: 1,
      name: "repository",
      kind: "message",
      T: RepositoryInfo
    }]);

    /**
     * @generated from message aiserver.v1.RemoveRepositoryResponse
     */
    const RemoveRepositoryResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RemoveRepositoryResponse", () => [{
      no: 1,
      name: "status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(RemoveRepositoryResponse_Status)
    }]);

    /**
     * @generated from enum aiserver.v1.RemoveRepositoryResponse.Status
     */
    const RemoveRepositoryResponse_Status = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.RemoveRepositoryResponse.Status", [{
      no: 0,
      name: "STATUS_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "STATUS_NOT_FOUND",
      localName: "NOT_FOUND"
    }, {
      no: 2,
      name: "STATUS_NOT_AUTHORIZED",
      localName: "NOT_AUTHORIZED"
    }, {
      no: 3,
      name: "STATUS_STARTED",
      localName: "STARTED"
    }, {
      no: 4,
      name: "STATUS_SUCCESS",
      localName: "SUCCESS"
    }]);

    /**
     * @generated from message aiserver.v1.SubscribeRepositoryRequest
     */
    const SubscribeRepositoryRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SubscribeRepositoryRequest", () => [{
      no: 1,
      name: "repository",
      kind: "message",
      T: RepositoryInfo
    }]);

    /**
     * @generated from message aiserver.v1.SubscribeRepositoryResponse
     */
    const SubscribeRepositoryResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SubscribeRepositoryResponse", () => [{
      no: 1,
      name: "status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(SubscribeRepositoryResponse_Status)
    }]);

    /**
     * @generated from enum aiserver.v1.SubscribeRepositoryResponse.Status
     */
    const SubscribeRepositoryResponse_Status = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.SubscribeRepositoryResponse.Status", [{
      no: 0,
      name: "STATUS_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "STATUS_NOT_FOUND",
      localName: "NOT_FOUND"
    }, {
      no: 2,
      name: "STATUS_NOT_AUTHORIZED",
      localName: "NOT_AUTHORIZED"
    }, {
      no: 3,
      name: "STATUS_ALREADY_SUBSCRIBED",
      localName: "ALREADY_SUBSCRIBED"
    }, {
      no: 4,
      name: "STATUS_SUCCESS",
      localName: "SUCCESS"
    }]);

    /**
     * @generated from message aiserver.v1.SearchRepositoryRequest
     */
    const SearchRepositoryRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SearchRepositoryRequest", () => [{
      no: 1,
      name: "query",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "repository",
      kind: "message",
      T: RepositoryInfo
    }, {
      no: 3,
      name: "top_k",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "model_details",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_1__.ModelDetails
    }, {
      no: 5,
      name: "rerank",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 6,
      name: "context_cache_request",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 7,
      name: "glob_filter",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 8,
      name: "not_glob_filter",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 9,
      name: "race_n_requests",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 10,
      name: "query_only_repo_access",
      kind: "message",
      T: QueryOnlyRepoAccess
    }]);

    /**
     * we could keep this inside the repositoryinfo, but we choose not to
     * the reason is that we want this to only give access for queries, and i'm
     * worried about accidentally using it for write access if it is passed around
     * everywhere, instead of only passed in for queries explicitly
     *
     * @generated from message aiserver.v1.QueryOnlyRepoAccess
     */
    const QueryOnlyRepoAccess = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.QueryOnlyRepoAccess", () => [{
      no: 1,
      name: "owner_auth_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "access_token",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "user_repo_owner",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "user_repo_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.CodeResult
     */
    const CodeResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CodeResult", () => [{
      no: 1,
      name: "code_block",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_1__.CodeBlock
    }, {
      no: 2,
      name: "score",
      kind: "scalar",
      T: 2 /* ScalarType.FLOAT */
    }]);

    /**
     * @generated from message aiserver.v1.FileResult
     */
    const FileResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.FileResult", () => [{
      no: 1,
      name: "file",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_1__.File
    }, {
      no: 2,
      name: "score",
      kind: "scalar",
      T: 2 /* ScalarType.FLOAT */
    }]);

    /**
     * @generated from message aiserver.v1.SearchRepositoryResponse
     */
    const SearchRepositoryResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SearchRepositoryResponse", () => [{
      no: 1,
      name: "code_results",
      kind: "message",
      T: CodeResult,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.SemSearchRequest
     */
    const SemSearchRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SemSearchRequest", () => [{
      no: 1,
      name: "request",
      kind: "message",
      T: SearchRepositoryRequest
    }]);

    /**
     * @generated from message aiserver.v1.CodeResultWithClassificationInfo
     */
    const CodeResultWithClassificationInfo = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CodeResultWithClassificationInfo", () => [{
      no: 1,
      name: "code_result",
      kind: "message",
      T: CodeResult
    }, {
      no: 2,
      name: "line_number_classification",
      kind: "message",
      T: CodeResultWithClassificationInfo_LineNumberClassification,
      opt: true
    }]);