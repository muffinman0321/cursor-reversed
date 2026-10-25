PrivacyCheckResponse = class _PrivacyCheckResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.isOnPrivacyPod = false;
        this.isGhostModeOn = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PrivacyCheckResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PrivacyCheckResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PrivacyCheckResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PrivacyCheckResponse, a, b2);
      }
      static $() {
        return ["PrivacyCheckResponse|1 is_on_privacy_pod 8|2 is_ghost_mode_on 8"];
      }
    };
    TimeLeftHealthCheckResponse = class _TimeLeftHealthCheckResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.timeLeft = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TimeLeftHealthCheckResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TimeLeftHealthCheckResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TimeLeftHealthCheckResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TimeLeftHealthCheckResponse, a, b2);
      }
      static $() {
        return ["TimeLeftHealthCheckResponse|1 time_left 9"];
      }
    };
    StreamGenerateRequest = class _StreamGenerateRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.conversation = [];
        this.repositories = [];
        this.query = "";
        this.codeBlocks = [];
        this.documentationIdentifiers = [];
        this.promptCodeBlocks = [];
        this.sessionId = "";
        this.fastMode = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamGenerateRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamGenerateRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamGenerateRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamGenerateRequest, a, b2);
      }
      static $() {
        return ["StreamGenerateRequest|1 current_file #0|2 conversation #1*|3 repositories #2*|4 explicit_context #3|5 workspace_root_path 9?|6 query 9|7 code_blocks #4*|9 model_details #5|10 documentation_identifiers 9*|11 linter_errors #6|12 prompt_code_blocks #4*|14 session_id 9|13 cmd_k_debug_info #7|15 fast_mode 8|16 original_request #8", CurrentFileInfo, ConversationMessage, RepositoryInfo, ExplicitContext, CodeBlock, ModelDetails, LinterErrors, CmdKDebugInfo, _StreamGenerateRequest];
      }
    };
    ReviewRequest = class _ReviewRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.chunk = "";
        this.fileContext = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReviewRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReviewRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReviewRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReviewRequest, a, b2);
      }
      static $() {
        return ["ReviewRequest|1 chunk 9|2 file_context 9|3 chunk_range #0|4 diff_string 9?|5 custom_instructions 9?", LineRange];
      }
    };
    ReviewChatMessage = class _ReviewChatMessage extends __protoMessage3140 {
      constructor(data) {
        super();
        this.text = "";
        this.type = ReviewChatMessage_ReviewChatMessageType.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReviewChatMessage().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReviewChatMessage().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReviewChatMessage().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReviewChatMessage, a, b2);
      }
      static $() {
        return ["ReviewChatMessage|1 text 9|2 type #0", ReviewChatMessage_ReviewChatMessageType];
      }
    };
    ReviewChatMessage_ReviewChatMessageType = enumType2(proto3, __protoPackage149, "ReviewChatMessage.ReviewChatMessageType", [[0, "UNSPECIFIED"], [1, "HUMAN"], [2, "AI"]], 1);
    ReviewChatRequest = class _ReviewChatRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.chunk = "";
        this.fileContext = "";
        this.messages = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReviewChatRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReviewChatRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReviewChatRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReviewChatRequest, a, b2);
      }
      static $() {
        return ["ReviewChatRequest|1 chunk 9|2 file_context 9|3 chunk_range #0|4 messages #1*", LineRange, ReviewChatMessage];
      }
    };
    ReviewChatResponse = class _ReviewChatResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReviewChatResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReviewChatResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReviewChatResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReviewChatResponse, a, b2);
      }
      static $() {
        return ["ReviewChatResponse|1 text 9|2 should_resolve 8?"];
      }
    };
    ReviewBug = class _ReviewBug extends __protoMessage3140 {
      constructor(data) {
        super();
        this.id = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReviewBug().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReviewBug().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReviewBug().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReviewBug, a, b2);
      }
      static $() {
        return ["ReviewBug|1 id 9|2 start_line 5?|3 end_line 5?|4 description 9?|5 severity 5?|6 tldr 9?"];
      }
    };
    ReviewResponse = class _ReviewResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.text = "";
        this.bugs = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReviewResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReviewResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReviewResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReviewResponse, a, b2);
      }
      static $() {
        return ["ReviewResponse|1 text 9|2 prompt 9?|3 tldr 9?|4 is_bug 8?|5 bugs #0*", ReviewBug];
      }
    };
    SlashEditRequest = class _SlashEditRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.conversation = [];
        this.isCmdI = false;
        this.files = [];
        this.useFastApply = false;
        this.fastApplyModelType = SlashEditRequest_FastApplyModelType.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SlashEditRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SlashEditRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SlashEditRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SlashEditRequest, a, b2);
      }
      static $() {
        return ["SlashEditRequest|2 current_file #0|3 conversation #1*|4 explicit_context #2|7 model_details #3|8 is_cmd_i 8|11 summary 9?|12 summary_up_until_index 5?|13 should_use_turbo_debug_prompt 8?|14 edit_selection #4?|15 files #0*|16 clicked_code_block_contents 9?|17 is_an_optimistic_request_for_caching_and_linting 8?|18 specific_instructions 9?|19 use_fast_apply 8|20 fast_apply_model_type #5|25 use_chunk_speculation_for_long_files 8?|26 parent_request_id 9?|27 source #6?|28 is_reapply 8?|29 willing_to_pay_extra_for_speed 8?|30 attempt_number 5?|31 should_throw_timeout_error 8?", CurrentFileInfo, ConversationMessage, ExplicitContext, ModelDetails, LineRange, SlashEditRequest_FastApplyModelType, FastApplySource];
      }
    };
    SlashEditRequest_FastApplyModelType = enumType2(proto3, __protoPackage149, "SlashEditRequest.FastApplyModelType", [[0, "UNSPECIFIED"], [1, "DEFAULT"], [2, "DEEPSEEK"], [3, "SONNET"], [4, "OPUS_DIFF"], [5, "SMART_REWRITE"], [6, "GPT4"], [7, "GPT4_NOSPEC"], [8, "SMART_REWRITE_NOSPEC"], [9, "OPUS"], [10, "HAIKU"], [11, "GPT4O_NOSPEC"], [12, "GPT4O_DIFF"], [13, "CODESTRAL_REWRITE"], [14, "DEEPSEEK_33B"], [15, "SONNET_35_DIFF"], [16, "SONNET_35_REWRITE"], [17, "PROMPTED_DEEPSEEK_V2"], [18, "CODESTRAL_REWRITE_OLD"], [19, "CODESTRAL_REWRITE_FP16"], [20, "DEEPSEEK_33B_V2"], [21, "CODESTRAL_V4"], [22, "CODESTRAL_V5"], [23, "CODESTRAL_V6"], [24, "CODESTRAL_V7"]], 1);
    SlashEditResponse = class _SlashEditResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SlashEditResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SlashEditResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SlashEditResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SlashEditResponse, a, b2);
      }
      static $() {
        return ["SlashEditResponse|1 cmd_k_response #0", StreamCmdKResponse];
      }
    };
    SlashEditPreviousEdit = class _SlashEditPreviousEdit extends __protoMessage3140 {
      constructor(data) {
        super();
        this.originalLines = [];
        this.newLines = [];
        this.relativeWorkspacePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SlashEditPreviousEdit().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SlashEditPreviousEdit().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SlashEditPreviousEdit().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SlashEditPreviousEdit, a, b2);
      }
      static $() {
        return ["SlashEditPreviousEdit|1 original_lines 9*|2 new_lines 9*|3 relative_workspace_path 9|4 range #0", LineRange];
      }
    };
    SlashEditFollowUpWithPreviousEditsRequest = class _SlashEditFollowUpWithPreviousEditsRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.conversation = [];
        this.previousEdits = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SlashEditFollowUpWithPreviousEditsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SlashEditFollowUpWithPreviousEditsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SlashEditFollowUpWithPreviousEditsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SlashEditFollowUpWithPreviousEditsRequest, a, b2);
      }
      static $() {
        return ["SlashEditFollowUpWithPreviousEditsRequest|1 conversation #0*|2 model_details #1|3 previous_edits #2*", ConversationMessage, ModelDetails, SlashEditPreviousEdit];
      }
    };
    StreamSlashEditFollowUpWithPreviousEditsResponse = class _StreamSlashEditFollowUpWithPreviousEditsResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.response = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamSlashEditFollowUpWithPreviousEditsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamSlashEditFollowUpWithPreviousEditsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamSlashEditFollowUpWithPreviousEditsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamSlashEditFollowUpWithPreviousEditsResponse, a, b2);
      }
      static $() {
        return ["StreamSlashEditFollowUpWithPreviousEditsResponse|1 chat #0 response|2 edits_to_update #1 response", StreamSlashEditFollowUpWithPreviousEditsResponse_Chat, StreamSlashEditFollowUpWithPreviousEditsResponse_EditsToUpdate];
      }
    };
    StreamSlashEditFollowUpWithPreviousEditsResponse_Chat = class _StreamSlashEditFollowUpWithPreviousEditsResponse_Chat extends __protoMessage3140 {
      constructor(data) {
        super();
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamSlashEditFollowUpWithPreviousEditsResponse_Chat().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamSlashEditFollowUpWithPreviousEditsResponse_Chat().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamSlashEditFollowUpWithPreviousEditsResponse_Chat().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamSlashEditFollowUpWithPreviousEditsResponse_Chat, a, b2);
      }
      static $() {
        return ["StreamSlashEditFollowUpWithPreviousEditsResponse.Chat|1 text 9"];
      }
    };
    StreamSlashEditFollowUpWithPreviousEditsResponse_EditsToUpdate = class _StreamSlashEditFollowUpWithPreviousEditsResponse_EditsToUpdate extends __protoMessage3140 {
      constructor(data) {
        super();
        this.previousEdits = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamSlashEditFollowUpWithPreviousEditsResponse_EditsToUpdate().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamSlashEditFollowUpWithPreviousEditsResponse_EditsToUpdate().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamSlashEditFollowUpWithPreviousEditsResponse_EditsToUpdate().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamSlashEditFollowUpWithPreviousEditsResponse_EditsToUpdate, a, b2);
      }
      static $() {
        return ["StreamSlashEditFollowUpWithPreviousEditsResponse.EditsToUpdate|1 previous_edits #0*", SlashEditPreviousEdit];
      }
    };
    StreamFastEditRequest = class _StreamFastEditRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.repositories = [];
        this.query = "";
        this.codeBlocks = [];
        this.documentationIdentifiers = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamFastEditRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamFastEditRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamFastEditRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamFastEditRequest, a, b2);
      }
      static $() {
        return ["StreamFastEditRequest|1 current_file #0|3 repositories #1*|4 explicit_context #2|5 workspace_root_path 9?|6 query 9|7 code_blocks #3*|9 model_details #4|10 documentation_identifiers 9*|11 linter_errors #5", CurrentFileInfo, RepositoryInfo, ExplicitContext, CodeBlock, ModelDetails, LinterErrors];
      }
    };
    StreamFastEditResponse = class _StreamFastEditResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.lineNumber = 0;
        this.replaceNumLines = 0;
        this.editUuid = "";
        this.resetNewLines = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamFastEditResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamFastEditResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamFastEditResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamFastEditResponse, a, b2);
      }
      static $() {
        return ["StreamFastEditResponse|2 line_number 5|3 replace_num_lines 5|5 edit_uuid 9|4 done 8?|6 new_line 9?|7 reset_new_lines 8"];
      }
    };
    StreamEditRequest = class _StreamEditRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.conversation = [];
        this.repositories = [];
        this.query = "";
        this.codeBlocks = [];
        this.documentationIdentifiers = [];
        this.promptCodeBlocks = [];
        this.sessionId = "";
        this.fastMode = false;
        this.images = [];
        this.links = [];
        this.rules = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamEditRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamEditRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamEditRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamEditRequest, a, b2);
      }
      static $() {
        return ["StreamEditRequest|1 current_file #0|2 conversation #1*|3 repositories #2*|4 explicit_context #3|5 workspace_root_path 9?|6 query 9|7 code_blocks #4*|9 model_details #5|10 documentation_identifiers 9*|11 linter_errors #6|12 prompt_code_blocks #4*|14 session_id 9|13 cmd_k_debug_info #7|15 fast_mode 8|16 original_request #8|17 images #9*|18 links #10*|19 rules #11*", CurrentFileInfo, ConversationMessage, RepositoryInfo, ExplicitContext, CodeBlock, ModelDetails, LinterErrors, CmdKDebugInfo, _StreamEditRequest, ImageProto, CmdKExternalLink, CursorRule2];
      }
    };
    PreloadEditRequest = class _PreloadEditRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PreloadEditRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PreloadEditRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PreloadEditRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PreloadEditRequest, a, b2);
      }
      static $() {
        return ["PreloadEditRequest|1 req #0", StreamEditRequest];
      }
    };
    PreloadEditResponse = class _PreloadEditResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PreloadEditResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PreloadEditResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PreloadEditResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PreloadEditResponse, a, b2);
      }
      static $() {
        return ["PreloadEditResponse"];
      }
    };
    StreamAiLintBugRequest = class _StreamAiLintBugRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.chunksToAnalyze = [];
        this.dismissedBugs = [];
        this.activeBugs = [];
        this.lintRules = [];
        this.clients = [];
        this.forceEnableDiscriminators = [];
        this.forceDisableDiscriminators = [];
        this.forceEnableGenerators = [];
        this.forceDisableGenerators = [];
        this.version = 0;
        this.debugMode = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamAiLintBugRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamAiLintBugRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamAiLintBugRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamAiLintBugRequest, a, b2);
      }
      static $() {
        return ["StreamAiLintBugRequest|1 chunks_to_analyze #0*|4 explicit_context #1|5 workspace_root_path 9?|9 model_details #2|10 dismissed_bugs #3*|11 active_bugs #3*|12 lint_rules #4*|14 clients #5*|17 force_enable_discriminators #6*|18 force_disable_discriminators #6*|19 force_enable_generators #7*|20 force_disable_generators #7*|21 version 5|15 discriminator_options #8?|16 debug_mode 8", StreamAiLintBugRequest_CodeChunk, ExplicitContext, ModelDetails, AiLintBug, AiLintRule, StreamAiLintBugRequest_CodeChunkList, LintDiscriminator, LintGenerator, StreamAiLintBugRequest_DiscriminatorOptions];
      }
    };
    StreamAiLintBugRequest_CodeChunk = class _StreamAiLintBugRequest_CodeChunk extends __protoMessage3140 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.startLineNumber = 0;
        this.lines = [];
        this.contextLinesBefore = [];
        this.contextLinesAfter = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamAiLintBugRequest_CodeChunk().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamAiLintBugRequest_CodeChunk().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamAiLintBugRequest_CodeChunk().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamAiLintBugRequest_CodeChunk, a, b2);
      }
      static $() {
        return ["StreamAiLintBugRequest.CodeChunk|1 relative_workspace_path 9|2 start_line_number 5|3 lines 9*|4 context_lines_before 9*|5 context_lines_after 9*"];
      }
    };
    StreamAiLintBugRequest_CodeChunkList = class _StreamAiLintBugRequest_CodeChunkList extends __protoMessage3140 {
      constructor(data) {
        super();
        this.chunks = [];
        this.referredStartLines = [];
        this.referredEndLines = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamAiLintBugRequest_CodeChunkList().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamAiLintBugRequest_CodeChunkList().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamAiLintBugRequest_CodeChunkList().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamAiLintBugRequest_CodeChunkList, a, b2);
      }
      static $() {
        return ["StreamAiLintBugRequest.CodeChunkList|13 chunks #0*|14 referred_start_lines 5*|15 referred_end_lines 5*", StreamAiLintBugRequest_CodeChunk];
      }
    };
    StreamAiLintBugRequest_DiscriminatorOptions = class _StreamAiLintBugRequest_DiscriminatorOptions extends __protoMessage3140 {
      constructor(data) {
        super();
        this.specificRules = false;
        this.compileErrors = false;
        this.changeBehavior = false;
        this.matchCode = false;
        this.relevance = false;
        this.userAwareness = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamAiLintBugRequest_DiscriminatorOptions().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamAiLintBugRequest_DiscriminatorOptions().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamAiLintBugRequest_DiscriminatorOptions().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamAiLintBugRequest_DiscriminatorOptions, a, b2);
      }
      static $() {
        return ["StreamAiLintBugRequest.DiscriminatorOptions|1 specific_rules 8|2 compile_errors 8|3 change_behavior 8|4 match_code 8|5 relevance 8|6 user_awareness 8"];
      }
    };
    StreamAiLintBugResponse = class _StreamAiLintBugResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.response = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamAiLintBugResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamAiLintBugResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamAiLintBugResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamAiLintBugResponse, a, b2);
      }
      static $() {
        return ["StreamAiLintBugResponse|1 bug #0 response|2 background_task_uuid 9 response", AiLintBug];
      }
    };
    LogUserLintReplyRequest = class _LogUserLintReplyRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.uuid = "";
        this.userAction = "";
        this.debugMode = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _LogUserLintReplyRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _LogUserLintReplyRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _LogUserLintReplyRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LogUserLintReplyRequest, a, b2);
      }
      static $() {
        return ["LogUserLintReplyRequest|1 uuid 9|2 user_action 9|3 debug_mode 8"];
      }
    };
    LogUserLintReplyResponse = class _LogUserLintReplyResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _LogUserLintReplyResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _LogUserLintReplyResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _LogUserLintReplyResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LogUserLintReplyResponse, a, b2);
      }
      static $() {
        return ["LogUserLintReplyResponse"];
      }
    };
    LogLinterExplicitUserFeedbackRequest = class _LogLinterExplicitUserFeedbackRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.userFeedback = LogLinterExplicitUserFeedbackRequest_LinterUserFeedback.UNSPECIFIED;
        this.userFeedbackDetails = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _LogLinterExplicitUserFeedbackRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _LogLinterExplicitUserFeedbackRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _LogLinterExplicitUserFeedbackRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LogLinterExplicitUserFeedbackRequest, a, b2);
      }
      static $() {
        return ["LogLinterExplicitUserFeedbackRequest|1 bug #0|3 user_feedback #1|4 user_feedback_details 9", AiLintBug, LogLinterExplicitUserFeedbackRequest_LinterUserFeedback];
      }
    };
    LogLinterExplicitUserFeedbackRequest_LinterUserFeedback = enumType2(proto3, __protoPackage149, "LogLinterExplicitUserFeedbackRequest.LinterUserFeedback", [[0, "UNSPECIFIED"], [1, "CORRECT"], [2, "INCORRECT"], [3, "OTHER"]], 1);
    LogLinterExplicitUserFeedbackResponse = class _LogLinterExplicitUserFeedbackResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _LogLinterExplicitUserFeedbackResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _LogLinterExplicitUserFeedbackResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _LogLinterExplicitUserFeedbackResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LogLinterExplicitUserFeedbackResponse, a, b2);
      }
      static $() {
        return ["LogLinterExplicitUserFeedbackResponse"];
      }
    };
    StreamNewRuleRequest = class _StreamNewRuleRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.currentRules = "";
        this.dismissedBug = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamNewRuleRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamNewRuleRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamNewRuleRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamNewRuleRequest, a, b2);
      }
      static $() {
        return ["StreamNewRuleRequest|1 current_rules 9|2 dismissed_bug 9"];
      }
    };
    CursorHelpConversationMessage = class _CursorHelpConversationMessage extends __protoMessage3140 {
      constructor(data) {
        super();
        this.id = "";
        this.role = "";
        this.content = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CursorHelpConversationMessage().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CursorHelpConversationMessage().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CursorHelpConversationMessage().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CursorHelpConversationMessage, a, b2);
      }
      static $() {
        return ["CursorHelpConversationMessage|1 id 9|2 role 9|3 content 9"];
      }
    };
    StreamAiCursorHelpRequest = class _StreamAiCursorHelpRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.messages = [];
        this.userOs = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamAiCursorHelpRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamAiCursorHelpRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamAiCursorHelpRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamAiCursorHelpRequest, a, b2);
      }
      static $() {
        return ["StreamAiCursorHelpRequest|1 messages #0*|2 user_os 9|3 model_details #1", CursorHelpConversationMessage, ModelDetails];
      }
    };
    StreamAiCursorHelpResponse = class _StreamAiCursorHelpResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.text = "";
        this.actions = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamAiCursorHelpResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamAiCursorHelpResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamAiCursorHelpResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamAiCursorHelpResponse, a, b2);
      }
      static $() {
        return ["StreamAiCursorHelpResponse|1 text 9|2 actions 9*"];
      }
    };
    StreamTerminalAutocompleteRequest = class _StreamTerminalAutocompleteRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.currentCommand = "";
        this.commandHistory = [];
        this.fileDiffHistories = [];
        this.commitHistory = [];
        this.pastResults = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamTerminalAutocompleteRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamTerminalAutocompleteRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamTerminalAutocompleteRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamTerminalAutocompleteRequest, a, b2);
      }
      static $() {
        return ["StreamTerminalAutocompleteRequest|1 current_command 9|2 command_history 9*|3 model_name 9?|4 file_diff_histories #0*|5 git_diff 9?|6 commit_history 9*|7 past_results 9*", CppFileDiffHistory];
      }
    };