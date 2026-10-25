const SandProcessMetricsRowRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SandProcessMetricsRowRequest", () => [{
      no: 1,
      name: "pid",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "ppid",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "process_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "process_name_hash",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "sample_cpu_time_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 6,
      name: "sample_avg_mem_mb",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */
    }, {
      no: 7,
      name: "sample_peak_mem_mb",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */
    }, {
      no: 8,
      name: "session_peak_mem_mb",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */
    }, {
      no: 9,
      name: "memory_during_sample_peak_mb",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */
    }, {
      no: 10,
      name: "cpu_during_sample_peak_pct",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */
    }]);

    /**
     * @generated from message aiserver.v1.ReportSandProcessMetricsResponse
     */
    const ReportSandProcessMetricsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReportSandProcessMetricsResponse", []);

    /**
     * @generated from message aiserver.v1.ReportClientNumericMetricsRequest
     */
    const ReportClientNumericMetricsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReportClientNumericMetricsRequest", () => [{
      no: 1,
      name: "metrics",
      kind: "message",
      T: ClientNumericMetric,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.ClientNumericMetric
     */
    const ClientNumericMetric = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ClientNumericMetric", () => [{
      no: 1,
      name: "metric",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "value",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */
    }, {
      no: 3,
      name: "session_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "ff_hash",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "timestamp_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 6,
      name: "client_version",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 7,
      name: "os",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 8,
      name: "enabled_extensions_hash",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 9,
      name: "ff_resolved",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 10,
      name: "extensions_resolved",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 11,
      name: "window_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 12,
      name: "module_version",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 13,
      name: "module_channel",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 14,
      name: "serving",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ReportClientNumericMetricsResponse
     */
    const ReportClientNumericMetricsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReportClientNumericMetricsResponse", []);

    /**
     * Request message for checking if a memory is needed for a given conversation.
     *
     * @generated from message aiserver.v1.PotentiallyGenerateMemoryRequest
     */
    const PotentiallyGenerateMemoryRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PotentiallyGenerateMemoryRequest", () => [{
      no: 1,
      name: "request_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "conversation",
      kind: "message",
      T: _chat_pb_js__WEBPACK_IMPORTED_MODULE_1__.ConversationMessage,
      repeated: true
    }, {
      no: 3,
      name: "git_upstream_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "composer_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * Response message for the CheckIfMemoryNeeded RPC.
     *
     * @generated from message aiserver.v1.PotentiallyGenerateMemoryResponse
     */
    const PotentiallyGenerateMemoryResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PotentiallyGenerateMemoryResponse", () => [{
      no: 1,
      name: "saved_memory",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 2,
      name: "knowledge_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.KnowledgeBaseAddRequest
     */
    const KnowledgeBaseAddRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.KnowledgeBaseAddRequest", () => [{
      no: 1,
      name: "knowledge",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "git_origin",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "composer_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.KnowledgeBaseAddResponse
     */
    const KnowledgeBaseAddResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.KnowledgeBaseAddResponse", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.KnowledgeBaseRemoveRequest
     */
    const KnowledgeBaseRemoveRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.KnowledgeBaseRemoveRequest", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.KnowledgeBaseRemoveResponse
     */
    const KnowledgeBaseRemoveResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.KnowledgeBaseRemoveResponse", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.KnowledgeBaseUpdateRequest
     */
    const KnowledgeBaseUpdateRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.KnowledgeBaseUpdateRequest", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "knowledge",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.KnowledgeBaseUpdateResponse
     */
    const KnowledgeBaseUpdateResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.KnowledgeBaseUpdateResponse", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.KnowledgeBaseListRequest
     */
    const KnowledgeBaseListRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.KnowledgeBaseListRequest", () => [{
      no: 1,
      name: "limit",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 2,
      name: "git_origin",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.KnowledgeBaseListResponse
     */
    const KnowledgeBaseListResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.KnowledgeBaseListResponse", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "all_results",
      kind: "message",
      T: KnowledgeBaseListResponse_Item,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.KnowledgeBaseListResponse.Item
     */
    const KnowledgeBaseListResponse_Item = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.KnowledgeBaseListResponse.Item", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "knowledge",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "created_at",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "is_generated",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }], {
      localName: "KnowledgeBaseListResponse_Item"
    });

    /**
     * @generated from message aiserver.v1.KnowledgeBaseGetRequest
     */
    const KnowledgeBaseGetRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.KnowledgeBaseGetRequest", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.KnowledgeBaseGetResponse
     */
    const KnowledgeBaseGetResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.KnowledgeBaseGetResponse", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: KnowledgeBaseGetResponse_Item
    }]);

    /**
     * @generated from message aiserver.v1.KnowledgeBaseGetResponse.Item
     */
    const KnowledgeBaseGetResponse_Item = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.KnowledgeBaseGetResponse.Item", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "knowledge",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "created_at",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "KnowledgeBaseGetResponse_Item"
    });

    /**
     * Request message for fetching relevant knowledge items for the current conversation.
     *
     * @generated from message aiserver.v1.FetchRelevantKnowledgeForConversationRequest
     */
    const FetchRelevantKnowledgeForConversationRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.FetchRelevantKnowledgeForConversationRequest", () => [{
      no: 1,
      name: "request_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "conversation",
      kind: "message",
      T: _chat_pb_js__WEBPACK_IMPORTED_MODULE_1__.ConversationMessage,
      repeated: true
    }, {
      no: 3,
      name: "git_origin",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "limit",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 5,
      name: "tagged_filenames",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.FetchRelevantKnowledgeForConversationResponse
     */
    const FetchRelevantKnowledgeForConversationResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.FetchRelevantKnowledgeForConversationResponse", () => [{
      no: 1,
      name: "knowledge_items",
      kind: "message",
      T: _chat_pb_js__WEBPACK_IMPORTED_MODULE_1__.ConversationMessage_KnowledgeItem,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.InferBackgroundComposerScriptsRequest
     */
    const InferBackgroundComposerScriptsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.InferBackgroundComposerScriptsRequest", () => [{
      no: 1,
      name: "commands",
      kind: "message",
      T: InferBackgroundComposerScriptsRequest_Command,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.InferBackgroundComposerScriptsRequest.Command
     */
    const InferBackgroundComposerScriptsRequest_Command = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.InferBackgroundComposerScriptsRequest.Command", () => [{
      no: 1,
      name: "command",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "timestamp",
      kind: "scalar",
      T: 2 /* ScalarType.FLOAT */
    }, {
      no: 3,
      name: "cwd",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }], {
      localName: "InferBackgroundComposerScriptsRequest_Command"
    });

    /**
     * @generated from message aiserver.v1.InferBackgroundComposerScriptsResponse
     */
    const InferBackgroundComposerScriptsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.InferBackgroundComposerScriptsResponse", () => [{
      no: 1,
      name: "install_script",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "start_script",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "terminals",
      kind: "message",
      T: InferBackgroundComposerScriptsResponse_Terminal,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.InferBackgroundComposerScriptsResponse.Terminal
     */
    const InferBackgroundComposerScriptsResponse_Terminal = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.InferBackgroundComposerScriptsResponse.Terminal", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "command",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "InferBackgroundComposerScriptsResponse_Terminal"
    });

    /**
     * Request for GetBackgroundComposerFeedbackLink. Empty for now.
     *
     * @generated from message aiserver.v1.GetBackgroundComposerFeedbackLinkRequest
     */
    const GetBackgroundComposerFeedbackLinkRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetBackgroundComposerFeedbackLinkRequest", []);

    /**
     * Response containing the feedback link URL.
     *
     * @generated from message aiserver.v1.GetBackgroundComposerFeedbackLinkResponse
     */
    const GetBackgroundComposerFeedbackLinkResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetBackgroundComposerFeedbackLinkResponse", () => [{
      no: 1,
      name: "url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.PullRequestResult
     */
    const PullRequestResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PullRequestResult", () => [{
      no: 1,
      name: "sha",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "full_pr_contents",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "score",
      kind: "scalar",
      T: 2 /* ScalarType.FLOAT */
    }]);

    /**
     * @generated from message aiserver.v1.ScoredAiCodeMetadata
     */
    const ScoredAiCodeMetadata = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ScoredAiCodeMetadata", () => [{
      no: 1,
      name: "file_extension",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "lines_added",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "lines_deleted",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 5,
      name: "change_hashes",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 4,
      name: "file_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * Configuration for iterative SFT model inference parameters
     *
     * @generated from message aiserver.v1.IterativeSftInferenceConfig
     */
    const IterativeSftInferenceConfig = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.IterativeSftInferenceConfig", () => [{
      no: 1,
      name: "temperature",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */,
      opt: true
    }, {
      no: 2,
      name: "top_p",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */,
      opt: true
    }]);

    /**
     * Speech-to-Text (STT) messages for voice dictation
     *
     * @generated from message aiserver.v1.SttConfig
     */
    const SttConfig = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SttConfig", () => [{
      no: 1,
      name: "language",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "keyterms",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.SttAudioChunk
     */
    const SttAudioChunk = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SttAudioChunk", () => [{
      no: 1,
      name: "pcm16",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */
    }]);

    /**
     * @generated from message aiserver.v1.SttControl
     */
    const SttControl = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SttControl", () => [{
      no: 1,
      name: "type",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(SttControl_Type)
    }]);

    /**
     * @generated from enum aiserver.v1.SttControl.Type
     */
    const SttControl_Type = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.SttControl.Type", [{
      no: 0,
      name: "TYPE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "TYPE_STOP",
      localName: "STOP"
    }, {
      no: 2,
      name: "TYPE_CANCEL",
      localName: "CANCEL"
    }]);

    /**
     * @generated from message aiserver.v1.SttClientMessage
     */
    const SttClientMessage = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SttClientMessage", () => [{
      no: 1,
      name: "config",
      kind: "message",
      T: SttConfig,
      oneof: "payload"
    }, {
      no: 2,
      name: "audio",
      kind: "message",
      T: SttAudioChunk,
      oneof: "payload"
    }, {
      no: 3,
      name: "control",
      kind: "message",
      T: SttControl,
      oneof: "payload"
    }]);

    /**
     * @generated from message aiserver.v1.SttServerMessage
     */
    const SttServerMessage = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SttServerMessage", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "is_final",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "kind",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(SttServerMessage_Kind)
    }]);

    /**
     * @generated from enum aiserver.v1.SttServerMessage.Kind
     */
    const SttServerMessage_Kind = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.SttServerMessage.Kind", [{
      no: 0,
      name: "KIND_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "KIND_PARTIAL",
      localName: "PARTIAL"
    }, {
      no: 2,
      name: "KIND_SEGMENT",
      localName: "SEGMENT"
    }, {
      no: 3,
      name: "KIND_FINAL",
      localName: "FINAL"
    }]);

    /**
     * Non-streaming (unary) audio transcription request
     *
     * @generated from message aiserver.v1.TranscribeAudioRequest
     */
    const TranscribeAudioRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TranscribeAudioRequest", () => [{
      no: 1,
      name: "audio",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */
    }, {
      no: 2,
      name: "mime_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "language",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * Non-streaming (unary) audio transcription response
     *
     * @generated from message aiserver.v1.TranscribeAudioResponse
     */
    const TranscribeAudioResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TranscribeAudioResponse", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "transcription_time_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }]);

    /**
     * Non-streaming (unary) text-to-speech request
     *
     * @generated from message aiserver.v1.TextToSpeechRequest
     */
    const TextToSpeechRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TextToSpeechRequest", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "voice_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "language",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "speed",
      kind: "scalar",
      T: 2 /* ScalarType.FLOAT */,
      opt: true
    }, {
      no: 5,
      name: "with_timestamps",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * Non-streaming (unary) text-to-speech response
     *
     * @generated from message aiserver.v1.TextToSpeechResponse
     */
    const TextToSpeechResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TextToSpeechResponse", () => [{
      no: 1,
      name: "audio",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */
    }, {
      no: 2,
      name: "mime_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "synthesis_time_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 4,
      name: "char_start_ms",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      repeated: true
    }, {
      no: 5,
      name: "char_end_ms",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.MintRealtimeVoiceSecretRequest
     */
    const MintRealtimeVoiceSecretRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.MintRealtimeVoiceSecretRequest", () => [{
      no: 1,
      name: "language",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 2,
      name: "agent_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.MintRealtimeVoiceSecretResponse
     */
    const MintRealtimeVoiceSecretResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.MintRealtimeVoiceSecretResponse", () => [{
      no: 1,
      name: "client_secret",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "model",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "websocket_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "session_plan",
      kind: "message",
      T: RealtimeVoiceSessionPlan
    }, {
      no: 5,
      name: "voice_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "idle_seconds",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.SetRealtimeVoiceRequest
     */
    const SetRealtimeVoiceRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetRealtimeVoiceRequest", () => [{
      no: 1,
      name: "agent_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 2,
      name: "voice_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.SetRealtimeVoiceResponse
     */
    const SetRealtimeVoiceResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetRealtimeVoiceResponse", []);

    /**
     * @generated from message aiserver.v1.GetRealtimeVoiceRequest
     */
    const GetRealtimeVoiceRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetRealtimeVoiceRequest", []);

    /**
     * @generated from message aiserver.v1.GetRealtimeVoiceResponse
     */
    const GetRealtimeVoiceResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetRealtimeVoiceResponse", () => [{
      no: 1,
      name: "voice_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * Cursor's voice call copy, rendered by the backend from the voice call harness
     * for the requested language. A client that changes language mid-call mints
     * again for the new plan; a mint is cheap and the rate limit allows it. The
     * menus and defaults ride on the call because the call panel shows them.
     *
     * @generated from message aiserver.v1.RealtimeVoiceSessionPlan
     */
    const RealtimeVoiceSessionPlan = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RealtimeVoiceSessionPlan", () => [{
      no: 1,
      name: "instructions",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "tools_json",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "greeting_instructions",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "under_way_receipt",
      kind: "message",
      T: RealtimeVoiceSessionPlan_Receipt
    }, {
      no: 5,
      name: "queued_receipt",
      kind: "message",
      T: RealtimeVoiceSessionPlan_Receipt
    }, {
      no: 6,
      name: "stay_silent_refusals",
      kind: "message",
      T: RealtimeVoiceSessionPlan_StaySilentRefusals
    }, {
      no: 7,
      name: "reply_lines",
      kind: "message",
      T: RealtimeVoiceSessionPlan_ReplyLines
    }, {
      no: 9,
      name: "speeds",
      kind: "message",
      T: RealtimeVoiceSessionPlan_SpeedOption,
      repeated: true
    }, {
      no: 10,
      name: "languages",
      kind: "message",
      T: RealtimeVoiceSessionPlan_Option,
      repeated: true
    }, {
      no: 12,
      name: "default_speed",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */
    }, {
      no: 13,
      name: "default_language",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 14,
      name: "voice_options",
      kind: "message",
      T: RealtimeVoiceSessionPlan_Option,
      repeated: true
    }]);

    /**
     * A send_task receipt: the tool output and the response.create that makes the model say it.
     *
     * @generated from message aiserver.v1.RealtimeVoiceSessionPlan.Receipt
     */
    const RealtimeVoiceSessionPlan_Receipt = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RealtimeVoiceSessionPlan.Receipt", () => [{
      no: 1,
      name: "output_json",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "instructions",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "RealtimeVoiceSessionPlan_Receipt"
    });

    /**
     * What stay_silent is refused with, sent as its `error` and as the response.create instructions.
     * The refusal while landed work is unsaid is ReplyLines.news_owed.
     * Pick in order: they just spoke; already spoke this turn (stay silent); news owed; receipt owed.
     *
     * @generated from message aiserver.v1.RealtimeVoiceSessionPlan.StaySilentRefusals
     */
    const RealtimeVoiceSessionPlan_StaySilentRefusals = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RealtimeVoiceSessionPlan.StaySilentRefusals", () => [{
      no: 1,
      name: "they_just_spoke",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "receipt_owed",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "RealtimeVoiceSessionPlan_StaySilentRefusals"
    });

    /**
     * @generated from message aiserver.v1.RealtimeVoiceSessionPlan.ReplyLines
     */
    const RealtimeVoiceSessionPlan_ReplyLines = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RealtimeVoiceSessionPlan.ReplyLines", () => [{
      no: 1,
      name: "unknown_tool_error_template",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "agent_unreachable_answer",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "pause_line",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "parked_refusal",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "stopped_line",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "error_line",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 7,
      name: "no_reply_line",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 8,
      name: "unreadable_line",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 9,
      name: "news_owed",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 10,
      name: "tool_failed_error",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 11,
      name: "send_task_missing_request_error",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 12,
      name: "send_task_request_too_long_error",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 13,
      name: "earlier_updates_are_in_the_chat",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 14,
      name: "typed_request_frame_template",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 15,
      name: "ran_after_an_earlier_job_frame_template",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 16,
      name: "answers_request_frame_template",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "RealtimeVoiceSessionPlan_ReplyLines"
    });

    /**
     * @generated from message aiserver.v1.RealtimeVoiceSessionPlan.Option
     */
    const RealtimeVoiceSessionPlan_Option = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RealtimeVoiceSessionPlan.Option", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "label",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "RealtimeVoiceSessionPlan_Option"
    });

    /**
     * @generated from message aiserver.v1.RealtimeVoiceSessionPlan.SpeedOption
     */
    const RealtimeVoiceSessionPlan_SpeedOption = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RealtimeVoiceSessionPlan.SpeedOption", () => [{
      no: 1,
      name: "value",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */
    }, {
      no: 2,
      name: "label",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "RealtimeVoiceSessionPlan_SpeedOption"
    });