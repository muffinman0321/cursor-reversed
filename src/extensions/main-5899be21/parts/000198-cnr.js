cnr = W7t.makeEnum("aiserver.v1.CppSource", [{
        no: 0,
        name: "CPP_SOURCE_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "CPP_SOURCE_LINE_CHANGE",
        localName: "LINE_CHANGE"
      }, {
        no: 2,
        name: "CPP_SOURCE_TYPING",
        localName: "TYPING"
      }, {
        no: 3,
        name: "CPP_SOURCE_OPTION_HOLD",
        localName: "OPTION_HOLD"
      }, {
        no: 4,
        name: "CPP_SOURCE_LINTER_ERRORS",
        localName: "LINTER_ERRORS"
      }, {
        no: 5,
        name: "CPP_SOURCE_PARAMETER_HINTS",
        localName: "PARAMETER_HINTS"
      }, {
        no: 6,
        name: "CPP_SOURCE_CURSOR_PREDICTION",
        localName: "CURSOR_PREDICTION"
      }, {
        no: 7,
        name: "CPP_SOURCE_MANUAL_TRIGGER",
        localName: "MANUAL_TRIGGER"
      }, {
        no: 8,
        name: "CPP_SOURCE_EDITOR_CHANGE",
        localName: "EDITOR_CHANGE"
      }, {
        no: 9,
        name: "CPP_SOURCE_LSP_SUGGESTIONS",
        localName: "LSP_SUGGESTIONS"
      }]),
      lnr = W7t.makeMessageType("aiserver.v1.CppIntentInfo", () => [{
        no: 1,
        name: "source",
        kind: "scalar",
        T: 9
      }]),
      mnr = W7t.makeMessageType("aiserver.v1.LspSuggestion", () => [{
        no: 1,
        name: "label",
        kind: "scalar",
        T: 9
      }]),
      dnr = W7t.makeMessageType("aiserver.v1.LspSuggestedItems", () => [{
        no: 1,
        name: "suggestions",
        kind: "message",
        T: mnr,
        repeated: !0
      }]),
      fnr = W7t.makeMessageType("aiserver.v1.StreamCppRequest", () => [{
        no: 1,
        name: "current_file",
        kind: "message",
        T: Rer
      }, {
        no: 2,
        name: "diff_history",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 3,
        name: "model_name",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "linter_errors",
        kind: "message",
        T: Ner,
        opt: !0
      }, {
        no: 13,
        name: "context_items",
        kind: "message",
        T: _nr,
        repeated: !0
      }, {
        no: 5,
        name: "diff_history_keys",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 6,
        name: "give_debug_output",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 7,
        name: "file_diff_histories",
        kind: "message",
        T: gnr,
        repeated: !0
      }, {
        no: 8,
        name: "merged_diff_histories",
        kind: "message",
        T: gnr,
        repeated: !0
      }, {
        no: 9,
        name: "block_diff_patches",
        kind: "message",
        T: Zsr,
        repeated: !0
      }, {
        no: 10,
        name: "is_nightly",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 11,
        name: "is_debug",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 12,
        name: "immediately_ack",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 17,
        name: "enable_more_context",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 14,
        name: "parameter_hints",
        kind: "message",
        T: ynr,
        repeated: !0
      }, {
        no: 15,
        name: "lsp_contexts",
        kind: "message",
        T: enr,
        repeated: !0
      }, {
        no: 16,
        name: "cpp_intent_info",
        kind: "message",
        T: lnr,
        opt: !0
      }, {
        no: 18,
        name: "workspace_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 19,
        name: "additional_files",
        kind: "message",
        T: hnr,
        repeated: !0
      }, {
        no: 20,
        name: "control_token",
        kind: "enum",
        T: W7t.getEnumType(pnr),
        opt: !0
      }, {
        no: 21,
        name: "client_time",
        kind: "scalar",
        T: 1,
        opt: !0
      }, {
        no: 22,
        name: "filesync_updates",
        kind: "message",
        T: nnr,
        repeated: !0
      }, {
        no: 23,
        name: "time_since_request_start",
        kind: "scalar",
        T: 1
      }, {
        no: 24,
        name: "time_at_request_send",
        kind: "scalar",
        T: 1
      }, {
        no: 25,
        name: "client_timezone_offset",
        kind: "scalar",
        T: 1,
        opt: !0
      }, {
        no: 26,
        name: "lsp_suggested_items",
        kind: "message",
        T: dnr,
        opt: !0
      }, {
        no: 27,
        name: "supports_cpt",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 28,
        name: "supports_crlf_cpt",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 29,
        name: "code_results",
        kind: "message",
        T: inr,
        repeated: !0
      }]),
      pnr = W7t.makeEnum("aiserver.v1.StreamCppRequest.ControlToken", [{
        no: 0,
        name: "CONTROL_TOKEN_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "CONTROL_TOKEN_QUIET",
        localName: "QUIET"
      }, {
        no: 2,
        name: "CONTROL_TOKEN_LOUD",
        localName: "LOUD"
      }, {
        no: 3,
        name: "CONTROL_TOKEN_OP",
        localName: "OP"
      }]),
      hnr = W7t.makeMessageType("aiserver.v1.AdditionalFile", () => [{
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "is_open",
        kind: "scalar",
        T: 8
      }, {
        no: 3,
        name: "visible_range_content",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 4,
        name: "last_viewed_at",
        kind: "scalar",
        T: 1,
        opt: !0
      }, {
        no: 5,
        name: "start_line_number_one_indexed",
        kind: "scalar",
        T: 5,
        repeated: !0
      }, {
        no: 6,
        name: "visible_ranges",
        kind: "message",
        T: Ser,
        repeated: !0
      }]),
      gnr = W7t.makeMessageType("aiserver.v1.CppFileDiffHistory", () => [{
        no: 1,
        name: "file_name",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "diff_history",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 3,
        name: "diff_history_timestamps",
        kind: "scalar",
        T: 1,
        repeated: !0
      }]),
      _nr = W7t.makeMessageType("aiserver.v1.CppContextItem", () => [{
        no: 1,
        name: "contents",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "symbol",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 3,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "score",
        kind: "scalar",
        T: 2
      }]),
      ynr = W7t.makeMessageType("aiserver.v1.CppParameterHint", () => [{
        no: 1,
        name: "label",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "documentation",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      wnr = W7t.makeMessageType("aiserver.v1.IRange", () => [{
        no: 1,
        name: "start_line_number",
        kind: "scalar",
        T: 5
      }, {
        no: 2,
        name: "start_column",
        kind: "scalar",
        T: 5
      }, {
        no: 3,
        name: "end_line_number",
        kind: "scalar",
        T: 5
      }, {
        no: 4,
        name: "end_column",
        kind: "scalar",
        T: 5
      }]),
      Jnr = W7t.makeMessageType("aiserver.v1.OneIndexedPosition", () => [{
        no: 1,
        name: "line_number_one_indexed",
        kind: "scalar",
        T: 5
      }, {
        no: 2,
        name: "column_one_indexed",
        kind: "scalar",
        T: 5
      }]),
      Snr = W7t.makeMessageType("aiserver.v1.CursorSelection", () => [{
        no: 1,
        name: "selection_start_line_number",
        kind: "scalar",
        T: 5
      }, {
        no: 2,
        name: "selection_start_column",
        kind: "scalar",
        T: 5
      }, {
        no: 3,
        name: "position_line_number",
        kind: "scalar",
        T: 5
      }, {
        no: 4,
        name: "position_column",
        kind: "scalar",
        T: 5
      }]),
      Bnr = W7t.makeMessageType("aiserver.v1.ModelChange", () => [{
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "range",
        kind: "message",
        T: wnr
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
        T: Snr,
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
      qnr = W7t.makeMessageType("aiserver.v1.CurrentlyShownCppSuggestion", () => [{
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
        T: wnr,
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
      bnr = W7t.makeMessageType("aiserver.v1.CppAcceptEventNew", () => [{
        no: 1,
        name: "cpp_suggestion",
        kind: "message",
        T: qnr
      }, {
        no: 7,
        name: "point_in_time_model",
        kind: "message",
        T: Mnr
      }]),
      vnr = W7t.makeMessageType("aiserver.v1.RecoverableCppData", () => [{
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
        T: wnr
      }, {
        no: 4,
        name: "position",
        kind: "message",
        T: Jnr
      }]),
      knr = W7t.makeMessageType("aiserver.v1.CppSuggestEvent", () => [{
        no: 1,
        name: "cpp_suggestion",
        kind: "message",
        T: qnr
      }, {
        no: 2,
        name: "point_in_time_model",
        kind: "message",
        T: Mnr
      }, {
        no: 3,
        name: "recoverable_cpp_data",
        kind: "message",
        T: vnr
      }]),
      Pnr = W7t.makeMessageType("aiserver.v1.CppTriggerEvent", () => [{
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
        T: Jnr
      }, {
        no: 4,
        name: "point_in_time_model",
        kind: "message",
        T: Mnr
      }, {
        no: 5,
        name: "source",
        kind: "enum",
        T: W7t.getEnumType(cnr)
      }]),
      Inr = W7t.makeMessageType("aiserver.v1.FinishedCppGenerationEvent", () => [{
        no: 1,
        name: "point_in_time_model",
        kind: "message",
        T: Mnr
      }, {
        no: 2,
        name: "recoverable_cpp_data",
        kind: "message",
        T: vnr
      }]),
      Tnr = W7t.makeMessageType("aiserver.v1.CppRejectEventNew", () => [{
        no: 1,
        name: "cpp_suggestion",
        kind: "message",
        T: qnr
      }, {
        no: 7,
        name: "point_in_time_model",
        kind: "message",
        T: Mnr
      }]),
      xnr = W7t.makeMessageType("aiserver.v1.Edit", () => [{
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "range",
        kind: "message",
        T: wnr
      }]),
      Enr = W7t.makeMessageType("aiserver.v1.CppPartialAcceptEvent", () => [{
        no: 1,
        name: "cpp_suggestion",
        kind: "message",
        T: qnr
      }, {
        no: 2,
        name: "edit",
        kind: "message",
        T: xnr
      }, {
        no: 3,
        name: "point_in_time_model",
        kind: "message",
        T: Mnr
      }]),
      Rnr = W7t.makeMessageType("aiserver.v1.CursorPrediction", () => [{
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
        T: W7t.getEnumType(Cnr)
      }, {
        no: 5,
        name: "binding_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      Cnr = W7t.makeEnum("aiserver.v1.CursorPrediction.CursorPredictionSource", [{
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
      Unr = W7t.makeMessageType("aiserver.v1.SuggestCursorPredictionEvent", () => [{
        no: 1,
        name: "cursor_prediction",
        kind: "message",
        T: Rnr
      }, {
        no: 2,
        name: "point_in_time_model",
        kind: "message",
        T: Mnr
      }]),
      Anr = W7t.makeMessageType("aiserver.v1.AcceptCursorPredictionEvent", () => [{
        no: 1,
        name: "cursor_prediction",
        kind: "message",
        T: Rnr
      }, {
        no: 2,
        name: "point_in_time_model",
        kind: "message",
        T: Mnr
      }]),
      Onr = W7t.makeMessageType("aiserver.v1.RejectCursorPredictionEvent", () => [{
        no: 1,
        name: "cursor_prediction",
        kind: "message",
        T: Rnr
      }, {
        no: 2,
        name: "point_in_time_model",
        kind: "message",
        T: Mnr
      }]),
      Nnr = W7t.makeMessageType("aiserver.v1.MaybeDefinedPointInTimeModel", () => [{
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
      Mnr = W7t.makeMessageType("aiserver.v1.PointInTimeModel", () => [{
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
      $nr = W7t.makeMessageType("aiserver.v1.CppManualTriggerEventNew", () => [{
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
        T: Mnr
      }]),
      Dnr = W7t.makeMessageType("aiserver.v1.CppStoppedTrackingModelEvent", () => [{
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
        T: W7t.getEnumType(Fnr)
      }]),
      Fnr = W7t.makeEnum("aiserver.v1.CppStoppedTrackingModelEvent.StoppedTrackingModelReason", [{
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
      Lnr = W7t.makeMessageType("aiserver.v1.CppLinterErrorEvent", () => [{
        no: 1,
        name: "point_in_time_model",
        kind: "message",
        T: Mnr
      }, {
        no: 2,
        name: "added_errors",
        kind: "message",
        T: Oer,
        repeated: !0
      }, {
        no: 3,
        name: "removed_errors",
        kind: "message",
        T: Oer,
        repeated: !0
      }, {
        no: 4,
        name: "errors",
        kind: "message",
        T: Oer,
        repeated: !0
      }]),
      Gnr = W7t.makeMessageType("aiserver.v1.CppDebouncedCursorMovementEvent", () => [{
        no: 1,
        name: "point_in_time_model",
        kind: "message",
        T: Mnr
      }, {
        no: 2,
        name: "cursor_position",
        kind: "message",
        T: Jnr
      }]),
      znr = W7t.makeMessageType("aiserver.v1.CppEditorChangedEvent", () => [{
        no: 1,
        name: "point_in_time_model",
        kind: "message",
        T: Mnr
      }, {
        no: 2,
        name: "cursor_position",
        kind: "message",
        T: Jnr
      }, {
        no: 3,
        name: "visible_ranges",
        kind: "message",
        T: wnr,
        repeated: !0
      }, {
        no: 4,
        name: "editor_id",
        kind: "scalar",
        T: 9
      }]),
      Knr = W7t.makeMessageType("aiserver.v1.CppCopyEvent", () => [{
        no: 1,
        name: "clipboard_contents",
        kind: "scalar",
        T: 9
      }]),
      jnr = W7t.makeMessageType("aiserver.v1.CppQuickActionCommand", () => [{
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
      Vnr = W7t.makeMessageType("aiserver.v1.CppQuickAction", () => [{
        no: 1,
        name: "title",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "edits",
        kind: "message",
        T: Hnr,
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
        T: jnr
      }]),
      Hnr = W7t.makeMessageType("aiserver.v1.CppQuickAction.Edit", () => [{
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "range",
        kind: "message",
        T: wnr
      }], {
        localName: "CppQuickAction_Edit"
      }),
      Wnr = W7t.makeMessageType("aiserver.v1.CppChangeQuickActionEvent", () => [{
        no: 1,
        name: "point_in_time_model",
        kind: "message",
        T: Mnr
      }, {
        no: 2,
        name: "added",
        kind: "message",
        T: Vnr,
        repeated: !0
      }, {
        no: 3,
        name: "removed",
        kind: "message",
        T: Vnr,
        repeated: !0
      }, {
        no: 4,
        name: "actions",
        kind: "message",
        T: Vnr,
        repeated: !0
      }]),
      Qnr = W7t.makeMessageType("aiserver.v1.CppQuickActionFireEvent", () => [{
        no: 1,
        name: "point_in_time_model",
        kind: "message",
        T: Mnr
      }, {
        no: 2,
        name: "quick_action_command",
        kind: "message",
        T: jnr,
        oneof: "action_identifier"
      }, {
        no: 3,
        name: "quick_action_event",
        kind: "message",
        T: Vnr,
        oneof: "action_identifier"
      }]),
      Ynr = W7t.makeMessageType("aiserver.v1.CmdKEvent", () => [{
        no: 1,
        name: "point_in_time_model",
        kind: "message",
        T: Mnr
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
        T: Xnr,
        oneof: "event_type"
      }, {
        no: 4,
        name: "end_of_generation",
        kind: "message",
        T: Znr,
        oneof: "event_type"
      }, {
        no: 5,
        name: "interrupt_generation",
        kind: "message",
        T: tsr,
        oneof: "event_type"
      }, {
        no: 6,
        name: "accept_all",
        kind: "message",
        T: rsr,
        oneof: "event_type"
      }, {
        no: 7,
        name: "reject_all",
        kind: "message",
        T: esr,
        oneof: "event_type"
      }, {
        no: 8,
        name: "reject_partial_diff",
        kind: "message",
        T: ssr,
        oneof: "event_type"
      }, {
        no: 9,
        name: "accept_partial_diff",
        kind: "message",
        T: nsr,
        oneof: "event_type"
      }, {
        no: 10,
        name: "after_reject",
        kind: "message",
        T: isr,
        oneof: "event_type"
      }]),
      Xnr = W7t.makeMessageType("aiserver.v1.CmdKEvent.SubmitPrompt", () => [{
        no: 1,
        name: "original_range",
        kind: "message",
        T: wnr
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
      Znr = W7t.makeMessageType("aiserver.v1.CmdKEvent.EndOfGeneration", [], {
        localName: "CmdKEvent_EndOfGeneration"
      }),
      tsr = W7t.makeMessageType("aiserver.v1.CmdKEvent.InterruptGeneration", [], {
        localName: "CmdKEvent_InterruptGeneration"
      }),
      rsr = W7t.makeMessageType("aiserver.v1.CmdKEvent.AcceptDiffs", [], {
        localName: "CmdKEvent_AcceptDiffs"
      }),
      esr = W7t.makeMessageType("aiserver.v1.CmdKEvent.RejectDiffs", () => [{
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
      nsr = W7t.makeMessageType("aiserver.v1.CmdKEvent.AcceptPartialDiff", () => [{
        no: 1,
        name: "green_range",
        kind: "message",
        T: wnr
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
      ssr = W7t.makeMessageType("aiserver.v1.CmdKEvent.RejectPartialDiff", () => [{
        no: 1,
        name: "green_range",
        kind: "message",
        T: wnr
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
      isr = W7t.makeMessageType("aiserver.v1.CmdKEvent.AfterReject", [], {
        localName: "CmdKEvent_AfterReject"
      }),
      osr = W7t.makeMessageType("aiserver.v1.ChatEvent", () => [{
        no: 1,
        name: "request_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "submit_prompt",
        kind: "message",
        T: asr,
        oneof: "event_type"
      }, {
        no: 3,
        name: "end_of_any_generation",
        kind: "message",
        T: usr,
        oneof: "event_type"
      }, {
        no: 4,
        name: "end_of_uninterrupted_generation",
        kind: "message",
        T: csr,
        oneof: "event_type"
      }]),
      asr = W7t.makeMessageType("aiserver.v1.ChatEvent.SubmitPrompt", () => [{
        no: 1,
        name: "prompt",
        kind: "scalar",
        T: 9
      }], {
        localName: "ChatEvent_SubmitPrompt"
      }),
      usr = W7t.makeMessageType("aiserver.v1.ChatEvent.EndOfAnyGeneration", [], {
        localName: "ChatEvent_EndOfAnyGeneration"
      }),
      csr = W7t.makeMessageType("aiserver.v1.ChatEvent.EndOfUninterruptedGeneration", [], {
        localName: "ChatEvent_EndOfUninterruptedGeneration"
      }),
      lsr = W7t.makeMessageType("aiserver.v1.BugBotLinterEvent", () => [{
        no: 1,
        name: "request_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "point_in_time_model",
        kind: "message",
        T: Mnr
      }, {
        no: 3,
        name: "lint_generated",
        kind: "message",
        T: dsr,
        oneof: "event_type"
      }, {
        no: 4,
        name: "lint_dismissed",
        kind: "message",
        T: fsr,
        oneof: "event_type"
      }, {
        no: 5,
        name: "user_feedback",
        kind: "message",
        T: psr,
        oneof: "event_type"
      }, {
        no: 6,
        name: "viewed_report",
        kind: "message",
        T: hsr,
        oneof: "event_type"
      }, {
        no: 7,
        name: "unviewed_report",
        kind: "message",
        T: gsr,
        oneof: "event_type"
      }, {
        no: 8,
        name: "started",
        kind: "message",
        T: msr,
        oneof: "event_type"
      }, {
        no: 9,
        name: "not_shown_because_heuristic",
        kind: "message",
        T: _sr,
        oneof: "event_type"
      }]),
      msr = W7t.makeMessageType("aiserver.v1.BugBotLinterEvent.Started", [], {
        localName: "BugBotLinterEvent_Started"
      }),
      dsr = W7t.makeMessageType("aiserver.v1.BugBotLinterEvent.LintGenerated", () => [{
        no: 1,
        name: "bug_report",
        kind: "message",
        T: anr
      }], {
        localName: "BugBotLinterEvent_LintGenerated"
      }),
      fsr = W7t.makeMessageType("aiserver.v1.BugBotLinterEvent.LintDismissed", () => [{
        no: 1,
        name: "bug_report_id",
        kind: "scalar",
        T: 9
      }], {
        localName: "BugBotLinterEvent_LintDismissed"
      }),
      psr = W7t.makeMessageType("aiserver.v1.BugBotLinterEvent.UserFeedback", () => [{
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
      hsr = W7t.makeMessageType("aiserver.v1.BugBotLinterEvent.ViewedReport", () => [{
        no: 1,
        name: "bug_report_id",
        kind: "scalar",
        T: 9
      }], {
        localName: "BugBotLinterEvent_ViewedReport"
      }),
      gsr = W7t.makeMessageType("aiserver.v1.BugBotLinterEvent.UnviewedReport", () => [{
        no: 1,
        name: "bug_report_id",
        kind: "scalar",
        T: 9
      }], {
        localName: "BugBotLinterEvent_UnviewedReport"
      }),
      _sr = W7t.makeMessageType("aiserver.v1.BugBotLinterEvent.NotShownBecauseHeuristic", () => [{
        no: 1,
        name: "heuristic",
        kind: "enum",
        T: W7t.getEnumType(ysr)
      }], {
        localName: "BugBotLinterEvent_NotShownBecauseHeuristic"
      }),
      ysr = W7t.makeEnum("aiserver.v1.BugBotLinterEvent.NotShownBecauseHeuristic.Heuristic", [{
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
      wsr = W7t.makeMessageType("aiserver.v1.BugBotEvent", () => [{
        no: 1,
        name: "request_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "started",
        kind: "message",
        T: Ssr,
        oneof: "event_type"
      }, {
        no: 3,
        name: "reports_generated",
        kind: "message",
        T: Bsr,
        oneof: "event_type"
      }, {
        no: 4,
        name: "pressed_fix_in_composer",
        kind: "message",
        T: qsr,
        oneof: "event_type"
      }, {
        no: 5,
        name: "pressed_open_in_editor",
        kind: "message",
        T: vsr,
        oneof: "event_type"
      }, {
        no: 6,
        name: "viewed_report",
        kind: "message",
        T: ksr,
        oneof: "event_type"
      }, {
        no: 7,
        name: "user_feedback",
        kind: "message",
        T: Isr,
        oneof: "event_type"
      }, {
        no: 8,
        name: "pressed_add_to_chat",
        kind: "message",
        T: bsr,
        oneof: "event_type"
      }, {
        no: 9,
        name: "background_interval_started",
        kind: "message",
        T: Tsr,
        oneof: "event_type"
      }, {
        no: 10,
        name: "background_interval_ended",
        kind: "message",
        T: xsr,
        oneof: "event_type"
      }, {
        no: 11,
        name: "background_interval_interrupted",
        kind: "message",
        T: Esr,
        oneof: "event_type"
      }, {
        no: 12,
        name: "background_interval_errored",
        kind: "message",
        T: Rsr,
        oneof: "event_type"
      }]),
      Jsr = W7t.makeEnum("aiserver.v1.BugBotEvent.BackgroundIntervalInterruptedReason", [{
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
      Ssr = W7t.makeMessageType("aiserver.v1.BugBotEvent.Started", [], {
        localName: "BugBotEvent_Started"
      }),
      Bsr = W7t.makeMessageType("aiserver.v1.BugBotEvent.ReportsGenerated", () => [{
        no: 1,
        name: "bug_reports",
        kind: "message",
        T: unr
      }], {
        localName: "BugBotEvent_ReportsGenerated"
      }),
      qsr = W7t.makeMessageType("aiserver.v1.BugBotEvent.PressedFixInComposer", () => [{
        no: 1,
        name: "bug_report_id",
        kind: "scalar",
        T: 9
      }], {
        localName: "BugBotEvent_PressedFixInComposer"
      }),
      bsr = W7t.makeMessageType("aiserver.v1.BugBotEvent.PressedAddToChat", () => [{
        no: 1,
        name: "bug_report_id",
        kind: "scalar",
        T: 9
      }], {
        localName: "BugBotEvent_PressedAddToChat"
      }),
      vsr = W7t.makeMessageType("aiserver.v1.BugBotEvent.PressedOpenInEditor", () => [{
        no: 1,
        name: "bug_location",
        kind: "message",
        T: onr
      }, {
        no: 2,
        name: "bug_report_id",
        kind: "scalar",
        T: 9
      }], {
        localName: "BugBotEvent_PressedOpenInEditor"
      }),
      ksr = W7t.makeMessageType("aiserver.v1.BugBotEvent.ViewedReport", () => [{
        no: 1,
        name: "seconds_viewed",
        kind: "scalar",
        T: 5
      }, {
        no: 2,
        name: "report_views",
        kind: "message",
        T: Psr,
        repeated: !0
      }], {
        localName: "BugBotEvent_ViewedReport"
      }),
      Psr = W7t.makeMessageType("aiserver.v1.BugBotEvent.ViewedReport.ReportView", () => [{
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
      Isr = W7t.makeMessageType("aiserver.v1.BugBotEvent.UserFeedback", () => [{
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
      Tsr = W7t.makeMessageType("aiserver.v1.BugBotEvent.BackgroundIntervalStarted", [], {
        localName: "BugBotEvent_BackgroundIntervalStarted"
      }),
      xsr = W7t.makeMessageType("aiserver.v1.BugBotEvent.BackgroundIntervalEnded", () => [{
        no: 1,
        name: "success",
        kind: "scalar",
        T: 8
      }], {
        localName: "BugBotEvent_BackgroundIntervalEnded"
      }),
      Esr = W7t.makeMessageType("aiserver.v1.BugBotEvent.BackgroundIntervalInterrupted", () => [{
        no: 1,
        name: "reason",
        kind: "enum",
        T: W7t.getEnumType(Jsr)
      }], {
        localName: "BugBotEvent_BackgroundIntervalInterrupted"
      }),
      Rsr = W7t.makeMessageType("aiserver.v1.BugBotEvent.BackgroundIntervalErrored", () => [{
        no: 1,
        name: "error_message",
        kind: "scalar",
        T: 9
      }], {
        localName: "BugBotEvent_BackgroundIntervalErrored"
      })