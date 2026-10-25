DeleteTestParams = class _DeleteTestParams extends __protoMessage3111 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteTestParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteTestParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteTestParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteTestParams, a, b2);
      }
      static $() {
        return ["DeleteTestParams|1 relative_workspace_path 9|2 test_name 9?"];
      }
    };
    DeleteTestResult = class _DeleteTestResult extends __protoMessage3111 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteTestResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteTestResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteTestResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteTestResult, a, b2);
      }
      static $() {
        return ["DeleteTestResult"];
      }
    };
    SaveFileParams = class _SaveFileParams extends __protoMessage3111 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SaveFileParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SaveFileParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SaveFileParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SaveFileParams, a, b2);
      }
      static $() {
        return ["SaveFileParams|1 relative_workspace_path 9"];
      }
    };
    SaveFileResult = class _SaveFileResult extends __protoMessage3111 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SaveFileResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SaveFileResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SaveFileResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SaveFileResult, a, b2);
      }
      static $() {
        return ["SaveFileResult"];
      }
    };
    GetSymbolsParams = class _GetSymbolsParams extends __protoMessage3111 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.includeChildren = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetSymbolsParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetSymbolsParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetSymbolsParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetSymbolsParams, a, b2);
      }
      static $() {
        return ["GetSymbolsParams|1 relative_workspace_path 9|2 line_range #0?|3 include_children 8", GetSymbolsParams_LineRange];
      }
    };
    GetSymbolsParams_LineRange = class _GetSymbolsParams_LineRange extends __protoMessage3111 {
      constructor(data) {
        super();
        this.startLineNumber = 0;
        this.endLineNumberInclusive = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetSymbolsParams_LineRange().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetSymbolsParams_LineRange().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetSymbolsParams_LineRange().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetSymbolsParams_LineRange, a, b2);
      }
      static $() {
        return ["GetSymbolsParams.LineRange|1 start_line_number 5|2 end_line_number_inclusive 5"];
      }
    };
    GetSymbolsResult = class _GetSymbolsResult extends __protoMessage3111 {
      constructor(data) {
        super();
        this.symbols = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetSymbolsResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetSymbolsResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetSymbolsResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetSymbolsResult, a, b2);
      }
      static $() {
        return ["GetSymbolsResult|1 symbols #0*", DocumentSymbol];
      }
    };
    ShellCommandParsingResult2 = class _ShellCommandParsingResult extends __protoMessage3111 {
      constructor(data) {
        super();
        this.parsingFailed = false;
        this.executableCommands = [];
        this.hasRedirects = false;
        this.hasCommandSubstitution = false;
        this.redirects = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ShellCommandParsingResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ShellCommandParsingResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ShellCommandParsingResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ShellCommandParsingResult, a, b2);
      }
      static $() {
        return ["ShellCommandParsingResult|1 parsing_failed 8|2 executable_commands #0*|3 has_redirects 8|4 has_command_substitution 8|5 all_redirects_are_dev_null 8?|6 redirects #1*", ShellCommandParsingResult_ExecutableCommand2, ShellCommandParsingResult_Redirect2];
      }
    };
    ShellCommandParsingResult_ExecutableCommandArg2 = class _ShellCommandParsingResult_ExecutableCommandArg extends __protoMessage3111 {
      constructor(data) {
        super();
        this.type = "";
        this.value = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ShellCommandParsingResult_ExecutableCommandArg().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ShellCommandParsingResult_ExecutableCommandArg().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ShellCommandParsingResult_ExecutableCommandArg().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ShellCommandParsingResult_ExecutableCommandArg, a, b2);
      }
      static $() {
        return ["ShellCommandParsingResult.ExecutableCommandArg|1 type 9|2 value 9"];
      }
    };
    ShellCommandParsingResult_ExecutableCommand2 = class _ShellCommandParsingResult_ExecutableCommand extends __protoMessage3111 {
      constructor(data) {
        super();
        this.name = "";
        this.args = [];
        this.fullText = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ShellCommandParsingResult_ExecutableCommand().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ShellCommandParsingResult_ExecutableCommand().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ShellCommandParsingResult_ExecutableCommand().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ShellCommandParsingResult_ExecutableCommand, a, b2);
      }
      static $() {
        return ["ShellCommandParsingResult.ExecutableCommand|1 name 9|2 args #0*|3 full_text 9", ShellCommandParsingResult_ExecutableCommandArg2];
      }
    };
    ShellCommandParsingResult_Redirect2 = class _ShellCommandParsingResult_Redirect extends __protoMessage3111 {
      constructor(data) {
        super();
        this.operator = "";
        this.destinationFds = [];
        this.targetNodeType = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ShellCommandParsingResult_Redirect().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ShellCommandParsingResult_Redirect().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ShellCommandParsingResult_Redirect().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ShellCommandParsingResult_Redirect, a, b2);
      }
      static $() {
        return ["ShellCommandParsingResult.Redirect|1 operator 9|2 destination_fds 13*|3 target_node_type 9|4 target_text 9?"];
      }
    };
    RunTerminalCommandV2Params = class _RunTerminalCommandV2Params extends __protoMessage3111 {
      constructor(data) {
        super();
        this.command = "";
        this.isBackground = false;
        this.requireUserApproval = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RunTerminalCommandV2Params().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RunTerminalCommandV2Params().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RunTerminalCommandV2Params().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunTerminalCommandV2Params, a, b2);
      }
      static $() {
        return ["RunTerminalCommandV2Params|1 command 9|2 cwd 9?|3 new_session 8?|4 options #0?|5 is_background 8|6 require_user_approval 8|7 parsing_result #1?|8 idle_timeout_seconds 5?|9 requested_sandbox_policy #2?|10 file_output_threshold_bytes 3?|11 command_description 9?|12 classifier_result #3?", RunTerminalCommandV2Params_ExecutionOptions, ShellCommandParsingResult2, SandboxPolicy, CommandClassifierResult];
      }
    };
    RunTerminalCommandV2Params_ExecutionOptions = class _RunTerminalCommandV2Params_ExecutionOptions extends __protoMessage3111 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RunTerminalCommandV2Params_ExecutionOptions().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RunTerminalCommandV2Params_ExecutionOptions().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RunTerminalCommandV2Params_ExecutionOptions().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunTerminalCommandV2Params_ExecutionOptions, a, b2);
      }
      static $() {
        return ["RunTerminalCommandV2Params.ExecutionOptions|1 timeout 5?|2 skip_ai_check 8?|3 command_run_timeout_ms 5?|4 command_change_check_interval_ms 5?|5 ai_finish_check_max_attempts 5?|6 ai_finish_check_interval_ms 5?|7 delayer_interval_ms 5?|8 ai_check_for_hangs 8?"];
      }
    };
    OutputLocation2 = class _OutputLocation extends __protoMessage3111 {
      constructor(data) {
        super();
        this.filePath = "";
        this.sizeBytes = protoInt64.zero;
        this.lineCount = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _OutputLocation().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _OutputLocation().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _OutputLocation().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_OutputLocation, a, b2);
      }
      static $() {
        return ["OutputLocation|1 file_path 9|2 size_bytes 3|3 line_count 3"];
      }
    };
    RunTerminalCommandV2Result = class _RunTerminalCommandV2Result extends __protoMessage3111 {
      constructor(data) {
        super();
        this.output = "";
        this.exitCode = 0;
        this.poppedOutIntoBackground = false;
        this.isRunningInBackground = false;
        this.notInterrupted = false;
        this.resultingWorkingDirectory = "";
        this.didUserChange = false;
        this.endedReason = RunTerminalCommandEndedReason.UNSPECIFIED;
        this.outputRaw = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RunTerminalCommandV2Result().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RunTerminalCommandV2Result().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RunTerminalCommandV2Result().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunTerminalCommandV2Result, a, b2);
      }
      static $() {
        return ["RunTerminalCommandV2Result|1 output 9|2 exit_code 5|3 rejected 8?|4 popped_out_into_background 8|5 is_running_in_background 8|6 not_interrupted 8|7 resulting_working_directory 9|8 did_user_change 8|9 ended_reason #0|10 exit_code_v2 5?|11 updated_command 9?|12 output_raw 9|13 human_review_v2 #1?|14 effective_sandbox_policy #2?|15 terminal_instance_id 5?|16 output_location #3?|17 terminal_instance_path 9?|18 background_shell_id 13?", RunTerminalCommandEndedReason, HumanReview, SandboxPolicy, OutputLocation2];
      }
    };
    RunTerminalCommandV2Stream = class _RunTerminalCommandV2Stream extends __protoMessage3111 {
      constructor(data) {
        super();
        this.command = "";
        this.isBackground = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RunTerminalCommandV2Stream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RunTerminalCommandV2Stream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RunTerminalCommandV2Stream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunTerminalCommandV2Stream, a, b2);
      }
      static $() {
        return ["RunTerminalCommandV2Stream|1 command 9|2 is_background 8|7 parsing_result #0?|8 idle_timeout_seconds 5?|9 requested_sandbox_policy #1?", ShellCommandParsingResult2, SandboxPolicy];
      }
    };
    FetchRulesStream = class _FetchRulesStream extends __protoMessage3111 {
      constructor(data) {
        super();
        this.ruleNames = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FetchRulesStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FetchRulesStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FetchRulesStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FetchRulesStream, a, b2);
      }
      static $() {
        return ["FetchRulesStream|1 rule_names 9*"];
      }
    };
    WebSearchParams = class _WebSearchParams extends __protoMessage3111 {
      constructor(data) {
        super();
        this.searchTerm = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WebSearchParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WebSearchParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WebSearchParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WebSearchParams, a, b2);
      }
      static $() {
        return ["WebSearchParams|1 search_term 9"];
      }
    };
    WebSearchResult2 = class _WebSearchResult extends __protoMessage3111 {
      constructor(data) {
        super();
        this.references = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WebSearchResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WebSearchResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WebSearchResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WebSearchResult, a, b2);
      }
      static $() {
        return ["WebSearchResult|1 references #0*|2 is_final 8?|3 rejected 8?", WebSearchResult_WebReference];
      }
    };
    WebSearchResult_WebReference = class _WebSearchResult_WebReference extends __protoMessage3111 {
      constructor(data) {
        super();
        this.title = "";
        this.url = "";
        this.chunk = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WebSearchResult_WebReference().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WebSearchResult_WebReference().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WebSearchResult_WebReference().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WebSearchResult_WebReference, a, b2);
      }
      static $() {
        return ["WebSearchResult.WebReference|1 title 9|2 url 9|3 chunk 9"];
      }
    };
    WebSearchStream = class _WebSearchStream extends __protoMessage3111 {
      constructor(data) {
        super();
        this.searchTerm = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WebSearchStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WebSearchStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WebSearchStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WebSearchStream, a, b2);
      }
      static $() {
        return ["WebSearchStream|1 search_term 9"];
      }
    };
    MCPParams = class _MCPParams extends __protoMessage3111 {
      constructor(data) {
        super();
        this.tools = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _MCPParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _MCPParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _MCPParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MCPParams, a, b2);
      }
      static $() {
        return ["MCPParams|1 tools #0*|2 file_output_threshold_bytes 3?", MCPParams_Tool];
      }
    };
    MCPParams_Tool = class _MCPParams_Tool extends __protoMessage3111 {
      constructor(data) {
        super();
        this.name = "";
        this.description = "";
        this.parameters = "";
        this.serverName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _MCPParams_Tool().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _MCPParams_Tool().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _MCPParams_Tool().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MCPParams_Tool, a, b2);
      }
      static $() {
        return ["MCPParams.Tool|1 name 9|2 description 9|3 parameters 9|4 server_name 9|5 transcript_display #0?", MCPParams_TranscriptDisplay];
      }
    };
    MCPParams_TranscriptDisplay = class _MCPParams_TranscriptDisplay extends __protoMessage3111 {
      constructor(data) {
        super();
        this.loading = "";
        this.success = "";
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _MCPParams_TranscriptDisplay().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _MCPParams_TranscriptDisplay().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _MCPParams_TranscriptDisplay().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MCPParams_TranscriptDisplay, a, b2);
      }
      static $() {
        return ["MCPParams.TranscriptDisplay|1 loading 9|2 success 9|3 error 9"];
      }
    };
    MCPResult = class _MCPResult extends __protoMessage3111 {
      constructor(data) {
        super();
        this.selectedTool = "";
        this.result = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _MCPResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _MCPResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _MCPResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MCPResult, a, b2);
      }
      static $() {
        return ["MCPResult|1 selected_tool 9|2 result 9"];
      }
    };
    MCPStream = class _MCPStream extends __protoMessage3111 {
      constructor(data) {
        super();
        this.tools = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _MCPStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _MCPStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _MCPStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MCPStream, a, b2);
      }
      static $() {
        return ["MCPStream|1 tools #0*", MCPParams_Tool];
      }
    };
    ListMcpResourcesParams = class _ListMcpResourcesParams extends __protoMessage3111 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListMcpResourcesParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListMcpResourcesParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListMcpResourcesParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListMcpResourcesParams, a, b2);
      }
      static $() {
        return ["ListMcpResourcesParams|1 server 9?"];
      }
    };
    ListMcpResourcesResult = class _ListMcpResourcesResult extends __protoMessage3111 {
      constructor(data) {
        super();
        this.resources = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListMcpResourcesResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListMcpResourcesResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListMcpResourcesResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListMcpResourcesResult, a, b2);
      }
      static $() {
        return ["ListMcpResourcesResult|1 resources #0*", ListMcpResourcesResult_MCPResource];
      }
    };
    ListMcpResourcesResult_MCPResource = class _ListMcpResourcesResult_MCPResource extends __protoMessage3111 {
      constructor(data) {
        super();
        this.uri = "";
        this.server = "";
        this.annotations = {};
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListMcpResourcesResult_MCPResource().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListMcpResourcesResult_MCPResource().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListMcpResourcesResult_MCPResource().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListMcpResourcesResult_MCPResource, a, b2);
      }
      static $() {
        return ["ListMcpResourcesResult.MCPResource|1 uri 9|2 name 9?|3 description 9?|4 mime_type 9?|5 server 9|6 annotations 9,9"];
      }
    };
    ReadMcpResourceParams = class _ReadMcpResourceParams extends __protoMessage3111 {
      constructor(data) {
        super();
        this.server = "";
        this.uri = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadMcpResourceParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadMcpResourceParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadMcpResourceParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadMcpResourceParams, a, b2);
      }
      static $() {
        return ["ReadMcpResourceParams|1 server 9|2 uri 9|3 download_path 9?"];
      }
    };
    ReadMcpResourceResult = class _ReadMcpResourceResult extends __protoMessage3111 {
      constructor(data) {
        super();
        this.uri = "";
        this.content = {
          case: void 0
        };
        this.annotations = {};
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadMcpResourceResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadMcpResourceResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadMcpResourceResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadMcpResourceResult, a, b2);
      }
      static $() {
        return ["ReadMcpResourceResult|1 uri 9|2 name 9?|3 description 9?|4 mime_type 9?|5 text 9 content|6 blob 12 content|7 annotations 9,9"];
      }
    };
    CallMcpToolParams = class _CallMcpToolParams extends __protoMessage3111 {
      constructor(data) {
        super();
        this.server = "";
        this.toolName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CallMcpToolParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CallMcpToolParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CallMcpToolParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CallMcpToolParams, a, b2);
      }
      static $() {
        return ["CallMcpToolParams|1 server 9|2 tool_name 9|3 tool_args #0", Struct];
      }
    };
    CallMcpToolResult = class _CallMcpToolResult extends __protoMessage3111 {
      constructor(data) {
        super();
        this.server = "";
        this.toolName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CallMcpToolResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CallMcpToolResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CallMcpToolResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CallMcpToolResult, a, b2);
      }
      static $() {
        return ["CallMcpToolResult|1 server 9|2 tool_name 9|3 result #0", Struct];
      }
    };
    GetMcpToolsParams = class _GetMcpToolsParams extends __protoMessage3111 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetMcpToolsParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetMcpToolsParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetMcpToolsParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetMcpToolsParams, a, b2);
      }
      static $() {
        return ["GetMcpToolsParams|1 server 9?|2 tool_name 9?|3 pattern 9?"];
      }
    };
    GetMcpToolsResult = class _GetMcpToolsResult extends __protoMessage3111 {
      constructor(data) {
        super();
        this.content = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetMcpToolsResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetMcpToolsResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetMcpToolsResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetMcpToolsResult, a, b2);
      }
      static $() {
        return ["GetMcpToolsResult|1 content 9|2 output_file_path 9?"];
      }
    };
    SearchSymbolsParams = class _SearchSymbolsParams extends __protoMessage3111 {
      constructor(data) {
        super();
        this.query = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SearchSymbolsParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SearchSymbolsParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SearchSymbolsParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SearchSymbolsParams, a, b2);
      }
      static $() {
        return ["SearchSymbolsParams|1 query 9"];
      }
    };
    SearchSymbolsResult = class _SearchSymbolsResult extends __protoMessage3111 {
      constructor(data) {
        super();
        this.matches = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SearchSymbolsResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SearchSymbolsResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SearchSymbolsResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SearchSymbolsResult, a, b2);
      }
      static $() {
        return ["SearchSymbolsResult|1 matches #0*|2 rejected 8?", SearchSymbolsResult_SymbolMatch];
      }
    };
    SearchSymbolsResult_SymbolMatch = class _SearchSymbolsResult_SymbolMatch extends __protoMessage3111 {
      constructor(data) {
        super();
        this.name = "";
        this.uri = "";
        this.secondaryText = "";
        this.labelMatches = [];
        this.descriptionMatches = [];
        this.score = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SearchSymbolsResult_SymbolMatch().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SearchSymbolsResult_SymbolMatch().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SearchSymbolsResult_SymbolMatch().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SearchSymbolsResult_SymbolMatch, a, b2);
      }
      static $() {
        return ["SearchSymbolsResult.SymbolMatch|1 name 9|2 uri 9|3 range #0|4 secondary_text 9|5 label_matches #1*|6 description_matches #1*|7 score 1", Range3, MatchRange];
      }
    };
    SearchSymbolsStream = class _SearchSymbolsStream extends __protoMessage3111 {
      constructor(data) {
        super();
        this.query = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SearchSymbolsStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SearchSymbolsStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SearchSymbolsStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SearchSymbolsStream, a, b2);
      }
      static $() {
        return ["SearchSymbolsStream|1 query 9"];
      }
    };
    BackgroundComposerFollowupParams = class _BackgroundComposerFollowupParams extends __protoMessage3111 {
      constructor(data) {
        super();
        this.proposedFollowup = "";
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BackgroundComposerFollowupParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BackgroundComposerFollowupParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BackgroundComposerFollowupParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundComposerFollowupParams, a, b2);
      }
      static $() {
        return ["BackgroundComposerFollowupParams|1 proposed_followup 9|2 bc_id 9"];
      }
    };
    BackgroundComposerFollowupResult = class _BackgroundComposerFollowupResult extends __protoMessage3111 {
      constructor(data) {
        super();
        this.proposedFollowup = "";
        this.isSent = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BackgroundComposerFollowupResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BackgroundComposerFollowupResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BackgroundComposerFollowupResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundComposerFollowupResult, a, b2);
      }
      static $() {
        return ["BackgroundComposerFollowupResult|1 proposed_followup 9|2 is_sent 8"];
      }
    };