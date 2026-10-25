ContextPieceUpdate = class _ContextPieceUpdate extends __protoMessage3115 {
      constructor(data) {
        super();
        this.pieces = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ContextPieceUpdate().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ContextPieceUpdate().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ContextPieceUpdate().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextPieceUpdate, a, b2);
      }
      static $() {
        return ["ContextPieceUpdate|1 pieces #0*", ContextPiece];
      }
    };
    StreamUnifiedChatResponse = class _StreamUnifiedChatResponse extends __protoMessage3115 {
      constructor(data) {
        super();
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamUnifiedChatResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamUnifiedChatResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamUnifiedChatResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamUnifiedChatResponse, a, b2);
      }
      static $() {
        return ["StreamUnifiedChatResponse|1 text 9|22 server_bubble_id 9?|2 debugging_only_chat_prompt 9?|3 debugging_only_token_count 5?|4 document_citation #0|5 filled_prompt 9?|6 is_big_file 8?|7 intermediate_text 9?|10 is_using_slow_request 8?|8 chunk_identity #1?|9 docs_reference #2?|11 web_citation #3?|33 ai_web_search_results #4?|12 status_updates #5?|13 tool_call #6?|36 tool_call_v2 #7?|14 should_break_ai_message 8?|15 partial_tool_call #8?|16 final_tool_result #9?|17 symbol_link #10?|19 file_link #11?|18 conversation_summary #12?|20 service_status_update #13?|21 viewable_git_context #14?|23 context_piece_update #15?|24 used_code #16?|25 thinking #17?|37 thinking_style #18?|26 stop_using_dsv3_agentic_model 8?|27 usage_uuid 9?|28 conversation_summary_starter #19?|29 subagent_return #20?|30 context_window_status #21?|31 image_description #22?|32 parallel_tool_calls_complete 8?|34 stars_feedback_request #23?|35 model_provider_request_json 9?", DocumentationCitation, StreamUnifiedChatResponse_ChunkIdentity, DocsReference, WebCitation, AiWebSearchResults, StatusUpdates, StreamedBackToolCall, StreamedBackToolCallV2, StreamedBackPartialToolCall, StreamUnifiedChatResponse_FinalToolResult, SymbolLink, FileLink, ConversationSummary2, ServiceStatusUpdate, ViewableGitContext, ContextPieceUpdate, StreamUnifiedChatResponse_UsedCode, ConversationMessage_Thinking, ConversationMessage_ThinkingStyle, ConversationSummaryStarter, SubagentReturnCall, ContextWindowStatus, StreamUnifiedChatResponse_ImageDescription, StarsFeedbackRequest];
      }
    };
    StreamUnifiedChatResponse_UsedCode = class _StreamUnifiedChatResponse_UsedCode extends __protoMessage3115 {
      constructor(data) {
        super();
        this.codeResults = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamUnifiedChatResponse_UsedCode().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamUnifiedChatResponse_UsedCode().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamUnifiedChatResponse_UsedCode().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamUnifiedChatResponse_UsedCode, a, b2);
      }
      static $() {
        return ["StreamUnifiedChatResponse.UsedCode|1 code_results #0*", CodeResult];
      }
    };
    StreamUnifiedChatResponse_ChunkIdentity = class _StreamUnifiedChatResponse_ChunkIdentity extends __protoMessage3115 {
      constructor(data) {
        super();
        this.fileName = "";
        this.startLine = 0;
        this.endLine = 0;
        this.text = "";
        this.chunkType = ChunkType.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamUnifiedChatResponse_ChunkIdentity().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamUnifiedChatResponse_ChunkIdentity().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamUnifiedChatResponse_ChunkIdentity().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamUnifiedChatResponse_ChunkIdentity, a, b2);
      }
      static $() {
        return ["StreamUnifiedChatResponse.ChunkIdentity|1 file_name 9|2 start_line 5|3 end_line 5|4 text 9|5 chunk_type #0", ChunkType];
      }
    };
    StreamUnifiedChatResponse_FinalToolResult = class _StreamUnifiedChatResponse_FinalToolResult extends __protoMessage3115 {
      constructor(data) {
        super();
        this.toolCallId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamUnifiedChatResponse_FinalToolResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamUnifiedChatResponse_FinalToolResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamUnifiedChatResponse_FinalToolResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamUnifiedChatResponse_FinalToolResult, a, b2);
      }
      static $() {
        return ["StreamUnifiedChatResponse.FinalToolResult|1 tool_call_id 9|2 result #0", ClientSideToolV2Result];
      }
    };
    StreamUnifiedChatResponse_ImageDescription = class _StreamUnifiedChatResponse_ImageDescription extends __protoMessage3115 {
      constructor(data) {
        super();
        this.description = "";
        this.imageUuid = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamUnifiedChatResponse_ImageDescription().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamUnifiedChatResponse_ImageDescription().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamUnifiedChatResponse_ImageDescription().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamUnifiedChatResponse_ImageDescription, a, b2);
      }
      static $() {
        return ["StreamUnifiedChatResponse.ImageDescription|1 description 9|2 image_uuid 9"];
      }
    };
    ContextWindowStatus = class _ContextWindowStatus extends __protoMessage3115 {
      constructor(data) {
        super();
        this.percentageRemaining = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ContextWindowStatus().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ContextWindowStatus().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ContextWindowStatus().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextWindowStatus, a, b2);
      }
      static $() {
        return ["ContextWindowStatus|1 percentage_remaining 5|2 tokens_used 5?|3 token_limit 5?|4 percentage_remaining_float 2?"];
      }
    };
    StarsFeedbackRequest = class _StarsFeedbackRequest extends __protoMessage3115 {
      constructor(data) {
        super();
        this.bubbleId = "";
        this.message = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StarsFeedbackRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StarsFeedbackRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StarsFeedbackRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StarsFeedbackRequest, a, b2);
      }
      static $() {
        return ["StarsFeedbackRequest|1 bubble_id 9|2 message 9"];
      }
    };
    ConversationSummaryStarter = class _ConversationSummaryStarter extends __protoMessage3115 {
      constructor(data) {
        super();
        this.message = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationSummaryStarter().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationSummaryStarter().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationSummaryStarter().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationSummaryStarter, a, b2);
      }
      static $() {
        return ["ConversationSummaryStarter|1 message 9"];
      }
    };
    ServiceStatusUpdate = class _ServiceStatusUpdate extends __protoMessage3115 {
      constructor(data) {
        super();
        this.message = "";
        this.codicon = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ServiceStatusUpdate().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ServiceStatusUpdate().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ServiceStatusUpdate().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ServiceStatusUpdate, a, b2);
      }
      static $() {
        return ["ServiceStatusUpdate|1 message 9|2 codicon 9|3 allow_command_links_potentially_unsafe_please_only_use_for_handwritten_trusted_markdown 8?|4 action_to_run_on_status_update 9?"];
      }
    };
    SymbolLink = class _SymbolLink extends __protoMessage3115 {
      constructor(data) {
        super();
        this.symbolName = "";
        this.symbolSearchString = "";
        this.relativeWorkspacePath = "";
        this.roughLineNumber = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SymbolLink().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SymbolLink().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SymbolLink().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SymbolLink, a, b2);
      }
      static $() {
        return ["SymbolLink|1 symbol_name 9|2 symbol_search_string 9|3 relative_workspace_path 9|4 rough_line_number 5"];
      }
    };
    FileLink = class _FileLink extends __protoMessage3115 {
      constructor(data) {
        super();
        this.displayName = "";
        this.relativeWorkspacePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FileLink().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FileLink().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FileLink().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FileLink, a, b2);
      }
      static $() {
        return ["FileLink|1 display_name 9|2 relative_workspace_path 9"];
      }
    };
    RedDiff = class _RedDiff extends __protoMessage3115 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.redRanges = [];
        this.redRangesReversed = [];
        this.startHash = "";
        this.endHash = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RedDiff().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RedDiff().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RedDiff().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RedDiff, a, b2);
      }
      static $() {
        return ["RedDiff|1 relative_workspace_path 9|2 red_ranges #0*|3 red_ranges_reversed #0*|4 start_hash 9|5 end_hash 9", SimplestRange];
      }
    };
    ConversationMessageHeader = class _ConversationMessageHeader extends __protoMessage3115 {
      constructor(data) {
        super();
        this.bubbleId = "";
        this.type = ConversationMessage_MessageType.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationMessageHeader().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationMessageHeader().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationMessageHeader().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationMessageHeader, a, b2);
      }
      static $() {
        return ["ConversationMessageHeader|1 bubble_id 9|2 server_bubble_id 9?|3 type #0", ConversationMessage_MessageType];
      }
    };
    DiffFile = class _DiffFile extends __protoMessage3115 {
      constructor(data) {
        super();
        this.fileDetails = "";
        this.fileName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DiffFile().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DiffFile().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DiffFile().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DiffFile, a, b2);
      }
      static $() {
        return ["DiffFile|1 file_details 9|2 file_name 9"];
      }
    };
    ViewableCommitProps = class _ViewableCommitProps extends __protoMessage3115 {
      constructor(data) {
        super();
        this.description = "";
        this.message = "";
        this.files = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ViewableCommitProps().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ViewableCommitProps().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ViewableCommitProps().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ViewableCommitProps, a, b2);
      }
      static $() {
        return ["ViewableCommitProps|1 description 9|2 message 9|3 files #0*", DiffFile];
      }
    };
    ViewablePRProps = class _ViewablePRProps extends __protoMessage3115 {
      constructor(data) {
        super();
        this.title = "";
        this.body = "";
        this.files = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ViewablePRProps().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ViewablePRProps().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ViewablePRProps().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ViewablePRProps, a, b2);
      }
      static $() {
        return ["ViewablePRProps|1 title 9|2 body 9|3 files #0*", DiffFile];
      }
    };
    ViewableDiffProps = class _ViewableDiffProps extends __protoMessage3115 {
      constructor(data) {
        super();
        this.files = [];
        this.diffPreface = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ViewableDiffProps().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ViewableDiffProps().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ViewableDiffProps().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ViewableDiffProps, a, b2);
      }
      static $() {
        return ["ViewableDiffProps|1 files #0*|2 diff_preface 9", DiffFile];
      }
    };
    ViewableGitContext = class _ViewableGitContext extends __protoMessage3115 {
      constructor(data) {
        super();
        this.diffData = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ViewableGitContext().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ViewableGitContext().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ViewableGitContext().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ViewableGitContext, a, b2);
      }
      static $() {
        return ["ViewableGitContext|1 commit_data #0?|2 pull_request_data #1?|3 diff_data #2*", ViewableCommitProps, ViewablePRProps, ViewableDiffProps];
      }
    };
    ConversationMessage = class _ConversationMessage extends __protoMessage3115 {
      constructor(data) {
        super();
        this.text = "";
        this.type = ConversationMessage_MessageType.UNSPECIFIED;
        this.attachedCodeChunks = [];
        this.codebaseContextChunks = [];
        this.commits = [];
        this.pullRequests = [];
        this.gitDiffs = [];
        this.assistantSuggestedDiffs = [];
        this.interpreterResults = [];
        this.images = [];
        this.attachedFolders = [];
        this.approximateLintErrors = [];
        this.bubbleId = "";
        this.attachedFoldersNew = [];
        this.lints = [];
        this.userResponsesToSuggestedCodeBlocks = [];
        this.relevantFiles = [];
        this.toolResults = [];
        this.notepads = [];
        this.capabilities = [];
        this.editTrailContexts = [];
        this.suggestedCodeBlocks = [];
        this.diffsForCompressingFiles = [];
        this.multiFileLinterErrors = [];
        this.diffHistories = [];
        this.recentlyViewedFiles = [];
        this.recentLocationsHistory = [];
        this.isAgentic = false;
        this.fileDiffTrajectories = [];
        this.existedSubsequentTerminalCommand = false;
        this.existedPreviousTerminalCommand = false;
        this.docsReferences = [];
        this.webReferences = [];
        this.aiWebSearchResults = [];
        this.attachedFoldersListDirResults = [];
        this.humanChanges = [];
        this.attachedHumanChanges = false;
        this.summarizedComposers = [];
        this.cursorRules = [];
        this.contextPieces = [];
        this.allThinkingBlocks = [];
        this.diffsSinceLastApply = [];
        this.deletedFiles = [];
        this.supportedTools = [];
        this.consoleLogs = [];
        this.knowledgeItems = [];
        this.uiElementPicked = [];
        this.documentationSelections = [];
        this.externalLinks = [];
        this.projectLayouts = [];
        this.capabilityContexts = [];
        this.todos = [];
        this.requestId = "";
        this.createdAt = "";
        this.mcpDescriptors = [];
        this.workspaceUris = [];
        this.cursorCommands = [];
        this.cursorCommandsExplicitlySet = false;
        this.pastChats = [];
        this.pastChatsExplicitlySet = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationMessage().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationMessage().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationMessage().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationMessage, a, b2);
      }
      static $() {
        return ["ConversationMessage|1 text 9|2 type #0|3 attached_code_chunks #1*|4 codebase_context_chunks #2*|5 commits #3*|6 pull_requests #4*|7 git_diffs #5*|8 assistant_suggested_diffs #6*|9 interpreter_results #7*|10 images #8*|11 attached_folders 9*|12 approximate_lint_errors #9*|13 bubble_id 9|32 server_bubble_id 9?|14 attached_folders_new #10*|15 lints #11*|16 user_responses_to_suggested_code_blocks #12*|17 relevant_files 9*|18 tool_results #13*|19 notepads #14*|20 is_capability_iteration 8?|21 capabilities #15*|22 edit_trail_contexts #16*|23 suggested_code_blocks #17*|24 diffs_for_compressing_files #18*|25 multi_file_linter_errors #19*|26 diff_histories #20*|27 recently_viewed_files #1*|28 recent_locations_history #21*|29 is_agentic 8|30 file_diff_trajectories #22*|31 conversation_summary #23?|33 existed_subsequent_terminal_command 8|34 existed_previous_terminal_command 8|35 docs_references #24*|36 web_references #25*|75 ai_web_search_results #26*|37 git_context #27?|38 attached_folders_list_dir_results #28*|39 cached_conversation_summary #23?|40 human_changes #29*|41 attached_human_changes 8|42 summarized_composers #30*|43 cursor_rules #31*|44 context_pieces #32*|45 thinking #33?|46 all_thinking_blocks #33*|85 thinking_style #34?|47 unified_mode #35?|98 agent_mode #36?|48 diffs_since_last_apply #37*|49 deleted_files #38*|50 usage_uuid 9?|51 supported_tools #39*|52 current_file_location_data #40?|53 edit_tool_supports_search_and_replace 8?|54 last_terminal_cwd 9?|55 user_explicitly_asked_to_generate_cursor_rules 8?|56 console_logs #41*|57 rich_text 9?|58 knowledge_items #42*|59 ui_element_picked #43*|60 user_explicitly_asked_to_add_to_knowledge_base 8?|61 documentation_selections #44*|62 external_links #45*|63 use_web 8?|64 project_layouts #46*|65 thinking_duration_ms 5?|88 step_duration_ms 5?|66 subagent_return #47?|67 is_simple_looping_message 8?|68 capability_contexts #48*|69 checkpoint_commit_hash 9?|70 git_status_raw 9?|71 todos #49*|72 is_review_edits_followup 8?|74 request_id 9|73 ide_editors_state #50?|76 context_window_status #51?|77 is_plan_execution 8?|78 created_at 9|79 model_info #52|80 is_quick_search_query 8?|81 plan_update #53?|82 is_simulated_msg 8?|95 simulated_msg_reason #54?|97 simulated_message_metadata #55?|83 mcp_descriptors #56*|84 workspace_project_dir 9?|87 workspace_uris 9*|86 debug_mode_config #57?|89 text_blob_id 12?|90 rich_text_blob_id 12?|91 cursor_commands #58*|92 cursor_commands_explicitly_set 8|93 past_chats #59*|94 past_chats_explicitly_set 8|96 triggering_user_info #60?|99 turn_steer 8?|100 sent_by_agent_id 9?|101 sent_by_voice_call 8?|102 sender #61?|103 reply_to 9?", ConversationMessage_MessageType, ConversationMessage_CodeChunk, CodeBlock, Commit, PullRequest, GitDiff, SimpleFileDiff, InterpreterResult, ImageProto, ConversationMessage_ApproximateLintError, FolderInfo, ConversationMessage_Lints, UserResponseToSuggestedCodeBlock, ConversationMessage_ToolResult, ConversationMessage_NotepadContext, ComposerCapabilityRequest, ConversationMessage_EditTrailContext, SuggestedCodeBlock, RedDiff, LinterErrorsWithoutFileContents, DiffHistoryData, ConversationMessage_RecentLocation, ComposerFileDiffHistory, ConversationSummary2, DocsReference, WebReference, AiWebSearchResult, ViewableGitContext, ListDirResult, ConversationMessage_HumanChange, ConversationMessage_ComposerContext, CursorRule2, ContextPiece, ConversationMessage_Thinking, ConversationMessage_ThinkingStyle, StreamUnifiedChatRequest_UnifiedMode, AgentMode, ConversationMessage_DiffSinceLastApply, ConversationMessage_DeletedFile, ClientSideToolV2, CurrentFileLocationData, RCPLogEntry, ConversationMessage_KnowledgeItem, RCPUIElementPicked, ConversationMessage_DocumentationSelection, ComposerExternalLink, ProjectLayout, SubagentReturnCall, ComposerCapabilityContext, TodoItem2, ConversationMessage_IdeEditorsState, ContextWindowStatus, ModelInfo, ConversationMessage_PlanUpdate, SimulatedMsgReason, ConversationMessage_SimulatedMessageMetadata, ConversationMessage_McpDescriptor, DebugModeConfig, SelectedCursorCommand, SelectedPastChat, TriggeringUserInfo, MessageSender];
      }
    };
    ConversationMessage_MessageType = enumType2(proto3, __protoPackage118, "ConversationMessage.MessageType", [[0, "UNSPECIFIED"], [1, "HUMAN"], [2, "AI"]], 1);
    ConversationMessage_ThinkingStyle = enumType2(proto3, __protoPackage118, "ConversationMessage.ThinkingStyle", [[0, "UNSPECIFIED"], [1, "DEFAULT"], [2, "CODEX"], [3, "GPT5"]], 1);
    ConversationMessage_CodeChunk = class _ConversationMessage_CodeChunk extends __protoMessage3115 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.startLineNumber = 0;
        this.lines = [];
        this.languageIdentifier = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationMessage_CodeChunk().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationMessage_CodeChunk().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationMessage_CodeChunk().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationMessage_CodeChunk, a, b2);
      }
      static $() {
        return ["ConversationMessage.CodeChunk|1 relative_workspace_path 9|2 start_line_number 5|3 lines 9*|4 summarization_strategy #0?|5 language_identifier 9|6 intent #1?|7 is_final_version 8?|8 is_first_version 8?|9 contents_are_missing 8?|10 is_only_included_from_folder 8?|11 code_chunk_git_context #2?", ConversationMessage_CodeChunk_SummarizationStrategy, ConversationMessage_CodeChunk_Intent, ConversationMessage_CodeChunk_CodeChunkGitContext];
      }
    };
    ConversationMessage_CodeChunk_Intent = enumType2(proto3, __protoPackage118, "ConversationMessage.CodeChunk.Intent", [[0, "UNSPECIFIED"], [1, "COMPOSER_FILE"], [2, "COMPRESSED_COMPOSER_FILE"], [3, "RECENTLY_VIEWED_FILE"], [4, "OUTLINE"], [5, "MENTIONED_FILE"], [6, "CODE_SELECTION"], [7, "AI_EDITED_FILE"], [8, "VISIBLE_FILE"], [9, "TERMINAL_SELECTION"]], 1);
    ConversationMessage_CodeChunk_SummarizationStrategy = enumType2(proto3, __protoPackage118, "ConversationMessage.CodeChunk.SummarizationStrategy", [[0, "NONE_UNSPECIFIED"], [1, "SUMMARIZED"], [2, "EMBEDDED"]], 1);
    ConversationMessage_CodeChunk_CodeChunkGitContext = class _ConversationMessage_CodeChunk_CodeChunkGitContext extends __protoMessage3115 {
      constructor(data) {
        super();
        this.gitInfo = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationMessage_CodeChunk_CodeChunkGitContext().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationMessage_CodeChunk_CodeChunkGitContext().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationMessage_CodeChunk_CodeChunkGitContext().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationMessage_CodeChunk_CodeChunkGitContext, a, b2);
      }
      static $() {
        return ["ConversationMessage.CodeChunk.CodeChunkGitContext|1 git_info #0*", ConversationMessage_CodeChunk_CodeChunkGitContext_CodeChunkGitInfo];
      }
    };
    ConversationMessage_CodeChunk_CodeChunkGitContext_CodeChunkGitInfo = class _ConversationMessage_CodeChunk_CodeChunkGitContext_CodeChunkGitInfo extends __protoMessage3115 {
      constructor(data) {
        super();
        this.commit = "";
        this.author = "";
        this.date = "";
        this.message = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationMessage_CodeChunk_CodeChunkGitContext_CodeChunkGitInfo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationMessage_CodeChunk_CodeChunkGitContext_CodeChunkGitInfo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationMessage_CodeChunk_CodeChunkGitContext_CodeChunkGitInfo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationMessage_CodeChunk_CodeChunkGitContext_CodeChunkGitInfo, a, b2);
      }
      static $() {
        return ["ConversationMessage.CodeChunk.CodeChunkGitContext.CodeChunkGitInfo|1 commit 9|2 author 9|3 date 9|4 message 9"];
      }
    };
    ConversationMessage_ToolResult = class _ConversationMessage_ToolResult extends __protoMessage3115 {
      constructor(data) {
        super();
        this.toolCallId = "";
        this.toolName = "";
        this.toolIndex = 0;
        this.args = "";
        this.rawArgs = "";
        this.attachedCodeChunks = [];
        this.images = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationMessage_ToolResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationMessage_ToolResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationMessage_ToolResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationMessage_ToolResult, a, b2);
      }
      static $() {
        return ["ConversationMessage.ToolResult|1 tool_call_id 9|2 tool_name 9|3 tool_index 13|12 model_call_id 9?|4 args 9|5 raw_args 9|6 attached_code_chunks #0*|7 content 9?|8 result #1|9 error #2?|10 images #3*|11 tool_call #4?|13 started_at_ms 4?|14 completed_at_ms 4?", ConversationMessage_CodeChunk, ClientSideToolV2Result, ToolResultError, ImageProto, ClientSideToolV2Call];
      }
    };
    ConversationMessage_NotepadContext = class _ConversationMessage_NotepadContext extends __protoMessage3115 {
      constructor(data) {
        super();
        this.name = "";
        this.text = "";
        this.attachedCodeChunks = [];
        this.attachedFolders = [];
        this.commits = [];
        this.pullRequests = [];
        this.gitDiffs = [];
        this.images = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationMessage_NotepadContext().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationMessage_NotepadContext().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationMessage_NotepadContext().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationMessage_NotepadContext, a, b2);
      }
      static $() {
        return ["ConversationMessage.NotepadContext|1 name 9|2 text 9|3 attached_code_chunks #0*|4 attached_folders 9*|5 commits #1*|6 pull_requests #2*|7 git_diffs #3*|8 images #4*", ConversationMessage_CodeChunk, Commit, PullRequest, GitDiff, ImageProto];
      }
    };
    ConversationMessage_ComposerContext = class _ConversationMessage_ComposerContext extends __protoMessage3115 {
      constructor(data) {
        super();
        this.name = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationMessage_ComposerContext().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationMessage_ComposerContext().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationMessage_ComposerContext().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationMessage_ComposerContext, a, b2);
      }
      static $() {
        return ["ConversationMessage.ComposerContext|1 name 9|2 conversation_summary #0", ConversationSummary2];
      }
    };
    ConversationMessage_EditLocation = class _ConversationMessage_EditLocation extends __protoMessage3115 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.contextLines = "";
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationMessage_EditLocation().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationMessage_EditLocation().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationMessage_EditLocation().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationMessage_EditLocation, a, b2);
      }
      static $() {
        return ["ConversationMessage.EditLocation|1 relative_workspace_path 9|3 range #0|4 initial_range #0|5 context_lines 9|6 text 9|7 text_range #0", SimplestRange];
      }
    };
    ConversationMessage_EditTrailContext = class _ConversationMessage_EditTrailContext extends __protoMessage3115 {
      constructor(data) {
        super();
        this.uniqueId = "";
        this.editTrailSorted = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationMessage_EditTrailContext().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationMessage_EditTrailContext().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationMessage_EditTrailContext().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationMessage_EditTrailContext, a, b2);
      }
      static $() {
        return ["ConversationMessage.EditTrailContext|1 unique_id 9|2 edit_trail_sorted #0*", ConversationMessage_EditLocation];
      }
    };
    ConversationMessage_ApproximateLintError = class _ConversationMessage_ApproximateLintError extends __protoMessage3115 {
      constructor(data) {
        super();
        this.message = "";
        this.value = "";
        this.startLine = 0;
        this.endLine = 0;
        this.startColumn = 0;
        this.endColumn = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationMessage_ApproximateLintError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationMessage_ApproximateLintError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationMessage_ApproximateLintError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationMessage_ApproximateLintError, a, b2);
      }
      static $() {
        return ["ConversationMessage.ApproximateLintError|1 message 9|2 value 9|3 start_line 5|4 end_line 5|5 start_column 5|6 end_column 5"];
      }
    };