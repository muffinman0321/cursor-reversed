class de extends v {
        constructor(e) {
          super(), this.percentageRemaining = 0, n.proto3.util.initPartial(e, this);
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
          return ["ContextWindowStatus|1 percentage_remaining 5|2 tokens_used 5?|3 token_limit 5?|4 percentage_remaining_float 2?"];
        }
      }
      class pe extends v {
        constructor(e) {
          super(), this.bubbleId = "", this.message = "", n.proto3.util.initPartial(e, this);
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
          return ["StarsFeedbackRequest|1 bubble_id 9|2 message 9"];
        }
      }
      class me extends v {
        constructor(e) {
          super(), this.message = "", n.proto3.util.initPartial(e, this);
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
          return ["ConversationSummaryStarter|1 message 9"];
        }
      }
      class he extends v {
        constructor(e) {
          super(), this.message = "", this.codicon = "", n.proto3.util.initPartial(e, this);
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
          return ["ServiceStatusUpdate|1 message 9|2 codicon 9|3 allow_command_links_potentially_unsafe_please_only_use_for_handwritten_trusted_markdown 8?|4 action_to_run_on_status_update 9?"];
        }
      }
      class fe extends v {
        constructor(e) {
          super(), this.symbolName = "", this.symbolSearchString = "", this.relativeWorkspacePath = "", this.roughLineNumber = 0, n.proto3.util.initPartial(e, this);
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
          return ["SymbolLink|1 symbol_name 9|2 symbol_search_string 9|3 relative_workspace_path 9|4 rough_line_number 5"];
        }
      }
      class ge extends v {
        constructor(e) {
          super(), this.displayName = "", this.relativeWorkspacePath = "", n.proto3.util.initPartial(e, this);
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
          return ["FileLink|1 display_name 9|2 relative_workspace_path 9"];
        }
      }
      class ye extends v {
        constructor(e) {
          super(), this.relativeWorkspacePath = "", this.redRanges = [], this.redRangesReversed = [], this.startHash = "", this.endHash = "", n.proto3.util.initPartial(e, this);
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
          return ["RedDiff|1 relative_workspace_path 9|2 red_ranges #0*|3 red_ranges_reversed #0*|4 start_hash 9|5 end_hash 9", o.l2];
        }
      }
      class we extends v {
        constructor(e) {
          super(), this.bubbleId = "", this.type = xe.UNSPECIFIED, n.proto3.util.initPartial(e, this);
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
          return ["ConversationMessageHeader|1 bubble_id 9|2 server_bubble_id 9?|3 type #0", xe];
        }
      }
      class ve extends v {
        constructor(e) {
          super(), this.fileDetails = "", this.fileName = "", n.proto3.util.initPartial(e, this);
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
          return ["DiffFile|1 file_details 9|2 file_name 9"];
        }
      }
      class _e extends v {
        constructor(e) {
          super(), this.description = "", this.message = "", this.files = [], n.proto3.util.initPartial(e, this);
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
          return ["ViewableCommitProps|1 description 9|2 message 9|3 files #0*", ve];
        }
      }
      class be extends v {
        constructor(e) {
          super(), this.title = "", this.body = "", this.files = [], n.proto3.util.initPartial(e, this);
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
          return ["ViewablePRProps|1 title 9|2 body 9|3 files #0*", ve];
        }
      }
      class Se extends v {
        constructor(e) {
          super(), this.files = [], this.diffPreface = "", n.proto3.util.initPartial(e, this);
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
          return ["ViewableDiffProps|1 files #0*|2 diff_preface 9", ve];
        }
      }
      class ke extends v {
        constructor(e) {
          super(), this.diffData = [], n.proto3.util.initPartial(e, this);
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
          return ["ViewableGitContext|1 commit_data #0?|2 pull_request_data #1?|3 diff_data #2*", _e, be, Se];
        }
      }
      class Ie extends v {
        constructor(e) {
          super(), this.text = "", this.type = xe.UNSPECIFIED, this.attachedCodeChunks = [], this.codebaseContextChunks = [], this.commits = [], this.pullRequests = [], this.gitDiffs = [], this.assistantSuggestedDiffs = [], this.interpreterResults = [], this.images = [], this.attachedFolders = [], this.approximateLintErrors = [], this.bubbleId = "", this.attachedFoldersNew = [], this.lints = [], this.userResponsesToSuggestedCodeBlocks = [], this.relevantFiles = [], this.toolResults = [], this.notepads = [], this.capabilities = [], this.editTrailContexts = [], this.suggestedCodeBlocks = [], this.diffsForCompressingFiles = [], this.multiFileLinterErrors = [], this.diffHistories = [], this.recentlyViewedFiles = [], this.recentLocationsHistory = [], this.isAgentic = !1, this.fileDiffTrajectories = [], this.existedSubsequentTerminalCommand = !1, this.existedPreviousTerminalCommand = !1, this.docsReferences = [], this.webReferences = [], this.aiWebSearchResults = [], this.attachedFoldersListDirResults = [], this.humanChanges = [], this.attachedHumanChanges = !1, this.summarizedComposers = [], this.cursorRules = [], this.contextPieces = [], this.allThinkingBlocks = [], this.diffsSinceLastApply = [], this.deletedFiles = [], this.supportedTools = [], this.consoleLogs = [], this.knowledgeItems = [], this.uiElementPicked = [], this.documentationSelections = [], this.externalLinks = [], this.projectLayouts = [], this.capabilityContexts = [], this.todos = [], this.requestId = "", this.createdAt = "", this.mcpDescriptors = [], this.workspaceUris = [], this.cursorCommands = [], this.cursorCommandsExplicitlySet = !1, this.pastChats = [], this.pastChatsExplicitlySet = !1, n.proto3.util.initPartial(e, this);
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
          return ["ConversationMessage|1 text 9|2 type #0|3 attached_code_chunks #1*|4 codebase_context_chunks #2*|5 commits #3*|6 pull_requests #4*|7 git_diffs #5*|8 assistant_suggested_diffs #6*|9 interpreter_results #7*|10 images #8*|11 attached_folders 9*|12 approximate_lint_errors #9*|13 bubble_id 9|32 server_bubble_id 9?|14 attached_folders_new #10*|15 lints #11*|16 user_responses_to_suggested_code_blocks #12*|17 relevant_files 9*|18 tool_results #13*|19 notepads #14*|20 is_capability_iteration 8?|21 capabilities #15*|22 edit_trail_contexts #16*|23 suggested_code_blocks #17*|24 diffs_for_compressing_files #18*|25 multi_file_linter_errors #19*|26 diff_histories #20*|27 recently_viewed_files #1*|28 recent_locations_history #21*|29 is_agentic 8|30 file_diff_trajectories #22*|31 conversation_summary #23?|33 existed_subsequent_terminal_command 8|34 existed_previous_terminal_command 8|35 docs_references #24*|36 web_references #25*|75 ai_web_search_results #26*|37 git_context #27?|38 attached_folders_list_dir_results #28*|39 cached_conversation_summary #23?|40 human_changes #29*|41 attached_human_changes 8|42 summarized_composers #30*|43 cursor_rules #31*|44 context_pieces #32*|45 thinking #33?|46 all_thinking_blocks #33*|85 thinking_style #34?|47 unified_mode #35?|98 agent_mode #36?|48 diffs_since_last_apply #37*|49 deleted_files #38*|50 usage_uuid 9?|51 supported_tools #39*|52 current_file_location_data #40?|53 edit_tool_supports_search_and_replace 8?|54 last_terminal_cwd 9?|55 user_explicitly_asked_to_generate_cursor_rules 8?|56 console_logs #41*|57 rich_text 9?|58 knowledge_items #42*|59 ui_element_picked #43*|60 user_explicitly_asked_to_add_to_knowledge_base 8?|61 documentation_selections #44*|62 external_links #45*|63 use_web 8?|64 project_layouts #46*|65 thinking_duration_ms 5?|88 step_duration_ms 5?|66 subagent_return #47?|67 is_simple_looping_message 8?|68 capability_contexts #48*|69 checkpoint_commit_hash 9?|70 git_status_raw 9?|71 todos #49*|72 is_review_edits_followup 8?|74 request_id 9|73 ide_editors_state #50?|76 context_window_status #51?|77 is_plan_execution 8?|78 created_at 9|79 model_info #52|80 is_quick_search_query 8?|81 plan_update #53?|82 is_simulated_msg 8?|95 simulated_msg_reason #54?|97 simulated_message_metadata #55?|83 mcp_descriptors #56*|84 workspace_project_dir 9?|87 workspace_uris 9*|86 debug_mode_config #57?|89 text_blob_id 12?|90 rich_text_blob_id 12?|91 cursor_commands #58*|92 cursor_commands_explicitly_set 8|93 past_chats #59*|94 past_chats_explicitly_set 8|96 triggering_user_info #60?|99 turn_steer 8?|100 sent_by_agent_id 9?|101 sent_by_voice_call 8?|102 sender #61?|103 reply_to 9?", xe, Ce, o.NG, ot, it, o.o$, nt, rt, o.UR, De, et, Ne, ct, Re, Be, c.Gn, Oe, at, ye, o.U$, ht, Ue, H, J, D, O, N, ke, s.$PL, $e, Me, o.DX, se, Le, Ee, V, l.xyI, je, Ge, s.XaY, Xe, o.EZ, ze, o.c5, He, o.ot, Dt, xt, c.Km, s.kWq, We, de, o.Wj, Ve, l.c_h, Ye, Ze, u.TT, d.Ps, d.AW, l.iHX, l.D$r];
        }
      }
      var xe = (0, p.QT)(n.proto3, w, "ConversationMessage.MessageType", [[0, "UNSPECIFIED"], [1, "HUMAN"], [2, "AI"]], 1),
        Ee = (0, p.QT)(n.proto3, w, "ConversationMessage.ThinkingStyle", [[0, "UNSPECIFIED"], [1, "DEFAULT"], [2, "CODEX"], [3, "GPT5"]], 1);
      class Ce extends v {
        constructor(e) {
          super(), this.relativeWorkspacePath = "", this.startLineNumber = 0, this.lines = [], this.languageIdentifier = "", n.proto3.util.initPartial(e, this);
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
          return ["ConversationMessage.CodeChunk|1 relative_workspace_path 9|2 start_line_number 5|3 lines 9*|4 summarization_strategy #0?|5 language_identifier 9|6 intent #1?|7 is_final_version 8?|8 is_first_version 8?|9 contents_are_missing 8?|10 is_only_included_from_folder 8?|11 code_chunk_git_context #2?", Pe, Te, Ae];
        }
      }
      var Te = (0, p.QT)(n.proto3, w, "ConversationMessage.CodeChunk.Intent", [[0, "UNSPECIFIED"], [1, "COMPOSER_FILE"], [2, "COMPRESSED_COMPOSER_FILE"], [3, "RECENTLY_VIEWED_FILE"], [4, "OUTLINE"], [5, "MENTIONED_FILE"], [6, "CODE_SELECTION"], [7, "AI_EDITED_FILE"], [8, "VISIBLE_FILE"], [9, "TERMINAL_SELECTION"]], 1),
        Pe = (0, p.QT)(n.proto3, w, "ConversationMessage.CodeChunk.SummarizationStrategy", [[0, "NONE_UNSPECIFIED"], [1, "SUMMARIZED"], [2, "EMBEDDED"]], 1);
      class Ae extends v {
        constructor(e) {
          super(), this.gitInfo = [], n.proto3.util.initPartial(e, this);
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
          return ["ConversationMessage.CodeChunk.CodeChunkGitContext|1 git_info #0*", Je];
        }
      }
      class Je extends v {
        constructor(e) {
          super(), this.commit = "", this.author = "", this.date = "", this.message = "", n.proto3.util.initPartial(e, this);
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
          return ["ConversationMessage.CodeChunk.CodeChunkGitContext.CodeChunkGitInfo|1 commit 9|2 author 9|3 date 9|4 message 9"];
        }
      }
      class Re extends v {
        constructor(e) {
          super(), this.toolCallId = "", this.toolName = "", this.toolIndex = 0, this.args = "", this.rawArgs = "", this.attachedCodeChunks = [], this.images = [], n.proto3.util.initPartial(e, this);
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
          return ["ConversationMessage.ToolResult|1 tool_call_id 9|2 tool_name 9|3 tool_index 13|12 model_call_id 9?|4 args 9|5 raw_args 9|6 attached_code_chunks #0*|7 content 9?|8 result #1|9 error #2?|10 images #3*|11 tool_call #4?|13 started_at_ms 4?|14 completed_at_ms 4?", Ce, s.Ue3, s.MtQ, o.UR, s.TE4];
        }
      }
      class Be extends v {
        constructor(e) {
          super(), this.name = "", this.text = "", this.attachedCodeChunks = [], this.attachedFolders = [], this.commits = [], this.pullRequests = [], this.gitDiffs = [], this.images = [], n.proto3.util.initPartial(e, this);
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
          return ["ConversationMessage.NotepadContext|1 name 9|2 text 9|3 attached_code_chunks #0*|4 attached_folders 9*|5 commits #1*|6 pull_requests #2*|7 git_diffs #3*|8 images #4*", Ce, ot, it, o.o$, o.UR];
        }
      }
      class Me extends v {
        constructor(e) {
          super(), this.name = "", n.proto3.util.initPartial(e, this);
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
          return ["ConversationMessage.ComposerContext|1 name 9|2 conversation_summary #0", J];
        }
      }
      class qe extends v {
        constructor(e) {
          super(), this.relativeWorkspacePath = "", this.contextLines = "", this.text = "", n.proto3.util.initPartial(e, this);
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
          return ["ConversationMessage.EditLocation|1 relative_workspace_path 9|3 range #0|4 initial_range #0|5 context_lines 9|6 text 9|7 text_range #0", o.l2];
        }
      }
      class Oe extends v {
        constructor(e) {
          super(), this.uniqueId = "", this.editTrailSorted = [], n.proto3.util.initPartial(e, this);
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
          return ["ConversationMessage.EditTrailContext|1 unique_id 9|2 edit_trail_sorted #0*", qe];
        }
      }
      class De extends v {
        constructor(e) {
          super(), this.message = "", this.value = "", this.startLine = 0, this.endLine = 0, this.startColumn = 0, this.endColumn = 0, n.proto3.util.initPartial(e, this);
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
          return ["ConversationMessage.ApproximateLintError|1 message 9|2 value 9|3 start_line 5|4 end_line 5|5 start_column 5|6 end_column 5"];
        }
      }
      class Ne extends v {
        constructor(e) {
          super(), this.chatCodeblockModelValue = "", n.proto3.util.initPartial(e, this);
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
          return ["ConversationMessage.Lints|1 lints #0|2 chat_codeblock_model_value 9", h];
        }
      }
      class Ue extends v {
        constructor(e) {
          super(), this.relativeWorkspacePath = "", this.lineNumber = 0, n.proto3.util.initPartial(e, this);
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
          return ["ConversationMessage.RecentLocation|1 relative_workspace_path 9|2 line_number 5"];
        }
      }
      class Fe extends v {
        constructor(e) {
          super(), this.startLineNumber = 0, this.endLineNumberExclusive = 0, this.beforeContextLines = [], this.removedLines = [], this.addedLines = [], this.afterContextLines = [], n.proto3.util.initPartial(e, this);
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
          return ["ConversationMessage.RenderedDiff|1 start_line_number 5|2 end_line_number_exclusive 5|3 before_context_lines 9*|4 removed_lines 9*|5 added_lines 9*|6 after_context_lines 9*"];
        }
      }
      class $e extends v {
        constructor(e) {
          super(), this.relativeWorkspacePath = "", this.renderedDiffs = [], n.proto3.util.initPartial(e, this);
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
          return ["ConversationMessage.HumanChange|1 relative_workspace_path 9|2 rendered_diffs #0*", Fe];
        }
      }
      class Le extends v {
        constructor(e) {
          super(), this.text = "", this.signature = "", this.redactedThinking = "", this.isLastThinkingChunk = !1, n.proto3.util.initPartial(e, this);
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
          return ["ConversationMessage.Thinking|1 text 9|2 signature 9|3 redacted_thinking 9|4 is_last_thinking_chunk 8"];
        }
      }
      class je extends v {
        constructor(e) {
          super(), this.relativeWorkspacePath = "", n.proto3.util.initPartial(e, this);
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
          return ["ConversationMessage.DiffSinceLastApply|1 relative_workspace_path 9|2 diff #0?|4 is_accepted 8?|5 is_rejected 8?|6 last_apply_chained_from_n_human_messages_ago 5?", s.KRm];
        }
      }
      class Ge extends v {
        constructor(e) {
          super(), this.relativeWorkspacePath = "", n.proto3.util.initPartial(e, this);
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
          return ["ConversationMessage.DeletedFile|1 relative_workspace_path 9"];
        }
      }
      class ze extends v {
        constructor(e) {
          super(), this.title = "", this.knowledge = "", this.knowledgeId = "", this.isGenerated = !1, n.proto3.util.initPartial(e, this);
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
          return ["ConversationMessage.KnowledgeItem|1 title 9|2 knowledge 9|3 knowledge_id 9|4 is_generated 8"];
        }
      }
      class He extends v {
        constructor(e) {
          super(), this.docId = "", this.name = "", n.proto3.util.initPartial(e, this);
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
          return ["ConversationMessage.DocumentationSelection|1 doc_id 9|2 name 9"];
        }
      }
      class We extends v {
        constructor(e) {
          super(), this.isPillDisplayed = !1, this.visibleFilePaths = [], this.recentlyViewedFilePaths = [], this.visibleFiles = [], this.recentlyViewedFiles = [], n.proto3.util.initPartial(e, this);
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
          return ["ConversationMessage.IdeEditorsState|1 is_pill_displayed 8|2 visible_file_paths 9*|3 recently_viewed_file_paths 9*|4 visible_files #0*|5 recently_viewed_files #0*", Ke];
        }
      }
      class Ke extends v {
        constructor(e) {
          super(), this.relativePath = "", n.proto3.util.initPartial(e, this);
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
          return ["ConversationMessage.IdeEditorsState.File|1 relative_path 9|2 is_currently_focused 8?|3 current_line_number 5?|4 current_line_text 9?|5 line_count 5?|6 absolute_path 9?"];
        }
      }
      class Ve extends v {
        constructor(e) {
          super(), this.currentPlan = "", this.isFirstTimeSeen = !1, n.proto3.util.initPartial(e, this);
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
          return ["ConversationMessage.PlanUpdate|1 current_plan 9|2 is_first_time_seen 8"];
        }
      }
      class Ye extends v {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["ConversationMessage.SimulatedMessageMetadata|1 title 9?|2 task_id 9?|3 fsd_finding_action 9?|4 url 9?|5 subscription_source #0?|6 subscription_event_display #1?|7 interaction_response #2?", l.vns, l.gan, l.nh0];
        }
      }
      class Ze extends v {
        constructor(e) {
          super(), this.folderPath = "", this.tools = [], n.proto3.util.initPartial(e, this);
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
          return ["ConversationMessage.McpDescriptor|1 folder_path 9|2 server_name 9?|3 tools #0*|4 server_use_instructions 9?", Qe];
        }
      }
      class Qe extends v {
        constructor(e) {
          super(), this.toolName = "", n.proto3.util.initPartial(e, this);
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
          return ["ConversationMessage.McpDescriptor.Tool|1 tool_name 9|2 description 9?"];
        }
      }
      class Xe extends v {
        constructor(e) {
          super(), this.relativeWorkspacePath = "", this.lineNumber = 0, this.text = "", n.proto3.util.initPartial(e, this);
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
          return ["CurrentFileLocationData|1 relative_workspace_path 9|2 line_number 5|3 text 9"];
        }
      }
      class et extends v {
        constructor(e) {
          super(), this.relativePath = "", this.files = [], n.proto3.util.initPartial(e, this);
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
          return ["FolderInfo|1 relative_path 9|2 files #0*", tt];
        }
      }
      class tt extends v {
        constructor(e) {
          super(), this.relativePath = "", this.content = "", this.truncated = !1, this.score = 0, n.proto3.util.initPartial(e, this);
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
          return ["FolderFileInfo|1 relative_path 9|2 content 9|3 truncated 8|4 score 2"];
        }
      }
      class rt extends v {
        constructor(e) {
          super(), this.output = "", this.success = !1, n.proto3.util.initPartial(e, this);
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
          return ["InterpreterResult|1 output 9|2 success 8"];
        }
      }
      class nt extends v {
        constructor(e) {
          super(), this.relativeWorkspacePath = "", this.chunks = [], n.proto3.util.initPartial(e, this);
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
          return ["SimpleFileDiff|1 relative_workspace_path 9|3 chunks #0*", st];
        }
      }
      class st extends v {
        constructor(e) {
          super(), this.oldLines = [], this.newLines = [], n.proto3.util.initPartial(e, this);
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
          return ["SimpleFileDiff.Chunk|1 old_lines 9*|2 new_lines 9*|3 old_range #0|4 new_range #0", o.MT];
        }
      }
      class ot extends v {
        constructor(e) {
          super(), this.sha = "", this.message = "", this.description = "", this.diff = [], this.author = "", this.date = "", n.proto3.util.initPartial(e, this);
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
          return ["Commit|1 sha 9|2 message 9|3 description 9|4 diff #0*|5 author 9|6 date 9", o.QP];
        }
      }