class Ax extends UT {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ax().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ax().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ax().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ax, t, r);
      }
      static $() {
        return ["RipgrepSearchParams.ITextQueryBuilderOptionsProto.ISearchPatternBuilderProto|1 uri 9?|2 pattern #0", Ox];
      }
    }
    class Ox extends UT {
      constructor(t) {
        super(), this.patterns = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ox().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ox().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ox().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ox, t, r);
      }
      static $() {
        return ["RipgrepSearchParams.ITextQueryBuilderOptionsProto.ISearchPathPatternBuilderProto|1 pattern 9?|2 patterns 9*"];
      }
    }
    class Nx extends UT {
      constructor(t) {
        super(), this.matchLines = 0, this.charsPerLine = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Nx().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Nx().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Nx().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Nx, t, r);
      }
      static $() {
        return ["RipgrepSearchParams.ITextQueryBuilderOptionsProto.ITextSearchPreviewOptionsProto|1 match_lines 5|2 chars_per_line 5"];
      }
    }
    class Mx extends UT {
      constructor(t) {
        super(), this.includeMarkupInput = !1, this.includeMarkupPreview = !1, this.includeCodeInput = !1, this.includeOutput = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Mx().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Mx().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Mx().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Mx, t, r);
      }
      static $() {
        return ["RipgrepSearchParams.ITextQueryBuilderOptionsProto.INotebookSearchConfigProto|1 include_markup_input 8|2 include_markup_preview 8|3 include_code_input 8|4 include_output 8"];
      }
    }
    class $x extends UT {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $x().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $x().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $x().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($x, t, r);
      }
      static $() {
        return ["RipgrepSearchResult|1 internal #0", Dx];
      }
    }
    class Dx extends UT {
      constructor(t) {
        super(), this.results = [], this.messages = [], this.stats = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Dx().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Dx().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Dx().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Dx, t, r);
      }
      static $() {
        return ["RipgrepSearchResultInternal|1 results #0*|2 exit #1?|3 limit_hit 8?|4 messages #2*|5 file_search_stats #3 stats|6 text_search_stats #4 stats", Gx, Lx, Wx, Qx, Xx];
      }
    }
    var Fx = (0, u.QT)(a.proto3, CT, "RipgrepSearchResultInternal.TextSearchCompleteMessageType", [[0, "UNSPECIFIED"], [1, "INFORMATION"], [2, "WARNING"]], 1),
      Lx = (0, u.QT)(a.proto3, CT, "RipgrepSearchResultInternal.SearchCompletionExitCode", [[0, "UNSPECIFIED"], [1, "NORMAL"], [2, "NEW_SEARCH_STARTED"]], 1);
    class Gx extends UT {
      constructor(t) {
        super(), this.resource = "", this.results = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Gx().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Gx().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Gx().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Gx, t, r);
      }
      static $() {
        return ["RipgrepSearchResultInternal.IFileMatch|1 resource 9|2 results #0*", zx];
      }
    }
    class zx extends UT {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zx().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zx().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zx().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zx, t, r);
      }
      static $() {
        return ["RipgrepSearchResultInternal.ITextSearchResult|1 match #0 result|2 context #1 result", Kx, jx];
      }
    }
    class Kx extends UT {
      constructor(t) {
        super(), this.rangeLocations = [], this.previewText = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Kx().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Kx().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Kx().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Kx, t, r);
      }
      static $() {
        return ["RipgrepSearchResultInternal.ITextSearchMatch|1 uri 9?|2 range_locations #0*|3 preview_text 9|4 webview_index 5?|5 cell_fragment 9?", Vx];
      }
    }
    class jx extends UT {
      constructor(t) {
        super(), this.text = "", this.lineNumber = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jx().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jx().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jx().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jx, t, r);
      }
      static $() {
        return ["RipgrepSearchResultInternal.ITextSearchContext|1 uri 9?|2 text 9|3 line_number 5"];
      }
    }
    class Vx extends UT {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Vx().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Vx().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Vx().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Vx, t, r);
      }
      static $() {
        return ["RipgrepSearchResultInternal.ISearchRangeSetPairing|1 source #0|2 preview #0", Hx];
      }
    }
    class Hx extends UT {
      constructor(t) {
        super(), this.startLineNumber = 0, this.startColumn = 0, this.endLineNumber = 0, this.endColumn = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Hx().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Hx().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Hx().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Hx, t, r);
      }
      static $() {
        return ["RipgrepSearchResultInternal.ISearchRange|1 start_line_number 5|2 start_column 5|3 end_line_number 5|4 end_column 5"];
      }
    }
    class Wx extends UT {
      constructor(t) {
        super(), this.text = "", this.type = Fx.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Wx().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Wx().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Wx().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Wx, t, r);
      }
      static $() {
        return ["RipgrepSearchResultInternal.ITextSearchCompleteMessage|1 text 9|2 type #0|3 trusted 8?", Fx];
      }
    }
    class Qx extends UT {
      constructor(t) {
        super(), this.fromCache = !1, this.detailStats = {
          case: void 0
        }, this.resultCount = 0, this.type = Yx.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Qx().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Qx().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Qx().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Qx, t, r);
      }
      static $() {
        return ["RipgrepSearchResultInternal.IFileSearchStats|1 from_cache 8|2 search_engine_stats #0 detail_stats|3 cached_search_stats #1 detail_stats|4 file_search_provider_stats #2 detail_stats|5 result_count 5|6 type #3|7 sorting_time 5?", tE, rE, eE, Yx];
      }
    }
    var Yx = (0, u.QT)(a.proto3, CT, "RipgrepSearchResultInternal.IFileSearchStats.FileSearchProviderType", [[0, "UNSPECIFIED"], [1, "FILE_SEARCH_PROVIDER"], [2, "SEARCH_PROCESS"]], 1);
    class Xx extends UT {
      constructor(t) {
        super(), this.type = Zx.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Xx().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Xx().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Xx().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Xx, t, r);
      }
      static $() {
        return ["RipgrepSearchResultInternal.ITextSearchStats|1 type #0", Zx];
      }
    }
    var Zx = (0, u.QT)(a.proto3, CT, "RipgrepSearchResultInternal.ITextSearchStats.TextSearchProviderType", [[0, "UNSPECIFIED"], [1, "TEXT_SEARCH_PROVIDER"], [2, "SEARCH_PROCESS"], [3, "AI_TEXT_SEARCH_PROVIDER"]], 1);
    class tE extends UT {
      constructor(t) {
        super(), this.fileWalkTime = 0, this.directoriesWalked = 0, this.filesWalked = 0, this.cmdTime = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new tE().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new tE().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new tE().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(tE, t, r);
      }
      static $() {
        return ["RipgrepSearchResultInternal.ISearchEngineStats|1 file_walk_time 5|2 directories_walked 5|3 files_walked 5|4 cmd_time 5|5 cmd_result_count 5?"];
      }
    }
    class rE extends UT {
      constructor(t) {
        super(), this.cacheWasResolved = !1, this.cacheLookupTime = 0, this.cacheFilterTime = 0, this.cacheEntryCount = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rE().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rE().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rE().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rE, t, r);
      }
      static $() {
        return ["RipgrepSearchResultInternal.ICachedSearchStats|1 cache_was_resolved 8|2 cache_lookup_time 5|3 cache_filter_time 5|4 cache_entry_count 5"];
      }
    }
    class eE extends UT {
      constructor(t) {
        super(), this.providerTime = 0, this.postProcessTime = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new eE().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new eE().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new eE().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(eE, t, r);
      }
      static $() {
        return ["RipgrepSearchResultInternal.IFileSearchProviderStats|1 provider_time 5|2 post_process_time 5"];
      }
    }
    class nE extends UT {
      constructor(t) {
        super(), this.query = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new nE().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new nE().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new nE().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(nE, t, r);
      }
      static $() {
        return ["RipgrepSearchStream|1 query 9"];
      }
    }
    class sE extends UT {
      constructor(t) {
        super(), this.codeResults = [], this.query = "", this.prReferences = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new sE().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new sE().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new sE().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(sE, t, r);
      }
      static $() {
        return ["ReadSemsearchFilesParams|1 repository_info #0|2 code_results #1*|3 query 9|4 pr_references #2*|5 pr_search_on 8?", mm, nm, pC];
      }
    }
    class iE extends UT {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.missingReason = oE.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new iE().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new iE().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new iE().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(iE, t, r);
      }
      static $() {
        return ["MissingFile|1 relative_workspace_path 9|2 missing_reason #0|3 num_lines 5?", oE];
      }
    }
    var oE = (0, u.QT)(a.proto3, CT, "MissingFile.MissingReason", [[0, "UNSPECIFIED"], [1, "TOO_LARGE"], [2, "NOT_FOUND"]], 1);
    class aE extends UT {
      constructor(t) {
        super(), this.knowledge = "", this.title = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new aE().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new aE().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new aE().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(aE, t, r);
      }
      static $() {
        return ["Knowledge|1 knowledge 9|2 title 9"];
      }
    }
    class uE extends UT {
      constructor(t) {
        super(), this.sha = "", this.fullPrContents = "", this.score = 0, this.changedFiles = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new uE().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new uE().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new uE().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(uE, t, r);
      }
      static $() {
        return ["ToolPullRequestResult|1 sha 9|2 full_pr_contents 9|3 score 2|4 title 9?|5 summary 9?|6 pr_number 13?|7 changed_files 9*|8 author 9?|9 date 9?"];
      }
    }
    class cE extends UT {
      constructor(t) {
        super(), this.codeResults = [], this.allFiles = [], this.missingFiles = [], this.knowledgeResults = [], this.prResults = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cE().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cE().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cE().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cE, t, r);
      }
      static $() {
        return ["ReadSemsearchFilesResult|1 code_results #0*|2 all_files #1*|3 missing_files #2*|4 knowledge_results #3*|5 pr_results #4*|6 git_remote_url 9?|7 pr_hydration_timed_out 8?", nm, Za, iE, aE, uE];
      }
    }
    class lE extends UT {
      constructor(t) {
        super(), this.numFiles = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lE().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lE().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lE().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lE, t, r);
      }
      static $() {
        return ["ReadSemsearchFilesStream|1 num_files 5"];
      }
    }
    class mE extends UT {
      constructor(t) {
        super(), this.query = "", this.topK = 0, this.prReferences = [], this.codeResults = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mE().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mE().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mE().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mE, t, r);
      }
      static $() {
        return ["SemanticSearchFullParams|1 repository_info #0|2 query 9|3 include_pattern 9?|4 exclude_pattern 9?|5 top_k 5|6 pr_references #1*|7 pr_search_on 8?|8 explanation 9?|9 code_results #2*", mm, pC, nm];
      }
    }
    class dE extends UT {
      constructor(t) {
        super(), this.codeResults = [], this.allFiles = [], this.missingFiles = [], this.knowledgeResults = [], this.prResults = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dE().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dE().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dE().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dE, t, r);
      }
      static $() {
        return ["SemanticSearchFullResult|1 code_results #0*|2 all_files #1*|3 missing_files #2*|4 knowledge_results #3*|5 pr_results #4*|6 git_remote_url 9?|7 pr_hydration_timed_out 8?", nm, Za, iE, aE, uE];
      }
    }
    class fE extends UT {
      constructor(t) {
        super(), this.numFiles = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fE().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fE().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fE().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fE, t, r);
      }
      static $() {
        return ["SemanticSearchFullStream|1 num_files 5"];
      }
    }
    class pE extends UT {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pE().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pE().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pE().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pE, t, r);
      }
      static $() {
        return ["DeleteFileParams|1 relative_workspace_path 9"];
      }
    }
    class hE extends UT {
      constructor(t) {
        super(), this.rejected = !1, this.fileNonExistent = !1, this.fileDeletedSuccessfully = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hE().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hE().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hE().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hE, t, r);
      }
      static $() {
        return ["DeleteFileResult|1 rejected 8|2 file_non_existent 8|3 file_deleted_successfully 8"];
      }
    }
    class gE extends UT {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gE().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gE().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gE().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gE, t, r);
      }
      static $() {
        return ["DeleteFileStream|1 relative_workspace_path 9"];
      }
    }
    class _E extends UT {
      constructor(t) {
        super(), this.tool = OT.UNSPECIFIED, this.params = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _E().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _E().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _E().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_E, t, r);
      }
      static $() {
        return ["BuiltinToolCall|1 tool #0|2 search_params #1 params|3 read_chunk_params #2 params|4 gotodef_params #3 params|5 edit_params #4 params|6 undo_edit_params #5 params|7 end_params #6 params|8 new_file_params #7 params|9 add_test_params #8 params|10 run_test_params #9 params|11 delete_test_params #10 params|12 save_file_params #11 params|13 get_tests_params #12 params|14 get_symbols_params #13 params|15 semantic_search_params #14 params|16 get_project_structure_params #15 params|17 create_rm_files_params #16 params|18 run_terminal_commands_params #17 params|19 new_edit_params #18 params|20 read_with_linter_params #19 params|21 add_ui_step_params #20 params|23 read_semsearch_files_params #21 params|26 delete_file_params #22 params|22 tool_call_id 9?", OT, DE, zE, ZE, iR, jE, VE, UE, lR, pR, wR, SR, gR, qR, AE, EE, TE, PE, nR, vE, wE, sE, pE];
      }
    }
    class yE extends UT {
      constructor(t) {
        super(), this.tool = OT.UNSPECIFIED, this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new yE().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new yE().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new yE().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(yE, t, r);
      }
      static $() {
        return ["BuiltinToolResult|1 tool #0|2 search_result #1 result|3 read_chunk_result #2 result|4 gotodef_result #3 result|5 edit_result #4 result|6 undo_edit_result #5 result|7 end_result #6 result|8 new_file_result #7 result|9 add_test_result #8 result|10 run_test_result #9 result|11 delete_test_result #10 result|12 save_file_result #11 result|13 get_tests_result #12 result|14 get_symbols_result #13 result|15 semantic_search_result #14 result|16 get_project_structure_result #15 result|17 create_rm_files_result #16 result|18 run_terminal_commands_result #17 result|19 new_edit_result #18 result|20 read_with_linter_result #19 result|21 add_ui_step_result #20 result|22 read_semsearch_files_result #21 result|24 delete_file_result #22 result", OT, GE, KE, rR, aR, WE, QE, HE, mR, hR, JR, BR, _R, vR, ME, RE, xE, IE, sR, kE, BE, cE, hE];
      }
    }
    class wE extends UT {
      constructor(t) {
        super(), this.conversationId = "", this.step = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wE().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wE().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wE().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wE, t, r);
      }
      static $() {
        return ["AddUiStepParams|1 conversation_id 9|2 search_results #0 step", SE];
      }
    }
    class JE extends UT {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new JE().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new JE().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new JE().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(JE, t, r);
      }
      static $() {
        return ["AddUiStepParams.SearchResult|1 relative_workspace_path 9"];
      }
    }
    class SE extends UT {
      constructor(t) {
        super(), this.searchResults = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new SE().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new SE().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new SE().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(SE, t, r);
      }
      static $() {
        return ["AddUiStepParams.SearchResults|1 search_results #0*", JE];
      }
    }
    class BE extends UT {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new BE().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new BE().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new BE().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(BE, t, r);
      }
      static $() {
        return ["AddUiStepResult"];
      }
    }
    class qE extends UT {
      constructor(t) {
        super(), this.toolCall = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qE().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qE().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qE().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qE, t, r);
      }
      static $() {
        return ["ToolCall|1 builtin_tool_call #0 tool_call|2 custom_tool_call #1 tool_call", _E, YE];
      }
    }
    class bE extends UT {
      constructor(t) {
        super(), this.toolResult = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bE().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bE().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bE().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bE, t, r);
      }
      static $() {
        return ["ToolResult|1 builtin_tool_result #0 tool_result|2 custom_tool_result #1 tool_result|3 error_tool_result #2 tool_result", yE, XE, eR];
      }
    }
    class vE extends UT {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vE().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vE().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vE().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vE, t, r);
      }
      static $() {
        return ["ReadWithLinterParams|1 relative_workspace_path 9"];
      }
    }
    class kE extends UT {
      constructor(t) {
        super(), this.contents = "", this.diagnostics = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new kE().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new kE().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new kE().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(kE, t, r);
      }
      static $() {
        return ["ReadWithLinterResult|1 contents 9|2 diagnostics #0*", tu];
      }
    }
    class PE extends UT {
      constructor(t) {
        super(), this.commands = [], this.commandsUuid = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new PE().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new PE().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new PE().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(PE, t, r);
      }
      static $() {
        return ["RunTerminalCommandsParams|1 commands 9*|2 commands_uuid 9"];
      }
    }
    class IE extends UT {
      constructor(t) {
        super(), this.outputs = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new IE().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new IE().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new IE().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(IE, t, r);
      }
      static $() {
        return ["RunTerminalCommandsResult|1 outputs 9*"];
      }
    }
    class TE extends UT {
      constructor(t) {
        super(), this.removedFilePaths = [], this.createdFilePaths = [], this.createdDirectoryPaths = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new TE().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new TE().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new TE().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(TE, t, r);
      }
      static $() {
        return ["CreateRmFilesParams|1 removed_file_paths 9*|2 created_file_paths 9*|3 created_directory_paths 9*"];
      }
    }
    class xE extends UT {
      constructor(t) {
        super(), this.createdFilePaths = [], this.removedFilePaths = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xE().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xE().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xE().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xE, t, r);
      }
      static $() {
        return ["CreateRmFilesResult|1 created_file_paths 9*|2 removed_file_paths 9*"];
      }
    }
    class EE extends UT {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new EE().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new EE().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new EE().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(EE, t, r);
      }
      static $() {
        return ["GetProjectStructureParams"];
      }
    }
    class RE extends UT {
      constructor(t) {
        super(), this.files = [], this.rootWorkspacePath = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new RE().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new RE().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new RE().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(RE, t, r);
      }
      static $() {
        return ["GetProjectStructureResult|1 files #0*|2 root_workspace_path 9", CE];
      }
    }
    class CE extends UT {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.outline = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new CE().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new CE().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new CE().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(CE, t, r);
      }
      static $() {
        return ["GetProjectStructureResult.File|1 relative_workspace_path 9|2 outline 9"];
      }
    }
    class UE extends UT {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new UE().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new UE().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new UE().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(UE, t, r);
      }
      static $() {
        return ["NewFileParams|1 relative_workspace_path 9"];
      }
    }
    class AE extends UT {
      constructor(t) {
        super(), this.query = "", this.topK = 0, this.grabWholeFile = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new AE().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new AE().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new AE().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(AE, t, r);
      }
      static $() {
        return ["SemanticSearchParams|1 query 9|2 include_pattern 9?|3 exclude_pattern 9?|4 top_k 5|5 index_id 9?|6 grab_whole_file 8"];
      }
    }
    class OE extends UT {
      constructor(t) {
        super(), this.startLine = 0, this.startCharacter = 0, this.endLine = 0, this.endCharacter = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new OE().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new OE().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new OE().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(OE, t, r);
      }
      static $() {
        return ["Range|1 start_line 5|2 start_character 5|3 end_line 5|4 end_character 5"];
      }
    }
    class NE extends UT {
      constructor(t) {
        super(), this.start = 0, this.end = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new NE().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new NE().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new NE().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(NE, t, r);
      }
      static $() {
        return ["MatchRange|1 start 5|2 end 5"];
      }
    }
    class ME extends UT {
      constructor(t) {
        super(), this.results = [], this.files = {}, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ME().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ME().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ME().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ME, t, r);
      }
      static $() {
        return ["SemanticSearchResult|1 results #0*|2 files 9,9", $E];
      }
    }
    class $E extends UT {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.score = 0, this.content = "", this.detailedLines = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $E().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $E().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $E().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($E, t, r);
      }
      static $() {
        return ["SemanticSearchResult.Item|1 relative_workspace_path 9|2 score 2|3 content 9|4 range #0|5 original_content 9?|6 detailed_lines #1*", Da, Ha];
      }
    }