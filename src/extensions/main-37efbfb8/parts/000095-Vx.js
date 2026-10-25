Vx = ws.makeMessageType("aiserver.v1.CmdKEvent.InterruptGeneration", [], {
        localName: "CmdKEvent_InterruptGeneration"
      }),
      Wx = ws.makeMessageType("aiserver.v1.CmdKEvent.AcceptDiffs", [], {
        localName: "CmdKEvent_AcceptDiffs"
      }),
      Hx = ws.makeMessageType("aiserver.v1.CmdKEvent.RejectDiffs", () => [{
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
      $x = ws.makeMessageType("aiserver.v1.CmdKEvent.AcceptPartialDiff", () => [{
        no: 1,
        name: "green_range",
        kind: "message",
        T: ix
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
      Kx = ws.makeMessageType("aiserver.v1.CmdKEvent.RejectPartialDiff", () => [{
        no: 1,
        name: "green_range",
        kind: "message",
        T: ix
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
      jx = ws.makeMessageType("aiserver.v1.CmdKEvent.AfterReject", [], {
        localName: "CmdKEvent_AfterReject"
      }),
      Yx = ws.makeMessageType("aiserver.v1.ChatEvent", () => [{
        no: 1,
        name: "request_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "submit_prompt",
        kind: "message",
        T: Jx,
        oneof: "event_type"
      }, {
        no: 3,
        name: "end_of_any_generation",
        kind: "message",
        T: zx,
        oneof: "event_type"
      }, {
        no: 4,
        name: "end_of_uninterrupted_generation",
        kind: "message",
        T: Xx,
        oneof: "event_type"
      }]),
      Jx = ws.makeMessageType("aiserver.v1.ChatEvent.SubmitPrompt", () => [{
        no: 1,
        name: "prompt",
        kind: "scalar",
        T: 9
      }], {
        localName: "ChatEvent_SubmitPrompt"
      }),
      zx = ws.makeMessageType("aiserver.v1.ChatEvent.EndOfAnyGeneration", [], {
        localName: "ChatEvent_EndOfAnyGeneration"
      }),
      Xx = ws.makeMessageType("aiserver.v1.ChatEvent.EndOfUninterruptedGeneration", [], {
        localName: "ChatEvent_EndOfUninterruptedGeneration"
      }),
      Qx = ws.makeMessageType("aiserver.v1.BugBotLinterEvent", () => [{
        no: 1,
        name: "request_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "point_in_time_model",
        kind: "message",
        T: Cx
      }, {
        no: 3,
        name: "lint_generated",
        kind: "message",
        T: eG,
        oneof: "event_type"
      }, {
        no: 4,
        name: "lint_dismissed",
        kind: "message",
        T: aG,
        oneof: "event_type"
      }, {
        no: 5,
        name: "user_feedback",
        kind: "message",
        T: nG,
        oneof: "event_type"
      }, {
        no: 6,
        name: "viewed_report",
        kind: "message",
        T: tG,
        oneof: "event_type"
      }, {
        no: 7,
        name: "unviewed_report",
        kind: "message",
        T: sG,
        oneof: "event_type"
      }, {
        no: 8,
        name: "started",
        kind: "message",
        T: Zx,
        oneof: "event_type"
      }, {
        no: 9,
        name: "not_shown_because_heuristic",
        kind: "message",
        T: oG,
        oneof: "event_type"
      }]),
      Zx = ws.makeMessageType("aiserver.v1.BugBotLinterEvent.Started", [], {
        localName: "BugBotLinterEvent_Started"
      }),
      eG = ws.makeMessageType("aiserver.v1.BugBotLinterEvent.LintGenerated", () => [{
        no: 1,
        name: "bug_report",
        kind: "message",
        T: pU
      }], {
        localName: "BugBotLinterEvent_LintGenerated"
      }),
      aG = ws.makeMessageType("aiserver.v1.BugBotLinterEvent.LintDismissed", () => [{
        no: 1,
        name: "bug_report_id",
        kind: "scalar",
        T: 9
      }], {
        localName: "BugBotLinterEvent_LintDismissed"
      }),
      nG = ws.makeMessageType("aiserver.v1.BugBotLinterEvent.UserFeedback", () => [{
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
      tG = ws.makeMessageType("aiserver.v1.BugBotLinterEvent.ViewedReport", () => [{
        no: 1,
        name: "bug_report_id",
        kind: "scalar",
        T: 9
      }], {
        localName: "BugBotLinterEvent_ViewedReport"
      }),
      sG = ws.makeMessageType("aiserver.v1.BugBotLinterEvent.UnviewedReport", () => [{
        no: 1,
        name: "bug_report_id",
        kind: "scalar",
        T: 9
      }], {
        localName: "BugBotLinterEvent_UnviewedReport"
      }),
      oG = ws.makeMessageType("aiserver.v1.BugBotLinterEvent.NotShownBecauseHeuristic", () => [{
        no: 1,
        name: "heuristic",
        kind: "enum",
        T: ws.getEnumType(rG)
      }], {
        localName: "BugBotLinterEvent_NotShownBecauseHeuristic"
      }),
      rG = ws.makeEnum("aiserver.v1.BugBotLinterEvent.NotShownBecauseHeuristic.Heuristic", [{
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
      iG = ws.makeMessageType("aiserver.v1.BugBotEvent", () => [{
        no: 1,
        name: "request_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "started",
        kind: "message",
        T: dG,
        oneof: "event_type"
      }, {
        no: 3,
        name: "reports_generated",
        kind: "message",
        T: lG,
        oneof: "event_type"
      }, {
        no: 4,
        name: "pressed_fix_in_composer",
        kind: "message",
        T: pG,
        oneof: "event_type"
      }, {
        no: 5,
        name: "pressed_open_in_editor",
        kind: "message",
        T: uG,
        oneof: "event_type"
      }, {
        no: 6,
        name: "viewed_report",
        kind: "message",
        T: TG,
        oneof: "event_type"
      }, {
        no: 7,
        name: "user_feedback",
        kind: "message",
        T: gG,
        oneof: "event_type"
      }, {
        no: 8,
        name: "pressed_add_to_chat",
        kind: "message",
        T: cG,
        oneof: "event_type"
      }, {
        no: 9,
        name: "background_interval_started",
        kind: "message",
        T: kG,
        oneof: "event_type"
      }, {
        no: 10,
        name: "background_interval_ended",
        kind: "message",
        T: hG,
        oneof: "event_type"
      }, {
        no: 11,
        name: "background_interval_interrupted",
        kind: "message",
        T: fG,
        oneof: "event_type"
      }, {
        no: 12,
        name: "background_interval_errored",
        kind: "message",
        T: vG,
        oneof: "event_type"
      }]),
      mG = ws.makeEnum("aiserver.v1.BugBotEvent.BackgroundIntervalInterruptedReason", [{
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
      dG = ws.makeMessageType("aiserver.v1.BugBotEvent.Started", [], {
        localName: "BugBotEvent_Started"
      }),
      lG = ws.makeMessageType("aiserver.v1.BugBotEvent.ReportsGenerated", () => [{
        no: 1,
        name: "bug_reports",
        kind: "message",
        T: cU
      }], {
        localName: "BugBotEvent_ReportsGenerated"
      }),
      pG = ws.makeMessageType("aiserver.v1.BugBotEvent.PressedFixInComposer", () => [{
        no: 1,
        name: "bug_report_id",
        kind: "scalar",
        T: 9
      }], {
        localName: "BugBotEvent_PressedFixInComposer"
      }),
      cG = ws.makeMessageType("aiserver.v1.BugBotEvent.PressedAddToChat", () => [{
        no: 1,
        name: "bug_report_id",
        kind: "scalar",
        T: 9
      }], {
        localName: "BugBotEvent_PressedAddToChat"
      }),
      uG = ws.makeMessageType("aiserver.v1.BugBotEvent.PressedOpenInEditor", () => [{
        no: 1,
        name: "bug_location",
        kind: "message",
        T: lU
      }, {
        no: 2,
        name: "bug_report_id",
        kind: "scalar",
        T: 9
      }], {
        localName: "BugBotEvent_PressedOpenInEditor"
      }),
      TG = ws.makeMessageType("aiserver.v1.BugBotEvent.ViewedReport", () => [{
        no: 1,
        name: "seconds_viewed",
        kind: "scalar",
        T: 5
      }, {
        no: 2,
        name: "report_views",
        kind: "message",
        T: _G,
        repeated: !0
      }], {
        localName: "BugBotEvent_ViewedReport"
      }),
      _G = ws.makeMessageType("aiserver.v1.BugBotEvent.ViewedReport.ReportView", () => [{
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
      gG = ws.makeMessageType("aiserver.v1.BugBotEvent.UserFeedback", () => [{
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
      kG = ws.makeMessageType("aiserver.v1.BugBotEvent.BackgroundIntervalStarted", [], {
        localName: "BugBotEvent_BackgroundIntervalStarted"
      }),
      hG = ws.makeMessageType("aiserver.v1.BugBotEvent.BackgroundIntervalEnded", () => [{
        no: 1,
        name: "success",
        kind: "scalar",
        T: 8
      }], {
        localName: "BugBotEvent_BackgroundIntervalEnded"
      }),
      fG = ws.makeMessageType("aiserver.v1.BugBotEvent.BackgroundIntervalInterrupted", () => [{
        no: 1,
        name: "reason",
        kind: "enum",
        T: ws.getEnumType(mG)
      }], {
        localName: "BugBotEvent_BackgroundIntervalInterrupted"
      }),
      vG = ws.makeMessageType("aiserver.v1.BugBotEvent.BackgroundIntervalErrored", () => [{
        no: 1,
        name: "error_message",
        kind: "scalar",
        T: 9
      }], {
        localName: "BugBotEvent_BackgroundIntervalErrored"
      }),
      EG = ws.makeMessageType("aiserver.v1.AiRequestEvent", () => [{
        no: 1,
        name: "request_type",
        kind: "enum",
        T: ws.getEnumType(yG)
      }, {
        no: 2,
        name: "request_id",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "source",
        kind: "enum",
        T: ws.getEnumType(SG)
      }]),
      yG = ws.makeEnum("aiserver.v1.AiRequestEvent.RequestType", [{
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
      SG = ws.makeEnum("aiserver.v1.AiRequestEvent.Source", [{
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
      RG = ws.makeMessageType("aiserver.v1.ModelOpenedEvent", () => [{
        no: 1,
        name: "point_in_time_model",
        kind: "message",
        T: Cx
      }, {
        no: 2,
        name: "maybe_defined_point_in_time_model",
        kind: "message",
        T: Nx
      }]),
      NG = ws.makeMessageType("aiserver.v1.BackgroundFilesEvent", () => [{
        no: 2,
        name: "files",
        kind: "message",
        T: CG,
        repeated: !0
      }]),
      CG = ws.makeMessageType("aiserver.v1.BackgroundFilesEvent.BackgroundFile", () => [{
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
      IG = ws.makeMessageType("aiserver.v1.ScrollEvent", () => [{
        no: 1,
        name: "point_in_time_model",
        kind: "message",
        T: Cx
      }, {
        no: 2,
        name: "visible_ranges",
        kind: "message",
        T: ix,
        repeated: !0
      }, {
        no: 3,
        name: "editor_id",
        kind: "scalar",
        T: 9
      }]),
      bG = ws.makeMessageType("aiserver.v1.EditorCloseEvent", () => [{
        no: 1,
        name: "editor_id",
        kind: "scalar",
        T: 9
      }]),
      wG = ws.makeMessageType("aiserver.v1.TabCloseEvent", () => [{
        no: 1,
        name: "point_in_time_model",
        kind: "message",
        T: Nx
      }]),
      AG = ws.makeMessageType("aiserver.v1.ModelAddedEvent", () => [{
        no: 1,
        name: "point_in_time_model",
        kind: "message",
        T: Nx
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
      OG = ws.makeMessageType("aiserver.v1.AnythingQuickAccessItem", () => [{
        no: 1,
        name: "resource",
        kind: "message",
        T: MG,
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
      MG = ws.makeMessageType("aiserver.v1.AnythingQuickAccessItem.Resource", () => [{
        no: 1,
        name: "model",
        kind: "message",
        T: Cx,
        opt: !0
      }, {
        no: 2,
        name: "range",
        kind: "message",
        T: ix,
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
      PG = ws.makeMessageType("aiserver.v1.AnythingQuickAccessSelectionEvent", () => [{
        no: 1,
        name: "query",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "items",
        kind: "message",
        T: OG,
        repeated: !0
      }, {
        no: 3,
        name: "selected_indices",
        kind: "scalar",
        T: 5,
        repeated: !0
      }]),
      DG = ws.makeMessageType("aiserver.v1.LspSuggestionEvent", () => [{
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
        T: Cx
      }]),
      UG = ws.makeMessageType("aiserver.v1.CppSessionEvent", () => [{
        no: 2,
        name: "accept_event",
        kind: "message",
        T: cx,
        oneof: "event"
      }, {
        no: 3,
        name: "reject_event",
        kind: "message",
        T: kx,
        oneof: "event"
      }, {
        no: 4,
        name: "manual_trigger_event",
        kind: "message",
        T: Ix,
        oneof: "event"
      }, {
        no: 6,
        name: "stopped_tracking_model_event",
        kind: "message",
        T: bx,
        oneof: "event"
      }, {
        no: 7,
        name: "suggest_event",
        kind: "message",
        T: Tx,
        oneof: "event"
      }, {
        no: 8,
        name: "linter_error_event",
        kind: "message",
        T: Ax,
        oneof: "event"
      }, {
        no: 9,
        name: "debounced_cursor_movement_event",
        kind: "message",
        T: Ox,
        oneof: "event"
      }, {
        no: 10,
        name: "editor_changed_event",
        kind: "message",
        T: Mx,
        oneof: "event"
      }, {
        no: 11,
        name: "copy_event",
        kind: "message",
        T: Px,
        oneof: "event"
      }, {
        no: 13,
        name: "quick_action_event",
        kind: "message",
        T: Lx,
        oneof: "event"
      }, {
        no: 14,
        name: "quick_action_fire_event",
        kind: "message",
        T: xx,
        oneof: "event"
      }, {
        no: 15,
        name: "model_opened_event",
        kind: "message",
        T: RG,
        oneof: "event"
      }, {
        no: 17,
        name: "cmd_k_event",
        kind: "message",
        T: Gx,
        oneof: "event"
      }, {
        no: 18,
        name: "chat_event",
        kind: "message",
        T: Yx,
        oneof: "event"
      }, {
        no: 19,
        name: "ai_event",
        kind: "message",
        T: EG,
        oneof: "event"
      }, {
        no: 21,
        name: "scroll_event",
        kind: "message",
        T: IG,
        oneof: "event"
      }, {
        no: 22,
        name: "editor_close_event",
        kind: "message",
        T: bG,
        oneof: "event"
      }, {
        no: 23,
        name: "tab_close_event",
        kind: "message",
        T: wG,
        oneof: "event"
      }, {
        no: 33,
        name: "model_added_event",
        kind: "message",
        T: AG,
        oneof: "event"
      }, {
        no: 26,
        name: "partial_accept_event",
        kind: "message",
        T: fx,
        oneof: "event"
      }, {
        no: 27,
        name: "accept_cursor_prediction_event",
        kind: "message",
        T: Sx,
        oneof: "event"
      }, {
        no: 28,
        name: "reject_cursor_prediction_event",
        kind: "message",
        T: Rx,
        oneof: "event"
      }, {
        no: 29,
        name: "suggest_cursor_prediction_event",
        kind: "message",
        T: yx,
        oneof: "event"
      }, {
        no: 30,
        name: "cpp_trigger_event",
        kind: "message",
        T: _x,
        oneof: "event"
      }, {
        no: 31,
        name: "finished_cpp_generation_event",
        kind: "message",
        T: gx,
        oneof: "event"
      }, {
        no: 32,
        name: "bug_bot_event",
        kind: "message",
        T: iG,
        oneof: "event"
      }, {
        no: 34,
        name: "bug_bot_linter_event",
        kind: "message",
        T: Qx,
        oneof: "event"
      }, {
        no: 35,
        name: "anything_quick_access_selection_event",
        kind: "message",
        T: PG,
        oneof: "event"
      }, {
        no: 36,
        name: "lsp_suggestion_event",
        kind: "message",
        T: DG,
        oneof: "event"
      }, {
        no: 37,
        name: "ntp_event",
        kind: "message",
        T: dB,
        oneof: "event"
      }, {
        no: 38,
        name: "repo_event",
        kind: "message",
        T: lB,
        oneof: "event"
      }, {
        no: 39,
        name: "git_event",
        kind: "message",
        T: cB,
        oneof: "event"
      }, {
        no: 40,
        name: "tool_call_event",
        kind: "message",
        T: fB,
        oneof: "event"
      }, {
        no: 46,
        name: "before_ai_edit_event",
        kind: "message",
        T: FG,
        oneof: "event"
      }, {
        no: 47,
        name: "search_event",
        kind: "message",
        T: yB,
        oneof: "event"
      }, {
        no: 48,
        name: "terminal_event",
        kind: "message",
        T: QG,
        oneof: "event"
      }, {
        no: 49,
        name: "worktree_event",
        kind: "message",
        T: TB,
        oneof: "event"
      }, {
        no: 50,
        name: "review_changes_opened_event",
        kind: "message",
        T: hB,
        oneof: "event"
      }, {
        no: 51,
        name: "browser_event",
        kind: "message",
        T: tB,
        oneof: "event"
      }, {
        no: 16,
        name: "background_files_event",
        kind: "message",
        T: NG,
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
      FG = ws.makeMessageType("aiserver.v1.BeforeAiEditEvent", () => [{
        no: 1,
        name: "point_in_time_model",
        kind: "message",
        T: Cx,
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
      LG = ws.makeMessageType("aiserver.v1.CppAppendRequest", () => [{
        no: 1,
        name: "changes",
        kind: "scalar",
        T: 12
      }]),
      xG = ws.makeMessageType("aiserver.v1.CppAppendResponse", () => [{
        no: 1,
        name: "success",
        kind: "scalar",
        T: 8
      }]),
      GG = ws.makeMessageType("aiserver.v1.EditHistoryAppendChangesRequest", () => [{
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
        T: lx,
        repeated: !0
      }, {
        no: 9,
        name: "session_events",
        kind: "message",
        T: UG,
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
        T: ws.getEnumType(BG)
      }, {
        no: 7,
        name: "events",
        kind: "message",
        T: jG,
        repeated: !0
      }, {
        no: 13,
        name: "time_origin",
        kind: "scalar",
        T: 2
      }]),
      BG = ws.makeEnum("aiserver.v1.EditHistoryAppendChangesRequest.PrivacyModeStatus", [{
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
      qG = ws.makeMessageType("aiserver.v1.EditHistoryAppendChangesResponse", () => [{
        no: 1,
        name: "success",
        kind: "scalar",
        T: 8
      }]),
      VG = ws.makeMessageType("aiserver.v1.CppEditHistoryStatusRequest", []),
      WG = ws.makeMessageType("aiserver.v1.CppEditHistoryStatusResponse", () => [{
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
      HG = ws.makeMessageType("aiserver.v1.BlockDiffPatch", () => [{
        no: 1,
        name: "start_model_window",
        kind: "message",
        T: KG
      }, {
        no: 3,
        name: "changes",
        kind: "message",
        T: $G,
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
      $G = ws.makeMessageType("aiserver.v1.BlockDiffPatch.Change", () => [{
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "range",
        kind: "message",
        T: ix
      }], {
        localName: "BlockDiffPatch_Change"
      }),
      KG = ws.makeMessageType("aiserver.v1.BlockDiffPatch.ModelWindow", () => [{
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
      jG = ws.makeMessageType("aiserver.v1.CppHistoryAppendEvent", () => [{
        no: 1,
        name: "model_change",
        kind: "message",
        T: lx,
        oneof: "event"
      }, {
        no: 2,
        name: "accept_event",
        kind: "message",
        T: JG,
        oneof: "event"
      }, {
        no: 3,
        name: "reject_event",
        kind: "message",
        T: zG,
        oneof: "event"
      }, {
        no: 4,
        name: "manual_trigger_event",
        kind: "message",
        T: YG,
        oneof: "event"
      }, {
        no: 10,
        name: "final_model_hash",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      YG = ws.makeMessageType("aiserver.v1.CppManualTriggerEvent", () => [{
        no: 2,
        name: "position",
        kind: "message",
        T: si
      }]),
      JG = ws.makeMessageType("aiserver.v1.CppAcceptEvent", () => [{
        no: 1,
        name: "cpp_suggestion",
        kind: "message",
        T: XG
      }]),
      zG = ws.makeMessageType("aiserver.v1.CppRejectEvent", () => [{
        no: 1,
        name: "cpp_suggestion",
        kind: "message",
        T: XG
      }]),
      XG = ws.makeMessageType("aiserver.v1.CppSuggestion", () => [{
        no: 1,
        name: "suggestion_text",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "range",
        kind: "message",
        T: ix
      }, {
        no: 5,
        name: "seen",
        kind: "scalar",
        T: 8
      }, {
        no: 6,
        name: "editor_selection_before_peek",
        kind: "message",
        T: oi
      }, {
        no: 7,
        name: "binding_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      QG = ws.makeMessageType("aiserver.v1.TerminalEvent", () => [{
        no: 1,
        name: "uri",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "create",
        kind: "message",
        T: ZG,
        oneof: "event"
      }, {
        no: 3,
        name: "exit",
        kind: "message",
        T: eB,
        oneof: "event"
      }, {
        no: 4,
        name: "command_start",
        kind: "message",
        T: aB,
        oneof: "event"
      }, {
        no: 5,
        name: "command_finish",
        kind: "message",
        T: nB,
        oneof: "event"
      }]),
      ZG = ws.makeMessageType("aiserver.v1.TerminalEvent.Create", () => [{
        no: 1,
        name: "is_remote",
        kind: "scalar",
        T: 8
      }], {
        localName: "TerminalEvent_Create"
      }),
      eB = ws.makeMessageType("aiserver.v1.TerminalEvent.Exit", () => [{
        no: 1,
        name: "exit_code",
        kind: "scalar",
        T: 5,
        opt: !0
      }], {
        localName: "TerminalEvent_Exit"
      }),
      aB = ws.makeMessageType("aiserver.v1.TerminalEvent.CommandStart", () => [{
        no: 1,
        name: "point_in_time_model",
        kind: "message",
        T: Cx
      }, {
        no: 2,
        name: "cwd",
        kind: "scalar",
        T: 9,
        opt: !0
      }], {
        localName: "TerminalEvent_CommandStart"
      }),
      nB = ws.makeMessageType("aiserver.v1.TerminalEvent.CommandFinish", () => [{
        no: 1,
        name: "point_in_time_model",
        kind: "message",
        T: Cx
      }, {
        no: 2,
        name: "exit_code",
        kind: "scalar",
        T: 5,
        opt: !0
      }], {
        localName: "TerminalEvent_CommandFinish"
      }),
      tB = ws.makeMessageType("aiserver.v1.BrowserEvent", () => [{
        no: 1,
        name: "view_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "tab_created",
        kind: "message",
        T: sB,
        oneof: "event"
      }, {
        no: 3,
        name: "tab_closed",
        kind: "message",
        T: oB,
        oneof: "event"
      }, {
        no: 4,
        name: "navigation",
        kind: "message",
        T: rB,
        oneof: "event"
      }, {
        no: 5,
        name: "tool_action",
        kind: "message",
        T: iB,
        oneof: "event"
      }]),
      sB = ws.makeMessageType("aiserver.v1.BrowserEvent.TabCreated", [], {
        localName: "BrowserEvent_TabCreated"
      }),
      oB = ws.makeMessageType("aiserver.v1.BrowserEvent.TabClosed", [], {
        localName: "BrowserEvent_TabClosed"
      }),
      rB = ws.makeMessageType("aiserver.v1.BrowserEvent.Navigation", () => [{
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
      iB = ws.makeMessageType("aiserver.v1.BrowserEvent.ToolAction", () => [{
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
        T: ws.getEnumType(mB)
      }], {
        localName: "BrowserEvent_ToolAction"
      }),
      mB = ws.makeEnum("aiserver.v1.BrowserEvent.ToolAction.Source", [{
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
      dB = ws.makeMessageType("aiserver.v1.NtpEvent", () => [{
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
      lB = ws.makeMessageType("aiserver.v1.RepoEvent", () => [{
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
        T: ws.getEnumType(pB)
      }])