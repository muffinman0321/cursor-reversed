PseudocodeTarget = class _PseudocodeTarget extends __protoMessage3140 {
      constructor(data) {
        super();
        this.content = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PseudocodeTarget().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PseudocodeTarget().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PseudocodeTarget().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PseudocodeTarget, a, b2);
      }
      static $() {
        return ["PseudocodeTarget|1 range #0|2 content 9", SimpleRange];
      }
    };
    StreamPseudocodeGeneratorRequest = class _StreamPseudocodeGeneratorRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamPseudocodeGeneratorRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamPseudocodeGeneratorRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamPseudocodeGeneratorRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamPseudocodeGeneratorRequest, a, b2);
      }
      static $() {
        return ["StreamPseudocodeGeneratorRequest|1 current_file #0|2 target #1", CurrentFileInfo, PseudocodeTarget];
      }
    };
    StreamPseudocodeGeneratorResponse = class _StreamPseudocodeGeneratorResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamPseudocodeGeneratorResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamPseudocodeGeneratorResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamPseudocodeGeneratorResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamPseudocodeGeneratorResponse, a, b2);
      }
      static $() {
        return ["StreamPseudocodeGeneratorResponse|1 text 9"];
      }
    };
    StreamPseudocodeMapperRequest = class _StreamPseudocodeMapperRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.pseudocode = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamPseudocodeMapperRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamPseudocodeMapperRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamPseudocodeMapperRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamPseudocodeMapperRequest, a, b2);
      }
      static $() {
        return ["StreamPseudocodeMapperRequest|2 target #0|1 pseudocode 9", PseudocodeTarget];
      }
    };
    StreamPseudocodeMapperResponse = class _StreamPseudocodeMapperResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamPseudocodeMapperResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamPseudocodeMapperResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamPseudocodeMapperResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamPseudocodeMapperResponse, a, b2);
      }
      static $() {
        return ["StreamPseudocodeMapperResponse|1 text 9"];
      }
    };
    StreamTerminalAutocompleteResponse = class _StreamTerminalAutocompleteResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamTerminalAutocompleteResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamTerminalAutocompleteResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamTerminalAutocompleteResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamTerminalAutocompleteResponse, a, b2);
      }
      static $() {
        return ["StreamTerminalAutocompleteResponse|1 text 9|2 done_stream 8?"];
      }
    };
    DebugInfo = class _DebugInfo extends __protoMessage3140 {
      constructor(data) {
        super();
        this.callStack = [];
        this.history = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DebugInfo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DebugInfo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DebugInfo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DebugInfo, a, b2);
      }
      static $() {
        return ["DebugInfo|1 breakpoint #0|2 call_stack #1*|3 history #2*", DebugInfo_Breakpoint, DebugInfo_CallStackFrame, CodeBlock];
      }
    };
    DebugInfo_Variable = class _DebugInfo_Variable extends __protoMessage3140 {
      constructor(data) {
        super();
        this.name = "";
        this.value = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DebugInfo_Variable().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DebugInfo_Variable().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DebugInfo_Variable().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DebugInfo_Variable, a, b2);
      }
      static $() {
        return ["DebugInfo.Variable|1 name 9|2 value 9|3 type 9?"];
      }
    };
    DebugInfo_Scope = class _DebugInfo_Scope extends __protoMessage3140 {
      constructor(data) {
        super();
        this.name = "";
        this.variables = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DebugInfo_Scope().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DebugInfo_Scope().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DebugInfo_Scope().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DebugInfo_Scope, a, b2);
      }
      static $() {
        return ["DebugInfo.Scope|1 name 9|2 variables #0*", DebugInfo_Variable];
      }
    };
    DebugInfo_CallStackFrame = class _DebugInfo_CallStackFrame extends __protoMessage3140 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.lineNumber = 0;
        this.functionName = "";
        this.scopes = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DebugInfo_CallStackFrame().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DebugInfo_CallStackFrame().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DebugInfo_CallStackFrame().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DebugInfo_CallStackFrame, a, b2);
      }
      static $() {
        return ["DebugInfo.CallStackFrame|1 relative_workspace_path 9|2 line_number 5|3 function_name 9|4 scopes #0*", DebugInfo_Scope];
      }
    };
    DebugInfo_Breakpoint = class _DebugInfo_Breakpoint extends __protoMessage3140 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.lineNumber = 0;
        this.linesBeforeBreakpoint = [];
        this.linesAfterBreakpoint = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DebugInfo_Breakpoint().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DebugInfo_Breakpoint().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DebugInfo_Breakpoint().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DebugInfo_Breakpoint, a, b2);
      }
      static $() {
        return ["DebugInfo.Breakpoint|1 relative_workspace_path 9|2 line_number 5|3 lines_before_breakpoint 9*|4 lines_after_breakpoint 9*|5 exception_info 9?"];
      }
    };
    GetChatRequest = class _GetChatRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.conversation = [];
        this.repositories = [];
        this.codeBlocks = [];
        this.documentationIdentifiers = [];
        this.requestId = "";
        this.conversationId = "";
        this.quotes = [];
        this.externalLinks = [];
        this.commitNotes = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetChatRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetChatRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetChatRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetChatRequest, a, b2);
      }
      static $() {
        return ["GetChatRequest|1 current_file #0|2 conversation #1*|3 repositories #2*|4 explicit_context #3|5 workspace_root_path 9?|6 code_blocks #4*|7 model_details #5|8 documentation_identifiers 9*|9 request_id 9|10 linter_errors #6|11 summary 9?|12 summary_up_until_index 5?|13 allow_long_file_scan 8?|14 is_bash 8?|15 conversation_id 9|16 can_handle_filenames_after_language_ids 8?|17 use_web 9?|18 quotes #7*|19 debug_info #8?|20 workspace_id 9?|21 external_links #9*|23 commit_notes #10*|22 long_context_mode 8?|24 is_eval 8?|26 desired_max_tokens 5?|25 context_ast #11|27 is_composer 8?|28 runnable_code_blocks 8?|29 should_cache 8?|30 allow_model_fallbacks 8?|31 number_of_times_shown_fallback_model_warning 5?", CurrentFileInfo, ConversationMessage, RepositoryInfo, ExplicitContext, CodeBlock, ModelDetails, LinterErrors, ChatQuote, DebugInfo, ChatExternalLink, CommitNote, ContextAST];
      }
    };
    PotentialLocsInitialQueriesRequest = class _PotentialLocsInitialQueriesRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.query = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PotentialLocsInitialQueriesRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PotentialLocsInitialQueriesRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PotentialLocsInitialQueriesRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PotentialLocsInitialQueriesRequest, a, b2);
      }
      static $() {
        return ["PotentialLocsInitialQueriesRequest|1 query 9"];
      }
    };
    PotentialLocsInitialQueriesResponse = class _PotentialLocsInitialQueriesResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.hydeQuery = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PotentialLocsInitialQueriesResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PotentialLocsInitialQueriesResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PotentialLocsInitialQueriesResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PotentialLocsInitialQueriesResponse, a, b2);
      }
      static $() {
        return ["PotentialLocsInitialQueriesResponse|1 hyde_query 9"];
      }
    };
    PotentialLocsUnderneathRequest = class _PotentialLocsUnderneathRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.file = "";
        this.ranges = [];
        this.query = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PotentialLocsUnderneathRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PotentialLocsUnderneathRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PotentialLocsUnderneathRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PotentialLocsUnderneathRequest, a, b2);
      }
      static $() {
        return ["PotentialLocsUnderneathRequest|1 file 9|2 ranges #0*|3 query 9", SimplestRange];
      }
    };
    PotentialLocsUnderneathResponse = class _PotentialLocsUnderneathResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PotentialLocsUnderneathResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PotentialLocsUnderneathResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PotentialLocsUnderneathResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PotentialLocsUnderneathResponse, a, b2);
      }
      static $() {
        return ["PotentialLocsUnderneathResponse|1 text 9"];
      }
    };
    PotentialLocsRequest = class _PotentialLocsRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PotentialLocsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PotentialLocsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PotentialLocsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PotentialLocsRequest, a, b2);
      }
      static $() {
        return ["PotentialLocsRequest|1 text 9"];
      }
    };
    PotentialLocsResponse = class _PotentialLocsResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.potentialLoc = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PotentialLocsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PotentialLocsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PotentialLocsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PotentialLocsResponse, a, b2);
      }
      static $() {
        return ["PotentialLocsResponse|1 potential_loc 9"];
      }
    };
    GetComposerChatRequest = class _GetComposerChatRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.conversation = [];
        this.documentationIdentifiers = [];
        this.externalLinks = [];
        this.diffsForCompressingFiles = [];
        this.multiFileLinterErrors = [];
        this.fileDiffHistories = [];
        this.additionalRankedContext = [];
        this.quotes = [];
        this.conversationId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetComposerChatRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetComposerChatRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetComposerChatRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetComposerChatRequest, a, b2);
      }
      static $() {
        return ["GetComposerChatRequest|1 conversation #0*|2 allow_long_file_scan 8?|3 explicit_context #1|4 can_handle_filenames_after_language_ids 8?|5 model_details #2|6 linter_errors #3|7 documentation_identifiers 9*|8 use_web 9?|9 external_links #4*|10 project_context #0?|11 diffs_for_compressing_files #5*|12 compress_edits 8?|13 should_cache 8?|14 multi_file_linter_errors #3*|15 current_file #6|16 recent_edits #7?|17 use_reference_composer_diff_prompt 8?|18 file_diff_histories #8*|19 use_new_compression_scheme 8?|20 additional_ranked_context #9*|21 quotes #10*|22 willing_to_pay_extra_for_speed 8?|23 conversation_id 9|24 use_unified_chat_prompt 8?|25 use_full_inputs_context 8?|26 is_resume 8?|27 context_bank_session_id 9?|28 context_bank_version 5?|31 context_bank_encryption_key 12?|29 uses_codebase_results #11", ConversationMessage, ExplicitContext, ModelDetails, LinterErrors, ComposerExternalLink, GetComposerChatRequest_RedDiff, CurrentFileInfo, GetComposerChatRequest_RecentEdits, ComposerFileDiffHistory, RankedContext, ChatQuote, CodeSearchResult];
      }
    };
    GetComposerChatRequest_RedDiff = class _GetComposerChatRequest_RedDiff extends __protoMessage3140 {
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
        return new _GetComposerChatRequest_RedDiff().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetComposerChatRequest_RedDiff().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetComposerChatRequest_RedDiff().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetComposerChatRequest_RedDiff, a, b2);
      }
      static $() {
        return ["GetComposerChatRequest.RedDiff|1 relative_workspace_path 9|2 red_ranges #0*|3 red_ranges_reversed #0*|4 start_hash 9|5 end_hash 9", SimplestRange];
      }
    };
    GetComposerChatRequest_RecentEdits = class _GetComposerChatRequest_RecentEdits extends __protoMessage3140 {
      constructor(data) {
        super();
        this.codeBlockInfo = [];
        this.finalFileValues = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetComposerChatRequest_RecentEdits().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetComposerChatRequest_RecentEdits().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetComposerChatRequest_RecentEdits().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetComposerChatRequest_RecentEdits, a, b2);
      }
      static $() {
        return ["GetComposerChatRequest.RecentEdits|1 code_block_info #0*|2 final_file_values #1*|3 edits_belong_to_composer_generation_uuid 9?", GetComposerChatRequest_RecentEdits_CodeBlockInfo, GetComposerChatRequest_RecentEdits_FileInfo];
      }
    };
    GetComposerChatRequest_RecentEdits_CodeBlockInfo = class _GetComposerChatRequest_RecentEdits_CodeBlockInfo extends __protoMessage3140 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetComposerChatRequest_RecentEdits_CodeBlockInfo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetComposerChatRequest_RecentEdits_CodeBlockInfo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetComposerChatRequest_RecentEdits_CodeBlockInfo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetComposerChatRequest_RecentEdits_CodeBlockInfo, a, b2);
      }
      static $() {
        return ["GetComposerChatRequest.RecentEdits.CodeBlockInfo|1 relative_workspace_path 9|2 content_before 9?|3 content_after 9?|4 generation_uuid 9?|5 version 5?"];
      }
    };
    GetComposerChatRequest_RecentEdits_FileInfo = class _GetComposerChatRequest_RecentEdits_FileInfo extends __protoMessage3140 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.content = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetComposerChatRequest_RecentEdits_FileInfo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetComposerChatRequest_RecentEdits_FileInfo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetComposerChatRequest_RecentEdits_FileInfo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetComposerChatRequest_RecentEdits_FileInfo, a, b2);
      }
      static $() {
        return ["GetComposerChatRequest.RecentEdits.FileInfo|1 relative_workspace_path 9|2 content 9"];
      }
    };
    CheckUsageBasedPriceRequest = class _CheckUsageBasedPriceRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CheckUsageBasedPriceRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CheckUsageBasedPriceRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CheckUsageBasedPriceRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CheckUsageBasedPriceRequest, a, b2);
      }
      static $() {
        return ["CheckUsageBasedPriceRequest|1 usage_event_details #0", UsageEventDetails];
      }
    };
    CheckUsageBasedPriceResponse = class _CheckUsageBasedPriceResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.markdownResponse = "";
        this.cents = 0;
        this.priceId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CheckUsageBasedPriceResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CheckUsageBasedPriceResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CheckUsageBasedPriceResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CheckUsageBasedPriceResponse, a, b2);
      }
      static $() {
        return ["CheckUsageBasedPriceResponse|1 markdown_response 9|2 cents 5|3 price_id 9"];
      }
    };
    CheckQueuePositionRequest = class _CheckQueuePositionRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.origRequestId = "";
        this.usageUuid = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CheckQueuePositionRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CheckQueuePositionRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CheckQueuePositionRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CheckQueuePositionRequest, a, b2);
      }
      static $() {
        return ["CheckQueuePositionRequest|1 orig_request_id 9|2 model_details #0|3 usage_uuid 9", ModelDetails];
      }
    };
    CheckQueuePositionResponse = class _CheckQueuePositionResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.position = 0;
        this.hitHardLimit = false;
        this.couldEnableUsageBasedPricingToSkip = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CheckQueuePositionResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CheckQueuePositionResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CheckQueuePositionResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CheckQueuePositionResponse, a, b2);
      }
      static $() {
        return ["CheckQueuePositionResponse|1 position 5|2 seconds_left_to_wait 5?|7 new_queue_position 5?|3 hit_hard_limit 8|4 could_enable_usage_based_pricing_to_skip 8|5 usage_event_details #0|6 custom_link #1|8 model_for_slow_pool_nudge_data #2?", UsageEventDetails, CheckQueuePositionResponse_CustomLink, CheckQueuePositionResponse_ModelForSlowPoolNudgeData];
      }
    };
    CheckQueuePositionResponse_CustomLink = class _CheckQueuePositionResponse_CustomLink extends __protoMessage3140 {
      constructor(data) {
        super();
        this.address = "";
        this.message = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CheckQueuePositionResponse_CustomLink().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CheckQueuePositionResponse_CustomLink().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CheckQueuePositionResponse_CustomLink().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CheckQueuePositionResponse_CustomLink, a, b2);
      }
      static $() {
        return ["CheckQueuePositionResponse.CustomLink|1 address 9|2 message 9"];
      }
    };
    CheckQueuePositionResponse_ModelForSlowPoolNudgeData = class _CheckQueuePositionResponse_ModelForSlowPoolNudgeData extends __protoMessage3140 {
      constructor(data) {
        super();
        this.model = "";
        this.message = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CheckQueuePositionResponse_ModelForSlowPoolNudgeData().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CheckQueuePositionResponse_ModelForSlowPoolNudgeData().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CheckQueuePositionResponse_ModelForSlowPoolNudgeData().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CheckQueuePositionResponse_ModelForSlowPoolNudgeData, a, b2);
      }
      static $() {
        return ["CheckQueuePositionResponse.ModelForSlowPoolNudgeData|1 model 9|2 message 9"];
      }
    };
    IsolatedTreesitterRequest = class _IsolatedTreesitterRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.fileContent = "";
        this.languageId = "";
        this.commandId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _IsolatedTreesitterRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _IsolatedTreesitterRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _IsolatedTreesitterRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_IsolatedTreesitterRequest, a, b2);
      }
      static $() {
        return ["IsolatedTreesitterRequest|1 file_content 9|2 language_id 9|3 command_id 9"];
      }
    };
    IsolatedTreesitterResponse = class _IsolatedTreesitterResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.items = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _IsolatedTreesitterResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _IsolatedTreesitterResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _IsolatedTreesitterResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_IsolatedTreesitterResponse, a, b2);
      }
      static $() {
        return ["IsolatedTreesitterResponse|1 items #0*", IsolatedTreesitterResponse_TreesitterSymbolNameItem];
      }
    };
    IsolatedTreesitterResponse_TreeSitterPosition = class _IsolatedTreesitterResponse_TreeSitterPosition extends __protoMessage3140 {
      constructor(data) {
        super();
        this.row = 0;
        this.column = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _IsolatedTreesitterResponse_TreeSitterPosition().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _IsolatedTreesitterResponse_TreeSitterPosition().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _IsolatedTreesitterResponse_TreeSitterPosition().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_IsolatedTreesitterResponse_TreeSitterPosition, a, b2);
      }
      static $() {
        return ["IsolatedTreesitterResponse.TreeSitterPosition|1 row 5|2 column 5"];
      }
    };
    IsolatedTreesitterResponse_TreesitterSymbolNameItem = class _IsolatedTreesitterResponse_TreesitterSymbolNameItem extends __protoMessage3140 {
      constructor(data) {
        super();
        this.symbolName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _IsolatedTreesitterResponse_TreesitterSymbolNameItem().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _IsolatedTreesitterResponse_TreesitterSymbolNameItem().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _IsolatedTreesitterResponse_TreesitterSymbolNameItem().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_IsolatedTreesitterResponse_TreesitterSymbolNameItem, a, b2);
      }
      static $() {
        return ["IsolatedTreesitterResponse.TreesitterSymbolNameItem|1 symbol_name 9|2 start_position #0?|3 end_position #0?", IsolatedTreesitterResponse_TreeSitterPosition];
      }
    };
    GetSimplePromptRequest = class _GetSimplePromptRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.query = "";
        this.answerPlaceholder = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetSimplePromptRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetSimplePromptRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetSimplePromptRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetSimplePromptRequest, a, b2);
      }
      static $() {
        return ["GetSimplePromptRequest|1 query 9|2 answer_placeholder 9"];
      }
    };
    GetSimplePromptResponse = class _GetSimplePromptResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.result = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetSimplePromptResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetSimplePromptResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetSimplePromptResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetSimplePromptResponse, a, b2);
      }
      static $() {
        return ["GetSimplePromptResponse|1 result 9"];
      }
    };
    SuggestQuickActionsRequest = class _SuggestQuickActionsRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.candidates = [];
        this.lastUserMessage = "";
        this.lastAssistantMessage = "";
        this.recentlyUsedSkillIds = [];
        this.includeSkills = false;
        this.includeText = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SuggestQuickActionsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SuggestQuickActionsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SuggestQuickActionsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SuggestQuickActionsRequest, a, b2);
      }
      static $() {
        return ["SuggestQuickActionsRequest|1 candidates #0*|2 last_user_message 9|3 last_assistant_message 9|4 max_suggestions 5?|5 recently_used_skill_ids 9*|6 include_skills 8|7 include_text 8", QuickActionCandidate];
      }
    };
    QuickActionCandidate = class _QuickActionCandidate extends __protoMessage3140 {
      constructor(data) {
        super();
        this.id = "";
        this.description = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _QuickActionCandidate().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _QuickActionCandidate().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _QuickActionCandidate().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_QuickActionCandidate, a, b2);
      }
      static $() {
        return ["QuickActionCandidate|1 id 9|2 description 9"];
      }
    };