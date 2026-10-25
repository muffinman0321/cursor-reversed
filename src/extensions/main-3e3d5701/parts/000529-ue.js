class ue extends w {
        constructor(e) {
          super(), this.relativeWorkspacePath = "", n.proto3.util.initPartial(e, this);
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
          return ["ConversationMessage.DeletedFile|1 relative_workspace_path 9"];
        }
      }
      class de extends w {
        constructor(e) {
          super(), this.title = "", this.knowledge = "", this.knowledgeId = "", this.isGenerated = !1, n.proto3.util.initPartial(e, this);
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
          return ["ConversationMessage.KnowledgeItem|1 title 9|2 knowledge 9|3 knowledge_id 9|4 is_generated 8"];
        }
      }
      class pe extends w {
        constructor(e) {
          super(), this.docId = "", this.name = "", n.proto3.util.initPartial(e, this);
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
          return ["ConversationMessage.DocumentationSelection|1 doc_id 9|2 name 9"];
        }
      }
      class me extends w {
        constructor(e) {
          super(), this.isPillDisplayed = !1, this.visibleFilePaths = [], this.recentlyViewedFilePaths = [], this.visibleFiles = [], this.recentlyViewedFiles = [], n.proto3.util.initPartial(e, this);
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
          return ["ConversationMessage.IdeEditorsState|1 is_pill_displayed 8|2 visible_file_paths 9*|3 recently_viewed_file_paths 9*|4 visible_files #0*|5 recently_viewed_files #0*", he];
        }
      }
      class he extends w {
        constructor(e) {
          super(), this.relativePath = "", n.proto3.util.initPartial(e, this);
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
          return ["ConversationMessage.IdeEditorsState.File|1 relative_path 9|2 is_currently_focused 8?|3 current_line_number 5?|4 current_line_text 9?|5 line_count 5?|6 absolute_path 9?"];
        }
      }
      class fe extends w {
        constructor(e) {
          super(), this.currentPlan = "", this.isFirstTimeSeen = !1, n.proto3.util.initPartial(e, this);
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
          return ["ConversationMessage.PlanUpdate|1 current_plan 9|2 is_first_time_seen 8"];
        }
      }
      class ge extends w {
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
          return ["ConversationMessage.SimulatedMessageMetadata|1 title 9?|2 task_id 9?|3 fsd_finding_action 9?|4 url 9?|5 subscription_source #0?|6 subscription_event_display #1?|7 interaction_response #2?", c.vns, c.gan, c.nh0];
        }
      }
      class ye extends w {
        constructor(e) {
          super(), this.folderPath = "", this.tools = [], n.proto3.util.initPartial(e, this);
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
          return ["ConversationMessage.McpDescriptor|1 folder_path 9|2 server_name 9?|3 tools #0*|4 server_use_instructions 9?", we];
        }
      }
      class we extends w {
        constructor(e) {
          super(), this.toolName = "", n.proto3.util.initPartial(e, this);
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
          return ["ConversationMessage.McpDescriptor.Tool|1 tool_name 9|2 description 9?"];
        }
      }
      class ve extends w {
        constructor(e) {
          super(), this.relativeWorkspacePath = "", this.lineNumber = 0, this.text = "", n.proto3.util.initPartial(e, this);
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
          return ["CurrentFileLocationData|1 relative_workspace_path 9|2 line_number 5|3 text 9"];
        }
      }
      class _e extends w {
        constructor(e) {
          super(), this.relativePath = "", this.files = [], n.proto3.util.initPartial(e, this);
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
          return ["FolderInfo|1 relative_path 9|2 files #0*", be];
        }
      }
      class be extends w {
        constructor(e) {
          super(), this.relativePath = "", this.content = "", this.truncated = !1, this.score = 0, n.proto3.util.initPartial(e, this);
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
          return ["FolderFileInfo|1 relative_path 9|2 content 9|3 truncated 8|4 score 2"];
        }
      }
      class Se extends w {
        constructor(e) {
          super(), this.output = "", this.success = !1, n.proto3.util.initPartial(e, this);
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
          return ["InterpreterResult|1 output 9|2 success 8"];
        }
      }
      class ke extends w {
        constructor(e) {
          super(), this.relativeWorkspacePath = "", this.chunks = [], n.proto3.util.initPartial(e, this);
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
          return ["SimpleFileDiff|1 relative_workspace_path 9|3 chunks #0*", xe];
        }
      }
      class xe extends w {
        constructor(e) {
          super(), this.oldLines = [], this.newLines = [], n.proto3.util.initPartial(e, this);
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
          return ["SimpleFileDiff.Chunk|1 old_lines 9*|2 new_lines 9*|3 old_range #0|4 new_range #0", o.MT];
        }
      }
      class Ee extends w {
        constructor(e) {
          super(), this.sha = "", this.message = "", this.description = "", this.diff = [], this.author = "", this.date = "", n.proto3.util.initPartial(e, this);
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
          return ["Commit|1 sha 9|2 message 9|3 description 9|4 diff #0*|5 author 9|6 date 9", o.QP];
        }
      }
      class Ie extends w {
        constructor(e) {
          super(), this.title = "", this.body = "", this.diff = [], this.id = n.protoInt64.zero, this.number = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ie().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ie().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ie().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ie, e, t);
        }
        static $() {
          return ["PullRequest|1 title 9|2 body 9|3 diff #0*|4 id 3|5 number 3", o.QP];
        }
      }
      class Te extends w {
        constructor(e) {
          super(), this.relativeWorkspacePath = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Te().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Te().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Te().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Te, e, t);
        }
        static $() {
          return ["SuggestedCodeBlock|1 relative_workspace_path 9"];
        }
      }
      class Ce extends w {
        constructor(e) {
          super(), this.userResponseType = Pe.UNSPECIFIED, this.filePath = "", n.proto3.util.initPartial(e, this);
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
          return ["UserResponseToSuggestedCodeBlock|1 user_response_type #0|2 file_path 9|3 user_modifications_to_suggested_code_blocks #1?", Pe, o.QP];
        }
      }
      var Pe = (0, d.QT)(n.proto3, y, "UserResponseToSuggestedCodeBlock.UserResponseType", [[0, "UNSPECIFIED"], [1, "ACCEPT"], [2, "REJECT"], [3, "MODIFY"]], 1);
      class Ae extends w {
        constructor(e) {
          super(), this.fileName = "", this.fileContent = "", n.proto3.util.initPartial(e, this);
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
          return ["ContextRerankingCandidateFile|1 file_name 9|2 file_content 9"];
        }
      }
      class Re extends w {
        constructor(e) {
          super(), this.chunks = [], this.editor = Me.UNSPECIFIED, this.hitTimeout = !1, n.proto3.util.initPartial(e, this);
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
          return ["ComposerFileDiff|1 chunks #0*|2 editor #1|3 hit_timeout 8", Je, Me];
        }
      }
      var Me = (0, d.QT)(n.proto3, y, "ComposerFileDiff.Editor", [[0, "UNSPECIFIED"], [1, "AI"], [2, "HUMAN"]], 1);
      class Je extends w {
        constructor(e) {
          super(), this.diffString = "", this.oldStart = 0, this.newStart = 0, this.oldLines = 0, this.newLines = 0, this.linesRemoved = 0, this.linesAdded = 0, n.proto3.util.initPartial(e, this);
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
          return ["ComposerFileDiff.ChunkDiff|1 diff_string 9|2 old_start 5|3 new_start 5|4 old_lines 5|5 new_lines 5|6 lines_removed 5|7 lines_added 5"];
        }
      }
      class Oe extends w {
        constructor(e) {
          super(), this.relativeWorkspacePath = "", this.diffs = [], this.timestamp = 0, this.uniqueId = "", n.proto3.util.initPartial(e, this);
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
          return ["DiffHistoryData|1 relative_workspace_path 9|2 diffs #0*|3 timestamp 1|4 unique_id 9|5 start_to_end_diff #0", Re];
        }
      }
      n.proto3, n.proto3;
      n.proto3, n.proto3;
      class Be extends w {
        constructor(e) {
          super(), this.subagentType = _.UNSPECIFIED, this.returnValue = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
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
          return ["SubagentReturnCall|1 subagent_type #0|2 deep_search_return_value #1 return_value|3 fix_lints_return_value #2 return_value|4 task_return_value #3 return_value|5 spec_return_value #4 return_value", _, De, Ne, Fe, Ue];
        }
      }
      class De extends w {
        constructor(e) {
          super(), this.contextItems = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new De().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new De().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new De().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(De, e, t);
        }
        static $() {
          return ["DeepSearchSubagentReturnValue|1 context_items #0*", qe];
        }
      }
      class qe extends w {
        constructor(e) {
          super(), this.file = "", this.explanation = "", n.proto3.util.initPartial(e, this);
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
          return ["DeepSearchSubagentReturnValue.ContextItem|1 file 9|2 line_range #0?|3 explanation 9", o.MT];
        }
      }
      class Ne extends w {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ne().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ne().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ne().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ne, e, t);
        }
        static $() {
          return ["FixLintsSubagentReturnValue"];
        }
      }
      class Fe extends w {
        constructor(e) {
          super(), this.summary = "", n.proto3.util.initPartial(e, this);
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
          return ["TaskSubagentReturnValue|1 summary 9"];
        }
      }
      class Ue extends w {
        constructor(e) {
          super(), this.summary = "", this.stringReplacements = [], n.proto3.util.initPartial(e, this);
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
          return ["SpecSubagentReturnValue|1 summary 9|2 string_replacements #0*", Le];
        }
      }
      class Le extends w {
        constructor(e) {
          super(), this.oldString = "", this.newString = "", n.proto3.util.initPartial(e, this);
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
          return ["StringReplacement|1 old_string 9|2 new_string 9"];
        }
      }
      class $e extends w {
        constructor(e) {
          super(), this.rootPath = "", n.proto3.util.initPartial(e, this);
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
          return ["ProjectLayout|1 root_path 9|2 content #0|3 list_dir_v2_result #1?", je, s.$rP];
        }
      }
      class je extends w {
        constructor(e) {
          super(), this.directories = [], this.files = [], this.hiddenFiles = [], n.proto3.util.initPartial(e, this);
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
          return ["ProjectLayoutDirectoryContent|1 directories #0*|2 files #1*|3 total_files 5?|4 total_subfolders 5?|5 hidden_files #1*", Ge, ze];
        }
      }
      class Ge extends w {
        constructor(e) {
          super(), this.name = "", n.proto3.util.initPartial(e, this);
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
          return ["ProjectLayoutDirectory|1 name 9|2 content #0", je];
        }
      }
      class ze extends w {
        constructor(e) {
          super(), this.name = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ze().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ze().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ze().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ze, e, t);
        }
        static $() {
          return ["ProjectLayoutFile|1 name 9"];
        }
      }