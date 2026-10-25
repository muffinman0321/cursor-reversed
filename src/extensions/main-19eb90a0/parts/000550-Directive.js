"use strict";

      r.d(t, {
        $FK: () => k,
        $pi: () => _,
        DLS: () => St,
        DOp: () => w,
        Deb: () => kt,
        Ijy: () => F,
        JEF: () => It,
        Tob: () => yt,
        Zk9: () => vt,
        d0d: () => wt,
        f14: () => J,
        feo: () => y,
        jSP: () => bt,
        lIu: () => O,
        mv: () => U,
        nWu: () => R,
        qcI: () => m,
        r5_: () => N,
        rgN: () => D,
        vfF: () => g,
        z8t: () => I
      });
      var n = r(13342),
        s = r(67918),
        o = r(83341),
        i = r(66637),
        a = r(81563),
        c = r(21934),
        l = r(8592);
      const u = "aiserver.v1.";
      class d extends l.HL {
        static get runtime() {
          return (0, l.kU)(this, "runtime", n.proto3);
        }
        static $p() {
          return u;
        }
      }
      n.proto3;
      var p = (0, l.QT)(n.proto3, u, "CppSource", [[0, "UNSPECIFIED"], [1, "LINE_CHANGE"], [2, "TYPING"], [3, "OPTION_HOLD"], [4, "LINTER_ERRORS"], [5, "PARAMETER_HINTS"], [6, "CURSOR_PREDICTION"], [7, "MANUAL_TRIGGER"], [8, "EDITOR_CHANGE"], [9, "LSP_SUGGESTIONS"]], 1);
      class m extends d {
        constructor(e) {
          super(), this.source = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new m().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new m().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new m().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(m, e, t);
        }
        static $() {
          return ["CppIntentInfo|1 source 9"];
        }
      }
      class h extends d {
        constructor(e) {
          super(), this.label = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new h().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new h().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new h().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(h, e, t);
        }
        static $() {
          return ["LspSuggestion|1 label 9"];
        }
      }
      class f extends d {
        constructor(e) {
          super(), this.suggestions = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new f().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new f().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new f().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(f, e, t);
        }
        static $() {
          return ["LspSuggestedItems|1 suggestions #0*", h];
        }
      }
      class g extends d {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new g().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new g().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new g().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(g, e, t);
        }
        static $() {
          return ["ShouldTurnOnCppOnboardingRequest"];
        }
      }
      class y extends d {
        constructor(e) {
          super(), this.shouldTurnOnCppOnboarding = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new y().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new y().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new y().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(y, e, t);
        }
        static $() {
          return ["ShouldTurnOnCppOnboardingResponse|1 should_turn_on_cpp_onboarding 8"];
        }
      }
      class w extends d {
        constructor(e) {
          super(), this.diffHistory = [], this.contextItems = [], this.diffHistoryKeys = [], this.fileDiffHistories = [], this.mergedDiffHistories = [], this.blockDiffPatches = [], this.parameterHints = [], this.lspContexts = [], this.additionalFiles = [], this.filesyncUpdates = [], this.timeSinceRequestStart = 0, this.timeAtRequestSend = 0, this.codeResults = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new w().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new w().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new w().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(w, e, t);
        }
        static $() {
          return ["StreamCppRequest|1 current_file #0|2 diff_history 9*|3 model_name 9?|4 linter_errors #1?|13 context_items #2*|5 diff_history_keys 9*|6 give_debug_output 8?|7 file_diff_histories #3*|8 merged_diff_histories #3*|9 block_diff_patches #4*|10 is_nightly 8?|11 is_debug 8?|12 immediately_ack 8?|17 enable_more_context 8?|14 parameter_hints #5*|15 lsp_contexts #6*|16 cpp_intent_info #7?|18 workspace_id 9?|19 additional_files #8*|20 control_token #9?|21 client_time 1?|22 filesync_updates #10*|23 time_since_request_start 1|24 time_at_request_send 1|25 client_timezone_offset 1?|26 lsp_suggested_items #11?|27 supports_cpt 8?|28 supports_crlf_cpt 8?|29 code_results #12*", s.qW, s.wZ, U, O, It, F, o.i9, m, q, v, i.m3, f, a.PT];
        }
      }
      var v = (0, l.QT)(n.proto3, u, "StreamCppRequest.ControlToken", [[0, "UNSPECIFIED"], [1, "QUIET"], [2, "LOUD"], [3, "OP"]], 1);
      class _ extends d {
        constructor(e) {
          super(), this.text = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_, e, t);
        }
        static $() {
          return ["StreamCppResponse|1 text 9|2 suggestion_start_line 5?|3 suggestion_confidence 5?|4 done_stream 8?|5 debug_model_output 9?|6 debug_model_input 9?|7 debug_stream_time 9?|8 debug_total_time 9?|9 debug_ttft_time 9?|10 debug_server_timing 9?|11 range_to_replace #0?|12 cursor_prediction_target #1?|13 done_edit 8?|14 model_info #2?|15 begin_edit 8?|16 should_remove_leading_eol 8?|17 binding_id 9?", s.MT, b, S];
        }
      }
      class b extends d {
        constructor(e) {
          super(), this.relativePath = "", this.lineNumberOneIndexed = 0, this.expectedContent = "", this.shouldRetriggerCpp = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new b().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new b().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new b().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(b, e, t);
        }
        static $() {
          return ["StreamCppResponse.CursorPredictionTarget|1 relative_path 9|2 line_number_one_indexed 5|3 expected_content 9|4 should_retrigger_cpp 8"];
        }
      }
      class S extends d {
        constructor(e) {
          super(), this.isFusedCursorPredictionModel = !1, this.isMultidiffModel = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new S().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new S().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new S().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(S, e, t);
        }
        static $() {
          return ["StreamCppResponse.ModelInfo|1 is_fused_cursor_prediction_model 8|2 is_multidiff_model 8"];
        }
      }
      class k extends d {
        constructor(e) {
          super(), this.model = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new k().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new k().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new k().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(k, e, t);
        }
        static $() {
          return ["CppConfigRequest|1 is_nightly 8?|2 model 9|3 supports_cpt 8?"];
        }
      }
      class I extends d {
        constructor(e) {
          super(), this.heuristics = [], this.excludeRecentlyViewedFilesPatterns = [], this.enableRvfTracking = !1, this.globalDebounceDurationMillis = 0, this.clientDebounceDurationMillis = 0, this.cppUrl = "", this.useWhitespaceDiffHistory = !1, this.enableFilesyncDebounceSkipping = !1, this.checkFilesyncHashPercent = 0, this.geoCppBackendUrl = "", this.isFusedCursorPredictionModel = !1, this.includeUnchangedLines = !1, this.shouldFetchRvfText = !1, this.allowsTabChunks = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new I().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new I().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new I().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(I, e, t);
        }
        static $() {
          return ["CppConfigResponse|1 above_radius 5?|2 below_radius 5?|4 merge_behavior #0?|5 is_on 8?|6 is_ghost_text 8?|7 should_let_user_enable_cpp_even_if_not_pro 8?|8 heuristics #1*|9 exclude_recently_viewed_files_patterns 9*|10 enable_rvf_tracking 8|11 global_debounce_duration_millis 5|12 client_debounce_duration_millis 5|13 cpp_url 9|14 use_whitespace_diff_history 8|15 import_prediction_config #2|16 enable_filesync_debounce_skipping 8|17 check_filesync_hash_percent 2|18 geo_cpp_backend_url 9|19 recently_rejected_edit_thresholds #3?|20 is_fused_cursor_prediction_model 8|21 include_unchanged_lines 8|22 should_fetch_rvf_text 8|23 max_number_of_cleared_suggestions_since_last_accept 5?|24 suggestion_hint_config #4?|25 allows_tab_chunks 8|26 tab_context_refresh_debounce_ms 5?|27 tab_context_refresh_editor_change_debounce_ms 5?", C, x, E, T, P];
        }
      }
      var x = (0, l.QT)(n.proto3, u, "CppConfigResponse.Heuristic", [[0, "UNSPECIFIED"], [1, "LOTS_OF_ADDED_TEXT"], [2, "DUPLICATING_LINE_AFTER_SUGGESTION"], [3, "DUPLICATING_MULTIPLE_LINES_AFTER_SUGGESTION"], [4, "REVERTING_USER_CHANGE"], [5, "OUTPUT_EXTENDS_BEYOND_RANGE_AND_IS_REPEATED"], [6, "SUGGESTING_RECENTLY_REJECTED_EDIT"]], 1);
      class E extends d {
        constructor(e) {
          super(), this.isDisabledByBackend = !1, this.shouldTurnOnAutomatically = !1, this.pythonEnabled = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new E().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new E().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new E().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(E, e, t);
        }
        static $() {
          return ["CppConfigResponse.ImportPredictionConfig|1 is_disabled_by_backend 8|2 should_turn_on_automatically 8|3 python_enabled 8"];
        }
      }
      class C extends d {
        constructor(e) {
          super(), this.type = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new C().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new C().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new C().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(C, e, t);
        }
        static $() {
          return ["CppConfigResponse.MergeBehavior|1 type 9|2 limit 5?|3 radius 5?"];
        }
      }
      class T extends d {
        constructor(e) {
          super(), this.hardRejectThreshold = 0, this.softRejectThreshold = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new T().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new T().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new T().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(T, e, t);
        }
        static $() {
          return ["CppConfigResponse.RecentlyRejectedEditThresholds|1 hard_reject_threshold 5|2 soft_reject_threshold 5"];
        }
      }
      class P extends d {
        constructor(e) {
          super(), this.importantLspExtensions = [], this.enabledForPathExtensions = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new P().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new P().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new P().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(P, e, t);
        }
        static $() {
          return ["CppConfigResponse.SuggestionHintConfig|1 important_lsp_extensions 9*|2 enabled_for_path_extensions 9*"];
        }
      }
      class A extends d {
        constructor(e) {
          super(), this.text = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new A().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new A().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new A().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(A, e, t);
        }
        static $() {
          return ["SuggestedEdit|1 edit_range #0|2 text 9", s._u];
        }
      }
      class J extends d {
        constructor(e) {
          super(), this.suggestedEdits = [], this.markerTouchesGreen = !1, this.currentFileContentsForLinterErrors = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new J().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new J().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new J().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(J, e, t);
        }
        static $() {
          return ["GetCppEditClassificationRequest|1 cpp_request #0|25 suggested_edits #1*|26 marker_touches_green 8|27 current_file_contents_for_linter_errors 9", w, A];
        }
      }
      class R extends d {
        constructor(e) {
          super(), this.scoredEdits = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new R().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new R().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new R().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(R, e, t);
        }
        static $() {
          return ["GetCppEditClassificationResponse|1 scored_edits #0*|2 noop_edit #0|3 should_noop 8?|4 generation_edit #0", M];
        }
      }
      class B extends d {
        constructor(e) {
          super(), this.tokens = [], this.tokenLogprobs = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new B().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new B().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new B().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(B, e, t);
        }
        static $() {
          return ["GetCppEditClassificationResponse.LogProbs|1 tokens 9*|2 token_logprobs 1*"];
        }
      }
      class M extends d {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new M().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new M().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new M().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(M, e, t);
        }
        static $() {
          return ["GetCppEditClassificationResponse.ScoredEdit|1 edit #0|2 log_probs #1", A, B];
        }
      }
      class q extends d {
        constructor(e) {
          super(), this.relativeWorkspacePath = "", this.isOpen = !1, this.visibleRangeContent = [], this.startLineNumberOneIndexed = [], this.visibleRanges = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new q().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new q().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new q().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(q, e, t);
        }
        static $() {
          return ["AdditionalFile|1 relative_workspace_path 9|2 is_open 8|3 visible_range_content 9*|4 last_viewed_at 1?|5 start_line_number_one_indexed 5*|6 visible_ranges #0*", s.MT];
        }
      }
      class O extends d {
        constructor(e) {
          super(), this.fileName = "", this.diffHistory = [], this.diffHistoryTimestamps = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new O().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new O().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new O().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(O, e, t);
        }
        static $() {
          return ["CppFileDiffHistory|1 file_name 9|2 diff_history 9*|3 diff_history_timestamps 1*"];
        }
      }
      class D extends d {
        constructor(e) {
          super(), this.fileDiffHistories = [], this.additionalFiles = [], this.timeSinceRequestStart = 0, this.timeAtRequestSend = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new D().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new D().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new D().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(D, e, t);
        }
        static $() {
          return ["RefreshTabContextRequest|1 current_file #0|2 model_name 9?|3 linter_errors #1?|4 file_diff_histories #2*|5 additional_files #3*|6 client_time 1?|7 time_since_request_start 1|8 time_at_request_send 1|9 is_debug 8?|10 workspace_id 9?|11 supports_cpt 8?|12 supports_crlf_cpt 8?|13 repository_info #4", s.qW, s.wZ, O, q, a.bn];
        }
      }
      class N extends d {
        constructor(e) {
          super(), this.codeResults = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new N().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new N().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new N().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(N, e, t);
        }
        static $() {
          return ["RefreshTabContextResponse|1 code_results #0*", a.PT];
        }
      }
      class U extends d {
        constructor(e) {
          super(), this.contents = "", this.relativeWorkspacePath = "", this.score = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new U().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new U().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new U().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(U, e, t);
        }
        static $() {
          return ["CppContextItem|1 contents 9|2 symbol 9?|3 relative_workspace_path 9|4 score 2"];
        }
      }
      n.proto3;
      class F extends d {
        constructor(e) {
          super(), this.label = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new F().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new F().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new F().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(F, e, t);
        }
        static $() {
          return ["CppParameterHint|1 label 9|2 documentation 9?"];
        }
      }
      class $ extends d {
        constructor(e) {
          super(), this.startLineNumber = 0, this.startColumn = 0, this.endLineNumber = 0, this.endColumn = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($, e, t);
        }
        static $() {
          return ["IRange|1 start_line_number 5|2 start_column 5|3 end_line_number 5|4 end_column 5"];
        }
      }
      class L extends d {
        constructor(e) {
          super(), this.lineNumberOneIndexed = 0, this.columnOneIndexed = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new L().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new L().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new L().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(L, e, t);
        }
        static $() {
          return ["OneIndexedPosition|1 line_number_one_indexed 5|2 column_one_indexed 5"];
        }
      }
      class j extends d {
        constructor(e) {
          super(), this.selectionStartLineNumber = 0, this.selectionStartColumn = 0, this.positionLineNumber = 0, this.positionColumn = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new j().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new j().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new j().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(j, e, t);
        }
        static $() {
          return ["CursorSelection|1 selection_start_line_number 5|2 selection_start_column 5|3 position_line_number 5|4 position_column 5"];
        }
      }
      class G extends d {
        constructor(e) {
          super(), this.text = "", this.modelIsAttachedToEditor = !1, this.modelIsAttachedToTheActiveEditor = !1, this.cursorSelections = [], this.modelVersionAtMetadataRetrievalTime = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new G().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new G().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new G().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(G, e, t);
        }
        static $() {
          return ["ModelChange|1 text 9|2 range #0|3 final_model_hash 9?|4 model_version_immediately_after_this_change 5?|5 performance_now_timestamp 1?|7 is_undoing 8?|8 is_redoing 8?|9 model_is_attached_to_editor 8|10 model_is_attached_to_the_active_editor 8|11 cursor_selections #1*|12 model_version_at_metadata_retrieval_time 5|13 global_index 3?|14 performance_now_flush_time 1?|15 change_index 5?|16 flush_index 5?|17 global_index_v2 5?", $, j];
        }
      }
      class z extends d {
        constructor(e) {
          super(), this.suggestionId = 0, this.suggestionText = "", this.modelVersionWhenTheChangeIsFirstIndicatedToTheUserButNotShownInTheModel = 0, this.originalText = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new z().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new z().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new z().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(z, e, t);
        }
        static $() {
          return ["CurrentlyShownCppSuggestion|1 suggestion_id 5|2 suggestion_text 9|3 model_version_when_the_change_is_first_indicated_to_the_user_but_not_shown_in_the_model 5|4 range_of_suggestion_in_current_model #0?|5 original_text 9|6 binding_id 9?", $];
        }
      }
      class H extends d {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new H().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new H().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new H().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(H, e, t);
        }
        static $() {
          return ["CppAcceptEventNew|1 cpp_suggestion #0|7 point_in_time_model #1", z, ie];
        }
      }
      class W extends d {
        constructor(e) {
          super(), this.requestId = "", this.suggestionText = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new W().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new W().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new W().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(W, e, t);
        }
        static $() {
          return ["RecoverableCppData|1 request_id 9|2 suggestion_text 9|3 suggestion_range #0|4 position #1", $, L];
        }
      }
      class K extends d {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new K().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new K().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new K().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(K, e, t);
        }
        static $() {
          return ["CppSuggestEvent|1 cpp_suggestion #0|2 point_in_time_model #1|3 recoverable_cpp_data #2", z, ie, W];
        }
      }
      class V extends d {
        constructor(e) {
          super(), this.generationUuid = "", this.modelVersion = 0, this.source = p.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new V().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new V().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new V().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(V, e, t);
        }
        static $() {
          return ["CppTriggerEvent|1 generation_uuid 9|2 model_version 5|3 cursor_position #0|4 point_in_time_model #1|5 source #2", L, ie, p];
        }
      }
      class Y extends d {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Y().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Y().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Y().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Y, e, t);
        }
        static $() {
          return ["FinishedCppGenerationEvent|1 point_in_time_model #0|2 recoverable_cpp_data #1", ie, W];
        }
      }
      class Z extends d {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Z().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Z().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Z().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Z, e, t);
        }
        static $() {
          return ["CppRejectEventNew|1 cpp_suggestion #0|7 point_in_time_model #1", z, ie];
        }
      }
      class Q extends d {
        constructor(e) {
          super(), this.text = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Q().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Q().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Q().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Q, e, t);
        }
        static $() {
          return ["Edit|1 text 9|2 range #0", $];
        }
      }
      class X extends d {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new X().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new X().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new X().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(X, e, t);
        }
        static $() {
          return ["CppPartialAcceptEvent|1 cpp_suggestion #0|2 edit #1|3 point_in_time_model #2", z, Q, ie];
        }
      }
      class ee extends d {
        constructor(e) {
          super(), this.requestId = "", this.predictionId = 0, this.lineNumber = 0, this.source = te.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ee().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ee().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ee().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ee, e, t);
        }
        static $() {
          return ["CursorPrediction|1 request_id 9|2 prediction_id 5|3 line_number 5|4 source #0|5 binding_id 9?", te];
        }
      }
      var te = (0, l.QT)(n.proto3, u, "CursorPrediction.CursorPredictionSource", [[0, "UNSPECIFIED"], [1, "ALWAYS_ON"], [2, "ACCEPT"], [3, "UNDO"], [4, "EDITOR_CHANGE"]], 1);
      class re extends d {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new re().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new re().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new re().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(re, e, t);
        }
        static $() {
          return ["SuggestCursorPredictionEvent|1 cursor_prediction #0|2 point_in_time_model #1", ee, ie];
        }
      }
      class ne extends d {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ne().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ne().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ne().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ne, e, t);
        }
        static $() {
          return ["AcceptCursorPredictionEvent|1 cursor_prediction #0|2 point_in_time_model #1", ee, ie];
        }
      }
      class se extends d {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new se().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new se().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new se().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(se, e, t);
        }
        static $() {
          return ["RejectCursorPredictionEvent|1 cursor_prediction #0|2 point_in_time_model #1", ee, ie];
        }
      }
      class oe extends d {
        constructor(e) {
          super(), this.modelVersion = 0, this.relativePath = "", this.modelId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new oe().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new oe().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new oe().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(oe, e, t);
        }
        static $() {
          return ["MaybeDefinedPointInTimeModel|1 model_uuid 9?|2 model_version 5|3 relative_path 9|4 model_id 9"];
        }
      }
      class ie extends d {
        constructor(e) {
          super(), this.modelUuid = "", this.modelVersion = 0, this.relativePath = "", this.modelId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ie().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ie().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ie().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ie, e, t);
        }
        static $() {
          return ["PointInTimeModel|1 model_uuid 9|2 model_version 5|3 relative_path 9|4 model_id 9"];
        }
      }
      class ae extends d {
        constructor(e) {
          super(), this.lineNumberOneIndexed = 0, this.columnNumberOneIndexed = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ae().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ae().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ae().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ae, e, t);
        }
        static $() {
          return ["CppManualTriggerEventNew|1 line_number_one_indexed 5|2 column_number_one_indexed 5|7 point_in_time_model #0", ie];
        }
      }
      class ce extends d {
        constructor(e) {
          super(), this.modelUuid = "", this.relativePath = "", this.reason = le.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ce().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ce().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ce().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ce, e, t);
        }
        static $() {
          return ["CppStoppedTrackingModelEvent|1 model_uuid 9|2 relative_path 9|3 reason #0", le];
        }
      }
      var le = (0, l.QT)(n.proto3, u, "CppStoppedTrackingModelEvent.StoppedTrackingModelReason", [[0, "UNSPECIFIED"], [1, "FILE_TOO_BIG"], [2, "FILE_DISPOSED"], [3, "CHANGE_TOO_BIG"]], 1);