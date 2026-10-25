const TaskProvideResultResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TaskProvideResultResponse", []);

    /**
     * @generated from message aiserver.v1.TaskSendMessageRequest
     */
    const TaskSendMessageRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TaskSendMessageRequest", () => [{
      no: 1,
      name: "task_uuid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "user_message",
      kind: "message",
      T: TaskUserMessage
    }, {
      no: 3,
      name: "wants_attention_right_now",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * nothing in particular needed here, I think
     *
     * @generated from message aiserver.v1.TaskSendMessageResponse
     */
    const TaskSendMessageResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TaskSendMessageResponse", []);

    /**
     * @generated from message aiserver.v1.ReportFeedbackRequest
     */
    const ReportFeedbackRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReportFeedbackRequest", () => [{
      no: 1,
      name: "feedback",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "feedback_type",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(ReportFeedbackRequest_FeedbackType)
    }]);

    /**
     * @generated from enum aiserver.v1.ReportFeedbackRequest.FeedbackType
     */
    const ReportFeedbackRequest_FeedbackType = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.ReportFeedbackRequest.FeedbackType", [{
      no: 0,
      name: "FEEDBACK_TYPE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "FEEDBACK_TYPE_LOW_PRIORITY",
      localName: "LOW_PRIORITY"
    }, {
      no: 2,
      name: "FEEDBACK_TYPE_HIGH_PRIORITY",
      localName: "HIGH_PRIORITY"
    }]);

    /**
     * @generated from message aiserver.v1.ReportFeedbackResponse
     */
    const ReportFeedbackResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReportFeedbackResponse", []);

    /**
     * @generated from message aiserver.v1.LogFile
     */
    const LogFile = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.LogFile", () => [{
      no: 1,
      name: "relative_path_to_cursor_folder",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "contents",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.BugReportScreenshot
     */
    const BugReportScreenshot = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BugReportScreenshot", () => [{
      no: 1,
      name: "data",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */
    }, {
      no: 2,
      name: "mime_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.BugContext
     */
    const BugContext = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BugContext", () => [{
      no: 1,
      name: "screenshots",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 2,
      name: "current_file",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.CurrentFileInfo
    }, {
      no: 3,
      name: "conversation",
      kind: "message",
      T: _chat_pb_js__WEBPACK_IMPORTED_MODULE_1__.ConversationMessage,
      repeated: true
    }, {
      no: 4,
      name: "logs",
      kind: "message",
      T: LogFile,
      repeated: true
    }, {
      no: 5,
      name: "console_logs",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "cursor_version",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 7,
      name: "os",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 8,
      name: "proto_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 9,
      name: "failing_requst_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 10,
      name: "connection_error_raw",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 12,
      name: "debug_info",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.CmdKDebugInfo
    }, {
      no: 13,
      name: "connect_error_code",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 14,
      name: "error_detail_code",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(_utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.ErrorDetails_Error),
      opt: true
    }, {
      no: 15,
      name: "error_detail_title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 16,
      name: "error_detail_detail",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 17,
      name: "binary_screenshots",
      kind: "message",
      T: BugReportScreenshot,
      repeated: true
    }, {
      no: 18,
      name: "agent_host_module",
      kind: "message",
      T: BugReportAgentHostModule
    }]);

    /**
     * The agent host modules a workspace's agent host has served, as the
     * workbench knew them when the user filed the report. Product metadata, not
     * code data: the client sends it under every privacy mode, and the server
     * checks every field against the closed patterns in @anysphere/constants
     * before it prints or logs one.
     *
     * @generated from message aiserver.v1.BugReportAgentHostModule
     */
    const BugReportAgentHostModule = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BugReportAgentHostModule", () => [{
      no: 1,
      name: "current",
      kind: "message",
      T: BugReportAgentHostModuleServe
    }, {
      no: 2,
      name: "host_lost",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "history",
      kind: "message",
      T: BugReportAgentHostModuleServe,
      repeated: true
    }]);

    /**
     * One agent host module and why it serves, as `AgentHostServingModule` in
     * @anysphere/constants names it. The identity fields mean what they mean on
     * RunInferenceAgentModule.
     *
     * @generated from message aiserver.v1.BugReportAgentHostModuleServe
     */
    const BugReportAgentHostModuleServe = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BugReportAgentHostModuleServe", () => [{
      no: 1,
      name: "generation",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "source",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "channel",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "commit",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "built",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "cause",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 7,
      name: "since_unix_ms",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */
    }]);

    /**
     * @generated from message aiserver.v1.ReportBugRequest
     */
    const ReportBugRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReportBugRequest", () => [{
      no: 1,
      name: "bug",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "bug_type",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(ReportBugRequest_BugType)
    }, {
      no: 3,
      name: "context",
      kind: "message",
      T: BugContext
    }, {
      no: 4,
      name: "contact_email",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from enum aiserver.v1.ReportBugRequest.BugType
     */
    const ReportBugRequest_BugType = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.ReportBugRequest.BugType", [{
      no: 0,
      name: "BUG_TYPE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "BUG_TYPE_LOW",
      localName: "LOW"
    }, {
      no: 2,
      name: "BUG_TYPE_MEDIUM",
      localName: "MEDIUM"
    }, {
      no: 3,
      name: "BUG_TYPE_URGENT",
      localName: "URGENT"
    }, {
      no: 4,
      name: "BUG_TYPE_CRASH",
      localName: "CRASH"
    }, {
      no: 5,
      name: "BUG_TYPE_CONNECTION_ERROR",
      localName: "CONNECTION_ERROR"
    }, {
      no: 6,
      name: "BUG_TYPE_IDEA",
      localName: "IDEA"
    }, {
      no: 7,
      name: "BUG_TYPE_MISC_AUTOMATIC_ERROR",
      localName: "MISC_AUTOMATIC_ERROR"
    }]);

    /**
     * @generated from message aiserver.v1.ReportBugResponse
     */
    const ReportBugResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReportBugResponse", []);

    /**
     * @generated from message aiserver.v1.FixMarkersRequest
     */
    const FixMarkersRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.FixMarkersRequest", () => [{
      no: 1,
      name: "markers",
      kind: "message",
      T: FixMarkersRequest_Marker,
      repeated: true
    }, {
      no: 2,
      name: "model_details",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.ModelDetails
    }, {
      no: 3,
      name: "iteration_number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "sequence_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "user_instruction",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.FixMarkersRequest.Marker
     */
    const FixMarkersRequest_Marker = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.FixMarkersRequest.Marker", () => [{
      no: 1,
      name: "lines",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 2,
      name: "start_line",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "end_line_inclusive",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "related_information",
      kind: "message",
      T: FixMarkersRequest_Marker_RelatedInformation,
      repeated: true
    }, {
      no: 7,
      name: "context_ranges",
      kind: "message",
      T: FixMarkersRequest_Marker_ContextRange,
      repeated: true
    }, {
      no: 8,
      name: "ancestor_type_definitions",
      kind: "message",
      T: FixMarkersRequest_Marker_AncestorTypeDefinition,
      repeated: true
    }, {
      no: 9,
      name: "inserted_symbol_types",
      kind: "message",
      T: FixMarkersRequest_Marker_InsertedSymbolType,
      repeated: true
    }, {
      no: 10,
      name: "quick_fixes",
      kind: "message",
      T: FixMarkersRequest_Marker_QuickFix,
      repeated: true
    }, {
      no: 11,
      name: "start_column",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 12,
      name: "end_column_inclusive",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 13,
      name: "class_information",
      kind: "message",
      T: FixMarkersRequest_Marker_ClassInformation,
      repeated: true
    }, {
      no: 14,
      name: "function_signatures",
      kind: "message",
      T: FixMarkersRequest_Marker_FunctionSignature,
      repeated: true
    }, {
      no: 15,
      name: "snapshot",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }], {
      localName: "FixMarkersRequest_Marker"
    });

    /**
     * @generated from message aiserver.v1.FixMarkersRequest.Marker.RelatedInformation
     */
    const FixMarkersRequest_Marker_RelatedInformation = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.FixMarkersRequest.Marker.RelatedInformation", () => [{
      no: 1,
      name: "message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "relevant_lines",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 4,
      name: "start_line",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }], {
      localName: "FixMarkersRequest_Marker_RelatedInformation"
    });

    /**
     * e.g. class, function headers; we might want to make changes to this
     *
     * @generated from message aiserver.v1.FixMarkersRequest.Marker.ContextRange
     */
    const FixMarkersRequest_Marker_ContextRange = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.FixMarkersRequest.Marker.ContextRange", () => [{
      no: 1,
      name: "start_line",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "end_line_inclusive",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }], {
      localName: "FixMarkersRequest_Marker_ContextRange"
    });

    /**
     * @generated from message aiserver.v1.FixMarkersRequest.Marker.AncestorTypeDefinition
     */
    const FixMarkersRequest_Marker_AncestorTypeDefinition = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.FixMarkersRequest.Marker.AncestorTypeDefinition", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "start_line",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "lines",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }], {
      localName: "FixMarkersRequest_Marker_AncestorTypeDefinition"
    });

    /**
     * this gives us types of symbols that the AI model
     *
     * @generated from message aiserver.v1.FixMarkersRequest.Marker.InsertedSymbolType
     */
    const FixMarkersRequest_Marker_InsertedSymbolType = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.FixMarkersRequest.Marker.InsertedSymbolType", () => [{
      no: 1,
      name: "symbol_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "symbol_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "symbol_line",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }], {
      localName: "FixMarkersRequest_Marker_InsertedSymbolType"
    });

    /**
     * @generated from message aiserver.v1.FixMarkersRequest.Marker.QuickFix
     */
    const FixMarkersRequest_Marker_QuickFix = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.FixMarkersRequest.Marker.QuickFix", () => [{
      no: 1,
      name: "message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "kind",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "is_preferred",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "edits",
      kind: "message",
      T: FixMarkersRequest_Marker_QuickFix_Edit,
      repeated: true
    }], {
      localName: "FixMarkersRequest_Marker_QuickFix"
    });

    /**
     * @generated from message aiserver.v1.FixMarkersRequest.Marker.QuickFix.Edit
     */
    const FixMarkersRequest_Marker_QuickFix_Edit = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.FixMarkersRequest.Marker.QuickFix.Edit", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "start_line",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "end_line_inclusive",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "deleted_lines",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 5,
      name: "add_lines",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 6,
      name: "snapshot",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }], {
      localName: "FixMarkersRequest_Marker_QuickFix_Edit"
    });

    /**
     * @generated from message aiserver.v1.FixMarkersRequest.Marker.ClassInformation
     */
    const FixMarkersRequest_Marker_ClassInformation = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.FixMarkersRequest.Marker.ClassInformation", () => [{
      no: 1,
      name: "class_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "start_line",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "top_level_lines",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      repeated: true
    }, {
      no: 4,
      name: "lines",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 5,
      name: "constructors",
      kind: "message",
      T: FixMarkersRequest_Marker_ClassInformation_Constructor,
      repeated: true
    }, {
      no: 6,
      name: "detail",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "FixMarkersRequest_Marker_ClassInformation"
    });

    /**
     * @generated from message aiserver.v1.FixMarkersRequest.Marker.ClassInformation.Constructor
     */
    const FixMarkersRequest_Marker_ClassInformation_Constructor = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.FixMarkersRequest.Marker.ClassInformation.Constructor", () => [{
      no: 1,
      name: "start_line",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "end_line_inclusive",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }], {
      localName: "FixMarkersRequest_Marker_ClassInformation_Constructor"
    });

    /**
     * @generated from message aiserver.v1.FixMarkersRequest.Marker.FunctionSignature
     */
    const FixMarkersRequest_Marker_FunctionSignature = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.FixMarkersRequest.Marker.FunctionSignature", () => [{
      no: 1,
      name: "label",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "documentation",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "parameters",
      kind: "message",
      T: FixMarkersRequest_Marker_FunctionSignature_FunctionParameter,
      repeated: true
    }], {
      localName: "FixMarkersRequest_Marker_FunctionSignature"
    });

    /**
     * @generated from message aiserver.v1.FixMarkersRequest.Marker.FunctionSignature.FunctionParameter
     */
    const FixMarkersRequest_Marker_FunctionSignature_FunctionParameter = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.FixMarkersRequest.Marker.FunctionSignature.FunctionParameter", () => [{
      no: 1,
      name: "label",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "documentation",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "FixMarkersRequest_Marker_FunctionSignature_FunctionParameter"
    });

    /**
     * @generated from message aiserver.v1.FixMarkersResponse
     */
    const FixMarkersResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.FixMarkersResponse", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "changes",
      kind: "message",
      T: FixMarkersResponse_Change,
      repeated: true
    }, {
      no: 3,
      name: "success",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "iteration_number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.FixMarkersResponse.Change
     */
    const FixMarkersResponse_Change = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.FixMarkersResponse.Change", () => [{
      no: 1,
      name: "start_line",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "end_line_exclusive",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "deleted_lines",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 4,
      name: "add_lines",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }], {
      localName: "FixMarkersResponse_Change"
    });

    /**
     * ---- start of deprecated ----
     *
     * @generated from message aiserver.v1.StreamLintRequest
     */
    const StreamLintRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamLintRequest", () => [{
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
      name: "query",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 7,
      name: "code_blocks",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.CodeBlock,
      repeated: true
    }, {
      no: 9,
      name: "model_details",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.ModelDetails
    }, {
      no: 10,
      name: "documentation_identifiers",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 11,
      name: "bad_notifications",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 12,
      name: "lint_rules",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ReportGroundTruthCandidateRequest
     */
    const ReportGroundTruthCandidateRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReportGroundTruthCandidateRequest", () => [{
      no: 1,
      name: "request_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "time_since_completed_action_ms",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "feature_type",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(_utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.FeatureType)
    }, {
      no: 4,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "contents",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "selection_in_question",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.LineRange
    }, {
      no: 7,
      name: "lines_above_and_below",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.ReportGroundTruthCandidateResponse
     */
    const ReportGroundTruthCandidateResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReportGroundTruthCandidateResponse", []);

    /**
     * @generated from message aiserver.v1.ReportCmdKFateRequest
     */
    const ReportCmdKFateRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReportCmdKFateRequest", () => [{
      no: 1,
      name: "request_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "fate",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(ReportCmdKFateRequest_Fate)
    }]);

    /**
     * the fate of the cmd-k request
     *
     * @generated from enum aiserver.v1.ReportCmdKFateRequest.Fate
     */
    const ReportCmdKFateRequest_Fate = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.ReportCmdKFateRequest.Fate", [{
      no: 0,
      name: "FATE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "FATE_CANCELLED",
      localName: "CANCELLED"
    }, {
      no: 2,
      name: "FATE_ACCEPTED",
      localName: "ACCEPTED"
    }, {
      no: 3,
      name: "FATE_REJECTED",
      localName: "REJECTED"
    }, {
      no: 4,
      name: "FATE_FOLLOWED_UP",
      localName: "FOLLOWED_UP"
    }, {
      no: 5,
      name: "FATE_REPROMPTED",
      localName: "REPROMPTED"
    }]);

    /**
     * @generated from message aiserver.v1.ReportCmdKFateResponse
     */
    const ReportCmdKFateResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReportCmdKFateResponse", []);

    /**
     * @generated from message aiserver.v1.SshConfigPromptProps
     */
    const SshConfigPromptProps = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SshConfigPromptProps", () => [{
      no: 1,
      name: "ssh_string",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetFilesForComposerRequest
     */
    const GetFilesForComposerRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetFilesForComposerRequest", () => [{
      no: 1,
      name: "conversation",
      kind: "message",
      T: _chat_pb_js__WEBPACK_IMPORTED_MODULE_1__.ConversationMessage,
      repeated: true
    }, {
      no: 2,
      name: "files",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.CurrentFileInfo,
      repeated: true
    }, {
      no: 3,
      name: "rerank_results",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 4,
      name: "file_search_results",
      kind: "message",
      T: FullFileSearchResult,
      oneof: "context_results"
    }, {
      no: 5,
      name: "code_search_results",
      kind: "message",
      T: CodeSearchResult,
      oneof: "context_results"
    }, {
      no: 6,
      name: "rerank_results_v2",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 7,
      name: "long_context_mode",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 8,
      name: "is_eval",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 9,
      name: "request_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 10,
      name: "model_details",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.ModelDetails
    }]);

    /**
     * @generated from message aiserver.v1.GetFilesForComposerResponse
     */
    const GetFilesForComposerResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetFilesForComposerResponse", () => [{
      no: 1,
      name: "relative_workspace_paths",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * DEPRECATED: Composer enhancer / "pimp my prompt" feature has been removed
     *
     * @generated from message aiserver.v1.ComposerEnhancerClientMessage
     * @deprecated
     */
    const ComposerEnhancerClientMessage = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ComposerEnhancerClientMessage", () => [{
      no: 1,
      name: "request",
      kind: "message",
      T: ComposerEnhancerRequest,
      oneof: "message"
    }, {
      no: 2,
      name: "tool_result",
      kind: "message",
      T: ComposerEnhancerToolResult,
      oneof: "message"
    }]);

    /**
     * @generated from message aiserver.v1.ComposerEnhancerServerMessage
     * @deprecated
     */
    const ComposerEnhancerServerMessage = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ComposerEnhancerServerMessage", () => [{
      no: 1,
      name: "response",
      kind: "message",
      T: ComposerEnhancerResponse,
      oneof: "message"
    }, {
      no: 2,
      name: "tool_call",
      kind: "message",
      T: ComposerEnhancerToolCall,
      oneof: "message"
    }]);

    /**
     * @generated from message aiserver.v1.ComposerEnhancerRequest
     * @deprecated
     */
    const ComposerEnhancerRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ComposerEnhancerRequest", () => [{
      no: 1,
      name: "input_text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "composer_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ComposerEnhancerResponse
     * @deprecated
     */
    const ComposerEnhancerResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ComposerEnhancerResponse", () => [{
      no: 1,
      name: "improved_text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "is_final",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.ComposerEnhancerToolCall
     * @deprecated
     */
    const ComposerEnhancerToolCall = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ComposerEnhancerToolCall", () => [{
      no: 1,
      name: "tool_call_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "tool_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "tool_args",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "tool_index",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.ComposerEnhancerToolResult
     * @deprecated
     */
    const ComposerEnhancerToolResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ComposerEnhancerToolResult", () => [{
      no: 1,
      name: "tool_call_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "result",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "is_error",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.FindBugsRequest
     */
    const FindBugsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.FindBugsRequest", () => [{
      no: 1,
      name: "current_file",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.CurrentFileInfo
    }, {
      no: 2,
      name: "model_details",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.ModelDetails
    }]);

    /**
     * @generated from message aiserver.v1.FindBugsResponse
     */
    const FindBugsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.FindBugsResponse", () => [{
      no: 1,
      name: "bug",
      kind: "message",
      T: FindBugsResponse_Bug,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.FindBugsResponse.Bug
     */
    const FindBugsResponse_Bug = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.FindBugsResponse.Bug", () => [{
      no: 1,
      name: "description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "line_number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "confidence",
      kind: "scalar",
      T: 2 /* ScalarType.FLOAT */
    }], {
      localName: "FindBugsResponse_Bug"
    });

    /**
     * @generated from message aiserver.v1.WriteGitCommitMessageRequest
     */
    const WriteGitCommitMessageRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.WriteGitCommitMessageRequest", () => [{
      no: 1,
      name: "diffs",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 2,
      name: "previous_commit_messages",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 3,
      name: "explicit_context",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.ExplicitContext
    }, {
      no: 4,
      name: "api_key_credentials",
      kind: "message",
      T: _agent_v1_requested_model_pb_js__WEBPACK_IMPORTED_MODULE_7__.ApiKeyCredentials,
      oneof: "credentials"
    }, {
      no: 5,
      name: "azure_credentials",
      kind: "message",
      T: _agent_v1_requested_model_pb_js__WEBPACK_IMPORTED_MODULE_7__.AzureCredentials,
      oneof: "credentials"
    }, {
      no: 6,
      name: "bedrock_credentials",
      kind: "message",
      T: _agent_v1_requested_model_pb_js__WEBPACK_IMPORTED_MODULE_7__.BedrockCredentials,
      oneof: "credentials"
    }]);

    /**
     * @generated from message aiserver.v1.WriteGitCommitMessageResponse
     */
    const WriteGitCommitMessageResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.WriteGitCommitMessageResponse", () => [{
      no: 1,
      name: "commit_message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);