"use strict";

    init_esm2();
    init_chat_pb();
    init_tools_pb();
    init_utils_pb2();
    init_bugbot_pb();
    init_exec_pb();
    init_cpp_pb();
    init_requested_model_pb();
    init_lsp_subgraph_pb();
    init_filesyncserver_pb();
    init_cmdk_pb();
    init_repository_pb();
    init_docs_pb();
    init_smart_mode_classifier_exec_pb();
    init_cloud_agent_scope_pb();
    init_agent_pb();
    init_fastapply_pb();
    init_lint_pb();
    init_context_ast_pb();
    init_usage_pb();
    init_interface_agent_pb();
    init_context_pb();
    init_compact();
    __protoPackage149 = "aiserver.v1.";
    __protoMessage3140 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage149;
      }
    };
    TaskListItemState = enumType2(proto3, __protoPackage149, "TaskListItemState", [[0, "UNSPECIFIED"], [1, "ACTIVE"], [2, "PAUSED"], [3, "NEEDS_INPUT"], [4, "DONE"]], 1);
    InferenceHookTestOutcome = enumType2(proto3, __protoPackage149, "InferenceHookTestOutcome", [[0, "UNSPECIFIED"], [1, "ALLOW"], [2, "DENY"], [3, "URL_REJECTED"], [4, "PRIVATE_OR_INTERNAL_IP"], [5, "TIMEOUT"], [6, "TRANSPORT_ERROR"], [7, "NON_200_STATUS"], [8, "UNPARSEABLE_RESPONSE"], [9, "SIGNING_SECRET_REQUIRED"]], 1);
    AvailableModelsScope = enumType2(proto3, __protoPackage149, "AvailableModelsScope", [[0, "UNSPECIFIED"], [1, "USER_AVAILABLE"], [2, "AUTOMATIONS"], [3, "ADMIN_SETTINGS_ALL_APPLICATION_MODELS"]], 1);
    CloudAgentEffortMode = enumType2(proto3, __protoPackage149, "CloudAgentEffortMode", [[0, "UNSPECIFIED"], [1, "STANDARD"], [2, "GRIND"]], 1);
    TaskStatus = enumType2(proto3, __protoPackage149, "TaskStatus", [[0, "UNSPECIFIED"], [1, "RUNNING"], [2, "PAUSED"], [3, "DONE"], [4, "NOT_STARTED"]], 1);
    GetComposerAutocompleteRequest = class _GetComposerAutocompleteRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.inputText = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetComposerAutocompleteRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetComposerAutocompleteRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetComposerAutocompleteRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetComposerAutocompleteRequest, a, b2);
      }
      static $() {
        return ["GetComposerAutocompleteRequest|1 input_text 9|2 composer_id 9?|3 context #0?", ComposerAutocompleteContext];
      }
    };
    GetComposerAutocompleteResponse = class _GetComposerAutocompleteResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.suggestion = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetComposerAutocompleteResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetComposerAutocompleteResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetComposerAutocompleteResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetComposerAutocompleteResponse, a, b2);
      }
      static $() {
        return ["GetComposerAutocompleteResponse|1 suggestion 9"];
      }
    };
    ComposerAutocompleteContext = class _ComposerAutocompleteContext extends __protoMessage3140 {
      constructor(data) {
        super();
        this.cachedFiles = [];
        this.conversationMessages = [];
        this.firstUserMessages = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ComposerAutocompleteContext().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ComposerAutocompleteContext().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ComposerAutocompleteContext().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ComposerAutocompleteContext, a, b2);
      }
      static $() {
        return ["ComposerAutocompleteContext|1 current_file #0?|2 cached_files #1*|3 conversation_messages #2*|4 visible_viewport_text 9?|5 first_user_messages 9*", CurrentFileContext, CachedFileContext, ConversationMessage];
      }
    };
    CurrentFileContext = class _CurrentFileContext extends __protoMessage3140 {
      constructor(data) {
        super();
        this.relativePath = "";
        this.language = "";
        this.cursorLine = 0;
        this.fullContent = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CurrentFileContext().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CurrentFileContext().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CurrentFileContext().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CurrentFileContext, a, b2);
      }
      static $() {
        return ["CurrentFileContext|1 relative_path 9|2 language 9|3 cursor_line 5|4 full_content 9"];
      }
    };
    CachedFileContext = class _CachedFileContext extends __protoMessage3140 {
      constructor(data) {
        super();
        this.relativePath = "";
        this.language = "";
        this.fullContent = "";
        this.lastViewedTimestamp = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CachedFileContext().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CachedFileContext().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CachedFileContext().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CachedFileContext, a, b2);
      }
      static $() {
        return ["CachedFileContext|1 relative_path 9|2 language 9|3 full_content 9|4 last_viewed_timestamp 3"];
      }
    };
    ChatSuggestionItem = class _ChatSuggestionItem extends __protoMessage3140 {
      constructor(data) {
        super();
        this.text = "";
        this.reason = "";
        this.type = "";
        this.category = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ChatSuggestionItem().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ChatSuggestionItem().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ChatSuggestionItem().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ChatSuggestionItem, a, b2);
      }
      static $() {
        return ["ChatSuggestionItem|1 text 9|2 reason 9|3 type 9|4 category 9"];
      }
    };
    RecentChat = class _RecentChat extends __protoMessage3140 {
      constructor(data) {
        super();
        this.title = "";
        this.messages = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RecentChat().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RecentChat().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RecentChat().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RecentChat, a, b2);
      }
      static $() {
        return ["RecentChat|1 title 9|2 timestamp 3?|3 summary 9?|4 messages #0*|5 todos 9?", RecentChatMessage];
      }
    };
    RecentChatMessage = class _RecentChatMessage extends __protoMessage3140 {
      constructor(data) {
        super();
        this.role = "";
        this.text = "";
        this.context = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RecentChatMessage().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RecentChatMessage().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RecentChatMessage().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RecentChatMessage, a, b2);
      }
      static $() {
        return ["RecentChatMessage|1 role 9|2 text 9|3 context 9"];
      }
    };
    GetChatSuggestionsRequest = class _GetChatSuggestionsRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.recentChats = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetChatSuggestionsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetChatSuggestionsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetChatSuggestionsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetChatSuggestionsRequest, a, b2);
      }
      static $() {
        return ["GetChatSuggestionsRequest|1 recent_chats #0*", RecentChat];
      }
    };
    GetChatSuggestionsResponse = class _GetChatSuggestionsResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.suggestions = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetChatSuggestionsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetChatSuggestionsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetChatSuggestionsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetChatSuggestionsResponse, a, b2);
      }
      static $() {
        return ["GetChatSuggestionsResponse|1 suggestions #0*", ChatSuggestionItem];
      }
    };
    GetUserInstructionsRequest = class _GetUserInstructionsRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.chats = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetUserInstructionsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetUserInstructionsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetUserInstructionsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetUserInstructionsRequest, a, b2);
      }
      static $() {
        return ["GetUserInstructionsRequest|1 chats #0*|2 existing_instructions 9?", RecentChatMessage];
      }
    };
    GetUserInstructionsResponse = class _GetUserInstructionsResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetUserInstructionsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetUserInstructionsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetUserInstructionsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetUserInstructionsResponse, a, b2);
      }
      static $() {
        return ["GetUserInstructionsResponse|1 text 9"];
      }
    };
    IsTerminalFinishedRequest = class _IsTerminalFinishedRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.terminalContent = "";
        this.checkForHangs = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _IsTerminalFinishedRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _IsTerminalFinishedRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _IsTerminalFinishedRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_IsTerminalFinishedRequest, a, b2);
      }
      static $() {
        return ["IsTerminalFinishedRequest|1 terminal_content 9|2 check_for_hangs 8|3 chat_request_id 9?|4 command 9?"];
      }
    };
    IsTerminalFinishedResponseV2 = class _IsTerminalFinishedResponseV2 extends __protoMessage3140 {
      constructor(data) {
        super();
        this.isFinished = false;
        this.isHanging = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _IsTerminalFinishedResponseV2().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _IsTerminalFinishedResponseV2().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _IsTerminalFinishedResponseV2().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_IsTerminalFinishedResponseV2, a, b2);
      }
      static $() {
        return ["IsTerminalFinishedResponseV2|1 is_finished 8|2 ended_reason #0?|3 exit_code 5?|4 is_hanging 8", RunTerminalCommandEndedReason];
      }
    };
    TestBidiRequest = class _TestBidiRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.message = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TestBidiRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TestBidiRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TestBidiRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TestBidiRequest, a, b2);
      }
      static $() {
        return ["TestBidiRequest|1 message 9"];
      }
    };
    TestBidiResponse = class _TestBidiResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.message = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TestBidiResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TestBidiResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TestBidiResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TestBidiResponse, a, b2);
      }
      static $() {
        return ["TestBidiResponse|1 message 9"];
      }
    };
    AutoContextFile = class _AutoContextFile extends __protoMessage3140 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.fileContent = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AutoContextFile().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AutoContextFile().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AutoContextFile().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AutoContextFile, a, b2);
      }
      static $() {
        return ["AutoContextFile|1 relative_workspace_path 9|2 file_content 9"];
      }
    };
    AutoContextRequest = class _AutoContextRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.text = "";
        this.candidateFiles = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AutoContextRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AutoContextRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AutoContextRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AutoContextRequest, a, b2);
      }
      static $() {
        return ["AutoContextRequest|1 text 9|2 candidate_files #0*|3 model_details #1", AutoContextFile, ModelDetails];
      }
    };
    AutoContextRankedFile = class _AutoContextRankedFile extends __protoMessage3140 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.rerankingScore = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AutoContextRankedFile().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AutoContextRankedFile().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AutoContextRankedFile().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AutoContextRankedFile, a, b2);
      }
      static $() {
        return ["AutoContextRankedFile|1 relative_workspace_path 9|2 reranking_score 2"];
      }
    };
    AutoContextResponse = class _AutoContextResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.rankedFiles = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AutoContextResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AutoContextResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AutoContextResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AutoContextResponse, a, b2);
      }
      static $() {
        return ["AutoContextResponse|1 ranked_files #0*", AutoContextRankedFile];
      }
    };
    CheckBugBotPriceRequest = class _CheckBugBotPriceRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.diffCharLen = 0;
        this.iterations = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CheckBugBotPriceRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CheckBugBotPriceRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CheckBugBotPriceRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CheckBugBotPriceRequest, a, b2);
      }
      static $() {
        return ["CheckBugBotPriceRequest|1 diff_char_len 5|2 iterations 5|3 model_details #0|4 session_id 9?", ModelDetails];
      }
    };
    CheckBugBotPriceResponse = class _CheckBugBotPriceResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.cost = 0;
        this.priceId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CheckBugBotPriceResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CheckBugBotPriceResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CheckBugBotPriceResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CheckBugBotPriceResponse, a, b2);
      }
      static $() {
        return ["CheckBugBotPriceResponse|1 cost 1|2 price_id 9"];
      }
    };
    AcknowledgeGracePeriodDisclaimerRequest = class _AcknowledgeGracePeriodDisclaimerRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AcknowledgeGracePeriodDisclaimerRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AcknowledgeGracePeriodDisclaimerRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AcknowledgeGracePeriodDisclaimerRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AcknowledgeGracePeriodDisclaimerRequest, a, b2);
      }
      static $() {
        return ["AcknowledgeGracePeriodDisclaimerRequest"];
      }
    };
    AcknowledgeGracePeriodDisclaimerResponse = class _AcknowledgeGracePeriodDisclaimerResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AcknowledgeGracePeriodDisclaimerResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AcknowledgeGracePeriodDisclaimerResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AcknowledgeGracePeriodDisclaimerResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AcknowledgeGracePeriodDisclaimerResponse, a, b2);
      }
      static $() {
        return ["AcknowledgeGracePeriodDisclaimerResponse"];
      }
    };
    CheckBugBotTelemetryHealthyRequest = class _CheckBugBotTelemetryHealthyRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.sessionId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CheckBugBotTelemetryHealthyRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CheckBugBotTelemetryHealthyRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CheckBugBotTelemetryHealthyRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CheckBugBotTelemetryHealthyRequest, a, b2);
      }
      static $() {
        return ["CheckBugBotTelemetryHealthyRequest|1 session_id 9"];
      }
    };
    CheckBugBotTelemetryHealthyResponse = class _CheckBugBotTelemetryHealthyResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.isHealthy = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CheckBugBotTelemetryHealthyResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CheckBugBotTelemetryHealthyResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CheckBugBotTelemetryHealthyResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CheckBugBotTelemetryHealthyResponse, a, b2);
      }
      static $() {
        return ["CheckBugBotTelemetryHealthyResponse|1 is_healthy 8"];
      }
    };
    RecordIdeBugReactionRequest = class _RecordIdeBugReactionRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.bugId = "";
        this.reaction = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RecordIdeBugReactionRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RecordIdeBugReactionRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RecordIdeBugReactionRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RecordIdeBugReactionRequest, a, b2);
      }
      static $() {
        return ["RecordIdeBugReactionRequest|1 bug_id 9|2 reaction 9"];
      }
    };
    RecordIdeBugReactionResponse = class _RecordIdeBugReactionResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.success = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RecordIdeBugReactionResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RecordIdeBugReactionResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RecordIdeBugReactionResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RecordIdeBugReactionResponse, a, b2);
      }
      static $() {
        return ["RecordIdeBugReactionResponse|1 success 8"];
      }
    };
    GetSuggestedBugBotIterationsRequest = class _GetSuggestedBugBotIterationsRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.diffCharLen = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetSuggestedBugBotIterationsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetSuggestedBugBotIterationsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetSuggestedBugBotIterationsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetSuggestedBugBotIterationsRequest, a, b2);
      }
      static $() {
        return ["GetSuggestedBugBotIterationsRequest|1 diff_char_len 5|2 model_details #0", ModelDetails];
      }
    };
    GetSuggestedBugBotIterationsResponse = class _GetSuggestedBugBotIterationsResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.iterations = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetSuggestedBugBotIterationsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetSuggestedBugBotIterationsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetSuggestedBugBotIterationsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetSuggestedBugBotIterationsResponse, a, b2);
      }
      static $() {
        return ["GetSuggestedBugBotIterationsResponse|1 iterations 5"];
      }
    };
    GetEditorBugbotAutoRunStatusRequest = class _GetEditorBugbotAutoRunStatusRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetEditorBugbotAutoRunStatusRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetEditorBugbotAutoRunStatusRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetEditorBugbotAutoRunStatusRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetEditorBugbotAutoRunStatusRequest, a, b2);
      }
      static $() {
        return ["GetEditorBugbotAutoRunStatusRequest"];
      }
    };
    GetEditorBugbotAutoRunStatusResponse = class _GetEditorBugbotAutoRunStatusResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.shouldAutoRun = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetEditorBugbotAutoRunStatusResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetEditorBugbotAutoRunStatusResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetEditorBugbotAutoRunStatusResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetEditorBugbotAutoRunStatusResponse, a, b2);
      }
      static $() {
        return ["GetEditorBugbotAutoRunStatusResponse|1 should_auto_run 8"];
      }
    };
    BugBotStatus = class _BugBotStatus extends __protoMessage3140 {
      constructor(data) {
        super();
        this.status = BugBotStatus_Status.UNSPECIFIED;
        this.message = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BugBotStatus().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BugBotStatus().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BugBotStatus().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BugBotStatus, a, b2);
      }
      static $() {
        return ["BugBotStatus|1 status #0|2 message 9|3 iterations_completed 5?|4 total_iterations 5?|5 total_tokens 5?|6 processed_tokens 5?|7 processed_cost 2?|8 thinking_tokens 5?|9 thinking_cost 2?", BugBotStatus_Status];
      }
    };
    BugBotStatus_Status = enumType2(proto3, __protoPackage149, "BugBotStatus.Status", [[0, "UNSPECIFIED"], [1, "IN_PROGRESS"], [2, "IN_PROGRESS_ITERATIONS"], [3, "DONE"], [4, "ERROR"]], 1);
    BugbotTrialNotification = class _BugbotTrialNotification extends __protoMessage3140 {
      constructor(data) {
        super();
        this.show = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BugbotTrialNotification().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BugbotTrialNotification().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BugbotTrialNotification().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BugbotTrialNotification, a, b2);
      }
      static $() {
        return ["BugbotTrialNotification|1 show 8|2 message 9?|3 learn_more_url 9?"];
      }
    };
    StreamBugBotResponse = class _StreamBugBotResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamBugBotResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamBugBotResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamBugBotResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamBugBotResponse, a, b2);
      }
      static $() {
        return ["StreamBugBotResponse|1 bug_reports #0?|2 status #1|3 summary 9?|4 trial_notification #2?|5 num_turns 5?", BugReports, BugBotStatus, BugbotTrialNotification];
      }
    };
    StreamBugBotAgenticClientMessage = class _StreamBugBotAgenticClientMessage extends __protoMessage3140 {
      constructor(data) {
        super();
        this.message = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamBugBotAgenticClientMessage().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamBugBotAgenticClientMessage().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamBugBotAgenticClientMessage().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamBugBotAgenticClientMessage, a, b2);
      }
      static $() {
        return ["StreamBugBotAgenticClientMessage|1 start #0 message|2 exec_client_message #1 message|3 exec_client_control_message #2 message", StreamBugBotRequest, ExecClientMessage, ExecClientControlMessage];
      }
    };
    StreamBugBotAgenticServerMessage = class _StreamBugBotAgenticServerMessage extends __protoMessage3140 {
      constructor(data) {
        super();
        this.message = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamBugBotAgenticServerMessage().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamBugBotAgenticServerMessage().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamBugBotAgenticServerMessage().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamBugBotAgenticServerMessage, a, b2);
      }
      static $() {
        return ["StreamBugBotAgenticServerMessage|1 bugbot_response #0 message|2 exec_server_message #1 message|3 exec_server_control_message #2 message", StreamBugBotResponse, ExecServerMessage, ExecServerControlMessage];
      }
    };
    UiBestOfNJudgeCandidate = class _UiBestOfNJudgeCandidate extends __protoMessage3140 {
      constructor(data) {
        super();
        this.composerId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UiBestOfNJudgeCandidate().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UiBestOfNJudgeCandidate().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UiBestOfNJudgeCandidate().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UiBestOfNJudgeCandidate, a, b2);
      }
      static $() {
        return ["UiBestOfNJudgeCandidate|1 composer_id 9|2 diff #0", GitDiff];
      }
    };
    StreamUiBestOfNJudgeStartRequest = class _StreamUiBestOfNJudgeStartRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.task = "";
        this.candidates = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamUiBestOfNJudgeStartRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamUiBestOfNJudgeStartRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamUiBestOfNJudgeStartRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamUiBestOfNJudgeStartRequest, a, b2);
      }
      static $() {
        return ["StreamUiBestOfNJudgeStartRequest|1 task 9|2 candidates #0*", UiBestOfNJudgeCandidate];
      }
    };