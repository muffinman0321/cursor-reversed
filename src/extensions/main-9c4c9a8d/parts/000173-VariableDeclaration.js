const CppSessionEvent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CppSessionEvent", () => [{
      no: 2,
      name: "accept_event",
      kind: "message",
      T: CppAcceptEventNew,
      oneof: "event"
    }, {
      no: 3,
      name: "reject_event",
      kind: "message",
      T: CppRejectEventNew,
      oneof: "event"
    }, {
      no: 4,
      name: "manual_trigger_event",
      kind: "message",
      T: CppManualTriggerEventNew,
      oneof: "event"
    }, {
      no: 6,
      name: "stopped_tracking_model_event",
      kind: "message",
      T: CppStoppedTrackingModelEvent,
      oneof: "event"
    }, {
      no: 7,
      name: "suggest_event",
      kind: "message",
      T: CppSuggestEvent,
      oneof: "event"
    }, {
      no: 8,
      name: "linter_error_event",
      kind: "message",
      T: CppLinterErrorEvent,
      oneof: "event"
    }, {
      no: 9,
      name: "debounced_cursor_movement_event",
      kind: "message",
      T: CppDebouncedCursorMovementEvent,
      oneof: "event"
    }, {
      no: 10,
      name: "editor_changed_event",
      kind: "message",
      T: CppEditorChangedEvent,
      oneof: "event"
    }, {
      no: 11,
      name: "copy_event",
      kind: "message",
      T: CppCopyEvent,
      oneof: "event"
    }, {
      no: 13,
      name: "quick_action_event",
      kind: "message",
      T: CppChangeQuickActionEvent,
      oneof: "event"
    }, {
      no: 14,
      name: "quick_action_fire_event",
      kind: "message",
      T: CppQuickActionFireEvent,
      oneof: "event"
    }, {
      no: 15,
      name: "model_opened_event",
      kind: "message",
      T: ModelOpenedEvent,
      oneof: "event"
    }, {
      no: 17,
      name: "cmd_k_event",
      kind: "message",
      T: CmdKEvent,
      oneof: "event"
    }, {
      no: 18,
      name: "chat_event",
      kind: "message",
      T: ChatEvent,
      oneof: "event"
    }, {
      no: 19,
      name: "ai_event",
      kind: "message",
      T: AiRequestEvent,
      oneof: "event"
    }, {
      no: 21,
      name: "scroll_event",
      kind: "message",
      T: ScrollEvent,
      oneof: "event"
    }, {
      no: 22,
      name: "editor_close_event",
      kind: "message",
      T: EditorCloseEvent,
      oneof: "event"
    }, {
      no: 23,
      name: "tab_close_event",
      kind: "message",
      T: TabCloseEvent,
      oneof: "event"
    }, {
      no: 33,
      name: "model_added_event",
      kind: "message",
      T: ModelAddedEvent,
      oneof: "event"
    }, {
      no: 26,
      name: "partial_accept_event",
      kind: "message",
      T: CppPartialAcceptEvent,
      oneof: "event"
    }, {
      no: 27,
      name: "accept_cursor_prediction_event",
      kind: "message",
      T: AcceptCursorPredictionEvent,
      oneof: "event"
    }, {
      no: 28,
      name: "reject_cursor_prediction_event",
      kind: "message",
      T: RejectCursorPredictionEvent,
      oneof: "event"
    }, {
      no: 29,
      name: "suggest_cursor_prediction_event",
      kind: "message",
      T: SuggestCursorPredictionEvent,
      oneof: "event"
    }, {
      no: 30,
      name: "cpp_trigger_event",
      kind: "message",
      T: CppTriggerEvent,
      oneof: "event"
    }, {
      no: 31,
      name: "finished_cpp_generation_event",
      kind: "message",
      T: FinishedCppGenerationEvent,
      oneof: "event"
    }, {
      no: 32,
      name: "bug_bot_event",
      kind: "message",
      T: BugBotEvent,
      oneof: "event"
    }, {
      no: 34,
      name: "bug_bot_linter_event",
      kind: "message",
      T: BugBotLinterEvent,
      oneof: "event"
    }, {
      no: 35,
      name: "anything_quick_access_selection_event",
      kind: "message",
      T: AnythingQuickAccessSelectionEvent,
      oneof: "event"
    }, {
      no: 36,
      name: "lsp_suggestion_event",
      kind: "message",
      T: LspSuggestionEvent,
      oneof: "event"
    }, {
      no: 37,
      name: "ntp_event",
      kind: "message",
      T: NtpEvent,
      oneof: "event"
    }, {
      no: 38,
      name: "repo_event",
      kind: "message",
      T: RepoEvent,
      oneof: "event"
    }, {
      no: 39,
      name: "git_event",
      kind: "message",
      T: GitEvent,
      oneof: "event"
    }, {
      no: 40,
      name: "tool_call_event",
      kind: "message",
      T: ToolCallEvent,
      oneof: "event"
    }, {
      no: 46,
      name: "before_ai_edit_event",
      kind: "message",
      T: BeforeAiEditEvent,
      oneof: "event"
    }, {
      no: 47,
      name: "search_event",
      kind: "message",
      T: SearchEvent,
      oneof: "event"
    }, {
      no: 48,
      name: "terminal_event",
      kind: "message",
      T: TerminalEvent,
      oneof: "event"
    }, {
      no: 49,
      name: "worktree_event",
      kind: "message",
      T: WorktreeEvent,
      oneof: "event"
    }, {
      no: 50,
      name: "review_changes_opened_event",
      kind: "message",
      T: ReviewChangesOpenedEvent,
      oneof: "event"
    }, {
      no: 51,
      name: "browser_event",
      kind: "message",
      T: BrowserEvent,
      oneof: "event"
    }, {
      no: 16,
      name: "background_files_event",
      kind: "message",
      T: BackgroundFilesEvent,
      oneof: "event"
    }, {
      no: 5,
      name: "performance_now_timestamp",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */
    }, {
      no: 25,
      name: "performance_time_origin",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */,
      opt: true
    }, {
      no: 41,
      name: "global_index",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 42,
      name: "performance_now_flush_time",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */,
      opt: true
    }, {
      no: 43,
      name: "event_index",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 44,
      name: "flush_index",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 45,
      name: "global_index_v2",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.BeforeAiEditEvent
     */
    const BeforeAiEditEvent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BeforeAiEditEvent", () => [{
      no: 1,
      name: "point_in_time_model",
      kind: "message",
      T: PointInTimeModel,
      oneof: "model"
    }, {
      no: 5,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      oneof: "model"
    }, {
      no: 2,
      name: "tool_call_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "request_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "tool_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.CppAppendRequest
     */
    const CppAppendRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CppAppendRequest", () => [{
      no: 1,
      name: "changes",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */
    }]);

    /**
     * @generated from message aiserver.v1.CppAppendResponse
     */
    const CppAppendResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CppAppendResponse", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.EditHistoryAppendChangesRequest
     */
    const EditHistoryAppendChangesRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.EditHistoryAppendChangesRequest", () => [{
      no: 1,
      name: "session_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "model_uuid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "starting_model_value",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 10,
      name: "starting_model_version",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 5,
      name: "relative_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 14,
      name: "uri",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "client_version",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 8,
      name: "client_commit",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "changes",
      kind: "message",
      T: ModelChange,
      repeated: true
    }, {
      no: 9,
      name: "session_events",
      kind: "message",
      T: CppSessionEvent,
      repeated: true
    }, {
      no: 11,
      name: "model_changes_may_be_out_of_order",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 12,
      name: "privacy_mode_status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(EditHistoryAppendChangesRequest_PrivacyModeStatus)
    }, {
      no: 7,
      name: "events",
      kind: "message",
      T: CppHistoryAppendEvent,
      repeated: true
    }, {
      no: 13,
      name: "time_origin",
      kind: "scalar",
      T: 2 /* ScalarType.FLOAT */
    }]);

    /**
     * @generated from enum aiserver.v1.EditHistoryAppendChangesRequest.PrivacyModeStatus
     */
    const EditHistoryAppendChangesRequest_PrivacyModeStatus = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.EditHistoryAppendChangesRequest.PrivacyModeStatus", [{
      no: 0,
      name: "PRIVACY_MODE_STATUS_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "PRIVACY_MODE_STATUS_PRIVACY_ENABLED",
      localName: "PRIVACY_ENABLED"
    }, {
      no: 2,
      name: "PRIVACY_MODE_STATUS_IMPLICIT_NO_PRIVACY",
      localName: "IMPLICIT_NO_PRIVACY"
    }, {
      no: 3,
      name: "PRIVACY_MODE_STATUS_EXPLICIT_NO_PRIVACY",
      localName: "EXPLICIT_NO_PRIVACY"
    }]);

    /**
     * @generated from message aiserver.v1.EditHistoryAppendChangesResponse
     */
    const EditHistoryAppendChangesResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.EditHistoryAppendChangesResponse", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.CppEditHistoryStatusRequest
     */
    const CppEditHistoryStatusRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CppEditHistoryStatusRequest", []);

    /**
     * @generated from message aiserver.v1.CppEditHistoryStatusResponse
     */
    const CppEditHistoryStatusResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CppEditHistoryStatusResponse", () => [{
      no: 1,
      name: "on",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "only_if_explicit",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.StartingModel
     */
    const StartingModel = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StartingModel", () => [{
      no: 1,
      name: "relative_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "starting_contents",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "starting_model_version",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 4,
      name: "before_start_model_changes",
      kind: "message",
      T: ModelChange,
      repeated: true
    }, {
      no: 5,
      name: "client_version",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "client_commit",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 7,
      name: "model_uuid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 8,
      name: "session_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 9,
      name: "uri",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.BlockDiffPatch
     */
    const BlockDiffPatch = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BlockDiffPatch", () => [{
      no: 1,
      name: "start_model_window",
      kind: "message",
      T: BlockDiffPatch_ModelWindow
    }, {
      no: 3,
      name: "changes",
      kind: "message",
      T: BlockDiffPatch_Change,
      repeated: true
    }, {
      no: 4,
      name: "relative_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 7,
      name: "model_uuid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "start_from_change_index",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.BlockDiffPatch.Change
     */
    const BlockDiffPatch_Change = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BlockDiffPatch.Change", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "range",
      kind: "message",
      T: IRange
    }], {
      localName: "BlockDiffPatch_Change"
    });

    /**
     * @generated from message aiserver.v1.BlockDiffPatch.ModelWindow
     */
    const BlockDiffPatch_ModelWindow = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BlockDiffPatch.ModelWindow", () => [{
      no: 1,
      name: "lines",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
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
      localName: "BlockDiffPatch_ModelWindow"
    });

    /**
     *
     *
     * DEPRECATED
     *
     *
     *
     * @generated from message aiserver.v1.CppHistoryAppendEvent
     */
    const CppHistoryAppendEvent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CppHistoryAppendEvent", () => [{
      no: 1,
      name: "model_change",
      kind: "message",
      T: ModelChange,
      oneof: "event"
    }, {
      no: 2,
      name: "accept_event",
      kind: "message",
      T: CppAcceptEvent,
      oneof: "event"
    }, {
      no: 3,
      name: "reject_event",
      kind: "message",
      T: CppRejectEvent,
      oneof: "event"
    }, {
      no: 4,
      name: "manual_trigger_event",
      kind: "message",
      T: CppManualTriggerEvent,
      oneof: "event"
    }, {
      no: 10,
      name: "final_model_hash",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.CppManualTriggerEvent
     */
    const CppManualTriggerEvent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CppManualTriggerEvent", () => [{
      no: 2,
      name: "position",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_1__.CursorPosition
    }]);

    /**
     * @generated from message aiserver.v1.CppAcceptEvent
     */
    const CppAcceptEvent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CppAcceptEvent", () => [{
      no: 1,
      name: "cpp_suggestion",
      kind: "message",
      T: CppSuggestion
    }]);

    /**
     * @generated from message aiserver.v1.CppRejectEvent
     */
    const CppRejectEvent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CppRejectEvent", () => [{
      no: 1,
      name: "cpp_suggestion",
      kind: "message",
      T: CppSuggestion
    }]);

    /**
     * @generated from message aiserver.v1.CppSuggestion
     */
    const CppSuggestion = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CppSuggestion", () => [{
      no: 1,
      name: "suggestion_text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "range",
      kind: "message",
      T: IRange
    }, {
      no: 5,
      name: "seen",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 6,
      name: "editor_selection_before_peek",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_1__.SelectionWithOrientation
    }, {
      no: 7,
      name: "binding_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ModelWithHistory
     */
    const ModelWithHistory = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ModelWithHistory", () => [{
      no: 1,
      name: "changes",
      kind: "message",
      T: ModelChange,
      repeated: true
    }, {
      no: 2,
      name: "model_uuid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "starting_model",
      kind: "message",
      T: StartingModel
    }, {
      no: 4,
      name: "num_correct_changes",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 5,
      name: "num_unvalidated_changes",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 6,
      name: "num_incorrect_changes",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 7,
      name: "before_start_model_changes",
      kind: "message",
      T: ModelChange,
      repeated: true
    }, {
      no: 8,
      name: "starting_performance_now_timestamp",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.CppTimelineEvent
     */
    const CppTimelineEvent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CppTimelineEvent", () => [{
      no: 1,
      name: "timestamp",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */
    }, {
      no: 2,
      name: "event",
      kind: "message",
      T: CppSessionEvent,
      oneof: "v"
    }, {
      no: 3,
      name: "change",
      kind: "message",
      T: CppTimelineEvent_Change,
      oneof: "v"
    }]);

    /**
     * @generated from message aiserver.v1.CppTimelineEvent.Change
     */
    const CppTimelineEvent_Change = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CppTimelineEvent.Change", () => [{
      no: 1,
      name: "model_uuid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "change_index",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "change",
      kind: "message",
      T: ModelChange
    }, {
      no: 4,
      name: "status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(CppTimelineEvent_Change_Status)
    }], {
      localName: "CppTimelineEvent_Change"
    });

    /**
     * @generated from enum aiserver.v1.CppTimelineEvent.Change.Status
     */
    const CppTimelineEvent_Change_Status = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.CppTimelineEvent.Change.Status", [{
      no: 0,
      name: "STATUS_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "STATUS_CORRECT",
      localName: "CORRECT"
    }, {
      no: 2,
      name: "STATUS_UNVALIDATED",
      localName: "UNVALIDATED"
    }, {
      no: 3,
      name: "STATUS_INCORRECT",
      localName: "INCORRECT"
    }]);

    /**
     * @generated from message aiserver.v1.TerminalEvent
     */
    const TerminalEvent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TerminalEvent", () => [{
      no: 1,
      name: "uri",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "create",
      kind: "message",
      T: TerminalEvent_Create,
      oneof: "event"
    }, {
      no: 3,
      name: "exit",
      kind: "message",
      T: TerminalEvent_Exit,
      oneof: "event"
    }, {
      no: 4,
      name: "command_start",
      kind: "message",
      T: TerminalEvent_CommandStart,
      oneof: "event"
    }, {
      no: 5,
      name: "command_finish",
      kind: "message",
      T: TerminalEvent_CommandFinish,
      oneof: "event"
    }]);

    /**
     * @generated from message aiserver.v1.TerminalEvent.Create
     */
    const TerminalEvent_Create = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TerminalEvent.Create", () => [{
      no: 1,
      name: "is_remote",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }], {
      localName: "TerminalEvent_Create"
    });

    /**
     * @generated from message aiserver.v1.TerminalEvent.Exit
     */
    const TerminalEvent_Exit = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TerminalEvent.Exit", () => [{
      no: 1,
      name: "exit_code",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }], {
      localName: "TerminalEvent_Exit"
    });

    /**
     * @generated from message aiserver.v1.TerminalEvent.CommandStart
     */
    const TerminalEvent_CommandStart = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TerminalEvent.CommandStart", () => [{
      no: 1,
      name: "point_in_time_model",
      kind: "message",
      T: PointInTimeModel
    }, {
      no: 2,
      name: "cwd",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }], {
      localName: "TerminalEvent_CommandStart"
    });

    /**
     * @generated from message aiserver.v1.TerminalEvent.CommandFinish
     */
    const TerminalEvent_CommandFinish = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TerminalEvent.CommandFinish", () => [{
      no: 1,
      name: "point_in_time_model",
      kind: "message",
      T: PointInTimeModel
    }, {
      no: 2,
      name: "exit_code",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }], {
      localName: "TerminalEvent_CommandFinish"
    });

    /**
     * @generated from message aiserver.v1.BrowserEvent
     */
    const BrowserEvent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BrowserEvent", () => [{
      no: 1,
      name: "view_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "tab_created",
      kind: "message",
      T: BrowserEvent_TabCreated,
      oneof: "event"
    }, {
      no: 3,
      name: "tab_closed",
      kind: "message",
      T: BrowserEvent_TabClosed,
      oneof: "event"
    }, {
      no: 4,
      name: "navigation",
      kind: "message",
      T: BrowserEvent_Navigation,
      oneof: "event"
    }, {
      no: 5,
      name: "tool_action",
      kind: "message",
      T: BrowserEvent_ToolAction,
      oneof: "event"
    }]);

    /**
     * @generated from message aiserver.v1.BrowserEvent.TabCreated
     */
    const BrowserEvent_TabCreated = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BrowserEvent.TabCreated", [], {
      localName: "BrowserEvent_TabCreated"
    });

    /**
     * @generated from message aiserver.v1.BrowserEvent.TabClosed
     */
    const BrowserEvent_TabClosed = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BrowserEvent.TabClosed", [], {
      localName: "BrowserEvent_TabClosed"
    });

    /**
     * @generated from message aiserver.v1.BrowserEvent.Navigation
     */
    const BrowserEvent_Navigation = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BrowserEvent.Navigation", () => [{
      no: 1,
      name: "url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }], {
      localName: "BrowserEvent_Navigation"
    });

    /**
     * @generated from message aiserver.v1.BrowserEvent.ToolAction
     */
    const BrowserEvent_ToolAction = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BrowserEvent.ToolAction", () => [{
      no: 1,
      name: "tool_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "args_json",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "success",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 4,
      name: "post_snapshot_yaml",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "post_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "post_title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 7,
      name: "source",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(BrowserEvent_ToolAction_Source)
    }], {
      localName: "BrowserEvent_ToolAction"
    });

    /**
     * @generated from enum aiserver.v1.BrowserEvent.ToolAction.Source
     */
    const BrowserEvent_ToolAction_Source = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.BrowserEvent.ToolAction.Source", [{
      no: 0,
      name: "SOURCE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "SOURCE_MCP_TOOL",
      localName: "MCP_TOOL"
    }, {
      no: 2,
      name: "SOURCE_MANUAL_USER",
      localName: "MANUAL_USER"
    }]);

    /**
     * @generated from message aiserver.v1.NtpEvent
     */
    const NtpEvent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.NtpEvent", () => [{
      no: 1,
      name: "originate_timestamp",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */
    }, {
      no: 2,
      name: "receive_timestamp",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */
    }, {
      no: 3,
      name: "transmit_timestamp",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */
    }, {
      no: 4,
      name: "destination_timestamp",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */
    }]);

    /**
     * @generated from message aiserver.v1.RepoEvent
     */
    const RepoEvent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RepoEvent", () => [{
      no: 1,
      name: "repo_owner",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "repo_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "event_type",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(RepoEvent_Type)
    }]);

    /**
     * @generated from enum aiserver.v1.RepoEvent.Type
     */
    const RepoEvent_Type = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.RepoEvent.Type", [{
      no: 0,
      name: "TYPE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "TYPE_SYNCED",
      localName: "SYNCED"
    }, {
      no: 2,
      name: "TYPE_LOADING",
      localName: "LOADING"
    }, {
      no: 3,
      name: "TYPE_INDEXING_SETUP",
      localName: "INDEXING_SETUP"
    }, {
      no: 4,
      name: "TYPE_INDEXING_INIT_FROM_SIMILAR_CODEBASE",
      localName: "INDEXING_INIT_FROM_SIMILAR_CODEBASE"
    }, {
      no: 5,
      name: "TYPE_PAUSED",
      localName: "PAUSED"
    }, {
      no: 6,
      name: "TYPE_INDEXING",
      localName: "INDEXING"
    }, {
      no: 7,
      name: "TYPE_ERROR",
      localName: "ERROR"
    }, {
      no: 8,
      name: "TYPE_NOT_AUTO_INDEXING",
      localName: "NOT_AUTO_INDEXING"
    }, {
      no: 9,
      name: "TYPE_NOT_INDEXED",
      localName: "NOT_INDEXED"
    }]);

    /**
     * @generated from message aiserver.v1.GitEvent
     */
    const GitEvent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GitEvent", () => [{
      no: 1,
      name: "operation_type",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(GitEvent_OperationType)
    }, {
      no: 2,
      name: "repository_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "operation_success",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "branch_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "error_message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "is_default_branch",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 7,
      name: "default_branch_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 8,
      name: "commit_hash",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 9,
      name: "previous_commit_hash",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 10,
      name: "remote_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from enum aiserver.v1.GitEvent.OperationType
     */
    const GitEvent_OperationType = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.GitEvent.OperationType", [{
      no: 0,
      name: "OPERATION_TYPE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "OPERATION_TYPE_COMMIT",
      localName: "COMMIT"
    }, {
      no: 2,
      name: "OPERATION_TYPE_CHECKOUT",
      localName: "CHECKOUT"
    }, {
      no: 3,
      name: "OPERATION_TYPE_PULL",
      localName: "PULL"
    }, {
      no: 4,
      name: "OPERATION_TYPE_FETCH",
      localName: "FETCH"
    }, {
      no: 5,
      name: "OPERATION_TYPE_MERGE",
      localName: "MERGE"
    }, {
      no: 6,
      name: "OPERATION_TYPE_REBASE",
      localName: "REBASE"
    }, {
      no: 7,
      name: "OPERATION_TYPE_STASH",
      localName: "STASH"
    }, {
      no: 8,
      name: "OPERATION_TYPE_BRANCH",
      localName: "BRANCH"
    }, {
      no: 9,
      name: "OPERATION_TYPE_TAG",
      localName: "TAG"
    }]);

    /**
     * @generated from message aiserver.v1.WorktreeEvent
     */
    const WorktreeEvent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.WorktreeEvent", () => [{
      no: 1,
      name: "event_type",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(WorktreeEvent_EventType)
    }, {
      no: 2,
      name: "model_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "best_of_n_group_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "all_worktree_paths",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 5,
      name: "applied_worktree_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "worktree_composer_mappings",
      kind: "message",
      T: WorktreeEvent_WorktreeComposerMapping,
      repeated: true
    }, {
      no: 7,
      name: "background_agent_composer_mappings",
      kind: "message",
      T: WorktreeEvent_BackgroundAgentComposerMapping,
      repeated: true
    }, {
      no: 8,
      name: "applied_composer_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 9,
      name: "viewed_composer_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from enum aiserver.v1.WorktreeEvent.EventType
     */
    const WorktreeEvent_EventType = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.WorktreeEvent.EventType", [{
      no: 0,
      name: "EVENT_TYPE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "EVENT_TYPE_APPLY_TO_MAIN",
      localName: "APPLY_TO_MAIN"
    }, {
      no: 2,
      name: "EVENT_TYPE_UNDO_APPLY",
      localName: "UNDO_APPLY"
    }, {
      no: 3,
      name: "EVENT_TYPE_VIEW_SUBCOMPOSER",
      localName: "VIEW_SUBCOMPOSER"
    }]);

    /**
     * @generated from message aiserver.v1.WorktreeEvent.WorktreeComposerMapping
     */
    const WorktreeEvent_WorktreeComposerMapping = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.WorktreeEvent.WorktreeComposerMapping", () => [{
      no: 1,
      name: "worktree_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "composer_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "WorktreeEvent_WorktreeComposerMapping"
    });

    /**
     * @generated from message aiserver.v1.WorktreeEvent.BackgroundAgentComposerMapping
     */
    const WorktreeEvent_BackgroundAgentComposerMapping = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.WorktreeEvent.BackgroundAgentComposerMapping", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "composer_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "WorktreeEvent_BackgroundAgentComposerMapping"
    });

    /**
     * @generated from message aiserver.v1.ReviewChangesOpenedEvent
     */
    const ReviewChangesOpenedEvent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReviewChangesOpenedEvent", () => [{
      no: 1,
      name: "composer_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "best_of_n_group_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ToolCallEvent
     */
    const ToolCallEvent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ToolCallEvent", () => [{
      no: 1,
      name: "tool_call_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "request_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "tool_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);