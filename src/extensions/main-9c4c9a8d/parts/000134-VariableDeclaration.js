const ReadFileResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReadFileResult", () => [{
      no: 1,
      name: "contents",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "did_downgrade_to_line_range",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "did_shorten_line_range",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "did_set_default_line_range",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "full_file_contents",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "outline",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 7,
      name: "start_line_one_indexed",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 8,
      name: "end_line_one_indexed_inclusive",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 9,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 10,
      name: "did_shorten_char_range",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 11,
      name: "read_full_file",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 12,
      name: "total_lines",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 13,
      name: "matching_cursor_rules",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_1__.CursorRule,
      repeated: true
    }, {
      no: 14,
      name: "file_git_context",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_1__.FileGit
    }]);

    /**
     * @generated from message aiserver.v1.ReadFileStream
     */
    const ReadFileStream = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReadFileStream", []);

    /**
     * this matches all the options you can use in vscode while searching
     * we use the vscode search by default because the user has likely configured it to have the correct ignores etc etc
     * and if claude cannot find the right thing, it can always use terminal capability to do a real ripgrep search
     *
     * @generated from message aiserver.v1.RipgrepSearchParams
     */
    const RipgrepSearchParams = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RipgrepSearchParams", () => [{
      no: 1,
      name: "options",
      kind: "message",
      T: RipgrepSearchParams_ITextQueryBuilderOptionsProto
    }, {
      no: 2,
      name: "pattern_info",
      kind: "message",
      T: RipgrepSearchParams_IPatternInfoProto
    }]);

    /**
     * @generated from message aiserver.v1.RipgrepSearchParams.IPatternInfoProto
     */
    const RipgrepSearchParams_IPatternInfoProto = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RipgrepSearchParams.IPatternInfoProto", () => [{
      no: 1,
      name: "pattern",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "is_reg_exp",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 3,
      name: "is_word_match",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 4,
      name: "word_separators",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "is_multiline",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 6,
      name: "is_unicode",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 7,
      name: "is_case_sensitive",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 8,
      name: "notebook_info",
      kind: "message",
      T: RipgrepSearchParams_IPatternInfoProto_INotebookPatternInfoProto
    }, {
      no: 9,
      name: "pattern_was_escaped",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }], {
      localName: "RipgrepSearchParams_IPatternInfoProto"
    });

    /**
     * @generated from message aiserver.v1.RipgrepSearchParams.IPatternInfoProto.INotebookPatternInfoProto
     */
    const RipgrepSearchParams_IPatternInfoProto_INotebookPatternInfoProto = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RipgrepSearchParams.IPatternInfoProto.INotebookPatternInfoProto", () => [{
      no: 1,
      name: "is_in_notebook_markdown_input",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 2,
      name: "is_in_notebook_markdown_preview",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 3,
      name: "is_in_notebook_cell_input",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 4,
      name: "is_in_notebook_cell_output",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }], {
      localName: "RipgrepSearchParams_IPatternInfoProto_INotebookPatternInfoProto"
    });

    /**
     * @generated from message aiserver.v1.RipgrepSearchParams.ITextQueryBuilderOptionsProto
     */
    const RipgrepSearchParams_ITextQueryBuilderOptionsProto = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RipgrepSearchParams.ITextQueryBuilderOptionsProto", () => [{
      no: 1,
      name: "preview_options",
      kind: "message",
      T: RipgrepSearchParams_ITextQueryBuilderOptionsProto_ITextSearchPreviewOptionsProto
    }, {
      no: 2,
      name: "file_encoding",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "surrounding_context",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 4,
      name: "is_smart_case",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 5,
      name: "notebook_search_config",
      kind: "message",
      T: RipgrepSearchParams_ITextQueryBuilderOptionsProto_INotebookSearchConfigProto
    }, {
      no: 6,
      name: "exclude_pattern",
      kind: "message",
      T: RipgrepSearchParams_ITextQueryBuilderOptionsProto_ExcludePatternProto
    }, {
      no: 7,
      name: "include_pattern",
      kind: "message",
      T: RipgrepSearchParams_ITextQueryBuilderOptionsProto_ISearchPathPatternBuilderProto
    }, {
      no: 8,
      name: "expand_patterns",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 9,
      name: "max_results",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 10,
      name: "max_file_size",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 11,
      name: "disregard_ignore_files",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 12,
      name: "disregard_global_ignore_files",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 13,
      name: "disregard_parent_ignore_files",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 14,
      name: "disregard_exclude_settings",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 15,
      name: "disregard_search_exclude_settings",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 16,
      name: "ignore_symlinks",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 17,
      name: "only_open_editors",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 18,
      name: "only_file_scheme",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 19,
      name: "reason",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 20,
      name: "extra_file_resources",
      kind: "message",
      T: RipgrepSearchParams_ITextQueryBuilderOptionsProto_ExtraFileResourcesProto
    }], {
      localName: "RipgrepSearchParams_ITextQueryBuilderOptionsProto"
    });

    /**
     * @generated from message aiserver.v1.RipgrepSearchParams.ITextQueryBuilderOptionsProto.ExtraFileResourcesProto
     */
    const RipgrepSearchParams_ITextQueryBuilderOptionsProto_ExtraFileResourcesProto = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RipgrepSearchParams.ITextQueryBuilderOptionsProto.ExtraFileResourcesProto", () => [{
      no: 1,
      name: "extra_file_resources",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }], {
      localName: "RipgrepSearchParams_ITextQueryBuilderOptionsProto_ExtraFileResourcesProto"
    });

    /**
     * @generated from message aiserver.v1.RipgrepSearchParams.ITextQueryBuilderOptionsProto.ExcludePatternProto
     */
    const RipgrepSearchParams_ITextQueryBuilderOptionsProto_ExcludePatternProto = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RipgrepSearchParams.ITextQueryBuilderOptionsProto.ExcludePatternProto", () => [{
      no: 1,
      name: "exclude_pattern",
      kind: "message",
      T: RipgrepSearchParams_ITextQueryBuilderOptionsProto_ISearchPatternBuilderProto,
      repeated: true
    }], {
      localName: "RipgrepSearchParams_ITextQueryBuilderOptionsProto_ExcludePatternProto"
    });

    /**
     * @generated from message aiserver.v1.RipgrepSearchParams.ITextQueryBuilderOptionsProto.ISearchPatternBuilderProto
     */
    const RipgrepSearchParams_ITextQueryBuilderOptionsProto_ISearchPatternBuilderProto = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RipgrepSearchParams.ITextQueryBuilderOptionsProto.ISearchPatternBuilderProto", () => [{
      no: 1,
      name: "uri",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 2,
      name: "pattern",
      kind: "message",
      T: RipgrepSearchParams_ITextQueryBuilderOptionsProto_ISearchPathPatternBuilderProto
    }], {
      localName: "RipgrepSearchParams_ITextQueryBuilderOptionsProto_ISearchPatternBuilderProto"
    });

    /**
     * @generated from message aiserver.v1.RipgrepSearchParams.ITextQueryBuilderOptionsProto.ISearchPathPatternBuilderProto
     */
    const RipgrepSearchParams_ITextQueryBuilderOptionsProto_ISearchPathPatternBuilderProto = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RipgrepSearchParams.ITextQueryBuilderOptionsProto.ISearchPathPatternBuilderProto", () => [{
      no: 1,
      name: "pattern",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 2,
      name: "patterns",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }], {
      localName: "RipgrepSearchParams_ITextQueryBuilderOptionsProto_ISearchPathPatternBuilderProto"
    });

    /**
     * @generated from message aiserver.v1.RipgrepSearchParams.ITextQueryBuilderOptionsProto.ITextSearchPreviewOptionsProto
     */
    const RipgrepSearchParams_ITextQueryBuilderOptionsProto_ITextSearchPreviewOptionsProto = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RipgrepSearchParams.ITextQueryBuilderOptionsProto.ITextSearchPreviewOptionsProto", () => [{
      no: 1,
      name: "match_lines",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "chars_per_line",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }], {
      localName: "RipgrepSearchParams_ITextQueryBuilderOptionsProto_ITextSearchPreviewOptionsProto"
    });

    /**
     * @generated from message aiserver.v1.RipgrepSearchParams.ITextQueryBuilderOptionsProto.INotebookSearchConfigProto
     */
    const RipgrepSearchParams_ITextQueryBuilderOptionsProto_INotebookSearchConfigProto = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RipgrepSearchParams.ITextQueryBuilderOptionsProto.INotebookSearchConfigProto", () => [{
      no: 1,
      name: "include_markup_input",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "include_markup_preview",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "include_code_input",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "include_output",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }], {
      localName: "RipgrepSearchParams_ITextQueryBuilderOptionsProto_INotebookSearchConfigProto"
    });

    /**
     * @generated from message aiserver.v1.RipgrepSearchResult
     */
    const RipgrepSearchResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RipgrepSearchResult", () => [{
      no: 1,
      name: "internal",
      kind: "message",
      T: RipgrepSearchResultInternal
    }]);

    /**
     * @generated from message aiserver.v1.RipgrepSearchResultInternal
     */
    const RipgrepSearchResultInternal = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RipgrepSearchResultInternal", () => [{
      no: 1,
      name: "results",
      kind: "message",
      T: RipgrepSearchResultInternal_IFileMatch,
      repeated: true
    }, {
      no: 2,
      name: "exit",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(RipgrepSearchResultInternal_SearchCompletionExitCode),
      opt: true
    }, {
      no: 3,
      name: "limit_hit",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 4,
      name: "messages",
      kind: "message",
      T: RipgrepSearchResultInternal_ITextSearchCompleteMessage,
      repeated: true
    }, {
      no: 5,
      name: "file_search_stats",
      kind: "message",
      T: RipgrepSearchResultInternal_IFileSearchStats,
      oneof: "stats"
    }, {
      no: 6,
      name: "text_search_stats",
      kind: "message",
      T: RipgrepSearchResultInternal_ITextSearchStats,
      oneof: "stats"
    }]);

    /**
     * @generated from enum aiserver.v1.RipgrepSearchResultInternal.TextSearchCompleteMessageType
     */
    const RipgrepSearchResultInternal_TextSearchCompleteMessageType = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.RipgrepSearchResultInternal.TextSearchCompleteMessageType", [{
      no: 0,
      name: "TEXT_SEARCH_COMPLETE_MESSAGE_TYPE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "TEXT_SEARCH_COMPLETE_MESSAGE_TYPE_INFORMATION",
      localName: "INFORMATION"
    }, {
      no: 2,
      name: "TEXT_SEARCH_COMPLETE_MESSAGE_TYPE_WARNING",
      localName: "WARNING"
    }]);

    /**
     * @generated from enum aiserver.v1.RipgrepSearchResultInternal.SearchCompletionExitCode
     */
    const RipgrepSearchResultInternal_SearchCompletionExitCode = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.RipgrepSearchResultInternal.SearchCompletionExitCode", [{
      no: 0,
      name: "SEARCH_COMPLETION_EXIT_CODE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "SEARCH_COMPLETION_EXIT_CODE_NORMAL",
      localName: "NORMAL"
    }, {
      no: 2,
      name: "SEARCH_COMPLETION_EXIT_CODE_NEW_SEARCH_STARTED",
      localName: "NEW_SEARCH_STARTED"
    }]);

    /**
     * @generated from message aiserver.v1.RipgrepSearchResultInternal.IFileMatch
     */
    const RipgrepSearchResultInternal_IFileMatch = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RipgrepSearchResultInternal.IFileMatch", () => [{
      no: 1,
      name: "resource",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "results",
      kind: "message",
      T: RipgrepSearchResultInternal_ITextSearchResult,
      repeated: true
    }], {
      localName: "RipgrepSearchResultInternal_IFileMatch"
    });

    /**
     * @generated from message aiserver.v1.RipgrepSearchResultInternal.ITextSearchResult
     */
    const RipgrepSearchResultInternal_ITextSearchResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RipgrepSearchResultInternal.ITextSearchResult", () => [{
      no: 1,
      name: "match",
      kind: "message",
      T: RipgrepSearchResultInternal_ITextSearchMatch,
      oneof: "result"
    }, {
      no: 2,
      name: "context",
      kind: "message",
      T: RipgrepSearchResultInternal_ITextSearchContext,
      oneof: "result"
    }], {
      localName: "RipgrepSearchResultInternal_ITextSearchResult"
    });

    /**
     * @generated from message aiserver.v1.RipgrepSearchResultInternal.ITextSearchMatch
     */
    const RipgrepSearchResultInternal_ITextSearchMatch = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RipgrepSearchResultInternal.ITextSearchMatch", () => [{
      no: 1,
      name: "uri",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 2,
      name: "range_locations",
      kind: "message",
      T: RipgrepSearchResultInternal_ISearchRangeSetPairing,
      repeated: true
    }, {
      no: 3,
      name: "preview_text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "webview_index",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 5,
      name: "cell_fragment",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }], {
      localName: "RipgrepSearchResultInternal_ITextSearchMatch"
    });

    /**
     * @generated from message aiserver.v1.RipgrepSearchResultInternal.ITextSearchContext
     */
    const RipgrepSearchResultInternal_ITextSearchContext = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RipgrepSearchResultInternal.ITextSearchContext", () => [{
      no: 1,
      name: "uri",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 2,
      name: "text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "line_number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }], {
      localName: "RipgrepSearchResultInternal_ITextSearchContext"
    });

    /**
     * @generated from message aiserver.v1.RipgrepSearchResultInternal.ISearchRangeSetPairing
     */
    const RipgrepSearchResultInternal_ISearchRangeSetPairing = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RipgrepSearchResultInternal.ISearchRangeSetPairing", () => [{
      no: 1,
      name: "source",
      kind: "message",
      T: RipgrepSearchResultInternal_ISearchRange
    }, {
      no: 2,
      name: "preview",
      kind: "message",
      T: RipgrepSearchResultInternal_ISearchRange
    }], {
      localName: "RipgrepSearchResultInternal_ISearchRangeSetPairing"
    });

    /**
     * @generated from message aiserver.v1.RipgrepSearchResultInternal.ISearchRange
     */
    const RipgrepSearchResultInternal_ISearchRange = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RipgrepSearchResultInternal.ISearchRange", () => [{
      no: 1,
      name: "start_line_number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "start_column",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "end_line_number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "end_column",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }], {
      localName: "RipgrepSearchResultInternal_ISearchRange"
    });

    /**
     * @generated from message aiserver.v1.RipgrepSearchResultInternal.ITextSearchCompleteMessage
     */
    const RipgrepSearchResultInternal_ITextSearchCompleteMessage = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RipgrepSearchResultInternal.ITextSearchCompleteMessage", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "type",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(RipgrepSearchResultInternal_TextSearchCompleteMessageType)
    }, {
      no: 3,
      name: "trusted",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }], {
      localName: "RipgrepSearchResultInternal_ITextSearchCompleteMessage"
    });

    /**
     * @generated from message aiserver.v1.RipgrepSearchResultInternal.IFileSearchStats
     */
    const RipgrepSearchResultInternal_IFileSearchStats = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RipgrepSearchResultInternal.IFileSearchStats", () => [{
      no: 1,
      name: "from_cache",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "search_engine_stats",
      kind: "message",
      T: RipgrepSearchResultInternal_ISearchEngineStats,
      oneof: "detail_stats"
    }, {
      no: 3,
      name: "cached_search_stats",
      kind: "message",
      T: RipgrepSearchResultInternal_ICachedSearchStats,
      oneof: "detail_stats"
    }, {
      no: 4,
      name: "file_search_provider_stats",
      kind: "message",
      T: RipgrepSearchResultInternal_IFileSearchProviderStats,
      oneof: "detail_stats"
    }, {
      no: 5,
      name: "result_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 6,
      name: "type",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(RipgrepSearchResultInternal_IFileSearchStats_FileSearchProviderType)
    }, {
      no: 7,
      name: "sorting_time",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }], {
      localName: "RipgrepSearchResultInternal_IFileSearchStats"
    });

    /**
     * @generated from enum aiserver.v1.RipgrepSearchResultInternal.IFileSearchStats.FileSearchProviderType
     */
    const RipgrepSearchResultInternal_IFileSearchStats_FileSearchProviderType = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.RipgrepSearchResultInternal.IFileSearchStats.FileSearchProviderType", [{
      no: 0,
      name: "FILE_SEARCH_PROVIDER_TYPE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "FILE_SEARCH_PROVIDER_TYPE_FILE_SEARCH_PROVIDER",
      localName: "FILE_SEARCH_PROVIDER"
    }, {
      no: 2,
      name: "FILE_SEARCH_PROVIDER_TYPE_SEARCH_PROCESS",
      localName: "SEARCH_PROCESS"
    }]);

    /**
     * @generated from message aiserver.v1.RipgrepSearchResultInternal.ITextSearchStats
     */
    const RipgrepSearchResultInternal_ITextSearchStats = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RipgrepSearchResultInternal.ITextSearchStats", () => [{
      no: 1,
      name: "type",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(RipgrepSearchResultInternal_ITextSearchStats_TextSearchProviderType)
    }], {
      localName: "RipgrepSearchResultInternal_ITextSearchStats"
    });

    /**
     * @generated from enum aiserver.v1.RipgrepSearchResultInternal.ITextSearchStats.TextSearchProviderType
     */
    const RipgrepSearchResultInternal_ITextSearchStats_TextSearchProviderType = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.RipgrepSearchResultInternal.ITextSearchStats.TextSearchProviderType", [{
      no: 0,
      name: "TEXT_SEARCH_PROVIDER_TYPE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "TEXT_SEARCH_PROVIDER_TYPE_TEXT_SEARCH_PROVIDER",
      localName: "TEXT_SEARCH_PROVIDER"
    }, {
      no: 2,
      name: "TEXT_SEARCH_PROVIDER_TYPE_SEARCH_PROCESS",
      localName: "SEARCH_PROCESS"
    }, {
      no: 3,
      name: "TEXT_SEARCH_PROVIDER_TYPE_AI_TEXT_SEARCH_PROVIDER",
      localName: "AI_TEXT_SEARCH_PROVIDER"
    }]);

    /**
     * @generated from message aiserver.v1.RipgrepSearchResultInternal.ISearchEngineStats
     */
    const RipgrepSearchResultInternal_ISearchEngineStats = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RipgrepSearchResultInternal.ISearchEngineStats", () => [{
      no: 1,
      name: "file_walk_time",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "directories_walked",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "files_walked",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "cmd_time",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 5,
      name: "cmd_result_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }], {
      localName: "RipgrepSearchResultInternal_ISearchEngineStats"
    });

    /**
     * @generated from message aiserver.v1.RipgrepSearchResultInternal.ICachedSearchStats
     */
    const RipgrepSearchResultInternal_ICachedSearchStats = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RipgrepSearchResultInternal.ICachedSearchStats", () => [{
      no: 1,
      name: "cache_was_resolved",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "cache_lookup_time",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "cache_filter_time",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "cache_entry_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }], {
      localName: "RipgrepSearchResultInternal_ICachedSearchStats"
    });

    /**
     * @generated from message aiserver.v1.RipgrepSearchResultInternal.IFileSearchProviderStats
     */
    const RipgrepSearchResultInternal_IFileSearchProviderStats = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RipgrepSearchResultInternal.IFileSearchProviderStats", () => [{
      no: 1,
      name: "provider_time",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "post_process_time",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }], {
      localName: "RipgrepSearchResultInternal_IFileSearchProviderStats"
    });

    /**
     * @generated from message aiserver.v1.RipgrepSearchStream
     */
    const RipgrepSearchStream = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RipgrepSearchStream", () => [{
      no: 1,
      name: "query",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ReadSemsearchFilesParams
     */
    const ReadSemsearchFilesParams = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReadSemsearchFilesParams", () => [{
      no: 1,
      name: "repository_info",
      kind: "message",
      T: _repository_pb_js__WEBPACK_IMPORTED_MODULE_7__.RepositoryInfo
    }, {
      no: 2,
      name: "code_results",
      kind: "message",
      T: _repository_pb_js__WEBPACK_IMPORTED_MODULE_7__.CodeResult,
      repeated: true
    }, {
      no: 3,
      name: "query",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "pr_references",
      kind: "message",
      T: PullRequestReference,
      repeated: true
    }, {
      no: 5,
      name: "pr_search_on",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.MissingFile
     */
    const MissingFile = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.MissingFile", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "missing_reason",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(MissingFile_MissingReason)
    }, {
      no: 3,
      name: "num_lines",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from enum aiserver.v1.MissingFile.MissingReason
     */
    const MissingFile_MissingReason = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.MissingFile.MissingReason", [{
      no: 0,
      name: "MISSING_REASON_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "MISSING_REASON_TOO_LARGE",
      localName: "TOO_LARGE"
    }, {
      no: 2,
      name: "MISSING_REASON_NOT_FOUND",
      localName: "NOT_FOUND"
    }]);

    /**
     * @generated from message aiserver.v1.Knowledge
     */
    const Knowledge = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.Knowledge", () => [{
      no: 1,
      name: "knowledge",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ToolPullRequestResult
     */
    const ToolPullRequestResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ToolPullRequestResult", () => [{
      no: 1,
      name: "sha",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "full_pr_contents",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "score",
      kind: "scalar",
      T: 2 /* ScalarType.FLOAT */
    }, {
      no: 4,
      name: "title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "summary",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "pr_number",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */,
      opt: true
    }, {
      no: 7,
      name: "changed_files",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 8,
      name: "author",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 9,
      name: "date",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ReadSemsearchFilesResult
     */
    const ReadSemsearchFilesResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReadSemsearchFilesResult", () => [{
      no: 1,
      name: "code_results",
      kind: "message",
      T: _repository_pb_js__WEBPACK_IMPORTED_MODULE_7__.CodeResult,
      repeated: true
    }, {
      no: 2,
      name: "all_files",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_1__.File,
      repeated: true
    }, {
      no: 3,
      name: "missing_files",
      kind: "message",
      T: MissingFile,
      repeated: true
    }, {
      no: 4,
      name: "knowledge_results",
      kind: "message",
      T: Knowledge,
      repeated: true
    }, {
      no: 5,
      name: "pr_results",
      kind: "message",
      T: ToolPullRequestResult,
      repeated: true
    }, {
      no: 6,
      name: "git_remote_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 7,
      name: "pr_hydration_timed_out",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ReadSemsearchFilesStream
     */
    const ReadSemsearchFilesStream = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReadSemsearchFilesStream", () => [{
      no: 1,
      name: "num_files",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.SemanticSearchFullParams
     */
    const SemanticSearchFullParams = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SemanticSearchFullParams", () => [{
      no: 1,
      name: "repository_info",
      kind: "message",
      T: _repository_pb_js__WEBPACK_IMPORTED_MODULE_7__.RepositoryInfo
    }, {
      no: 2,
      name: "query",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "include_pattern",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "exclude_pattern",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "top_k",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 6,
      name: "pr_references",
      kind: "message",
      T: PullRequestReference,
      repeated: true
    }, {
      no: 7,
      name: "pr_search_on",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 8,
      name: "explanation",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 9,
      name: "code_results",
      kind: "message",
      T: _repository_pb_js__WEBPACK_IMPORTED_MODULE_7__.CodeResult,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.SemanticSearchFullResult
     */
    const SemanticSearchFullResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SemanticSearchFullResult", () => [{
      no: 1,
      name: "code_results",
      kind: "message",
      T: _repository_pb_js__WEBPACK_IMPORTED_MODULE_7__.CodeResult,
      repeated: true
    }, {
      no: 2,
      name: "all_files",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_1__.File,
      repeated: true
    }, {
      no: 3,
      name: "missing_files",
      kind: "message",
      T: MissingFile,
      repeated: true
    }, {
      no: 4,
      name: "knowledge_results",
      kind: "message",
      T: Knowledge,
      repeated: true
    }, {
      no: 5,
      name: "pr_results",
      kind: "message",
      T: ToolPullRequestResult,
      repeated: true
    }, {
      no: 6,
      name: "git_remote_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 7,
      name: "pr_hydration_timed_out",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.SemanticSearchFullStream
     */
    const SemanticSearchFullStream = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SemanticSearchFullStream", () => [{
      no: 1,
      name: "num_files",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.DeleteFileParams
     */
    const DeleteFileParams = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeleteFileParams", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);