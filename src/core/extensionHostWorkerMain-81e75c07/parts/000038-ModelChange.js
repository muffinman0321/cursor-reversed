ModelChange = proto3.makeMessageType("aiserver.v1.ModelChange", () => [{
    no: 1,
    name: "text",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "range",
    kind: "message",
    T: IRange
  }, {
    no: 3,
    name: "final_model_hash",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "model_version_immediately_after_this_change",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 5,
    name: "performance_now_timestamp",
    kind: "scalar",
    T: 1,
    opt: !0
  }, {
    no: 7,
    name: "is_undoing",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 8,
    name: "is_redoing",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 9,
    name: "model_is_attached_to_editor",
    kind: "scalar",
    T: 8
  }, {
    no: 10,
    name: "model_is_attached_to_the_active_editor",
    kind: "scalar",
    T: 8
  }, {
    no: 11,
    name: "cursor_selections",
    kind: "message",
    T: CursorSelection,
    repeated: !0
  }, {
    no: 12,
    name: "model_version_at_metadata_retrieval_time",
    kind: "scalar",
    T: 5
  }, {
    no: 13,
    name: "global_index",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 14,
    name: "performance_now_flush_time",
    kind: "scalar",
    T: 1,
    opt: !0
  }, {
    no: 15,
    name: "change_index",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 16,
    name: "flush_index",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 17,
    name: "global_index_v2",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  CurrentlyShownCppSuggestion = proto3.makeMessageType("aiserver.v1.CurrentlyShownCppSuggestion", () => [{
    no: 1,
    name: "suggestion_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "suggestion_text",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "model_version_when_the_change_is_first_indicated_to_the_user_but_not_shown_in_the_model",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "range_of_suggestion_in_current_model",
    kind: "message",
    T: IRange,
    opt: !0
  }, {
    no: 5,
    name: "original_text",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "binding_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  CppAcceptEventNew = proto3.makeMessageType("aiserver.v1.CppAcceptEventNew", () => [{
    no: 1,
    name: "cpp_suggestion",
    kind: "message",
    T: CurrentlyShownCppSuggestion
  }, {
    no: 7,
    name: "point_in_time_model",
    kind: "message",
    T: PointInTimeModel
  }]),
  RecoverableCppData = proto3.makeMessageType("aiserver.v1.RecoverableCppData", () => [{
    no: 1,
    name: "request_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "suggestion_text",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "suggestion_range",
    kind: "message",
    T: IRange
  }, {
    no: 4,
    name: "position",
    kind: "message",
    T: OneIndexedPosition
  }]),
  CppSuggestEvent = proto3.makeMessageType("aiserver.v1.CppSuggestEvent", () => [{
    no: 1,
    name: "cpp_suggestion",
    kind: "message",
    T: CurrentlyShownCppSuggestion
  }, {
    no: 2,
    name: "point_in_time_model",
    kind: "message",
    T: PointInTimeModel
  }, {
    no: 3,
    name: "recoverable_cpp_data",
    kind: "message",
    T: RecoverableCppData
  }]),
  CppTriggerEvent = proto3.makeMessageType("aiserver.v1.CppTriggerEvent", () => [{
    no: 1,
    name: "generation_uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "model_version",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "cursor_position",
    kind: "message",
    T: OneIndexedPosition
  }, {
    no: 4,
    name: "point_in_time_model",
    kind: "message",
    T: PointInTimeModel
  }, {
    no: 5,
    name: "source",
    kind: "enum",
    T: proto3.getEnumType(CppSource)
  }]),
  FinishedCppGenerationEvent = proto3.makeMessageType("aiserver.v1.FinishedCppGenerationEvent", () => [{
    no: 1,
    name: "point_in_time_model",
    kind: "message",
    T: PointInTimeModel
  }, {
    no: 2,
    name: "recoverable_cpp_data",
    kind: "message",
    T: RecoverableCppData
  }]),
  CppRejectEventNew = proto3.makeMessageType("aiserver.v1.CppRejectEventNew", () => [{
    no: 1,
    name: "cpp_suggestion",
    kind: "message",
    T: CurrentlyShownCppSuggestion
  }, {
    no: 7,
    name: "point_in_time_model",
    kind: "message",
    T: PointInTimeModel
  }]),
  Edit = proto3.makeMessageType("aiserver.v1.Edit", () => [{
    no: 1,
    name: "text",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "range",
    kind: "message",
    T: IRange
  }]),
  CppPartialAcceptEvent = proto3.makeMessageType("aiserver.v1.CppPartialAcceptEvent", () => [{
    no: 1,
    name: "cpp_suggestion",
    kind: "message",
    T: CurrentlyShownCppSuggestion
  }, {
    no: 2,
    name: "edit",
    kind: "message",
    T: Edit
  }, {
    no: 3,
    name: "point_in_time_model",
    kind: "message",
    T: PointInTimeModel
  }]),
  CursorPrediction = proto3.makeMessageType("aiserver.v1.CursorPrediction", () => [{
    no: 1,
    name: "request_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "prediction_id",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "line_number",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "source",
    kind: "enum",
    T: proto3.getEnumType(CursorPrediction_CursorPredictionSource)
  }, {
    no: 5,
    name: "binding_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  CursorPrediction_CursorPredictionSource = proto3.makeEnum("aiserver.v1.CursorPrediction.CursorPredictionSource", [{
    no: 0,
    name: "CURSOR_PREDICTION_SOURCE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "CURSOR_PREDICTION_SOURCE_ALWAYS_ON",
    localName: "ALWAYS_ON"
  }, {
    no: 2,
    name: "CURSOR_PREDICTION_SOURCE_ACCEPT",
    localName: "ACCEPT"
  }, {
    no: 3,
    name: "CURSOR_PREDICTION_SOURCE_UNDO",
    localName: "UNDO"
  }, {
    no: 4,
    name: "CURSOR_PREDICTION_SOURCE_EDITOR_CHANGE",
    localName: "EDITOR_CHANGE"
  }]),
  SuggestCursorPredictionEvent = proto3.makeMessageType("aiserver.v1.SuggestCursorPredictionEvent", () => [{
    no: 1,
    name: "cursor_prediction",
    kind: "message",
    T: CursorPrediction
  }, {
    no: 2,
    name: "point_in_time_model",
    kind: "message",
    T: PointInTimeModel
  }]),
  AcceptCursorPredictionEvent = proto3.makeMessageType("aiserver.v1.AcceptCursorPredictionEvent", () => [{
    no: 1,
    name: "cursor_prediction",
    kind: "message",
    T: CursorPrediction
  }, {
    no: 2,
    name: "point_in_time_model",
    kind: "message",
    T: PointInTimeModel
  }]),
  RejectCursorPredictionEvent = proto3.makeMessageType("aiserver.v1.RejectCursorPredictionEvent", () => [{
    no: 1,
    name: "cursor_prediction",
    kind: "message",
    T: CursorPrediction
  }, {
    no: 2,
    name: "point_in_time_model",
    kind: "message",
    T: PointInTimeModel
  }]),
  MaybeDefinedPointInTimeModel = proto3.makeMessageType("aiserver.v1.MaybeDefinedPointInTimeModel", () => [{
    no: 1,
    name: "model_uuid",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "model_version",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "relative_path",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "model_id",
    kind: "scalar",
    T: 9
  }]),
  PointInTimeModel = proto3.makeMessageType("aiserver.v1.PointInTimeModel", () => [{
    no: 1,
    name: "model_uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "model_version",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "relative_path",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "model_id",
    kind: "scalar",
    T: 9
  }]),
  CppManualTriggerEventNew = proto3.makeMessageType("aiserver.v1.CppManualTriggerEventNew", () => [{
    no: 1,
    name: "line_number_one_indexed",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "column_number_one_indexed",
    kind: "scalar",
    T: 5
  }, {
    no: 7,
    name: "point_in_time_model",
    kind: "message",
    T: PointInTimeModel
  }]),
  CppStoppedTrackingModelEvent = proto3.makeMessageType("aiserver.v1.CppStoppedTrackingModelEvent", () => [{
    no: 1,
    name: "model_uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "relative_path",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "reason",
    kind: "enum",
    T: proto3.getEnumType(CppStoppedTrackingModelEvent_StoppedTrackingModelReason)
  }]),
  CppStoppedTrackingModelEvent_StoppedTrackingModelReason = proto3.makeEnum("aiserver.v1.CppStoppedTrackingModelEvent.StoppedTrackingModelReason", [{
    no: 0,
    name: "STOPPED_TRACKING_MODEL_REASON_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "STOPPED_TRACKING_MODEL_REASON_FILE_TOO_BIG",
    localName: "FILE_TOO_BIG"
  }, {
    no: 2,
    name: "STOPPED_TRACKING_MODEL_REASON_FILE_DISPOSED",
    localName: "FILE_DISPOSED"
  }, {
    no: 3,
    name: "STOPPED_TRACKING_MODEL_REASON_CHANGE_TOO_BIG",
    localName: "CHANGE_TOO_BIG"
  }]),
  CppLinterErrorEvent = proto3.makeMessageType("aiserver.v1.CppLinterErrorEvent", () => [{
    no: 1,
    name: "point_in_time_model",
    kind: "message",
    T: PointInTimeModel
  }, {
    no: 2,
    name: "added_errors",
    kind: "message",
    T: LinterError,
    repeated: !0
  }, {
    no: 3,
    name: "removed_errors",
    kind: "message",
    T: LinterError,
    repeated: !0
  }, {
    no: 4,
    name: "errors",
    kind: "message",
    T: LinterError,
    repeated: !0
  }]),
  CppDebouncedCursorMovementEvent = proto3.makeMessageType("aiserver.v1.CppDebouncedCursorMovementEvent", () => [{
    no: 1,
    name: "point_in_time_model",
    kind: "message",
    T: PointInTimeModel
  }, {
    no: 2,
    name: "cursor_position",
    kind: "message",
    T: OneIndexedPosition
  }]),
  CppEditorChangedEvent = proto3.makeMessageType("aiserver.v1.CppEditorChangedEvent", () => [{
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
    repeated: !0
  }, {
    no: 4,
    name: "editor_id",
    kind: "scalar",
    T: 9
  }]),
  CppCopyEvent = proto3.makeMessageType("aiserver.v1.CppCopyEvent", () => [{
    no: 1,
    name: "clipboard_contents",
    kind: "scalar",
    T: 9
  }]),
  CppQuickActionCommand = proto3.makeMessageType("aiserver.v1.CppQuickActionCommand", () => [{
    no: 1,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "arguments",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  CppQuickAction = proto3.makeMessageType("aiserver.v1.CppQuickAction", () => [{
    no: 1,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "edits",
    kind: "message",
    T: CppQuickAction_Edit,
    repeated: !0
  }, {
    no: 3,
    name: "is_preferred",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 4,
    name: "command",
    kind: "message",
    T: CppQuickActionCommand
  }]),
  CppQuickAction_Edit = proto3.makeMessageType("aiserver.v1.CppQuickAction.Edit", () => [{
    no: 1,
    name: "text",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "range",
    kind: "message",
    T: IRange
  }], {
    localName: "CppQuickAction_Edit"
  }),
  CppChangeQuickActionEvent = proto3.makeMessageType("aiserver.v1.CppChangeQuickActionEvent", () => [{
    no: 1,
    name: "point_in_time_model",
    kind: "message",
    T: PointInTimeModel
  }, {
    no: 2,
    name: "added",
    kind: "message",
    T: CppQuickAction,
    repeated: !0
  }, {
    no: 3,
    name: "removed",
    kind: "message",
    T: CppQuickAction,
    repeated: !0
  }, {
    no: 4,
    name: "actions",
    kind: "message",
    T: CppQuickAction,
    repeated: !0
  }]),
  CppQuickActionFireEvent = proto3.makeMessageType("aiserver.v1.CppQuickActionFireEvent", () => [{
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
  }]),
  CmdKEvent = proto3.makeMessageType("aiserver.v1.CmdKEvent", () => [{
    no: 1,
    name: "point_in_time_model",
    kind: "message",
    T: PointInTimeModel
  }, {
    no: 2,
    name: "request_id",
    kind: "scalar",
    T: 9
  }, {
    no: 20,
    name: "prompt_bar_id",
    kind: "scalar",
    T: 9,
    opt: !0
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
  }]),
  CmdKEvent_SubmitPrompt = proto3.makeMessageType("aiserver.v1.CmdKEvent.SubmitPrompt", () => [{
    no: 1,
    name: "original_range",
    kind: "message",
    T: IRange
  }, {
    no: 2,
    name: "original_text",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "prompt",
    kind: "scalar",
    T: 9
  }], {
    localName: "CmdKEvent_SubmitPrompt"
  }),
  CmdKEvent_EndOfGeneration = proto3.makeMessageType("aiserver.v1.CmdKEvent.EndOfGeneration", [], {
    localName: "CmdKEvent_EndOfGeneration"
  }),
  CmdKEvent_InterruptGeneration = proto3.makeMessageType("aiserver.v1.CmdKEvent.InterruptGeneration", [], {
    localName: "CmdKEvent_InterruptGeneration"
  }),
  CmdKEvent_AcceptDiffs = proto3.makeMessageType("aiserver.v1.CmdKEvent.AcceptDiffs", [], {
    localName: "CmdKEvent_AcceptDiffs"
  }),
  CmdKEvent_RejectDiffs = proto3.makeMessageType("aiserver.v1.CmdKEvent.RejectDiffs", () => [{
    no: 1,
    name: "actor_request_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "silent",
    kind: "scalar",
    T: 8,
    opt: !0
  }], {
    localName: "CmdKEvent_RejectDiffs"
  }),
  CmdKEvent_AcceptPartialDiff = proto3.makeMessageType("aiserver.v1.CmdKEvent.AcceptPartialDiff", () => [{
    no: 1,
    name: "green_range",
    kind: "message",
    T: IRange
  }, {
    no: 2,
    name: "green_lines",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 3,
    name: "red_lines",
    kind: "scalar",
    T: 9,
    repeated: !0
  }], {
    localName: "CmdKEvent_AcceptPartialDiff"
  }),
  CmdKEvent_RejectPartialDiff = proto3.makeMessageType("aiserver.v1.CmdKEvent.RejectPartialDiff", () => [{
    no: 1,
    name: "green_range",
    kind: "message",
    T: IRange
  }, {
    no: 2,
    name: "green_lines",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 3,
    name: "red_lines",
    kind: "scalar",
    T: 9,
    repeated: !0
  }], {
    localName: "CmdKEvent_RejectPartialDiff"
  }),
  CmdKEvent_AfterReject = proto3.makeMessageType("aiserver.v1.CmdKEvent.AfterReject", [], {
    localName: "CmdKEvent_AfterReject"
  }),
  ChatEvent = proto3.makeMessageType("aiserver.v1.ChatEvent", () => [{
    no: 1,
    name: "request_id",
    kind: "scalar",
    T: 9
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
  }]),
  ChatEvent_SubmitPrompt = proto3.makeMessageType("aiserver.v1.ChatEvent.SubmitPrompt", () => [{
    no: 1,
    name: "prompt",
    kind: "scalar",
    T: 9
  }], {
    localName: "ChatEvent_SubmitPrompt"
  }),
  ChatEvent_EndOfAnyGeneration = proto3.makeMessageType("aiserver.v1.ChatEvent.EndOfAnyGeneration", [], {
    localName: "ChatEvent_EndOfAnyGeneration"
  }),
  ChatEvent_EndOfUninterruptedGeneration = proto3.makeMessageType("aiserver.v1.ChatEvent.EndOfUninterruptedGeneration", [], {
    localName: "ChatEvent_EndOfUninterruptedGeneration"
  }),
  BugBotLinterEvent = proto3.makeMessageType("aiserver.v1.BugBotLinterEvent", () => [{
    no: 1,
    name: "request_id",
    kind: "scalar",
    T: 9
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
  }]),
  BugBotLinterEvent_Started = proto3.makeMessageType("aiserver.v1.BugBotLinterEvent.Started", [], {
    localName: "BugBotLinterEvent_Started"
  }),
  BugBotLinterEvent_LintGenerated = proto3.makeMessageType("aiserver.v1.BugBotLinterEvent.LintGenerated", () => [{
    no: 1,
    name: "bug_report",
    kind: "message",
    T: BugReport
  }], {
    localName: "BugBotLinterEvent_LintGenerated"
  }),
  BugBotLinterEvent_LintDismissed = proto3.makeMessageType("aiserver.v1.BugBotLinterEvent.LintDismissed", () => [{
    no: 1,
    name: "bug_report_id",
    kind: "scalar",
    T: 9
  }], {
    localName: "BugBotLinterEvent_LintDismissed"
  }),
  BugBotLinterEvent_UserFeedback = proto3.makeMessageType("aiserver.v1.BugBotLinterEvent.UserFeedback", () => [{
    no: 1,
    name: "bug_report_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "feedback",
    kind: "scalar",
    T: 9
  }], {
    localName: "BugBotLinterEvent_UserFeedback"
  }),
  BugBotLinterEvent_ViewedReport = proto3.makeMessageType("aiserver.v1.BugBotLinterEvent.ViewedReport", () => [{
    no: 1,
    name: "bug_report_id",
    kind: "scalar",
    T: 9
  }], {
    localName: "BugBotLinterEvent_ViewedReport"
  }),
  BugBotLinterEvent_UnviewedReport = proto3.makeMessageType("aiserver.v1.BugBotLinterEvent.UnviewedReport", () => [{
    no: 1,
    name: "bug_report_id",
    kind: "scalar",
    T: 9
  }], {
    localName: "BugBotLinterEvent_UnviewedReport"
  }),
  BugBotLinterEvent_NotShownBecauseHeuristic = proto3.makeMessageType("aiserver.v1.BugBotLinterEvent.NotShownBecauseHeuristic", () => [{
    no: 1,
    name: "heuristic",
    kind: "enum",
    T: proto3.getEnumType(BugBotLinterEvent_NotShownBecauseHeuristic_Heuristic)
  }], {
    localName: "BugBotLinterEvent_NotShownBecauseHeuristic"
  }),
  BugBotLinterEvent_NotShownBecauseHeuristic_Heuristic = proto3.makeEnum("aiserver.v1.BugBotLinterEvent.NotShownBecauseHeuristic.Heuristic", [{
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
  }]),
  BugBotEvent = proto3.makeMessageType("aiserver.v1.BugBotEvent", () => [{
    no: 1,
    name: "request_id",
    kind: "scalar",
    T: 9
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
  }]),
  BugBotEvent_BackgroundIntervalInterruptedReason = proto3.makeEnum("aiserver.v1.BugBotEvent.BackgroundIntervalInterruptedReason", [{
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
  }]),
  BugBotEvent_Started = proto3.makeMessageType("aiserver.v1.BugBotEvent.Started", [], {
    localName: "BugBotEvent_Started"
  }),
  BugBotEvent_ReportsGenerated = proto3.makeMessageType("aiserver.v1.BugBotEvent.ReportsGenerated", () => [{
    no: 1,
    name: "bug_reports",
    kind: "message",
    T: BugReports
  }], {
    localName: "BugBotEvent_ReportsGenerated"
  }),
  BugBotEvent_PressedFixInComposer = proto3.makeMessageType("aiserver.v1.BugBotEvent.PressedFixInComposer", () => [{
    no: 1,
    name: "bug_report_id",
    kind: "scalar",
    T: 9
  }], {
    localName: "BugBotEvent_PressedFixInComposer"
  }),
  BugBotEvent_PressedAddToChat = proto3.makeMessageType("aiserver.v1.BugBotEvent.PressedAddToChat", () => [{
    no: 1,
    name: "bug_report_id",
    kind: "scalar",
    T: 9
  }], {
    localName: "BugBotEvent_PressedAddToChat"
  }),
  BugBotEvent_PressedOpenInEditor = proto3.makeMessageType("aiserver.v1.BugBotEvent.PressedOpenInEditor", () => [{
    no: 1,
    name: "bug_location",
    kind: "message",
    T: BugLocation
  }, {
    no: 2,
    name: "bug_report_id",
    kind: "scalar",
    T: 9
  }], {
    localName: "BugBotEvent_PressedOpenInEditor"
  }),
  BugBotEvent_ViewedReport = proto3.makeMessageType("aiserver.v1.BugBotEvent.ViewedReport", () => [{
    no: 1,
    name: "seconds_viewed",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "report_views",
    kind: "message",
    T: BugBotEvent_ViewedReport_ReportView,
    repeated: !0
  }], {
    localName: "BugBotEvent_ViewedReport"
  }),
  BugBotEvent_ViewedReport_ReportView = proto3.makeMessageType("aiserver.v1.BugBotEvent.ViewedReport.ReportView", () => [{
    no: 1,
    name: "bug_report_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "view_percentage",
    kind: "scalar",
    T: 1
  }, {
    no: 3,
    name: "text_percentage",
    kind: "scalar",
    T: 1
  }], {
    localName: "BugBotEvent_ViewedReport_ReportView"
  }),
  BugBotEvent_UserFeedback = proto3.makeMessageType("aiserver.v1.BugBotEvent.UserFeedback", () => [{
    no: 1,
    name: "bug_report_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "feedback",
    kind: "scalar",
    T: 9
  }], {
    localName: "BugBotEvent_UserFeedback"
  }),
  BugBotEvent_BackgroundIntervalStarted = proto3.makeMessageType("aiserver.v1.BugBotEvent.BackgroundIntervalStarted", [], {
    localName: "BugBotEvent_BackgroundIntervalStarted"
  }),
  BugBotEvent_BackgroundIntervalEnded = proto3.makeMessageType("aiserver.v1.BugBotEvent.BackgroundIntervalEnded", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }], {
    localName: "BugBotEvent_BackgroundIntervalEnded"
  }),
  BugBotEvent_BackgroundIntervalInterrupted = proto3.makeMessageType("aiserver.v1.BugBotEvent.BackgroundIntervalInterrupted", () => [{
    no: 1,
    name: "reason",
    kind: "enum",
    T: proto3.getEnumType(BugBotEvent_BackgroundIntervalInterruptedReason)
  }], {
    localName: "BugBotEvent_BackgroundIntervalInterrupted"
  }),
  BugBotEvent_BackgroundIntervalErrored = proto3.makeMessageType("aiserver.v1.BugBotEvent.BackgroundIntervalErrored", () => [{
    no: 1,
    name: "error_message",
    kind: "scalar",
    T: 9
  }], {
    localName: "BugBotEvent_BackgroundIntervalErrored"
  }),
  AiRequestEvent = proto3.makeMessageType("aiserver.v1.AiRequestEvent", () => [{
    no: 1,
    name: "request_type",
    kind: "enum",
    T: proto3.getEnumType(AiRequestEvent_RequestType)
  }, {
    no: 2,
    name: "request_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "source",
    kind: "enum",
    T: proto3.getEnumType(AiRequestEvent_Source)
  }]),
  AiRequestEvent_RequestType = proto3.makeEnum("aiserver.v1.AiRequestEvent.RequestType", [{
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
  }]),
  AiRequestEvent_Source = proto3.makeEnum("aiserver.v1.AiRequestEvent.Source", [{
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
  }]),
  ModelOpenedEvent = proto3.makeMessageType("aiserver.v1.ModelOpenedEvent", () => [{
    no: 1,
    name: "point_in_time_model",
    kind: "message",
    T: PointInTimeModel
  }, {
    no: 2,
    name: "maybe_defined_point_in_time_model",
    kind: "message",
    T: MaybeDefinedPointInTimeModel
  }]),
  BackgroundFilesEvent = proto3.makeMessageType("aiserver.v1.BackgroundFilesEvent", () => [{
    no: 2,
    name: "files",
    kind: "message",
    T: BackgroundFilesEvent_BackgroundFile,
    repeated: !0
  }]),
  BackgroundFilesEvent_BackgroundFile = proto3.makeMessageType("aiserver.v1.BackgroundFilesEvent.BackgroundFile", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "contents",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "hash",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "full_path",
    kind: "scalar",
    T: 9
  }], {
    localName: "BackgroundFilesEvent_BackgroundFile"
  }),
  ScrollEvent = proto3.makeMessageType("aiserver.v1.ScrollEvent", () => [{
    no: 1,
    name: "point_in_time_model",
    kind: "message",
    T: PointInTimeModel
  }, {
    no: 2,
    name: "visible_ranges",
    kind: "message",
    T: IRange,
    repeated: !0
  }, {
    no: 3,
    name: "editor_id",
    kind: "scalar",
    T: 9
  }]),
  EditorCloseEvent = proto3.makeMessageType("aiserver.v1.EditorCloseEvent", () => [{
    no: 1,
    name: "editor_id",
    kind: "scalar",
    T: 9
  }]),
  TabCloseEvent = proto3.makeMessageType("aiserver.v1.TabCloseEvent", () => [{
    no: 1,
    name: "point_in_time_model",
    kind: "message",
    T: MaybeDefinedPointInTimeModel
  }]),
  ModelAddedEvent = proto3.makeMessageType("aiserver.v1.ModelAddedEvent", () => [{
    no: 1,
    name: "point_in_time_model",
    kind: "message",
    T: MaybeDefinedPointInTimeModel
  }, {
    no: 2,
    name: "full_uri",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "model_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "uri_scheme",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "is_too_large_for_syncing",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "is_too_large_for_tokenization",
    kind: "scalar",
    T: 8
  }, {
    no: 7,
    name: "is_too_large_for_heap_operation",
    kind: "scalar",
    T: 8
  }]),
  AnythingQuickAccessItem = proto3.makeMessageType("aiserver.v1.AnythingQuickAccessItem", () => [{
    no: 1,
    name: "resource",
    kind: "message",
    T: AnythingQuickAccessItem_Resource,
    oneof: "item"
  }, {
    no: 2,
    name: "separator",
    kind: "scalar",
    T: 9,
    oneof: "item"
  }, {
    no: 3,
    name: "section",
    kind: "scalar",
    T: 9,
    oneof: "item"
  }]),
  AnythingQuickAccessItem_Resource = proto3.makeMessageType("aiserver.v1.AnythingQuickAccessItem.Resource", () => [{
    no: 1,
    name: "model",
    kind: "message",
    T: PointInTimeModel,
    opt: !0
  }, {
    no: 2,
    name: "range",
    kind: "message",
    T: IRange,
    opt: !0
  }, {
    no: 3,
    name: "uri",
    kind: "scalar",
    T: 9,
    opt: !0
  }], {
    localName: "AnythingQuickAccessItem_Resource"
  }),
  AnythingQuickAccessSelectionEvent = proto3.makeMessageType("aiserver.v1.AnythingQuickAccessSelectionEvent", () => [{
    no: 1,
    name: "query",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "items",
    kind: "message",
    T: AnythingQuickAccessItem,
    repeated: !0
  }, {
    no: 3,
    name: "selected_indices",
    kind: "scalar",
    T: 5,
    repeated: !0
  }]),
  LspSuggestionEvent = proto3.makeMessageType("aiserver.v1.LspSuggestionEvent", () => [{
    no: 1,
    name: "suggestions",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 2,
    name: "request_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "editor_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "point_in_time_model",
    kind: "message",
    T: PointInTimeModel
  }])