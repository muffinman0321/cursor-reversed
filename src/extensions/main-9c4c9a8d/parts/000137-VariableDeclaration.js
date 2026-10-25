const IssueComment = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.IssueComment", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 2,
      name: "body",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "author",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "created_at",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "updated_at",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "author_association",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.FetchPullRequestStream
     */
    const FetchPullRequestStream = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.FetchPullRequestStream", []);

    /**
     * @generated from message aiserver.v1.PullRequestReference
     */
    const PullRequestReference = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PullRequestReference", () => [{
      no: 1,
      name: "sha",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "score",
      kind: "scalar",
      T: 2 /* ScalarType.FLOAT */
    }, {
      no: 3,
      name: "title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "summary",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "pr_number",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */,
      opt: true
    }, {
      no: 6,
      name: "author",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 7,
      name: "date",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 8,
      name: "changed_files",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.DeepSearchParams
     */
    const DeepSearchParams = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeepSearchParams", () => [{
      no: 1,
      name: "query",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * TODO: maybe deep search should include a list of things that should be added to context
     *
     * @generated from message aiserver.v1.DeepSearchResult
     */
    const DeepSearchResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeepSearchResult", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "result",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.DeepSearchStream
     */
    const DeepSearchStream = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeepSearchStream", []);

    /**
     * Params required to render the mermaid diagram on the client. At minimum the
     * `content` of the diagram must be supplied. All other fields are optional and
     * directly map to the optional props of the MermaidDiagram SolidJS component.
     *
     * @generated from message aiserver.v1.CreateDiagramParams
     */
    const CreateDiagramParams = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateDiagramParams", () => [{
      no: 1,
      name: "content",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * The diagram is purely visual; no structured result is required as long as
     * the client has the params. However, we pre-render to catch syntax errors.
     *
     * @generated from message aiserver.v1.CreateDiagramResult
     */
    const CreateDiagramResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateDiagramResult", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * Empty stream wrapper since this is a non-streaming tool.
     *
     * @generated from message aiserver.v1.CreateDiagramStream
     */
    const CreateDiagramStream = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateDiagramStream", []);

    /**
     * Params for the FixLints tool call (used for the UI bubble and to pass to sub-agent runner).
     *
     * @generated from message aiserver.v1.FixLintsParams
     */
    const FixLintsParams = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.FixLintsParams", []);

    /**
     * Result for the FixLints tool call (UI bubble).
     * Can be empty as progress is observed via sub-agent conversation.
     *
     * @generated from message aiserver.v1.FixLintsResult
     */
    const FixLintsResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.FixLintsResult", () => [{
      no: 1,
      name: "file_results",
      kind: "message",
      T: FixLintsResult_FileResult,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.FixLintsResult.FileResult
     */
    const FixLintsResult_FileResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.FixLintsResult.FileResult", () => [{
      no: 1,
      name: "file_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "diff",
      kind: "message",
      T: EditFileResult_FileDiff
    }, {
      no: 3,
      name: "is_applied",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "apply_failed",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "error",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "linter_errors",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_1__.LinterError,
      repeated: true
    }], {
      localName: "FixLintsResult_FileResult"
    });

    /**
     * @generated from message aiserver.v1.FixLintsStream
     */
    const FixLintsStream = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.FixLintsStream", []);

    /**
     * Params for the ReadLints tool call.
     *
     * @generated from message aiserver.v1.ReadLintsParams
     */
    const ReadLintsParams = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReadLintsParams", () => [{
      no: 1,
      name: "path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "paths",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * Result for the ReadLints tool call.
     *
     * @generated from message aiserver.v1.ReadLintsResult
     */
    const ReadLintsResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReadLintsResult", () => [{
      no: 1,
      name: "path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "linter_errors",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_1__.LinterError,
      repeated: true
    }, {
      no: 3,
      name: "linter_errors_by_file",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_1__.LinterErrors,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.ReadLintsStream
     */
    const ReadLintsStream = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReadLintsStream", []);

    /**
     * Empty stream wrapper for go_to_definition (non-streaming tool for now)
     *
     * @generated from message aiserver.v1.GotodefStream
     */
    const GotodefStream = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GotodefStream", []);

    /**
     * @generated from message aiserver.v1.TaskParams
     */
    const TaskParams = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TaskParams", () => [{
      no: 1,
      name: "task_description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "task_title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "async",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 3,
      name: "allowed_write_directories",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 5,
      name: "model_override",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "max_mode_override",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 7,
      name: "default_expanded_while_running",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.TaskResult
     */
    const TaskResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TaskResult", () => [{
      no: 1,
      name: "completed_task_result",
      kind: "message",
      T: TaskResult_CompletedTaskResult,
      oneof: "result"
    }, {
      no: 2,
      name: "async_task_result",
      kind: "message",
      T: TaskResult_AsyncTaskResult,
      oneof: "result"
    }]);

    /**
     * @generated from message aiserver.v1.TaskResult.CompletedTaskResult
     */
    const TaskResult_CompletedTaskResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TaskResult.CompletedTaskResult", () => [{
      no: 1,
      name: "summary",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "file_results",
      kind: "message",
      T: FixLintsResult_FileResult,
      repeated: true
    }, {
      no: 3,
      name: "user_aborted",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "subagent_errored",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }], {
      localName: "TaskResult_CompletedTaskResult"
    });

    /**
     * @generated from message aiserver.v1.TaskResult.AsyncTaskResult
     */
    const TaskResult_AsyncTaskResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TaskResult.AsyncTaskResult", () => [{
      no: 1,
      name: "task_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "user_aborted",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "subagent_errored",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }], {
      localName: "TaskResult_AsyncTaskResult"
    });

    /**
     * @generated from message aiserver.v1.TaskStream
     */
    const TaskStream = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TaskStream", []);

    /**
     * @generated from message aiserver.v1.TaskV2Params
     */
    const TaskV2Params = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TaskV2Params", () => [{
      no: 1,
      name: "description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "prompt",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "subagent_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "model",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "mode",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(_agent_v1_subagents_pb_js__WEBPACK_IMPORTED_MODULE_10__.TaskMode)
    }]);

    /**
     * @generated from message aiserver.v1.TaskV2Result
     */
    const TaskV2Result = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TaskV2Result", () => [{
      no: 1,
      name: "agent_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 2,
      name: "is_background",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "cloud_agent_bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.TaskV2Stream
     */
    const TaskV2Stream = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TaskV2Stream", []);

    /**
     * @generated from message aiserver.v1.RipgrepRawSearchParams
     */
    const RipgrepRawSearchParams = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RipgrepRawSearchParams", () => [{
      no: 1,
      name: "pattern",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "glob",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "output_mode",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "context_before",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 6,
      name: "context_after",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 7,
      name: "context",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 8,
      name: "case_insensitive",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 9,
      name: "type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 10,
      name: "head_limit",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 11,
      name: "multiline",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 12,
      name: "sort",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 13,
      name: "sort_ascending",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 14,
      name: "ignore_globs",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 15,
      name: "offset",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.RipgrepRawSearchResult
     */
    const RipgrepRawSearchResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RipgrepRawSearchResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: RipgrepRawSearchSuccess,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: RipgrepRawSearchError,
      oneof: "result"
    }]);

    /**
     * @generated from message aiserver.v1.RipgrepRawSearchError
     */
    const RipgrepRawSearchError = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RipgrepRawSearchError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.RipgrepRawSearchSuccess
     */
    const RipgrepRawSearchSuccess = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RipgrepRawSearchSuccess", () => [{
      no: 1,
      name: "pattern",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "output_mode",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "workspace_results",
      kind: "map",
      K: 9 /* ScalarType.STRING */,
      V: {
        kind: "message",
        T: RipgrepRawSearchUnionResult
      }
    }, {
      no: 5,
      name: "active_editor_result",
      kind: "message",
      T: RipgrepRawSearchUnionResult,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.RipgrepRawSearchUnionResult
     */
    const RipgrepRawSearchUnionResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RipgrepRawSearchUnionResult", () => [{
      no: 1,
      name: "count",
      kind: "message",
      T: RipgrepRawSearchCountResult,
      oneof: "result"
    }, {
      no: 2,
      name: "files",
      kind: "message",
      T: RipgrepRawSearchFilesResult,
      oneof: "result"
    }, {
      no: 3,
      name: "content",
      kind: "message",
      T: RipgrepRawSearchContentResult,
      oneof: "result"
    }]);

    /**
     * @generated from message aiserver.v1.RipgrepRawSearchCountResult
     */
    const RipgrepRawSearchCountResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RipgrepRawSearchCountResult", () => [{
      no: 1,
      name: "counts",
      kind: "message",
      T: RipgrepRawSearchFileCount,
      repeated: true
    }, {
      no: 2,
      name: "total_files",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "total_matches",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "client_truncated",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 6,
      name: "head_limit_applied",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 7,
      name: "offset_applied",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 5,
      name: "ripgrep_truncated",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.RipgrepRawSearchFileCount
     */
    const RipgrepRawSearchFileCount = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RipgrepRawSearchFileCount", () => [{
      no: 1,
      name: "file",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "is_dirty",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 4,
      name: "is_out_of_workspace",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 5,
      name: "absolute_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.RipgrepRawSearchFilesResult
     */
    const RipgrepRawSearchFilesResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RipgrepRawSearchFilesResult", () => [{
      no: 1,
      name: "files",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 2,
      name: "total_files",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "client_truncated",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "ripgrep_truncated",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "files_with_meta",
      kind: "message",
      T: RipgrepRawSearchFilesResult_FileEntry,
      repeated: true
    }, {
      no: 6,
      name: "head_limit_applied",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 7,
      name: "offset_applied",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * Optional richer entries allowing per-file metadata, e.g., dirty state for active editor results
     *
     * @generated from message aiserver.v1.RipgrepRawSearchFilesResult.FileEntry
     */
    const RipgrepRawSearchFilesResult_FileEntry = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RipgrepRawSearchFilesResult.FileEntry", () => [{
      no: 1,
      name: "file",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "is_dirty",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "is_out_of_workspace",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "absolute_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }], {
      localName: "RipgrepRawSearchFilesResult_FileEntry"
    });

    /**
     * @generated from message aiserver.v1.RipgrepRawSearchContentResult
     */
    const RipgrepRawSearchContentResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RipgrepRawSearchContentResult", () => [{
      no: 1,
      name: "matches",
      kind: "message",
      T: RipgrepRawSearchFileMatch,
      repeated: true
    }, {
      no: 2,
      name: "total_lines",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "total_matched_lines",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "client_truncated",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "ripgrep_truncated",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 6,
      name: "head_limit_applied",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 7,
      name: "offset_applied",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.RipgrepRawSearchFileMatch
     */
    const RipgrepRawSearchFileMatch = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RipgrepRawSearchFileMatch", () => [{
      no: 1,
      name: "file",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "matches",
      kind: "message",
      T: RipgrepRawSearchContentMatch,
      repeated: true
    }, {
      no: 3,
      name: "is_dirty",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 4,
      name: "is_out_of_workspace",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 5,
      name: "absolute_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.RipgrepRawSearchContentMatch
     */
    const RipgrepRawSearchContentMatch = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RipgrepRawSearchContentMatch", () => [{
      no: 1,
      name: "line_number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "content",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "content_truncated",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "is_context_line",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.RipgrepRawSearchStream
     */
    const RipgrepRawSearchStream = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RipgrepRawSearchStream", () => [{
      no: 1,
      name: "pattern",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.AwaitTaskParams
     */
    const AwaitTaskParams = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AwaitTaskParams", () => [{
      no: 1,
      name: "ids",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * New structure for await task results - returns list instead of aggregating
     *
     * @generated from message aiserver.v1.AwaitTaskResult
     */
    const AwaitTaskResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AwaitTaskResult", () => [{
      no: 1,
      name: "task_results",
      kind: "message",
      T: AwaitTaskResult_TaskResultItem,
      repeated: true
    }, {
      no: 2,
      name: "missing_task_ids",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.AwaitTaskResult.TaskResultItem
     */
    const AwaitTaskResult_TaskResultItem = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AwaitTaskResult.TaskResultItem", () => [{
      no: 1,
      name: "task_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: TaskResult_CompletedTaskResult
    }], {
      localName: "AwaitTaskResult_TaskResultItem"
    });

    /**
     * @generated from message aiserver.v1.AwaitTaskStream
     */
    const AwaitTaskStream = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AwaitTaskStream", []);

    /**
     * Todo Read Tool Messages
     *
     * @generated from message aiserver.v1.TodoReadParams
     */
    const TodoReadParams = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TodoReadParams", () => [{
      no: 1,
      name: "read",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.TodoItem
     */
    const TodoItem = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TodoItem", () => [{
      no: 1,
      name: "content",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "status",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "dependencies",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.TodoReadResult
     */
    const TodoReadResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TodoReadResult", () => [{
      no: 1,
      name: "todos",
      kind: "message",
      T: TodoItem,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.TodoReadStream
     */
    const TodoReadStream = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TodoReadStream", []);

    /**
     * Todo Write Tool Messages
     *
     * @generated from message aiserver.v1.TodoWriteParams
     */
    const TodoWriteParams = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TodoWriteParams", () => [{
      no: 1,
      name: "todos",
      kind: "message",
      T: TodoItem,
      repeated: true
    }, {
      no: 2,
      name: "merge",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.TodoWriteResult
     */
    const TodoWriteResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TodoWriteResult", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "ready_task_ids",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 3,
      name: "needs_in_progress_todos",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "final_todos",
      kind: "message",
      T: TodoItem,
      repeated: true
    }, {
      no: 5,
      name: "initial_todos",
      kind: "message",
      T: TodoItem,
      repeated: true
    }, {
      no: 6,
      name: "was_merge",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.TodoWriteStream
     */
    const TodoWriteStream = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TodoWriteStream", []);

    /**
     * @generated from message aiserver.v1.ListDirV2Params
     */
    const ListDirV2Params = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListDirV2Params", () => [{
      no: 1,
      name: "target_directory",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "ignore_globs",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 3,
      name: "should_enrich_terminal_metadata",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ListDirV2Result
     */
    const ListDirV2Result = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListDirV2Result", () => [{
      no: 1,
      name: "directory_tree_root",
      kind: "message",
      T: ListDirV2Result_DirectoryTreeNode
    }]);

    /**
     * @generated from message aiserver.v1.ListDirV2Result.DirectoryTreeNode
     */
    const ListDirV2Result_DirectoryTreeNode = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListDirV2Result.DirectoryTreeNode", () => [{
      no: 1,
      name: "abs_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "children_dirs",
      kind: "message",
      T: ListDirV2Result_DirectoryTreeNode,
      repeated: true
    }, {
      no: 3,
      name: "children_files",
      kind: "message",
      T: ListDirV2Result_DirectoryTreeNode_File,
      repeated: true
    }, {
      no: 4,
      name: "children_were_processed",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "full_subtree_extension_counts",
      kind: "map",
      K: 9 /* ScalarType.STRING */,
      V: {
        kind: "scalar",
        T: 5 /* ScalarType.INT32 */
      }
    }, {
      no: 6,
      name: "num_files",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }], {
      localName: "ListDirV2Result_DirectoryTreeNode"
    });

    /**
     * @generated from message aiserver.v1.ListDirV2Result.DirectoryTreeNode.File
     */
    const ListDirV2Result_DirectoryTreeNode_File = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListDirV2Result.DirectoryTreeNode.File", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "terminal_metadata",
      kind: "message",
      T: _agent_v1_ls_exec_pb_js__WEBPACK_IMPORTED_MODULE_11__.TerminalMetadata,
      opt: true
    }], {
      localName: "ListDirV2Result_DirectoryTreeNode_File"
    });

    /**
     * @generated from message aiserver.v1.ListDirV2Stream
     */
    const ListDirV2Stream = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListDirV2Stream", []);

    /**
     * @generated from message aiserver.v1.ReadFileV2Params
     */
    const ReadFileV2Params = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReadFileV2Params", () => [{
      no: 1,
      name: "target_file",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "offset",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 3,
      name: "limit",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 4,
      name: "chars_limit",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 5,
      name: "effective_uri",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "enable_line_numbers",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ReadFileV2Result
     */
    const ReadFileV2Result = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReadFileV2Result", () => [{
      no: 1,
      name: "contents",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 2,
      name: "num_characters_in_requested_range",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "offset_is_bigger_than_number_of_lines_in_file",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 4,
      name: "total_lines_in_file",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 5,
      name: "matching_cursor_rules",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_1__.CursorRule,
      repeated: true
    }, {
      no: 6,
      name: "images",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_1__.ImageProto,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.ReadFileV2Stream
     */
    const ReadFileV2Stream = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReadFileV2Stream", () => [{
      no: 1,
      name: "params",
      kind: "message",
      T: ReadFileV2Params,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GlobFileSearchParams
     */
    const GlobFileSearchParams = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GlobFileSearchParams", () => [{
      no: 1,
      name: "target_directory",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "glob_pattern",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GlobFileSearchResult
     */
    const GlobFileSearchResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GlobFileSearchResult", () => [{
      no: 1,
      name: "directories",
      kind: "message",
      T: GlobFileSearchResult_Directory,
      repeated: true
    }]);