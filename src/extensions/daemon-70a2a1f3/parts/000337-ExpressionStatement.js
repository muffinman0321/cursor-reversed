ConversationMessage_Lints = class _ConversationMessage_Lints extends __protoMessage3115 {
      constructor(data) {
        super();
        this.chatCodeblockModelValue = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationMessage_Lints().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationMessage_Lints().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationMessage_Lints().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationMessage_Lints, a, b2);
      }
      static $() {
        return ["ConversationMessage.Lints|1 lints #0|2 chat_codeblock_model_value 9", GetLintsForChangeResponse];
      }
    };
    ConversationMessage_RecentLocation = class _ConversationMessage_RecentLocation extends __protoMessage3115 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.lineNumber = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationMessage_RecentLocation().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationMessage_RecentLocation().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationMessage_RecentLocation().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationMessage_RecentLocation, a, b2);
      }
      static $() {
        return ["ConversationMessage.RecentLocation|1 relative_workspace_path 9|2 line_number 5"];
      }
    };
    ConversationMessage_RenderedDiff = class _ConversationMessage_RenderedDiff extends __protoMessage3115 {
      constructor(data) {
        super();
        this.startLineNumber = 0;
        this.endLineNumberExclusive = 0;
        this.beforeContextLines = [];
        this.removedLines = [];
        this.addedLines = [];
        this.afterContextLines = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationMessage_RenderedDiff().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationMessage_RenderedDiff().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationMessage_RenderedDiff().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationMessage_RenderedDiff, a, b2);
      }
      static $() {
        return ["ConversationMessage.RenderedDiff|1 start_line_number 5|2 end_line_number_exclusive 5|3 before_context_lines 9*|4 removed_lines 9*|5 added_lines 9*|6 after_context_lines 9*"];
      }
    };
    ConversationMessage_HumanChange = class _ConversationMessage_HumanChange extends __protoMessage3115 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.renderedDiffs = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationMessage_HumanChange().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationMessage_HumanChange().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationMessage_HumanChange().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationMessage_HumanChange, a, b2);
      }
      static $() {
        return ["ConversationMessage.HumanChange|1 relative_workspace_path 9|2 rendered_diffs #0*", ConversationMessage_RenderedDiff];
      }
    };
    ConversationMessage_Thinking = class _ConversationMessage_Thinking extends __protoMessage3115 {
      constructor(data) {
        super();
        this.text = "";
        this.signature = "";
        this.redactedThinking = "";
        this.isLastThinkingChunk = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationMessage_Thinking().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationMessage_Thinking().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationMessage_Thinking().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationMessage_Thinking, a, b2);
      }
      static $() {
        return ["ConversationMessage.Thinking|1 text 9|2 signature 9|3 redacted_thinking 9|4 is_last_thinking_chunk 8"];
      }
    };
    ConversationMessage_DiffSinceLastApply = class _ConversationMessage_DiffSinceLastApply extends __protoMessage3115 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationMessage_DiffSinceLastApply().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationMessage_DiffSinceLastApply().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationMessage_DiffSinceLastApply().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationMessage_DiffSinceLastApply, a, b2);
      }
      static $() {
        return ["ConversationMessage.DiffSinceLastApply|1 relative_workspace_path 9|2 diff #0?|4 is_accepted 8?|5 is_rejected 8?|6 last_apply_chained_from_n_human_messages_ago 5?", EditFileResult_FileDiff];
      }
    };
    ConversationMessage_DeletedFile = class _ConversationMessage_DeletedFile extends __protoMessage3115 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationMessage_DeletedFile().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationMessage_DeletedFile().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationMessage_DeletedFile().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationMessage_DeletedFile, a, b2);
      }
      static $() {
        return ["ConversationMessage.DeletedFile|1 relative_workspace_path 9"];
      }
    };
    ConversationMessage_KnowledgeItem = class _ConversationMessage_KnowledgeItem extends __protoMessage3115 {
      constructor(data) {
        super();
        this.title = "";
        this.knowledge = "";
        this.knowledgeId = "";
        this.isGenerated = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationMessage_KnowledgeItem().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationMessage_KnowledgeItem().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationMessage_KnowledgeItem().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationMessage_KnowledgeItem, a, b2);
      }
      static $() {
        return ["ConversationMessage.KnowledgeItem|1 title 9|2 knowledge 9|3 knowledge_id 9|4 is_generated 8"];
      }
    };
    ConversationMessage_DocumentationSelection = class _ConversationMessage_DocumentationSelection extends __protoMessage3115 {
      constructor(data) {
        super();
        this.docId = "";
        this.name = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationMessage_DocumentationSelection().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationMessage_DocumentationSelection().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationMessage_DocumentationSelection().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationMessage_DocumentationSelection, a, b2);
      }
      static $() {
        return ["ConversationMessage.DocumentationSelection|1 doc_id 9|2 name 9"];
      }
    };
    ConversationMessage_IdeEditorsState = class _ConversationMessage_IdeEditorsState extends __protoMessage3115 {
      constructor(data) {
        super();
        this.isPillDisplayed = false;
        this.visibleFilePaths = [];
        this.recentlyViewedFilePaths = [];
        this.visibleFiles = [];
        this.recentlyViewedFiles = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationMessage_IdeEditorsState().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationMessage_IdeEditorsState().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationMessage_IdeEditorsState().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationMessage_IdeEditorsState, a, b2);
      }
      static $() {
        return ["ConversationMessage.IdeEditorsState|1 is_pill_displayed 8|2 visible_file_paths 9*|3 recently_viewed_file_paths 9*|4 visible_files #0*|5 recently_viewed_files #0*", ConversationMessage_IdeEditorsState_File];
      }
    };
    ConversationMessage_IdeEditorsState_File = class _ConversationMessage_IdeEditorsState_File extends __protoMessage3115 {
      constructor(data) {
        super();
        this.relativePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationMessage_IdeEditorsState_File().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationMessage_IdeEditorsState_File().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationMessage_IdeEditorsState_File().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationMessage_IdeEditorsState_File, a, b2);
      }
      static $() {
        return ["ConversationMessage.IdeEditorsState.File|1 relative_path 9|2 is_currently_focused 8?|3 current_line_number 5?|4 current_line_text 9?|5 line_count 5?|6 absolute_path 9?"];
      }
    };
    ConversationMessage_PlanUpdate = class _ConversationMessage_PlanUpdate extends __protoMessage3115 {
      constructor(data) {
        super();
        this.currentPlan = "";
        this.isFirstTimeSeen = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationMessage_PlanUpdate().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationMessage_PlanUpdate().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationMessage_PlanUpdate().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationMessage_PlanUpdate, a, b2);
      }
      static $() {
        return ["ConversationMessage.PlanUpdate|1 current_plan 9|2 is_first_time_seen 8"];
      }
    };
    ConversationMessage_SimulatedMessageMetadata = class _ConversationMessage_SimulatedMessageMetadata extends __protoMessage3115 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationMessage_SimulatedMessageMetadata().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationMessage_SimulatedMessageMetadata().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationMessage_SimulatedMessageMetadata().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationMessage_SimulatedMessageMetadata, a, b2);
      }
      static $() {
        return ["ConversationMessage.SimulatedMessageMetadata|1 title 9?|2 task_id 9?|3 fsd_finding_action 9?|4 url 9?|5 subscription_source #0?|6 subscription_event_display #1?|7 interaction_response #2?", SubscriptionSource, SubscriptionEventDisplay, InteractionResponseMetadata];
      }
    };
    ConversationMessage_McpDescriptor = class _ConversationMessage_McpDescriptor extends __protoMessage3115 {
      constructor(data) {
        super();
        this.folderPath = "";
        this.tools = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationMessage_McpDescriptor().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationMessage_McpDescriptor().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationMessage_McpDescriptor().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationMessage_McpDescriptor, a, b2);
      }
      static $() {
        return ["ConversationMessage.McpDescriptor|1 folder_path 9|2 server_name 9?|3 tools #0*|4 server_use_instructions 9?", ConversationMessage_McpDescriptor_Tool];
      }
    };
    ConversationMessage_McpDescriptor_Tool = class _ConversationMessage_McpDescriptor_Tool extends __protoMessage3115 {
      constructor(data) {
        super();
        this.toolName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationMessage_McpDescriptor_Tool().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationMessage_McpDescriptor_Tool().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationMessage_McpDescriptor_Tool().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationMessage_McpDescriptor_Tool, a, b2);
      }
      static $() {
        return ["ConversationMessage.McpDescriptor.Tool|1 tool_name 9|2 description 9?"];
      }
    };
    CurrentFileLocationData = class _CurrentFileLocationData extends __protoMessage3115 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.lineNumber = 0;
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CurrentFileLocationData().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CurrentFileLocationData().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CurrentFileLocationData().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CurrentFileLocationData, a, b2);
      }
      static $() {
        return ["CurrentFileLocationData|1 relative_workspace_path 9|2 line_number 5|3 text 9"];
      }
    };
    FolderInfo = class _FolderInfo extends __protoMessage3115 {
      constructor(data) {
        super();
        this.relativePath = "";
        this.files = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FolderInfo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FolderInfo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FolderInfo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FolderInfo, a, b2);
      }
      static $() {
        return ["FolderInfo|1 relative_path 9|2 files #0*", FolderFileInfo];
      }
    };
    FolderFileInfo = class _FolderFileInfo extends __protoMessage3115 {
      constructor(data) {
        super();
        this.relativePath = "";
        this.content = "";
        this.truncated = false;
        this.score = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FolderFileInfo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FolderFileInfo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FolderFileInfo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FolderFileInfo, a, b2);
      }
      static $() {
        return ["FolderFileInfo|1 relative_path 9|2 content 9|3 truncated 8|4 score 2"];
      }
    };
    InterpreterResult = class _InterpreterResult extends __protoMessage3115 {
      constructor(data) {
        super();
        this.output = "";
        this.success = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InterpreterResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InterpreterResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InterpreterResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InterpreterResult, a, b2);
      }
      static $() {
        return ["InterpreterResult|1 output 9|2 success 8"];
      }
    };
    SimpleFileDiff = class _SimpleFileDiff extends __protoMessage3115 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.chunks = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SimpleFileDiff().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SimpleFileDiff().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SimpleFileDiff().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SimpleFileDiff, a, b2);
      }
      static $() {
        return ["SimpleFileDiff|1 relative_workspace_path 9|3 chunks #0*", SimpleFileDiff_Chunk];
      }
    };
    SimpleFileDiff_Chunk = class _SimpleFileDiff_Chunk extends __protoMessage3115 {
      constructor(data) {
        super();
        this.oldLines = [];
        this.newLines = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SimpleFileDiff_Chunk().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SimpleFileDiff_Chunk().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SimpleFileDiff_Chunk().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SimpleFileDiff_Chunk, a, b2);
      }
      static $() {
        return ["SimpleFileDiff.Chunk|1 old_lines 9*|2 new_lines 9*|3 old_range #0|4 new_range #0", LineRange];
      }
    };
    Commit = class _Commit extends __protoMessage3115 {
      constructor(data) {
        super();
        this.sha = "";
        this.message = "";
        this.description = "";
        this.diff = [];
        this.author = "";
        this.date = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _Commit().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _Commit().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _Commit().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_Commit, a, b2);
      }
      static $() {
        return ["Commit|1 sha 9|2 message 9|3 description 9|4 diff #0*|5 author 9|6 date 9", FileDiff];
      }
    };
    PullRequest = class _PullRequest extends __protoMessage3115 {
      constructor(data) {
        super();
        this.title = "";
        this.body = "";
        this.diff = [];
        this.id = protoInt64.zero;
        this.number = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PullRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PullRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PullRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PullRequest, a, b2);
      }
      static $() {
        return ["PullRequest|1 title 9|2 body 9|3 diff #0*|4 id 3|5 number 3", FileDiff];
      }
    };
    SuggestedCodeBlock = class _SuggestedCodeBlock extends __protoMessage3115 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SuggestedCodeBlock().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SuggestedCodeBlock().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SuggestedCodeBlock().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SuggestedCodeBlock, a, b2);
      }
      static $() {
        return ["SuggestedCodeBlock|1 relative_workspace_path 9"];
      }
    };
    UserResponseToSuggestedCodeBlock = class _UserResponseToSuggestedCodeBlock extends __protoMessage3115 {
      constructor(data) {
        super();
        this.userResponseType = UserResponseToSuggestedCodeBlock_UserResponseType.UNSPECIFIED;
        this.filePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UserResponseToSuggestedCodeBlock().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UserResponseToSuggestedCodeBlock().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UserResponseToSuggestedCodeBlock().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UserResponseToSuggestedCodeBlock, a, b2);
      }
      static $() {
        return ["UserResponseToSuggestedCodeBlock|1 user_response_type #0|2 file_path 9|3 user_modifications_to_suggested_code_blocks #1?", UserResponseToSuggestedCodeBlock_UserResponseType, FileDiff];
      }
    };
    UserResponseToSuggestedCodeBlock_UserResponseType = enumType2(proto3, __protoPackage118, "UserResponseToSuggestedCodeBlock.UserResponseType", [[0, "UNSPECIFIED"], [1, "ACCEPT"], [2, "REJECT"], [3, "MODIFY"]], 1);
    ContextRerankingCandidateFile = class _ContextRerankingCandidateFile extends __protoMessage3115 {
      constructor(data) {
        super();
        this.fileName = "";
        this.fileContent = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ContextRerankingCandidateFile().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ContextRerankingCandidateFile().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ContextRerankingCandidateFile().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextRerankingCandidateFile, a, b2);
      }
      static $() {
        return ["ContextRerankingCandidateFile|1 file_name 9|2 file_content 9"];
      }
    };
    ComposerFileDiff = class _ComposerFileDiff extends __protoMessage3115 {
      constructor(data) {
        super();
        this.chunks = [];
        this.editor = ComposerFileDiff_Editor.UNSPECIFIED;
        this.hitTimeout = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ComposerFileDiff().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ComposerFileDiff().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ComposerFileDiff().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ComposerFileDiff, a, b2);
      }
      static $() {
        return ["ComposerFileDiff|1 chunks #0*|2 editor #1|3 hit_timeout 8", ComposerFileDiff_ChunkDiff, ComposerFileDiff_Editor];
      }
    };
    ComposerFileDiff_Editor = enumType2(proto3, __protoPackage118, "ComposerFileDiff.Editor", [[0, "UNSPECIFIED"], [1, "AI"], [2, "HUMAN"]], 1);
    ComposerFileDiff_ChunkDiff = class _ComposerFileDiff_ChunkDiff extends __protoMessage3115 {
      constructor(data) {
        super();
        this.diffString = "";
        this.oldStart = 0;
        this.newStart = 0;
        this.oldLines = 0;
        this.newLines = 0;
        this.linesRemoved = 0;
        this.linesAdded = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ComposerFileDiff_ChunkDiff().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ComposerFileDiff_ChunkDiff().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ComposerFileDiff_ChunkDiff().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ComposerFileDiff_ChunkDiff, a, b2);
      }
      static $() {
        return ["ComposerFileDiff.ChunkDiff|1 diff_string 9|2 old_start 5|3 new_start 5|4 old_lines 5|5 new_lines 5|6 lines_removed 5|7 lines_added 5"];
      }
    };
    DiffHistoryData = class _DiffHistoryData extends __protoMessage3115 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.diffs = [];
        this.timestamp = 0;
        this.uniqueId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DiffHistoryData().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DiffHistoryData().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DiffHistoryData().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DiffHistoryData, a, b2);
      }
      static $() {
        return ["DiffHistoryData|1 relative_workspace_path 9|2 diffs #0*|3 timestamp 1|4 unique_id 9|5 start_to_end_diff #0", ComposerFileDiff];
      }
    };
    WarmStreamUnifiedChatWithToolsResponse = class _WarmStreamUnifiedChatWithToolsResponse extends __protoMessage3115 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WarmStreamUnifiedChatWithToolsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WarmStreamUnifiedChatWithToolsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WarmStreamUnifiedChatWithToolsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WarmStreamUnifiedChatWithToolsResponse, a, b2);
      }
      static $() {
        return ["WarmStreamUnifiedChatWithToolsResponse"];
      }
    };
    CodeChunkContextInclusionInfoV2 = class _CodeChunkContextInclusionInfoV2 extends __protoMessage3115 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.startLineNumber = 0;
        this.endLineNumberInclusive = 0;
        this.intent = CodeChunkContextInclusionInfoV2_Intent.UNSPECIFIED;
        this.inclusionType = CodeChunkContextInclusionInfoV2_InclusionType.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CodeChunkContextInclusionInfoV2().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CodeChunkContextInclusionInfoV2().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CodeChunkContextInclusionInfoV2().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CodeChunkContextInclusionInfoV2, a, b2);
      }
      static $() {
        return ["CodeChunkContextInclusionInfoV2|1 relative_workspace_path 9|2 start_line_number 5|3 end_line_number_inclusive 5|4 intent #0|10 inclusion_type #1|6 tooltip_text 9?|9 pill_is_dashed 8?|8 pill_sub_codicon_name 9?|5 detail_text 9?|7 codicon_name 9?", CodeChunkContextInclusionInfoV2_Intent, CodeChunkContextInclusionInfoV2_InclusionType];
      }
    };
    CodeChunkContextInclusionInfoV2_Intent = enumType2(proto3, __protoPackage118, "CodeChunkContextInclusionInfoV2.Intent", [[0, "UNSPECIFIED"], [1, "FILE"], [2, "SELECTION"]], 1);
    CodeChunkContextInclusionInfoV2_InclusionType = enumType2(proto3, __protoPackage118, "CodeChunkContextInclusionInfoV2.InclusionType", [[0, "UNSPECIFIED"], [1, "FULL"], [2, "OUTLINE"], [3, "FILENAME"]], 1);
    GetPromptDryRunResponse = class _GetPromptDryRunResponse extends __protoMessage3115 {
      constructor(data) {
        super();
        this.codeChunks = [];
        this.userMessageTokenLimit = 0;
        this.codeChunksV2 = [];
        this.folderExclusionTooltip = "";
        this.barFraction = 0;
        this.didBarOverflow = false;
        this.shouldShowNewChatHint = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetPromptDryRunResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetPromptDryRunResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetPromptDryRunResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPromptDryRunResponse, a, b2);
      }
      static $() {
        return ["GetPromptDryRunResponse|1 code_chunks #0*|3 user_message_token_limit 5|4 user_message_token_count #1|5 full_conversation_token_count #1|6 code_chunks_v2 #2*|2 folder_exclusion_tooltip 9|7 bar_fraction 2|8 did_bar_overflow 8|9 should_show_new_chat_hint 8", CodeChunkContextInclusionInfo, GetPromptDryRunResponse_TokenCount, CodeChunkContextInclusionInfoV2];
      }
    };
    GetPromptDryRunResponse_TokenCount = class _GetPromptDryRunResponse_TokenCount extends __protoMessage3115 {
      constructor(data) {
        super();
        this.isOverTokenLimit = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetPromptDryRunResponse_TokenCount().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetPromptDryRunResponse_TokenCount().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetPromptDryRunResponse_TokenCount().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPromptDryRunResponse_TokenCount, a, b2);
      }
      static $() {
        return ["GetPromptDryRunResponse.TokenCount|1 is_over_token_limit 8|2 num_tokens 5?"];
      }
    };
    CodeChunkContextInclusionInfo = class _CodeChunkContextInclusionInfo extends __protoMessage3115 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.startLineNumber = 0;
        this.endLineNumberInclusive = 0;
        this.inclusionType = CodeChunkContextInclusionInfo_InclusionType.UNSPECIFIED;
        this.fullFileTokenCount = 0;
        this.promptTokenCount = 0;
        this.intent = CodeChunkContextInclusionInfo_Intent.UNSPECIFIED;
        this.chunkIsFromLastUserMessage = false;
        this.isCompressed = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CodeChunkContextInclusionInfo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CodeChunkContextInclusionInfo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CodeChunkContextInclusionInfo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CodeChunkContextInclusionInfo, a, b2);
      }
      static $() {
        return ["CodeChunkContextInclusionInfo|1 relative_workspace_path 9|2 start_line_number 5|3 end_line_number_inclusive 5|4 inclusion_type #0|5 full_file_token_count 5|6 prompt_token_count 5|11 full_file_tokens_count #1|7 exclusion_tooltip 9?|8 intent #2|9 chunk_is_from_last_user_message 8|10 is_compressed 8", CodeChunkContextInclusionInfo_InclusionType, CodeChunkContextInclusionInfo_TokenCount, CodeChunkContextInclusionInfo_Intent];
      }
    };
    CodeChunkContextInclusionInfo_InclusionType = enumType2(proto3, __protoPackage118, "CodeChunkContextInclusionInfo.InclusionType", [[0, "UNSPECIFIED"], [1, "FULL"], [2, "OUTLINE"], [3, "FILENAME"]], 1);
    CodeChunkContextInclusionInfo_Intent = enumType2(proto3, __protoPackage118, "CodeChunkContextInclusionInfo.Intent", [[0, "UNSPECIFIED"], [1, "FILE"], [2, "SELECTION"]], 1);
    CodeChunkContextInclusionInfo_TokenCount = class _CodeChunkContextInclusionInfo_TokenCount extends __protoMessage3115 {
      constructor(data) {
        super();
        this.isTooLargeToCount = false;
        this.numTokens = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CodeChunkContextInclusionInfo_TokenCount().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CodeChunkContextInclusionInfo_TokenCount().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CodeChunkContextInclusionInfo_TokenCount().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CodeChunkContextInclusionInfo_TokenCount, a, b2);
      }
      static $() {
        return ["CodeChunkContextInclusionInfo.TokenCount|1 is_too_large_to_count 8|2 num_tokens 5"];
      }
    };