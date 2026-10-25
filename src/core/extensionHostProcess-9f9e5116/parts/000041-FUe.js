FUe = t.makeEnum("aiserver.v1.CppStoppedTrackingModelEvent.StoppedTrackingModelReason", [{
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
  qUe = t.makeMessageType("aiserver.v1.CppLinterErrorEvent", () => [{
    no: 1,
    name: "point_in_time_model",
    kind: "message",
    T: ca
  }, {
    no: 2,
    name: "added_errors",
    kind: "message",
    T: Or,
    repeated: !0
  }, {
    no: 3,
    name: "removed_errors",
    kind: "message",
    T: Or,
    repeated: !0
  }, {
    no: 4,
    name: "errors",
    kind: "message",
    T: Or,
    repeated: !0
  }]),
  HUe = t.makeMessageType("aiserver.v1.CppDebouncedCursorMovementEvent", () => [{
    no: 1,
    name: "point_in_time_model",
    kind: "message",
    T: ca
  }, {
    no: 2,
    name: "cursor_position",
    kind: "message",
    T: yS
  }]),
  VUe = t.makeMessageType("aiserver.v1.CppEditorChangedEvent", () => [{
    no: 1,
    name: "point_in_time_model",
    kind: "message",
    T: ca
  }, {
    no: 2,
    name: "cursor_position",
    kind: "message",
    T: yS
  }, {
    no: 3,
    name: "visible_ranges",
    kind: "message",
    T: pr,
    repeated: !0
  }, {
    no: 4,
    name: "editor_id",
    kind: "scalar",
    T: 9
  }]),
  WUe = t.makeMessageType("aiserver.v1.CppCopyEvent", () => [{
    no: 1,
    name: "clipboard_contents",
    kind: "scalar",
    T: 9
  }]),
  xH = t.makeMessageType("aiserver.v1.CppQuickActionCommand", () => [{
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
  IS = t.makeMessageType("aiserver.v1.CppQuickAction", () => [{
    no: 1,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "edits",
    kind: "message",
    T: KUe,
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
    T: xH
  }]),
  KUe = t.makeMessageType("aiserver.v1.CppQuickAction.Edit", () => [{
    no: 1,
    name: "text",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "range",
    kind: "message",
    T: pr
  }], {
    localName: "CppQuickAction_Edit"
  }),
  $Ue = t.makeMessageType("aiserver.v1.CppChangeQuickActionEvent", () => [{
    no: 1,
    name: "point_in_time_model",
    kind: "message",
    T: ca
  }, {
    no: 2,
    name: "added",
    kind: "message",
    T: IS,
    repeated: !0
  }, {
    no: 3,
    name: "removed",
    kind: "message",
    T: IS,
    repeated: !0
  }, {
    no: 4,
    name: "actions",
    kind: "message",
    T: IS,
    repeated: !0
  }]),
  zUe = t.makeMessageType("aiserver.v1.CppQuickActionFireEvent", () => [{
    no: 1,
    name: "point_in_time_model",
    kind: "message",
    T: ca
  }, {
    no: 2,
    name: "quick_action_command",
    kind: "message",
    T: xH,
    oneof: "action_identifier"
  }, {
    no: 3,
    name: "quick_action_event",
    kind: "message",
    T: IS,
    oneof: "action_identifier"
  }]),
  YUe = t.makeMessageType("aiserver.v1.CmdKEvent", () => [{
    no: 1,
    name: "point_in_time_model",
    kind: "message",
    T: ca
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
    T: jUe,
    oneof: "event_type"
  }, {
    no: 4,
    name: "end_of_generation",
    kind: "message",
    T: XUe,
    oneof: "event_type"
  }, {
    no: 5,
    name: "interrupt_generation",
    kind: "message",
    T: JUe,
    oneof: "event_type"
  }, {
    no: 6,
    name: "accept_all",
    kind: "message",
    T: QUe,
    oneof: "event_type"
  }, {
    no: 7,
    name: "reject_all",
    kind: "message",
    T: ZUe,
    oneof: "event_type"
  }, {
    no: 8,
    name: "reject_partial_diff",
    kind: "message",
    T: nwe,
    oneof: "event_type"
  }, {
    no: 9,
    name: "accept_partial_diff",
    kind: "message",
    T: ewe,
    oneof: "event_type"
  }, {
    no: 10,
    name: "after_reject",
    kind: "message",
    T: awe,
    oneof: "event_type"
  }]),
  jUe = t.makeMessageType("aiserver.v1.CmdKEvent.SubmitPrompt", () => [{
    no: 1,
    name: "original_range",
    kind: "message",
    T: pr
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
  XUe = t.makeMessageType("aiserver.v1.CmdKEvent.EndOfGeneration", [], {
    localName: "CmdKEvent_EndOfGeneration"
  }),
  JUe = t.makeMessageType("aiserver.v1.CmdKEvent.InterruptGeneration", [], {
    localName: "CmdKEvent_InterruptGeneration"
  }),
  QUe = t.makeMessageType("aiserver.v1.CmdKEvent.AcceptDiffs", [], {
    localName: "CmdKEvent_AcceptDiffs"
  }),
  ZUe = t.makeMessageType("aiserver.v1.CmdKEvent.RejectDiffs", () => [{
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
  ewe = t.makeMessageType("aiserver.v1.CmdKEvent.AcceptPartialDiff", () => [{
    no: 1,
    name: "green_range",
    kind: "message",
    T: pr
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
  nwe = t.makeMessageType("aiserver.v1.CmdKEvent.RejectPartialDiff", () => [{
    no: 1,
    name: "green_range",
    kind: "message",
    T: pr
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
  awe = t.makeMessageType("aiserver.v1.CmdKEvent.AfterReject", [], {
    localName: "CmdKEvent_AfterReject"
  }),
  twe = t.makeMessageType("aiserver.v1.ChatEvent", () => [{
    no: 1,
    name: "request_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "submit_prompt",
    kind: "message",
    T: rwe,
    oneof: "event_type"
  }, {
    no: 3,
    name: "end_of_any_generation",
    kind: "message",
    T: swe,
    oneof: "event_type"
  }, {
    no: 4,
    name: "end_of_uninterrupted_generation",
    kind: "message",
    T: owe,
    oneof: "event_type"
  }]),
  rwe = t.makeMessageType("aiserver.v1.ChatEvent.SubmitPrompt", () => [{
    no: 1,
    name: "prompt",
    kind: "scalar",
    T: 9
  }], {
    localName: "ChatEvent_SubmitPrompt"
  }),
  swe = t.makeMessageType("aiserver.v1.ChatEvent.EndOfAnyGeneration", [], {
    localName: "ChatEvent_EndOfAnyGeneration"
  }),
  owe = t.makeMessageType("aiserver.v1.ChatEvent.EndOfUninterruptedGeneration", [], {
    localName: "ChatEvent_EndOfUninterruptedGeneration"
  }),
  iwe = t.makeMessageType("aiserver.v1.BugBotLinterEvent", () => [{
    no: 1,
    name: "request_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "point_in_time_model",
    kind: "message",
    T: ca
  }, {
    no: 3,
    name: "lint_generated",
    kind: "message",
    T: mwe,
    oneof: "event_type"
  }, {
    no: 4,
    name: "lint_dismissed",
    kind: "message",
    T: cwe,
    oneof: "event_type"
  }, {
    no: 5,
    name: "user_feedback",
    kind: "message",
    T: dwe,
    oneof: "event_type"
  }, {
    no: 6,
    name: "viewed_report",
    kind: "message",
    T: uwe,
    oneof: "event_type"
  }, {
    no: 7,
    name: "unviewed_report",
    kind: "message",
    T: pwe,
    oneof: "event_type"
  }, {
    no: 8,
    name: "started",
    kind: "message",
    T: lwe,
    oneof: "event_type"
  }, {
    no: 9,
    name: "not_shown_because_heuristic",
    kind: "message",
    T: _we,
    oneof: "event_type"
  }]),
  lwe = t.makeMessageType("aiserver.v1.BugBotLinterEvent.Started", [], {
    localName: "BugBotLinterEvent_Started"
  }),
  mwe = t.makeMessageType("aiserver.v1.BugBotLinterEvent.LintGenerated", () => [{
    no: 1,
    name: "bug_report",
    kind: "message",
    T: mT
  }], {
    localName: "BugBotLinterEvent_LintGenerated"
  }),
  cwe = t.makeMessageType("aiserver.v1.BugBotLinterEvent.LintDismissed", () => [{
    no: 1,
    name: "bug_report_id",
    kind: "scalar",
    T: 9
  }], {
    localName: "BugBotLinterEvent_LintDismissed"
  }),
  dwe = t.makeMessageType("aiserver.v1.BugBotLinterEvent.UserFeedback", () => [{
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
  uwe = t.makeMessageType("aiserver.v1.BugBotLinterEvent.ViewedReport", () => [{
    no: 1,
    name: "bug_report_id",
    kind: "scalar",
    T: 9
  }], {
    localName: "BugBotLinterEvent_ViewedReport"
  }),
  pwe = t.makeMessageType("aiserver.v1.BugBotLinterEvent.UnviewedReport", () => [{
    no: 1,
    name: "bug_report_id",
    kind: "scalar",
    T: 9
  }], {
    localName: "BugBotLinterEvent_UnviewedReport"
  }),
  _we = t.makeMessageType("aiserver.v1.BugBotLinterEvent.NotShownBecauseHeuristic", () => [{
    no: 1,
    name: "heuristic",
    kind: "enum",
    T: t.getEnumType(Twe)
  }], {
    localName: "BugBotLinterEvent_NotShownBecauseHeuristic"
  }),
  Twe = t.makeEnum("aiserver.v1.BugBotLinterEvent.NotShownBecauseHeuristic.Heuristic", [{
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
  gwe = t.makeMessageType("aiserver.v1.BugBotEvent", () => [{
    no: 1,
    name: "request_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "started",
    kind: "message",
    T: vwe,
    oneof: "event_type"
  }, {
    no: 3,
    name: "reports_generated",
    kind: "message",
    T: hwe,
    oneof: "event_type"
  }, {
    no: 4,
    name: "pressed_fix_in_composer",
    kind: "message",
    T: fwe,
    oneof: "event_type"
  }, {
    no: 5,
    name: "pressed_open_in_editor",
    kind: "message",
    T: Rwe,
    oneof: "event_type"
  }, {
    no: 6,
    name: "viewed_report",
    kind: "message",
    T: Swe,
    oneof: "event_type"
  }, {
    no: 7,
    name: "user_feedback",
    kind: "message",
    T: Cwe,
    oneof: "event_type"
  }, {
    no: 8,
    name: "pressed_add_to_chat",
    kind: "message",
    T: Ewe,
    oneof: "event_type"
  }, {
    no: 9,
    name: "background_interval_started",
    kind: "message",
    T: Iwe,
    oneof: "event_type"
  }, {
    no: 10,
    name: "background_interval_ended",
    kind: "message",
    T: Awe,
    oneof: "event_type"
  }, {
    no: 11,
    name: "background_interval_interrupted",
    kind: "message",
    T: Nwe,
    oneof: "event_type"
  }, {
    no: 12,
    name: "background_interval_errored",
    kind: "message",
    T: Mwe,
    oneof: "event_type"
  }]),
  kwe = t.makeEnum("aiserver.v1.BugBotEvent.BackgroundIntervalInterruptedReason", [{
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
  vwe = t.makeMessageType("aiserver.v1.BugBotEvent.Started", [], {
    localName: "BugBotEvent_Started"
  }),
  hwe = t.makeMessageType("aiserver.v1.BugBotEvent.ReportsGenerated", () => [{
    no: 1,
    name: "bug_reports",
    kind: "message",
    T: OH
  }], {
    localName: "BugBotEvent_ReportsGenerated"
  }),
  fwe = t.makeMessageType("aiserver.v1.BugBotEvent.PressedFixInComposer", () => [{
    no: 1,
    name: "bug_report_id",
    kind: "scalar",
    T: 9
  }], {
    localName: "BugBotEvent_PressedFixInComposer"
  }),
  Ewe = t.makeMessageType("aiserver.v1.BugBotEvent.PressedAddToChat", () => [{
    no: 1,
    name: "bug_report_id",
    kind: "scalar",
    T: 9
  }], {
    localName: "BugBotEvent_PressedAddToChat"
  }),
  Rwe = t.makeMessageType("aiserver.v1.BugBotEvent.PressedOpenInEditor", () => [{
    no: 1,
    name: "bug_location",
    kind: "message",
    T: MH
  }, {
    no: 2,
    name: "bug_report_id",
    kind: "scalar",
    T: 9
  }], {
    localName: "BugBotEvent_PressedOpenInEditor"
  }),
  Swe = t.makeMessageType("aiserver.v1.BugBotEvent.ViewedReport", () => [{
    no: 1,
    name: "seconds_viewed",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "report_views",
    kind: "message",
    T: ywe,
    repeated: !0
  }], {
    localName: "BugBotEvent_ViewedReport"
  }),
  ywe = t.makeMessageType("aiserver.v1.BugBotEvent.ViewedReport.ReportView", () => [{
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
  Cwe = t.makeMessageType("aiserver.v1.BugBotEvent.UserFeedback", () => [{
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
  Iwe = t.makeMessageType("aiserver.v1.BugBotEvent.BackgroundIntervalStarted", [], {
    localName: "BugBotEvent_BackgroundIntervalStarted"
  }),
  Awe = t.makeMessageType("aiserver.v1.BugBotEvent.BackgroundIntervalEnded", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }], {
    localName: "BugBotEvent_BackgroundIntervalEnded"
  }),
  Nwe = t.makeMessageType("aiserver.v1.BugBotEvent.BackgroundIntervalInterrupted", () => [{
    no: 1,
    name: "reason",
    kind: "enum",
    T: t.getEnumType(kwe)
  }], {
    localName: "BugBotEvent_BackgroundIntervalInterrupted"
  }),
  Mwe = t.makeMessageType("aiserver.v1.BugBotEvent.BackgroundIntervalErrored", () => [{
    no: 1,
    name: "error_message",
    kind: "scalar",
    T: 9
  }], {
    localName: "BugBotEvent_BackgroundIntervalErrored"
  }),
  Owe = t.makeMessageType("aiserver.v1.AiRequestEvent", () => [{
    no: 1,
    name: "request_type",
    kind: "enum",
    T: t.getEnumType(Pwe)
  }, {
    no: 2,
    name: "request_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "source",
    kind: "enum",
    T: t.getEnumType(bwe)
  }]),
  Pwe = t.makeEnum("aiserver.v1.AiRequestEvent.RequestType", [{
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
  bwe = t.makeEnum("aiserver.v1.AiRequestEvent.Source", [{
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
  Dwe = t.makeMessageType("aiserver.v1.ModelOpenedEvent", () => [{
    no: 1,
    name: "point_in_time_model",
    kind: "message",
    T: ca
  }, {
    no: 2,
    name: "maybe_defined_point_in_time_model",
    kind: "message",
    T: Ub
  }]),
  Uwe = t.makeMessageType("aiserver.v1.BackgroundFilesEvent", () => [{
    no: 2,
    name: "files",
    kind: "message",
    T: wwe,
    repeated: !0
  }]),
  wwe = t.makeMessageType("aiserver.v1.BackgroundFilesEvent.BackgroundFile", () => [{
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
  Lwe = t.makeMessageType("aiserver.v1.ScrollEvent", () => [{
    no: 1,
    name: "point_in_time_model",
    kind: "message",
    T: ca
  }, {
    no: 2,
    name: "visible_ranges",
    kind: "message",
    T: pr,
    repeated: !0
  }, {
    no: 3,
    name: "editor_id",
    kind: "scalar",
    T: 9
  }]),
  Gwe = t.makeMessageType("aiserver.v1.EditorCloseEvent", () => [{
    no: 1,
    name: "editor_id",
    kind: "scalar",
    T: 9
  }]),
  xwe = t.makeMessageType("aiserver.v1.TabCloseEvent", () => [{
    no: 1,
    name: "point_in_time_model",
    kind: "message",
    T: Ub
  }]),
  Bwe = t.makeMessageType("aiserver.v1.ModelAddedEvent", () => [{
    no: 1,
    name: "point_in_time_model",
    kind: "message",
    T: Ub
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
  Fwe = t.makeMessageType("aiserver.v1.AnythingQuickAccessItem", () => [{
    no: 1,
    name: "resource",
    kind: "message",
    T: qwe,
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
  qwe = t.makeMessageType("aiserver.v1.AnythingQuickAccessItem.Resource", () => [{
    no: 1,
    name: "model",
    kind: "message",
    T: ca,
    opt: !0
  }, {
    no: 2,
    name: "range",
    kind: "message",
    T: pr,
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
  Hwe = t.makeMessageType("aiserver.v1.AnythingQuickAccessSelectionEvent", () => [{
    no: 1,
    name: "query",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "items",
    kind: "message",
    T: Fwe,
    repeated: !0
  }, {
    no: 3,
    name: "selected_indices",
    kind: "scalar",
    T: 5,
    repeated: !0
  }]),
  Vwe = t.makeMessageType("aiserver.v1.LspSuggestionEvent", () => [{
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
    T: ca
  }]),
  Wwe = t.makeMessageType("aiserver.v1.CppSessionEvent", () => [{
    no: 2,
    name: "accept_event",
    kind: "message",
    T: AUe,
    oneof: "event"
  }, {
    no: 3,
    name: "reject_event",
    kind: "message",
    T: PUe,
    oneof: "event"
  }, {
    no: 4,
    name: "manual_trigger_event",
    kind: "message",
    T: xUe,
    oneof: "event"
  }, {
    no: 6,
    name: "stopped_tracking_model_event",
    kind: "message",
    T: BUe,
    oneof: "event"
  }, {
    no: 7,
    name: "suggest_event",
    kind: "message",
    T: NUe,
    oneof: "event"
  }, {
    no: 8,
    name: "linter_error_event",
    kind: "message",
    T: qUe,
    oneof: "event"
  }, {
    no: 9,
    name: "debounced_cursor_movement_event",
    kind: "message",
    T: HUe,
    oneof: "event"
  }, {
    no: 10,
    name: "editor_changed_event",
    kind: "message",
    T: VUe,
    oneof: "event"
  }, {
    no: 11,
    name: "copy_event",
    kind: "message",
    T: WUe,
    oneof: "event"
  }, {
    no: 13,
    name: "quick_action_event",
    kind: "message",
    T: $Ue,
    oneof: "event"
  }, {
    no: 14,
    name: "quick_action_fire_event",
    kind: "message",
    T: zUe,
    oneof: "event"
  }, {
    no: 15,
    name: "model_opened_event",
    kind: "message",
    T: Dwe,
    oneof: "event"
  }, {
    no: 17,
    name: "cmd_k_event",
    kind: "message",
    T: YUe,
    oneof: "event"
  }, {
    no: 18,
    name: "chat_event",
    kind: "message",
    T: twe,
    oneof: "event"
  }, {
    no: 19,
    name: "ai_event",
    kind: "message",
    T: Owe,
    oneof: "event"
  }, {
    no: 21,
    name: "scroll_event",
    kind: "message",
    T: Lwe,
    oneof: "event"
  }, {
    no: 22,
    name: "editor_close_event",
    kind: "message",
    T: Gwe,
    oneof: "event"
  }, {
    no: 23,
    name: "tab_close_event",
    kind: "message",
    T: xwe,
    oneof: "event"
  }, {
    no: 33,
    name: "model_added_event",
    kind: "message",
    T: Bwe,
    oneof: "event"
  }, {
    no: 26,
    name: "partial_accept_event",
    kind: "message",
    T: DUe,
    oneof: "event"
  }, {
    no: 27,
    name: "accept_cursor_prediction_event",
    kind: "message",
    T: LUe,
    oneof: "event"
  }, {
    no: 28,
    name: "reject_cursor_prediction_event",
    kind: "message",
    T: GUe,
    oneof: "event"
  }, {
    no: 29,
    name: "suggest_cursor_prediction_event",
    kind: "message",
    T: wUe,
    oneof: "event"
  }, {
    no: 30,
    name: "cpp_trigger_event",
    kind: "message",
    T: MUe,
    oneof: "event"
  }, {
    no: 31,
    name: "finished_cpp_generation_event",
    kind: "message",
    T: OUe,
    oneof: "event"
  }, {
    no: 32,
    name: "bug_bot_event",
    kind: "message",
    T: gwe,
    oneof: "event"
  }, {
    no: 34,
    name: "bug_bot_linter_event",
    kind: "message",
    T: iwe,
    oneof: "event"
  }, {
    no: 35,
    name: "anything_quick_access_selection_event",
    kind: "message",
    T: Hwe,
    oneof: "event"
  }, {
    no: 36,
    name: "lsp_suggestion_event",
    kind: "message",
    T: Vwe,
    oneof: "event"
  }, {
    no: 37,
    name: "ntp_event",
    kind: "message",
    T: gLe,
    oneof: "event"
  }, {
    no: 38,
    name: "repo_event",
    kind: "message",
    T: kLe,
    oneof: "event"
  }, {
    no: 39,
    name: "git_event",
    kind: "message",
    T: hLe,
    oneof: "event"
  }, {
    no: 40,
    name: "tool_call_event",
    kind: "message",
    T: ILe,
    oneof: "event"
  }, {
    no: 46,
    name: "before_ai_edit_event",
    kind: "message",
    T: Kwe,
    oneof: "event"
  }, {
    no: 47,
    name: "search_event",
    kind: "message",
    T: MLe,
    oneof: "event"
  }, {
    no: 48,
    name: "terminal_event",
    kind: "message",
    T: sLe,
    oneof: "event"
  }, {
    no: 49,
    name: "worktree_event",
    kind: "message",
    T: ELe,
    oneof: "event"
  }, {
    no: 50,
    name: "review_changes_opened_event",
    kind: "message",
    T: CLe,
    oneof: "event"
  }, {
    no: 51,
    name: "browser_event",
    kind: "message",
    T: cLe,
    oneof: "event"
  }, {
    no: 16,
    name: "background_files_event",
    kind: "message",
    T: Uwe,
    oneof: "event"
  }, {
    no: 5,
    name: "performance_now_timestamp",
    kind: "scalar",
    T: 1
  }, {
    no: 25,
    name: "performance_time_origin",
    kind: "scalar",
    T: 1,
    opt: !0
  }, {
    no: 41,
    name: "global_index",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 42,
    name: "performance_now_flush_time",
    kind: "scalar",
    T: 1,
    opt: !0
  }, {
    no: 43,
    name: "event_index",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 44,
    name: "flush_index",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 45,
    name: "global_index_v2",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  Kwe = t.makeMessageType("aiserver.v1.BeforeAiEditEvent", () => [{
    no: 1,
    name: "point_in_time_model",
    kind: "message",
    T: ca,
    oneof: "model"
  }, {
    no: 5,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9,
    oneof: "model"
  }, {
    no: 2,
    name: "tool_call_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "request_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "tool_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  $we = t.makeMessageType("aiserver.v1.CppAppendRequest", () => [{
    no: 1,
    name: "changes",
    kind: "scalar",
    T: 12
  }]),
  zwe = t.makeMessageType("aiserver.v1.CppAppendResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  Ywe = t.makeMessageType("aiserver.v1.EditHistoryAppendChangesRequest", () => [{
    no: 1,
    name: "session_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "model_uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "starting_model_value",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 10,
    name: "starting_model_version",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 5,
    name: "relative_path",
    kind: "scalar",
    T: 9
  }, {
    no: 14,
    name: "uri",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "client_version",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "client_commit",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "changes",
    kind: "message",
    T: LH,
    repeated: !0
  }, {
    no: 9,
    name: "session_events",
    kind: "message",
    T: Wwe,
    repeated: !0
  }, {
    no: 11,
    name: "model_changes_may_be_out_of_order",
    kind: "scalar",
    T: 8
  }, {
    no: 12,
    name: "privacy_mode_status",
    kind: "enum",
    T: t.getEnumType(jwe)
  }, {
    no: 7,
    name: "events",
    kind: "message",
    T: nLe,
    repeated: !0
  }, {
    no: 13,
    name: "time_origin",
    kind: "scalar",
    T: 2
  }]),
  jwe = t.makeEnum("aiserver.v1.EditHistoryAppendChangesRequest.PrivacyModeStatus", [{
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
  }]),
  Xwe = t.makeMessageType("aiserver.v1.EditHistoryAppendChangesResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  Jwe = t.makeMessageType("aiserver.v1.CppEditHistoryStatusRequest", []),
  Qwe = t.makeMessageType("aiserver.v1.CppEditHistoryStatusResponse", () => [{
    no: 1,
    name: "on",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "only_if_explicit",
    kind: "scalar",
    T: 8
  }]),
  wb = t.makeMessageType("aiserver.v1.BlockDiffPatch", () => [{
    no: 1,
    name: "start_model_window",
    kind: "message",
    T: eLe
  }, {
    no: 3,
    name: "changes",
    kind: "message",
    T: Zwe,
    repeated: !0
  }, {
    no: 4,
    name: "relative_path",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "model_uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "start_from_change_index",
    kind: "scalar",
    T: 5
  }]),
  Zwe = t.makeMessageType("aiserver.v1.BlockDiffPatch.Change", () => [{
    no: 1,
    name: "text",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "range",
    kind: "message",
    T: pr
  }], {
    localName: "BlockDiffPatch_Change"
  }),
  eLe = t.makeMessageType("aiserver.v1.BlockDiffPatch.ModelWindow", () => [{
    no: 1,
    name: "lines",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 2,
    name: "start_line_number",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "end_line_number",
    kind: "scalar",
    T: 5
  }], {
    localName: "BlockDiffPatch_ModelWindow"
  }),
  nLe = t.makeMessageType("aiserver.v1.CppHistoryAppendEvent", () => [{
    no: 1,
    name: "model_change",
    kind: "message",
    T: LH,
    oneof: "event"
  }, {
    no: 2,
    name: "accept_event",
    kind: "message",
    T: tLe,
    oneof: "event"
  }, {
    no: 3,
    name: "reject_event",
    kind: "message",
    T: rLe,
    oneof: "event"
  }, {
    no: 4,
    name: "manual_trigger_event",
    kind: "message",
    T: aLe,
    oneof: "event"
  }, {
    no: 10,
    name: "final_model_hash",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  aLe = t.makeMessageType("aiserver.v1.CppManualTriggerEvent", () => [{
    no: 2,
    name: "position",
    kind: "message",
    T: Em
  }]),
  tLe = t.makeMessageType("aiserver.v1.CppAcceptEvent", () => [{
    no: 1,
    name: "cpp_suggestion",
    kind: "message",
    T: BH
  }]),
  rLe = t.makeMessageType("aiserver.v1.CppRejectEvent", () => [{
    no: 1,
    name: "cpp_suggestion",
    kind: "message",
    T: BH
  }]),
  BH = t.makeMessageType("aiserver.v1.CppSuggestion", () => [{
    no: 1,
    name: "suggestion_text",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "range",
    kind: "message",
    T: pr
  }, {
    no: 5,
    name: "seen",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "editor_selection_before_peek",
    kind: "message",
    T: TPe
  }, {
    no: 7,
    name: "binding_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  sLe = t.makeMessageType("aiserver.v1.TerminalEvent", () => [{
    no: 1,
    name: "uri",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "create",
    kind: "message",
    T: oLe,
    oneof: "event"
  }, {
    no: 3,
    name: "exit",
    kind: "message",
    T: iLe,
    oneof: "event"
  }, {
    no: 4,
    name: "command_start",
    kind: "message",
    T: lLe,
    oneof: "event"
  }, {
    no: 5,
    name: "command_finish",
    kind: "message",
    T: mLe,
    oneof: "event"
  }]),
  oLe = t.makeMessageType("aiserver.v1.TerminalEvent.Create", () => [{
    no: 1,
    name: "is_remote",
    kind: "scalar",
    T: 8
  }], {
    localName: "TerminalEvent_Create"
  }),
  iLe = t.makeMessageType("aiserver.v1.TerminalEvent.Exit", () => [{
    no: 1,
    name: "exit_code",
    kind: "scalar",
    T: 5,
    opt: !0
  }], {
    localName: "TerminalEvent_Exit"
  }),
  lLe = t.makeMessageType("aiserver.v1.TerminalEvent.CommandStart", () => [{
    no: 1,
    name: "point_in_time_model",
    kind: "message",
    T: ca
  }, {
    no: 2,
    name: "cwd",
    kind: "scalar",
    T: 9,
    opt: !0
  }], {
    localName: "TerminalEvent_CommandStart"
  }),
  mLe = t.makeMessageType("aiserver.v1.TerminalEvent.CommandFinish", () => [{
    no: 1,
    name: "point_in_time_model",
    kind: "message",
    T: ca
  }, {
    no: 2,
    name: "exit_code",
    kind: "scalar",
    T: 5,
    opt: !0
  }], {
    localName: "TerminalEvent_CommandFinish"
  }),
  cLe = t.makeMessageType("aiserver.v1.BrowserEvent", () => [{
    no: 1,
    name: "view_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "tab_created",
    kind: "message",
    T: dLe,
    oneof: "event"
  }, {
    no: 3,
    name: "tab_closed",
    kind: "message",
    T: uLe,
    oneof: "event"
  }, {
    no: 4,
    name: "navigation",
    kind: "message",
    T: pLe,
    oneof: "event"
  }, {
    no: 5,
    name: "tool_action",
    kind: "message",
    T: _Le,
    oneof: "event"
  }]),
  dLe = t.makeMessageType("aiserver.v1.BrowserEvent.TabCreated", [], {
    localName: "BrowserEvent_TabCreated"
  }),
  uLe = t.makeMessageType("aiserver.v1.BrowserEvent.TabClosed", [], {
    localName: "BrowserEvent_TabClosed"
  }),
  pLe = t.makeMessageType("aiserver.v1.BrowserEvent.Navigation", () => [{
    no: 1,
    name: "url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "title",
    kind: "scalar",
    T: 9,
    opt: !0
  }], {
    localName: "BrowserEvent_Navigation"
  }),
  _Le = t.makeMessageType("aiserver.v1.BrowserEvent.ToolAction", () => [{
    no: 1,
    name: "tool_name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "args_json",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "success",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 4,
    name: "post_snapshot_yaml",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "post_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "post_title",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "source",
    kind: "enum",
    T: t.getEnumType(TLe)
  }], {
    localName: "BrowserEvent_ToolAction"
  }),
  TLe = t.makeEnum("aiserver.v1.BrowserEvent.ToolAction.Source", [{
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
  }]),
  gLe = t.makeMessageType("aiserver.v1.NtpEvent", () => [{
    no: 1,
    name: "originate_timestamp",
    kind: "scalar",
    T: 1
  }, {
    no: 2,
    name: "receive_timestamp",
    kind: "scalar",
    T: 1
  }, {
    no: 3,
    name: "transmit_timestamp",
    kind: "scalar",
    T: 1
  }, {
    no: 4,
    name: "destination_timestamp",
    kind: "scalar",
    T: 1
  }]),
  kLe = t.makeMessageType("aiserver.v1.RepoEvent", () => [{
    no: 1,
    name: "repo_owner",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "repo_name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "event_type",
    kind: "enum",
    T: t.getEnumType(vLe)
  }]),
  vLe = t.makeEnum("aiserver.v1.RepoEvent.Type", [{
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
  }])