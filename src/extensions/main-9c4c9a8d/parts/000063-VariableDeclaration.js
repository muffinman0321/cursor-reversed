const UpgradeAction = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpgradeAction", () => [{
      no: 1,
      name: "membership_to_upgrade_to",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "try_immediate_upgrade",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 3,
      name: "allow_trial",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 4,
      name: "dashboard_action",
      kind: "message",
      T: DashboardAction,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.SwitchModelAction
     */
    const SwitchModelAction = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SwitchModelAction", () => [{
      no: 1,
      name: "suggested_model",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 2,
      name: "parameters",
      kind: "message",
      T: SwitchModelAction_ModelParameterValue,
      repeated: true
    }, {
      no: 3,
      name: "max_mode",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * Optional catalog parameters for the suggested model (e.g. fast=false,
     * optimize_for=cost). Clients that understand this field apply it when
     * switching; older clients ignore it and use suggested_model alone.
     *
     * @generated from message aiserver.v1.SwitchModelAction.ModelParameterValue
     */
    const SwitchModelAction_ModelParameterValue = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SwitchModelAction.ModelParameterValue", () => [{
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
      localName: "SwitchModelAction_ModelParameterValue"
    });

    /**
     * @generated from message aiserver.v1.ConfigureSpendLimitAction
     */
    const ConfigureSpendLimitAction = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ConfigureSpendLimitAction", () => [{
      no: 1,
      name: "confirm_label",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.UrlAction
     */
    const UrlAction = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UrlAction", () => [{
      no: 1,
      name: "url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ImageProto
     */
    const ImageProto = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ImageProto", () => [{
      no: 1,
      name: "data",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */
    }, {
      no: 2,
      name: "dimension",
      kind: "message",
      T: ImageProto_Dimension
    }, {
      no: 3,
      name: "uuid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "task_specific_description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ImageProto.Dimension
     */
    const ImageProto_Dimension = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ImageProto.Dimension", () => [{
      no: 1,
      name: "width",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "height",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }], {
      localName: "ImageProto_Dimension"
    });

    /**
     * @generated from message aiserver.v1.ChatQuote
     */
    const ChatQuote = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ChatQuote", () => [{
      no: 1,
      name: "markdown",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "bubble_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "section_index",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.ChatExternalLink
     */
    const ChatExternalLink = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ChatExternalLink", () => [{
      no: 1,
      name: "url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "uuid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "pdf_content",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "is_pdf",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 5,
      name: "filename",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ComposerExternalLink
     */
    const ComposerExternalLink = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ComposerExternalLink", () => [{
      no: 1,
      name: "url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "uuid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "pdf_content",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "is_pdf",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 5,
      name: "filename",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.CmdKExternalLink
     */
    const CmdKExternalLink = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CmdKExternalLink", () => [{
      no: 1,
      name: "url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "uuid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.CommitNote
     */
    const CommitNote = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CommitNote", () => [{
      no: 1,
      name: "note",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "commit_hash",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.CommitNoteWithEmbeddings
     */
    const CommitNoteWithEmbeddings = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CommitNoteWithEmbeddings", () => [{
      no: 1,
      name: "note",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "commit_hash",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "embeddings",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.CommitDiffString
     */
    const CommitDiffString = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CommitDiffString", () => [{
      no: 1,
      name: "diff",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.FullCommitNotes
     */
    const FullCommitNotes = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.FullCommitNotes", () => [{
      no: 1,
      name: "notes",
      kind: "message",
      T: CommitNote,
      repeated: true
    }, {
      no: 2,
      name: "commit_hash",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "repo_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "files_changed_relative_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.CrossExtHostHeader
     */
    const CrossExtHostHeader = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CrossExtHostHeader", () => [{
      no: 1,
      name: "key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "value",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.CrossExtHostHeaders
     */
    const CrossExtHostHeaders = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CrossExtHostHeaders", () => [{
      no: 1,
      name: "headers",
      kind: "message",
      T: CrossExtHostHeader,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.SimpleUnaryCrossExtensionHostMessage
     */
    const SimpleUnaryCrossExtensionHostMessage = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SimpleUnaryCrossExtensionHostMessage", () => [{
      no: 1,
      name: "message",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */
    }, {
      no: 2,
      name: "header",
      kind: "message",
      T: CrossExtHostHeaders
    }, {
      no: 3,
      name: "trailer",
      kind: "message",
      T: CrossExtHostHeaders
    }, {
      no: 4,
      name: "is_error",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "connect_error",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.CodeChunk
     */
    const CodeChunk = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CodeChunk", () => [{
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
      name: "lines",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 4,
      name: "summarization_strategy",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(CodeChunk_SummarizationStrategy),
      opt: true
    }, {
      no: 5,
      name: "language_identifier",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "intent",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(CodeChunk_Intent),
      opt: true
    }, {
      no: 7,
      name: "is_final_version",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 8,
      name: "is_first_version",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from enum aiserver.v1.CodeChunk.Intent
     */
    const CodeChunk_Intent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.CodeChunk.Intent", [{
      no: 0,
      name: "INTENT_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "INTENT_COMPOSER_FILE",
      localName: "COMPOSER_FILE"
    }, {
      no: 2,
      name: "INTENT_COMPRESSED_COMPOSER_FILE",
      localName: "COMPRESSED_COMPOSER_FILE"
    }]);

    /**
     * @generated from enum aiserver.v1.CodeChunk.SummarizationStrategy
     */
    const CodeChunk_SummarizationStrategy = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.CodeChunk.SummarizationStrategy", [{
      no: 0,
      name: "SUMMARIZATION_STRATEGY_NONE_UNSPECIFIED",
      localName: "NONE_UNSPECIFIED"
    }, {
      no: 1,
      name: "SUMMARIZATION_STRATEGY_SUMMARIZED",
      localName: "SUMMARIZED"
    }, {
      no: 2,
      name: "SUMMARIZATION_STRATEGY_EMBEDDED",
      localName: "EMBEDDED"
    }]);

    /**
     * @generated from message aiserver.v1.RCPCallFrame
     */
    const RCPCallFrame = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RCPCallFrame", () => [{
      no: 1,
      name: "function_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 2,
      name: "url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "line_number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 4,
      name: "column_number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.RCPStackTrace
     */
    const RCPStackTrace = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RCPStackTrace", () => [{
      no: 1,
      name: "call_frames",
      kind: "message",
      T: RCPCallFrame,
      repeated: true
    }, {
      no: 2,
      name: "raw_stack_trace",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.RCPLogEntry
     */
    const RCPLogEntry = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RCPLogEntry", () => [{
      no: 1,
      name: "message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "timestamp",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */
    }, {
      no: 3,
      name: "level",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "client_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "session_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "stack_trace",
      kind: "message",
      T: RCPStackTrace,
      opt: true
    }, {
      no: 7,
      name: "object_data_json",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.RCPUIElementPicked
     */
    const RCPUIElementPicked = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RCPUIElementPicked", () => [{
      no: 1,
      name: "element",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "xpath",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "text_content",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "extra",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "component",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "component_props_json",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.RCPChatMessage
     */
    const RCPChatMessage = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RCPChatMessage", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.RCPMessage
     */
    const RCPMessage = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RCPMessage", () => [{
      no: 1,
      name: "console",
      kind: "message",
      T: RCPLogEntry,
      oneof: "message"
    }, {
      no: 2,
      name: "ui_element_picked",
      kind: "message",
      T: RCPUIElementPicked,
      oneof: "message"
    }, {
      no: 3,
      name: "chat_message",
      kind: "message",
      T: RCPChatMessage,
      oneof: "message"
    }]);