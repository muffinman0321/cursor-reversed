const ListAgentStoreDirectoryResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListAgentStoreDirectoryResponse", () => [{
      no: 1,
      name: "files",
      kind: "message",
      T: AgentStoreFileEntry,
      repeated: true
    }, {
      no: 2,
      name: "subdirs",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 3,
      name: "next_page_token",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "mode",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(AgentStoreDirectoryListingMode)
    }, {
      no: 5,
      name: "tombstones",
      kind: "message",
      T: AgentStoreTombstone,
      repeated: true
    }, {
      no: 6,
      name: "removed_subdirs",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 7,
      name: "listing_complete",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 8,
      name: "tombstone_watermark_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 9,
      name: "tombstone_floor_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 10,
      name: "version",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 11,
      name: "not_modified",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.CheckAgentStoreVersionsRequest
     */
    const CheckAgentStoreVersionsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CheckAgentStoreVersionsRequest", () => [{
      no: 1,
      name: "entries",
      kind: "message",
      T: CheckAgentStoreVersionsRequest_Entry,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.CheckAgentStoreVersionsRequest.Entry
     */
    const CheckAgentStoreVersionsRequest_Entry = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CheckAgentStoreVersionsRequest.Entry", () => [{
      no: 1,
      name: "request_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "store_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "share_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "token",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "version",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "prefer_complete_flat_store",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }], {
      localName: "CheckAgentStoreVersionsRequest_Entry"
    });

    /**
     * @generated from message aiserver.v1.CheckAgentStoreVersionsResponse
     */
    const CheckAgentStoreVersionsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CheckAgentStoreVersionsResponse", () => [{
      no: 1,
      name: "results",
      kind: "message",
      T: CheckAgentStoreVersionsResponse_Result,
      repeated: true
    }]);

    /**
     * @generated from enum aiserver.v1.CheckAgentStoreVersionsResponse.Status
     */
    const CheckAgentStoreVersionsResponse_Status = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.CheckAgentStoreVersionsResponse.Status", [{
      no: 0,
      name: "STATUS_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "STATUS_UNCHANGED",
      localName: "UNCHANGED"
    }, {
      no: 2,
      name: "STATUS_CHANGED",
      localName: "CHANGED"
    }, {
      no: 3,
      name: "STATUS_UNAUTHORIZED",
      localName: "UNAUTHORIZED"
    }, {
      no: 4,
      name: "STATUS_ERROR",
      localName: "ERROR"
    }]);

    /**
     * @generated from message aiserver.v1.CheckAgentStoreVersionsResponse.Result
     */
    const CheckAgentStoreVersionsResponse_Result = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CheckAgentStoreVersionsResponse.Result", () => [{
      no: 1,
      name: "request_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(CheckAgentStoreVersionsResponse_Status)
    }, {
      no: 3,
      name: "version",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "tombstone_watermark_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 5,
      name: "tombstone_floor_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }], {
      localName: "CheckAgentStoreVersionsResponse_Result"
    });

    /**
     * @generated from message aiserver.v1.AgentStoreReadInstruction
     */
    const AgentStoreReadInstruction = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AgentStoreReadInstruction", () => [{
      no: 1,
      name: "rel_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "expires_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }]);

    /**
     * @generated from message aiserver.v1.PresignAgentStoreReadsRequest
     */
    const PresignAgentStoreReadsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PresignAgentStoreReadsRequest", () => [{
      no: 1,
      name: "agent_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "rel_paths",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 3,
      name: "share_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "store_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.PresignAgentStoreReadsResponse
     */
    const PresignAgentStoreReadsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PresignAgentStoreReadsResponse", () => [{
      no: 1,
      name: "instructions",
      kind: "message",
      T: AgentStoreReadInstruction,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.AgentStoreMultipartUploadPartDescriptor
     */
    const AgentStoreMultipartUploadPartDescriptor = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AgentStoreMultipartUploadPartDescriptor", () => [{
      no: 1,
      name: "part_number",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 2,
      name: "offset_bytes",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 3,
      name: "size_bytes",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 4,
      name: "checksum_sha256",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */
    }]);

    /**
     * @generated from message aiserver.v1.AgentStoreWriteFileEntry
     */
    const AgentStoreWriteFileEntry = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AgentStoreWriteFileEntry", () => [{
      no: 1,
      name: "rel_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "size_bytes",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 3,
      name: "sha",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "base_etag",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      oneof: "precondition"
    }, {
      no: 5,
      name: "expect_absent",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      oneof: "precondition"
    }, {
      no: 6,
      name: "multipart_parts",
      kind: "message",
      T: AgentStoreMultipartUploadPartDescriptor,
      repeated: true
    }]);

    /**
     * Fallback target for a failed conditional write (HTTP 412/409): a presigned
     * PUT for the conflict path (<stem>.<ts>.<id>.conflict<.ext>), itself signed
     * If-None-Match: * . Deliberately a separate non-recursive type so the
     * "no nested conflicts" invariant is structural, not a comment.
     *
     * @generated from message aiserver.v1.AgentStoreConflictWriteInstruction
     */
    const AgentStoreConflictWriteInstruction = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AgentStoreConflictWriteInstruction", () => [{
      no: 1,
      name: "rel_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "headers",
      kind: "map",
      K: 9 /* ScalarType.STRING */,
      V: {
        kind: "scalar",
        T: 9 /* ScalarType.STRING */
      }
    }, {
      no: 4,
      name: "expires_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 5,
      name: "multipart",
      kind: "message",
      T: AgentStoreMultipartWriteInstruction,
      opt: true
    }]);

    /**
     * Populated when a non-holder's write is diverted under a held file lock.
     * When set, `conflict` MUST also be set and `url` is empty — do not write the
     * live key; PUT bytes to the conflict instruction instead.
     *
     * @generated from message aiserver.v1.AgentStoreLockRedirect
     */
    const AgentStoreLockRedirect = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AgentStoreLockRedirect", () => [{
      no: 1,
      name: "holder",
      kind: "message",
      T: AgentStoreFileLockHolder,
      opt: true
    }, {
      no: 2,
      name: "conflict_rel_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "lock_expires_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }]);

    /**
     * @generated from message aiserver.v1.AgentStoreWriteInstruction
     */
    const AgentStoreWriteInstruction = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AgentStoreWriteInstruction", () => [{
      no: 1,
      name: "rel_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "headers",
      kind: "map",
      K: 9 /* ScalarType.STRING */,
      V: {
        kind: "scalar",
        T: 9 /* ScalarType.STRING */
      }
    }, {
      no: 4,
      name: "expires_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 5,
      name: "conflict",
      kind: "message",
      T: AgentStoreConflictWriteInstruction,
      opt: true
    }, {
      no: 6,
      name: "lock_redirect",
      kind: "message",
      T: AgentStoreLockRedirect,
      opt: true
    }, {
      no: 7,
      name: "multipart",
      kind: "message",
      T: AgentStoreMultipartWriteInstruction,
      opt: true
    }, {
      no: 8,
      name: "primary_precondition_failed",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.AgentStoreMultipartWriteInstruction
     */
    const AgentStoreMultipartWriteInstruction = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AgentStoreMultipartWriteInstruction", () => [{
      no: 1,
      name: "context",
      kind: "message",
      T: AgentStoreMultipartUploadContext
    }, {
      no: 2,
      name: "parts",
      kind: "message",
      T: AgentStoreMultipartUploadPartInstruction,
      repeated: true
    }, {
      no: 3,
      name: "part_urls_expires_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }]);

    /**
     * @generated from message aiserver.v1.AgentStoreMultipartUploadPartInstruction
     */
    const AgentStoreMultipartUploadPartInstruction = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AgentStoreMultipartUploadPartInstruction", () => [{
      no: 1,
      name: "part_number",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 2,
      name: "url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "headers",
      kind: "map",
      K: 9 /* ScalarType.STRING */,
      V: {
        kind: "scalar",
        T: 9 /* ScalarType.STRING */
      }
    }, {
      no: 4,
      name: "offset_bytes",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 5,
      name: "size_bytes",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }]);

    /**
     * @generated from message aiserver.v1.AgentStoreMultipartUploadContext
     */
    const AgentStoreMultipartUploadContext = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AgentStoreMultipartUploadContext", () => [{
      no: 1,
      name: "upload_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "store_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "rel_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "size_bytes",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 5,
      name: "sha",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "expected_part_count",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 7,
      name: "base_etag",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      oneof: "precondition"
    }, {
      no: 8,
      name: "expect_absent",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      oneof: "precondition"
    }, {
      no: 9,
      name: "session_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.PresignAgentStoreWritesRequest
     */
    const PresignAgentStoreWritesRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PresignAgentStoreWritesRequest", () => [{
      no: 1,
      name: "agent_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "files",
      kind: "message",
      T: AgentStoreWriteFileEntry,
      repeated: true
    }, {
      no: 3,
      name: "store_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "lock_token",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "lock_client_uuid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "supports_signed_content_length",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.PresignAgentStoreWritesResponse
     */
    const PresignAgentStoreWritesResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PresignAgentStoreWritesResponse", () => [{
      no: 1,
      name: "instructions",
      kind: "message",
      T: AgentStoreWriteInstruction,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.AgentStoreMultipartUploadedPart
     */
    const AgentStoreMultipartUploadedPart = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AgentStoreMultipartUploadedPart", () => [{
      no: 1,
      name: "part_number",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 2,
      name: "etag",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "checksum_sha256",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */
    }]);

    /**
     * @generated from message aiserver.v1.AgentStoreMultipartWriteCompletion
     */
    const AgentStoreMultipartWriteCompletion = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AgentStoreMultipartWriteCompletion", () => [{
      no: 1,
      name: "context",
      kind: "message",
      T: AgentStoreMultipartUploadContext
    }, {
      no: 2,
      name: "parts",
      kind: "message",
      T: AgentStoreMultipartUploadedPart,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.CompleteAgentStoreMultipartWritesRequest
     */
    const CompleteAgentStoreMultipartWritesRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CompleteAgentStoreMultipartWritesRequest", () => [{
      no: 1,
      name: "store_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "completions",
      kind: "message",
      T: AgentStoreMultipartWriteCompletion,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.AgentStoreMultipartWriteSuccess
     */
    const AgentStoreMultipartWriteSuccess = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AgentStoreMultipartWriteSuccess", () => [{
      no: 1,
      name: "etag",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.AgentStoreMultipartOperationFailure
     */
    const AgentStoreMultipartOperationFailure = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AgentStoreMultipartOperationFailure", () => [{
      no: 1,
      name: "code",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(AgentStoreMultipartOperationFailureCode)
    }]);

    /**
     * @generated from message aiserver.v1.AgentStoreMultipartWriteResult
     */
    const AgentStoreMultipartWriteResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AgentStoreMultipartWriteResult", () => [{
      no: 1,
      name: "input_index",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 2,
      name: "rel_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "success",
      kind: "message",
      T: AgentStoreMultipartWriteSuccess,
      oneof: "outcome"
    }, {
      no: 4,
      name: "failure",
      kind: "message",
      T: AgentStoreMultipartOperationFailure,
      oneof: "outcome"
    }]);

    /**
     * @generated from message aiserver.v1.CompleteAgentStoreMultipartWritesResponse
     */
    const CompleteAgentStoreMultipartWritesResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CompleteAgentStoreMultipartWritesResponse", () => [{
      no: 1,
      name: "results",
      kind: "message",
      T: AgentStoreMultipartWriteResult,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.AgentStoreMultipartWriteAbort
     */
    const AgentStoreMultipartWriteAbort = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AgentStoreMultipartWriteAbort", () => [{
      no: 1,
      name: "context",
      kind: "message",
      T: AgentStoreMultipartUploadContext
    }]);

    /**
     * @generated from message aiserver.v1.AbortAgentStoreMultipartWritesRequest
     */
    const AbortAgentStoreMultipartWritesRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AbortAgentStoreMultipartWritesRequest", () => [{
      no: 1,
      name: "store_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "uploads",
      kind: "message",
      T: AgentStoreMultipartWriteAbort,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.AgentStoreMultipartAbortSuccess
     */
    const AgentStoreMultipartAbortSuccess = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AgentStoreMultipartAbortSuccess", () => [{
      no: 1,
      name: "already_finished",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.AgentStoreMultipartAbortResult
     */
    const AgentStoreMultipartAbortResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AgentStoreMultipartAbortResult", () => [{
      no: 1,
      name: "input_index",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 2,
      name: "rel_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "success",
      kind: "message",
      T: AgentStoreMultipartAbortSuccess,
      oneof: "outcome"
    }, {
      no: 4,
      name: "failure",
      kind: "message",
      T: AgentStoreMultipartOperationFailure,
      oneof: "outcome"
    }]);

    /**
     * @generated from message aiserver.v1.AbortAgentStoreMultipartWritesResponse
     */
    const AbortAgentStoreMultipartWritesResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AbortAgentStoreMultipartWritesResponse", () => [{
      no: 1,
      name: "results",
      kind: "message",
      T: AgentStoreMultipartAbortResult,
      repeated: true
    }]);

    /**
     * Display/inspection only — ownership is lock_token, not holder.
     *
     * @generated from message aiserver.v1.AgentStoreFileLockHolder
     */
    const AgentStoreFileLockHolder = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AgentStoreFileLockHolder", () => [{
      no: 1,
      name: "client_uuid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "pid",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }]);

    /**
     * @generated from message aiserver.v1.AcquireAgentStoreFileLockRequest
     */
    const AcquireAgentStoreFileLockRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AcquireAgentStoreFileLockRequest", () => [{
      no: 1,
      name: "store_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "rel_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "holder",
      kind: "message",
      T: AgentStoreFileLockHolder
    }, {
      no: 4,
      name: "acquisition_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "ttl_seconds",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.AcquireAgentStoreFileLockResponse
     */
    const AcquireAgentStoreFileLockResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AcquireAgentStoreFileLockResponse", () => [{
      no: 1,
      name: "acquired",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "lock_token",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "current_holder",
      kind: "message",
      T: AgentStoreFileLockHolder,
      opt: true
    }, {
      no: 4,
      name: "expires_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }]);

    /**
     * @generated from message aiserver.v1.RenewAgentStoreFileLockRequest
     */
    const RenewAgentStoreFileLockRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RenewAgentStoreFileLockRequest", () => [{
      no: 1,
      name: "store_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "rel_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "lock_token",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.RenewAgentStoreFileLockResponse
     */
    const RenewAgentStoreFileLockResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RenewAgentStoreFileLockResponse", () => [{
      no: 1,
      name: "renewed",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "expires_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }]);

    /**
     * @generated from message aiserver.v1.ReleaseAgentStoreFileLockRequest
     */
    const ReleaseAgentStoreFileLockRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReleaseAgentStoreFileLockRequest", () => [{
      no: 1,
      name: "store_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "rel_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "lock_token",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ReleaseAgentStoreFileLockResponse
     */
    const ReleaseAgentStoreFileLockResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReleaseAgentStoreFileLockResponse", () => [{
      no: 1,
      name: "released",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.GetAgentStoreFileLockRequest
     */
    const GetAgentStoreFileLockRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetAgentStoreFileLockRequest", () => [{
      no: 1,
      name: "store_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "rel_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetAgentStoreFileLockResponse
     */
    const GetAgentStoreFileLockResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetAgentStoreFileLockResponse", () => [{
      no: 1,
      name: "held",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "holder",
      kind: "message",
      T: AgentStoreFileLockHolder,
      opt: true
    }, {
      no: 3,
      name: "expires_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }]);

    /**
     * Per-file delete entry. Exactly one precondition: `base_etag` tombstones
     * that version (`If-Match`), or `delete_current` tombstones whatever live
     * object occupies the key. A missing key or an existing tombstone writes
     * nothing. Sending both, or neither, is invalid.
     *
     * @generated from message aiserver.v1.AgentStoreDeleteFileEntry
     */
    const AgentStoreDeleteFileEntry = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AgentStoreDeleteFileEntry", () => [{
      no: 1,
      name: "rel_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "base_etag",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "mutation_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "delete_current",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.AgentStoreDeleteFileResult
     */
    const AgentStoreDeleteFileResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AgentStoreDeleteFileResult", () => [{
      no: 1,
      name: "rel_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(AgentStoreDeleteFileStatus)
    }, {
      no: 3,
      name: "tombstone_etag",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "current_etag",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.DeleteAgentStoreFilesRequest
     */
    const DeleteAgentStoreFilesRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeleteAgentStoreFilesRequest", () => [{
      no: 1,
      name: "store_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 2,
      name: "files",
      kind: "message",
      T: AgentStoreDeleteFileEntry,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.DeleteAgentStoreFilesResponse
     */
    const DeleteAgentStoreFilesResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeleteAgentStoreFilesResponse", () => [{
      no: 1,
      name: "results",
      kind: "message",
      T: AgentStoreDeleteFileResult,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.RmdirAgentStoreRequest
     */
    const RmdirAgentStoreRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RmdirAgentStoreRequest", () => [{
      no: 1,
      name: "store_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 2,
      name: "share_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "rel_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.RmdirAgentStoreResponse
     */
    const RmdirAgentStoreResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RmdirAgentStoreResponse", []);

    /**
     * Per-file undelete entry. `tombstone_etag` is required (no unconditional
     * restore): the restoring write is conditional on the tombstone still being
     * the live object, so a concurrent re-create cannot be clobbered.
     *
     * @generated from message aiserver.v1.AgentStoreUndeleteFileEntry
     */
    const AgentStoreUndeleteFileEntry = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AgentStoreUndeleteFileEntry", () => [{
      no: 1,
      name: "rel_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "tombstone_etag",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "mutation_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.AgentStoreUndeleteFileResult
     */
    const AgentStoreUndeleteFileResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AgentStoreUndeleteFileResult", () => [{
      no: 1,
      name: "rel_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(AgentStoreUndeleteFileStatus)
    }, {
      no: 3,
      name: "restored_etag",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "current_etag",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.UndeleteAgentStoreFilesRequest
     */
    const UndeleteAgentStoreFilesRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UndeleteAgentStoreFilesRequest", () => [{
      no: 1,
      name: "store_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 2,
      name: "files",
      kind: "message",
      T: AgentStoreUndeleteFileEntry,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.UndeleteAgentStoreFilesResponse
     */
    const UndeleteAgentStoreFilesResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UndeleteAgentStoreFilesResponse", () => [{
      no: 1,
      name: "results",
      kind: "message",
      T: AgentStoreUndeleteFileResult,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.ListAgentStoreTombstonesRequest
     */
    const ListAgentStoreTombstonesRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListAgentStoreTombstonesRequest", () => [{
      no: 1,
      name: "store_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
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
    }]);

    /**
     * @generated from message aiserver.v1.ListAgentStoreTombstonesResponse
     */
    const ListAgentStoreTombstonesResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListAgentStoreTombstonesResponse", () => [{
      no: 1,
      name: "tombstones",
      kind: "message",
      T: AgentStoreTombstone,
      repeated: true
    }, {
      no: 2,
      name: "next_page_token",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.SharedAgentStoreInfo
     */
    const SharedAgentStoreInfo = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SharedAgentStoreInfo", () => [{
      no: 1,
      name: "share_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "path_prefix",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "visibility",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(AgentStoreShareVisibility)
    }, {
      no: 4,
      name: "created_at_ms",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */
    }, {
      no: 5,
      name: "revoked_at_ms",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ShareAgentStoreRequest
     */
    const ShareAgentStoreRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ShareAgentStoreRequest", () => [{
      no: 1,
      name: "agent_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "path_prefix",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "store_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "source",
      kind: "message",
      T: AgentStoreSourceRef
    }]);