const StreamChatContextRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamChatContextRequest", () => [{
      no: 1,
      name: "current_file",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.CurrentFileInfo
    }, {
      no: 2,
      name: "conversation",
      kind: "message",
      T: _chat_pb_js__WEBPACK_IMPORTED_MODULE_1__.ConversationMessage,
      repeated: true
    }, {
      no: 3,
      name: "repositories",
      kind: "message",
      T: _repository_pb_js__WEBPACK_IMPORTED_MODULE_11__.RepositoryInfo,
      repeated: true
    }, {
      no: 4,
      name: "explicit_context",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.ExplicitContext
    }, {
      no: 5,
      name: "workspace_root_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "code_blocks",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.CodeBlock,
      repeated: true
    }, {
      no: 7,
      name: "model_details",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.ModelDetails
    }, {
      no: 8,
      name: "documentation_identifiers",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 9,
      name: "query",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 10,
      name: "code_context",
      kind: "message",
      T: StreamChatContextRequest_CodeContext
    }, {
      no: 11,
      name: "rerank_results",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 12,
      name: "file_search_results",
      kind: "message",
      T: FullFileSearchResult,
      oneof: "context_results"
    }, {
      no: 13,
      name: "code_search_results",
      kind: "message",
      T: CodeSearchResult,
      oneof: "context_results"
    }, {
      no: 14,
      name: "linter_errors",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.LinterErrors
    }, {
      no: 15,
      name: "is_bash",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 16,
      name: "rerank_results_v2",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 17,
      name: "conversation_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 18,
      name: "can_handle_filenames_after_language_ids",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 19,
      name: "long_context_mode",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 20,
      name: "is_eval",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 21,
      name: "request_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 22,
      name: "desired_max_tokens",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 23,
      name: "runnable_code_blocks",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.StreamChatContextRequest.CodeContext
     */
    const StreamChatContextRequest_CodeContext = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamChatContextRequest.CodeContext", () => [{
      no: 1,
      name: "chunks",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.CodeBlock,
      repeated: true
    }, {
      no: 2,
      name: "scored_chunks",
      kind: "message",
      T: _repository_pb_js__WEBPACK_IMPORTED_MODULE_11__.CodeResult,
      repeated: true
    }], {
      localName: "StreamChatContextRequest_CodeContext"
    });

    /**
     * DEPRECATED
     *
     * @generated from message aiserver.v1.StreamChatContextResponse
     */
    const StreamChatContextResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamChatContextResponse", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "debugging_only_chat_prompt",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "debugging_only_token_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 4,
      name: "document_citation",
      kind: "message",
      T: _chat_pb_js__WEBPACK_IMPORTED_MODULE_1__.DocumentationCitation
    }, {
      no: 5,
      name: "filled_prompt",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "used_code",
      kind: "message",
      T: StreamChatContextResponse_UsedCode
    }, {
      no: 7,
      name: "code_link",
      kind: "message",
      T: StreamChatContextResponse_CodeLink
    }, {
      no: 8,
      name: "chunk_identity",
      kind: "message",
      T: StreamChatContextResponse_ChunkIdentity,
      opt: true
    }, {
      no: 9,
      name: "docs_reference",
      kind: "message",
      T: _chat_pb_js__WEBPACK_IMPORTED_MODULE_1__.DocsReference,
      opt: true
    }, {
      no: 10,
      name: "symbol_link",
      kind: "message",
      T: _chat_pb_js__WEBPACK_IMPORTED_MODULE_1__.SymbolLink,
      opt: true
    }, {
      no: 11,
      name: "file_link",
      kind: "message",
      T: _chat_pb_js__WEBPACK_IMPORTED_MODULE_1__.FileLink,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.StreamChatContextResponse.UsedCode
     */
    const StreamChatContextResponse_UsedCode = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamChatContextResponse.UsedCode", () => [{
      no: 1,
      name: "code_results",
      kind: "message",
      T: _repository_pb_js__WEBPACK_IMPORTED_MODULE_11__.CodeResult,
      repeated: true
    }], {
      localName: "StreamChatContextResponse_UsedCode"
    });

    /**
     * @generated from message aiserver.v1.StreamChatContextResponse.CodeLink
     */
    const StreamChatContextResponse_CodeLink = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamChatContextResponse.CodeLink", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "start_line_number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "end_line_number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }], {
      localName: "StreamChatContextResponse_CodeLink"
    });

    /**
     * @generated from message aiserver.v1.StreamChatContextResponse.ChunkIdentity
     */
    const StreamChatContextResponse_ChunkIdentity = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamChatContextResponse.ChunkIdentity", () => [{
      no: 1,
      name: "file_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "start_line",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "end_line",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "chunk_type",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(_chat_pb_js__WEBPACK_IMPORTED_MODULE_1__.ChunkType)
    }], {
      localName: "StreamChatContextResponse_ChunkIdentity"
    });

    /**
     * @generated from message aiserver.v1.StreamChatDeepContextRequest
     */
    const StreamChatDeepContextRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamChatDeepContextRequest", () => [{
      no: 1,
      name: "conversation",
      kind: "message",
      T: _chat_pb_js__WEBPACK_IMPORTED_MODULE_1__.ConversationMessage,
      repeated: true
    }, {
      no: 2,
      name: "explicit_context",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.ExplicitContext
    }, {
      no: 3,
      name: "model_details",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.ModelDetails
    }, {
      no: 4,
      name: "context_results",
      kind: "message",
      T: _repository_pb_js__WEBPACK_IMPORTED_MODULE_11__.SearchRepositoryDeepContextResponse
    }, {
      no: 5,
      name: "rerank_results",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.StreamChatDeepContextResponse
     */
    const StreamChatDeepContextResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamChatDeepContextResponse", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.DocumentationInfo
     */
    const DocumentationInfo = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DocumentationInfo", () => [{
      no: 1,
      name: "doc_identifier",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "metadata",
      kind: "message",
      T: _docs_pb_js__WEBPACK_IMPORTED_MODULE_12__.DocumentationMetadata
    }]);

    /**
     * @generated from message aiserver.v1.AvailableDocsRequest
     */
    const AvailableDocsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AvailableDocsRequest", () => [{
      no: 1,
      name: "partial_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      oneof: "partial_doc"
    }, {
      no: 2,
      name: "partial_doc_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      oneof: "partial_doc"
    }, {
      no: 3,
      name: "get_all",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      oneof: "partial_doc"
    }, {
      no: 4,
      name: "additional_doc_identifiers",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.AvailableDocsResponse
     */
    const AvailableDocsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AvailableDocsResponse", () => [{
      no: 1,
      name: "docs",
      kind: "message",
      T: DocumentationInfo,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.RunWebSearchRequest
     */
    const RunWebSearchRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RunWebSearchRequest", () => [{
      no: 1,
      name: "search_term",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "explanation",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "model_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "snapshot_as_of",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "call_signature",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.WebSearchDocument
     */
    const WebSearchDocument = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.WebSearchDocument", () => [{
      no: 1,
      name: "url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.RunWebSearchResponse
     */
    const RunWebSearchResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RunWebSearchResponse", () => [{
      no: 1,
      name: "answer",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 2,
      name: "documents",
      kind: "message",
      T: WebSearchDocument,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.RunWebFetchRequest
     */
    const RunWebFetchRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RunWebFetchRequest", () => [{
      no: 1,
      name: "url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "snapshot_as_of",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "call_signature",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.RunWebFetchSuccess
     */
    const RunWebFetchSuccess = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RunWebFetchSuccess", () => [{
      no: 1,
      name: "content",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.RunWebFetchError
     */
    const RunWebFetchError = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RunWebFetchError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "is_timeout",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.RunWebFetchResponse
     */
    const RunWebFetchResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RunWebFetchResponse", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: RunWebFetchSuccess,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: RunWebFetchError,
      oneof: "result"
    }]);

    /**
     * @generated from message aiserver.v1.GenerateImageReferenceImage
     */
    const GenerateImageReferenceImage = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GenerateImageReferenceImage", () => [{
      no: 1,
      name: "data",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "mime_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.RunGenerateImageRequest
     */
    const RunGenerateImageRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RunGenerateImageRequest", () => [{
      no: 1,
      name: "description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "reference_images",
      kind: "message",
      T: GenerateImageReferenceImage,
      repeated: true
    }, {
      no: 3,
      name: "model_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "max_mode",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "aspect_ratio",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.RunGenerateImageSuccess
     */
    const RunGenerateImageSuccess = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RunGenerateImageSuccess", () => [{
      no: 1,
      name: "image_data",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "mime_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.RunGenerateImageError
     */
    const RunGenerateImageError = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RunGenerateImageError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "model_restricted",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "provider_status_code",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 4,
      name: "content_safety_blocked",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.RunGenerateImageResponse
     */
    const RunGenerateImageResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RunGenerateImageResponse", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: RunGenerateImageSuccess,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: RunGenerateImageError,
      oneof: "result"
    }]);

    /**
     * One-shot Grok Imagine video generation for clients that run the agent loop
     * themselves (Agent Host's GenerateVideo tool). Mirrors RunGenerateImage: the
     * backend owns access, usage admission, request validation and defaults, and
     * the inference-proxy call; the caller only gets bytes back.
     *
     * @generated from message aiserver.v1.RunGenerateVideoRequest
     */
    const RunGenerateVideoRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RunGenerateVideoRequest", () => [{
      no: 1,
      name: "prompt",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "image",
      kind: "message",
      T: GenerateImageReferenceImage
    }, {
      no: 3,
      name: "reference_images",
      kind: "message",
      T: GenerateImageReferenceImage,
      repeated: true
    }, {
      no: 4,
      name: "model_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "max_mode",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 6,
      name: "duration_seconds",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */,
      opt: true
    }, {
      no: 7,
      name: "aspect_ratio",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 8,
      name: "resolution",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 9,
      name: "last_frame",
      kind: "message",
      T: GenerateImageReferenceImage
    }]);

    /**
     * @generated from message aiserver.v1.RunGenerateVideoSuccess
     */
    const RunGenerateVideoSuccess = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RunGenerateVideoSuccess", () => [{
      no: 1,
      name: "video_data",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "mime_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "duration_seconds",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }]);

    /**
     * @generated from message aiserver.v1.RunGenerateVideoError
     */
    const RunGenerateVideoError = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RunGenerateVideoError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "model_restricted",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "provider_status_code",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 4,
      name: "content_safety_blocked",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.RunGenerateVideoResponse
     */
    const RunGenerateVideoResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RunGenerateVideoResponse", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: RunGenerateVideoSuccess,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: RunGenerateVideoError,
      oneof: "result"
    }]);

    /**
     * One-shot X search for clients that run the agent loop themselves (Agent
     * Host's XSearch tool). The backend owns access, usage admission, request
     * validation, and one Responses call with xAI's hosted x_search tool through
     * the inference proxy; the caller gets the answer and citations back.
     *
     * @generated from message aiserver.v1.RunXSearchRequest
     */
    const RunXSearchRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RunXSearchRequest", () => [{
      no: 1,
      name: "query",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "from_date",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "to_date",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "allowed_x_handles",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 5,
      name: "excluded_x_handles",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 6,
      name: "model_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 7,
      name: "max_mode",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.RunXSearchCitation
     */
    const RunXSearchCitation = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RunXSearchCitation", () => [{
      no: 1,
      name: "url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.RunXSearchSuccess
     */
    const RunXSearchSuccess = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RunXSearchSuccess", () => [{
      no: 1,
      name: "answer",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "citations",
      kind: "message",
      T: RunXSearchCitation,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.RunXSearchError
     */
    const RunXSearchError = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RunXSearchError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "provider_status_code",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.RunXSearchResponse
     */
    const RunXSearchResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RunXSearchResponse", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: RunXSearchSuccess,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: RunXSearchError,
      oneof: "result"
    }]);

    /**
     * @generated from message aiserver.v1.ClassifyAgentAutoReviewRequest
     */
    const ClassifyAgentAutoReviewRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ClassifyAgentAutoReviewRequest", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: _agent_v1_smart_mode_classifier_exec_pb_js__WEBPACK_IMPORTED_MODULE_13__.SmartModeClassifierArgs
    }, {
      no: 2,
      name: "attempt_index",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */,
      opt: true
    }, {
      no: 3,
      name: "mode",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "workspace_paths",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 5,
      name: "caller_records_classifier_call",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ClassifyAgentAutoReviewResponse
     */
    const ClassifyAgentAutoReviewResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ClassifyAgentAutoReviewResponse", () => [{
      no: 1,
      name: "result",
      kind: "message",
      T: _agent_v1_smart_mode_classifier_exec_pb_js__WEBPACK_IMPORTED_MODULE_13__.SmartModeClassifierResult
    }]);

    /**
     * Describes one tool-result image for a session model that consumes such
     * images as text (the in-pod cursor-tools-server's toolConfig.enableImageDescription).
     *
     * @generated from message aiserver.v1.RunDescribeImageRequest
     */
    const RunDescribeImageRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RunDescribeImageRequest", () => [{
      no: 1,
      name: "image_data",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "mime_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "context_text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "model_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "max_mode",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.RunDescribeImageResponse
     */
    const RunDescribeImageResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RunDescribeImageResponse", () => [{
      no: 1,
      name: "applicable",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * The training Shell hang detector's model check, for the in-pod
     * cursor-tools-server (toolConfig.detectTerminalCommandTimeout).
     *
     * @generated from message aiserver.v1.DetectShellHangRequest
     */
    const DetectShellHangRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DetectShellHangRequest", () => [{
      no: 1,
      name: "command",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "output",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.DetectShellHangResponse
     */
    const DetectShellHangResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DetectShellHangResponse", () => [{
      no: 1,
      name: "hanging",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.ThrowErrorCheckRequest
     */
    const ThrowErrorCheckRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ThrowErrorCheckRequest", () => [{
      no: 1,
      name: "error",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(_utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.ErrorDetails_Error)
    }]);

    /**
     * @generated from message aiserver.v1.ThrowErrorCheckResponse
     */
    const ThrowErrorCheckResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ThrowErrorCheckResponse", []);

    /**
     * @generated from message aiserver.v1.AvailableModelsRequest
     */
    const AvailableModelsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AvailableModelsRequest", () => [{
      no: 1,
      name: "is_nightly",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "include_long_context_models",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "exclude_max_named_models",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "additional_model_names",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 5,
      name: "use_model_parameters",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 6,
      name: "include_hidden_models",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 7,
      name: "do_not_use_markdown",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 8,
      name: "variants_will_be_shown_in_exploded_list",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 9,
      name: "for_automations",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 10,
      name: "scope",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(AvailableModelsScope),
      opt: true
    }, {
      no: 14,
      name: "byok_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 11,
      name: "use_react_model_picker",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 12,
      name: "use_cloud_agent_effort_modes",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 15,
      name: "use_parameterized_automations_models",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 13,
      name: "admin_settings_group_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 16,
      name: "expected_scope",
      kind: "message",
      T: _cloud_agent_scope_pb_js__WEBPACK_IMPORTED_MODULE_14__.CloudAgentRequestScope
    }, {
      no: 17,
      name: "client_llm_gateway_credential",
      kind: "message",
      T: _agent_v1_agent_pb_js__WEBPACK_IMPORTED_MODULE_15__.ClientLlmGatewayCredential,
      opt: true
    }, {
      no: 18,
      name: "refresh_llm_gateway_models",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.AvailableModelsResponse
     */
    const AvailableModelsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AvailableModelsResponse", () => [{
      no: 2,
      name: "models",
      kind: "message",
      T: AvailableModelsResponse_AvailableModel,
      repeated: true
    }, {
      no: 1,
      name: "model_names",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 4,
      name: "composer_model_config",
      kind: "message",
      T: AvailableModelsResponse_FeatureModelConfig,
      opt: true
    }, {
      no: 5,
      name: "cmd_k_model_config",
      kind: "message",
      T: AvailableModelsResponse_FeatureModelConfig,
      opt: true
    }, {
      no: 6,
      name: "background_composer_model_config",
      kind: "message",
      T: AvailableModelsResponse_FeatureModelConfig,
      opt: true
    }, {
      no: 7,
      name: "plan_execution_model_config",
      kind: "message",
      T: AvailableModelsResponse_FeatureModelConfig,
      opt: true
    }, {
      no: 8,
      name: "spec_model_config",
      kind: "message",
      T: AvailableModelsResponse_FeatureModelConfig,
      opt: true
    }, {
      no: 9,
      name: "deep_search_model_config",
      kind: "message",
      T: AvailableModelsResponse_FeatureModelConfig,
      opt: true
    }, {
      no: 10,
      name: "quick_agent_model_config",
      kind: "message",
      T: AvailableModelsResponse_FeatureModelConfig,
      opt: true
    }, {
      no: 16,
      name: "subagent_model_configs",
      kind: "map",
      K: 9 /* ScalarType.STRING */,
      V: {
        kind: "message",
        T: AvailableModelsResponse_FeatureModelConfig
      }
    }, {
      no: 11,
      name: "use_model_parameters",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 12,
      name: "disable_unused_models_after_n_hours",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 13,
      name: "upgrade_unchanged_models_after_n_hours",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 15,
      name: "display_configuration",
      kind: "message",
      T: AvailableModelsResponse_ModelPickerDisplayConfiguration
    }, {
      no: 19,
      name: "experimental_model_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 20,
      name: "experimental_model_display_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 21,
      name: "nudge_new_chats_to_auto_optimize_for",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from enum aiserver.v1.AvailableModelsResponse.DegradationStatus
     */
    const AvailableModelsResponse_DegradationStatus = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.AvailableModelsResponse.DegradationStatus", [{
      no: 0,
      name: "DEGRADATION_STATUS_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "DEGRADATION_STATUS_DEGRADED",
      localName: "DEGRADED"
    }, {
      no: 2,
      name: "DEGRADATION_STATUS_DISABLED",
      localName: "DISABLED"
    }]);

    /**
     * @generated from enum aiserver.v1.AvailableModelsResponse.ModelVendorId
     */
    const AvailableModelsResponse_ModelVendorId = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.AvailableModelsResponse.ModelVendorId", [{
      no: 0,
      name: "MODEL_VENDOR_ID_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "MODEL_VENDOR_ID_ANTHROPIC",
      localName: "ANTHROPIC"
    }, {
      no: 2,
      name: "MODEL_VENDOR_ID_OPENAI",
      localName: "OPENAI"
    }, {
      no: 3,
      name: "MODEL_VENDOR_ID_GOOGLE",
      localName: "GOOGLE"
    }, {
      no: 4,
      name: "MODEL_VENDOR_ID_XAI",
      localName: "XAI"
    }, {
      no: 5,
      name: "MODEL_VENDOR_ID_MOONSHOT",
      localName: "MOONSHOT"
    }, {
      no: 6,
      name: "MODEL_VENDOR_ID_CURSOR",
      localName: "CURSOR"
    }, {
      no: 7,
      name: "MODEL_VENDOR_ID_NVIDIA",
      localName: "NVIDIA"
    }, {
      no: 8,
      name: "MODEL_VENDOR_ID_ZAI",
      localName: "ZAI"
    }, {
      no: 9,
      name: "MODEL_VENDOR_ID_META",
      localName: "META"
    }, {
      no: 10,
      name: "MODEL_VENDOR_ID_DEEPSEEK",
      localName: "DEEPSEEK"
    }, {
      no: 11,
      name: "MODEL_VENDOR_ID_ALIBABA",
      localName: "ALIBABA"
    }, {
      no: 12,
      name: "MODEL_VENDOR_ID_MISTRAL",
      localName: "MISTRAL"
    }]);