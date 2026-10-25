EM = Da.makeMessageType("aiserver.v1.BackgroundCmdKRequest.Lint", () => [{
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
      T: vM,
      repeated: !0
    }], {
      localName: "BackgroundCmdKRequest_Lint"
    }),
    vM = Da.makeMessageType("aiserver.v1.BackgroundCmdKRequest.Lint.QuickFix", () => [{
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
      T: hM,
      repeated: !0
    }], {
      localName: "BackgroundCmdKRequest_Lint_QuickFix"
    }),
    hM = Da.makeMessageType("aiserver.v1.BackgroundCmdKRequest.Lint.QuickFix.Edit", () => [{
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
    yM = Da.makeMessageType("aiserver.v1.BackgroundCmdKRequest.ProposedChange", () => [{
      no: 1,
      name: "change",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "linter_errors",
      kind: "message",
      T: EM,
      repeated: !0
    }], {
      localName: "BackgroundCmdKRequest_ProposedChange"
    }),
    NM = Da.makeMessageType("aiserver.v1.BackgroundCmdKRequest.UsefulType", () => [{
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
    SM = Da.makeMessageType("aiserver.v1.BackgroundCmdKRequest.RecentlyViewedFile", () => [{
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
      T: IM,
      repeated: !0
    }], {
      localName: "BackgroundCmdKRequest_RecentlyViewedFile"
    }),
    IM = Da.makeMessageType("aiserver.v1.BackgroundCmdKRequest.RecentlyViewedFile.VisibleRange", () => [{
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
    RM = Da.makeMessageType("aiserver.v1.BackgroundCmdKRequest.Diff", () => [{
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
    CM = Da.makeMessageType("aiserver.v1.BackgroundCmdKResponse", () => [{
      no: 1,
      name: "proposed_change",
      kind: "scalar",
      T: 9
    }]),
    OM = Da.makeMessageType("aiserver.v1.BackgroundCmdKEvalRequest", () => [{
      no: 1,
      name: "instruction",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "current_file",
      kind: "message",
      T: Lt
    }, {
      no: 3,
      name: "selection_range",
      kind: "message",
      T: gt
    }, {
      no: 4,
      name: "ground_truth",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "experiment",
      kind: "enum",
      T: Da.getEnumType(MM)
    }, {
      no: 6,
      name: "run_automated_eval",
      kind: "scalar",
      T: 8
    }, {
      no: 7,
      name: "proposed_change_history",
      kind: "message",
      T: AM,
      repeated: !0
    }, {
      no: 8,
      name: "commit_notes",
      kind: "message",
      T: lr,
      repeated: !0
    }, {
      no: 9,
      name: "related_code_blocks",
      kind: "message",
      T: Rt,
      repeated: !0
    }]),
    MM = Da.makeEnum("aiserver.v1.BackgroundCmdKEvalRequest.Experiment", [{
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
    bM = Da.makeMessageType("aiserver.v1.BackgroundCmdKEvalRequest.Lint", () => [{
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
      T: DM,
      repeated: !0
    }], {
      localName: "BackgroundCmdKEvalRequest_Lint"
    }),
    DM = Da.makeMessageType("aiserver.v1.BackgroundCmdKEvalRequest.Lint.QuickFix", () => [{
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
      T: PM,
      repeated: !0
    }], {
      localName: "BackgroundCmdKEvalRequest_Lint_QuickFix"
    }),
    PM = Da.makeMessageType("aiserver.v1.BackgroundCmdKEvalRequest.Lint.QuickFix.Edit", () => [{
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
    AM = Da.makeMessageType("aiserver.v1.BackgroundCmdKEvalRequest.ProposedChange", () => [{
      no: 1,
      name: "change",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "linter_errors",
      kind: "message",
      T: bM,
      repeated: !0
    }], {
      localName: "BackgroundCmdKEvalRequest_ProposedChange"
    }),
    wM = Da.makeMessageType("aiserver.v1.BackgroundCmdKEvalResponse", () => [{
      no: 1,
      name: "proposed_change",
      kind: "scalar",
      T: 9
    }]),
    FM = Da.makeMessageType("aiserver.v1.GetThoughtAnnotationRequest", () => [{
      no: 1,
      name: "request_id",
      kind: "scalar",
      T: 9
    }]),
    LM = Da.makeMessageType("aiserver.v1.UpdateVscodeProfileRequest", () => [{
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
    UM = Da.makeMessageType("aiserver.v1.UpdateVscodeProfileResponse", []),
    xM = Da.makeMessageType("aiserver.v1.GetThoughtAnnotationResponse", () => [{
      no: 1,
      name: "thought_annotation",
      kind: "message",
      T: BM
    }]),
    BM = Da.makeMessageType("aiserver.v1.AiThoughtAnnotation", () => [{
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
      T: ft
    }, {
      no: 4,
      name: "thought",
      kind: "scalar",
      T: 9
    }]),
    GM = Da.makeMessageType("aiserver.v1.BulkEmbedRequest", () => [{
      no: 1,
      name: "texts",
      kind: "scalar",
      T: 9,
      repeated: !0
    }]),
    qM = Da.makeMessageType("aiserver.v1.BulkEmbedResponse", () => [{
      no: 1,
      name: "embeddings",
      kind: "message",
      T: YM,
      repeated: !0
    }]),
    YM = Da.makeMessageType("aiserver.v1.EmbeddingResponse", () => [{
      no: 1,
      name: "embedding",
      kind: "scalar",
      T: 1,
      repeated: !0
    }]),
    VM = Da.makeMessageType("aiserver.v1.TakeNotesOnCommitDiffRequest", () => [{
      no: 1,
      name: "diff",
      kind: "message",
      T: cr
    }, {
      no: 2,
      name: "commit_hash",
      kind: "scalar",
      T: 9
    }]),
    JM = Da.makeMessageType("aiserver.v1.TakeNotesOnCommitDiffResponse", () => [{
      no: 1,
      name: "notes",
      kind: "message",
      T: dr,
      repeated: !0
    }]),
    KM = Da.makeMessageType("aiserver.v1.IsCursorPredictionEnabledRequest", []),
    jM = Da.makeMessageType("aiserver.v1.IsCursorPredictionEnabledResponse", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8
    }]),
    HM = Da.makeMessageType("aiserver.v1.StreamNextCursorPredictionRequest", () => [{
      no: 1,
      name: "current_file",
      kind: "message",
      T: Lt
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
      T: Kt,
      opt: !0
    }, {
      no: 13,
      name: "context_items",
      kind: "message",
      T: DN,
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
      T: ON,
      repeated: !0
    }, {
      no: 8,
      name: "merged_diff_histories",
      kind: "message",
      T: ON,
      repeated: !0
    }, {
      no: 9,
      name: "block_diff_patches",
      kind: "message",
      T: kI,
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
      T: PN,
      repeated: !0
    }, {
      no: 15,
      name: "lsp_contexts",
      kind: "message",
      T: nN,
      repeated: !0
    }, {
      no: 16,
      name: "cpp_intent_info",
      kind: "message",
      T: tN,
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
      T: aN,
      repeated: !0
    }, {
      no: 20,
      name: "file_visible_ranges",
      kind: "message",
      T: XM,
      repeated: !0
    }]),
    WM = Da.makeMessageType("aiserver.v1.StreamNextCursorPredictionRequest.VisibleRange", () => [{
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
    XM = Da.makeMessageType("aiserver.v1.StreamNextCursorPredictionRequest.FileVisibleRange", () => [{
      no: 1,
      name: "filename",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "visible_ranges",
      kind: "message",
      T: WM,
      repeated: !0
    }], {
      localName: "StreamNextCursorPredictionRequest_FileVisibleRange"
    }),
    $M = Da.makeMessageType("aiserver.v1.StreamNextCursorPredictionResponse", () => [{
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
    zM = Da.makeMessageType("aiserver.v1.StreamWebCmdKV1Request", () => [{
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
      T: Nt
    }, {
      no: 5,
      name: "model_details",
      kind: "message",
      T: Gt
    }, {
      no: 10,
      name: "images",
      kind: "message",
      T: sr,
      repeated: !0
    }]),
    QM = Da.makeMessageType("aiserver.v1.StreamWebCmdKV1Response", () => [{
      no: 1,
      name: "cmd_k_response",
      kind: "message",
      T: YR
    }]),
    ZM = Da.makeMessageType("aiserver.v1.ContextScoresRequest", () => [{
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
    eb = Da.makeMessageType("aiserver.v1.ContextScoresResponse", () => [{
      no: 1,
      name: "scores",
      kind: "scalar",
      T: 2,
      repeated: !0
    }]),
    nb = Da.makeMessageType("aiserver.v1.ReportGenerationFeedbackRequest", () => [{
      no: 1,
      name: "feedback_type",
      kind: "enum",
      T: Da.getEnumType(ab)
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
      T: Da.getEnumType(sb)
    }]),
    ab = Da.makeEnum("aiserver.v1.ReportGenerationFeedbackRequest.FeedbackType", [{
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
    sb = Da.makeEnum("aiserver.v1.ReportGenerationFeedbackRequest.Source", [{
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
    ob = Da.makeMessageType("aiserver.v1.ReportGenerationFeedbackResponse", []),
    tb = Da.makeMessageType("aiserver.v1.ReportAgentFeedbackRequest", () => [{
      no: 1,
      name: "request_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "sentiment",
      kind: "enum",
      T: Da.getEnumType(rb)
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
      T: Da.getEnumType(ib),
      opt: !0
    }, {
      no: 7,
      name: "variant",
      kind: "enum",
      T: Da.getEnumType(mb),
      opt: !0
    }]),
    rb = Da.makeEnum("aiserver.v1.ReportAgentFeedbackRequest.Sentiment", [{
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
    ib = Da.makeEnum("aiserver.v1.ReportAgentFeedbackRequest.Source", [{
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
    mb = Da.makeEnum("aiserver.v1.ReportAgentFeedbackRequest.Variant", [{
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
    lb = Da.makeMessageType("aiserver.v1.ReportAgentFeedbackResponse", []),
    db = Da.makeMessageType("aiserver.v1.ReportAgentMessageFeedbackRequest", () => [{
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
    cb = Da.makeMessageType("aiserver.v1.ReportAgentMessageFeedbackResponse", () => [{
      no: 1,
      name: "s3_uri",
      kind: "scalar",
      T: 9
    }]),
    Tb = Da.makeMessageType("aiserver.v1.ReportAutoRoutingResultFeedbackRequest", () => [{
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
    pb = Da.makeMessageType("aiserver.v1.ReportAutoRoutingResultFeedbackResponse", []),
    ub = Da.makeMessageType("aiserver.v1.ShowWelcomeScreenRequest", []),
    _b = Da.makeMessageType("aiserver.v1.ShowWelcomeScreenResponse", () => [{
      no: 1,
      name: "enable_cards",
      kind: "scalar",
      T: 9,
      repeated: !0
    }]),
    kb = Da.makeMessageType("aiserver.v1.AiProjectRequest", () => [{
      no: 1,
      name: "description",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "model_details",
      kind: "message",
      T: Gt
    }]),
    gb = Da.makeMessageType("aiserver.v1.AiProjectResponse", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9
    }]),
    fb = Da.makeMessageType("aiserver.v1.ToCamelCaseRequest", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9
    }]),
    Eb = Da.makeMessageType("aiserver.v1.ToCamelCaseResponse", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9
    }]),
    vb = Da.makeMessageType("aiserver.v1.StreamPriomptPromptRequest", () => [{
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
      T: Gt
    }]),
    hb = Da.makeMessageType("aiserver.v1.StreamPriomptPromptResponse", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9
    }]),
    yb = Da.makeMessageType("aiserver.v1.CheckFeatureStatusRequest", () => [{
      no: 1,
      name: "feature_name",
      kind: "scalar",
      T: 9
    }]),
    Nb = Da.makeMessageType("aiserver.v1.CheckFeaturesStatusRequest", () => [{
      no: 1,
      name: "feature_names",
      kind: "scalar",
      T: 9,
      repeated: !0
    }]),
    Sb = Da.makeMessageType("aiserver.v1.CheckFeaturesStatusResponse", () => [{
      no: 1,
      name: "feature_statuses",
      kind: "message",
      T: Ib,
      repeated: !0
    }]),
    Ib = Da.makeMessageType("aiserver.v1.CheckFeaturesStatusResponse.FeatureStatus", () => [{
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
    Rb = Da.makeMessageType("aiserver.v1.GetEffectiveTokenLimitRequest", () => [{
      no: 1,
      name: "model_details",
      kind: "message",
      T: Gt
    }]),
    Cb = Da.makeMessageType("aiserver.v1.GetEffectiveTokenLimitResponse", () => [{
      no: 1,
      name: "token_limit",
      kind: "scalar",
      T: 5
    }]),
    Ob = Da.makeMessageType("aiserver.v1.CheckFeatureStatusResponse", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8
    }]),
    Mb = Da.makeMessageType("aiserver.v1.CheckNumberConfigRequest", () => [{
      no: 1,
      name: "key",
      kind: "scalar",
      T: 9
    }]),
    bb = Da.makeMessageType("aiserver.v1.CheckNumberConfigResponse", () => [{
      no: 1,
      name: "value",
      kind: "scalar",
      T: 5
    }]),
    Db = Da.makeMessageType("aiserver.v1.CheckNumberConfigsRequest", () => [{
      no: 1,
      name: "config_names",
      kind: "scalar",
      T: 9,
      repeated: !0
    }]),
    Pb = Da.makeMessageType("aiserver.v1.CheckNumberConfigsResponse", () => [{
      no: 1,
      name: "configs",
      kind: "message",
      T: Ab,
      repeated: !0
    }]),
    Ab = Da.makeMessageType("aiserver.v1.CheckNumberConfigsResponse.Config", () => [{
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
    wb = Da.makeMessageType("aiserver.v1.IntentPredictionRequest", () => [{
      no: 1,
      name: "messages",
      kind: "message",
      T: wE,
      repeated: !0
    }, {
      no: 2,
      name: "context_options",
      kind: "message",
      T: Bb
    }, {
      no: 3,
      name: "model_details",
      kind: "message",
      T: Gt
    }]),
    Fb = Da.makeMessageType("aiserver.v1.IntentPredictionResponse", () => [{
      no: 1,
      name: "chosen_documentation",
      kind: "message",
      T: Lb
    }, {
      no: 2,
      name: "chosen_file_contents",
      kind: "message",
      T: Ub
    }, {
      no: 3,
      name: "chosen_linter_diagnostics",
      kind: "message",
      T: xb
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
    Lb = Da.makeMessageType("aiserver.v1.IntentPredictionResponse.ChosenDocumentation", () => [{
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
    Ub = Da.makeMessageType("aiserver.v1.IntentPredictionResponse.ChosenFileContents", [], {
      localName: "IntentPredictionResponse_ChosenFileContents"
    }),
    xb = Da.makeMessageType("aiserver.v1.IntentPredictionResponse.ChosenLinterDiagnostics", () => [{
      no: 1,
      name: "diagnostic_indices",
      kind: "scalar",
      T: 5,
      repeated: !0
    }], {
      localName: "IntentPredictionResponse_ChosenLinterDiagnostics"
    }),
    Bb = Da.makeMessageType("aiserver.v1.ContextOptions", () => [{
      no: 1,
      name: "all_documentation",
      kind: "message",
      T: Gb
    }, {
      no: 2,
      name: "current_file_contents",
      kind: "message",
      T: Yb
    }, {
      no: 3,
      name: "linter_diagnostics",
      kind: "message",
      T: Vb
    }, {
      no: 4,
      name: "global_context",
      kind: "message",
      T: Kb
    }]),
    Gb = Da.makeMessageType("aiserver.v1.ContextOptions.AllDocumentation", () => [{
      no: 1,
      name: "available_docs",
      kind: "message",
      T: qb,
      repeated: !0
    }], {
      localName: "ContextOptions_AllDocumentation"
    }),
    qb = Da.makeMessageType("aiserver.v1.ContextOptions.AllDocumentation.Documentation", () => [{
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
    Yb = Da.makeMessageType("aiserver.v1.ContextOptions.CurrentFileContents", () => [{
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
      T: rt
    }, {
      no: 4,
      name: "dataframes",
      kind: "message",
      T: Yt,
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
      T: St
    }], {
      localName: "ContextOptions_CurrentFileContents"
    }),
    Vb = Da.makeMessageType("aiserver.v1.ContextOptions.LinterDiagnostics", () => [{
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
      T: Jb,
      repeated: !0
    }], {
      localName: "ContextOptions_LinterDiagnostics"
    }),
    Jb = Da.makeMessageType("aiserver.v1.ContextOptions.LinterDiagnostics.Diagnostic", () => [{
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
      T: St
    }, {
      no: 4,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }], {
      localName: "ContextOptions_LinterDiagnostics_Diagnostic"
    }),
    Kb = Da.makeMessageType("aiserver.v1.ContextOptions.GlobalContext", [], {
      localName: "ContextOptions_GlobalContext"
    }),
    jb = Da.makeMessageType("aiserver.v1.StreamCursorTutorRequest", () => [{
      no: 1,
      name: "conversation",
      kind: "message",
      T: wE,
      repeated: !0
    }, {
      no: 2,
      name: "model_details",
      kind: "message",
      T: Gt
    }]),
    Hb = Da.makeMessageType("aiserver.v1.StreamCursorTutorResponse", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9
    }]),
    Wb = Da.makeMessageType("aiserver.v1.ModelQueryRequest", () => [{
      no: 1,
      name: "current_file",
      kind: "message",
      T: Lt
    }, {
      no: 2,
      name: "conversation",
      kind: "message",
      T: wE,
      repeated: !0
    }, {
      no: 3,
      name: "repositories",
      kind: "message",
      T: Fm,
      repeated: !0
    }, {
      no: 4,
      name: "explicit_context",
      kind: "message",
      T: Wt
    }, {
      no: 5,
      name: "workspace_root_path",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 6,
      name: "code_blocks",
      kind: "message",
      T: Rt,
      repeated: !0
    }, {
      no: 7,
      name: "model_details",
      kind: "message",
      T: Gt
    }, {
      no: 8,
      name: "query_type",
      kind: "enum",
      T: Da.getEnumType(Xb)
    }, {
      no: 9,
      name: "repository_info",
      kind: "message",
      T: Fm
    }, {
      no: 10,
      name: "faster_and_stupider",
      kind: "scalar",
      T: 8
    }, {
      no: 11,
      name: "use_globs",
      kind: "scalar",
      T: 8
    }]),
    Xb = Da.makeEnum("aiserver.v1.ModelQueryRequest.QueryType", [{
      no: 0,
      name: "QUERY_TYPE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "QUERY_TYPE_KEYWORDS",
      localName: "KEYWORDS"
    }, {
      no: 2,
      name: "QUERY_TYPE_EMBEDDINGS",
      localName: "EMBEDDINGS"
    }]),
    $b = Da.makeMessageType("aiserver.v1.ModelQueryResponse", () => [{
      no: 1,
      name: "queries",
      kind: "message",
      T: zb,
      repeated: !0
    }]),
    zb = Da.makeMessageType("aiserver.v1.ModelQueryResponse.Query", () => [{
      no: 1,
      name: "query",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "successful_parse",
      kind: "scalar",
      T: 8
    }, {
      no: 3,
      name: "good_file_extensions",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 4,
      name: "bad_file_extensions",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 5,
      name: "good_paths",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 6,
      name: "bad_paths",
      kind: "scalar",
      T: 9,
      repeated: !0
    }], {
      localName: "ModelQueryResponse_Query"
    }),
    Qb = Da.makeMessageType("aiserver.v1.ModelQueryResponseV2", () => [{
      no: 1,
      name: "query",
      kind: "message",
      T: Zb,
      oneof: "query_or_reasoning"
    }, {
      no: 2,
      name: "reasoning",
      kind: "scalar",
      T: 9,
      oneof: "query_or_reasoning"
    }]),
    Zb = Da.makeMessageType("aiserver.v1.ModelQueryResponseV2.QueryItem", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9,
      oneof: "partial_query"
    }, {
      no: 2,
      name: "glob",
      kind: "scalar",
      T: 9,
      oneof: "partial_query"
    }, {
      no: 3,
      name: "index",
      kind: "scalar",
      T: 5
    }], {
      localName: "ModelQueryResponseV2_QueryItem"
    }),
    eD = Da.makeMessageType("aiserver.v1.ApiDetails", () => [{
      no: 1,
      name: "api_key",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "enable_ghost_mode",
      kind: "scalar",
      T: 8,
      opt: !0
    }]),
    nD = Da.makeMessageType("aiserver.v1.FullFileSearchResult", () => [{
      no: 1,
      name: "results",
      kind: "message",
      T: wm,
      repeated: !0
    }]),
    aD = Da.makeMessageType("aiserver.v1.CodeSearchResult", () => [{
      no: 1,
      name: "results",
      kind: "message",
      T: Am,
      repeated: !0
    }, {
      no: 2,
      name: "all_files",
      kind: "message",
      T: bt,
      repeated: !0
    }]),
    sD = Da.makeMessageType("aiserver.v1.RerankerRequest", () => [{
      no: 1,
      name: "code_results",
      kind: "message",
      T: Am,
      repeated: !0
    }, {
      no: 2,
      name: "query",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "num_blocks",
      kind: "scalar",
      T: 5
    }, {
      no: 4,
      name: "current_file",
      kind: "message",
      T: Lt
    }, {
      no: 5,
      name: "conversation",
      kind: "message",
      T: wE,
      repeated: !0
    }, {
      no: 6,
      name: "api_details",
      kind: "message",
      T: eD
    }, {
      no: 7,
      name: "file_search_results",
      kind: "message",
      T: nD,
      oneof: "context_results"
    }, {
      no: 8,
      name: "code_search_results",
      kind: "message",
      T: aD,
      oneof: "context_results"
    }]),
    oD = Da.makeMessageType("aiserver.v1.RerankerResponse", () => [{
      no: 1,
      name: "results",
      kind: "message",
      T: Am,
      repeated: !0
    }]),
    tD = Da.makeMessageType("aiserver.v1.GenerateTldrRequest", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9
    }]),
    rD = Da.makeMessageType("aiserver.v1.GenerateTldrResponse", () => [{
      no: 1,
      name: "summary",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "all",
      kind: "scalar",
      T: 9
    }])