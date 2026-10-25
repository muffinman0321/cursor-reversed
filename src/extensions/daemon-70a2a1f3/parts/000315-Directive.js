"use strict";

    init_esm2();
    init_utils_pb2();
    init_background_shell_exec_pb();
    init_record_screen_exec_pb();
    init_apply_agent_diff_tool_pb();
    init_generate_image_tool_pb();
    init_ai_attribution_tool_pb();
    init_repository_pb();
    init_sandbox_pb();
    init_shell_exec_pb();
    init_subagents_pb();
    init_ls_exec_pb();
    init_computer_use_tool_pb();
    init_report_bugfix_results_tool_pb();
    init_compact();
    __protoPackage114 = "aiserver.v1.";
    __protoMessage3111 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage114;
      }
    };
    ClientSideToolV2 = enumType2(proto3, __protoPackage114, "ClientSideToolV2", [[0, "UNSPECIFIED"], [1, "READ_SEMSEARCH_FILES"], [3, "RIPGREP_SEARCH"], [5, "READ_FILE"], [6, "LIST_DIR"], [7, "EDIT_FILE"], [8, "FILE_SEARCH"], [9, "SEMANTIC_SEARCH_FULL"], [11, "DELETE_FILE"], [12, "REAPPLY"], [15, "RUN_TERMINAL_COMMAND_V2"], [16, "FETCH_RULES"], [18, "WEB_SEARCH"], [19, "MCP"], [23, "SEARCH_SYMBOLS"], [24, "BACKGROUND_COMPOSER_FOLLOWUP"], [25, "KNOWLEDGE_BASE"], [26, "FETCH_PULL_REQUEST"], [27, "DEEP_SEARCH"], [28, "CREATE_DIAGRAM"], [29, "FIX_LINTS"], [30, "READ_LINTS"], [31, "GO_TO_DEFINITION"], [32, "TASK"], [33, "AWAIT_TASK"], [34, "TODO_READ"], [35, "TODO_WRITE"], [38, "EDIT_FILE_V2"], [39, "LIST_DIR_V2"], [40, "READ_FILE_V2"], [41, "RIPGREP_RAW_SEARCH"], [42, "GLOB_FILE_SEARCH"], [43, "CREATE_PLAN"], [44, "LIST_MCP_RESOURCES"], [45, "READ_MCP_RESOURCE"], [46, "READ_PROJECT"], [47, "UPDATE_PROJECT"], [48, "TASK_V2"], [49, "CALL_MCP_TOOL"], [50, "APPLY_AGENT_DIFF"], [51, "ASK_QUESTION"], [52, "SWITCH_MODE"], [53, "GENERATE_IMAGE"], [54, "COMPUTER_USE"], [55, "WRITE_SHELL_STDIN"], [56, "RECORD_SCREEN"], [57, "WEB_FETCH"], [58, "REPORT_BUGFIX_RESULTS"], [59, "AI_ATTRIBUTION"], [60, "MCP_AUTH"], [61, "REFLECT"], [62, "AWAIT"], [63, "GET_MCP_TOOLS"], [65, "SEND_TO_USER"], [66, "CONNECT_SCM"]], 1);
    BuiltinTool = enumType2(proto3, __protoPackage114, "BuiltinTool", [[0, "UNSPECIFIED"], [1, "SEARCH"], [2, "READ_CHUNK"], [3, "GOTODEF"], [4, "EDIT"], [5, "UNDO_EDIT"], [6, "END"], [7, "NEW_FILE"], [8, "ADD_TEST"], [9, "RUN_TEST"], [10, "DELETE_TEST"], [11, "SAVE_FILE"], [12, "GET_TESTS"], [13, "GET_SYMBOLS"], [14, "SEMANTIC_SEARCH"], [15, "GET_PROJECT_STRUCTURE"], [16, "CREATE_RM_FILES"], [17, "RUN_TERMINAL_COMMANDS"], [18, "NEW_EDIT"], [19, "READ_WITH_LINTER"]], 1);
    RunTerminalCommandEndedReason = enumType2(proto3, __protoPackage114, "RunTerminalCommandEndedReason", [[0, "UNSPECIFIED"], [1, "EXECUTION_COMPLETED"], [2, "EXECUTION_ABORTED"], [3, "EXECUTION_FAILED"], [4, "ERROR_OCCURRED_CHECKING_REASON"], [5, "IDLE_TIMEOUT"]], 1);
    ReapplyParams = class _ReapplyParams extends __protoMessage3111 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReapplyParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReapplyParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReapplyParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReapplyParams, a, b2);
      }
      static $() {
        return ["ReapplyParams|1 relative_workspace_path 9"];
      }
    };
    ApplyAgentDiffParams = class _ApplyAgentDiffParams extends __protoMessage3111 {
      constructor(data) {
        super();
        this.agentId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ApplyAgentDiffParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ApplyAgentDiffParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ApplyAgentDiffParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ApplyAgentDiffParams, a, b2);
      }
      static $() {
        return ["ApplyAgentDiffParams|1 agent_id 9"];
      }
    };
    ReapplyResult = class _ReapplyResult extends __protoMessage3111 {
      constructor(data) {
        super();
        this.isApplied = false;
        this.applyFailed = false;
        this.linterErrors = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReapplyResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReapplyResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReapplyResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReapplyResult, a, b2);
      }
      static $() {
        return ["ReapplyResult|1 diff #0|2 is_applied 8|3 apply_failed 8|4 linter_errors #1*|5 rejected 8?", EditFileResult_FileDiff, LinterError];
      }
    };
    FetchRulesParams = class _FetchRulesParams extends __protoMessage3111 {
      constructor(data) {
        super();
        this.ruleNames = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FetchRulesParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FetchRulesParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FetchRulesParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FetchRulesParams, a, b2);
      }
      static $() {
        return ["FetchRulesParams|1 rule_names 9*"];
      }
    };
    FetchRulesResult = class _FetchRulesResult extends __protoMessage3111 {
      constructor(data) {
        super();
        this.rules = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FetchRulesResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FetchRulesResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FetchRulesResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FetchRulesResult, a, b2);
      }
      static $() {
        return ["FetchRulesResult|1 rules #0*", CursorRule2];
      }
    };
    ReapplyStream = class _ReapplyStream extends __protoMessage3111 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReapplyStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReapplyStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReapplyStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReapplyStream, a, b2);
      }
      static $() {
        return ["ReapplyStream"];
      }
    };
    ToolResultError = class _ToolResultError extends __protoMessage3111 {
      constructor(data) {
        super();
        this.clientVisibleErrorMessage = "";
        this.modelVisibleErrorMessage = "";
        this.errorDetails = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ToolResultError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ToolResultError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ToolResultError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ToolResultError, a, b2);
      }
      static $() {
        return ["ToolResultError|1 client_visible_error_message 9|2 model_visible_error_message 9|3 actual_error_message_only_send_from_client_to_server_never_the_other_way_around_because_that_may_be_a_security_risk 9?|5 edit_file_error_details #0 error_details|6 search_replace_error_details #1 error_details", ToolResultError_EditFileError, ToolResultError_SearchReplaceError];
      }
    };
    ToolResultError_EditFileError = class _ToolResultError_EditFileError extends __protoMessage3111 {
      constructor(data) {
        super();
        this.numLinesInFileBeforeEdit = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ToolResultError_EditFileError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ToolResultError_EditFileError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ToolResultError_EditFileError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ToolResultError_EditFileError, a, b2);
      }
      static $() {
        return ["ToolResultError.EditFileError|1 num_lines_in_file_before_edit 5"];
      }
    };
    ToolResultError_SearchReplaceError = class _ToolResultError_SearchReplaceError extends __protoMessage3111 {
      constructor(data) {
        super();
        this.numLinesInFileBeforeEdit = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ToolResultError_SearchReplaceError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ToolResultError_SearchReplaceError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ToolResultError_SearchReplaceError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ToolResultError_SearchReplaceError, a, b2);
      }
      static $() {
        return ["ToolResultError.SearchReplaceError|1 num_lines_in_file_before_edit 5"];
      }
    };
    ClientSideToolV2Call = class _ClientSideToolV2Call extends __protoMessage3111 {
      constructor(data) {
        super();
        this.tool = ClientSideToolV2.UNSPECIFIED;
        this.params = {
          case: void 0
        };
        this.toolCallId = "";
        this.name = "";
        this.isStreaming = false;
        this.isLastMessage = false;
        this.internal = false;
        this.rawArgs = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ClientSideToolV2Call().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ClientSideToolV2Call().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ClientSideToolV2Call().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ClientSideToolV2Call, a, b2);
      }
      static $() {
        return ["ClientSideToolV2Call|1 tool #0|2 read_semsearch_files_params #1 params|5 ripgrep_search_params #2 params|8 read_file_params #3 params|12 list_dir_params #4 params|13 edit_file_params #5 params|16 file_search_params #6 params|17 semantic_search_full_params #7 params|19 delete_file_params #8 params|20 reapply_params #9 params|23 run_terminal_command_v2_params #10 params|24 fetch_rules_params #11 params|26 web_search_params #12 params|27 mcp_params #13 params|31 search_symbols_params #14 params|41 gotodef_params #15 params|32 background_composer_followup_params #16 params|33 knowledge_base_params #17 params|34 fetch_pull_request_params #18 params|35 deep_search_params #19 params|36 create_diagram_params #20 params|37 fix_lints_params #21 params|38 read_lints_params #22 params|42 task_params #23 params|43 await_task_params #24 params|44 todo_read_params #25 params|45 todo_write_params #26 params|50 edit_file_v2_params #27 params|52 list_dir_v2_params #28 params|53 read_file_v2_params #29 params|54 ripgrep_raw_search_params #30 params|55 glob_file_search_params #31 params|56 create_plan_params #32 params|57 list_mcp_resources_params #33 params|58 read_mcp_resource_params #34 params|59 read_project_params #35 params|60 update_project_params #36 params|61 task_v2_params #37 params|62 call_mcp_tool_params #38 params|63 apply_agent_diff_params #39 params|64 ask_question_params #40 params|65 switch_mode_params #41 params|66 computer_use_params #42 params|67 write_shell_stdin_params #43 params|68 record_screen_params #44 params|69 web_fetch_params #45 params|70 report_bugfix_results_params #46 params|71 mcp_auth_params #47 params|72 get_mcp_tools_params #48 params|73 connect_scm_params #49 params|3 tool_call_id 9|6 timeout_ms 1?|9 name 9|14 is_streaming 8|15 is_last_message 8|51 internal 8|10 raw_args 9|48 tool_index 13?|49 model_call_id 9?", ClientSideToolV2, ReadSemsearchFilesParams, RipgrepSearchParams, ReadFileParams, ListDirParams, EditFileParams, ToolCallFileSearchParams, SemanticSearchFullParams, DeleteFileParams, ReapplyParams, RunTerminalCommandV2Params, FetchRulesParams, WebSearchParams, MCPParams, SearchSymbolsParams, GotodefParams, BackgroundComposerFollowupParams, KnowledgeBaseParams, FetchPullRequestParams, DeepSearchParams, CreateDiagramParams, FixLintsParams, ReadLintsParams, TaskParams, AwaitTaskParams, TodoReadParams, TodoWriteParams, EditFileV2Params, ListDirV2Params, ReadFileV2Params, RipgrepRawSearchParams, GlobFileSearchParams, CreatePlanParams, ListMcpResourcesParams, ReadMcpResourceParams, ReadProjectParams, UpdateProjectParams, TaskV2Params, CallMcpToolParams, ApplyAgentDiffParams, AskQuestionParams, SwitchModeParams, ComputerUseParams, WriteShellStdinArgs, RecordScreenArgs, WebFetchParams, ReportBugfixResultsParams, McpAuthParams, GetMcpToolsParams, ConnectScmParams];
      }
    };
    ClientSideToolV2Result = class _ClientSideToolV2Result extends __protoMessage3111 {
      constructor(data) {
        super();
        this.tool = ClientSideToolV2.UNSPECIFIED;
        this.result = {
          case: void 0
        };
        this.toolCallId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ClientSideToolV2Result().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ClientSideToolV2Result().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ClientSideToolV2Result().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ClientSideToolV2Result, a, b2);
      }
      static $() {
        return ["ClientSideToolV2Result|1 tool #0|2 read_semsearch_files_result #1 result|4 ripgrep_search_result #2 result|6 read_file_result #3 result|9 list_dir_result #4 result|10 edit_file_result #5 result|11 file_search_result #6 result|18 semantic_search_full_result #7 result|20 delete_file_result #8 result|21 reapply_result #9 result|24 run_terminal_command_v2_result #10 result|25 fetch_rules_result #11 result|27 web_search_result #12 result|28 mcp_result #13 result|32 search_symbols_result #14 result|33 background_composer_followup_result #15 result|34 knowledge_base_result #16 result|36 fetch_pull_request_result #17 result|37 deep_search_result #18 result|38 create_diagram_result #19 result|39 fix_lints_result #20 result|40 read_lints_result #21 result|41 gotodef_result #22 result|42 task_result #23 result|43 await_task_result #24 result|44 todo_read_result #25 result|45 todo_write_result #26 result|51 edit_file_v2_result #27 result|52 list_dir_v2_result #28 result|53 read_file_v2_result #29 result|54 ripgrep_raw_search_result #30 result|55 glob_file_search_result #31 result|56 create_plan_result #32 result|57 list_mcp_resources_result #33 result|58 read_mcp_resource_result #34 result|59 read_project_result #35 result|60 update_project_result #36 result|61 task_v2_result #37 result|62 call_mcp_tool_result #38 result|63 apply_agent_diff_result #39 result|64 ask_question_result #40 result|65 switch_mode_result #41 result|66 computer_use_result #42 result|67 generate_image_result #43 result|68 write_shell_stdin_result #44 result|69 record_screen_result #45 result|70 web_fetch_result #46 result|71 report_bugfix_results_result #47 result|72 ai_attribution_result #48 result|73 mcp_auth_result #49 result|74 get_mcp_tools_result #50 result|75 connect_scm_result #51 result|35 tool_call_id 9|8 error #52?|48 model_call_id 9?|49 tool_index 13?|50 attachments #53?", ClientSideToolV2, ReadSemsearchFilesResult, RipgrepSearchResult, ReadFileResult, ListDirResult, EditFileResult, ToolCallFileSearchResult, SemanticSearchFullResult, DeleteFileResult, ReapplyResult, RunTerminalCommandV2Result, FetchRulesResult, WebSearchResult2, MCPResult, SearchSymbolsResult, BackgroundComposerFollowupResult, KnowledgeBaseResult, FetchPullRequestResult, DeepSearchResult, CreateDiagramResult, FixLintsResult, ReadLintsResult, GotodefResult, TaskResult2, AwaitTaskResult, TodoReadResult, TodoWriteResult, EditFileV2Result, ListDirV2Result, ReadFileV2Result, RipgrepRawSearchResult, GlobFileSearchResult, CreatePlanResult2, ListMcpResourcesResult, ReadMcpResourceResult, ReadProjectResult, UpdateProjectResult, TaskV2Result, CallMcpToolResult, ApplyAgentDiffResult, AskQuestionResult2, SwitchModeResult2, ComputerUseResult2, GenerateImageResult, WriteShellStdinResult, RecordScreenResult, WebFetchResult2, ReportBugfixResultsResult2, AiAttributionResult, McpAuthResult2, GetMcpToolsResult, ConnectScmResult2, ToolResultError, ToolResultAttachments];
      }
    };
    NudgeMessage = class _NudgeMessage extends __protoMessage3111 {
      constructor(data) {
        super();
        this.rawMessage = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _NudgeMessage().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _NudgeMessage().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _NudgeMessage().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_NudgeMessage, a, b2);
      }
      static $() {
        return ["NudgeMessage|1 raw_message 9"];
      }
    };
    ToolResultAttachments = class _ToolResultAttachments extends __protoMessage3111 {
      constructor(data) {
        super();
        this.originalTodos = [];
        this.updatedTodos = [];
        this.nudgeMessages = [];
        this.shouldShowTodoWriteReminder = false;
        this.todoReminderType = ToolResultAttachments_TodoReminderType.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ToolResultAttachments().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ToolResultAttachments().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ToolResultAttachments().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ToolResultAttachments, a, b2);
      }
      static $() {
        return ["ToolResultAttachments|1 original_todos #0*|2 updated_todos #0*|3 nudge_messages #1*|4 should_show_todo_write_reminder 8|5 todo_reminder_type #2|6 discovery_budget_reminder #3?", TodoItem2, NudgeMessage, ToolResultAttachments_TodoReminderType, ToolResultAttachments_DiscoveryBudgetReminder];
      }
    };
    ToolResultAttachments_TodoReminderType = enumType2(proto3, __protoPackage114, "ToolResultAttachments.TodoReminderType", [[0, "UNSPECIFIED"], [1, "EVERY_10_TURNS"], [2, "AFTER_EDIT"]], 1);
    ToolResultAttachments_DiscoveryBudgetReminder = class _ToolResultAttachments_DiscoveryBudgetReminder extends __protoMessage3111 {
      constructor(data) {
        super();
        this.discoveryRoundsRemaining = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ToolResultAttachments_DiscoveryBudgetReminder().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ToolResultAttachments_DiscoveryBudgetReminder().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ToolResultAttachments_DiscoveryBudgetReminder().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ToolResultAttachments_DiscoveryBudgetReminder, a, b2);
      }
      static $() {
        return ["ToolResultAttachments.DiscoveryBudgetReminder|1 discovery_rounds_remaining 5|2 discovery_effort 9?"];
      }
    };
    StreamedBackPartialToolCall = class _StreamedBackPartialToolCall extends __protoMessage3111 {
      constructor(data) {
        super();
        this.tool = ClientSideToolV2.UNSPECIFIED;
        this.toolCallId = "";
        this.name = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamedBackPartialToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamedBackPartialToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamedBackPartialToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamedBackPartialToolCall, a, b2);
      }
      static $() {
        return ["StreamedBackPartialToolCall|1 tool #0|2 tool_call_id 9|3 name 9|4 tool_index 13?|5 model_call_id 9?", ClientSideToolV2];
      }
    };
    StreamedBackToolCall = class _StreamedBackToolCall extends __protoMessage3111 {
      constructor(data) {
        super();
        this.tool = ClientSideToolV2.UNSPECIFIED;
        this.toolCallId = "";
        this.params = {
          case: void 0
        };
        this.name = "";
        this.rawArgs = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamedBackToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamedBackToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamedBackToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamedBackToolCall, a, b2);
      }
      static $() {
        return ["StreamedBackToolCall|1 tool #0|2 tool_call_id 9|3 read_semsearch_files_stream #1 params|5 ripgrep_search_stream #2 params|7 read_file_stream #3 params|12 list_dir_stream #4 params|13 edit_file_stream #5 params|14 file_search_stream #6 params|19 semantic_search_full_stream #7 params|21 delete_file_stream #8 params|22 reapply_stream #9 params|25 run_terminal_command_v2_stream #10 params|26 fetch_rules_stream #11 params|28 web_search_stream #12 params|29 mcp_stream #13 params|33 search_symbols_stream #14 params|41 gotodef_stream #15 params|34 background_composer_followup_stream #16 params|35 knowledge_base_stream #17 params|36 fetch_pull_request_stream #18 params|37 deep_search_stream #19 params|38 create_diagram_stream #20 params|39 fix_lints_stream #21 params|40 read_lints_stream #22 params|42 task_stream #23 params|43 await_task_stream #24 params|44 todo_read_stream #25 params|45 todo_write_stream #26 params|52 edit_file_v2_stream #27 params|53 list_dir_v2_stream #28 params|54 read_file_v2_stream #29 params|55 ripgrep_raw_search_stream #30 params|56 glob_file_search_stream #31 params|57 create_plan_stream #32 params|58 list_mcp_resources_stream #33 params|59 read_mcp_resource_stream #34 params|60 read_project_stream #35 params|61 update_project_stream #36 params|62 task_v2_stream #37 params|63 call_mcp_tool_stream #38 params|64 ask_question_stream #39 params|65 switch_mode_stream #40 params|66 computer_use_stream #41 params|67 write_shell_stdin_stream #42 params|68 web_fetch_stream #43 params|69 report_bugfix_results_stream #44 params|70 mcp_auth_stream #45 params|71 connect_scm_stream #46 params|8 name 9|9 raw_args 9|10 error #47?|50 tool_index 13?|51 model_call_id 9?", ClientSideToolV2, ReadSemsearchFilesStream, RipgrepSearchStream, ReadFileStream, ListDirStream, EditFileStream, ToolCallFileSearchStream, SemanticSearchFullStream, DeleteFileStream, ReapplyStream, RunTerminalCommandV2Stream, FetchRulesStream, WebSearchStream, MCPStream, SearchSymbolsStream, GotodefStream, BackgroundComposerFollowupStream, KnowledgeBaseStream, FetchPullRequestStream, DeepSearchStream, CreateDiagramStream, FixLintsStream, ReadLintsStream, TaskStream, AwaitTaskStream, TodoReadStream, TodoWriteStream, EditFileV2Stream, ListDirV2Stream, ReadFileV2Stream, RipgrepRawSearchStream, GlobFileSearchStream, CreatePlanStream, ListMcpResourcesStream, ReadMcpResourceStream, ReadProjectStream, UpdateProjectStream, TaskV2Stream, CallMcpToolStream, AskQuestionStream, SwitchModeStream, ComputerUseStream, WriteShellStdinStream, WebFetchStream, ReportBugfixResultsStream, McpAuthStream, ConnectScmStream, ToolResultError];
      }
    };
    StreamedBackToolCallV2 = class _StreamedBackToolCallV2 extends __protoMessage3111 {
      constructor(data) {
        super();
        this.tool = ClientSideToolV2.UNSPECIFIED;
        this.toolCallId = "";
        this.params = {
          case: void 0
        };
        this.name = "";
        this.rawArgs = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamedBackToolCallV2().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamedBackToolCallV2().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamedBackToolCallV2().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamedBackToolCallV2, a, b2);
      }
      static $() {
        return ["StreamedBackToolCallV2|1 tool #0|2 tool_call_id 9|3 read_semsearch_files_params #1 params|5 ripgrep_search_params #2 params|9 read_file_params #3 params|12 list_dir_params #4 params|13 edit_file_params #5 params|16 file_search_params #6 params|17 semantic_search_full_params #7 params|19 delete_file_params #8 params|20 reapply_params #9 params|23 run_terminal_command_v2_params #10 params|24 fetch_rules_params #11 params|26 web_search_params #12 params|27 mcp_params #13 params|31 search_symbols_params #14 params|41 gotodef_params #15 params|32 background_composer_followup_params #16 params|33 knowledge_base_params #17 params|34 fetch_pull_request_params #18 params|35 deep_search_params #19 params|36 create_diagram_params #20 params|37 fix_lints_params #21 params|38 read_lints_params #22 params|42 task_params #23 params|43 await_task_params #24 params|44 todo_read_params #25 params|45 todo_write_params #26 params|48 edit_file_v2_params #27 params|49 list_dir_v2_params #28 params|61 read_file_v2_params #29 params|62 ripgrep_raw_search_params #30 params|63 glob_file_search_params #31 params|64 create_plan_params #32 params|65 list_mcp_resources_params #33 params|66 read_mcp_resource_params #34 params|67 read_project_params #35 params|68 update_project_params #36 params|69 task_v2_params #37 params|70 call_mcp_tool_params #38 params|71 apply_agent_diff_params #39 params|72 ask_question_params #40 params|73 switch_mode_params #41 params|74 computer_use_params #42 params|75 write_shell_stdin_params #43 params|76 record_screen_params #44 params|77 web_fetch_params #45 params|78 report_bugfix_results_params #46 params|79 mcp_auth_params #47 params|80 get_mcp_tools_params #48 params|81 connect_scm_params #49 params|8 name 9|10 raw_args 9|11 error #50?|50 tool_index 13?|51 model_call_id 9?", ClientSideToolV2, ReadSemsearchFilesParams, RipgrepSearchParams, ReadFileParams, ListDirParams, EditFileParams, ToolCallFileSearchParams, SemanticSearchFullParams, DeleteFileParams, ReapplyParams, RunTerminalCommandV2Params, FetchRulesParams, WebSearchParams, MCPParams, SearchSymbolsParams, GotodefParams, BackgroundComposerFollowupParams, KnowledgeBaseParams, FetchPullRequestParams, DeepSearchParams, CreateDiagramParams, FixLintsParams, ReadLintsParams, TaskParams, AwaitTaskParams, TodoReadParams, TodoWriteParams, EditFileV2Params, ListDirV2Params, ReadFileV2Params, RipgrepRawSearchParams, GlobFileSearchParams, CreatePlanParams, ListMcpResourcesParams, ReadMcpResourceParams, ReadProjectParams, UpdateProjectParams, TaskV2Params, CallMcpToolParams, ApplyAgentDiffParams, AskQuestionParams, SwitchModeParams, ComputerUseParams, WriteShellStdinArgs, RecordScreenArgs, WebFetchParams, ReportBugfixResultsParams, McpAuthParams, GetMcpToolsParams, ConnectScmParams, ToolResultError];
      }
    };
    EditFileV2Params = class _EditFileV2Params extends __protoMessage3111 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.streamingEdit = {
          case: void 0
        };
        this.shouldSendBackLinterErrors = false;
        this.resultForModel = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EditFileV2Params().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EditFileV2Params().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EditFileV2Params().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EditFileV2Params, a, b2);
      }
      static $() {
        return ["EditFileV2Params|1 relative_workspace_path 9|2 contents_after_edit 9?|3 waiting_for_file_contents 8?|4 text #0 streaming_edit|5 code #1 streaming_edit|6 should_send_back_linter_errors 8|7 diff #2?|8 result_for_model 9|9 streaming_content 9?|10 no_codeblock 8?|11 cloud_agent_edit 8?", EditFileV2Params_StreamingEditText, EditFileV2Params_StreamingEditCode, EditFileResult_FileDiff];
      }
    };
    EditFileV2Params_StreamingEditText = class _EditFileV2Params_StreamingEditText extends __protoMessage3111 {
      constructor(data) {
        super();
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EditFileV2Params_StreamingEditText().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EditFileV2Params_StreamingEditText().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EditFileV2Params_StreamingEditText().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EditFileV2Params_StreamingEditText, a, b2);
      }
      static $() {
        return ["EditFileV2Params.StreamingEditText|1 text 9"];
      }
    };
    EditFileV2Params_StreamingEditCode = class _EditFileV2Params_StreamingEditCode extends __protoMessage3111 {
      constructor(data) {
        super();
        this.code = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EditFileV2Params_StreamingEditCode().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EditFileV2Params_StreamingEditCode().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EditFileV2Params_StreamingEditCode().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EditFileV2Params_StreamingEditCode, a, b2);
      }
      static $() {
        return ["EditFileV2Params.StreamingEditCode|1 code 9"];
      }
    };
    EditFileV2Result = class _EditFileV2Result extends __protoMessage3111 {
      constructor(data) {
        super();
        this.fileWasCreated = false;
        this.linterErrors = [];
        this.sentBackLinterErrors = false;
        this.shouldAutoFixLints = false;
        this.resultForModel = "";
        this.afterContentId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EditFileV2Result().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EditFileV2Result().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EditFileV2Result().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EditFileV2Result, a, b2);
      }
      static $() {
        return ["EditFileV2Result|1 contents_before_edit 9?|9 eol_sequence 9?|11 detected_language 9?|2 file_was_created 8|3 diff #0?|4 rejected 8?|5 linter_errors #1*|6 sent_back_linter_errors 8|8 should_auto_fix_lints 8|7 human_review_v2 #2?|10 result_for_model 9|12 contents_after_edit 9?|13 before_content_id 9?|14 after_content_id 9", EditFileResult_FileDiff, LinterError, HumanReview];
      }
    };
    EditFileV2Stream = class _EditFileV2Stream extends __protoMessage3111 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EditFileV2Stream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EditFileV2Stream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EditFileV2Stream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EditFileV2Stream, a, b2);
      }
      static $() {
        return ["EditFileV2Stream"];
      }
    };
    EditFileParams = class _EditFileParams extends __protoMessage3111 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.language = "";
        this.blocking = false;
        this.contents = "";
        this.lineRanges = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EditFileParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EditFileParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EditFileParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EditFileParams, a, b2);
      }
      static $() {
        return ["EditFileParams|1 relative_workspace_path 9|2 language 9|4 blocking 8|3 contents 9|5 instructions 9?|12 should_edit_file_fail_for_large_files 8?|6 old_string 9?|7 new_string 9?|8 allow_multiple_matches 8?|10 use_whitespace_insensitive_fallback 8?|11 use_did_you_mean_fuzzy_match 8?|16 gracefully_handle_recoverable_errors 8?|9 line_ranges #0*|13 notebook_cell_idx 5?|14 is_new_cell 8?|15 cell_language 9?|17 edit_category 9?|18 should_eagerly_process_lints 8?", LineRange];
      }
    };