const CppDebouncedCursorMovementEvent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CppDebouncedCursorMovementEvent", () => [{
      no: 1,
      name: "point_in_time_model",
      kind: "message",
      T: PointInTimeModel
    }, {
      no: 2,
      name: "cursor_position",
      kind: "message",
      T: OneIndexedPosition
    }]);

    /**
     * @generated from message aiserver.v1.CppEditorChangedEvent
     */
    const CppEditorChangedEvent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CppEditorChangedEvent", () => [{
      no: 1,
      name: "point_in_time_model",
      kind: "message",
      T: PointInTimeModel
    }, {
      no: 2,
      name: "cursor_position",
      kind: "message",
      T: OneIndexedPosition
    }, {
      no: 3,
      name: "visible_ranges",
      kind: "message",
      T: IRange,
      repeated: true
    }, {
      no: 4,
      name: "editor_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.CppCopyEvent
     */
    const CppCopyEvent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CppCopyEvent", () => [{
      no: 1,
      name: "clipboard_contents",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.CppQuickActionCommand
     */
    const CppQuickActionCommand = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CppQuickActionCommand", () => [{
      no: 1,
      name: "title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "arguments",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.CppQuickAction
     */
    const CppQuickAction = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CppQuickAction", () => [{
      no: 1,
      name: "title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "edits",
      kind: "message",
      T: CppQuickAction_Edit,
      repeated: true
    }, {
      no: 3,
      name: "is_preferred",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 4,
      name: "command",
      kind: "message",
      T: CppQuickActionCommand
    }]);

    /**
     * @generated from message aiserver.v1.CppQuickAction.Edit
     */
    const CppQuickAction_Edit = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CppQuickAction.Edit", () => [{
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
      localName: "CppQuickAction_Edit"
    });

    /**
     * @generated from message aiserver.v1.CppChangeQuickActionEvent
     */
    const CppChangeQuickActionEvent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CppChangeQuickActionEvent", () => [{
      no: 1,
      name: "point_in_time_model",
      kind: "message",
      T: PointInTimeModel
    }, {
      no: 2,
      name: "added",
      kind: "message",
      T: CppQuickAction,
      repeated: true
    }, {
      no: 3,
      name: "removed",
      kind: "message",
      T: CppQuickAction,
      repeated: true
    }, {
      no: 4,
      name: "actions",
      kind: "message",
      T: CppQuickAction,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.CppQuickActionFireEvent
     */
    const CppQuickActionFireEvent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CppQuickActionFireEvent", () => [{
      no: 1,
      name: "point_in_time_model",
      kind: "message",
      T: PointInTimeModel
    }, {
      no: 2,
      name: "quick_action_command",
      kind: "message",
      T: CppQuickActionCommand,
      oneof: "action_identifier"
    }, {
      no: 3,
      name: "quick_action_event",
      kind: "message",
      T: CppQuickAction,
      oneof: "action_identifier"
    }]);

    /**
     * @generated from message aiserver.v1.CmdKEvent
     */
    const CmdKEvent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CmdKEvent", () => [{
      no: 1,
      name: "point_in_time_model",
      kind: "message",
      T: PointInTimeModel
    }, {
      no: 2,
      name: "request_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 20,
      name: "prompt_bar_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "submit_prompt",
      kind: "message",
      T: CmdKEvent_SubmitPrompt,
      oneof: "event_type"
    }, {
      no: 4,
      name: "end_of_generation",
      kind: "message",
      T: CmdKEvent_EndOfGeneration,
      oneof: "event_type"
    }, {
      no: 5,
      name: "interrupt_generation",
      kind: "message",
      T: CmdKEvent_InterruptGeneration,
      oneof: "event_type"
    }, {
      no: 6,
      name: "accept_all",
      kind: "message",
      T: CmdKEvent_AcceptDiffs,
      oneof: "event_type"
    }, {
      no: 7,
      name: "reject_all",
      kind: "message",
      T: CmdKEvent_RejectDiffs,
      oneof: "event_type"
    }, {
      no: 8,
      name: "reject_partial_diff",
      kind: "message",
      T: CmdKEvent_RejectPartialDiff,
      oneof: "event_type"
    }, {
      no: 9,
      name: "accept_partial_diff",
      kind: "message",
      T: CmdKEvent_AcceptPartialDiff,
      oneof: "event_type"
    }, {
      no: 10,
      name: "after_reject",
      kind: "message",
      T: CmdKEvent_AfterReject,
      oneof: "event_type"
    }]);

    /**
     * @generated from message aiserver.v1.CmdKEvent.SubmitPrompt
     */
    const CmdKEvent_SubmitPrompt = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CmdKEvent.SubmitPrompt", () => [{
      no: 1,
      name: "original_range",
      kind: "message",
      T: IRange
    }, {
      no: 2,
      name: "original_text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "prompt",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "CmdKEvent_SubmitPrompt"
    });

    /**
     * Recorded any time a generation ends
     *
     * @generated from message aiserver.v1.CmdKEvent.EndOfGeneration
     */
    const CmdKEvent_EndOfGeneration = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CmdKEvent.EndOfGeneration", [], {
      localName: "CmdKEvent_EndOfGeneration"
    });

    /**
     * Records the Interrupt Generation Event
     *
     * @generated from message aiserver.v1.CmdKEvent.InterruptGeneration
     */
    const CmdKEvent_InterruptGeneration = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CmdKEvent.InterruptGeneration", [], {
      localName: "CmdKEvent_InterruptGeneration"
    });

    /**
     * @generated from message aiserver.v1.CmdKEvent.AcceptDiffs
     */
    const CmdKEvent_AcceptDiffs = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CmdKEvent.AcceptDiffs", [], {
      localName: "CmdKEvent_AcceptDiffs"
    });

    /**
     * @generated from message aiserver.v1.CmdKEvent.RejectDiffs
     */
    const CmdKEvent_RejectDiffs = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CmdKEvent.RejectDiffs", () => [{
      no: 1,
      name: "actor_request_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 2,
      name: "silent",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }], {
      localName: "CmdKEvent_RejectDiffs"
    });

    /**
     * @generated from message aiserver.v1.CmdKEvent.AcceptPartialDiff
     */
    const CmdKEvent_AcceptPartialDiff = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CmdKEvent.AcceptPartialDiff", () => [{
      no: 1,
      name: "green_range",
      kind: "message",
      T: IRange
    }, {
      no: 2,
      name: "green_lines",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 3,
      name: "red_lines",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }], {
      localName: "CmdKEvent_AcceptPartialDiff"
    });

    /**
     * @generated from message aiserver.v1.CmdKEvent.RejectPartialDiff
     */
    const CmdKEvent_RejectPartialDiff = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CmdKEvent.RejectPartialDiff", () => [{
      no: 1,
      name: "green_range",
      kind: "message",
      T: IRange
    }, {
      no: 2,
      name: "green_lines",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 3,
      name: "red_lines",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }], {
      localName: "CmdKEvent_RejectPartialDiff"
    });

    /**
     * @generated from message aiserver.v1.CmdKEvent.AfterReject
     */
    const CmdKEvent_AfterReject = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CmdKEvent.AfterReject", [], {
      localName: "CmdKEvent_AfterReject"
    });

    /**
     * @generated from message aiserver.v1.ChatEvent
     */
    const ChatEvent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ChatEvent", () => [{
      no: 1,
      name: "request_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "submit_prompt",
      kind: "message",
      T: ChatEvent_SubmitPrompt,
      oneof: "event_type"
    }, {
      no: 3,
      name: "end_of_any_generation",
      kind: "message",
      T: ChatEvent_EndOfAnyGeneration,
      oneof: "event_type"
    }, {
      no: 4,
      name: "end_of_uninterrupted_generation",
      kind: "message",
      T: ChatEvent_EndOfUninterruptedGeneration,
      oneof: "event_type"
    }]);

    /**
     * @generated from message aiserver.v1.ChatEvent.SubmitPrompt
     */
    const ChatEvent_SubmitPrompt = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ChatEvent.SubmitPrompt", () => [{
      no: 1,
      name: "prompt",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "ChatEvent_SubmitPrompt"
    });

    /**
     * Recorded at the end of all generations
     *
     * @generated from message aiserver.v1.ChatEvent.EndOfAnyGeneration
     */
    const ChatEvent_EndOfAnyGeneration = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ChatEvent.EndOfAnyGeneration", [], {
      localName: "ChatEvent_EndOfAnyGeneration"
    });

    /**
     * Recorded additionally at the end of all finished generations
     *
     * @generated from message aiserver.v1.ChatEvent.EndOfUninterruptedGeneration
     */
    const ChatEvent_EndOfUninterruptedGeneration = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ChatEvent.EndOfUninterruptedGeneration", [], {
      localName: "ChatEvent_EndOfUninterruptedGeneration"
    });

    /**
     * @generated from message aiserver.v1.BugBotLinterEvent
     */
    const BugBotLinterEvent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BugBotLinterEvent", () => [{
      no: 1,
      name: "request_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "point_in_time_model",
      kind: "message",
      T: PointInTimeModel
    }, {
      no: 3,
      name: "lint_generated",
      kind: "message",
      T: BugBotLinterEvent_LintGenerated,
      oneof: "event_type"
    }, {
      no: 4,
      name: "lint_dismissed",
      kind: "message",
      T: BugBotLinterEvent_LintDismissed,
      oneof: "event_type"
    }, {
      no: 5,
      name: "user_feedback",
      kind: "message",
      T: BugBotLinterEvent_UserFeedback,
      oneof: "event_type"
    }, {
      no: 6,
      name: "viewed_report",
      kind: "message",
      T: BugBotLinterEvent_ViewedReport,
      oneof: "event_type"
    }, {
      no: 7,
      name: "unviewed_report",
      kind: "message",
      T: BugBotLinterEvent_UnviewedReport,
      oneof: "event_type"
    }, {
      no: 8,
      name: "started",
      kind: "message",
      T: BugBotLinterEvent_Started,
      oneof: "event_type"
    }, {
      no: 9,
      name: "not_shown_because_heuristic",
      kind: "message",
      T: BugBotLinterEvent_NotShownBecauseHeuristic,
      oneof: "event_type"
    }]);

    /**
     * @generated from message aiserver.v1.BugBotLinterEvent.Started
     */
    const BugBotLinterEvent_Started = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BugBotLinterEvent.Started", [], {
      localName: "BugBotLinterEvent_Started"
    });

    /**
     * @generated from message aiserver.v1.BugBotLinterEvent.LintGenerated
     */
    const BugBotLinterEvent_LintGenerated = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BugBotLinterEvent.LintGenerated", () => [{
      no: 1,
      name: "bug_report",
      kind: "message",
      T: _bugbot_pb_js__WEBPACK_IMPORTED_MODULE_5__.BugReport
    }], {
      localName: "BugBotLinterEvent_LintGenerated"
    });

    /**
     * @generated from message aiserver.v1.BugBotLinterEvent.LintDismissed
     */
    const BugBotLinterEvent_LintDismissed = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BugBotLinterEvent.LintDismissed", () => [{
      no: 1,
      name: "bug_report_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "BugBotLinterEvent_LintDismissed"
    });

    /**
     * @generated from message aiserver.v1.BugBotLinterEvent.UserFeedback
     */
    const BugBotLinterEvent_UserFeedback = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BugBotLinterEvent.UserFeedback", () => [{
      no: 1,
      name: "bug_report_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "feedback",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "BugBotLinterEvent_UserFeedback"
    });

    /**
     * @generated from message aiserver.v1.BugBotLinterEvent.ViewedReport
     */
    const BugBotLinterEvent_ViewedReport = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BugBotLinterEvent.ViewedReport", () => [{
      no: 1,
      name: "bug_report_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "BugBotLinterEvent_ViewedReport"
    });

    /**
     * @generated from message aiserver.v1.BugBotLinterEvent.UnviewedReport
     */
    const BugBotLinterEvent_UnviewedReport = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BugBotLinterEvent.UnviewedReport", () => [{
      no: 1,
      name: "bug_report_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "BugBotLinterEvent_UnviewedReport"
    });

    /**
     * @generated from message aiserver.v1.BugBotLinterEvent.NotShownBecauseHeuristic
     */
    const BugBotLinterEvent_NotShownBecauseHeuristic = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BugBotLinterEvent.NotShownBecauseHeuristic", () => [{
      no: 1,
      name: "heuristic",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(BugBotLinterEvent_NotShownBecauseHeuristic_Heuristic)
    }], {
      localName: "BugBotLinterEvent_NotShownBecauseHeuristic"
    });

    /**
     * @generated from enum aiserver.v1.BugBotLinterEvent.NotShownBecauseHeuristic.Heuristic
     */
    const BugBotLinterEvent_NotShownBecauseHeuristic_Heuristic = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.BugBotLinterEvent.NotShownBecauseHeuristic.Heuristic", [{
      no: 0,
      name: "HEURISTIC_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "HEURISTIC_LINT_OVERLAP",
      localName: "LINT_OVERLAP"
    }, {
      no: 2,
      name: "HEURISTIC_LINES_MISMATCH",
      localName: "LINES_MISMATCH"
    }]);

    /**
     * @generated from message aiserver.v1.BugBotEvent
     */
    const BugBotEvent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BugBotEvent", () => [{
      no: 1,
      name: "request_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "started",
      kind: "message",
      T: BugBotEvent_Started,
      oneof: "event_type"
    }, {
      no: 3,
      name: "reports_generated",
      kind: "message",
      T: BugBotEvent_ReportsGenerated,
      oneof: "event_type"
    }, {
      no: 4,
      name: "pressed_fix_in_composer",
      kind: "message",
      T: BugBotEvent_PressedFixInComposer,
      oneof: "event_type"
    }, {
      no: 5,
      name: "pressed_open_in_editor",
      kind: "message",
      T: BugBotEvent_PressedOpenInEditor,
      oneof: "event_type"
    }, {
      no: 6,
      name: "viewed_report",
      kind: "message",
      T: BugBotEvent_ViewedReport,
      oneof: "event_type"
    }, {
      no: 7,
      name: "user_feedback",
      kind: "message",
      T: BugBotEvent_UserFeedback,
      oneof: "event_type"
    }, {
      no: 8,
      name: "pressed_add_to_chat",
      kind: "message",
      T: BugBotEvent_PressedAddToChat,
      oneof: "event_type"
    }, {
      no: 9,
      name: "background_interval_started",
      kind: "message",
      T: BugBotEvent_BackgroundIntervalStarted,
      oneof: "event_type"
    }, {
      no: 10,
      name: "background_interval_ended",
      kind: "message",
      T: BugBotEvent_BackgroundIntervalEnded,
      oneof: "event_type"
    }, {
      no: 11,
      name: "background_interval_interrupted",
      kind: "message",
      T: BugBotEvent_BackgroundIntervalInterrupted,
      oneof: "event_type"
    }, {
      no: 12,
      name: "background_interval_errored",
      kind: "message",
      T: BugBotEvent_BackgroundIntervalErrored,
      oneof: "event_type"
    }]);

    /**
     * @generated from enum aiserver.v1.BugBotEvent.BackgroundIntervalInterruptedReason
     */
    const BugBotEvent_BackgroundIntervalInterruptedReason = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.BugBotEvent.BackgroundIntervalInterruptedReason", [{
      no: 0,
      name: "BACKGROUND_INTERVAL_INTERRUPTED_REASON_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "BACKGROUND_INTERVAL_INTERRUPTED_REASON_DISABLED",
      localName: "DISABLED"
    }, {
      no: 2,
      name: "BACKGROUND_INTERVAL_INTERRUPTED_REASON_TOO_RECENT",
      localName: "TOO_RECENT"
    }, {
      no: 3,
      name: "BACKGROUND_INTERVAL_INTERRUPTED_REASON_UNVIEWED_BUG_REPORTS",
      localName: "UNVIEWED_BUG_REPORTS"
    }, {
      no: 4,
      name: "BACKGROUND_INTERVAL_INTERRUPTED_REASON_NOT_IN_GIT_REPO",
      localName: "NOT_IN_GIT_REPO"
    }, {
      no: 5,
      name: "BACKGROUND_INTERVAL_INTERRUPTED_REASON_DEFAULT_BRANCH_IS_NOT_CURRENT_BRANCH",
      localName: "DEFAULT_BRANCH_IS_NOT_CURRENT_BRANCH"
    }, {
      no: 6,
      name: "BACKGROUND_INTERVAL_INTERRUPTED_REASON_NO_GIT_USER",
      localName: "NO_GIT_USER"
    }, {
      no: 7,
      name: "BACKGROUND_INTERVAL_INTERRUPTED_REASON_NO_LAST_COMMIT",
      localName: "NO_LAST_COMMIT"
    }, {
      no: 8,
      name: "BACKGROUND_INTERVAL_INTERRUPTED_REASON_LAST_COMMIT_NOT_MADE_BY_USER",
      localName: "LAST_COMMIT_NOT_MADE_BY_USER"
    }, {
      no: 9,
      name: "BACKGROUND_INTERVAL_INTERRUPTED_REASON_LAST_COMMIT_TOO_OLD",
      localName: "LAST_COMMIT_TOO_OLD"
    }, {
      no: 10,
      name: "BACKGROUND_INTERVAL_INTERRUPTED_REASON_DIFF_TOO_LONG",
      localName: "DIFF_TOO_LONG"
    }, {
      no: 11,
      name: "BACKGROUND_INTERVAL_INTERRUPTED_REASON_DIFF_TOO_SHORT",
      localName: "DIFF_TOO_SHORT"
    }, {
      no: 12,
      name: "BACKGROUND_INTERVAL_INTERRUPTED_REASON_TELEMETRY_UNHEALTHY",
      localName: "TELEMETRY_UNHEALTHY"
    }]);

    /**
     * @generated from message aiserver.v1.BugBotEvent.Started
     */
    const BugBotEvent_Started = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BugBotEvent.Started", [], {
      localName: "BugBotEvent_Started"
    });

    /**
     * @generated from message aiserver.v1.BugBotEvent.ReportsGenerated
     */
    const BugBotEvent_ReportsGenerated = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BugBotEvent.ReportsGenerated", () => [{
      no: 1,
      name: "bug_reports",
      kind: "message",
      T: _bugbot_pb_js__WEBPACK_IMPORTED_MODULE_5__.BugReports
    }], {
      localName: "BugBotEvent_ReportsGenerated"
    });

    /**
     * @generated from message aiserver.v1.BugBotEvent.PressedFixInComposer
     */
    const BugBotEvent_PressedFixInComposer = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BugBotEvent.PressedFixInComposer", () => [{
      no: 1,
      name: "bug_report_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "BugBotEvent_PressedFixInComposer"
    });

    /**
     * @generated from message aiserver.v1.BugBotEvent.PressedAddToChat
     */
    const BugBotEvent_PressedAddToChat = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BugBotEvent.PressedAddToChat", () => [{
      no: 1,
      name: "bug_report_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "BugBotEvent_PressedAddToChat"
    });

    /**
     * @generated from message aiserver.v1.BugBotEvent.PressedOpenInEditor
     */
    const BugBotEvent_PressedOpenInEditor = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BugBotEvent.PressedOpenInEditor", () => [{
      no: 1,
      name: "bug_location",
      kind: "message",
      T: _bugbot_pb_js__WEBPACK_IMPORTED_MODULE_5__.BugLocation
    }, {
      no: 2,
      name: "bug_report_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "BugBotEvent_PressedOpenInEditor"
    });

    /**
     * @generated from message aiserver.v1.BugBotEvent.ViewedReport
     */
    const BugBotEvent_ViewedReport = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BugBotEvent.ViewedReport", () => [{
      no: 1,
      name: "seconds_viewed",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "report_views",
      kind: "message",
      T: BugBotEvent_ViewedReport_ReportView,
      repeated: true
    }], {
      localName: "BugBotEvent_ViewedReport"
    });

    /**
     * @generated from message aiserver.v1.BugBotEvent.ViewedReport.ReportView
     */
    const BugBotEvent_ViewedReport_ReportView = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BugBotEvent.ViewedReport.ReportView", () => [{
      no: 1,
      name: "bug_report_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "view_percentage",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */
    }, {
      no: 3,
      name: "text_percentage",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */
    }], {
      localName: "BugBotEvent_ViewedReport_ReportView"
    });

    /**
     * @generated from message aiserver.v1.BugBotEvent.UserFeedback
     */
    const BugBotEvent_UserFeedback = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BugBotEvent.UserFeedback", () => [{
      no: 1,
      name: "bug_report_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "feedback",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "BugBotEvent_UserFeedback"
    });

    /**
     * @generated from message aiserver.v1.BugBotEvent.BackgroundIntervalStarted
     */
    const BugBotEvent_BackgroundIntervalStarted = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BugBotEvent.BackgroundIntervalStarted", [], {
      localName: "BugBotEvent_BackgroundIntervalStarted"
    });

    /**
     * @generated from message aiserver.v1.BugBotEvent.BackgroundIntervalEnded
     */
    const BugBotEvent_BackgroundIntervalEnded = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BugBotEvent.BackgroundIntervalEnded", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }], {
      localName: "BugBotEvent_BackgroundIntervalEnded"
    });

    /**
     * @generated from message aiserver.v1.BugBotEvent.BackgroundIntervalInterrupted
     */
    const BugBotEvent_BackgroundIntervalInterrupted = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BugBotEvent.BackgroundIntervalInterrupted", () => [{
      no: 1,
      name: "reason",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(BugBotEvent_BackgroundIntervalInterruptedReason)
    }], {
      localName: "BugBotEvent_BackgroundIntervalInterrupted"
    });

    /**
     * @generated from message aiserver.v1.BugBotEvent.BackgroundIntervalErrored
     */
    const BugBotEvent_BackgroundIntervalErrored = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BugBotEvent.BackgroundIntervalErrored", () => [{
      no: 1,
      name: "error_message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "BugBotEvent_BackgroundIntervalErrored"
    });

    /**
     * @generated from message aiserver.v1.AiRequestEvent
     */
    const AiRequestEvent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AiRequestEvent", () => [{
      no: 1,
      name: "request_type",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(AiRequestEvent_RequestType)
    }, {
      no: 2,
      name: "request_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "source",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(AiRequestEvent_Source)
    }]);

    /**
     * @generated from enum aiserver.v1.AiRequestEvent.RequestType
     */
    const AiRequestEvent_RequestType = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.AiRequestEvent.RequestType", [{
      no: 0,
      name: "REQUEST_TYPE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "REQUEST_TYPE_START",
      localName: "START"
    }, {
      no: 2,
      name: "REQUEST_TYPE_END",
      localName: "END"
    }]);

    /**
     * @generated from enum aiserver.v1.AiRequestEvent.Source
     */
    const AiRequestEvent_Source = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.AiRequestEvent.Source", [{
      no: 0,
      name: "SOURCE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "SOURCE_CHAT",
      localName: "CHAT"
    }, {
      no: 2,
      name: "SOURCE_CMDK",
      localName: "CMDK"
    }, {
      no: 3,
      name: "SOURCE_APPLY",
      localName: "APPLY"
    }, {
      no: 4,
      name: "SOURCE_COMPOSER",
      localName: "COMPOSER"
    }, {
      no: 5,
      name: "SOURCE_TASK",
      localName: "TASK"
    }, {
      no: 6,
      name: "SOURCE_CODE_INTERPRETER",
      localName: "CODE_INTERPRETER"
    }, {
      no: 7,
      name: "SOURCE_INTERPRETER_EXECUTION",
      localName: "INTERPRETER_EXECUTION"
    }, {
      no: 8,
      name: "SOURCE_BUGBOT",
      localName: "BUGBOT"
    }]);

    /**
     * @generated from message aiserver.v1.ModelOpenedEvent
     */
    const ModelOpenedEvent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ModelOpenedEvent", () => [{
      no: 1,
      name: "point_in_time_model",
      kind: "message",
      T: PointInTimeModel
    }, {
      no: 2,
      name: "maybe_defined_point_in_time_model",
      kind: "message",
      T: MaybeDefinedPointInTimeModel
    }]);

    /**
     * @generated from message aiserver.v1.BackgroundFilesEvent
     */
    const BackgroundFilesEvent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BackgroundFilesEvent", () => [{
      no: 2,
      name: "files",
      kind: "message",
      T: BackgroundFilesEvent_BackgroundFile,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.BackgroundFilesEvent.BackgroundFile
     */
    const BackgroundFilesEvent_BackgroundFile = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BackgroundFilesEvent.BackgroundFile", () => [{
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
      no: 3,
      name: "hash",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "full_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "BackgroundFilesEvent_BackgroundFile"
    });

    /**
     * @generated from message aiserver.v1.ScrollEvent
     */
    const ScrollEvent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ScrollEvent", () => [{
      no: 1,
      name: "point_in_time_model",
      kind: "message",
      T: PointInTimeModel
    }, {
      no: 2,
      name: "visible_ranges",
      kind: "message",
      T: IRange,
      repeated: true
    }, {
      no: 3,
      name: "editor_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.EditorCloseEvent
     */
    const EditorCloseEvent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.EditorCloseEvent", () => [{
      no: 1,
      name: "editor_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.TabCloseEvent
     */
    const TabCloseEvent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TabCloseEvent", () => [{
      no: 1,
      name: "point_in_time_model",
      kind: "message",
      T: MaybeDefinedPointInTimeModel
    }]);

    /**
     * @generated from message aiserver.v1.ModelAddedEvent
     */
    const ModelAddedEvent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ModelAddedEvent", () => [{
      no: 1,
      name: "point_in_time_model",
      kind: "message",
      T: MaybeDefinedPointInTimeModel
    }, {
      no: 2,
      name: "full_uri",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "model_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "uri_scheme",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "is_too_large_for_syncing",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 6,
      name: "is_too_large_for_tokenization",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 7,
      name: "is_too_large_for_heap_operation",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.AnythingQuickAccessItem
     */
    const AnythingQuickAccessItem = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AnythingQuickAccessItem", () => [{
      no: 1,
      name: "resource",
      kind: "message",
      T: AnythingQuickAccessItem_Resource,
      oneof: "item"
    }, {
      no: 2,
      name: "separator",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      oneof: "item"
    }, {
      no: 3,
      name: "section",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      oneof: "item"
    }]);

    /**
     * @generated from message aiserver.v1.AnythingQuickAccessItem.Resource
     */
    const AnythingQuickAccessItem_Resource = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AnythingQuickAccessItem.Resource", () => [{
      no: 1,
      name: "model",
      kind: "message",
      T: PointInTimeModel,
      opt: true
    }, {
      no: 2,
      name: "range",
      kind: "message",
      T: IRange,
      opt: true
    }, {
      no: 3,
      name: "uri",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }], {
      localName: "AnythingQuickAccessItem_Resource"
    });

    /**
     * @generated from message aiserver.v1.AnythingQuickAccessSelectionEvent
     */
    const AnythingQuickAccessSelectionEvent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AnythingQuickAccessSelectionEvent", () => [{
      no: 1,
      name: "query",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "items",
      kind: "message",
      T: AnythingQuickAccessItem,
      repeated: true
    }, {
      no: 3,
      name: "selected_indices",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.LspSuggestionEvent
     */
    const LspSuggestionEvent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.LspSuggestionEvent", () => [{
      no: 1,
      name: "suggestions",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 2,
      name: "request_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "editor_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "point_in_time_model",
      kind: "message",
      T: PointInTimeModel
    }]);