class ct extends v {
        constructor(e) {
          super(), this.toolCall = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ct().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ct().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ct().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ct, e, t);
        }
        static $() {
          return ["ToolCall|1 builtin_tool_call #0 tool_call|2 custom_tool_call #1 tool_call", rt, Ot];
        }
      }
      class lt extends v {
        constructor(e) {
          super(), this.toolResult = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new lt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new lt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new lt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(lt, e, t);
        }
        static $() {
          return ["ToolResult|1 builtin_tool_result #0 tool_result|2 custom_tool_result #1 tool_result|3 error_tool_result #2 tool_result", nt, Dt, $t];
        }
      }
      class ut extends v {
        constructor(e) {
          super(), this.relativeWorkspacePath = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ut().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ut().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ut().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ut, e, t);
        }
        static $() {
          return ["ReadWithLinterParams|1 relative_workspace_path 9"];
        }
      }
      class dt extends v {
        constructor(e) {
          super(), this.contents = "", this.diagnostics = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new dt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new dt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new dt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(dt, e, t);
        }
        static $() {
          return ["ReadWithLinterResult|1 contents 9|2 diagnostics #0*", s.oQ];
        }
      }
      class pt extends v {
        constructor(e) {
          super(), this.commands = [], this.commandsUuid = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new pt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new pt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new pt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(pt, e, t);
        }
        static $() {
          return ["RunTerminalCommandsParams|1 commands 9*|2 commands_uuid 9"];
        }
      }
      class mt extends v {
        constructor(e) {
          super(), this.outputs = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new mt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new mt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new mt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(mt, e, t);
        }
        static $() {
          return ["RunTerminalCommandsResult|1 outputs 9*"];
        }
      }
      class ht extends v {
        constructor(e) {
          super(), this.removedFilePaths = [], this.createdFilePaths = [], this.createdDirectoryPaths = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ht().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ht().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ht().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ht, e, t);
        }
        static $() {
          return ["CreateRmFilesParams|1 removed_file_paths 9*|2 created_file_paths 9*|3 created_directory_paths 9*"];
        }
      }
      class ft extends v {
        constructor(e) {
          super(), this.createdFilePaths = [], this.removedFilePaths = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ft().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ft().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ft().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ft, e, t);
        }
        static $() {
          return ["CreateRmFilesResult|1 created_file_paths 9*|2 removed_file_paths 9*"];
        }
      }
      class gt extends v {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new gt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new gt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new gt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(gt, e, t);
        }
        static $() {
          return ["GetProjectStructureParams"];
        }
      }
      class yt extends v {
        constructor(e) {
          super(), this.files = [], this.rootWorkspacePath = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new yt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new yt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new yt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(yt, e, t);
        }
        static $() {
          return ["GetProjectStructureResult|1 files #0*|2 root_workspace_path 9", wt];
        }
      }
      class wt extends v {
        constructor(e) {
          super(), this.relativeWorkspacePath = "", this.outline = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new wt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new wt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new wt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(wt, e, t);
        }
        static $() {
          return ["GetProjectStructureResult.File|1 relative_workspace_path 9|2 outline 9"];
        }
      }
      class vt extends v {
        constructor(e) {
          super(), this.relativeWorkspacePath = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new vt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new vt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new vt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(vt, e, t);
        }
        static $() {
          return ["NewFileParams|1 relative_workspace_path 9"];
        }
      }
      class _t extends v {
        constructor(e) {
          super(), this.query = "", this.topK = 0, this.grabWholeFile = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _t().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _t().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _t().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_t, e, t);
        }
        static $() {
          return ["SemanticSearchParams|1 query 9|2 include_pattern 9?|3 exclude_pattern 9?|4 top_k 5|5 index_id 9?|6 grab_whole_file 8"];
        }
      }
      class bt extends v {
        constructor(e) {
          super(), this.startLine = 0, this.startCharacter = 0, this.endLine = 0, this.endCharacter = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new bt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new bt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new bt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(bt, e, t);
        }
        static $() {
          return ["Range|1 start_line 5|2 start_character 5|3 end_line 5|4 end_character 5"];
        }
      }
      class St extends v {
        constructor(e) {
          super(), this.start = 0, this.end = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new St().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new St().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new St().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(St, e, t);
        }
        static $() {
          return ["MatchRange|1 start 5|2 end 5"];
        }
      }
      class kt extends v {
        constructor(e) {
          super(), this.results = [], this.files = {}, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new kt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new kt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new kt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(kt, e, t);
        }
        static $() {
          return ["SemanticSearchResult|1 results #0*|2 files 9,9", It];
        }
      }
      class It extends v {
        constructor(e) {
          super(), this.relativeWorkspacePath = "", this.score = 0, this.content = "", this.detailedLines = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new It().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new It().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new It().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(It, e, t);
        }
        static $() {
          return ["SemanticSearchResult.Item|1 relative_workspace_path 9|2 score 2|3 content 9|4 range #0|5 original_content 9?|6 detailed_lines #1*", s._u, s.d7];
        }
      }
      class xt extends v {
        constructor(e) {
          super(), this.query = "", this.regex = !1, this.includePattern = "", this.excludePattern = "", this.filenameSearch = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xt, e, t);
        }
        static $() {
          return ["SearchParams|1 query 9|2 regex 8|3 include_pattern 9|4 exclude_pattern 9|5 filename_search 8"];
        }
      }
      class Et extends v {
        constructor(e) {
          super(), this.relativeWorkspacePath = "", this.numMatches = 0, this.potentiallyRelevantLines = [], this.cropped = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Et().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Et().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Et().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Et, e, t);
        }
        static $() {
          return ["SearchToolFileSearchResult|1 relative_workspace_path 9|2 num_matches 5|3 potentially_relevant_lines #0*|4 cropped 8", Ct];
        }
      }
      class Ct extends v {
        constructor(e) {
          super(), this.lineNumber = 0, this.text = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ct().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ct().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ct().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ct, e, t);
        }
        static $() {
          return ["SearchToolFileSearchResult.Line|1 line_number 5|2 text 9"];
        }
      }
      class Tt extends v {
        constructor(e) {
          super(), this.fileResults = [], this.numTotalMatches = 0, this.numTotalMatchedFiles = 0, this.numTotalMayBeIncomplete = !1, this.filesOnly = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Tt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Tt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Tt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Tt, e, t);
        }
        static $() {
          return ["SearchResult|1 file_results #0*|2 num_total_matches 5|3 num_total_matched_files 5|4 num_total_may_be_incomplete 8|5 files_only 8", Et];
        }
      }
      class Pt extends v {
        constructor(e) {
          super(), this.relativeWorkspacePath = "", this.startLineNumber = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Pt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Pt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Pt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Pt, e, t);
        }
        static $() {
          return ["ReadChunkParams|1 relative_workspace_path 9|2 start_line_number 5|3 num_lines 5?"];
        }
      }
      class At extends v {
        constructor(e) {
          super(), this.relativeWorkspacePath = "", this.startLineNumber = 0, this.lines = [], this.totalNumLines = 0, this.cropped = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new At().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new At().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new At().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(At, e, t);
        }
        static $() {
          return ["ReadChunkResult|1 relative_workspace_path 9|2 start_line_number 5|3 lines 9*|4 total_num_lines 5|5 cropped 8"];
        }
      }
      class Jt extends v {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Jt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Jt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Jt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Jt, e, t);
        }
        static $() {
          return ["UndoEditParams"];
        }
      }
      class Rt extends v {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Rt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Rt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Rt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Rt, e, t);
        }
        static $() {
          return ["EndParams"];
        }
      }
      class Bt extends v {
        constructor(e) {
          super(), this.relativeWorkspacePath = "", this.fileTotalLines = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Bt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Bt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Bt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Bt, e, t);
        }
        static $() {
          return ["NewFileResult|1 relative_workspace_path 9|2 file_total_lines 5"];
        }
      }
      class Mt extends v {
        constructor(e) {
          super(), this.feedback = [], this.relativeWorkspacePath = "", this.contextStartLineNumber = 0, this.contextLines = [], this.contextTotalNumLines = 0, this.fileTotalLines = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Mt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Mt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Mt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Mt, e, t);
        }
        static $() {
          return ["UndoEditResult|1 feedback 9*|4 relative_workspace_path 9|2 context_start_line_number 5|3 context_lines 9*|5 context_total_num_lines 5|6 file_total_lines 5"];
        }
      }
      class qt extends v {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new qt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new qt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new qt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(qt, e, t);
        }
        static $() {
          return ["EndResult"];
        }
      }
      class Ot extends v {
        constructor(e) {
          super(), this.toolId = "", this.params = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ot().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ot().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ot().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ot, e, t);
        }
        static $() {
          return ["CustomToolCall|1 tool_id 9|2 params 9"];
        }
      }
      class Dt extends v {
        constructor(e) {
          super(), this.toolId = "", this.result = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Dt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Dt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Dt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Dt, e, t);
        }
        static $() {
          return ["CustomToolResult|1 tool_id 9|2 result 9"];
        }
      }
      class Nt extends v {
        constructor(e) {
          super(), this.relativeWorkspacePath = "", this.symbol = "", this.startLine = 0, this.endLine = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Nt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Nt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Nt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Nt, e, t);
        }
        static $() {
          return ["GotodefParams|1 relative_workspace_path 9|2 symbol 9|3 start_line 5|4 end_line 5"];
        }
      }
      class Ut extends v {
        constructor(e) {
          super(), this.relativeWorkspacePath = "", this.startLine = 0, this.endLine = 0, this.codeContextLines = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ut().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ut().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ut().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ut, e, t);
        }
        static $() {
          return ["GotodefDefinition|1 relative_workspace_path 9|2 fully_qualified_name 9?|3 symbol_kind 9?|4 start_line 5|5 end_line 5|6 code_context_lines 9*"];
        }
      }
      class Ft extends v {
        constructor(e) {
          super(), this.definitions = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ft().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ft().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ft().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ft, e, t);
        }
        static $() {
          return ["GotodefResult|1 definitions #0*", Ut];
        }
      }
      class $t extends v {
        constructor(e) {
          super(), this.errorMessage = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $t().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $t().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $t().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($t, e, t);
        }
        static $() {
          return ["ErrorToolResult|1 error_message 9"];
        }
      }
      class Lt extends v {
        constructor(e) {
          super(), this.relativeWorkspacePath = "", this.text = "", this.editId = "", this.firstEdit = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Lt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Lt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Lt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Lt, e, t);
        }
        static $() {
          return ["NewEditParams|1 relative_workspace_path 9|2 start_line_number 5?|3 end_line_number 5?|4 text 9|5 edit_id 9|6 first_edit 8"];
        }
      }
      class jt extends v {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new jt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new jt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new jt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(jt, e, t);
        }
        static $() {
          return ["NewEditResult"];
        }
      }
      class Gt extends v {
        constructor(e) {
          super(), this.relativeWorkspacePath = "", this.replaceNumLines = 0, this.newLines = [], this.editId = "", this.frontendEditType = zt.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Gt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Gt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Gt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Gt, e, t);
        }
        static $() {
          return ["EditParams|1 relative_workspace_path 9|2 line_number 5?|3 replace_num_lines 5|4 new_lines 9*|7 replace_whole_file 8?|5 edit_id 9|6 frontend_edit_type #0|8 auto_fix_all_linter_errors_in_file 8?", zt];
        }
      }
      var zt = (0, y.QT)(n.proto3, w, "EditParams.FrontendEditType", [[0, "UNSPECIFIED"], [1, "INLINE_DIFFS"], [2, "SIMPLE"]], 1);
      class Ht extends v {
        constructor(e) {
          super(), this.feedback = [], this.contextStartLineNumber = 0, this.contextLines = [], this.file = "", this.fileTotalLines = 0, this.structuredFeedback = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ht().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ht().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ht().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ht, e, t);
        }
        static $() {
          return ["EditResult|1 feedback 9*|2 context_start_line_number 5|3 context_lines 9*|4 file 9|5 file_total_lines 5|6 structured_feedback #0*", Kt];
        }
      }
      class Wt extends v {
        constructor(e) {
          super(), this.message = "", this.startLineNumber = 0, this.endLineNumber = 0, this.relativeWorkspacePath = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Wt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Wt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Wt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Wt, e, t);
        }
        static $() {
          return ["EditResult.RelatedInformation|1 message 9|2 start_line_number 5|3 end_line_number 5|4 relative_workspace_path 9"];
        }
      }
      class Kt extends v {
        constructor(e) {
          super(), this.message = "", this.severity = "", this.startLineNumber = 0, this.endLineNumber = 0, this.relatedInformation = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Kt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Kt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Kt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Kt, e, t);
        }
        static $() {
          return ["EditResult.Feedback|1 message 9|2 severity 9|3 start_line_number 5|4 end_line_number 5|5 related_information #0*", Wt];
        }
      }
      class Vt extends v {
        constructor(e) {
          super(), this.relativeWorkspacePath = "", this.testName = "", this.testCode = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Vt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Vt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Vt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Vt, e, t);
        }
        static $() {
          return ["AddTestParams|1 relative_workspace_path 9|2 test_name 9|3 test_code 9"];
        }
      }
      class Yt extends v {
        constructor(e) {
          super(), this.feedback = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Yt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Yt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Yt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Yt, e, t);
        }
        static $() {
          return ["AddTestResult|1 feedback #0*", Qt];
        }
      }
      class Zt extends v {
        constructor(e) {
          super(), this.message = "", this.startLineNumber = 0, this.endLineNumber = 0, this.relativeWorkspacePath = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Zt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Zt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Zt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Zt, e, t);
        }
        static $() {
          return ["AddTestResult.RelatedInformation|1 message 9|2 start_line_number 5|3 end_line_number 5|4 relative_workspace_path 9"];
        }
      }
      class Qt extends v {
        constructor(e) {
          super(), this.message = "", this.severity = "", this.startLineNumber = 0, this.endLineNumber = 0, this.relatedInformation = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Qt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Qt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Qt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Qt, e, t);
        }
        static $() {
          return ["AddTestResult.Feedback|1 message 9|2 severity 9|3 start_line_number 5|4 end_line_number 5|5 related_information #0*", Zt];
        }
      }
      class Xt extends v {
        constructor(e) {
          super(), this.relativeWorkspacePath = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Xt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Xt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Xt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Xt, e, t);
        }
        static $() {
          return ["RunTestParams|1 relative_workspace_path 9|2 test_name 9?"];
        }
      }
      class er extends v {
        constructor(e) {
          super(), this.result = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new er().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new er().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new er().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(er, e, t);
        }
        static $() {
          return ["RunTestResult|1 result 9"];
        }
      }
      class tr extends v {
        constructor(e) {
          super(), this.relativeWorkspacePath = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new tr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new tr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new tr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(tr, e, t);
        }
        static $() {
          return ["GetTestsParams|1 relative_workspace_path 9"];
        }
      }
      class rr extends v {
        constructor(e) {
          super(), this.tests = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new rr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new rr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new rr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(rr, e, t);
        }
        static $() {
          return ["GetTestsResult|1 tests #0*", nr];
        }
      }
      class nr extends v {
        constructor(e) {
          super(), this.name = "", this.lines = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new nr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new nr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new nr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(nr, e, t);
        }
        static $() {
          return ["GetTestsResult.Test|1 name 9|2 lines 9*"];
        }
      }
      class sr extends v {
        constructor(e) {
          super(), this.relativeWorkspacePath = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new sr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new sr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new sr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(sr, e, t);
        }
        static $() {
          return ["DeleteTestParams|1 relative_workspace_path 9|2 test_name 9?"];
        }
      }
      class or extends v {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new or().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new or().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new or().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(or, e, t);
        }
        static $() {
          return ["DeleteTestResult"];
        }
      }
      class ir extends v {
        constructor(e) {
          super(), this.relativeWorkspacePath = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ir().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ir().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ir().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ir, e, t);
        }
        static $() {
          return ["SaveFileParams|1 relative_workspace_path 9"];
        }
      }
      class ar extends v {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ar().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ar().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ar().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ar, e, t);
        }
        static $() {
          return ["SaveFileResult"];
        }
      }
      class cr extends v {
        constructor(e) {
          super(), this.relativeWorkspacePath = "", this.includeChildren = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new cr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new cr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new cr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(cr, e, t);
        }
        static $() {
          return ["GetSymbolsParams|1 relative_workspace_path 9|2 line_range #0?|3 include_children 8", lr];
        }
      }
      class lr extends v {
        constructor(e) {
          super(), this.startLineNumber = 0, this.endLineNumberInclusive = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new lr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new lr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new lr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(lr, e, t);
        }
        static $() {
          return ["GetSymbolsParams.LineRange|1 start_line_number 5|2 end_line_number_inclusive 5"];
        }
      }