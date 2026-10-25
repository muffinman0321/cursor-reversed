VW = ws.makeMessageType("aiserver.v1.AutoSelectionInstructions", () => [{
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "start_line",
        kind: "scalar",
        T: 5
      }, {
        no: 3,
        name: "end_line",
        kind: "scalar",
        T: 5
      }]),
      WW = ws.makeMessageType("aiserver.v1.AutoSelectionResult", () => [{
        no: 1,
        name: "start_line",
        kind: "scalar",
        T: 5
      }, {
        no: 2,
        name: "end_line",
        kind: "scalar",
        T: 5
      }, {
        no: 3,
        name: "instructions",
        kind: "message",
        T: VW,
        repeated: !0
      }]),
      HW = ws.makeMessageType("aiserver.v1.CalculateAutoSelectionResponse", () => [{
        no: 1,
        name: "results",
        kind: "message",
        T: WW,
        repeated: !0
      }]),
      $W = ws.makeMessageType("aiserver.v1.BackgroundCmdKRequest", () => [{
        no: 1,
        name: "instruction",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "current_file",
        kind: "message",
        T: Di
      }, {
        no: 3,
        name: "selection_range",
        kind: "message",
        T: _i
      }, {
        no: 4,
        name: "type",
        kind: "enum",
        T: ws.getEnumType(KW)
      }, {
        no: 5,
        name: "proposed_change_history",
        kind: "message",
        T: zW,
        repeated: !0
      }, {
        no: 6,
        name: "related_code_blocks",
        kind: "message",
        T: Ri,
        repeated: !0
      }, {
        no: 7,
        name: "diff_history",
        kind: "message",
        T: nx,
        repeated: !0
      }, {
        no: 8,
        name: "linter_errors",
        kind: "message",
        T: jW,
        repeated: !0
      }, {
        no: 9,
        name: "useful_types",
        kind: "message",
        T: XW,
        repeated: !0
      }, {
        no: 10,
        name: "recently_viewed_files",
        kind: "message",
        T: QW,
        repeated: !0
      }, {
        no: 11,
        name: "recent_diffs",
        kind: "message",
        T: eH,
        repeated: !0
      }, {
        no: 12,
        name: "multiple_completions",
        kind: "scalar",
        T: 8,
        opt: !0
      }]),
      KW = ws.makeEnum("aiserver.v1.BackgroundCmdKRequest.Type", [{
        no: 0,
        name: "TYPE_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "TYPE_REFLECT",
        localName: "REFLECT"
      }, {
        no: 2,
        name: "TYPE_LOOP_ON_LINTS",
        localName: "LOOP_ON_LINTS"
      }, {
        no: 3,
        name: "TYPE_CHAT_AND_APPLY",
        localName: "CHAT_AND_APPLY"
      }, {
        no: 4,
        name: "TYPE_COALESCE_GENERATIONS",
        localName: "COALESCE_GENERATIONS"
      }, {
        no: 5,
        name: "TYPE_CODEBASE_CHUNKS",
        localName: "CODEBASE_CHUNKS"
      }, {
        no: 6,
        name: "TYPE_SPEC_AND_APPLY",
        localName: "SPEC_AND_APPLY"
      }, {
        no: 7,
        name: "TYPE_ASK_CODEBASE",
        localName: "ASK_CODEBASE"
      }, {
        no: 8,
        name: "TYPE_FINETUNED_INSTRUCTIONS",
        localName: "FINETUNED_INSTRUCTIONS"
      }, {
        no: 9,
        name: "TYPE_USEFUL_TYPES",
        localName: "USEFUL_TYPES"
      }, {
        no: 10,
        name: "TYPE_CHAT_AND_APPLY_UNDERSPECIFIED",
        localName: "CHAT_AND_APPLY_UNDERSPECIFIED"
      }]),
      jW = ws.makeMessageType("aiserver.v1.BackgroundCmdKRequest.Lint", () => [{
        no: 1,
        name: "message",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "severity",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "start_line_number_one_indexed",
        kind: "scalar",
        T: 5
      }, {
        no: 5,
        name: "start_column_one_indexed",
        kind: "scalar",
        T: 5
      }, {
        no: 6,
        name: "end_line_number_inclusive_one_indexed",
        kind: "scalar",
        T: 5
      }, {
        no: 7,
        name: "end_column_one_indexed",
        kind: "scalar",
        T: 5
      }, {
        no: 9,
        name: "quick_fixes",
        kind: "message",
        T: YW,
        repeated: !0
      }], {
        localName: "BackgroundCmdKRequest_Lint"
      }),
      YW = ws.makeMessageType("aiserver.v1.BackgroundCmdKRequest.Lint.QuickFix", () => [{
        no: 1,
        name: "message",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "kind",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "is_preferred",
        kind: "scalar",
        T: 8
      }, {
        no: 4,
        name: "edits",
        kind: "message",
        T: JW,
        repeated: !0
      }], {
        localName: "BackgroundCmdKRequest_Lint_QuickFix"
      }),
      JW = ws.makeMessageType("aiserver.v1.BackgroundCmdKRequest.Lint.QuickFix.Edit", () => [{
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "text",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "start_line_number_one_indexed",
        kind: "scalar",
        T: 5
      }, {
        no: 4,
        name: "start_column_one_indexed",
        kind: "scalar",
        T: 5
      }, {
        no: 5,
        name: "end_line_number_inclusive_one_indexed",
        kind: "scalar",
        T: 5
      }, {
        no: 6,
        name: "end_column_one_indexed",
        kind: "scalar",
        T: 5
      }], {
        localName: "BackgroundCmdKRequest_Lint_QuickFix_Edit"
      }),
      zW = ws.makeMessageType("aiserver.v1.BackgroundCmdKRequest.ProposedChange", () => [{
        no: 1,
        name: "change",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "linter_errors",
        kind: "message",
        T: jW,
        repeated: !0
      }], {
        localName: "BackgroundCmdKRequest_ProposedChange"
      }),
      XW = ws.makeMessageType("aiserver.v1.BackgroundCmdKRequest.UsefulType", () => [{
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "start_line",
        kind: "scalar",
        T: 5
      }, {
        no: 3,
        name: "text",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "score",
        kind: "scalar",
        T: 1,
        opt: !0
      }], {
        localName: "BackgroundCmdKRequest_UsefulType"
      }),
      QW = ws.makeMessageType("aiserver.v1.BackgroundCmdKRequest.RecentlyViewedFile", () => [{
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
        name: "visible_ranges",
        kind: "message",
        T: ZW,
        repeated: !0
      }], {
        localName: "BackgroundCmdKRequest_RecentlyViewedFile"
      }),
      ZW = ws.makeMessageType("aiserver.v1.BackgroundCmdKRequest.RecentlyViewedFile.VisibleRange", () => [{
        no: 1,
        name: "start_line_number_inclusive",
        kind: "scalar",
        T: 5
      }, {
        no: 2,
        name: "end_line_number_exclusive",
        kind: "scalar",
        T: 5
      }, {
        no: 3,
        name: "viewed_at",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 4,
        name: "global_order_descending",
        kind: "scalar",
        T: 5,
        opt: !0
      }], {
        localName: "BackgroundCmdKRequest_RecentlyViewedFile_VisibleRange"
      }),
      eH = ws.makeMessageType("aiserver.v1.BackgroundCmdKRequest.Diff", () => [{
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "diff",
        kind: "scalar",
        T: 9
      }], {
        localName: "BackgroundCmdKRequest_Diff"
      }),
      aH = ws.makeMessageType("aiserver.v1.BackgroundCmdKResponse", () => [{
        no: 1,
        name: "proposed_change",
        kind: "scalar",
        T: 9
      }]),
      nH = ws.makeMessageType("aiserver.v1.BackgroundCmdKEvalRequest", () => [{
        no: 1,
        name: "instruction",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "current_file",
        kind: "message",
        T: Di
      }, {
        no: 3,
        name: "selection_range",
        kind: "message",
        T: _i
      }, {
        no: 4,
        name: "ground_truth",
        kind: "scalar",
        T: 9
      }, {
        no: 5,
        name: "experiment",
        kind: "enum",
        T: ws.getEnumType(tH)
      }, {
        no: 6,
        name: "run_automated_eval",
        kind: "scalar",
        T: 8
      }, {
        no: 7,
        name: "proposed_change_history",
        kind: "message",
        T: iH,
        repeated: !0
      }, {
        no: 8,
        name: "commit_notes",
        kind: "message",
        T: Sm,
        repeated: !0
      }, {
        no: 9,
        name: "related_code_blocks",
        kind: "message",
        T: Ri,
        repeated: !0
      }]),
      tH = ws.makeEnum("aiserver.v1.BackgroundCmdKEvalRequest.Experiment", [{
        no: 0,
        name: "EXPERIMENT_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "EXPERIMENT_REFLECT",
        localName: "REFLECT"
      }, {
        no: 2,
        name: "EXPERIMENT_CMD_K_ORIGINAL_RADIUS",
        localName: "CMD_K_ORIGINAL_RADIUS"
      }, {
        no: 3,
        name: "EXPERIMENT_LOOP_ON_LINTS",
        localName: "LOOP_ON_LINTS"
      }, {
        no: 4,
        name: "EXPERIMENT_CHAT_AND_APPLY",
        localName: "CHAT_AND_APPLY"
      }, {
        no: 5,
        name: "EXPERIMENT_COMMIT_NOTES",
        localName: "COMMIT_NOTES"
      }, {
        no: 6,
        name: "EXPERIMENT_COALESCE_GENERATIONS",
        localName: "COALESCE_GENERATIONS"
      }, {
        no: 7,
        name: "EXPERIMENT_REWORD_INSTRUCTIONS",
        localName: "REWORD_INSTRUCTIONS"
      }, {
        no: 8,
        name: "EXPERIMENT_CODEBASE_CHUNKS",
        localName: "CODEBASE_CHUNKS"
      }, {
        no: 9,
        name: "EXPERIMENT_SPEC_AND_APPLY",
        localName: "SPEC_AND_APPLY"
      }, {
        no: 10,
        name: "EXPERIMENT_ASK_CODEBASE",
        localName: "ASK_CODEBASE"
      }]),
      sH = ws.makeMessageType("aiserver.v1.BackgroundCmdKEvalRequest.Lint", () => [{
        no: 1,
        name: "message",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "severity",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "start_line_number_one_indexed",
        kind: "scalar",
        T: 5
      }, {
        no: 5,
        name: "start_column_one_indexed",
        kind: "scalar",
        T: 5
      }, {
        no: 6,
        name: "end_line_number_inclusive_one_indexed",
        kind: "scalar",
        T: 5
      }, {
        no: 7,
        name: "end_column_one_indexed",
        kind: "scalar",
        T: 5
      }, {
        no: 9,
        name: "quick_fixes",
        kind: "message",
        T: oH,
        repeated: !0
      }], {
        localName: "BackgroundCmdKEvalRequest_Lint"
      }),
      oH = ws.makeMessageType("aiserver.v1.BackgroundCmdKEvalRequest.Lint.QuickFix", () => [{
        no: 1,
        name: "message",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "kind",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "is_preferred",
        kind: "scalar",
        T: 8
      }, {
        no: 4,
        name: "edits",
        kind: "message",
        T: rH,
        repeated: !0
      }], {
        localName: "BackgroundCmdKEvalRequest_Lint_QuickFix"
      }),
      rH = ws.makeMessageType("aiserver.v1.BackgroundCmdKEvalRequest.Lint.QuickFix.Edit", () => [{
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "text",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "start_line_number_one_indexed",
        kind: "scalar",
        T: 5
      }, {
        no: 4,
        name: "start_column_one_indexed",
        kind: "scalar",
        T: 5
      }, {
        no: 5,
        name: "end_line_number_inclusive_one_indexed",
        kind: "scalar",
        T: 5
      }, {
        no: 6,
        name: "end_column_one_indexed",
        kind: "scalar",
        T: 5
      }], {
        localName: "BackgroundCmdKEvalRequest_Lint_QuickFix_Edit"
      }),
      iH = ws.makeMessageType("aiserver.v1.BackgroundCmdKEvalRequest.ProposedChange", () => [{
        no: 1,
        name: "change",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "linter_errors",
        kind: "message",
        T: sH,
        repeated: !0
      }], {
        localName: "BackgroundCmdKEvalRequest_ProposedChange"
      }),
      mH = ws.makeMessageType("aiserver.v1.BackgroundCmdKEvalResponse", () => [{
        no: 1,
        name: "proposed_change",
        kind: "scalar",
        T: 9
      }]),
      dH = ws.makeMessageType("aiserver.v1.GetThoughtAnnotationRequest", () => [{
        no: 1,
        name: "request_id",
        kind: "scalar",
        T: 9
      }]),
      lH = ws.makeMessageType("aiserver.v1.UpdateVscodeProfileRequest", () => [{
        no: 1,
        name: "machine_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "workspace_extensions",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 3,
        name: "extensions",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]),
      pH = ws.makeMessageType("aiserver.v1.UpdateVscodeProfileResponse", []),
      cH = ws.makeMessageType("aiserver.v1.GetThoughtAnnotationResponse", () => [{
        no: 1,
        name: "thought_annotation",
        kind: "message",
        T: uH
      }]),
      uH = ws.makeMessageType("aiserver.v1.AiThoughtAnnotation", () => [{
        no: 1,
        name: "request_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "auth_id",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "debug_info",
        kind: "message",
        T: gi
      }, {
        no: 4,
        name: "thought",
        kind: "scalar",
        T: 9
      }]),
      TH = ws.makeMessageType("aiserver.v1.BulkEmbedRequest", () => [{
        no: 1,
        name: "texts",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]),
      _H = ws.makeMessageType("aiserver.v1.BulkEmbedResponse", () => [{
        no: 1,
        name: "embeddings",
        kind: "message",
        T: gH,
        repeated: !0
      }]),
      gH = ws.makeMessageType("aiserver.v1.EmbeddingResponse", () => [{
        no: 1,
        name: "embedding",
        kind: "scalar",
        T: 1,
        repeated: !0
      }]),
      kH = ws.makeMessageType("aiserver.v1.TakeNotesOnCommitDiffRequest", () => [{
        no: 1,
        name: "diff",
        kind: "message",
        T: Nm
      }, {
        no: 2,
        name: "commit_hash",
        kind: "scalar",
        T: 9
      }]),
      hH = ws.makeMessageType("aiserver.v1.TakeNotesOnCommitDiffResponse", () => [{
        no: 1,
        name: "notes",
        kind: "message",
        T: Rm,
        repeated: !0
      }]),
      fH = ws.makeMessageType("aiserver.v1.IsCursorPredictionEnabledRequest", []),
      vH = ws.makeMessageType("aiserver.v1.IsCursorPredictionEnabledResponse", () => [{
        no: 1,
        name: "enabled",
        kind: "scalar",
        T: 8
      }]),
      EH = ws.makeMessageType("aiserver.v1.StreamNextCursorPredictionRequest", () => [{
        no: 1,
        name: "current_file",
        kind: "message",
        T: Di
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
        T: $i,
        opt: !0
      }, {
        no: 13,
        name: "context_items",
        kind: "message",
        T: ox,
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
        T: nx,
        repeated: !0
      }, {
        no: 8,
        name: "merged_diff_histories",
        kind: "message",
        T: nx,
        repeated: !0
      }, {
        no: 9,
        name: "block_diff_patches",
        kind: "message",
        T: HG,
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
        T: rx,
        repeated: !0
      }, {
        no: 15,
        name: "lsp_contexts",
        kind: "message",
        T: wL,
        repeated: !0
      }, {
        no: 16,
        name: "cpp_intent_info",
        kind: "message",
        T: PL,
        opt: !0
      }, {
        no: 18,
        name: "workspace_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 19,
        name: "file_sync_updates",
        kind: "message",
        T: AL,
        repeated: !0
      }, {
        no: 20,
        name: "file_visible_ranges",
        kind: "message",
        T: SH,
        repeated: !0
      }]),
      yH = ws.makeMessageType("aiserver.v1.StreamNextCursorPredictionRequest.VisibleRange", () => [{
        no: 1,
        name: "start_line_number_inclusive",
        kind: "scalar",
        T: 5
      }, {
        no: 2,
        name: "end_line_number_exclusive",
        kind: "scalar",
        T: 5
      }], {
        localName: "StreamNextCursorPredictionRequest_VisibleRange"
      }),
      SH = ws.makeMessageType("aiserver.v1.StreamNextCursorPredictionRequest.FileVisibleRange", () => [{
        no: 1,
        name: "filename",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "visible_ranges",
        kind: "message",
        T: yH,
        repeated: !0
      }], {
        localName: "StreamNextCursorPredictionRequest_FileVisibleRange"
      }),
      RH = ws.makeMessageType("aiserver.v1.StreamNextCursorPredictionResponse", () => [{
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9,
        oneof: "response"
      }, {
        no: 2,
        name: "line_number",
        kind: "scalar",
        T: 5,
        oneof: "response"
      }, {
        no: 3,
        name: "is_not_in_range",
        kind: "scalar",
        T: 8,
        oneof: "response"
      }, {
        no: 4,
        name: "file_name",
        kind: "scalar",
        T: 9,
        oneof: "response"
      }]),
      NH = ws.makeMessageType("aiserver.v1.StreamWebCmdKV1Request", () => [{
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "file_contents",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "prompt",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "selection_range",
        kind: "message",
        T: Ei
      }, {
        no: 5,
        name: "model_details",
        kind: "message",
        T: xi
      }, {
        no: 10,
        name: "images",
        kind: "message",
        T: km,
        repeated: !0
      }]),
      CH = ws.makeMessageType("aiserver.v1.StreamWebCmdKV1Response", () => [{
        no: 1,
        name: "cmd_k_response",
        kind: "message",
        T: gq
      }]),
      IH = ws.makeMessageType("aiserver.v1.ContextScoresRequest", () => [{
        no: 1,
        name: "source_range",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "method_signatures",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]),
      bH = ws.makeMessageType("aiserver.v1.ContextScoresResponse", () => [{
        no: 1,
        name: "scores",
        kind: "scalar",
        T: 2,
        repeated: !0
      }]),
      wH = ws.makeMessageType("aiserver.v1.ReportGenerationFeedbackRequest", () => [{
        no: 1,
        name: "feedback_type",
        kind: "enum",
        T: ws.getEnumType(AH)
      }, {
        no: 2,
        name: "request_id",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "comment",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "stars_overall",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 6,
        name: "stars_speed",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 7,
        name: "stars_accuracy",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 8,
        name: "stars_style_taste",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 9,
        name: "never_ask_again",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 10,
        name: "did_popup",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 11,
        name: "source",
        kind: "enum",
        T: ws.getEnumType(OH)
      }]),
      AH = ws.makeEnum("aiserver.v1.ReportGenerationFeedbackRequest.FeedbackType", [{
        no: 0,
        name: "FEEDBACK_TYPE_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "FEEDBACK_TYPE_THUMBS_UP",
        localName: "THUMBS_UP"
      }, {
        no: 2,
        name: "FEEDBACK_TYPE_THUMBS_DOWN",
        localName: "THUMBS_DOWN"
      }, {
        no: 3,
        name: "FEEDBACK_TYPE_NEUTRAL",
        localName: "NEUTRAL"
      }, {
        no: 4,
        name: "FEEDBACK_TYPE_STARS",
        localName: "STARS"
      }]),
      OH = ws.makeEnum("aiserver.v1.ReportGenerationFeedbackRequest.Source", [{
        no: 0,
        name: "SOURCE_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "SOURCE_INLINE",
        localName: "INLINE"
      }, {
        no: 2,
        name: "SOURCE_VIBEOMETER",
        localName: "VIBEOMETER"
      }]),
      MH = ws.makeMessageType("aiserver.v1.ReportGenerationFeedbackResponse", []),
      PH = ws.makeMessageType("aiserver.v1.ReportAgentFeedbackRequest", () => [{
        no: 1,
        name: "request_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "sentiment",
        kind: "enum",
        T: ws.getEnumType(DH)
      }, {
        no: 3,
        name: "categories",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 4,
        name: "comment",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 5,
        name: "canonical_model_name",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 6,
        name: "source",
        kind: "enum",
        T: ws.getEnumType(UH),
        opt: !0
      }, {
        no: 7,
        name: "variant",
        kind: "enum",
        T: ws.getEnumType(FH),
        opt: !0
      }]),
      DH = ws.makeEnum("aiserver.v1.ReportAgentFeedbackRequest.Sentiment", [{
        no: 0,
        name: "SENTIMENT_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "SENTIMENT_UP",
        localName: "UP"
      }, {
        no: 2,
        name: "SENTIMENT_DOWN",
        localName: "DOWN"
      }, {
        no: 3,
        name: "SENTIMENT_RETRACTED",
        localName: "RETRACTED"
      }]),
      UH = ws.makeEnum("aiserver.v1.ReportAgentFeedbackRequest.Source", [{
        no: 0,
        name: "SOURCE_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "SOURCE_IDE",
        localName: "IDE"
      }, {
        no: 2,
        name: "SOURCE_GLASS",
        localName: "GLASS"
      }, {
        no: 3,
        name: "SOURCE_SAND",
        localName: "SAND"
      }, {
        no: 4,
        name: "SOURCE_WEB",
        localName: "WEB"
      }]),
      FH = ws.makeEnum("aiserver.v1.ReportAgentFeedbackRequest.Variant", [{
        no: 0,
        name: "VARIANT_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "VARIANT_PROMINENT",
        localName: "PROMINENT"
      }, {
        no: 2,
        name: "VARIANT_INLINE",
        localName: "INLINE"
      }]),
      LH = ws.makeMessageType("aiserver.v1.ReportAgentFeedbackResponse", []),
      xH = ws.makeMessageType("aiserver.v1.ReportAgentMessageFeedbackRequest", () => [{
        no: 1,
        name: "request_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "bubble_id",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "composer_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "selected_text",
        kind: "scalar",
        T: 9
      }, {
        no: 5,
        name: "selection_start",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 6,
        name: "selection_end",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 7,
        name: "comment",
        kind: "scalar",
        T: 9
      }, {
        no: 8,
        name: "canonical_model_name",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 9,
        name: "category",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 10,
        name: "sentiment",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      GH = ws.makeMessageType("aiserver.v1.ReportAgentMessageFeedbackResponse", () => [{
        no: 1,
        name: "s3_uri",
        kind: "scalar",
        T: 9
      }]),
      BH = ws.makeMessageType("aiserver.v1.ReportAutoRoutingResultFeedbackRequest", () => [{
        no: 1,
        name: "request_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "rating",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "source",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "displayed_model_label",
        kind: "scalar",
        T: 9
      }]),
      qH = ws.makeMessageType("aiserver.v1.ReportAutoRoutingResultFeedbackResponse", []),
      VH = ws.makeMessageType("aiserver.v1.ShowWelcomeScreenRequest", []),
      WH = ws.makeMessageType("aiserver.v1.ShowWelcomeScreenResponse", () => [{
        no: 1,
        name: "enable_cards",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]),
      HH = ws.makeMessageType("aiserver.v1.AiProjectRequest", () => [{
        no: 1,
        name: "description",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "model_details",
        kind: "message",
        T: xi
      }]),
      $H = ws.makeMessageType("aiserver.v1.AiProjectResponse", () => [{
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
      }]),
      KH = ws.makeMessageType("aiserver.v1.ToCamelCaseRequest", () => [{
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
      }]),
      jH = ws.makeMessageType("aiserver.v1.ToCamelCaseResponse", () => [{
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
      }]),
      YH = ws.makeMessageType("aiserver.v1.StreamPriomptPromptRequest", () => [{
        no: 2,
        name: "prompt_props",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "prompt_props_type_name",
        kind: "scalar",
        T: 9
      }, {
        no: 5,
        name: "skip_login_check",
        kind: "scalar",
        T: 8
      }, {
        no: 4,
        name: "model_details",
        kind: "message",
        T: xi
      }]),
      JH = ws.makeMessageType("aiserver.v1.StreamPriomptPromptResponse", () => [{
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
      }]),
      zH = ws.makeMessageType("aiserver.v1.CheckFeatureStatusRequest", () => [{
        no: 1,
        name: "feature_name",
        kind: "scalar",
        T: 9
      }]),
      XH = ws.makeMessageType("aiserver.v1.CheckFeaturesStatusRequest", () => [{
        no: 1,
        name: "feature_names",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]),
      QH = ws.makeMessageType("aiserver.v1.CheckFeaturesStatusResponse", () => [{
        no: 1,
        name: "feature_statuses",
        kind: "message",
        T: ZH,
        repeated: !0
      }]),
      ZH = ws.makeMessageType("aiserver.v1.CheckFeaturesStatusResponse.FeatureStatus", () => [{
        no: 1,
        name: "feature_name",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "enabled",
        kind: "scalar",
        T: 8
      }], {
        localName: "CheckFeaturesStatusResponse_FeatureStatus"
      }),
      e$ = ws.makeMessageType("aiserver.v1.GetEffectiveTokenLimitRequest", () => [{
        no: 1,
        name: "model_details",
        kind: "message",
        T: xi
      }]),
      a$ = ws.makeMessageType("aiserver.v1.GetEffectiveTokenLimitResponse", () => [{
        no: 1,
        name: "token_limit",
        kind: "scalar",
        T: 5
      }]),
      n$ = ws.makeMessageType("aiserver.v1.CheckFeatureStatusResponse", () => [{
        no: 1,
        name: "enabled",
        kind: "scalar",
        T: 8
      }]),
      t$ = ws.makeMessageType("aiserver.v1.CheckNumberConfigRequest", () => [{
        no: 1,
        name: "key",
        kind: "scalar",
        T: 9
      }]),
      s$ = ws.makeMessageType("aiserver.v1.CheckNumberConfigResponse", () => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 5
      }]),
      o$ = ws.makeMessageType("aiserver.v1.CheckNumberConfigsRequest", () => [{
        no: 1,
        name: "config_names",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]),
      r$ = ws.makeMessageType("aiserver.v1.CheckNumberConfigsResponse", () => [{
        no: 1,
        name: "configs",
        kind: "message",
        T: i$,
        repeated: !0
      }]),
      i$ = ws.makeMessageType("aiserver.v1.CheckNumberConfigsResponse.Config", () => [{
        no: 1,
        name: "config_name",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "value",
        kind: "scalar",
        T: 5
      }], {
        localName: "CheckNumberConfigsResponse_Config"
      }),
      m$ = ws.makeMessageType("aiserver.v1.IntentPredictionRequest", () => [{
        no: 1,
        name: "messages",
        kind: "message",
        T: mD,
        repeated: !0
      }, {
        no: 2,
        name: "context_options",
        kind: "message",
        T: u$
      }, {
        no: 3,
        name: "model_details",
        kind: "message",
        T: xi
      }]),
      d$ = ws.makeMessageType("aiserver.v1.IntentPredictionResponse", () => [{
        no: 1,
        name: "chosen_documentation",
        kind: "message",
        T: l$
      }, {
        no: 2,
        name: "chosen_file_contents",
        kind: "message",
        T: p$
      }, {
        no: 3,
        name: "chosen_linter_diagnostics",
        kind: "message",
        T: c$
      }, {
        no: 4,
        name: "use_global_context",
        kind: "scalar",
        T: 8
      }, {
        no: 5,
        name: "use_with_folder_context",
        kind: "scalar",
        T: 8
      }]),
      l$ = ws.makeMessageType("aiserver.v1.IntentPredictionResponse.ChosenDocumentation", () => [{
        no: 1,
        name: "doc_indices",
        kind: "scalar",
        T: 5,
        repeated: !0
      }, {
        no: 2,
        name: "doc_identifiers",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 3,
        name: "doc_names",
        kind: "scalar",
        T: 9,
        repeated: !0
      }], {
        localName: "IntentPredictionResponse_ChosenDocumentation"
      }),
      p$ = ws.makeMessageType("aiserver.v1.IntentPredictionResponse.ChosenFileContents", [], {
        localName: "IntentPredictionResponse_ChosenFileContents"
      }),
      c$ = ws.makeMessageType("aiserver.v1.IntentPredictionResponse.ChosenLinterDiagnostics", () => [{
        no: 1,
        name: "diagnostic_indices",
        kind: "scalar",
        T: 5,
        repeated: !0
      }], {
        localName: "IntentPredictionResponse_ChosenLinterDiagnostics"
      }),
      u$ = ws.makeMessageType("aiserver.v1.ContextOptions", () => [{
        no: 1,
        name: "all_documentation",
        kind: "message",
        T: T$
      }, {
        no: 2,
        name: "current_file_contents",
        kind: "message",
        T: g$
      }, {
        no: 3,
        name: "linter_diagnostics",
        kind: "message",
        T: k$
      }, {
        no: 4,
        name: "global_context",
        kind: "message",
        T: f$
      }]),
      T$ = ws.makeMessageType("aiserver.v1.ContextOptions.AllDocumentation", () => [{
        no: 1,
        name: "available_docs",
        kind: "message",
        T: _$,
        repeated: !0
      }], {
        localName: "ContextOptions_AllDocumentation"
      }),
      _$ = ws.makeMessageType("aiserver.v1.ContextOptions.AllDocumentation.Documentation", () => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "url",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "identifier",
        kind: "scalar",
        T: 9
      }], {
        localName: "ContextOptions_AllDocumentation_Documentation"
      }),
      g$ = ws.makeMessageType("aiserver.v1.ContextOptions.CurrentFileContents", () => [{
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
        name: "cursor_position",
        kind: "message",
        T: si
      }, {
        no: 4,
        name: "dataframes",
        kind: "message",
        T: Vi,
        repeated: !0
      }, {
        no: 5,
        name: "language_id",
        kind: "scalar",
        T: 9
      }, {
        no: 6,
        name: "selection",
        kind: "message",
        T: yi
      }], {
        localName: "ContextOptions_CurrentFileContents"
      }),
      k$ = ws.makeMessageType("aiserver.v1.ContextOptions.LinterDiagnostics", () => [{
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
        name: "diagnostics",
        kind: "message",
        T: h$,
        repeated: !0
      }], {
        localName: "ContextOptions_LinterDiagnostics"
      }),
      h$ = ws.makeMessageType("aiserver.v1.ContextOptions.LinterDiagnostics.Diagnostic", () => [{
        no: 1,
        name: "message",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "source",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "range",
        kind: "message",
        T: yi
      }, {
        no: 4,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
      }], {
        localName: "ContextOptions_LinterDiagnostics_Diagnostic"
      }),
      f$ = ws.makeMessageType("aiserver.v1.ContextOptions.GlobalContext", [], {
        localName: "ContextOptions_GlobalContext"
      }),
      v$ = ws.makeMessageType("aiserver.v1.StreamCursorTutorRequest", () => [{
        no: 1,
        name: "conversation",
        kind: "message",
        T: mD,
        repeated: !0
      }, {
        no: 2,
        name: "model_details",
        kind: "message",
        T: xi
      }])