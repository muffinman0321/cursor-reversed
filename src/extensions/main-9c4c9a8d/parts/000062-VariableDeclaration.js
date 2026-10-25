const Diagnostic_DiagnosticSeverity = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.Diagnostic.DiagnosticSeverity", [{
      no: 0,
      name: "DIAGNOSTIC_SEVERITY_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "DIAGNOSTIC_SEVERITY_ERROR",
      localName: "ERROR"
    }, {
      no: 2,
      name: "DIAGNOSTIC_SEVERITY_WARNING",
      localName: "WARNING"
    }, {
      no: 3,
      name: "DIAGNOSTIC_SEVERITY_INFORMATION",
      localName: "INFORMATION"
    }, {
      no: 4,
      name: "DIAGNOSTIC_SEVERITY_HINT",
      localName: "HINT"
    }]);

    /**
     * @generated from message aiserver.v1.Diagnostic.RelatedInformation
     */
    const Diagnostic_RelatedInformation = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.Diagnostic.RelatedInformation", () => [{
      no: 1,
      name: "message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "range",
      kind: "message",
      T: CursorRange
    }], {
      localName: "Diagnostic_RelatedInformation"
    });

    /**
     * we have a separate Lint message because the Diagnostic uses the deprecated CursorRange
     *
     * @generated from message aiserver.v1.Lint
     */
    const Lint = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.Lint", () => [{
      no: 1,
      name: "message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "range",
      kind: "message",
      T: SimpleRange
    }, {
      no: 3,
      name: "severity",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(LintSeverity)
    }]);

    /**
     * @generated from message aiserver.v1.BM25Chunk
     */
    const BM25Chunk = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BM25Chunk", () => [{
      no: 1,
      name: "content",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "range",
      kind: "message",
      T: SimplestRange
    }, {
      no: 3,
      name: "score",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "relative_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.CurrentFileInfo
     */
    const CurrentFileInfo = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CurrentFileInfo", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "contents",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 18,
      name: "rely_on_filesync",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 17,
      name: "sha_256_hash",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 16,
      name: "cells",
      kind: "message",
      T: CurrentFileInfo_NotebookCell,
      repeated: true
    }, {
      no: 10,
      name: "top_chunks",
      kind: "message",
      T: BM25Chunk,
      repeated: true
    }, {
      no: 9,
      name: "contents_start_at_line",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "cursor_position",
      kind: "message",
      T: CursorPosition
    }, {
      no: 4,
      name: "dataframes",
      kind: "message",
      T: DataframeInfo,
      repeated: true
    }, {
      no: 8,
      name: "total_number_of_lines",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 5,
      name: "language_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "selection",
      kind: "message",
      T: CursorRange
    }, {
      no: 11,
      name: "alternative_version_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 7,
      name: "diagnostics",
      kind: "message",
      T: Diagnostic,
      repeated: true
    }, {
      no: 14,
      name: "file_version",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 15,
      name: "cell_start_lines",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      repeated: true
    }, {
      no: 19,
      name: "workspace_root_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 20,
      name: "line_ending",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * ARVIDTODO: add in the right things here
     * string contents = 1;
     * string language_id = 2;
     *
     * @generated from message aiserver.v1.CurrentFileInfo.NotebookCell
     */
    const CurrentFileInfo_NotebookCell = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CurrentFileInfo.NotebookCell", [], {
      localName: "CurrentFileInfo_NotebookCell"
    });

    /**
     * @generated from message aiserver.v1.AzureState
     */
    const AzureState = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AzureState", () => [{
      no: 1,
      name: "api_key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "base_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "deployment",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "use_azure",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.BedrockState
     */
    const BedrockState = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BedrockState", () => [{
      no: 1,
      name: "access_key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "secret_key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "region",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "use_bedrock",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "session_token",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ModelDetails
     */
    const ModelDetails = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ModelDetails", () => [{
      no: 1,
      name: "model_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 2,
      name: "api_key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "enable_ghost_mode",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 4,
      name: "azure_state",
      kind: "message",
      T: AzureState,
      opt: true
    }, {
      no: 5,
      name: "enable_slow_pool",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 6,
      name: "openai_api_base_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 7,
      name: "bedrock_state",
      kind: "message",
      T: BedrockState,
      opt: true
    }, {
      no: 8,
      name: "max_mode",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * A reusable Cloud Agent model preference. Unlike ModelDetails/RequestedModel,
     * this contains only durable selection state and no request-time credentials.
     *
     * @generated from message aiserver.v1.CloudAgentModelSelection
     */
    const CloudAgentModelSelection = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CloudAgentModelSelection", () => [{
      no: 1,
      name: "model_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "parameters",
      kind: "message",
      T: CloudAgentModelSelection_ParameterValue,
      repeated: true
    }, {
      no: 3,
      name: "max_mode",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.CloudAgentModelSelection.ParameterValue
     */
    const CloudAgentModelSelection_ParameterValue = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CloudAgentModelSelection.ParameterValue", () => [{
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
      localName: "CloudAgentModelSelection_ParameterValue"
    });

    /**
     * @generated from message aiserver.v1.ModelInfo
     */
    const ModelInfo = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ModelInfo", () => [{
      no: 1,
      name: "model_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.DataframeInfo
     */
    const DataframeInfo = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DataframeInfo", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "shape",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "data_dimensionality",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 6,
      name: "columns",
      kind: "message",
      T: DataframeInfo_Column,
      repeated: true
    }, {
      no: 7,
      name: "row_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 8,
      name: "index_column",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.DataframeInfo.Column
     */
    const DataframeInfo_Column = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DataframeInfo.Column", () => [{
      no: 1,
      name: "key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "DataframeInfo_Column"
    });

    /**
     * @generated from message aiserver.v1.LinterError
     */
    const LinterError = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.LinterError", () => [{
      no: 1,
      name: "message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "range",
      kind: "message",
      T: CursorRange
    }, {
      no: 3,
      name: "source",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "related_information",
      kind: "message",
      T: Diagnostic_RelatedInformation,
      repeated: true
    }, {
      no: 5,
      name: "severity",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(Diagnostic_DiagnosticSeverity),
      opt: true
    }, {
      no: 6,
      name: "is_stale",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.LinterErrors
     */
    const LinterErrors = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.LinterErrors", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "errors",
      kind: "message",
      T: LinterError,
      repeated: true
    }, {
      no: 3,
      name: "file_contents",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.LinterErrorsWithoutFileContents
     */
    const LinterErrorsWithoutFileContents = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.LinterErrorsWithoutFileContents", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "errors",
      kind: "message",
      T: LinterError,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.CursorRule
     */
    const CursorRule = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CursorRule", () => [{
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
      name: "body",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "is_from_glob",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 5,
      name: "always_apply",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 6,
      name: "attach_to_background_agents",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 7,
      name: "full_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 8,
      name: "environments",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 9,
      name: "disabled_environments",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 10,
      name: "plugin",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 11,
      name: "marketplace",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * TODO: this should be more complicated
     * it should contain a bunch more things, etc
     * the explicit context is all the stuff that the user explicitly provides, and
     * could be strings like "never use unwrap" or other things like selecting files
     * or links etc
     *
     * @generated from message aiserver.v1.ExplicitContext
     */
    const ExplicitContext = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ExplicitContext", () => [{
      no: 1,
      name: "context",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "repo_context",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "rules",
      kind: "message",
      T: CursorRule,
      repeated: true
    }, {
      no: 4,
      name: "mode_specific_context",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "mcp_instructions",
      kind: "message",
      T: MCPInstructions,
      repeated: true
    }]);

    /**
     * Represents MCP-provided instructions from a specific server
     *
     * @generated from message aiserver.v1.MCPInstructions
     */
    const MCPInstructions = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.MCPInstructions", () => [{
      no: 1,
      name: "server_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "server_identifier",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "instructions",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.PureMessage
     */
    const PureMessage = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PureMessage", () => [{
      no: 1,
      name: "message_type",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(PureMessage_MessageType)
    }, {
      no: 2,
      name: "content",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from enum aiserver.v1.PureMessage.MessageType
     */
    const PureMessage_MessageType = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.PureMessage.MessageType", [{
      no: 0,
      name: "MESSAGE_TYPE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "MESSAGE_TYPE_SYSTEM",
      localName: "SYSTEM"
    }, {
      no: 2,
      name: "MESSAGE_TYPE_USER",
      localName: "USER"
    }, {
      no: 3,
      name: "MESSAGE_TYPE_ASSISTANT",
      localName: "ASSISTANT"
    }]);

    /**
     * @generated from message aiserver.v1.DocumentSymbol
     */
    const DocumentSymbol = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DocumentSymbol", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "detail",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "kind",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(DocumentSymbol_SymbolKind)
    }, {
      no: 5,
      name: "container_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "range",
      kind: "message",
      T: DocumentSymbol_Range
    }, {
      no: 7,
      name: "selection_range",
      kind: "message",
      T: DocumentSymbol_Range
    }, {
      no: 8,
      name: "children",
      kind: "message",
      T: DocumentSymbol,
      repeated: true
    }]);

    /**
     * @generated from enum aiserver.v1.DocumentSymbol.SymbolKind
     */
    const DocumentSymbol_SymbolKind = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.DocumentSymbol.SymbolKind", [{
      no: 0,
      name: "SYMBOL_KIND_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "SYMBOL_KIND_FILE",
      localName: "FILE"
    }, {
      no: 2,
      name: "SYMBOL_KIND_MODULE",
      localName: "MODULE"
    }, {
      no: 3,
      name: "SYMBOL_KIND_NAMESPACE",
      localName: "NAMESPACE"
    }, {
      no: 4,
      name: "SYMBOL_KIND_PACKAGE",
      localName: "PACKAGE"
    }, {
      no: 5,
      name: "SYMBOL_KIND_CLASS",
      localName: "CLASS"
    }, {
      no: 6,
      name: "SYMBOL_KIND_METHOD",
      localName: "METHOD"
    }, {
      no: 7,
      name: "SYMBOL_KIND_PROPERTY",
      localName: "PROPERTY"
    }, {
      no: 8,
      name: "SYMBOL_KIND_FIELD",
      localName: "FIELD"
    }, {
      no: 9,
      name: "SYMBOL_KIND_CONSTRUCTOR",
      localName: "CONSTRUCTOR"
    }, {
      no: 10,
      name: "SYMBOL_KIND_ENUM",
      localName: "ENUM"
    }, {
      no: 11,
      name: "SYMBOL_KIND_INTERFACE",
      localName: "INTERFACE"
    }, {
      no: 12,
      name: "SYMBOL_KIND_FUNCTION",
      localName: "FUNCTION"
    }, {
      no: 13,
      name: "SYMBOL_KIND_VARIABLE",
      localName: "VARIABLE"
    }, {
      no: 14,
      name: "SYMBOL_KIND_CONSTANT",
      localName: "CONSTANT"
    }, {
      no: 15,
      name: "SYMBOL_KIND_STRING",
      localName: "STRING"
    }, {
      no: 16,
      name: "SYMBOL_KIND_NUMBER",
      localName: "NUMBER"
    }, {
      no: 17,
      name: "SYMBOL_KIND_BOOLEAN",
      localName: "BOOLEAN"
    }, {
      no: 18,
      name: "SYMBOL_KIND_ARRAY",
      localName: "ARRAY"
    }, {
      no: 19,
      name: "SYMBOL_KIND_OBJECT",
      localName: "OBJECT"
    }, {
      no: 20,
      name: "SYMBOL_KIND_KEY",
      localName: "KEY"
    }, {
      no: 21,
      name: "SYMBOL_KIND_NULL",
      localName: "NULL"
    }, {
      no: 22,
      name: "SYMBOL_KIND_ENUM_MEMBER",
      localName: "ENUM_MEMBER"
    }, {
      no: 23,
      name: "SYMBOL_KIND_STRUCT",
      localName: "STRUCT"
    }, {
      no: 24,
      name: "SYMBOL_KIND_EVENT",
      localName: "EVENT"
    }, {
      no: 25,
      name: "SYMBOL_KIND_OPERATOR",
      localName: "OPERATOR"
    }, {
      no: 26,
      name: "SYMBOL_KIND_TYPE_PARAMETER",
      localName: "TYPE_PARAMETER"
    }]);

    /**
     * everything here is 1-indexed
     *
     * @generated from message aiserver.v1.DocumentSymbol.Range
     */
    const DocumentSymbol_Range = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DocumentSymbol.Range", () => [{
      no: 1,
      name: "start_line_number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "start_column",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "end_line_number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "end_column",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }], {
      localName: "DocumentSymbol_Range"
    });

    /**
     * @generated from message aiserver.v1.HoverDetails
     */
    const HoverDetails = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.HoverDetails", () => [{
      no: 1,
      name: "code_details",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "markdown_blocks",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.UriComponents
     */
    const UriComponents = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UriComponents", () => [{
      no: 1,
      name: "scheme",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "authority",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "query",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "fragment",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.DocumentSymbolWithText
     */
    const DocumentSymbolWithText = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DocumentSymbolWithText", () => [{
      no: 1,
      name: "symbol",
      kind: "message",
      T: DocumentSymbol
    }, {
      no: 2,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "text_in_symbol_range",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "uri_components",
      kind: "message",
      T: UriComponents
    }]);

    /**
     * @generated from message aiserver.v1.ErrorDetails
     */
    const ErrorDetails = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ErrorDetails", () => [{
      no: 1,
      name: "error",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(ErrorDetails_Error)
    }, {
      no: 2,
      name: "details",
      kind: "message",
      T: CustomErrorDetails
    }, {
      no: 3,
      name: "is_expected",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * We have more specific error types than hose handled by grpc when necessary
     *
     * @generated from enum aiserver.v1.ErrorDetails.Error
     */
    const ErrorDetails_Error = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.ErrorDetails.Error", [{
      no: 0,
      name: "ERROR_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "ERROR_BAD_API_KEY",
      localName: "BAD_API_KEY"
    }, {
      no: 42,
      name: "ERROR_BAD_USER_API_KEY",
      localName: "BAD_USER_API_KEY"
    }, {
      no: 2,
      name: "ERROR_NOT_LOGGED_IN",
      localName: "NOT_LOGGED_IN"
    }, {
      no: 3,
      name: "ERROR_INVALID_AUTH_ID",
      localName: "INVALID_AUTH_ID"
    }, {
      no: 4,
      name: "ERROR_NOT_HIGH_ENOUGH_PERMISSIONS",
      localName: "NOT_HIGH_ENOUGH_PERMISSIONS"
    }, {
      no: 18,
      name: "ERROR_AGENT_REQUIRES_LOGIN",
      localName: "AGENT_REQUIRES_LOGIN"
    }, {
      no: 5,
      name: "ERROR_BAD_MODEL_NAME",
      localName: "BAD_MODEL_NAME"
    }, {
      no: 39,
      name: "ERROR_NOT_FOUND",
      localName: "NOT_FOUND"
    }, {
      no: 40,
      name: "ERROR_DEPRECATED",
      localName: "DEPRECATED"
    }, {
      no: 6,
      name: "ERROR_USER_NOT_FOUND",
      localName: "USER_NOT_FOUND"
    }, {
      no: 7,
      name: "ERROR_FREE_USER_RATE_LIMIT_EXCEEDED",
      localName: "FREE_USER_RATE_LIMIT_EXCEEDED"
    }, {
      no: 8,
      name: "ERROR_PRO_USER_RATE_LIMIT_EXCEEDED",
      localName: "PRO_USER_RATE_LIMIT_EXCEEDED"
    }, {
      no: 9,
      name: "ERROR_FREE_USER_USAGE_LIMIT",
      localName: "FREE_USER_USAGE_LIMIT"
    }, {
      no: 10,
      name: "ERROR_PRO_USER_USAGE_LIMIT",
      localName: "PRO_USER_USAGE_LIMIT"
    }, {
      no: 41,
      name: "ERROR_RESOURCE_EXHAUSTED",
      localName: "RESOURCE_EXHAUSTED"
    }, {
      no: 11,
      name: "ERROR_AUTH_TOKEN_NOT_FOUND",
      localName: "AUTH_TOKEN_NOT_FOUND"
    }, {
      no: 12,
      name: "ERROR_AUTH_TOKEN_EXPIRED",
      localName: "AUTH_TOKEN_EXPIRED"
    }, {
      no: 13,
      name: "ERROR_OPENAI",
      localName: "OPENAI"
    }, {
      no: 14,
      name: "ERROR_OPENAI_RATE_LIMIT_EXCEEDED",
      localName: "OPENAI_RATE_LIMIT_EXCEEDED"
    }, {
      no: 20,
      name: "ERROR_MAX_TOKENS",
      localName: "MAX_TOKENS"
    }, {
      no: 23,
      name: "ERROR_PRO_USER_ONLY",
      localName: "PRO_USER_ONLY"
    }, {
      no: 21,
      name: "ERROR_USER_ABORTED_REQUEST",
      localName: "USER_ABORTED_REQUEST"
    }, {
      no: 25,
      name: "ERROR_TIMEOUT",
      localName: "TIMEOUT"
    }, {
      no: 22,
      name: "ERROR_GENERIC_RATE_LIMIT_EXCEEDED",
      localName: "GENERIC_RATE_LIMIT_EXCEEDED"
    }, {
      no: 28,
      name: "ERROR_GPT_4_VISION_PREVIEW_RATE_LIMIT",
      localName: "GPT_4_VISION_PREVIEW_RATE_LIMIT"
    }, {
      no: 29,
      name: "ERROR_CUSTOM_MESSAGE",
      localName: "CUSTOM_MESSAGE"
    }, {
      no: 30,
      name: "ERROR_OUTDATED_CLIENT",
      localName: "OUTDATED_CLIENT"
    }, {
      no: 31,
      name: "ERROR_CLAUDE_IMAGE_TOO_LARGE",
      localName: "CLAUDE_IMAGE_TOO_LARGE"
    }, {
      no: 33,
      name: "ERROR_FILE_NOT_FOUND",
      localName: "FILE_NOT_FOUND"
    }, {
      no: 34,
      name: "ERROR_API_KEY_RATE_LIMIT",
      localName: "API_KEY_RATE_LIMIT"
    }, {
      no: 35,
      name: "ERROR_DEBOUNCED",
      localName: "DEBOUNCED"
    }, {
      no: 36,
      name: "ERROR_BAD_REQUEST",
      localName: "BAD_REQUEST"
    }, {
      no: 37,
      name: "ERROR_REPOSITORY_SERVICE_REPOSITORY_IS_NOT_INITIALIZED",
      localName: "REPOSITORY_SERVICE_REPOSITORY_IS_NOT_INITIALIZED"
    }, {
      no: 38,
      name: "ERROR_UNAUTHORIZED",
      localName: "UNAUTHORIZED"
    }, {
      no: 43,
      name: "ERROR_CONVERSATION_TOO_LONG",
      localName: "CONVERSATION_TOO_LONG"
    }, {
      no: 44,
      name: "ERROR_USAGE_PRICING_REQUIRED",
      localName: "USAGE_PRICING_REQUIRED"
    }, {
      no: 45,
      name: "ERROR_USAGE_PRICING_REQUIRED_CHANGEABLE",
      localName: "USAGE_PRICING_REQUIRED_CHANGEABLE"
    }, {
      no: 46,
      name: "ERROR_GITHUB_NO_USER_CREDENTIALS",
      localName: "GITHUB_NO_USER_CREDENTIALS"
    }, {
      no: 47,
      name: "ERROR_GITHUB_USER_NO_ACCESS",
      localName: "GITHUB_USER_NO_ACCESS"
    }, {
      no: 48,
      name: "ERROR_GITHUB_APP_NO_ACCESS",
      localName: "GITHUB_APP_NO_ACCESS"
    }, {
      no: 49,
      name: "ERROR_GITHUB_MULTIPLE_OWNERS",
      localName: "GITHUB_MULTIPLE_OWNERS"
    }, {
      no: 50,
      name: "ERROR_RATE_LIMITED",
      localName: "RATE_LIMITED"
    }, {
      no: 51,
      name: "ERROR_RATE_LIMITED_CHANGEABLE",
      localName: "RATE_LIMITED_CHANGEABLE"
    }, {
      no: 52,
      name: "ERROR_CUSTOM",
      localName: "CUSTOM"
    }, {
      no: 53,
      name: "ERROR_HOOKS_BLOCKED",
      localName: "HOOKS_BLOCKED"
    }, {
      no: 54,
      name: "ERROR_SUSPICIOUS_USAGE_BLOCKED",
      localName: "SUSPICIOUS_USAGE_BLOCKED"
    }, {
      no: 55,
      name: "ERROR_EXTENSION_HOST_TIMEOUT",
      localName: "EXTENSION_HOST_TIMEOUT"
    }, {
      no: 56,
      name: "ERROR_NETWORK_ERROR",
      localName: "NETWORK_ERROR"
    }, {
      no: 57,
      name: "ERROR_PROVIDER_ERROR",
      localName: "PROVIDER_ERROR"
    }, {
      no: 58,
      name: "ERROR_MODEL_BLOCKED",
      localName: "MODEL_BLOCKED"
    }, {
      no: 59,
      name: "ERROR_INTERNAL",
      localName: "INTERNAL"
    }, {
      no: 60,
      name: "ERROR_MAX_MODE_REQUIRED",
      localName: "MAX_MODE_REQUIRED"
    }, {
      no: 61,
      name: "ERROR_MODEL_NO_LONGER_SUPPORTED",
      localName: "MODEL_NO_LONGER_SUPPORTED"
    }, {
      no: 62,
      name: "ERROR_PRICING_WARNING",
      localName: "PRICING_WARNING"
    }, {
      no: 63,
      name: "ERROR_SLOW_POOL",
      localName: "SLOW_POOL"
    }, {
      no: 64,
      name: "ERROR_UNSUPPORTED_REGION",
      localName: "UNSUPPORTED_REGION"
    }, {
      no: 65,
      name: "ERROR_ACCOUNT_CLOSED",
      localName: "ACCOUNT_CLOSED"
    }, {
      no: 66,
      name: "ERROR_TENANT_RESTRICTION_VIOLATION",
      localName: "TENANT_RESTRICTION_VIOLATION"
    }]);

    /**
     * @generated from message aiserver.v1.CustomErrorDetails
     */
    const CustomErrorDetails = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CustomErrorDetails", () => [{
      no: 1,
      name: "title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "detail",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "allow_command_links_potentially_unsafe_please_only_use_for_handwritten_trusted_markdown",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 4,
      name: "is_retryable",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 5,
      name: "show_request_id",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 6,
      name: "should_show_immediate_error",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 8,
      name: "buttons",
      kind: "message",
      T: ErrorButton,
      repeated: true
    }, {
      no: 7,
      name: "additional_info",
      kind: "map",
      K: 9 /* ScalarType.STRING */,
      V: {
        kind: "scalar",
        T: 9 /* ScalarType.STRING */
      }
    }, {
      no: 9,
      name: "plan_choices",
      kind: "message",
      T: PlanChoice,
      repeated: true
    }, {
      no: 10,
      name: "analytics_metadata",
      kind: "message",
      T: ErrorAnalyticsMetadata,
      opt: true
    }]);

    /**
     * Analytics-only metadata attached to errors. All fields are for telemetry
     * and logging — clients MUST NOT depend on these for behavior or display.
     *
     * @generated from message aiserver.v1.ErrorAnalyticsMetadata
     */
    const ErrorAnalyticsMetadata = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ErrorAnalyticsMetadata", () => [{
      no: 1,
      name: "action_required",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.PlanChoice
     */
    const PlanChoice = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PlanChoice", () => [{
      no: 1,
      name: "label",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "sublabel",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "value",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ErrorButton
     */
    const ErrorButton = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ErrorButton", () => [{
      no: 1,
      name: "label",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "upgrade",
      kind: "message",
      T: UpgradeAction,
      oneof: "action"
    }, {
      no: 3,
      name: "switch_model",
      kind: "message",
      T: SwitchModelAction,
      oneof: "action"
    }, {
      no: 4,
      name: "configure_spend_limit",
      kind: "message",
      T: ConfigureSpendLimitAction,
      oneof: "action"
    }, {
      no: 5,
      name: "url",
      kind: "message",
      T: UrlAction,
      oneof: "action"
    }, {
      no: 6,
      name: "upgrade_choice",
      kind: "message",
      T: UpgradeChoice,
      oneof: "action"
    }, {
      no: 7,
      name: "dashboard_action",
      kind: "message",
      T: DashboardAction,
      oneof: "action"
    }, {
      no: 8,
      name: "reload_window",
      kind: "message",
      T: ReloadWindowAction,
      oneof: "action"
    }, {
      no: 9,
      name: "client_action",
      kind: "message",
      T: ClientAction,
      oneof: "action"
    }]);

    /**
     * Action that executes a VS Code command on the client.
     * Similar to AdButton's command_id but with support for arguments.
     *
     * @generated from message aiserver.v1.ClientAction
     */
    const ClientAction = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ClientAction", () => [{
      no: 1,
      name: "command_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "args",
      kind: "map",
      K: 9 /* ScalarType.STRING */,
      V: {
        kind: "scalar",
        T: 9 /* ScalarType.STRING */
      }
    }]);

    /**
     * No additional fields needed - just triggers workbench.action.reloadWindow
     *
     * @generated from message aiserver.v1.ReloadWindowAction
     */
    const ReloadWindowAction = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReloadWindowAction", []);

    /**
     * @generated from message aiserver.v1.DashboardAction
     */
    const DashboardAction = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DashboardAction", () => [{
      no: 1,
      name: "action",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "args",
      kind: "map",
      K: 9 /* ScalarType.STRING */,
      V: {
        kind: "scalar",
        T: 9 /* ScalarType.STRING */
      }
    }, {
      no: 3,
      name: "success_message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * No additional fields needed for upgrade_choice action
     *
     * @generated from message aiserver.v1.UpgradeChoice
     */
    const UpgradeChoice = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpgradeChoice", []);