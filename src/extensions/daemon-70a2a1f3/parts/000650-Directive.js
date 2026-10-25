"use strict";

    init_esm2();
    init_utils_pb2();
    init_lsp_subgraph_pb();
    init_filesyncserver_pb();
    init_repository_pb();
    init_bugbot_pb();
    init_compact();
    __protoPackage142 = "aiserver.v1.";
    __protoMessage3134 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage142;
      }
    };
    CppSource = enumType2(proto3, __protoPackage142, "CppSource", [[0, "UNSPECIFIED"], [1, "LINE_CHANGE"], [2, "TYPING"], [3, "OPTION_HOLD"], [4, "LINTER_ERRORS"], [5, "PARAMETER_HINTS"], [6, "CURSOR_PREDICTION"], [7, "MANUAL_TRIGGER"], [8, "EDITOR_CHANGE"], [9, "LSP_SUGGESTIONS"]], 1);
    CppIntentInfo = class _CppIntentInfo extends __protoMessage3134 {
      constructor(data) {
        super();
        this.source = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CppIntentInfo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CppIntentInfo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CppIntentInfo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CppIntentInfo, a, b2);
      }
      static $() {
        return ["CppIntentInfo|1 source 9"];
      }
    };
    LspSuggestion = class _LspSuggestion extends __protoMessage3134 {
      constructor(data) {
        super();
        this.label = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _LspSuggestion().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _LspSuggestion().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _LspSuggestion().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LspSuggestion, a, b2);
      }
      static $() {
        return ["LspSuggestion|1 label 9"];
      }
    };
    LspSuggestedItems = class _LspSuggestedItems extends __protoMessage3134 {
      constructor(data) {
        super();
        this.suggestions = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _LspSuggestedItems().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _LspSuggestedItems().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _LspSuggestedItems().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LspSuggestedItems, a, b2);
      }
      static $() {
        return ["LspSuggestedItems|1 suggestions #0*", LspSuggestion];
      }
    };
    ShouldTurnOnCppOnboardingRequest = class _ShouldTurnOnCppOnboardingRequest extends __protoMessage3134 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ShouldTurnOnCppOnboardingRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ShouldTurnOnCppOnboardingRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ShouldTurnOnCppOnboardingRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ShouldTurnOnCppOnboardingRequest, a, b2);
      }
      static $() {
        return ["ShouldTurnOnCppOnboardingRequest"];
      }
    };
    ShouldTurnOnCppOnboardingResponse = class _ShouldTurnOnCppOnboardingResponse extends __protoMessage3134 {
      constructor(data) {
        super();
        this.shouldTurnOnCppOnboarding = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ShouldTurnOnCppOnboardingResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ShouldTurnOnCppOnboardingResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ShouldTurnOnCppOnboardingResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ShouldTurnOnCppOnboardingResponse, a, b2);
      }
      static $() {
        return ["ShouldTurnOnCppOnboardingResponse|1 should_turn_on_cpp_onboarding 8"];
      }
    };
    StreamCppRequest = class _StreamCppRequest extends __protoMessage3134 {
      constructor(data) {
        super();
        this.diffHistory = [];
        this.contextItems = [];
        this.diffHistoryKeys = [];
        this.fileDiffHistories = [];
        this.mergedDiffHistories = [];
        this.blockDiffPatches = [];
        this.parameterHints = [];
        this.lspContexts = [];
        this.additionalFiles = [];
        this.filesyncUpdates = [];
        this.timeSinceRequestStart = 0;
        this.timeAtRequestSend = 0;
        this.codeResults = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamCppRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamCppRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamCppRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamCppRequest, a, b2);
      }
      static $() {
        return ["StreamCppRequest|1 current_file #0|2 diff_history 9*|3 model_name 9?|4 linter_errors #1?|13 context_items #2*|5 diff_history_keys 9*|6 give_debug_output 8?|7 file_diff_histories #3*|8 merged_diff_histories #3*|9 block_diff_patches #4*|10 is_nightly 8?|11 is_debug 8?|12 immediately_ack 8?|17 enable_more_context 8?|14 parameter_hints #5*|15 lsp_contexts #6*|16 cpp_intent_info #7?|18 workspace_id 9?|19 additional_files #8*|20 control_token #9?|21 client_time 1?|22 filesync_updates #10*|23 time_since_request_start 1|24 time_at_request_send 1|25 client_timezone_offset 1?|26 lsp_suggested_items #11?|27 supports_cpt 8?|28 supports_crlf_cpt 8?|29 code_results #12*", CurrentFileInfo, LinterErrors, CppContextItem, CppFileDiffHistory, BlockDiffPatch, CppParameterHint, LspSubgraphFullContext, CppIntentInfo, AdditionalFile, StreamCppRequest_ControlToken, FilesyncUpdateWithModelVersion, LspSuggestedItems, CodeResult];
      }
    };
    StreamCppRequest_ControlToken = enumType2(proto3, __protoPackage142, "StreamCppRequest.ControlToken", [[0, "UNSPECIFIED"], [1, "QUIET"], [2, "LOUD"], [3, "OP"]], 1);
    StreamCppResponse = class _StreamCppResponse extends __protoMessage3134 {
      constructor(data) {
        super();
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamCppResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamCppResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamCppResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamCppResponse, a, b2);
      }
      static $() {
        return ["StreamCppResponse|1 text 9|2 suggestion_start_line 5?|3 suggestion_confidence 5?|4 done_stream 8?|5 debug_model_output 9?|6 debug_model_input 9?|7 debug_stream_time 9?|8 debug_total_time 9?|9 debug_ttft_time 9?|10 debug_server_timing 9?|11 range_to_replace #0?|12 cursor_prediction_target #1?|13 done_edit 8?|14 model_info #2?|15 begin_edit 8?|16 should_remove_leading_eol 8?|17 binding_id 9?", LineRange, StreamCppResponse_CursorPredictionTarget, StreamCppResponse_ModelInfo];
      }
    };
    StreamCppResponse_CursorPredictionTarget = class _StreamCppResponse_CursorPredictionTarget extends __protoMessage3134 {
      constructor(data) {
        super();
        this.relativePath = "";
        this.lineNumberOneIndexed = 0;
        this.expectedContent = "";
        this.shouldRetriggerCpp = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamCppResponse_CursorPredictionTarget().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamCppResponse_CursorPredictionTarget().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamCppResponse_CursorPredictionTarget().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamCppResponse_CursorPredictionTarget, a, b2);
      }
      static $() {
        return ["StreamCppResponse.CursorPredictionTarget|1 relative_path 9|2 line_number_one_indexed 5|3 expected_content 9|4 should_retrigger_cpp 8"];
      }
    };
    StreamCppResponse_ModelInfo = class _StreamCppResponse_ModelInfo extends __protoMessage3134 {
      constructor(data) {
        super();
        this.isFusedCursorPredictionModel = false;
        this.isMultidiffModel = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamCppResponse_ModelInfo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamCppResponse_ModelInfo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamCppResponse_ModelInfo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamCppResponse_ModelInfo, a, b2);
      }
      static $() {
        return ["StreamCppResponse.ModelInfo|1 is_fused_cursor_prediction_model 8|2 is_multidiff_model 8"];
      }
    };
    CppConfigRequest = class _CppConfigRequest extends __protoMessage3134 {
      constructor(data) {
        super();
        this.model = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CppConfigRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CppConfigRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CppConfigRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CppConfigRequest, a, b2);
      }
      static $() {
        return ["CppConfigRequest|1 is_nightly 8?|2 model 9|3 supports_cpt 8?"];
      }
    };
    CppConfigResponse = class _CppConfigResponse extends __protoMessage3134 {
      constructor(data) {
        super();
        this.heuristics = [];
        this.excludeRecentlyViewedFilesPatterns = [];
        this.enableRvfTracking = false;
        this.globalDebounceDurationMillis = 0;
        this.clientDebounceDurationMillis = 0;
        this.cppUrl = "";
        this.useWhitespaceDiffHistory = false;
        this.enableFilesyncDebounceSkipping = false;
        this.checkFilesyncHashPercent = 0;
        this.geoCppBackendUrl = "";
        this.isFusedCursorPredictionModel = false;
        this.includeUnchangedLines = false;
        this.shouldFetchRvfText = false;
        this.allowsTabChunks = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CppConfigResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CppConfigResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CppConfigResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CppConfigResponse, a, b2);
      }
      static $() {
        return ["CppConfigResponse|1 above_radius 5?|2 below_radius 5?|4 merge_behavior #0?|5 is_on 8?|6 is_ghost_text 8?|7 should_let_user_enable_cpp_even_if_not_pro 8?|8 heuristics #1*|9 exclude_recently_viewed_files_patterns 9*|10 enable_rvf_tracking 8|11 global_debounce_duration_millis 5|12 client_debounce_duration_millis 5|13 cpp_url 9|14 use_whitespace_diff_history 8|15 import_prediction_config #2|16 enable_filesync_debounce_skipping 8|17 check_filesync_hash_percent 2|18 geo_cpp_backend_url 9|19 recently_rejected_edit_thresholds #3?|20 is_fused_cursor_prediction_model 8|21 include_unchanged_lines 8|22 should_fetch_rvf_text 8|23 max_number_of_cleared_suggestions_since_last_accept 5?|24 suggestion_hint_config #4?|25 allows_tab_chunks 8|26 tab_context_refresh_debounce_ms 5?|27 tab_context_refresh_editor_change_debounce_ms 5?", CppConfigResponse_MergeBehavior, CppConfigResponse_Heuristic, CppConfigResponse_ImportPredictionConfig, CppConfigResponse_RecentlyRejectedEditThresholds, CppConfigResponse_SuggestionHintConfig];
      }
    };
    CppConfigResponse_Heuristic = enumType2(proto3, __protoPackage142, "CppConfigResponse.Heuristic", [[0, "UNSPECIFIED"], [1, "LOTS_OF_ADDED_TEXT"], [2, "DUPLICATING_LINE_AFTER_SUGGESTION"], [3, "DUPLICATING_MULTIPLE_LINES_AFTER_SUGGESTION"], [4, "REVERTING_USER_CHANGE"], [5, "OUTPUT_EXTENDS_BEYOND_RANGE_AND_IS_REPEATED"], [6, "SUGGESTING_RECENTLY_REJECTED_EDIT"]], 1);
    CppConfigResponse_ImportPredictionConfig = class _CppConfigResponse_ImportPredictionConfig extends __protoMessage3134 {
      constructor(data) {
        super();
        this.isDisabledByBackend = false;
        this.shouldTurnOnAutomatically = false;
        this.pythonEnabled = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CppConfigResponse_ImportPredictionConfig().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CppConfigResponse_ImportPredictionConfig().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CppConfigResponse_ImportPredictionConfig().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CppConfigResponse_ImportPredictionConfig, a, b2);
      }
      static $() {
        return ["CppConfigResponse.ImportPredictionConfig|1 is_disabled_by_backend 8|2 should_turn_on_automatically 8|3 python_enabled 8"];
      }
    };
    CppConfigResponse_MergeBehavior = class _CppConfigResponse_MergeBehavior extends __protoMessage3134 {
      constructor(data) {
        super();
        this.type = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CppConfigResponse_MergeBehavior().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CppConfigResponse_MergeBehavior().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CppConfigResponse_MergeBehavior().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CppConfigResponse_MergeBehavior, a, b2);
      }
      static $() {
        return ["CppConfigResponse.MergeBehavior|1 type 9|2 limit 5?|3 radius 5?"];
      }
    };
    CppConfigResponse_RecentlyRejectedEditThresholds = class _CppConfigResponse_RecentlyRejectedEditThresholds extends __protoMessage3134 {
      constructor(data) {
        super();
        this.hardRejectThreshold = 0;
        this.softRejectThreshold = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CppConfigResponse_RecentlyRejectedEditThresholds().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CppConfigResponse_RecentlyRejectedEditThresholds().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CppConfigResponse_RecentlyRejectedEditThresholds().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CppConfigResponse_RecentlyRejectedEditThresholds, a, b2);
      }
      static $() {
        return ["CppConfigResponse.RecentlyRejectedEditThresholds|1 hard_reject_threshold 5|2 soft_reject_threshold 5"];
      }
    };
    CppConfigResponse_SuggestionHintConfig = class _CppConfigResponse_SuggestionHintConfig extends __protoMessage3134 {
      constructor(data) {
        super();
        this.importantLspExtensions = [];
        this.enabledForPathExtensions = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CppConfigResponse_SuggestionHintConfig().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CppConfigResponse_SuggestionHintConfig().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CppConfigResponse_SuggestionHintConfig().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CppConfigResponse_SuggestionHintConfig, a, b2);
      }
      static $() {
        return ["CppConfigResponse.SuggestionHintConfig|1 important_lsp_extensions 9*|2 enabled_for_path_extensions 9*"];
      }
    };
    SuggestedEdit = class _SuggestedEdit extends __protoMessage3134 {
      constructor(data) {
        super();
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SuggestedEdit().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SuggestedEdit().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SuggestedEdit().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SuggestedEdit, a, b2);
      }
      static $() {
        return ["SuggestedEdit|1 edit_range #0|2 text 9", SimpleRange];
      }
    };
    GetCppEditClassificationRequest = class _GetCppEditClassificationRequest extends __protoMessage3134 {
      constructor(data) {
        super();
        this.suggestedEdits = [];
        this.markerTouchesGreen = false;
        this.currentFileContentsForLinterErrors = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetCppEditClassificationRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetCppEditClassificationRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetCppEditClassificationRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetCppEditClassificationRequest, a, b2);
      }
      static $() {
        return ["GetCppEditClassificationRequest|1 cpp_request #0|25 suggested_edits #1*|26 marker_touches_green 8|27 current_file_contents_for_linter_errors 9", StreamCppRequest, SuggestedEdit];
      }
    };
    GetCppEditClassificationResponse = class _GetCppEditClassificationResponse extends __protoMessage3134 {
      constructor(data) {
        super();
        this.scoredEdits = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetCppEditClassificationResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetCppEditClassificationResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetCppEditClassificationResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetCppEditClassificationResponse, a, b2);
      }
      static $() {
        return ["GetCppEditClassificationResponse|1 scored_edits #0*|2 noop_edit #0|3 should_noop 8?|4 generation_edit #0", GetCppEditClassificationResponse_ScoredEdit];
      }
    };
    GetCppEditClassificationResponse_LogProbs = class _GetCppEditClassificationResponse_LogProbs extends __protoMessage3134 {
      constructor(data) {
        super();
        this.tokens = [];
        this.tokenLogprobs = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetCppEditClassificationResponse_LogProbs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetCppEditClassificationResponse_LogProbs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetCppEditClassificationResponse_LogProbs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetCppEditClassificationResponse_LogProbs, a, b2);
      }
      static $() {
        return ["GetCppEditClassificationResponse.LogProbs|1 tokens 9*|2 token_logprobs 1*"];
      }
    };
    GetCppEditClassificationResponse_ScoredEdit = class _GetCppEditClassificationResponse_ScoredEdit extends __protoMessage3134 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetCppEditClassificationResponse_ScoredEdit().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetCppEditClassificationResponse_ScoredEdit().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetCppEditClassificationResponse_ScoredEdit().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetCppEditClassificationResponse_ScoredEdit, a, b2);
      }
      static $() {
        return ["GetCppEditClassificationResponse.ScoredEdit|1 edit #0|2 log_probs #1", SuggestedEdit, GetCppEditClassificationResponse_LogProbs];
      }
    };
    AdditionalFile = class _AdditionalFile extends __protoMessage3134 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.isOpen = false;
        this.visibleRangeContent = [];
        this.startLineNumberOneIndexed = [];
        this.visibleRanges = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AdditionalFile().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AdditionalFile().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AdditionalFile().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AdditionalFile, a, b2);
      }
      static $() {
        return ["AdditionalFile|1 relative_workspace_path 9|2 is_open 8|3 visible_range_content 9*|4 last_viewed_at 1?|5 start_line_number_one_indexed 5*|6 visible_ranges #0*", LineRange];
      }
    };
    CppFileDiffHistory = class _CppFileDiffHistory extends __protoMessage3134 {
      constructor(data) {
        super();
        this.fileName = "";
        this.diffHistory = [];
        this.diffHistoryTimestamps = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CppFileDiffHistory().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CppFileDiffHistory().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CppFileDiffHistory().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CppFileDiffHistory, a, b2);
      }
      static $() {
        return ["CppFileDiffHistory|1 file_name 9|2 diff_history 9*|3 diff_history_timestamps 1*"];
      }
    };
    RefreshTabContextRequest = class _RefreshTabContextRequest extends __protoMessage3134 {
      constructor(data) {
        super();
        this.fileDiffHistories = [];
        this.additionalFiles = [];
        this.timeSinceRequestStart = 0;
        this.timeAtRequestSend = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RefreshTabContextRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RefreshTabContextRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RefreshTabContextRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RefreshTabContextRequest, a, b2);
      }
      static $() {
        return ["RefreshTabContextRequest|1 current_file #0|2 model_name 9?|3 linter_errors #1?|4 file_diff_histories #2*|5 additional_files #3*|6 client_time 1?|7 time_since_request_start 1|8 time_at_request_send 1|9 is_debug 8?|10 workspace_id 9?|11 supports_cpt 8?|12 supports_crlf_cpt 8?|13 repository_info #4", CurrentFileInfo, LinterErrors, CppFileDiffHistory, AdditionalFile, RepositoryInfo];
      }
    };
    RefreshTabContextResponse = class _RefreshTabContextResponse extends __protoMessage3134 {
      constructor(data) {
        super();
        this.codeResults = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RefreshTabContextResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RefreshTabContextResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RefreshTabContextResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RefreshTabContextResponse, a, b2);
      }
      static $() {
        return ["RefreshTabContextResponse|1 code_results #0*", CodeResult];
      }
    };
    CppContextItem = class _CppContextItem extends __protoMessage3134 {
      constructor(data) {
        super();
        this.contents = "";
        this.relativeWorkspacePath = "";
        this.score = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CppContextItem().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CppContextItem().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CppContextItem().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CppContextItem, a, b2);
      }
      static $() {
        return ["CppContextItem|1 contents 9|2 symbol 9?|3 relative_workspace_path 9|4 score 2"];
      }
    };
    CppParameterHint = class _CppParameterHint extends __protoMessage3134 {
      constructor(data) {
        super();
        this.label = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CppParameterHint().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CppParameterHint().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CppParameterHint().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CppParameterHint, a, b2);
      }
      static $() {
        return ["CppParameterHint|1 label 9|2 documentation 9?"];
      }
    };
    IRange = class _IRange extends __protoMessage3134 {
      constructor(data) {
        super();
        this.startLineNumber = 0;
        this.startColumn = 0;
        this.endLineNumber = 0;
        this.endColumn = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _IRange().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _IRange().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _IRange().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_IRange, a, b2);
      }
      static $() {
        return ["IRange|1 start_line_number 5|2 start_column 5|3 end_line_number 5|4 end_column 5"];
      }
    };
    OneIndexedPosition = class _OneIndexedPosition extends __protoMessage3134 {
      constructor(data) {
        super();
        this.lineNumberOneIndexed = 0;
        this.columnOneIndexed = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _OneIndexedPosition().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _OneIndexedPosition().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _OneIndexedPosition().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_OneIndexedPosition, a, b2);
      }
      static $() {
        return ["OneIndexedPosition|1 line_number_one_indexed 5|2 column_one_indexed 5"];
      }
    };
    CursorSelection = class _CursorSelection extends __protoMessage3134 {
      constructor(data) {
        super();
        this.selectionStartLineNumber = 0;
        this.selectionStartColumn = 0;
        this.positionLineNumber = 0;
        this.positionColumn = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CursorSelection().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CursorSelection().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CursorSelection().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CursorSelection, a, b2);
      }
      static $() {
        return ["CursorSelection|1 selection_start_line_number 5|2 selection_start_column 5|3 position_line_number 5|4 position_column 5"];
      }
    };
    ModelChange = class _ModelChange extends __protoMessage3134 {
      constructor(data) {
        super();
        this.text = "";
        this.modelIsAttachedToEditor = false;
        this.modelIsAttachedToTheActiveEditor = false;
        this.cursorSelections = [];
        this.modelVersionAtMetadataRetrievalTime = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ModelChange().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ModelChange().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ModelChange().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ModelChange, a, b2);
      }
      static $() {
        return ["ModelChange|1 text 9|2 range #0|3 final_model_hash 9?|4 model_version_immediately_after_this_change 5?|5 performance_now_timestamp 1?|7 is_undoing 8?|8 is_redoing 8?|9 model_is_attached_to_editor 8|10 model_is_attached_to_the_active_editor 8|11 cursor_selections #1*|12 model_version_at_metadata_retrieval_time 5|13 global_index 3?|14 performance_now_flush_time 1?|15 change_index 5?|16 flush_index 5?|17 global_index_v2 5?", IRange, CursorSelection];
      }
    };
    CurrentlyShownCppSuggestion = class _CurrentlyShownCppSuggestion extends __protoMessage3134 {
      constructor(data) {
        super();
        this.suggestionId = 0;
        this.suggestionText = "";
        this.modelVersionWhenTheChangeIsFirstIndicatedToTheUserButNotShownInTheModel = 0;
        this.originalText = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CurrentlyShownCppSuggestion().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CurrentlyShownCppSuggestion().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CurrentlyShownCppSuggestion().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CurrentlyShownCppSuggestion, a, b2);
      }
      static $() {
        return ["CurrentlyShownCppSuggestion|1 suggestion_id 5|2 suggestion_text 9|3 model_version_when_the_change_is_first_indicated_to_the_user_but_not_shown_in_the_model 5|4 range_of_suggestion_in_current_model #0?|5 original_text 9|6 binding_id 9?", IRange];
      }
    };
    CppAcceptEventNew = class _CppAcceptEventNew extends __protoMessage3134 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CppAcceptEventNew().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CppAcceptEventNew().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CppAcceptEventNew().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CppAcceptEventNew, a, b2);
      }
      static $() {
        return ["CppAcceptEventNew|1 cpp_suggestion #0|7 point_in_time_model #1", CurrentlyShownCppSuggestion, PointInTimeModel];
      }
    };
    RecoverableCppData = class _RecoverableCppData extends __protoMessage3134 {
      constructor(data) {
        super();
        this.requestId = "";
        this.suggestionText = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RecoverableCppData().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RecoverableCppData().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RecoverableCppData().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RecoverableCppData, a, b2);
      }
      static $() {
        return ["RecoverableCppData|1 request_id 9|2 suggestion_text 9|3 suggestion_range #0|4 position #1", IRange, OneIndexedPosition];
      }
    };
    CppSuggestEvent = class _CppSuggestEvent extends __protoMessage3134 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CppSuggestEvent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CppSuggestEvent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CppSuggestEvent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CppSuggestEvent, a, b2);
      }
      static $() {
        return ["CppSuggestEvent|1 cpp_suggestion #0|2 point_in_time_model #1|3 recoverable_cpp_data #2", CurrentlyShownCppSuggestion, PointInTimeModel, RecoverableCppData];
      }
    };