class it extends v {
        constructor(e) {
          super(), this.title = "", this.body = "", this.diff = [], this.id = n.protoInt64.zero, this.number = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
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
          return ["PullRequest|1 title 9|2 body 9|3 diff #0*|4 id 3|5 number 3", o.QP];
        }
      }
      class at extends v {
        constructor(e) {
          super(), this.relativeWorkspacePath = "", n.proto3.util.initPartial(e, this);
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
          return ["SuggestedCodeBlock|1 relative_workspace_path 9"];
        }
      }
      class ct extends v {
        constructor(e) {
          super(), this.userResponseType = lt.UNSPECIFIED, this.filePath = "", n.proto3.util.initPartial(e, this);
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
          return ["UserResponseToSuggestedCodeBlock|1 user_response_type #0|2 file_path 9|3 user_modifications_to_suggested_code_blocks #1?", lt, o.QP];
        }
      }
      var lt = (0, p.QT)(n.proto3, w, "UserResponseToSuggestedCodeBlock.UserResponseType", [[0, "UNSPECIFIED"], [1, "ACCEPT"], [2, "REJECT"], [3, "MODIFY"]], 1);
      class ut extends v {
        constructor(e) {
          super(), this.fileName = "", this.fileContent = "", n.proto3.util.initPartial(e, this);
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
          return ["ContextRerankingCandidateFile|1 file_name 9|2 file_content 9"];
        }
      }
      class dt extends v {
        constructor(e) {
          super(), this.chunks = [], this.editor = pt.UNSPECIFIED, this.hitTimeout = !1, n.proto3.util.initPartial(e, this);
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
          return ["ComposerFileDiff|1 chunks #0*|2 editor #1|3 hit_timeout 8", mt, pt];
        }
      }
      var pt = (0, p.QT)(n.proto3, w, "ComposerFileDiff.Editor", [[0, "UNSPECIFIED"], [1, "AI"], [2, "HUMAN"]], 1);
      class mt extends v {
        constructor(e) {
          super(), this.diffString = "", this.oldStart = 0, this.newStart = 0, this.oldLines = 0, this.newLines = 0, this.linesRemoved = 0, this.linesAdded = 0, n.proto3.util.initPartial(e, this);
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
          return ["ComposerFileDiff.ChunkDiff|1 diff_string 9|2 old_start 5|3 new_start 5|4 old_lines 5|5 new_lines 5|6 lines_removed 5|7 lines_added 5"];
        }
      }
      class ht extends v {
        constructor(e) {
          super(), this.relativeWorkspacePath = "", this.diffs = [], this.timestamp = 0, this.uniqueId = "", n.proto3.util.initPartial(e, this);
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
          return ["DiffHistoryData|1 relative_workspace_path 9|2 diffs #0*|3 timestamp 1|4 unique_id 9|5 start_to_end_diff #0", dt];
        }
      }
      class ft extends v {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["WarmStreamUnifiedChatWithToolsResponse"];
        }
      }
      class gt extends v {
        constructor(e) {
          super(), this.relativeWorkspacePath = "", this.startLineNumber = 0, this.endLineNumberInclusive = 0, this.intent = yt.UNSPECIFIED, this.inclusionType = wt.UNSPECIFIED, n.proto3.util.initPartial(e, this);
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
          return ["CodeChunkContextInclusionInfoV2|1 relative_workspace_path 9|2 start_line_number 5|3 end_line_number_inclusive 5|4 intent #0|10 inclusion_type #1|6 tooltip_text 9?|9 pill_is_dashed 8?|8 pill_sub_codicon_name 9?|5 detail_text 9?|7 codicon_name 9?", yt, wt];
        }
      }
      var yt = (0, p.QT)(n.proto3, w, "CodeChunkContextInclusionInfoV2.Intent", [[0, "UNSPECIFIED"], [1, "FILE"], [2, "SELECTION"]], 1),
        wt = (0, p.QT)(n.proto3, w, "CodeChunkContextInclusionInfoV2.InclusionType", [[0, "UNSPECIFIED"], [1, "FULL"], [2, "OUTLINE"], [3, "FILENAME"]], 1);
      class vt extends v {
        constructor(e) {
          super(), this.codeChunks = [], this.userMessageTokenLimit = 0, this.codeChunksV2 = [], this.folderExclusionTooltip = "", this.barFraction = 0, this.didBarOverflow = !1, this.shouldShowNewChatHint = !1, n.proto3.util.initPartial(e, this);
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
          return ["GetPromptDryRunResponse|1 code_chunks #0*|3 user_message_token_limit 5|4 user_message_token_count #1|5 full_conversation_token_count #1|6 code_chunks_v2 #2*|2 folder_exclusion_tooltip 9|7 bar_fraction 2|8 did_bar_overflow 8|9 should_show_new_chat_hint 8", bt, _t, gt];
        }
      }
      class _t extends v {
        constructor(e) {
          super(), this.isOverTokenLimit = !1, n.proto3.util.initPartial(e, this);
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
          return ["GetPromptDryRunResponse.TokenCount|1 is_over_token_limit 8|2 num_tokens 5?"];
        }
      }
      class bt extends v {
        constructor(e) {
          super(), this.relativeWorkspacePath = "", this.startLineNumber = 0, this.endLineNumberInclusive = 0, this.inclusionType = St.UNSPECIFIED, this.fullFileTokenCount = 0, this.promptTokenCount = 0, this.intent = kt.UNSPECIFIED, this.chunkIsFromLastUserMessage = !1, this.isCompressed = !1, n.proto3.util.initPartial(e, this);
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
          return ["CodeChunkContextInclusionInfo|1 relative_workspace_path 9|2 start_line_number 5|3 end_line_number_inclusive 5|4 inclusion_type #0|5 full_file_token_count 5|6 prompt_token_count 5|11 full_file_tokens_count #1|7 exclusion_tooltip 9?|8 intent #2|9 chunk_is_from_last_user_message 8|10 is_compressed 8", St, It, kt];
        }
      }
      var St = (0, p.QT)(n.proto3, w, "CodeChunkContextInclusionInfo.InclusionType", [[0, "UNSPECIFIED"], [1, "FULL"], [2, "OUTLINE"], [3, "FILENAME"]], 1),
        kt = (0, p.QT)(n.proto3, w, "CodeChunkContextInclusionInfo.Intent", [[0, "UNSPECIFIED"], [1, "FILE"], [2, "SELECTION"]], 1);
      class It extends v {
        constructor(e) {
          super(), this.isTooLargeToCount = !1, this.numTokens = 0, n.proto3.util.initPartial(e, this);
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
          return ["CodeChunkContextInclusionInfo.TokenCount|1 is_too_large_to_count 8|2 num_tokens 5"];
        }
      }
      class xt extends v {
        constructor(e) {
          super(), this.subagentType = b.UNSPECIFIED, this.returnValue = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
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
          return ["SubagentReturnCall|1 subagent_type #0|2 deep_search_return_value #1 return_value|3 fix_lints_return_value #2 return_value|4 task_return_value #3 return_value|5 spec_return_value #4 return_value", b, Tt, Jt, Bt, qt];
        }
      }
      class Et extends v {
        constructor(e) {
          super(), this.subagentType = b.UNSPECIFIED, this.subagentId = "", this.params = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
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
          return ["SubagentInfo|1 subagent_type #0|2 subagent_id 9|3 deep_search_params #1 params|4 fix_lints_params #2 params|6 task_params #3 params|7 spec_params #4 params|5 parent_request_id 9?", b, Ct, At, Rt, Mt];
        }
      }
      class Ct extends v {
        constructor(e) {
          super(), this.query = "", n.proto3.util.initPartial(e, this);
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
          return ["DeepSearchSubagentParams|1 query 9"];
        }
      }
      class Tt extends v {
        constructor(e) {
          super(), this.contextItems = [], n.proto3.util.initPartial(e, this);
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
          return ["DeepSearchSubagentReturnValue|1 context_items #0*", Pt];
        }
      }
      class Pt extends v {
        constructor(e) {
          super(), this.file = "", this.explanation = "", n.proto3.util.initPartial(e, this);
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
          return ["DeepSearchSubagentReturnValue.ContextItem|1 file 9|2 line_range #0?|3 explanation 9", o.MT];
        }
      }
      class At extends v {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["FixLintsSubagentParams"];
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
          return ["FixLintsSubagentReturnValue"];
        }
      }
      class Rt extends v {
        constructor(e) {
          super(), this.taskDescription = "", this.allowedWriteDirectories = [], n.proto3.util.initPartial(e, this);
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
          return ["TaskSubagentParams|1 task_description 9|2 allowed_write_directories 9*"];
        }
      }
      class Bt extends v {
        constructor(e) {
          super(), this.summary = "", n.proto3.util.initPartial(e, this);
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
          return ["TaskSubagentReturnValue|1 summary 9"];
        }
      }
      class Mt extends v {
        constructor(e) {
          super(), this.plan = "", n.proto3.util.initPartial(e, this);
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
          return ["SpecSubagentParams|1 plan 9"];
        }
      }
      class qt extends v {
        constructor(e) {
          super(), this.summary = "", this.stringReplacements = [], n.proto3.util.initPartial(e, this);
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
          return ["SpecSubagentReturnValue|1 summary 9|2 string_replacements #0*", Ot];
        }
      }
      class Ot extends v {
        constructor(e) {
          super(), this.oldString = "", this.newString = "", n.proto3.util.initPartial(e, this);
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
          return ["StringReplacement|1 old_string 9|2 new_string 9"];
        }
      }
      class Dt extends v {
        constructor(e) {
          super(), this.rootPath = "", n.proto3.util.initPartial(e, this);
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
          return ["ProjectLayout|1 root_path 9|2 content #0|3 list_dir_v2_result #1?", Nt, s.$rP];
        }
      }
      class Nt extends v {
        constructor(e) {
          super(), this.directories = [], this.files = [], this.hiddenFiles = [], n.proto3.util.initPartial(e, this);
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
          return ["ProjectLayoutDirectoryContent|1 directories #0*|2 files #1*|3 total_files 5?|4 total_subfolders 5?|5 hidden_files #1*", Ut, Ft];
        }
      }
      class Ut extends v {
        constructor(e) {
          super(), this.name = "", n.proto3.util.initPartial(e, this);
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
          return ["ProjectLayoutDirectory|1 name 9|2 content #0", Nt];
        }
      }
      class Ft extends v {
        constructor(e) {
          super(), this.name = "", n.proto3.util.initPartial(e, this);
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
          return ["ProjectLayoutFile|1 name 9"];
        }
      }
      class $t extends v {
        constructor(e) {
          super(), this.fileStates = {}, n.proto3.util.initPartial(e, this);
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
          return ["ConvertOALToNALRequest|1 request #0|2 file_states 9,#1", K, l.Mzv];
        }
      }
      class Lt extends v {
        constructor(e) {
          super(), this.blobs = {}, this.bubbleCheckpoints = {}, n.proto3.util.initPartial(e, this);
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
          return ["ConvertOALToNALResponse|1 conversation_state #0|2 blobs 9,12|3 bubble_checkpoints 9,#0", l.Y9z];
        }
      }