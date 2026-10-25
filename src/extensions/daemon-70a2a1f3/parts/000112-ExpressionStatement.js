ResponseComparisonTextDelta = class _ResponseComparisonTextDelta extends __protoMessage386 {
      constructor(data) {
        super();
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ResponseComparisonTextDelta().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ResponseComparisonTextDelta().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ResponseComparisonTextDelta().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ResponseComparisonTextDelta, a, b2);
      }
      static $() {
        return ["ResponseComparisonTextDelta|1 text 9"];
      }
    };
    ResponseComparisonCompleted = class _ResponseComparisonCompleted extends __protoMessage386 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ResponseComparisonCompleted().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ResponseComparisonCompleted().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ResponseComparisonCompleted().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ResponseComparisonCompleted, a, b2);
      }
      static $() {
        return ["ResponseComparisonCompleted"];
      }
    };
    ResponseComparisonSkipped = class _ResponseComparisonSkipped extends __protoMessage386 {
      constructor(data) {
        super();
        this.reason = ResponseComparisonSkipReason.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ResponseComparisonSkipped().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ResponseComparisonSkipped().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ResponseComparisonSkipped().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ResponseComparisonSkipped, a, b2);
      }
      static $() {
        return ["ResponseComparisonSkipped|1 reason #0", ResponseComparisonSkipReason];
      }
    };
    ResponseComparisonUpdate = class _ResponseComparisonUpdate extends __protoMessage386 {
      constructor(data) {
        super();
        this.comparisonId = "";
        this.event = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ResponseComparisonUpdate().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ResponseComparisonUpdate().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ResponseComparisonUpdate().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ResponseComparisonUpdate, a, b2);
      }
      static $() {
        return ["ResponseComparisonUpdate|1 comparison_id 9|2 started #0 event|3 text_delta #1 event|4 completed #2 event|5 skipped #3 event", ResponseComparisonStarted, ResponseComparisonTextDelta, ResponseComparisonCompleted, ResponseComparisonSkipped];
      }
    };
    InteractionUpdate = class _InteractionUpdate extends __protoMessage386 {
      constructor(data) {
        super();
        this.message = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InteractionUpdate().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InteractionUpdate().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InteractionUpdate().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InteractionUpdate, a, b2);
      }
      static $() {
        return ["InteractionUpdate|1 text_delta #0 message|7 partial_tool_call #1 message|15 tool_call_delta #2 message|2 tool_call_started #3 message|3 tool_call_completed #4 message|4 thinking_delta #5 message|5 thinking_completed #6 message|6 user_message_appended #7 message|8 token_delta #8 message|9 summary #9 message|10 summary_started #10 message|11 summary_completed #11 message|12 shell_output_delta #12 message|13 heartbeat #13 message|14 turn_ended #14 message|16 step_started #15 message|17 step_completed #16 message|27 tool_requests_listed #17 message|19 post_request_prompt #18 message|20 active_branch_change #19 message|21 feedback_request #20 message|22 response_comparison #21 message|23 context_injection_state #22 message|24 routed_model #23 message|26 grok_bot_nudge #24 message|25 message_started_at_ms 4?", TextDeltaUpdate, PartialToolCallUpdate, ToolCallDeltaUpdate, ToolCallStartedUpdate, ToolCallCompletedUpdate, ThinkingDeltaUpdate, ThinkingCompletedUpdate, UserMessageAppendedUpdate, TokenDeltaUpdate, SummaryUpdate, SummaryStartedUpdate, SummaryCompletedUpdate, ShellOutputDeltaUpdate, HeartbeatUpdate, TurnEndedUpdate, StepStartedUpdate, StepCompletedUpdate, ToolRequestsListedUpdate, PostRequestPromptUpdate, ActiveBranchChange, FeedbackRequestUpdate, ResponseComparisonUpdate, ContextInjectionStateUpdate, RoutedModelUpdate, GrokBotNudgeUpdate];
      }
    };
    ContextInjectionStateUpdate = class _ContextInjectionStateUpdate extends __protoMessage386 {
      constructor(data) {
        super();
        this.injectionId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ContextInjectionStateUpdate().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ContextInjectionStateUpdate().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ContextInjectionStateUpdate().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextInjectionStateUpdate, a, b2);
      }
      static $() {
        return ["ContextInjectionStateUpdate|1 injection_id 9|2 state #0", ContextInjectionState];
      }
    };
    PostRequestPromptUpdate = class _PostRequestPromptUpdate extends __protoMessage386 {
      constructor(data) {
        super();
        this.title = "";
        this.message = "";
        this.buttonLabel = "";
        this.buttonUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PostRequestPromptUpdate().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PostRequestPromptUpdate().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PostRequestPromptUpdate().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PostRequestPromptUpdate, a, b2);
      }
      static $() {
        return ["PostRequestPromptUpdate|1 title 9|2 message 9|3 button_label 9|4 button_url 9"];
      }
    };
    GrokBotNudgeUpdate = class _GrokBotNudgeUpdate extends __protoMessage386 {
      constructor(data) {
        super();
        this.job = "";
        this.description = "";
        this.showNumber = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GrokBotNudgeUpdate().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GrokBotNudgeUpdate().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GrokBotNudgeUpdate().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GrokBotNudgeUpdate, a, b2);
      }
      static $() {
        return ["GrokBotNudgeUpdate|1 job 9|2 description 9|3 show_number 13"];
      }
    };
    InteractionQuery = class _InteractionQuery extends __protoMessage386 {
      constructor(data) {
        super();
        this.id = 0;
        this.query = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InteractionQuery().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InteractionQuery().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InteractionQuery().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InteractionQuery, a, b2);
      }
      static $() {
        return ["InteractionQuery|1 id 13|2 web_search_request_query #0 query|3 ask_question_interaction_query #1 query|4 switch_mode_request_query #2 query|7 create_plan_request_query #3 query|8 setup_vm_environment_args #4 query|9 web_fetch_request_query #5 query|10 pr_management_request_query #6 query|11 mcp_auth_request_query #7 query|12 generate_image_request_query #8 query|13 replace_env_args #9 query|14 connect_scm_request_query #10 query", WebSearchRequestQuery, AskQuestionInteractionQuery, SwitchModeRequestQuery, CreatePlanRequestQuery, SetupVmEnvironmentArgs, WebFetchRequestQuery, PrManagementRequestQuery, McpAuthRequestQuery, GenerateImageRequestQuery, ReplaceEnvArgs, ConnectScmRequestQuery];
      }
    };
    InteractionResponse = class _InteractionResponse extends __protoMessage386 {
      constructor(data) {
        super();
        this.id = 0;
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InteractionResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InteractionResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InteractionResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InteractionResponse, a, b2);
      }
      static $() {
        return ["InteractionResponse|1 id 13|2 web_search_request_response #0 result|3 ask_question_interaction_response #1 result|4 switch_mode_request_response #2 result|7 create_plan_request_response #3 result|8 setup_vm_environment_result #4 result|9 web_fetch_request_response #5 result|10 pr_management_result #6 result|11 mcp_auth_request_response #7 result|12 generate_image_request_response #8 result|13 replace_env_result #9 result|14 connect_scm_request_response #10 result", WebSearchRequestResponse, AskQuestionInteractionResponse, SwitchModeRequestResponse, CreatePlanRequestResponse, SetupVmEnvironmentResult, WebFetchRequestResponse, PrManagementResult, McpAuthRequestResponse, GenerateImageRequestResponse, ReplaceEnvResult, ConnectScmRequestResponse];
      }
    };
    AskQuestionInteractionQuery = class _AskQuestionInteractionQuery extends __protoMessage386 {
      constructor(data) {
        super();
        this.toolCallId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AskQuestionInteractionQuery().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AskQuestionInteractionQuery().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AskQuestionInteractionQuery().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AskQuestionInteractionQuery, a, b2);
      }
      static $() {
        return ["AskQuestionInteractionQuery|1 args #0|2 tool_call_id 9", AskQuestionArgs];
      }
    };
    AskQuestionInteractionResponse = class _AskQuestionInteractionResponse extends __protoMessage386 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AskQuestionInteractionResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AskQuestionInteractionResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AskQuestionInteractionResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AskQuestionInteractionResponse, a, b2);
      }
      static $() {
        return ["AskQuestionInteractionResponse|1 result #0", AskQuestionResult];
      }
    };
    TaskToolCallArgsProto = class _TaskToolCallArgsProto extends __protoMessage386 {
      constructor(data) {
        super();
        this.description = "";
        this.prompt = "";
        this.subagentType = "";
        this.attachments = [];
        this.environment = SubagentExecutionEnvironment.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TaskToolCallArgsProto().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TaskToolCallArgsProto().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TaskToolCallArgsProto().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskToolCallArgsProto, a, b2);
      }
      static $() {
        return ["TaskToolCallArgsProto|1 description 9|2 prompt 9|3 model 9?|4 subagent_type 9|5 resume 9?|6 readonly 8?|7 run_in_background 8?|8 attachments 9*|9 environment #0|10 cloud_base_branch 9?|11 cloud_requested_environment_build_id 9?|12 machine #1?|13 interrupt 8?", SubagentExecutionEnvironment, TargetMachine];
      }
    };
    SubagentCredentials = class _SubagentCredentials extends __protoMessage386 {
      constructor(data) {
        super();
        this.credentials = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SubagentCredentials().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SubagentCredentials().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SubagentCredentials().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SubagentCredentials, a, b2);
      }
      static $() {
        return ["SubagentCredentials|1 api_key_credentials #0 credentials|2 azure_credentials #1 credentials|3 bedrock_credentials #2 credentials", ApiKeyCredentials, AzureCredentials, BedrockCredentials];
      }
    };
    CloudSubagentInheritedContext = class _CloudSubagentInheritedContext extends __protoMessage386 {
      constructor(data) {
        super();
        this.resolved = false;
        this.inlineMcpConfigBlobId = new Uint8Array(0);
        this.teamMcpServerNames = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CloudSubagentInheritedContext().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CloudSubagentInheritedContext().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CloudSubagentInheritedContext().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CloudSubagentInheritedContext, a, b2);
      }
      static $() {
        return ["CloudSubagentInheritedContext|1 automation_run_bc_id 9?|3 inline_mcp_config_json 9?|4 resolved 8|5 inline_mcp_config_blob_id 12|6 team_mcp_server_names 9*"];
      }
    };
    PreparedTaskSubagent = class _PreparedTaskSubagent extends __protoMessage386 {
      constructor(data) {
        super();
        this.subagentId = "";
        this.subagentTypeName = "";
        this.analyticsSubagentType = "";
        this.resolvedModelId = "";
        this.effectiveReadonly = false;
        this.useAskModeForSubagent = false;
        this.initialTurnsCount = 0;
        this.subagentRequestId = "";
        this.toolCallId = "";
        this.isResume = false;
        this.taskPrompt = "";
        this.taskDescription = "";
        this.parentModelName = "";
        this.enableExecuteHookExec = false;
        this.configuredSteps = [];
        this.readonlyShellEnabled = false;
        this.toolName = "";
        this.resolvedModelParameters = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PreparedTaskSubagent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PreparedTaskSubagent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PreparedTaskSubagent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PreparedTaskSubagent, a, b2);
      }
      static $() {
        return ["PreparedTaskSubagent|1 subagent_id 9|2 subagent_type_name 9|3 subagent_type #0|4 analytics_subagent_type 9|5 resolved_model_id 9|6 effective_readonly 8|7 use_ask_mode_for_subagent 8|8 conversation_state #1|9 initial_action #2|10 initial_turns_count 13|11 subagent_request_id 9|12 tool_call_id 9|13 is_resume 8|14 parent_request_id 9?|15 root_parent_request_id 9?|16 task_prompt 9|17 task_description 9|18 selected_context #3?|19 plugin 9?|20 marketplace 9?|21 parent_model_name 9|22 raw_args #4|23 subagent_credentials #5|25 result_suffix 9?|26 enable_execute_hook_exec 8|27 configured_steps 9*|28 readonly_shell_enabled 8|29 tool_name 9|30 prepared_timestamp_unix_ms 3?|31 plugin_id 9?|32 marketplace_id 9?|33 subagent_source 9?|34 cloud_subagent_bc_id 9?|35 provider_tool_name 9?|36 inherited_context #6?|37 usage_uuid 9?|38 resolved_model_parameters #7*", SubagentType, ConversationStateStructure, ConversationAction, SelectedContext, TaskToolCallArgsProto, SubagentCredentials, CloudSubagentInheritedContext, RequestedModel_ModelParameterValue];
      }
    };