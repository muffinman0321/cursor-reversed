class ce extends v {
        constructor(e) {
          super(), this.files = [], this.directoryRelativeWorkspacePath = "", n.proto3.util.initPartial(e, this);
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
          return ["ListDirResult|1 files #0*|2 directory_relative_workspace_path 9", le];
        }
      }
      class le extends v {
        constructor(e) {
          super(), this.name = "", this.isDirectory = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new le().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new le().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new le().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(le, e, t);
        }
        static $() {
          return ["ListDirResult.File|1 name 9|2 is_directory 8|3 size 3?|4 last_modified #0?|5 num_children 5?|6 num_lines 5?", n.Timestamp];
        }
      }
      class ue extends v {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ue().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ue().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ue().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ue, e, t);
        }
        static $() {
          return ["ListDirStream"];
        }
      }
      class de extends v {
        constructor(e) {
          super(), this.relativeWorkspacePath = "", this.readEntireFile = !1, this.fileIsAllowedToBeReadEntirely = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new de().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new de().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new de().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(de, e, t);
        }
        static $() {
          return ["ReadFileParams|1 relative_workspace_path 9|2 read_entire_file 8|3 start_line_one_indexed 5?|4 end_line_one_indexed_inclusive 5?|5 file_is_allowed_to_be_read_entirely 8|6 max_lines 5?|7 max_chars 5?|8 min_lines 5?"];
        }
      }
      class pe extends v {
        constructor(e) {
          super(), this.contents = "", this.didDowngradeToLineRange = !1, this.didShortenLineRange = !1, this.didSetDefaultLineRange = !1, this.relativeWorkspacePath = "", this.didShortenCharRange = !1, this.matchingCursorRules = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new pe().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new pe().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new pe().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(pe, e, t);
        }
        static $() {
          return ["ReadFileResult|1 contents 9|2 did_downgrade_to_line_range 8|3 did_shorten_line_range 8|4 did_set_default_line_range 8|5 full_file_contents 9?|6 outline 9?|7 start_line_one_indexed 5?|8 end_line_one_indexed_inclusive 5?|9 relative_workspace_path 9|10 did_shorten_char_range 8|11 read_full_file 8?|12 total_lines 5?|13 matching_cursor_rules #0*|14 file_git_context #1", s.DX, s.fL];
        }
      }
      class me extends v {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new me().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new me().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new me().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(me, e, t);
        }
        static $() {
          return ["ReadFileStream"];
        }
      }
      class he extends v {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new he().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new he().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new he().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(he, e, t);
        }
        static $() {
          return ["RipgrepSearchParams|1 options #0|2 pattern_info #1", ye, fe];
        }
      }
      class fe extends v {
        constructor(e) {
          super(), this.pattern = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new fe().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new fe().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new fe().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(fe, e, t);
        }
        static $() {
          return ["RipgrepSearchParams.IPatternInfoProto|1 pattern 9|2 is_reg_exp 8?|3 is_word_match 8?|4 word_separators 9?|5 is_multiline 8?|6 is_unicode 8?|7 is_case_sensitive 8?|8 notebook_info #0|9 pattern_was_escaped 8?", ge];
        }
      }
      class ge extends v {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ge().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ge().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ge().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ge, e, t);
        }
        static $() {
          return ["RipgrepSearchParams.IPatternInfoProto.INotebookPatternInfoProto|1 is_in_notebook_markdown_input 8?|2 is_in_notebook_markdown_preview 8?|3 is_in_notebook_cell_input 8?|4 is_in_notebook_cell_output 8?"];
        }
      }
      class ye extends v {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ye().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ye().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ye().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ye, e, t);
        }
        static $() {
          return ["RipgrepSearchParams.ITextQueryBuilderOptionsProto|1 preview_options #0|2 file_encoding 9?|3 surrounding_context 5?|4 is_smart_case 8?|5 notebook_search_config #1|6 exclude_pattern #2|7 include_pattern #3|8 expand_patterns 8?|9 max_results 5?|10 max_file_size 5?|11 disregard_ignore_files 8?|12 disregard_global_ignore_files 8?|13 disregard_parent_ignore_files 8?|14 disregard_exclude_settings 8?|15 disregard_search_exclude_settings 8?|16 ignore_symlinks 8?|17 only_open_editors 8?|18 only_file_scheme 8?|19 reason 9?|20 extra_file_resources #4", Se, ke, ve, be, we];
        }
      }
      class we extends v {
        constructor(e) {
          super(), this.extraFileResources = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new we().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new we().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new we().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(we, e, t);
        }
        static $() {
          return ["RipgrepSearchParams.ITextQueryBuilderOptionsProto.ExtraFileResourcesProto|1 extra_file_resources 9*"];
        }
      }
      class ve extends v {
        constructor(e) {
          super(), this.excludePattern = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ve().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ve().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ve().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ve, e, t);
        }
        static $() {
          return ["RipgrepSearchParams.ITextQueryBuilderOptionsProto.ExcludePatternProto|1 exclude_pattern #0*", _e];
        }
      }
      class _e extends v {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _e().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _e().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _e().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_e, e, t);
        }
        static $() {
          return ["RipgrepSearchParams.ITextQueryBuilderOptionsProto.ISearchPatternBuilderProto|1 uri 9?|2 pattern #0", be];
        }
      }
      class be extends v {
        constructor(e) {
          super(), this.patterns = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new be().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new be().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new be().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(be, e, t);
        }
        static $() {
          return ["RipgrepSearchParams.ITextQueryBuilderOptionsProto.ISearchPathPatternBuilderProto|1 pattern 9?|2 patterns 9*"];
        }
      }
      class Se extends v {
        constructor(e) {
          super(), this.matchLines = 0, this.charsPerLine = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Se().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Se().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Se().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Se, e, t);
        }
        static $() {
          return ["RipgrepSearchParams.ITextQueryBuilderOptionsProto.ITextSearchPreviewOptionsProto|1 match_lines 5|2 chars_per_line 5"];
        }
      }
      class ke extends v {
        constructor(e) {
          super(), this.includeMarkupInput = !1, this.includeMarkupPreview = !1, this.includeCodeInput = !1, this.includeOutput = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ke().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ke().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ke().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ke, e, t);
        }
        static $() {
          return ["RipgrepSearchParams.ITextQueryBuilderOptionsProto.INotebookSearchConfigProto|1 include_markup_input 8|2 include_markup_preview 8|3 include_code_input 8|4 include_output 8"];
        }
      }
      class xe extends v {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xe().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xe().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xe().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xe, e, t);
        }
        static $() {
          return ["RipgrepSearchResult|1 internal #0", Ee];
        }
      }
      class Ee extends v {
        constructor(e) {
          super(), this.results = [], this.messages = [], this.stats = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ee().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ee().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ee().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ee, e, t);
        }
        static $() {
          return ["RipgrepSearchResultInternal|1 results #0*|2 exit #1?|3 limit_hit 8?|4 messages #2*|5 file_search_stats #3 stats|6 text_search_stats #4 stats", Ce, Te, Oe, Be, qe];
        }
      }
      var Ie = (0, y.QT)(n.proto3, w, "RipgrepSearchResultInternal.TextSearchCompleteMessageType", [[0, "UNSPECIFIED"], [1, "INFORMATION"], [2, "WARNING"]], 1),
        Te = (0, y.QT)(n.proto3, w, "RipgrepSearchResultInternal.SearchCompletionExitCode", [[0, "UNSPECIFIED"], [1, "NORMAL"], [2, "NEW_SEARCH_STARTED"]], 1);
      class Ce extends v {
        constructor(e) {
          super(), this.resource = "", this.results = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ce().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ce().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ce().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ce, e, t);
        }
        static $() {
          return ["RipgrepSearchResultInternal.IFileMatch|1 resource 9|2 results #0*", Pe];
        }
      }
      class Pe extends v {
        constructor(e) {
          super(), this.result = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Pe().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Pe().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Pe().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Pe, e, t);
        }
        static $() {
          return ["RipgrepSearchResultInternal.ITextSearchResult|1 match #0 result|2 context #1 result", Ae, Re];
        }
      }
      class Ae extends v {
        constructor(e) {
          super(), this.rangeLocations = [], this.previewText = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ae().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ae().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ae().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ae, e, t);
        }
        static $() {
          return ["RipgrepSearchResultInternal.ITextSearchMatch|1 uri 9?|2 range_locations #0*|3 preview_text 9|4 webview_index 5?|5 cell_fragment 9?", Me];
        }
      }
      class Re extends v {
        constructor(e) {
          super(), this.text = "", this.lineNumber = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Re().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Re().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Re().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Re, e, t);
        }
        static $() {
          return ["RipgrepSearchResultInternal.ITextSearchContext|1 uri 9?|2 text 9|3 line_number 5"];
        }
      }
      class Me extends v {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Me().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Me().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Me().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Me, e, t);
        }
        static $() {
          return ["RipgrepSearchResultInternal.ISearchRangeSetPairing|1 source #0|2 preview #0", Je];
        }
      }
      class Je extends v {
        constructor(e) {
          super(), this.startLineNumber = 0, this.startColumn = 0, this.endLineNumber = 0, this.endColumn = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Je().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Je().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Je().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Je, e, t);
        }
        static $() {
          return ["RipgrepSearchResultInternal.ISearchRange|1 start_line_number 5|2 start_column 5|3 end_line_number 5|4 end_column 5"];
        }
      }
      class Oe extends v {
        constructor(e) {
          super(), this.text = "", this.type = Ie.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Oe().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Oe().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Oe().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Oe, e, t);
        }
        static $() {
          return ["RipgrepSearchResultInternal.ITextSearchCompleteMessage|1 text 9|2 type #0|3 trusted 8?", Ie];
        }
      }
      class Be extends v {
        constructor(e) {
          super(), this.fromCache = !1, this.detailStats = {
            case: void 0
          }, this.resultCount = 0, this.type = De.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Be().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Be().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Be().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Be, e, t);
        }
        static $() {
          return ["RipgrepSearchResultInternal.IFileSearchStats|1 from_cache 8|2 search_engine_stats #0 detail_stats|3 cached_search_stats #1 detail_stats|4 file_search_provider_stats #2 detail_stats|5 result_count 5|6 type #3|7 sorting_time 5?", Fe, Ue, Le, De];
        }
      }
      var De = (0, y.QT)(n.proto3, w, "RipgrepSearchResultInternal.IFileSearchStats.FileSearchProviderType", [[0, "UNSPECIFIED"], [1, "FILE_SEARCH_PROVIDER"], [2, "SEARCH_PROCESS"]], 1);
      class qe extends v {
        constructor(e) {
          super(), this.type = Ne.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new qe().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new qe().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new qe().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(qe, e, t);
        }
        static $() {
          return ["RipgrepSearchResultInternal.ITextSearchStats|1 type #0", Ne];
        }
      }
      var Ne = (0, y.QT)(n.proto3, w, "RipgrepSearchResultInternal.ITextSearchStats.TextSearchProviderType", [[0, "UNSPECIFIED"], [1, "TEXT_SEARCH_PROVIDER"], [2, "SEARCH_PROCESS"], [3, "AI_TEXT_SEARCH_PROVIDER"]], 1);
      class Fe extends v {
        constructor(e) {
          super(), this.fileWalkTime = 0, this.directoriesWalked = 0, this.filesWalked = 0, this.cmdTime = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Fe().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Fe().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Fe().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Fe, e, t);
        }
        static $() {
          return ["RipgrepSearchResultInternal.ISearchEngineStats|1 file_walk_time 5|2 directories_walked 5|3 files_walked 5|4 cmd_time 5|5 cmd_result_count 5?"];
        }
      }
      class Ue extends v {
        constructor(e) {
          super(), this.cacheWasResolved = !1, this.cacheLookupTime = 0, this.cacheFilterTime = 0, this.cacheEntryCount = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ue().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ue().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ue().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ue, e, t);
        }
        static $() {
          return ["RipgrepSearchResultInternal.ICachedSearchStats|1 cache_was_resolved 8|2 cache_lookup_time 5|3 cache_filter_time 5|4 cache_entry_count 5"];
        }
      }
      class Le extends v {
        constructor(e) {
          super(), this.providerTime = 0, this.postProcessTime = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Le().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Le().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Le().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Le, e, t);
        }
        static $() {
          return ["RipgrepSearchResultInternal.IFileSearchProviderStats|1 provider_time 5|2 post_process_time 5"];
        }
      }
      class $e extends v {
        constructor(e) {
          super(), this.query = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $e().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $e().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $e().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($e, e, t);
        }
        static $() {
          return ["RipgrepSearchStream|1 query 9"];
        }
      }
      class je extends v {
        constructor(e) {
          super(), this.codeResults = [], this.query = "", this.prReferences = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new je().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new je().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new je().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(je, e, t);
        }
        static $() {
          return ["ReadSemsearchFilesParams|1 repository_info #0|2 code_results #1*|3 query 9|4 pr_references #2*|5 pr_search_on 8?", u.bn, u.PT, Zr];
        }
      }
      class Ge extends v {
        constructor(e) {
          super(), this.relativeWorkspacePath = "", this.missingReason = ze.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ge().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ge().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ge().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ge, e, t);
        }
        static $() {
          return ["MissingFile|1 relative_workspace_path 9|2 missing_reason #0|3 num_lines 5?", ze];
        }
      }
      var ze = (0, y.QT)(n.proto3, w, "MissingFile.MissingReason", [[0, "UNSPECIFIED"], [1, "TOO_LARGE"], [2, "NOT_FOUND"]], 1);
      class We extends v {
        constructor(e) {
          super(), this.knowledge = "", this.title = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new We().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new We().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new We().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(We, e, t);
        }
        static $() {
          return ["Knowledge|1 knowledge 9|2 title 9"];
        }
      }
      class He extends v {
        constructor(e) {
          super(), this.sha = "", this.fullPrContents = "", this.score = 0, this.changedFiles = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new He().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new He().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new He().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(He, e, t);
        }
        static $() {
          return ["ToolPullRequestResult|1 sha 9|2 full_pr_contents 9|3 score 2|4 title 9?|5 summary 9?|6 pr_number 13?|7 changed_files 9*|8 author 9?|9 date 9?"];
        }
      }
      class Ke extends v {
        constructor(e) {
          super(), this.codeResults = [], this.allFiles = [], this.missingFiles = [], this.knowledgeResults = [], this.prResults = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ke().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ke().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ke().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ke, e, t);
        }
        static $() {
          return ["ReadSemsearchFilesResult|1 code_results #0*|2 all_files #1*|3 missing_files #2*|4 knowledge_results #3*|5 pr_results #4*|6 git_remote_url 9?|7 pr_hydration_timed_out 8?", u.PT, s.ZH, Ge, We, He];
        }
      }
      class Ve extends v {
        constructor(e) {
          super(), this.numFiles = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ve().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ve().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ve().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ve, e, t);
        }
        static $() {
          return ["ReadSemsearchFilesStream|1 num_files 5"];
        }
      }
      class Ye extends v {
        constructor(e) {
          super(), this.query = "", this.topK = 0, this.prReferences = [], this.codeResults = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ye().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ye().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ye().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ye, e, t);
        }
        static $() {
          return ["SemanticSearchFullParams|1 repository_info #0|2 query 9|3 include_pattern 9?|4 exclude_pattern 9?|5 top_k 5|6 pr_references #1*|7 pr_search_on 8?|8 explanation 9?|9 code_results #2*", u.bn, Zr, u.PT];
        }
      }
      class Qe extends v {
        constructor(e) {
          super(), this.codeResults = [], this.allFiles = [], this.missingFiles = [], this.knowledgeResults = [], this.prResults = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Qe().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Qe().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Qe().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Qe, e, t);
        }
        static $() {
          return ["SemanticSearchFullResult|1 code_results #0*|2 all_files #1*|3 missing_files #2*|4 knowledge_results #3*|5 pr_results #4*|6 git_remote_url 9?|7 pr_hydration_timed_out 8?", u.PT, s.ZH, Ge, We, He];
        }
      }
      class Xe extends v {
        constructor(e) {
          super(), this.numFiles = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Xe().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Xe().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Xe().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Xe, e, t);
        }
        static $() {
          return ["SemanticSearchFullStream|1 num_files 5"];
        }
      }
      class Ze extends v {
        constructor(e) {
          super(), this.relativeWorkspacePath = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ze().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ze().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ze().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ze, e, t);
        }
        static $() {
          return ["DeleteFileParams|1 relative_workspace_path 9"];
        }
      }
      class et extends v {
        constructor(e) {
          super(), this.rejected = !1, this.fileNonExistent = !1, this.fileDeletedSuccessfully = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new et().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new et().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new et().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(et, e, t);
        }
        static $() {
          return ["DeleteFileResult|1 rejected 8|2 file_non_existent 8|3 file_deleted_successfully 8"];
        }
      }
      class tt extends v {
        constructor(e) {
          super(), this.relativeWorkspacePath = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new tt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new tt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new tt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(tt, e, t);
        }
        static $() {
          return ["DeleteFileStream|1 relative_workspace_path 9"];
        }
      }
      class rt extends v {
        constructor(e) {
          super(), this.tool = b.UNSPECIFIED, this.params = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new rt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new rt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new rt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(rt, e, t);
        }
        static $() {
          return ["BuiltinToolCall|1 tool #0|2 search_params #1 params|3 read_chunk_params #2 params|4 gotodef_params #3 params|5 edit_params #4 params|6 undo_edit_params #5 params|7 end_params #6 params|8 new_file_params #7 params|9 add_test_params #8 params|10 run_test_params #9 params|11 delete_test_params #10 params|12 save_file_params #11 params|13 get_tests_params #12 params|14 get_symbols_params #13 params|15 semantic_search_params #14 params|16 get_project_structure_params #15 params|17 create_rm_files_params #16 params|18 run_terminal_commands_params #17 params|19 new_edit_params #18 params|20 read_with_linter_params #19 params|21 add_ui_step_params #20 params|23 read_semsearch_files_params #21 params|26 delete_file_params #22 params|22 tool_call_id 9?", b, Et, Pt, Nt, Gt, Rt, Mt, vt, Vt, Zt, sr, ir, tr, cr, _t, gt, ht, pt, $t, ut, st, je, Ze];
        }
      }
      class nt extends v {
        constructor(e) {
          super(), this.tool = b.UNSPECIFIED, this.result = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new nt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new nt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new nt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(nt, e, t);
        }
        static $() {
          return ["BuiltinToolResult|1 tool #0|2 search_result #1 result|3 read_chunk_result #2 result|4 gotodef_result #3 result|5 edit_result #4 result|6 undo_edit_result #5 result|7 end_result #6 result|8 new_file_result #7 result|9 add_test_result #8 result|10 run_test_result #9 result|11 delete_test_result #10 result|12 save_file_result #11 result|13 get_tests_result #12 result|14 get_symbols_result #13 result|15 semantic_search_result #14 result|16 get_project_structure_result #15 result|17 create_rm_files_result #16 result|18 run_terminal_commands_result #17 result|19 new_edit_result #18 result|20 read_with_linter_result #19 result|21 add_ui_step_result #20 result|22 read_semsearch_files_result #21 result|24 delete_file_result #22 result", b, Ct, At, Ut, Wt, Ot, Bt, Jt, Yt, er, or, ar, rr, ur, kt, yt, ft, mt, jt, dt, at, Ke, et];
        }
      }
      class st extends v {
        constructor(e) {
          super(), this.conversationId = "", this.step = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new st().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new st().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new st().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(st, e, t);
        }
        static $() {
          return ["AddUiStepParams|1 conversation_id 9|2 search_results #0 step", it];
        }
      }
      class ot extends v {
        constructor(e) {
          super(), this.relativeWorkspacePath = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ot().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ot().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ot().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ot, e, t);
        }
        static $() {
          return ["AddUiStepParams.SearchResult|1 relative_workspace_path 9"];
        }
      }
      class it extends v {
        constructor(e) {
          super(), this.searchResults = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new it().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new it().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new it().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(it, e, t);
        }
        static $() {
          return ["AddUiStepParams.SearchResults|1 search_results #0*", ot];
        }
      }
      class at extends v {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new at().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new at().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new at().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(at, e, t);
        }
        static $() {
          return ["AddUiStepResult"];
        }
      }