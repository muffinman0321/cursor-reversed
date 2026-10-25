class q$ extends i$ {
      constructor(t) {
        super(), this.importantLspExtensions = [], this.enabledForPathExtensions = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new q$().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new q$().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new q$().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(q$, t, r);
      }
      static $() {
        return ["CppConfigResponse.SuggestionHintConfig|1 important_lsp_extensions 9*|2 enabled_for_path_extensions 9*"];
      }
    }
    class b$ extends i$ {
      constructor(t) {
        super(), this.text = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new b$().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new b$().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new b$().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(b$, t, r);
      }
      static $() {
        return ["SuggestedEdit|1 edit_range #0|2 text 9", Da];
      }
    }
    class v$ extends i$ {
      constructor(t) {
        super(), this.suggestedEdits = [], this.markerTouchesGreen = !1, this.currentFileContentsForLinterErrors = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new v$().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new v$().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new v$().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(v$, t, r);
      }
      static $() {
        return ["GetCppEditClassificationRequest|1 cpp_request #0|25 suggested_edits #1*|26 marker_touches_green 8|27 current_file_contents_for_linter_errors 9", d$, b$];
      }
    }
    class k$ extends i$ {
      constructor(t) {
        super(), this.scoredEdits = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new k$().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new k$().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new k$().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(k$, t, r);
      }
      static $() {
        return ["GetCppEditClassificationResponse|1 scored_edits #0*|2 noop_edit #0|3 should_noop 8?|4 generation_edit #0", I$];
      }
    }
    class P$ extends i$ {
      constructor(t) {
        super(), this.tokens = [], this.tokenLogprobs = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new P$().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new P$().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new P$().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(P$, t, r);
      }
      static $() {
        return ["GetCppEditClassificationResponse.LogProbs|1 tokens 9*|2 token_logprobs 1*"];
      }
    }
    class I$ extends i$ {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new I$().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new I$().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new I$().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(I$, t, r);
      }
      static $() {
        return ["GetCppEditClassificationResponse.ScoredEdit|1 edit #0|2 log_probs #1", b$, P$];
      }
    }
    class T$ extends i$ {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.isOpen = !1, this.visibleRangeContent = [], this.startLineNumberOneIndexed = [], this.visibleRanges = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new T$().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new T$().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new T$().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(T$, t, r);
      }
      static $() {
        return ["AdditionalFile|1 relative_workspace_path 9|2 is_open 8|3 visible_range_content 9*|4 last_viewed_at 1?|5 start_line_number_one_indexed 5*|6 visible_ranges #0*", ja];
      }
    }
    class x$ extends i$ {
      constructor(t) {
        super(), this.fileName = "", this.diffHistory = [], this.diffHistoryTimestamps = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new x$().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new x$().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new x$().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(x$, t, r);
      }
      static $() {
        return ["CppFileDiffHistory|1 file_name 9|2 diff_history 9*|3 diff_history_timestamps 1*"];
      }
    }
    class E$ extends i$ {
      constructor(t) {
        super(), this.fileDiffHistories = [], this.additionalFiles = [], this.timeSinceRequestStart = 0, this.timeAtRequestSend = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new E$().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new E$().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new E$().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(E$, t, r);
      }
      static $() {
        return ["RefreshTabContextRequest|1 current_file #0|2 model_name 9?|3 linter_errors #1?|4 file_diff_histories #2*|5 additional_files #3*|6 client_time 1?|7 time_since_request_start 1|8 time_at_request_send 1|9 is_debug 8?|10 workspace_id 9?|11 supports_cpt 8?|12 supports_crlf_cpt 8?|13 repository_info #4", iu, gu, x$, T$, mm];
      }
    }
    class R$ extends i$ {
      constructor(t) {
        super(), this.codeResults = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new R$().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new R$().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new R$().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(R$, t, r);
      }
      static $() {
        return ["RefreshTabContextResponse|1 code_results #0*", nm];
      }
    }
    class C$ extends i$ {
      constructor(t) {
        super(), this.contents = "", this.relativeWorkspacePath = "", this.score = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new C$().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new C$().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new C$().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(C$, t, r);
      }
      static $() {
        return ["CppContextItem|1 contents 9|2 symbol 9?|3 relative_workspace_path 9|4 score 2"];
      }
    }
    a.proto3;
    class U$ extends i$ {
      constructor(t) {
        super(), this.label = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new U$().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new U$().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new U$().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(U$, t, r);
      }
      static $() {
        return ["CppParameterHint|1 label 9|2 documentation 9?"];
      }
    }
    class A$ extends i$ {
      constructor(t) {
        super(), this.startLineNumber = 0, this.startColumn = 0, this.endLineNumber = 0, this.endColumn = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new A$().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new A$().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new A$().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(A$, t, r);
      }
      static $() {
        return ["IRange|1 start_line_number 5|2 start_column 5|3 end_line_number 5|4 end_column 5"];
      }
    }
    class O$ extends i$ {
      constructor(t) {
        super(), this.lineNumberOneIndexed = 0, this.columnOneIndexed = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new O$().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new O$().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new O$().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(O$, t, r);
      }
      static $() {
        return ["OneIndexedPosition|1 line_number_one_indexed 5|2 column_one_indexed 5"];
      }
    }
    class N$ extends i$ {
      constructor(t) {
        super(), this.selectionStartLineNumber = 0, this.selectionStartColumn = 0, this.positionLineNumber = 0, this.positionColumn = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new N$().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new N$().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new N$().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(N$, t, r);
      }
      static $() {
        return ["CursorSelection|1 selection_start_line_number 5|2 selection_start_column 5|3 position_line_number 5|4 position_column 5"];
      }
    }
    class M$ extends i$ {
      constructor(t) {
        super(), this.text = "", this.modelIsAttachedToEditor = !1, this.modelIsAttachedToTheActiveEditor = !1, this.cursorSelections = [], this.modelVersionAtMetadataRetrievalTime = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new M$().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new M$().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new M$().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(M$, t, r);
      }
      static $() {
        return ["ModelChange|1 text 9|2 range #0|3 final_model_hash 9?|4 model_version_immediately_after_this_change 5?|5 performance_now_timestamp 1?|7 is_undoing 8?|8 is_redoing 8?|9 model_is_attached_to_editor 8|10 model_is_attached_to_the_active_editor 8|11 cursor_selections #1*|12 model_version_at_metadata_retrieval_time 5|13 global_index 3?|14 performance_now_flush_time 1?|15 change_index 5?|16 flush_index 5?|17 global_index_v2 5?", A$, N$];
      }
    }
    class $$ extends i$ {
      constructor(t) {
        super(), this.suggestionId = 0, this.suggestionText = "", this.modelVersionWhenTheChangeIsFirstIndicatedToTheUserButNotShownInTheModel = 0, this.originalText = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $$().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $$().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $$().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($$, t, r);
      }
      static $() {
        return ["CurrentlyShownCppSuggestion|1 suggestion_id 5|2 suggestion_text 9|3 model_version_when_the_change_is_first_indicated_to_the_user_but_not_shown_in_the_model 5|4 range_of_suggestion_in_current_model #0?|5 original_text 9|6 binding_id 9?", A$];
      }
    }
    class D$ extends i$ {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new D$().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new D$().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new D$().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(D$, t, r);
      }
      static $() {
        return ["CppAcceptEventNew|1 cpp_suggestion #0|7 point_in_time_model #1", $$, tD];
      }
    }
    class F$ extends i$ {
      constructor(t) {
        super(), this.requestId = "", this.suggestionText = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new F$().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new F$().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new F$().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(F$, t, r);
      }
      static $() {
        return ["RecoverableCppData|1 request_id 9|2 suggestion_text 9|3 suggestion_range #0|4 position #1", A$, O$];
      }
    }
    class L$ extends i$ {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new L$().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new L$().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new L$().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(L$, t, r);
      }
      static $() {
        return ["CppSuggestEvent|1 cpp_suggestion #0|2 point_in_time_model #1|3 recoverable_cpp_data #2", $$, tD, F$];
      }
    }
    class G$ extends i$ {
      constructor(t) {
        super(), this.generationUuid = "", this.modelVersion = 0, this.source = o$.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new G$().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new G$().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new G$().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(G$, t, r);
      }
      static $() {
        return ["CppTriggerEvent|1 generation_uuid 9|2 model_version 5|3 cursor_position #0|4 point_in_time_model #1|5 source #2", O$, tD, o$];
      }
    }
    class z$ extends i$ {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new z$().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new z$().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new z$().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(z$, t, r);
      }
      static $() {
        return ["FinishedCppGenerationEvent|1 point_in_time_model #0|2 recoverable_cpp_data #1", tD, F$];
      }
    }
    class K$ extends i$ {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new K$().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new K$().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new K$().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(K$, t, r);
      }
      static $() {
        return ["CppRejectEventNew|1 cpp_suggestion #0|7 point_in_time_model #1", $$, tD];
      }
    }
    class j$ extends i$ {
      constructor(t) {
        super(), this.text = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new j$().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new j$().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new j$().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(j$, t, r);
      }
      static $() {
        return ["Edit|1 text 9|2 range #0", A$];
      }
    }
    class V$ extends i$ {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new V$().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new V$().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new V$().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(V$, t, r);
      }
      static $() {
        return ["CppPartialAcceptEvent|1 cpp_suggestion #0|2 edit #1|3 point_in_time_model #2", $$, j$, tD];
      }
    }
    class H$ extends i$ {
      constructor(t) {
        super(), this.requestId = "", this.predictionId = 0, this.lineNumber = 0, this.source = W$.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new H$().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new H$().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new H$().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(H$, t, r);
      }
      static $() {
        return ["CursorPrediction|1 request_id 9|2 prediction_id 5|3 line_number 5|4 source #0|5 binding_id 9?", W$];
      }
    }
    var W$ = (0, u.QT)(a.proto3, s$, "CursorPrediction.CursorPredictionSource", [[0, "UNSPECIFIED"], [1, "ALWAYS_ON"], [2, "ACCEPT"], [3, "UNDO"], [4, "EDITOR_CHANGE"]], 1);
    class Q$ extends i$ {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Q$().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Q$().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Q$().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Q$, t, r);
      }
      static $() {
        return ["SuggestCursorPredictionEvent|1 cursor_prediction #0|2 point_in_time_model #1", H$, tD];
      }
    }
    class Y$ extends i$ {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Y$().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Y$().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Y$().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Y$, t, r);
      }
      static $() {
        return ["AcceptCursorPredictionEvent|1 cursor_prediction #0|2 point_in_time_model #1", H$, tD];
      }
    }
    class X$ extends i$ {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new X$().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new X$().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new X$().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(X$, t, r);
      }
      static $() {
        return ["RejectCursorPredictionEvent|1 cursor_prediction #0|2 point_in_time_model #1", H$, tD];
      }
    }
    class Z$ extends i$ {
      constructor(t) {
        super(), this.modelVersion = 0, this.relativePath = "", this.modelId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Z$().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Z$().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Z$().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Z$, t, r);
      }
      static $() {
        return ["MaybeDefinedPointInTimeModel|1 model_uuid 9?|2 model_version 5|3 relative_path 9|4 model_id 9"];
      }
    }
    class tD extends i$ {
      constructor(t) {
        super(), this.modelUuid = "", this.modelVersion = 0, this.relativePath = "", this.modelId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new tD().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new tD().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new tD().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(tD, t, r);
      }
      static $() {
        return ["PointInTimeModel|1 model_uuid 9|2 model_version 5|3 relative_path 9|4 model_id 9"];
      }
    }
    class rD extends i$ {
      constructor(t) {
        super(), this.lineNumberOneIndexed = 0, this.columnNumberOneIndexed = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rD().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rD().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rD().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rD, t, r);
      }
      static $() {
        return ["CppManualTriggerEventNew|1 line_number_one_indexed 5|2 column_number_one_indexed 5|7 point_in_time_model #0", tD];
      }
    }
    class eD extends i$ {
      constructor(t) {
        super(), this.modelUuid = "", this.relativePath = "", this.reason = nD.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new eD().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new eD().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new eD().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(eD, t, r);
      }
      static $() {
        return ["CppStoppedTrackingModelEvent|1 model_uuid 9|2 relative_path 9|3 reason #0", nD];
      }
    }
    var nD = (0, u.QT)(a.proto3, s$, "CppStoppedTrackingModelEvent.StoppedTrackingModelReason", [[0, "UNSPECIFIED"], [1, "FILE_TOO_BIG"], [2, "FILE_DISPOSED"], [3, "CHANGE_TOO_BIG"]], 1);
    class sD extends i$ {
      constructor(t) {
        super(), this.addedErrors = [], this.removedErrors = [], this.errors = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new sD().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new sD().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new sD().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(sD, t, r);
      }
      static $() {
        return ["CppLinterErrorEvent|1 point_in_time_model #0|2 added_errors #1*|3 removed_errors #1*|4 errors #1*", tD, hu];
      }
    }
    class iD extends i$ {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new iD().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new iD().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new iD().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(iD, t, r);
      }
      static $() {
        return ["CppDebouncedCursorMovementEvent|1 point_in_time_model #0|2 cursor_position #1", tD, O$];
      }
    }
    class oD extends i$ {
      constructor(t) {
        super(), this.visibleRanges = [], this.editorId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new oD().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new oD().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new oD().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(oD, t, r);
      }
      static $() {
        return ["CppEditorChangedEvent|1 point_in_time_model #0|2 cursor_position #1|3 visible_ranges #2*|4 editor_id 9", tD, O$, A$];
      }
    }
    class aD extends i$ {
      constructor(t) {
        super(), this.clipboardContents = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new aD().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new aD().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new aD().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(aD, t, r);
      }
      static $() {
        return ["CppCopyEvent|1 clipboard_contents 9"];
      }
    }
    class uD extends i$ {
      constructor(t) {
        super(), this.title = "", this.id = "", this.arguments = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new uD().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new uD().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new uD().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(uD, t, r);
      }
      static $() {
        return ["CppQuickActionCommand|1 title 9|2 id 9|3 arguments 9*"];
      }
    }
    class cD extends i$ {
      constructor(t) {
        super(), this.title = "", this.edits = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cD().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cD().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cD().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cD, t, r);
      }
      static $() {
        return ["CppQuickAction|1 title 9|2 edits #0*|3 is_preferred 8?|4 command #1", lD, uD];
      }
    }
    class lD extends i$ {
      constructor(t) {
        super(), this.text = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lD().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lD().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lD().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lD, t, r);
      }
      static $() {
        return ["CppQuickAction.Edit|1 text 9|2 range #0", A$];
      }
    }
    class mD extends i$ {
      constructor(t) {
        super(), this.added = [], this.removed = [], this.actions = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mD().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mD().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mD().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mD, t, r);
      }
      static $() {
        return ["CppChangeQuickActionEvent|1 point_in_time_model #0|2 added #1*|3 removed #1*|4 actions #1*", tD, cD];
      }
    }
    class dD extends i$ {
      constructor(t) {
        super(), this.actionIdentifier = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dD().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dD().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dD().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dD, t, r);
      }
      static $() {
        return ["CppQuickActionFireEvent|1 point_in_time_model #0|2 quick_action_command #1 action_identifier|3 quick_action_event #2 action_identifier", tD, uD, cD];
      }
    }
    class fD extends i$ {
      constructor(t) {
        super(), this.requestId = "", this.eventType = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fD().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fD().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fD().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fD, t, r);
      }
      static $() {
        return ["CmdKEvent|1 point_in_time_model #0|2 request_id 9|20 prompt_bar_id 9?|3 submit_prompt #1 event_type|4 end_of_generation #2 event_type|5 interrupt_generation #3 event_type|6 accept_all #4 event_type|7 reject_all #5 event_type|8 reject_partial_diff #6 event_type|9 accept_partial_diff #7 event_type|10 after_reject #8 event_type", tD, pD, hD, gD, _D, yD, JD, wD, SD];
      }
    }
    class pD extends i$ {
      constructor(t) {
        super(), this.originalText = "", this.prompt = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pD().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pD().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pD().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pD, t, r);
      }
      static $() {
        return ["CmdKEvent.SubmitPrompt|1 original_range #0|2 original_text 9|3 prompt 9", A$];
      }
    }
    class hD extends i$ {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hD().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hD().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hD().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hD, t, r);
      }
      static $() {
        return ["CmdKEvent.EndOfGeneration"];
      }
    }
    class gD extends i$ {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gD().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gD().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gD().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gD, t, r);
      }
      static $() {
        return ["CmdKEvent.InterruptGeneration"];
      }
    }
    class _D extends i$ {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _D().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _D().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _D().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_D, t, r);
      }
      static $() {
        return ["CmdKEvent.AcceptDiffs"];
      }
    }
    class yD extends i$ {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new yD().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new yD().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new yD().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(yD, t, r);
      }
      static $() {
        return ["CmdKEvent.RejectDiffs|1 actor_request_id 9?|2 silent 8?"];
      }
    }
    class wD extends i$ {
      constructor(t) {
        super(), this.greenLines = [], this.redLines = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wD().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wD().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wD().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wD, t, r);
      }
      static $() {
        return ["CmdKEvent.AcceptPartialDiff|1 green_range #0|2 green_lines 9*|3 red_lines 9*", A$];
      }
    }
    class JD extends i$ {
      constructor(t) {
        super(), this.greenLines = [], this.redLines = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new JD().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new JD().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new JD().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(JD, t, r);
      }
      static $() {
        return ["CmdKEvent.RejectPartialDiff|1 green_range #0|2 green_lines 9*|3 red_lines 9*", A$];
      }
    }
    class SD extends i$ {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new SD().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new SD().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new SD().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(SD, t, r);
      }
      static $() {
        return ["CmdKEvent.AfterReject"];
      }
    }
    class BD extends i$ {
      constructor(t) {
        super(), this.requestId = "", this.eventType = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new BD().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new BD().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new BD().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(BD, t, r);
      }
      static $() {
        return ["ChatEvent|1 request_id 9|2 submit_prompt #0 event_type|3 end_of_any_generation #1 event_type|4 end_of_uninterrupted_generation #2 event_type", qD, bD, vD];
      }
    }
    class qD extends i$ {
      constructor(t) {
        super(), this.prompt = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qD().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qD().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qD().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qD, t, r);
      }
      static $() {
        return ["ChatEvent.SubmitPrompt|1 prompt 9"];
      }
    }
    class bD extends i$ {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bD().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bD().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bD().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bD, t, r);
      }
      static $() {
        return ["ChatEvent.EndOfAnyGeneration"];
      }
    }
    class vD extends i$ {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vD().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vD().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vD().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vD, t, r);
      }
      static $() {
        return ["ChatEvent.EndOfUninterruptedGeneration"];
      }
    }
    class kD extends i$ {
      constructor(t) {
        super(), this.requestId = "", this.eventType = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new kD().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new kD().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new kD().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(kD, t, r);
      }
      static $() {
        return ["BugBotLinterEvent|1 request_id 9|2 point_in_time_model #0|3 lint_generated #1 event_type|4 lint_dismissed #2 event_type|5 user_feedback #3 event_type|6 viewed_report #4 event_type|7 unviewed_report #5 event_type|8 started #6 event_type|9 not_shown_because_heuristic #7 event_type", tD, ID, TD, xD, ED, RD, PD, CD];
      }
    }