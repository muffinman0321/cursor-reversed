fD = Uu.makeMessageType("aiserver.v1.CmdKEvent.InterruptGeneration", [], {
        localName: "CmdKEvent_InterruptGeneration"
      }),
      hD = Uu.makeMessageType("aiserver.v1.CmdKEvent.AcceptDiffs", [], {
        localName: "CmdKEvent_AcceptDiffs"
      }),
      vD = Uu.makeMessageType("aiserver.v1.CmdKEvent.RejectDiffs", () => [{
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
      yD = Uu.makeMessageType("aiserver.v1.CmdKEvent.AcceptPartialDiff", () => [{
        no: 1,
        name: "green_range",
        kind: "message",
        T: FA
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
      ED = Uu.makeMessageType("aiserver.v1.CmdKEvent.RejectPartialDiff", () => [{
        no: 1,
        name: "green_range",
        kind: "message",
        T: FA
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
      SD = Uu.makeMessageType("aiserver.v1.CmdKEvent.AfterReject", [], {
        localName: "CmdKEvent_AfterReject"
      }),
      ND = Uu.makeMessageType("aiserver.v1.ChatEvent", () => [{
        no: 1,
        name: "request_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "submit_prompt",
        kind: "message",
        T: ID,
        oneof: "event_type"
      }, {
        no: 3,
        name: "end_of_any_generation",
        kind: "message",
        T: RD,
        oneof: "event_type"
      }, {
        no: 4,
        name: "end_of_uninterrupted_generation",
        kind: "message",
        T: wD,
        oneof: "event_type"
      }]),
      ID = Uu.makeMessageType("aiserver.v1.ChatEvent.SubmitPrompt", () => [{
        no: 1,
        name: "prompt",
        kind: "scalar",
        T: 9
      }], {
        localName: "ChatEvent_SubmitPrompt"
      }),
      RD = Uu.makeMessageType("aiserver.v1.ChatEvent.EndOfAnyGeneration", [], {
        localName: "ChatEvent_EndOfAnyGeneration"
      }),
      wD = Uu.makeMessageType("aiserver.v1.ChatEvent.EndOfUninterruptedGeneration", [], {
        localName: "ChatEvent_EndOfUninterruptedGeneration"
      }),
      bD = Uu.makeMessageType("aiserver.v1.BugBotLinterEvent", () => [{
        no: 1,
        name: "request_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "point_in_time_model",
        kind: "message",
        T: aD
      }, {
        no: 3,
        name: "lint_generated",
        kind: "message",
        T: OD,
        oneof: "event_type"
      }, {
        no: 4,
        name: "lint_dismissed",
        kind: "message",
        T: MD,
        oneof: "event_type"
      }, {
        no: 5,
        name: "user_feedback",
        kind: "message",
        T: PD,
        oneof: "event_type"
      }, {
        no: 6,
        name: "viewed_report",
        kind: "message",
        T: AD,
        oneof: "event_type"
      }, {
        no: 7,
        name: "unviewed_report",
        kind: "message",
        T: DD,
        oneof: "event_type"
      }, {
        no: 8,
        name: "started",
        kind: "message",
        T: CD,
        oneof: "event_type"
      }, {
        no: 9,
        name: "not_shown_because_heuristic",
        kind: "message",
        T: xD,
        oneof: "event_type"
      }]),
      CD = Uu.makeMessageType("aiserver.v1.BugBotLinterEvent.Started", [], {
        localName: "BugBotLinterEvent_Started"
      }),
      OD = Uu.makeMessageType("aiserver.v1.BugBotLinterEvent.LintGenerated", () => [{
        no: 1,
        name: "bug_report",
        kind: "message",
        T: qO
      }], {
        localName: "BugBotLinterEvent_LintGenerated"
      }),
      MD = Uu.makeMessageType("aiserver.v1.BugBotLinterEvent.LintDismissed", () => [{
        no: 1,
        name: "bug_report_id",
        kind: "scalar",
        T: 9
      }], {
        localName: "BugBotLinterEvent_LintDismissed"
      }),
      PD = Uu.makeMessageType("aiserver.v1.BugBotLinterEvent.UserFeedback", () => [{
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
      AD = Uu.makeMessageType("aiserver.v1.BugBotLinterEvent.ViewedReport", () => [{
        no: 1,
        name: "bug_report_id",
        kind: "scalar",
        T: 9
      }], {
        localName: "BugBotLinterEvent_ViewedReport"
      }),
      DD = Uu.makeMessageType("aiserver.v1.BugBotLinterEvent.UnviewedReport", () => [{
        no: 1,
        name: "bug_report_id",
        kind: "scalar",
        T: 9
      }], {
        localName: "BugBotLinterEvent_UnviewedReport"
      }),
      xD = Uu.makeMessageType("aiserver.v1.BugBotLinterEvent.NotShownBecauseHeuristic", () => [{
        no: 1,
        name: "heuristic",
        kind: "enum",
        T: Uu.getEnumType(UD)
      }], {
        localName: "BugBotLinterEvent_NotShownBecauseHeuristic"
      }),
      UD = Uu.makeEnum("aiserver.v1.BugBotLinterEvent.NotShownBecauseHeuristic.Heuristic", [{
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
      FD = Uu.makeMessageType("aiserver.v1.BugBotEvent", () => [{
        no: 1,
        name: "request_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "started",
        kind: "message",
        T: BD,
        oneof: "event_type"
      }, {
        no: 3,
        name: "reports_generated",
        kind: "message",
        T: GD,
        oneof: "event_type"
      }, {
        no: 4,
        name: "pressed_fix_in_composer",
        kind: "message",
        T: qD,
        oneof: "event_type"
      }, {
        no: 5,
        name: "pressed_open_in_editor",
        kind: "message",
        T: $D,
        oneof: "event_type"
      }, {
        no: 6,
        name: "viewed_report",
        kind: "message",
        T: YD,
        oneof: "event_type"
      }, {
        no: 7,
        name: "user_feedback",
        kind: "message",
        T: JD,
        oneof: "event_type"
      }, {
        no: 8,
        name: "pressed_add_to_chat",
        kind: "message",
        T: jD,
        oneof: "event_type"
      }, {
        no: 9,
        name: "background_interval_started",
        kind: "message",
        T: KD,
        oneof: "event_type"
      }, {
        no: 10,
        name: "background_interval_ended",
        kind: "message",
        T: WD,
        oneof: "event_type"
      }, {
        no: 11,
        name: "background_interval_interrupted",
        kind: "message",
        T: HD,
        oneof: "event_type"
      }, {
        no: 12,
        name: "background_interval_errored",
        kind: "message",
        T: zD,
        oneof: "event_type"
      }]),
      LD = Uu.makeEnum("aiserver.v1.BugBotEvent.BackgroundIntervalInterruptedReason", [{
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
      BD = Uu.makeMessageType("aiserver.v1.BugBotEvent.Started", [], {
        localName: "BugBotEvent_Started"
      }),
      GD = Uu.makeMessageType("aiserver.v1.BugBotEvent.ReportsGenerated", () => [{
        no: 1,
        name: "bug_reports",
        kind: "message",
        T: jO
      }], {
        localName: "BugBotEvent_ReportsGenerated"
      }),
      qD = Uu.makeMessageType("aiserver.v1.BugBotEvent.PressedFixInComposer", () => [{
        no: 1,
        name: "bug_report_id",
        kind: "scalar",
        T: 9
      }], {
        localName: "BugBotEvent_PressedFixInComposer"
      }),
      jD = Uu.makeMessageType("aiserver.v1.BugBotEvent.PressedAddToChat", () => [{
        no: 1,
        name: "bug_report_id",
        kind: "scalar",
        T: 9
      }], {
        localName: "BugBotEvent_PressedAddToChat"
      }),
      $D = Uu.makeMessageType("aiserver.v1.BugBotEvent.PressedOpenInEditor", () => [{
        no: 1,
        name: "bug_location",
        kind: "message",
        T: GO
      }, {
        no: 2,
        name: "bug_report_id",
        kind: "scalar",
        T: 9
      }], {
        localName: "BugBotEvent_PressedOpenInEditor"
      }),
      YD = Uu.makeMessageType("aiserver.v1.BugBotEvent.ViewedReport", () => [{
        no: 1,
        name: "seconds_viewed",
        kind: "scalar",
        T: 5
      }, {
        no: 2,
        name: "report_views",
        kind: "message",
        T: VD,
        repeated: !0
      }], {
        localName: "BugBotEvent_ViewedReport"
      }),
      VD = Uu.makeMessageType("aiserver.v1.BugBotEvent.ViewedReport.ReportView", () => [{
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
      JD = Uu.makeMessageType("aiserver.v1.BugBotEvent.UserFeedback", () => [{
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
      KD = Uu.makeMessageType("aiserver.v1.BugBotEvent.BackgroundIntervalStarted", [], {
        localName: "BugBotEvent_BackgroundIntervalStarted"
      }),
      WD = Uu.makeMessageType("aiserver.v1.BugBotEvent.BackgroundIntervalEnded", () => [{
        no: 1,
        name: "success",
        kind: "scalar",
        T: 8
      }], {
        localName: "BugBotEvent_BackgroundIntervalEnded"
      }),
      HD = Uu.makeMessageType("aiserver.v1.BugBotEvent.BackgroundIntervalInterrupted", () => [{
        no: 1,
        name: "reason",
        kind: "enum",
        T: Uu.getEnumType(LD)
      }], {
        localName: "BugBotEvent_BackgroundIntervalInterrupted"
      }),
      zD = Uu.makeMessageType("aiserver.v1.BugBotEvent.BackgroundIntervalErrored", () => [{
        no: 1,
        name: "error_message",
        kind: "scalar",
        T: 9
      }], {
        localName: "BugBotEvent_BackgroundIntervalErrored"
      }),
      ZD = Uu.makeMessageType("aiserver.v1.AiRequestEvent", () => [{
        no: 1,
        name: "request_type",
        kind: "enum",
        T: Uu.getEnumType(XD)
      }, {
        no: 2,
        name: "request_id",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "source",
        kind: "enum",
        T: Uu.getEnumType(QD)
      }]),
      XD = Uu.makeEnum("aiserver.v1.AiRequestEvent.RequestType", [{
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
      QD = Uu.makeEnum("aiserver.v1.AiRequestEvent.Source", [{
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
      ex = Uu.makeMessageType("aiserver.v1.ModelOpenedEvent", () => [{
        no: 1,
        name: "point_in_time_model",
        kind: "message",
        T: aD
      }, {
        no: 2,
        name: "maybe_defined_point_in_time_model",
        kind: "message",
        T: nD
      }]),
      nx = Uu.makeMessageType("aiserver.v1.BackgroundFilesEvent", () => [{
        no: 2,
        name: "files",
        kind: "message",
        T: ax,
        repeated: !0
      }]),
      ax = Uu.makeMessageType("aiserver.v1.BackgroundFilesEvent.BackgroundFile", () => [{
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
      tx = Uu.makeMessageType("aiserver.v1.ScrollEvent", () => [{
        no: 1,
        name: "point_in_time_model",
        kind: "message",
        T: aD
      }, {
        no: 2,
        name: "visible_ranges",
        kind: "message",
        T: FA,
        repeated: !0
      }, {
        no: 3,
        name: "editor_id",
        kind: "scalar",
        T: 9
      }]),
      sx = Uu.makeMessageType("aiserver.v1.EditorCloseEvent", () => [{
        no: 1,
        name: "editor_id",
        kind: "scalar",
        T: 9
      }]),
      ox = Uu.makeMessageType("aiserver.v1.TabCloseEvent", () => [{
        no: 1,
        name: "point_in_time_model",
        kind: "message",
        T: nD
      }]),
      rx = Uu.makeMessageType("aiserver.v1.ModelAddedEvent", () => [{
        no: 1,
        name: "point_in_time_model",
        kind: "message",
        T: nD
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
      ix = Uu.makeMessageType("aiserver.v1.AnythingQuickAccessItem", () => [{
        no: 1,
        name: "resource",
        kind: "message",
        T: mx,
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
      mx = Uu.makeMessageType("aiserver.v1.AnythingQuickAccessItem.Resource", () => [{
        no: 1,
        name: "model",
        kind: "message",
        T: aD,
        opt: !0
      }, {
        no: 2,
        name: "range",
        kind: "message",
        T: FA,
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
      lx = Uu.makeMessageType("aiserver.v1.AnythingQuickAccessSelectionEvent", () => [{
        no: 1,
        name: "query",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "items",
        kind: "message",
        T: ix,
        repeated: !0
      }, {
        no: 3,
        name: "selected_indices",
        kind: "scalar",
        T: 5,
        repeated: !0
      }]),
      cx = Uu.makeMessageType("aiserver.v1.LspSuggestionEvent", () => [{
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
        T: aD
      }]),
      dx = Uu.makeMessageType("aiserver.v1.CppSessionEvent", () => [{
        no: 2,
        name: "accept_event",
        kind: "message",
        T: jA,
        oneof: "event"
      }, {
        no: 3,
        name: "reject_event",
        kind: "message",
        T: KA,
        oneof: "event"
      }, {
        no: 4,
        name: "manual_trigger_event",
        kind: "message",
        T: tD,
        oneof: "event"
      }, {
        no: 6,
        name: "stopped_tracking_model_event",
        kind: "message",
        T: sD,
        oneof: "event"
      }, {
        no: 7,
        name: "suggest_event",
        kind: "message",
        T: YA,
        oneof: "event"
      }, {
        no: 8,
        name: "linter_error_event",
        kind: "message",
        T: rD,
        oneof: "event"
      }, {
        no: 9,
        name: "debounced_cursor_movement_event",
        kind: "message",
        T: iD,
        oneof: "event"
      }, {
        no: 10,
        name: "editor_changed_event",
        kind: "message",
        T: mD,
        oneof: "event"
      }, {
        no: 11,
        name: "copy_event",
        kind: "message",
        T: lD,
        oneof: "event"
      }, {
        no: 13,
        name: "quick_action_event",
        kind: "message",
        T: pD,
        oneof: "event"
      }, {
        no: 14,
        name: "quick_action_fire_event",
        kind: "message",
        T: TD,
        oneof: "event"
      }, {
        no: 15,
        name: "model_opened_event",
        kind: "message",
        T: ex,
        oneof: "event"
      }, {
        no: 17,
        name: "cmd_k_event",
        kind: "message",
        T: _D,
        oneof: "event"
      }, {
        no: 18,
        name: "chat_event",
        kind: "message",
        T: ND,
        oneof: "event"
      }, {
        no: 19,
        name: "ai_event",
        kind: "message",
        T: ZD,
        oneof: "event"
      }, {
        no: 21,
        name: "scroll_event",
        kind: "message",
        T: tx,
        oneof: "event"
      }, {
        no: 22,
        name: "editor_close_event",
        kind: "message",
        T: sx,
        oneof: "event"
      }, {
        no: 23,
        name: "tab_close_event",
        kind: "message",
        T: ox,
        oneof: "event"
      }, {
        no: 33,
        name: "model_added_event",
        kind: "message",
        T: rx,
        oneof: "event"
      }, {
        no: 26,
        name: "partial_accept_event",
        kind: "message",
        T: HA,
        oneof: "event"
      }, {
        no: 27,
        name: "accept_cursor_prediction_event",
        kind: "message",
        T: QA,
        oneof: "event"
      }, {
        no: 28,
        name: "reject_cursor_prediction_event",
        kind: "message",
        T: eD,
        oneof: "event"
      }, {
        no: 29,
        name: "suggest_cursor_prediction_event",
        kind: "message",
        T: XA,
        oneof: "event"
      }, {
        no: 30,
        name: "cpp_trigger_event",
        kind: "message",
        T: VA,
        oneof: "event"
      }, {
        no: 31,
        name: "finished_cpp_generation_event",
        kind: "message",
        T: JA,
        oneof: "event"
      }, {
        no: 32,
        name: "bug_bot_event",
        kind: "message",
        T: FD,
        oneof: "event"
      }, {
        no: 34,
        name: "bug_bot_linter_event",
        kind: "message",
        T: bD,
        oneof: "event"
      }, {
        no: 35,
        name: "anything_quick_access_selection_event",
        kind: "message",
        T: lx,
        oneof: "event"
      }, {
        no: 36,
        name: "lsp_suggestion_event",
        kind: "message",
        T: cx,
        oneof: "event"
      }, {
        no: 37,
        name: "ntp_event",
        kind: "message",
        T: Bx,
        oneof: "event"
      }, {
        no: 38,
        name: "repo_event",
        kind: "message",
        T: Gx,
        oneof: "event"
      }, {
        no: 39,
        name: "git_event",
        kind: "message",
        T: jx,
        oneof: "event"
      }, {
        no: 40,
        name: "tool_call_event",
        kind: "message",
        T: Hx,
        oneof: "event"
      }, {
        no: 46,
        name: "before_ai_edit_event",
        kind: "message",
        T: ux,
        oneof: "event"
      }, {
        no: 47,
        name: "search_event",
        kind: "message",
        T: Xx,
        oneof: "event"
      }, {
        no: 48,
        name: "terminal_event",
        kind: "message",
        T: bx,
        oneof: "event"
      }, {
        no: 49,
        name: "worktree_event",
        kind: "message",
        T: Yx,
        oneof: "event"
      }, {
        no: 50,
        name: "review_changes_opened_event",
        kind: "message",
        T: Wx,
        oneof: "event"
      }, {
        no: 51,
        name: "browser_event",
        kind: "message",
        T: Ax,
        oneof: "event"
      }, {
        no: 16,
        name: "background_files_event",
        kind: "message",
        T: nx,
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
      ux = Uu.makeMessageType("aiserver.v1.BeforeAiEditEvent", () => [{
        no: 1,
        name: "point_in_time_model",
        kind: "message",
        T: aD,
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
      px = Uu.makeMessageType("aiserver.v1.CppAppendRequest", () => [{
        no: 1,
        name: "changes",
        kind: "scalar",
        T: 12
      }]),
      Tx = Uu.makeMessageType("aiserver.v1.CppAppendResponse", () => [{
        no: 1,
        name: "success",
        kind: "scalar",
        T: 8
      }]),
      _x = Uu.makeMessageType("aiserver.v1.EditHistoryAppendChangesRequest", () => [{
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
        T: GA,
        repeated: !0
      }, {
        no: 9,
        name: "session_events",
        kind: "message",
        T: dx,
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
        T: Uu.getEnumType(gx)
      }, {
        no: 7,
        name: "events",
        kind: "message",
        T: Sx,
        repeated: !0
      }, {
        no: 13,
        name: "time_origin",
        kind: "scalar",
        T: 2
      }]),
      gx = Uu.makeEnum("aiserver.v1.EditHistoryAppendChangesRequest.PrivacyModeStatus", [{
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
      kx = Uu.makeMessageType("aiserver.v1.EditHistoryAppendChangesResponse", () => [{
        no: 1,
        name: "success",
        kind: "scalar",
        T: 8
      }]),
      fx = Uu.makeMessageType("aiserver.v1.CppEditHistoryStatusRequest", []),
      hx = Uu.makeMessageType("aiserver.v1.CppEditHistoryStatusResponse", () => [{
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
      vx = Uu.makeMessageType("aiserver.v1.BlockDiffPatch", () => [{
        no: 1,
        name: "start_model_window",
        kind: "message",
        T: Ex
      }, {
        no: 3,
        name: "changes",
        kind: "message",
        T: yx,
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
      yx = Uu.makeMessageType("aiserver.v1.BlockDiffPatch.Change", () => [{
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "range",
        kind: "message",
        T: FA
      }], {
        localName: "BlockDiffPatch_Change"
      }),
      Ex = Uu.makeMessageType("aiserver.v1.BlockDiffPatch.ModelWindow", () => [{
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
      Sx = Uu.makeMessageType("aiserver.v1.CppHistoryAppendEvent", () => [{
        no: 1,
        name: "model_change",
        kind: "message",
        T: GA,
        oneof: "event"
      }, {
        no: 2,
        name: "accept_event",
        kind: "message",
        T: Ix,
        oneof: "event"
      }, {
        no: 3,
        name: "reject_event",
        kind: "message",
        T: Rx,
        oneof: "event"
      }, {
        no: 4,
        name: "manual_trigger_event",
        kind: "message",
        T: Nx,
        oneof: "event"
      }, {
        no: 10,
        name: "final_model_hash",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      Nx = Uu.makeMessageType("aiserver.v1.CppManualTriggerEvent", () => [{
        no: 2,
        name: "position",
        kind: "message",
        T: c_
      }]),
      Ix = Uu.makeMessageType("aiserver.v1.CppAcceptEvent", () => [{
        no: 1,
        name: "cpp_suggestion",
        kind: "message",
        T: wx
      }]),
      Rx = Uu.makeMessageType("aiserver.v1.CppRejectEvent", () => [{
        no: 1,
        name: "cpp_suggestion",
        kind: "message",
        T: wx
      }]),
      wx = Uu.makeMessageType("aiserver.v1.CppSuggestion", () => [{
        no: 1,
        name: "suggestion_text",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "range",
        kind: "message",
        T: FA
      }, {
        no: 5,
        name: "seen",
        kind: "scalar",
        T: 8
      }, {
        no: 6,
        name: "editor_selection_before_peek",
        kind: "message",
        T: d_
      }, {
        no: 7,
        name: "binding_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      bx = Uu.makeMessageType("aiserver.v1.TerminalEvent", () => [{
        no: 1,
        name: "uri",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "create",
        kind: "message",
        T: Cx,
        oneof: "event"
      }, {
        no: 3,
        name: "exit",
        kind: "message",
        T: Ox,
        oneof: "event"
      }, {
        no: 4,
        name: "command_start",
        kind: "message",
        T: Mx,
        oneof: "event"
      }, {
        no: 5,
        name: "command_finish",
        kind: "message",
        T: Px,
        oneof: "event"
      }]),
      Cx = Uu.makeMessageType("aiserver.v1.TerminalEvent.Create", () => [{
        no: 1,
        name: "is_remote",
        kind: "scalar",
        T: 8
      }], {
        localName: "TerminalEvent_Create"
      }),
      Ox = Uu.makeMessageType("aiserver.v1.TerminalEvent.Exit", () => [{
        no: 1,
        name: "exit_code",
        kind: "scalar",
        T: 5,
        opt: !0
      }], {
        localName: "TerminalEvent_Exit"
      }),
      Mx = Uu.makeMessageType("aiserver.v1.TerminalEvent.CommandStart", () => [{
        no: 1,
        name: "point_in_time_model",
        kind: "message",
        T: aD
      }, {
        no: 2,
        name: "cwd",
        kind: "scalar",
        T: 9,
        opt: !0
      }], {
        localName: "TerminalEvent_CommandStart"
      }),
      Px = Uu.makeMessageType("aiserver.v1.TerminalEvent.CommandFinish", () => [{
        no: 1,
        name: "point_in_time_model",
        kind: "message",
        T: aD
      }, {
        no: 2,
        name: "exit_code",
        kind: "scalar",
        T: 5,
        opt: !0
      }], {
        localName: "TerminalEvent_CommandFinish"
      }),
      Ax = Uu.makeMessageType("aiserver.v1.BrowserEvent", () => [{
        no: 1,
        name: "view_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "tab_created",
        kind: "message",
        T: Dx,
        oneof: "event"
      }, {
        no: 3,
        name: "tab_closed",
        kind: "message",
        T: xx,
        oneof: "event"
      }, {
        no: 4,
        name: "navigation",
        kind: "message",
        T: Ux,
        oneof: "event"
      }, {
        no: 5,
        name: "tool_action",
        kind: "message",
        T: Fx,
        oneof: "event"
      }]),
      Dx = Uu.makeMessageType("aiserver.v1.BrowserEvent.TabCreated", [], {
        localName: "BrowserEvent_TabCreated"
      }),
      xx = Uu.makeMessageType("aiserver.v1.BrowserEvent.TabClosed", [], {
        localName: "BrowserEvent_TabClosed"
      }),
      Ux = Uu.makeMessageType("aiserver.v1.BrowserEvent.Navigation", () => [{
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
      Fx = Uu.makeMessageType("aiserver.v1.BrowserEvent.ToolAction", () => [{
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
        T: Uu.getEnumType(Lx)
      }], {
        localName: "BrowserEvent_ToolAction"
      }),
      Lx = Uu.makeEnum("aiserver.v1.BrowserEvent.ToolAction.Source", [{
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
      Bx = Uu.makeMessageType("aiserver.v1.NtpEvent", () => [{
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
      Gx = Uu.makeMessageType("aiserver.v1.RepoEvent", () => [{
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
        T: Uu.getEnumType(qx)
      }])