class uN extends tO {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.startLineNumber = 0, this.lines = [], this.languageIdentifier = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new uN().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new uN().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new uN().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(uN, t, r);
      }
      static $() {
        return ["ConversationMessage.CodeChunk|1 relative_workspace_path 9|2 start_line_number 5|3 lines 9*|4 summarization_strategy #0?|5 language_identifier 9|6 intent #1?|7 is_final_version 8?|8 is_first_version 8?|9 contents_are_missing 8?|10 is_only_included_from_folder 8?|11 code_chunk_git_context #2?", lN, cN, mN];
      }
    }
    var cN = (0, u.QT)(a.proto3, ZA, "ConversationMessage.CodeChunk.Intent", [[0, "UNSPECIFIED"], [1, "COMPOSER_FILE"], [2, "COMPRESSED_COMPOSER_FILE"], [3, "RECENTLY_VIEWED_FILE"], [4, "OUTLINE"], [5, "MENTIONED_FILE"], [6, "CODE_SELECTION"], [7, "AI_EDITED_FILE"], [8, "VISIBLE_FILE"], [9, "TERMINAL_SELECTION"]], 1),
      lN = (0, u.QT)(a.proto3, ZA, "ConversationMessage.CodeChunk.SummarizationStrategy", [[0, "NONE_UNSPECIFIED"], [1, "SUMMARIZED"], [2, "EMBEDDED"]], 1);
    class mN extends tO {
      constructor(t) {
        super(), this.gitInfo = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mN().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mN().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mN().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mN, t, r);
      }
      static $() {
        return ["ConversationMessage.CodeChunk.CodeChunkGitContext|1 git_info #0*", dN];
      }
    }
    class dN extends tO {
      constructor(t) {
        super(), this.commit = "", this.author = "", this.date = "", this.message = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dN().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dN().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dN().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dN, t, r);
      }
      static $() {
        return ["ConversationMessage.CodeChunk.CodeChunkGitContext.CodeChunkGitInfo|1 commit 9|2 author 9|3 date 9|4 message 9"];
      }
    }
    class fN extends tO {
      constructor(t) {
        super(), this.toolCallId = "", this.toolName = "", this.toolIndex = 0, this.args = "", this.rawArgs = "", this.attachedCodeChunks = [], this.images = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fN().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fN().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fN().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fN, t, r);
      }
      static $() {
        return ["ConversationMessage.ToolResult|1 tool_call_id 9|2 tool_name 9|3 tool_index 13|12 model_call_id 9?|4 args 9|5 raw_args 9|6 attached_code_chunks #0*|7 content 9?|8 result #1|9 error #2?|10 images #3*|11 tool_call #4?|13 started_at_ms 4?|14 completed_at_ms 4?", uN, HT, zT, Lu, VT];
      }
    }
    class pN extends tO {
      constructor(t) {
        super(), this.name = "", this.text = "", this.attachedCodeChunks = [], this.attachedFolders = [], this.commits = [], this.pullRequests = [], this.gitDiffs = [], this.images = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pN().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pN().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pN().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pN, t, r);
      }
      static $() {
        return ["ConversationMessage.NotepadContext|1 name 9|2 text 9|3 attached_code_chunks #0*|4 attached_folders 9*|5 commits #1*|6 pull_requests #2*|7 git_diffs #3*|8 images #4*", uN, DN, FN, Oa, Lu];
      }
    }
    class hN extends tO {
      constructor(t) {
        super(), this.name = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hN().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hN().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hN().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hN, t, r);
      }
      static $() {
        return ["ConversationMessage.ComposerContext|1 name 9|2 conversation_summary #0", dO];
      }
    }
    class gN extends tO {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.contextLines = "", this.text = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gN().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gN().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gN().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gN, t, r);
      }
      static $() {
        return ["ConversationMessage.EditLocation|1 relative_workspace_path 9|3 range #0|4 initial_range #0|5 context_lines 9|6 text 9|7 text_range #0", Aa];
      }
    }
    class _N extends tO {
      constructor(t) {
        super(), this.uniqueId = "", this.editTrailSorted = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _N().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _N().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _N().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_N, t, r);
      }
      static $() {
        return ["ConversationMessage.EditTrailContext|1 unique_id 9|2 edit_trail_sorted #0*", gN];
      }
    }
    class yN extends tO {
      constructor(t) {
        super(), this.message = "", this.value = "", this.startLine = 0, this.endLine = 0, this.startColumn = 0, this.endColumn = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new yN().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new yN().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new yN().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(yN, t, r);
      }
      static $() {
        return ["ConversationMessage.ApproximateLintError|1 message 9|2 value 9|3 start_line 5|4 end_line 5|5 start_column 5|6 end_column 5"];
      }
    }
    class wN extends tO {
      constructor(t) {
        super(), this.chatCodeblockModelValue = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wN().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wN().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wN().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wN, t, r);
      }
      static $() {
        return ["ConversationMessage.Lints|1 lints #0|2 chat_codeblock_model_value 9", WA];
      }
    }
    class JN extends tO {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.lineNumber = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new JN().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new JN().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new JN().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(JN, t, r);
      }
      static $() {
        return ["ConversationMessage.RecentLocation|1 relative_workspace_path 9|2 line_number 5"];
      }
    }
    class SN extends tO {
      constructor(t) {
        super(), this.startLineNumber = 0, this.endLineNumberExclusive = 0, this.beforeContextLines = [], this.removedLines = [], this.addedLines = [], this.afterContextLines = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new SN().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new SN().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new SN().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(SN, t, r);
      }
      static $() {
        return ["ConversationMessage.RenderedDiff|1 start_line_number 5|2 end_line_number_exclusive 5|3 before_context_lines 9*|4 removed_lines 9*|5 added_lines 9*|6 after_context_lines 9*"];
      }
    }
    class BN extends tO {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.renderedDiffs = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new BN().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new BN().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new BN().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(BN, t, r);
      }
      static $() {
        return ["ConversationMessage.HumanChange|1 relative_workspace_path 9|2 rendered_diffs #0*", SN];
      }
    }
    class qN extends tO {
      constructor(t) {
        super(), this.text = "", this.signature = "", this.redactedThinking = "", this.isLastThinkingChunk = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qN().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qN().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qN().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qN, t, r);
      }
      static $() {
        return ["ConversationMessage.Thinking|1 text 9|2 signature 9|3 redacted_thinking 9|4 is_last_thinking_chunk 8"];
      }
    }
    class bN extends tO {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bN().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bN().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bN().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bN, t, r);
      }
      static $() {
        return ["ConversationMessage.DiffSinceLastApply|1 relative_workspace_path 9|2 diff #0?|4 is_accepted 8?|5 is_rejected 8?|6 last_apply_chained_from_n_human_messages_ago 5?", cx];
      }
    }
    class vN extends tO {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vN().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vN().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vN().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vN, t, r);
      }
      static $() {
        return ["ConversationMessage.DeletedFile|1 relative_workspace_path 9"];
      }
    }
    class kN extends tO {
      constructor(t) {
        super(), this.title = "", this.knowledge = "", this.knowledgeId = "", this.isGenerated = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new kN().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new kN().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new kN().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(kN, t, r);
      }
      static $() {
        return ["ConversationMessage.KnowledgeItem|1 title 9|2 knowledge 9|3 knowledge_id 9|4 is_generated 8"];
      }
    }
    class PN extends tO {
      constructor(t) {
        super(), this.docId = "", this.name = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new PN().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new PN().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new PN().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(PN, t, r);
      }
      static $() {
        return ["ConversationMessage.DocumentationSelection|1 doc_id 9|2 name 9"];
      }
    }
    class IN extends tO {
      constructor(t) {
        super(), this.isPillDisplayed = !1, this.visibleFilePaths = [], this.recentlyViewedFilePaths = [], this.visibleFiles = [], this.recentlyViewedFiles = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new IN().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new IN().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new IN().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(IN, t, r);
      }
      static $() {
        return ["ConversationMessage.IdeEditorsState|1 is_pill_displayed 8|2 visible_file_paths 9*|3 recently_viewed_file_paths 9*|4 visible_files #0*|5 recently_viewed_files #0*", TN];
      }
    }
    class TN extends tO {
      constructor(t) {
        super(), this.relativePath = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new TN().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new TN().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new TN().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(TN, t, r);
      }
      static $() {
        return ["ConversationMessage.IdeEditorsState.File|1 relative_path 9|2 is_currently_focused 8?|3 current_line_number 5?|4 current_line_text 9?|5 line_count 5?|6 absolute_path 9?"];
      }
    }
    class xN extends tO {
      constructor(t) {
        super(), this.currentPlan = "", this.isFirstTimeSeen = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xN().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xN().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xN().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xN, t, r);
      }
      static $() {
        return ["ConversationMessage.PlanUpdate|1 current_plan 9|2 is_first_time_seen 8"];
      }
    }
    class EN extends tO {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new EN().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new EN().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new EN().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(EN, t, r);
      }
      static $() {
        return ["ConversationMessage.SimulatedMessageMetadata|1 title 9?|2 task_id 9?|3 fsd_finding_action 9?|4 url 9?|5 subscription_source #0?|6 subscription_event_display #1?|7 interaction_response #2?", HB, _b, gb];
      }
    }
    class RN extends tO {
      constructor(t) {
        super(), this.folderPath = "", this.tools = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new RN().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new RN().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new RN().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(RN, t, r);
      }
      static $() {
        return ["ConversationMessage.McpDescriptor|1 folder_path 9|2 server_name 9?|3 tools #0*|4 server_use_instructions 9?", CN];
      }
    }
    class CN extends tO {
      constructor(t) {
        super(), this.toolName = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new CN().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new CN().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new CN().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(CN, t, r);
      }
      static $() {
        return ["ConversationMessage.McpDescriptor.Tool|1 tool_name 9|2 description 9?"];
      }
    }
    class UN extends tO {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.lineNumber = 0, this.text = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new UN().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new UN().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new UN().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(UN, t, r);
      }
      static $() {
        return ["CurrentFileLocationData|1 relative_workspace_path 9|2 line_number 5|3 text 9"];
      }
    }
    class AN extends tO {
      constructor(t) {
        super(), this.relativePath = "", this.files = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new AN().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new AN().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new AN().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(AN, t, r);
      }
      static $() {
        return ["FolderInfo|1 relative_path 9|2 files #0*", ON];
      }
    }
    class ON extends tO {
      constructor(t) {
        super(), this.relativePath = "", this.content = "", this.truncated = !1, this.score = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ON().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ON().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ON().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ON, t, r);
      }
      static $() {
        return ["FolderFileInfo|1 relative_path 9|2 content 9|3 truncated 8|4 score 2"];
      }
    }
    class NN extends tO {
      constructor(t) {
        super(), this.output = "", this.success = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new NN().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new NN().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new NN().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(NN, t, r);
      }
      static $() {
        return ["InterpreterResult|1 output 9|2 success 8"];
      }
    }
    class MN extends tO {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.chunks = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new MN().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new MN().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new MN().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(MN, t, r);
      }
      static $() {
        return ["SimpleFileDiff|1 relative_workspace_path 9|3 chunks #0*", $N];
      }
    }
    class $N extends tO {
      constructor(t) {
        super(), this.oldLines = [], this.newLines = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $N().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $N().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $N().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($N, t, r);
      }
      static $() {
        return ["SimpleFileDiff.Chunk|1 old_lines 9*|2 new_lines 9*|3 old_range #0|4 new_range #0", ja];
      }
    }
    class DN extends tO {
      constructor(t) {
        super(), this.sha = "", this.message = "", this.description = "", this.diff = [], this.author = "", this.date = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new DN().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new DN().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new DN().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(DN, t, r);
      }
      static $() {
        return ["Commit|1 sha 9|2 message 9|3 description 9|4 diff #0*|5 author 9|6 date 9", Ma];
      }
    }
    class FN extends tO {
      constructor(t) {
        super(), this.title = "", this.body = "", this.diff = [], this.id = a.protoInt64.zero, this.number = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new FN().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new FN().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new FN().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(FN, t, r);
      }
      static $() {
        return ["PullRequest|1 title 9|2 body 9|3 diff #0*|4 id 3|5 number 3", Ma];
      }
    }
    class LN extends tO {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new LN().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new LN().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new LN().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(LN, t, r);
      }
      static $() {
        return ["SuggestedCodeBlock|1 relative_workspace_path 9"];
      }
    }
    class GN extends tO {
      constructor(t) {
        super(), this.userResponseType = zN.UNSPECIFIED, this.filePath = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new GN().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new GN().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new GN().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(GN, t, r);
      }
      static $() {
        return ["UserResponseToSuggestedCodeBlock|1 user_response_type #0|2 file_path 9|3 user_modifications_to_suggested_code_blocks #1?", zN, Ma];
      }
    }
    var zN = (0, u.QT)(a.proto3, ZA, "UserResponseToSuggestedCodeBlock.UserResponseType", [[0, "UNSPECIFIED"], [1, "ACCEPT"], [2, "REJECT"], [3, "MODIFY"]], 1);
    class KN extends tO {
      constructor(t) {
        super(), this.fileName = "", this.fileContent = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new KN().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new KN().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new KN().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(KN, t, r);
      }
      static $() {
        return ["ContextRerankingCandidateFile|1 file_name 9|2 file_content 9"];
      }
    }
    class jN extends tO {
      constructor(t) {
        super(), this.chunks = [], this.editor = VN.UNSPECIFIED, this.hitTimeout = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jN().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jN().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jN().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jN, t, r);
      }
      static $() {
        return ["ComposerFileDiff|1 chunks #0*|2 editor #1|3 hit_timeout 8", HN, VN];
      }
    }
    var VN = (0, u.QT)(a.proto3, ZA, "ComposerFileDiff.Editor", [[0, "UNSPECIFIED"], [1, "AI"], [2, "HUMAN"]], 1);
    class HN extends tO {
      constructor(t) {
        super(), this.diffString = "", this.oldStart = 0, this.newStart = 0, this.oldLines = 0, this.newLines = 0, this.linesRemoved = 0, this.linesAdded = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new HN().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new HN().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new HN().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(HN, t, r);
      }
      static $() {
        return ["ComposerFileDiff.ChunkDiff|1 diff_string 9|2 old_start 5|3 new_start 5|4 old_lines 5|5 new_lines 5|6 lines_removed 5|7 lines_added 5"];
      }
    }
    class WN extends tO {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.diffs = [], this.timestamp = 0, this.uniqueId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new WN().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new WN().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new WN().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(WN, t, r);
      }
      static $() {
        return ["DiffHistoryData|1 relative_workspace_path 9|2 diffs #0*|3 timestamp 1|4 unique_id 9|5 start_to_end_diff #0", jN];
      }
    }
    class QN extends tO {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new QN().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new QN().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new QN().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(QN, t, r);
      }
      static $() {
        return ["WarmStreamUnifiedChatWithToolsResponse"];
      }
    }
    class YN extends tO {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.startLineNumber = 0, this.endLineNumberInclusive = 0, this.intent = XN.UNSPECIFIED, this.inclusionType = ZN.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new YN().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new YN().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new YN().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(YN, t, r);
      }
      static $() {
        return ["CodeChunkContextInclusionInfoV2|1 relative_workspace_path 9|2 start_line_number 5|3 end_line_number_inclusive 5|4 intent #0|10 inclusion_type #1|6 tooltip_text 9?|9 pill_is_dashed 8?|8 pill_sub_codicon_name 9?|5 detail_text 9?|7 codicon_name 9?", XN, ZN];
      }
    }
    var XN = (0, u.QT)(a.proto3, ZA, "CodeChunkContextInclusionInfoV2.Intent", [[0, "UNSPECIFIED"], [1, "FILE"], [2, "SELECTION"]], 1),
      ZN = (0, u.QT)(a.proto3, ZA, "CodeChunkContextInclusionInfoV2.InclusionType", [[0, "UNSPECIFIED"], [1, "FULL"], [2, "OUTLINE"], [3, "FILENAME"]], 1);
    class tM extends tO {
      constructor(t) {
        super(), this.codeChunks = [], this.userMessageTokenLimit = 0, this.codeChunksV2 = [], this.folderExclusionTooltip = "", this.barFraction = 0, this.didBarOverflow = !1, this.shouldShowNewChatHint = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new tM().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new tM().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new tM().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(tM, t, r);
      }
      static $() {
        return ["GetPromptDryRunResponse|1 code_chunks #0*|3 user_message_token_limit 5|4 user_message_token_count #1|5 full_conversation_token_count #1|6 code_chunks_v2 #2*|2 folder_exclusion_tooltip 9|7 bar_fraction 2|8 did_bar_overflow 8|9 should_show_new_chat_hint 8", eM, rM, YN];
      }
    }
    class rM extends tO {
      constructor(t) {
        super(), this.isOverTokenLimit = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rM().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rM().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rM().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rM, t, r);
      }
      static $() {
        return ["GetPromptDryRunResponse.TokenCount|1 is_over_token_limit 8|2 num_tokens 5?"];
      }
    }
    class eM extends tO {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.startLineNumber = 0, this.endLineNumberInclusive = 0, this.inclusionType = nM.UNSPECIFIED, this.fullFileTokenCount = 0, this.promptTokenCount = 0, this.intent = sM.UNSPECIFIED, this.chunkIsFromLastUserMessage = !1, this.isCompressed = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new eM().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new eM().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new eM().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(eM, t, r);
      }
      static $() {
        return ["CodeChunkContextInclusionInfo|1 relative_workspace_path 9|2 start_line_number 5|3 end_line_number_inclusive 5|4 inclusion_type #0|5 full_file_token_count 5|6 prompt_token_count 5|11 full_file_tokens_count #1|7 exclusion_tooltip 9?|8 intent #2|9 chunk_is_from_last_user_message 8|10 is_compressed 8", nM, iM, sM];
      }
    }
    var nM = (0, u.QT)(a.proto3, ZA, "CodeChunkContextInclusionInfo.InclusionType", [[0, "UNSPECIFIED"], [1, "FULL"], [2, "OUTLINE"], [3, "FILENAME"]], 1),
      sM = (0, u.QT)(a.proto3, ZA, "CodeChunkContextInclusionInfo.Intent", [[0, "UNSPECIFIED"], [1, "FILE"], [2, "SELECTION"]], 1);
    class iM extends tO {
      constructor(t) {
        super(), this.isTooLargeToCount = !1, this.numTokens = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new iM().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new iM().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new iM().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(iM, t, r);
      }
      static $() {
        return ["CodeChunkContextInclusionInfo.TokenCount|1 is_too_large_to_count 8|2 num_tokens 5"];
      }
    }
    class oM extends tO {
      constructor(t) {
        super(), this.subagentType = eO.UNSPECIFIED, this.returnValue = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new oM().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new oM().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new oM().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(oM, t, r);
      }
      static $() {
        return ["SubagentReturnCall|1 subagent_type #0|2 deep_search_return_value #1 return_value|3 fix_lints_return_value #2 return_value|4 task_return_value #3 return_value|5 spec_return_value #4 return_value", eO, cM, dM, pM, gM];
      }
    }
    class aM extends tO {
      constructor(t) {
        super(), this.subagentType = eO.UNSPECIFIED, this.subagentId = "", this.params = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new aM().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new aM().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new aM().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(aM, t, r);
      }
      static $() {
        return ["SubagentInfo|1 subagent_type #0|2 subagent_id 9|3 deep_search_params #1 params|4 fix_lints_params #2 params|6 task_params #3 params|7 spec_params #4 params|5 parent_request_id 9?", eO, uM, mM, fM, hM];
      }
    }
    class uM extends tO {
      constructor(t) {
        super(), this.query = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new uM().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new uM().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new uM().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(uM, t, r);
      }
      static $() {
        return ["DeepSearchSubagentParams|1 query 9"];
      }
    }
    class cM extends tO {
      constructor(t) {
        super(), this.contextItems = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cM().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cM().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cM().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cM, t, r);
      }
      static $() {
        return ["DeepSearchSubagentReturnValue|1 context_items #0*", lM];
      }
    }
    class lM extends tO {
      constructor(t) {
        super(), this.file = "", this.explanation = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lM().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lM().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lM().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lM, t, r);
      }
      static $() {
        return ["DeepSearchSubagentReturnValue.ContextItem|1 file 9|2 line_range #0?|3 explanation 9", ja];
      }
    }
    class mM extends tO {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mM().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mM().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mM().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mM, t, r);
      }
      static $() {
        return ["FixLintsSubagentParams"];
      }
    }
    class dM extends tO {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dM().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dM().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dM().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dM, t, r);
      }
      static $() {
        return ["FixLintsSubagentReturnValue"];
      }
    }
    class fM extends tO {
      constructor(t) {
        super(), this.taskDescription = "", this.allowedWriteDirectories = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fM().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fM().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fM().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fM, t, r);
      }
      static $() {
        return ["TaskSubagentParams|1 task_description 9|2 allowed_write_directories 9*"];
      }
    }