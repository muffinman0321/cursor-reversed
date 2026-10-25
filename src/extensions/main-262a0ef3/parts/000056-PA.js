PA = Da.makeMessageType("aiserver.v1.GetChatRequest", () => [{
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
      name: "documentation_identifiers",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 9,
      name: "request_id",
      kind: "scalar",
      T: 9
    }, {
      no: 10,
      name: "linter_errors",
      kind: "message",
      T: Kt
    }, {
      no: 11,
      name: "summary",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 12,
      name: "summary_up_until_index",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 13,
      name: "allow_long_file_scan",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 14,
      name: "is_bash",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 15,
      name: "conversation_id",
      kind: "scalar",
      T: 9
    }, {
      no: 16,
      name: "can_handle_filenames_after_language_ids",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 17,
      name: "use_web",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 18,
      name: "quotes",
      kind: "message",
      T: tr,
      repeated: !0
    }, {
      no: 19,
      name: "debug_info",
      kind: "message",
      T: CA,
      opt: !0
    }, {
      no: 20,
      name: "workspace_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 21,
      name: "external_links",
      kind: "message",
      T: rr,
      repeated: !0
    }, {
      no: 23,
      name: "commit_notes",
      kind: "message",
      T: lr,
      repeated: !0
    }, {
      no: 22,
      name: "long_context_mode",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 24,
      name: "is_eval",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 26,
      name: "desired_max_tokens",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 25,
      name: "context_ast",
      kind: "message",
      T: sC
    }, {
      no: 27,
      name: "is_composer",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 28,
      name: "runnable_code_blocks",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 29,
      name: "should_cache",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 30,
      name: "allow_model_fallbacks",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 31,
      name: "number_of_times_shown_fallback_model_warning",
      kind: "scalar",
      T: 5,
      opt: !0
    }]),
    AA = Da.makeMessageType("aiserver.v1.PotentialLocsInitialQueriesRequest", () => [{
      no: 1,
      name: "query",
      kind: "scalar",
      T: 9
    }]),
    wA = Da.makeMessageType("aiserver.v1.PotentialLocsInitialQueriesResponse", () => [{
      no: 1,
      name: "hyde_query",
      kind: "scalar",
      T: 9
    }]),
    FA = Da.makeMessageType("aiserver.v1.PotentialLocsUnderneathRequest", () => [{
      no: 1,
      name: "file",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "ranges",
      kind: "message",
      T: Tt,
      repeated: !0
    }, {
      no: 3,
      name: "query",
      kind: "scalar",
      T: 9
    }]),
    LA = Da.makeMessageType("aiserver.v1.PotentialLocsUnderneathResponse", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9
    }]),
    UA = Da.makeMessageType("aiserver.v1.PotentialLocsRequest", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9
    }]),
    xA = Da.makeMessageType("aiserver.v1.PotentialLocsResponse", () => [{
      no: 1,
      name: "potential_loc",
      kind: "scalar",
      T: 9
    }]),
    BA = Da.makeMessageType("aiserver.v1.GetComposerChatRequest", () => [{
      no: 1,
      name: "conversation",
      kind: "message",
      T: wE,
      repeated: !0
    }, {
      no: 2,
      name: "allow_long_file_scan",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 3,
      name: "explicit_context",
      kind: "message",
      T: Wt
    }, {
      no: 4,
      name: "can_handle_filenames_after_language_ids",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 5,
      name: "model_details",
      kind: "message",
      T: Gt
    }, {
      no: 6,
      name: "linter_errors",
      kind: "message",
      T: Kt
    }, {
      no: 7,
      name: "documentation_identifiers",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 8,
      name: "use_web",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 9,
      name: "external_links",
      kind: "message",
      T: ir,
      repeated: !0
    }, {
      no: 10,
      name: "project_context",
      kind: "message",
      T: wE,
      opt: !0
    }, {
      no: 11,
      name: "diffs_for_compressing_files",
      kind: "message",
      T: GA,
      repeated: !0
    }, {
      no: 12,
      name: "compress_edits",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 13,
      name: "should_cache",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 14,
      name: "multi_file_linter_errors",
      kind: "message",
      T: Kt,
      repeated: !0
    }, {
      no: 15,
      name: "current_file",
      kind: "message",
      T: Lt
    }, {
      no: 16,
      name: "recent_edits",
      kind: "message",
      T: qA,
      opt: !0
    }, {
      no: 17,
      name: "use_reference_composer_diff_prompt",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 18,
      name: "file_diff_histories",
      kind: "message",
      T: hE,
      repeated: !0
    }, {
      no: 19,
      name: "use_new_compression_scheme",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 20,
      name: "additional_ranked_context",
      kind: "message",
      T: lE,
      repeated: !0
    }, {
      no: 21,
      name: "quotes",
      kind: "message",
      T: tr,
      repeated: !0
    }, {
      no: 22,
      name: "willing_to_pay_extra_for_speed",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 23,
      name: "conversation_id",
      kind: "scalar",
      T: 9
    }, {
      no: 24,
      name: "use_unified_chat_prompt",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 25,
      name: "use_full_inputs_context",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 26,
      name: "is_resume",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 27,
      name: "context_bank_session_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 28,
      name: "context_bank_version",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 31,
      name: "context_bank_encryption_key",
      kind: "scalar",
      T: 12,
      opt: !0
    }, {
      no: 29,
      name: "uses_codebase_results",
      kind: "message",
      T: aD
    }]),
    GA = Da.makeMessageType("aiserver.v1.GetComposerChatRequest.RedDiff", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "red_ranges",
      kind: "message",
      T: Tt,
      repeated: !0
    }, {
      no: 3,
      name: "red_ranges_reversed",
      kind: "message",
      T: Tt,
      repeated: !0
    }, {
      no: 4,
      name: "start_hash",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "end_hash",
      kind: "scalar",
      T: 9
    }], {
      localName: "GetComposerChatRequest_RedDiff"
    }),
    qA = Da.makeMessageType("aiserver.v1.GetComposerChatRequest.RecentEdits", () => [{
      no: 1,
      name: "code_block_info",
      kind: "message",
      T: YA,
      repeated: !0
    }, {
      no: 2,
      name: "final_file_values",
      kind: "message",
      T: VA,
      repeated: !0
    }, {
      no: 3,
      name: "edits_belong_to_composer_generation_uuid",
      kind: "scalar",
      T: 9,
      opt: !0
    }], {
      localName: "GetComposerChatRequest_RecentEdits"
    }),
    YA = Da.makeMessageType("aiserver.v1.GetComposerChatRequest.RecentEdits.CodeBlockInfo", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "content_before",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 3,
      name: "content_after",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 4,
      name: "generation_uuid",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 5,
      name: "version",
      kind: "scalar",
      T: 5,
      opt: !0
    }], {
      localName: "GetComposerChatRequest_RecentEdits_CodeBlockInfo"
    }),
    VA = Da.makeMessageType("aiserver.v1.GetComposerChatRequest.RecentEdits.FileInfo", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "content",
      kind: "scalar",
      T: 9
    }], {
      localName: "GetComposerChatRequest_RecentEdits_FileInfo"
    }),
    JA = Da.makeMessageType("aiserver.v1.CheckUsageBasedPriceRequest", () => [{
      no: 1,
      name: "usage_event_details",
      kind: "message",
      T: TC
    }]),
    KA = Da.makeMessageType("aiserver.v1.CheckUsageBasedPriceResponse", () => [{
      no: 1,
      name: "markdown_response",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "cents",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "price_id",
      kind: "scalar",
      T: 9
    }]),
    jA = Da.makeMessageType("aiserver.v1.CheckQueuePositionRequest", () => [{
      no: 1,
      name: "orig_request_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "model_details",
      kind: "message",
      T: Gt
    }, {
      no: 3,
      name: "usage_uuid",
      kind: "scalar",
      T: 9
    }]),
    HA = Da.makeMessageType("aiserver.v1.CheckQueuePositionResponse", () => [{
      no: 1,
      name: "position",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "seconds_left_to_wait",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 7,
      name: "new_queue_position",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 3,
      name: "hit_hard_limit",
      kind: "scalar",
      T: 8
    }, {
      no: 4,
      name: "could_enable_usage_based_pricing_to_skip",
      kind: "scalar",
      T: 8
    }, {
      no: 5,
      name: "usage_event_details",
      kind: "message",
      T: TC
    }, {
      no: 6,
      name: "custom_link",
      kind: "message",
      T: WA
    }, {
      no: 8,
      name: "model_for_slow_pool_nudge_data",
      kind: "message",
      T: XA,
      opt: !0
    }]),
    WA = Da.makeMessageType("aiserver.v1.CheckQueuePositionResponse.CustomLink", () => [{
      no: 1,
      name: "address",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "message",
      kind: "scalar",
      T: 9
    }], {
      localName: "CheckQueuePositionResponse_CustomLink"
    }),
    XA = Da.makeMessageType("aiserver.v1.CheckQueuePositionResponse.ModelForSlowPoolNudgeData", () => [{
      no: 1,
      name: "model",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "message",
      kind: "scalar",
      T: 9
    }], {
      localName: "CheckQueuePositionResponse_ModelForSlowPoolNudgeData"
    }),
    $A = Da.makeMessageType("aiserver.v1.IsolatedTreesitterRequest", () => [{
      no: 1,
      name: "file_content",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "language_id",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "command_id",
      kind: "scalar",
      T: 9
    }]),
    zA = Da.makeMessageType("aiserver.v1.IsolatedTreesitterResponse", () => [{
      no: 1,
      name: "items",
      kind: "message",
      T: ZA,
      repeated: !0
    }]),
    QA = Da.makeMessageType("aiserver.v1.IsolatedTreesitterResponse.TreeSitterPosition", () => [{
      no: 1,
      name: "row",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "column",
      kind: "scalar",
      T: 5
    }], {
      localName: "IsolatedTreesitterResponse_TreeSitterPosition"
    }),
    ZA = Da.makeMessageType("aiserver.v1.IsolatedTreesitterResponse.TreesitterSymbolNameItem", () => [{
      no: 1,
      name: "symbol_name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "start_position",
      kind: "message",
      T: QA,
      opt: !0
    }, {
      no: 3,
      name: "end_position",
      kind: "message",
      T: QA,
      opt: !0
    }], {
      localName: "IsolatedTreesitterResponse_TreesitterSymbolNameItem"
    }),
    ew = Da.makeMessageType("aiserver.v1.GetSimplePromptRequest", () => [{
      no: 1,
      name: "query",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "answer_placeholder",
      kind: "scalar",
      T: 9
    }]),
    nw = Da.makeMessageType("aiserver.v1.GetSimplePromptResponse", () => [{
      no: 1,
      name: "result",
      kind: "scalar",
      T: 9
    }]),
    aw = Da.makeMessageType("aiserver.v1.SuggestQuickActionsRequest", () => [{
      no: 1,
      name: "candidates",
      kind: "message",
      T: sw,
      repeated: !0
    }, {
      no: 2,
      name: "last_user_message",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "last_assistant_message",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "max_suggestions",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 5,
      name: "recently_used_skill_ids",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 6,
      name: "include_skills",
      kind: "scalar",
      T: 8
    }, {
      no: 7,
      name: "include_text",
      kind: "scalar",
      T: 8
    }]),
    sw = Da.makeMessageType("aiserver.v1.QuickActionCandidate", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "description",
      kind: "scalar",
      T: 9
    }]),
    ow = Da.makeMessageType("aiserver.v1.SuggestQuickActionsResponse", () => [{
      no: 1,
      name: "suggestions",
      kind: "message",
      T: tw,
      repeated: !0
    }]),
    tw = Da.makeMessageType("aiserver.v1.SuggestedQuickAction", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "label",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "type",
      kind: "scalar",
      T: 9
    }]),
    rw = Da.makeMessageType("aiserver.v1.GetPassthroughPromptRequest", () => [{
      no: 1,
      name: "query",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "model_name",
      kind: "scalar",
      T: 9
    }]),
    iw = Da.makeMessageType("aiserver.v1.GetPassthroughPromptResponse", () => [{
      no: 1,
      name: "result",
      kind: "scalar",
      T: 9
    }]),
    mw = Da.makeMessageType("aiserver.v1.CheckLongFilesFitResponse", () => [{
      no: 1,
      name: "did_fit",
      kind: "scalar",
      T: 8
    }]),
    lw = Da.makeMessageType("aiserver.v1.GetEvaluationPromptRequest", () => [{
      no: 1,
      name: "prompt_type",
      kind: "enum",
      T: Da.getEnumType(dw)
    }, {
      no: 2,
      name: "current_file",
      kind: "message",
      T: Lt
    }, {
      no: 3,
      name: "query",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "bucket_id",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "query_strategy",
      kind: "scalar",
      T: 9
    }, {
      no: 6,
      name: "token_limit",
      kind: "scalar",
      T: 5
    }, {
      no: 7,
      name: "reranking_strategy",
      kind: "enum",
      T: Da.getEnumType(cw)
    }]),
    dw = Da.makeEnum("aiserver.v1.GetEvaluationPromptRequest.EvaluationPromptType", [{
      no: 0,
      name: "EVALUATION_PROMPT_TYPE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "EVALUATION_PROMPT_TYPE_GENERATE",
      localName: "GENERATE"
    }, {
      no: 2,
      name: "EVALUATION_PROMPT_TYPE_CHAT",
      localName: "CHAT"
    }]),
    cw = Da.makeEnum("aiserver.v1.GetEvaluationPromptRequest.RerankingStrategy", [{
      no: 0,
      name: "RERANKING_STRATEGY_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "RERANKING_STRATEGY_DISTANCE_ONLY",
      localName: "DISTANCE_ONLY"
    }, {
      no: 2,
      name: "RERANKING_STRATEGY_GPT4_RELEVANCE",
      localName: "GPT4_RELEVANCE"
    }]),
    Tw = Da.makeMessageType("aiserver.v1.GetEvaluationPromptResponse", () => [{
      no: 1,
      name: "prompt",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "token_count",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "estimated_token_count",
      kind: "scalar",
      T: 5
    }]),
    pw = Da.makeMessageType("aiserver.v1.GetChatTitleRequest", () => [{
      no: 2,
      name: "conversation",
      kind: "message",
      T: wE,
      repeated: !0
    }]),
    uw = Da.makeMessageType("aiserver.v1.GetChatTitleResponse", () => [{
      no: 1,
      name: "title",
      kind: "scalar",
      T: 9
    }]),
    _w = Da.makeMessageType("aiserver.v1.ServerTimingInfo", () => [{
      no: 1,
      name: "server_start_time",
      kind: "scalar",
      T: 1
    }, {
      no: 2,
      name: "server_first_token_time",
      kind: "scalar",
      T: 1
    }, {
      no: 3,
      name: "server_request_sent_time",
      kind: "scalar",
      T: 1
    }, {
      no: 4,
      name: "server_end_time",
      kind: "scalar",
      T: 1
    }]),
    kw = Da.makeMessageType("aiserver.v1.StreamChatResponse", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9
    }, {
      no: 22,
      name: "server_bubble_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 2,
      name: "debugging_only_chat_prompt",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 3,
      name: "debugging_only_token_count",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 4,
      name: "document_citation",
      kind: "message",
      T: dE
    }, {
      no: 5,
      name: "filled_prompt",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 6,
      name: "is_big_file",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 7,
      name: "intermediate_text",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 10,
      name: "is_using_slow_request",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 8,
      name: "chunk_identity",
      kind: "message",
      T: fw,
      opt: !0
    }, {
      no: 9,
      name: "docs_reference",
      kind: "message",
      T: pE,
      opt: !0
    }, {
      no: 11,
      name: "web_citation",
      kind: "message",
      T: cE,
      opt: !0
    }, {
      no: 12,
      name: "status_updates",
      kind: "message",
      T: kE,
      opt: !0
    }, {
      no: 13,
      name: "timing_info",
      kind: "message",
      T: _w,
      opt: !0
    }, {
      no: 14,
      name: "symbol_link",
      kind: "message",
      T: RE,
      opt: !0
    }, {
      no: 15,
      name: "file_link",
      kind: "message",
      T: CE,
      opt: !0
    }, {
      no: 16,
      name: "conversation_summary",
      kind: "message",
      T: iE,
      opt: !0
    }, {
      no: 17,
      name: "service_status_update",
      kind: "message",
      T: IE,
      opt: !0
    }, {
      no: 18,
      name: "used_code",
      kind: "message",
      T: gw,
      opt: !0
    }, {
      no: 26,
      name: "stop_using_dsv3_agentic_model",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 27,
      name: "usage_uuid",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    gw = Da.makeMessageType("aiserver.v1.StreamChatResponse.UsedCode", () => [{
      no: 1,
      name: "code_results",
      kind: "message",
      T: Am,
      repeated: !0
    }], {
      localName: "StreamChatResponse_UsedCode"
    }),
    fw = Da.makeMessageType("aiserver.v1.StreamChatResponse.ChunkIdentity", () => [{
      no: 1,
      name: "file_name",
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
    }, {
      no: 4,
      name: "text",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "chunk_type",
      kind: "enum",
      T: Da.getEnumType(tE)
    }], {
      localName: "StreamChatResponse_ChunkIdentity"
    }),
    Ew = Da.makeMessageType("aiserver.v1.WarmComposerCacheResponse", () => [{
      no: 1,
      name: "did_warm_cache",
      kind: "scalar",
      T: 8
    }]),
    vw = Da.makeMessageType("aiserver.v1.WarmChatCacheRequest", () => [{
      no: 1,
      name: "request",
      kind: "message",
      T: PA
    }]),
    hw = Da.makeMessageType("aiserver.v1.WarmChatCacheResponse", () => [{
      no: 1,
      name: "did_warm_cache",
      kind: "scalar",
      T: 8
    }]),
    yw = Da.makeMessageType("aiserver.v1.SurroundingLines", () => [{
      no: 1,
      name: "start_line",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "lines",
      kind: "scalar",
      T: 9,
      repeated: !0
    }]),
    Nw = Da.makeMessageType("aiserver.v1.GetCompletionRequest", () => [{
      no: 1,
      name: "file_identifier",
      kind: "message",
      T: Iw
    }, {
      no: 2,
      name: "cursor_position",
      kind: "message",
      T: rt
    }, {
      no: 3,
      name: "surrounding_lines",
      kind: "message",
      T: yw
    }, {
      no: 4,
      name: "explicit_context",
      kind: "message",
      T: Wt
    }, {
      no: 5,
      name: "suggestions_from_editor",
      kind: "scalar",
      T: 9,
      repeated: !0
    }]),
    Sw = Da.makeMessageType("aiserver.v1.GetCompletionResponse", () => [{
      no: 1,
      name: "completion",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "score",
      kind: "scalar",
      T: 2
    }, {
      no: 3,
      name: "debugging_only_completion_prompt",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    Iw = Da.makeMessageType("aiserver.v1.UniqueFileIdentifier", () => [{
      no: 1,
      name: "project_uuid",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "relative_path",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "language_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    Rw = Da.makeMessageType("aiserver.v1.GetUserInfoRequest", []),
    Cw = Da.makeMessageType("aiserver.v1.UsageData", () => [{
      no: 2,
      name: "gpt4_requests",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "gpt4_max_requests",
      kind: "scalar",
      T: 5
    }]),
    Ow = Da.makeMessageType("aiserver.v1.GetUserInfoResponse", () => [{
      no: 1,
      name: "user_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "jupyter_token",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "usage",
      kind: "message",
      T: Cw
    }]),
    Mw = Da.makeMessageType("aiserver.v1.DoThisForMeCheckRequest", () => [{
      no: 1,
      name: "generation_uuid",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "completion",
      kind: "scalar",
      T: 9
    }]),
    bw = Da.makeMessageType("aiserver.v1.DoThisForMeCheckResponse", () => [{
      no: 1,
      name: "skip_action",
      kind: "message",
      T: Dw,
      oneof: "action"
    }, {
      no: 2,
      name: "edit_action",
      kind: "message",
      T: Pw,
      oneof: "action"
    }, {
      no: 3,
      name: "create_action",
      kind: "message",
      T: Aw,
      oneof: "action"
    }, {
      no: 4,
      name: "run_action",
      kind: "message",
      T: ww,
      oneof: "action"
    }, {
      no: 5,
      name: "reasoning",
      kind: "scalar",
      T: 9
    }]),
    Dw = Da.makeMessageType("aiserver.v1.DoThisForMeCheckResponse.SkipAction", [], {
      localName: "DoThisForMeCheckResponse_SkipAction"
    }),
    Pw = Da.makeMessageType("aiserver.v1.DoThisForMeCheckResponse.EditAction", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }], {
      localName: "DoThisForMeCheckResponse_EditAction"
    }),
    Aw = Da.makeMessageType("aiserver.v1.DoThisForMeCheckResponse.CreateAction", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }], {
      localName: "DoThisForMeCheckResponse_CreateAction"
    }),
    ww = Da.makeMessageType("aiserver.v1.DoThisForMeCheckResponse.RunAction", () => [{
      no: 1,
      name: "command",
      kind: "scalar",
      T: 9
    }], {
      localName: "DoThisForMeCheckResponse_RunAction"
    }),
    Fw = Da.makeMessageType("aiserver.v1.DoThisForMeRequest", () => [{
      no: 1,
      name: "generation_uuid",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "completion",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "action",
      kind: "message",
      T: bw
    }]),
    Lw = Da.makeMessageType("aiserver.v1.DoThisForMeResponse", () => [{
      no: 1,
      name: "update_status",
      kind: "message",
      T: Uw,
      oneof: "event"
    }]),
    Uw = Da.makeMessageType("aiserver.v1.DoThisForMeResponse.UpdateStatus", () => [{
      no: 1,
      name: "status",
      kind: "scalar",
      T: 9
    }], {
      localName: "DoThisForMeResponse_UpdateStatus"
    }),
    xw = Da.makeMessageType("aiserver.v1.DoThisForMeResponseWrapped", () => [{
      no: 1,
      name: "real_response",
      kind: "message",
      T: Lw,
      oneof: "response"
    }, {
      no: 2,
      name: "background_task_uuid",
      kind: "scalar",
      T: 9,
      oneof: "response"
    }]),
    Bw = Da.makeMessageType("aiserver.v1.StreamChatToolformerContinueRequest", () => [{
      no: 1,
      name: "toolformer_session_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "tool_result",
      kind: "message",
      T: ac
    }]),
    Gw = Da.makeMessageType("aiserver.v1.StreamChatToolformerResponse", () => [{
      no: 1,
      name: "toolformer_session_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 2,
      name: "output",
      kind: "message",
      T: qw,
      oneof: "response_type"
    }, {
      no: 3,
      name: "tool_action",
      kind: "message",
      T: Vw,
      oneof: "response_type"
    }, {
      no: 4,
      name: "thought",
      kind: "message",
      T: Yw,
      oneof: "response_type"
    }]),
    qw = Da.makeMessageType("aiserver.v1.StreamChatToolformerResponse.Output", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9
    }], {
      localName: "StreamChatToolformerResponse_Output"
    }),
    Yw = Da.makeMessageType("aiserver.v1.StreamChatToolformerResponse.Thought", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9
    }], {
      localName: "StreamChatToolformerResponse_Thought"
    }),
    Vw = Da.makeMessageType("aiserver.v1.StreamChatToolformerResponse.ToolAction", () => [{
      no: 1,
      name: "user_facing_text",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "raw_model_output",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "tool_call",
      kind: "message",
      T: nc
    }, {
      no: 4,
      name: "more_to_come",
      kind: "scalar",
      T: 8
    }], {
      localName: "StreamChatToolformerResponse_ToolAction"
    }),
    Jw = Da.makeMessageType("aiserver.v1.TaskInstruction", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "attached_code_chunks",
      kind: "message",
      T: Kw,
      repeated: !0
    }, {
      no: 3,
      name: "current_file",
      kind: "message",
      T: Lt
    }, {
      no: 4,
      name: "repositories",
      kind: "message",
      T: Fm,
      repeated: !0
    }, {
      no: 5,
      name: "explicit_context",
      kind: "message",
      T: Wt
    }]),
    Kw = Da.makeMessageType("aiserver.v1.TaskInstruction.CodeChunk", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "start_line_number",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "lines",
      kind: "scalar",
      T: 9,
      repeated: !0
    }], {
      localName: "TaskInstruction_CodeChunk"
    }),
    jw = Da.makeMessageType("aiserver.v1.TaskUserMessage", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "attached_code_chunks",
      kind: "message",
      T: Hw,
      repeated: !0
    }]),
    Hw = Da.makeMessageType("aiserver.v1.TaskUserMessage.CodeChunk", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "start_line_number",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "lines",
      kind: "scalar",
      T: 9,
      repeated: !0
    }], {
      localName: "TaskUserMessage_CodeChunk"
    }),
    Ww = Da.makeMessageType("aiserver.v1.PushAiThoughtRequest", () => [{
      no: 1,
      name: "thought",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "cmd_k_debug_info",
      kind: "message",
      T: ft
    }, {
      no: 3,
      name: "automated",
      kind: "scalar",
      T: 8
    }, {
      no: 4,
      name: "metadata",
      kind: "message",
      T: Xw,
      opt: !0
    }]),
    Xw = Da.makeMessageType("aiserver.v1.PushAiThoughtRequest.Metadata", () => [{
      no: 1,
      name: "accepted_hallucinated_function_event",
      kind: "message",
      T: $w,
      oneof: "event"
    }], {
      localName: "PushAiThoughtRequest_Metadata"
    }),
    $w = Da.makeMessageType("aiserver.v1.PushAiThoughtRequest.Metadata.AcceptedHallucinatedFunctionEvent", () => [{
      no: 1,
      name: "implementation_uuid",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "hallucinated_function_uuid",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "implementation",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "source",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "implementation_reqid",
      kind: "scalar",
      T: 9
    }, {
      no: 6,
      name: "plan_reqid",
      kind: "scalar",
      T: 9
    }, {
      no: 7,
      name: "reflection_reqid",
      kind: "scalar",
      T: 9
    }], {
      localName: "PushAiThoughtRequest_Metadata_AcceptedHallucinatedFunctionEvent"
    }),
    zw = Da.makeMessageType("aiserver.v1.PushAiThoughtResponse", []),
    Qw = Da.makeMessageType("aiserver.v1.CheckDoableAsTaskRequest", () => [{
      no: 1,
      name: "model_output",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "model_details",
      kind: "message",
      T: Gt
    }]),
    Zw = Da.makeMessageType("aiserver.v1.CheckDoableAsTaskResponse", () => [{
      no: 1,
      name: "doable_as_task",
      kind: "scalar",
      T: 8
    }]),
    eF = Da.makeMessageType("aiserver.v1.InterfaceAgentInitRequest", () => [{
      no: 1,
      name: "model_details",
      kind: "message",
      T: Gt
    }, {
      no: 2,
      name: "debugging_only_live_mode",
      kind: "scalar",
      T: 8
    }, {
      no: 3,
      name: "interface_agent_client_state",
      kind: "message",
      T: MC
    }]),
    nF = Da.makeMessageType("aiserver.v1.InterfaceAgentInitResponse", () => [{
      no: 1,
      name: "task_uuid",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "human_readable_title",
      kind: "scalar",
      T: 9
    }]),
    aF = Da.makeMessageType("aiserver.v1.StreamInterfaceAgentStatusRequest", () => [{
      no: 1,
      name: "task_uuid",
      kind: "scalar",
      T: 9
    }]),
    sF = Da.makeMessageType("aiserver.v1.StreamInterfaceAgentStatusResponse", () => [{
      no: 1,
      name: "status",
      kind: "message",
      T: bC
    }]),
    oF = Da.makeMessageType("aiserver.v1.TaskGetInterfaceAgentStatusRequest", () => [{
      no: 1,
      name: "interface_agent_client_state",
      kind: "message",
      T: MC
    }]),
    tF = Da.makeMessageType("aiserver.v1.TaskGetInterfaceAgentStatusResponse", () => [{
      no: 1,
      name: "status",
      kind: "message",
      T: bC
    }]),
    rF = Da.makeMessageType("aiserver.v1.TaskGetInterfaceAgentStatusResponseWrapped", () => [{
      no: 1,
      name: "real_response",
      kind: "message",
      T: tF,
      oneof: "response"
    }, {
      no: 2,
      name: "background_task_uuid",
      kind: "scalar",
      T: 9,
      oneof: "response"
    }]),
    iF = Da.makeMessageType("aiserver.v1.TaskInitRequest", () => [{
      no: 1,
      name: "instruction",
      kind: "message",
      T: Jw
    }, {
      no: 2,
      name: "model_details",
      kind: "message",
      T: Gt
    }, {
      no: 3,
      name: "debugging_only_live_mode",
      kind: "scalar",
      T: 8
    }, {
      no: 4,
      name: "engine_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    mF = Da.makeMessageType("aiserver.v1.TaskInitResponse", () => [{
      no: 1,
      name: "task_uuid",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "human_readable_title",
      kind: "scalar",
      T: 9
    }]),
    lF = Da.makeMessageType("aiserver.v1.TaskStreamLogRequest", () => [{
      no: 1,
      name: "task_uuid",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "start_sequence_number",
      kind: "scalar",
      T: 5
    }]),
    dF = Da.makeMessageType("aiserver.v1.TaskLogOutput", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9
    }]),
    cF = Da.makeMessageType("aiserver.v1.TaskLogToolAction", () => [{
      no: 1,
      name: "user_facing_text",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "raw_model_output",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "tool_call",
      kind: "message",
      T: nc
    }]),
    TF = Da.makeMessageType("aiserver.v1.TaskLogThought", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9
    }]),
    pF = Da.makeMessageType("aiserver.v1.TaskLogToolResult", () => [{
      no: 1,
      name: "tool_result",
      kind: "message",
      T: ac
    }, {
      no: 2,
      name: "action_sequence_number",
      kind: "scalar",
      T: 5
    }]),
    uF = Da.makeMessageType("aiserver.v1.TaskLogItem", () => [{
      no: 1,
      name: "sequence_number",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "is_not_done",
      kind: "scalar",
      T: 8
    }, {
      no: 3,
      name: "output",
      kind: "message",
      T: dF,
      oneof: "log_item"
    }, {
      no: 4,
      name: "tool_action",
      kind: "message",
      T: cF,
      oneof: "log_item"
    }, {
      no: 5,
      name: "thought",
      kind: "message",
      T: TF,
      oneof: "log_item"
    }, {
      no: 6,
      name: "user_message",
      kind: "message",
      T: jw,
      oneof: "log_item"
    }, {
      no: 7,
      name: "instruction",
      kind: "message",
      T: Jw,
      oneof: "log_item"
    }, {
      no: 8,
      name: "tool_result",
      kind: "message",
      T: pF,
      oneof: "log_item"
    }]),
    _F = Da.makeMessageType("aiserver.v1.TaskInfoRequest", () => [{
      no: 1,
      name: "task_uuid",
      kind: "scalar",
      T: 9
    }]),
    kF = Da.makeMessageType("aiserver.v1.TaskPauseRequest", () => [{
      no: 1,
      name: "task_uuid",
      kind: "scalar",
      T: 9
    }]),
    gF = Da.makeMessageType("aiserver.v1.TaskPauseResponse", []),
    fF = Da.makeMessageType("aiserver.v1.TaskInfoResponse", () => [{
      no: 1,
      name: "human_readable_title",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "task_status",
      kind: "enum",
      T: Da.getEnumType(LC)
    }, {
      no: 3,
      name: "last_log_sequence_number",
      kind: "scalar",
      T: 5
    }])