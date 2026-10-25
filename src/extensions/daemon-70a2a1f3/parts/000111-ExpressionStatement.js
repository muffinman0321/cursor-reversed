ConversationState = class _ConversationState extends __protoMessage386 {
      constructor(data) {
        super();
        this.rootPromptMessagesJson = [];
        this.turns = [];
        this.todos = [];
        this.pendingToolCalls = [];
        this.fileStates = {};
        this.summaryArchives = [];
        this.plans = {};
        this.communicateUpdateHistory = [];
        this.communicateUpdateStatesByParentToolCallId = {};
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationState().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationState().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationState().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationState, a, b2);
      }
      static $() {
        return ["ConversationState|1 root_prompt_messages_json 9*|8 turns #0*|3 todos #1*|4 pending_tool_calls 9*|5 token_details #2|6 summary #3?|7 plan #4?|9 summary_archive #5?|10 file_states 9,#6|11 summary_archives #5*|12 plans 9,#7|13 communicate_update_history #8*|14 communicate_update_final_summary 9?|15 communicate_update_completed_subtitle 9?|16 communicate_update_states_by_parent_tool_call_id 9,#9", ConversationTurn, TodoItem, ConversationTokenDetails, ConversationSummary, ConversationPlan, ConversationSummaryArchive, FileState, PlanRegistryEntry, CommunicateUpdateHistoryEntry, CommunicateUpdateTurnState];
      }
    };
    CommunicateUpdateHistoryEntry = class _CommunicateUpdateHistoryEntry extends __protoMessage386 {
      constructor(data) {
        super();
        this.step = "";
        this.messageIndex = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CommunicateUpdateHistoryEntry().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CommunicateUpdateHistoryEntry().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CommunicateUpdateHistoryEntry().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CommunicateUpdateHistoryEntry, a, b2);
      }
      static $() {
        return ["CommunicateUpdateHistoryEntry|1 step 9|3 message_index 13"];
      }
    };
    CommunicateUpdateTurnState = class _CommunicateUpdateTurnState extends __protoMessage386 {
      constructor(data) {
        super();
        this.history = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CommunicateUpdateTurnState().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CommunicateUpdateTurnState().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CommunicateUpdateTurnState().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CommunicateUpdateTurnState, a, b2);
      }
      static $() {
        return ["CommunicateUpdateTurnState|1 history #0*|2 final_summary 9?|3 completed_subtitle 9?", CommunicateUpdateHistoryEntry];
      }
    };
    SubagentPersistedState = class _SubagentPersistedState extends __protoMessage386 {
      constructor(data) {
        super();
        this.createdTimestampMs = protoInt64.zero;
        this.lastUsedTimestampMs = protoInt64.zero;
        this.environment = SubagentExecutionEnvironment.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SubagentPersistedState().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SubagentPersistedState().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SubagentPersistedState().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SubagentPersistedState, a, b2);
      }
      static $() {
        return ["SubagentPersistedState|1 conversation_state #0|2 created_timestamp_ms 4|3 last_used_timestamp_ms 4|4 subagent_type #1|5 model_id 9?|6 environment #2|7 cloud_subagent #3?|8 first_class_bc_id 9?|9 cloud_requested_environment_build_id 9?|10 machine #4?", ConversationStateStructure, SubagentType, SubagentExecutionEnvironment, CloudSubagentReference, TargetMachine];
      }
    };
    CloudSubagentReference = class _CloudSubagentReference extends __protoMessage386 {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CloudSubagentReference().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CloudSubagentReference().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CloudSubagentReference().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CloudSubagentReference, a, b2);
      }
      static $() {
        return ["CloudSubagentReference|1 bc_id 9|2 transcript_path 9?"];
      }
    };
    TrackedGitRepo = class _TrackedGitRepo extends __protoMessage386 {
      constructor(data) {
        super();
        this.repoPath = "";
        this.branchName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TrackedGitRepo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TrackedGitRepo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TrackedGitRepo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TrackedGitRepo, a, b2);
      }
      static $() {
        return ["TrackedGitRepo|1 repo_path 9|2 branch_name 9"];
      }
    };
    ConversationStateStructure = class _ConversationStateStructure extends __protoMessage386 {
      constructor(data) {
        super();
        this.rootPromptMessagesJson = [];
        this.turns = [];
        this.todos = [];
        this.pendingToolCalls = [];
        this.previousWorkspaceUris = [];
        this.fileStates = {};
        this.fileStatesV2 = {};
        this.summaryArchives = [];
        this.turnTimings = [];
        this.subagentStates = {};
        this.selfSummaryCount = 0;
        this.readPaths = [];
        this.plans = {};
        this.trackedGitRepoBranches = [];
        this.communicateUpdateHistory = [];
        this.subagentThreads = {};
        this.communicateUpdateStatesByParentToolCallId = {};
        this.subagentRunsByParentToolCallId = {};
        this.subagentStateRefs = {};
        this.completedAskQuestionToolCallIds = [];
        this.durableSkillBlocks = [];
        this.recentUserMessageIds = [];
        this.mentionedAgentIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationStateStructure().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationStateStructure().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationStateStructure().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationStateStructure, a, b2);
      }
      static $() {
        return ["ConversationStateStructure|1 root_prompt_messages_json 12*|8 turns 12*|3 todos 12*|4 pending_tool_calls 9*|5 token_details #0|6 summary 12?|7 plan 12?|9 previous_workspace_uris 9*|10 mode #1?|11 summary_archive 12?|12 file_states 9,12|15 file_states_v2 9,#2|13 summary_archives 12*|14 turn_timings #3*|16 subagent_states 9,#4|17 self_summary_count 13|18 read_paths 9*|19 active_branch_name 9?|20 plans 9,#5|21 tracked_git_repo_branches #6*|22 agent_type 9?|23 communicate_update_history #7*|24 subagent_threads 9,9|25 communicate_update_final_summary 9?|28 communicate_update_completed_subtitle 9?|29 communicate_update_states_by_parent_tool_call_id 9,#8|30 subagent_runs_by_parent_tool_call_id 9,#9|26 conversation_started_timestamp_ms 4?|27 conversation_started_time_zone 9?|31 subagent_state_refs 9,12|32 goal_state #10?|33 is_root_project_conversation 8?|34 completed_ask_question_tool_call_ids 9*|35 durable_skill_blocks 9*|36 durable_custom_mode_id 9?|37 message_count_at_last_compaction 13?|38 recent_user_message_ids 9*|39 recent_user_message_ids_older_turn_count 13?|40 turn_telemetry #11?|42 mentioned_agent_ids 9*", ConversationTokenDetails, AgentMode, FileStateStructure, StepTiming, SubagentPersistedState, PlanRegistryEntry, TrackedGitRepo, CommunicateUpdateHistoryEntry, CommunicateUpdateTurnState, SubagentRunState, GoalState, TurnTelemetryState];
      }
    };
    ThinkingDetails = class _ThinkingDetails extends __protoMessage386 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ThinkingDetails().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ThinkingDetails().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ThinkingDetails().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ThinkingDetails, a, b2);
      }
      static $() {
        return ["ThinkingDetails"];
      }
    };
    ClientLlmGatewayCredential = class _ClientLlmGatewayCredential extends __protoMessage386 {
      constructor(data) {
        super();
        this.bearerToken = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ClientLlmGatewayCredential().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ClientLlmGatewayCredential().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ClientLlmGatewayCredential().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ClientLlmGatewayCredential, a, b2);
      }
      static $() {
        return ["ClientLlmGatewayCredential|1 bearer_token 9"];
      }
    };
    ModelDetails2 = class _ModelDetails extends __protoMessage386 {
      constructor(data) {
        super();
        this.modelId = "";
        this.displayModelId = "";
        this.displayName = "";
        this.displayNameShort = "";
        this.aliases = [];
        this.credentials = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ModelDetails().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ModelDetails().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ModelDetails().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ModelDetails, a, b2);
      }
      static $() {
        return ["ModelDetails|1 model_id 9|3 display_model_id 9|4 display_name 9|5 display_name_short 9|6 aliases 9*|2 thinking_details #0?|7 max_mode 8?|8 api_key_credentials #1 credentials|9 azure_credentials #2 credentials|10 bedrock_credentials #3 credentials", ThinkingDetails, ApiKeyCredentials, AzureCredentials, BedrockCredentials];
      }
    };
    SubagentModelOverride = class _SubagentModelOverride extends __protoMessage386 {
      constructor(data) {
        super();
        this.subagentType = "";
        this.selection = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SubagentModelOverride().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SubagentModelOverride().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SubagentModelOverride().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SubagentModelOverride, a, b2);
      }
      static $() {
        return ["SubagentModelOverride|1 subagent_type 9|2 model #0 selection|3 inherit 8 selection|4 disabled 8 selection", RequestedModel];
      }
    };
    PreFetchedBlob = class _PreFetchedBlob extends __protoMessage386 {
      constructor(data) {
        super();
        this.id = new Uint8Array(0);
        this.value = new Uint8Array(0);
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PreFetchedBlob().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PreFetchedBlob().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PreFetchedBlob().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PreFetchedBlob, a, b2);
      }
      static $() {
        return ["PreFetchedBlob|1 id 12|2 value 12"];
      }
    };
    AgentRunRequest = class _AgentRunRequest extends __protoMessage386 {
      constructor(data) {
        super();
        this.selectedSubagentModels = [];
        this.selectedSubagentModelDetails = [];
        this.preFetchedBlobs = [];
        this.subagentModelOverrides = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentRunRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentRunRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentRunRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentRunRequest, a, b2);
      }
      static $() {
        return ["AgentRunRequest|1 conversation_state #0|2 action #1|3 model_details #2|9 requested_model #3?|4 mcp_tools #4|5 conversation_id 9?|6 mcp_file_system_options #5?|7 skill_options #6?|8 custom_system_prompt 9?|11 subagent_type_name 9?|12 exclude_workspace_context 8?|13 harness 9?|14 selected_subagent_models #3*|15 selected_subagent_model_details #2*|16 conversation_group_id 9?|17 pre_fetched_blobs #7*|18 dev_raw_model_slug 9?|19 client_supports_inline_images 8?|20 subagent_model_overrides #8*|21 can_create_cloud_subagents 8?|22 suppress_subagent_progress_update_tool 8?|23 client_supports_send_to_user 8?|24 computer_use_coordinate_mode 9?|25 run_id 9?|26 agent_session_id 9?|28 client_supports_routed_model_update 8?|29 system_prompt_spec #9?|30 client_llm_gateway_credential #10?|31 client_supports_preview_card 8?|32 started_as_new_project 8?|33 first_project_onboarding 8?|34 next_interaction_query_id 13?", ConversationStateStructure, ConversationAction, ModelDetails2, RequestedModel, McpTools, McpFileSystemOptions, SkillOptions, PreFetchedBlob, SubagentModelOverride, SystemPromptSpec, ClientLlmGatewayCredential];
      }
    };
    TextDeltaUpdate = class _TextDeltaUpdate extends __protoMessage386 {
      constructor(data) {
        super();
        this.text = "";
        this.isServerNotice = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TextDeltaUpdate().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TextDeltaUpdate().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TextDeltaUpdate().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TextDeltaUpdate, a, b2);
      }
      static $() {
        return ["TextDeltaUpdate|1 text 9|2 is_server_notice 8"];
      }
    };
    RoutedModelUpdate = class _RoutedModelUpdate extends __protoMessage386 {
      constructor(data) {
        super();
        this.displayName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RoutedModelUpdate().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RoutedModelUpdate().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RoutedModelUpdate().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RoutedModelUpdate, a, b2);
      }
      static $() {
        return ["RoutedModelUpdate|1 display_name 9"];
      }
    };
    ToolCallStartedUpdate = class _ToolCallStartedUpdate extends __protoMessage386 {
      constructor(data) {
        super();
        this.callId = "";
        this.modelCallId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ToolCallStartedUpdate().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ToolCallStartedUpdate().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ToolCallStartedUpdate().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ToolCallStartedUpdate, a, b2);
      }
      static $() {
        return ["ToolCallStartedUpdate|1 call_id 9|2 tool_call #0|3 model_call_id 9", ToolCall];
      }
    };
    ToolCallCompletedUpdate = class _ToolCallCompletedUpdate extends __protoMessage386 {
      constructor(data) {
        super();
        this.callId = "";
        this.modelCallId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ToolCallCompletedUpdate().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ToolCallCompletedUpdate().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ToolCallCompletedUpdate().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ToolCallCompletedUpdate, a, b2);
      }
      static $() {
        return ["ToolCallCompletedUpdate|1 call_id 9|2 tool_call #0|3 model_call_id 9", ToolCall];
      }
    };
    ToolCallDeltaUpdate = class _ToolCallDeltaUpdate extends __protoMessage386 {
      constructor(data) {
        super();
        this.callId = "";
        this.modelCallId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ToolCallDeltaUpdate().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ToolCallDeltaUpdate().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ToolCallDeltaUpdate().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ToolCallDeltaUpdate, a, b2);
      }
      static $() {
        return ["ToolCallDeltaUpdate|1 call_id 9|2 tool_call_delta #0|3 model_call_id 9", ToolCallDelta];
      }
    };
    PartialToolCallUpdate = class _PartialToolCallUpdate extends __protoMessage386 {
      constructor(data) {
        super();
        this.callId = "";
        this.argsTextDelta = "";
        this.modelCallId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PartialToolCallUpdate().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PartialToolCallUpdate().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PartialToolCallUpdate().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PartialToolCallUpdate, a, b2);
      }
      static $() {
        return ["PartialToolCallUpdate|1 call_id 9|2 tool_call #0|3 args_text_delta 9|4 model_call_id 9", ToolCall];
      }
    };
    ThinkingDeltaUpdate = class _ThinkingDeltaUpdate extends __protoMessage386 {
      constructor(data) {
        super();
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ThinkingDeltaUpdate().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ThinkingDeltaUpdate().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ThinkingDeltaUpdate().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ThinkingDeltaUpdate, a, b2);
      }
      static $() {
        return ["ThinkingDeltaUpdate|1 text 9|2 thinking_style #0?", ThinkingStyle];
      }
    };
    ThinkingCompletedUpdate = class _ThinkingCompletedUpdate extends __protoMessage386 {
      constructor(data) {
        super();
        this.thinkingDurationMs = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ThinkingCompletedUpdate().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ThinkingCompletedUpdate().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ThinkingCompletedUpdate().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ThinkingCompletedUpdate, a, b2);
      }
      static $() {
        return ["ThinkingCompletedUpdate|1 thinking_duration_ms 5"];
      }
    };
    TokenDeltaUpdate = class _TokenDeltaUpdate extends __protoMessage386 {
      constructor(data) {
        super();
        this.tokens = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TokenDeltaUpdate().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TokenDeltaUpdate().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TokenDeltaUpdate().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TokenDeltaUpdate, a, b2);
      }
      static $() {
        return ["TokenDeltaUpdate|1 tokens 5"];
      }
    };
    SummaryUpdate = class _SummaryUpdate extends __protoMessage386 {
      constructor(data) {
        super();
        this.summary = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SummaryUpdate().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SummaryUpdate().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SummaryUpdate().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SummaryUpdate, a, b2);
      }
      static $() {
        return ["SummaryUpdate|1 summary 9"];
      }
    };
    SummaryStartedUpdate = class _SummaryStartedUpdate extends __protoMessage386 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SummaryStartedUpdate().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SummaryStartedUpdate().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SummaryStartedUpdate().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SummaryStartedUpdate, a, b2);
      }
      static $() {
        return ["SummaryStartedUpdate"];
      }
    };
    HeartbeatUpdate = class _HeartbeatUpdate extends __protoMessage386 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _HeartbeatUpdate().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _HeartbeatUpdate().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _HeartbeatUpdate().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_HeartbeatUpdate, a, b2);
      }
      static $() {
        return ["HeartbeatUpdate"];
      }
    };
    SummaryCompletedUpdate = class _SummaryCompletedUpdate extends __protoMessage386 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SummaryCompletedUpdate().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SummaryCompletedUpdate().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SummaryCompletedUpdate().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SummaryCompletedUpdate, a, b2);
      }
      static $() {
        return ["SummaryCompletedUpdate|1 hook_message 9?|2 failed 8?"];
      }
    };
    ShellOutputDeltaUpdate = class _ShellOutputDeltaUpdate extends __protoMessage386 {
      constructor(data) {
        super();
        this.event = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ShellOutputDeltaUpdate().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ShellOutputDeltaUpdate().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ShellOutputDeltaUpdate().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ShellOutputDeltaUpdate, a, b2);
      }
      static $() {
        return ["ShellOutputDeltaUpdate|1 stdout #0 event|2 stderr #1 event|3 exit #2 event|4 start #3 event", ShellStreamStdout, ShellStreamStderr, ShellStreamExit, ShellStreamStart];
      }
    };
    TurnEndedUpdate = class _TurnEndedUpdate extends __protoMessage386 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TurnEndedUpdate().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TurnEndedUpdate().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TurnEndedUpdate().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TurnEndedUpdate, a, b2);
      }
      static $() {
        return ["TurnEndedUpdate|1 input_tokens 3?|2 output_tokens 3?|3 cache_read_tokens 3?|4 cache_write_tokens 3?|5 reasoning_tokens 3?|6 ended_at_ms 4?"];
      }
    };
    UserMessageAppendedUpdate = class _UserMessageAppendedUpdate extends __protoMessage386 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UserMessageAppendedUpdate().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UserMessageAppendedUpdate().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UserMessageAppendedUpdate().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UserMessageAppendedUpdate, a, b2);
      }
      static $() {
        return ["UserMessageAppendedUpdate|1 user_message #0", UserMessage];
      }
    };
    StepStartedUpdate = class _StepStartedUpdate extends __protoMessage386 {
      constructor(data) {
        super();
        this.stepId = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StepStartedUpdate().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StepStartedUpdate().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StepStartedUpdate().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StepStartedUpdate, a, b2);
      }
      static $() {
        return ["StepStartedUpdate|1 step_id 4"];
      }
    };
    ToolRequestsListedUpdate = class _ToolRequestsListedUpdate extends __protoMessage386 {
      constructor(data) {
        super();
        this.callCount = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ToolRequestsListedUpdate().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ToolRequestsListedUpdate().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ToolRequestsListedUpdate().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ToolRequestsListedUpdate, a, b2);
      }
      static $() {
        return ["ToolRequestsListedUpdate|1 call_count 13"];
      }
    };
    StepCompletedUpdate = class _StepCompletedUpdate extends __protoMessage386 {
      constructor(data) {
        super();
        this.stepId = protoInt64.zero;
        this.stepDurationMs = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StepCompletedUpdate().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StepCompletedUpdate().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StepCompletedUpdate().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StepCompletedUpdate, a, b2);
      }
      static $() {
        return ["StepCompletedUpdate|1 step_id 4|2 step_duration_ms 3"];
      }
    };
    ActiveBranchChange = class _ActiveBranchChange extends __protoMessage386 {
      constructor(data) {
        super();
        this.path = "";
        this.branchName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ActiveBranchChange().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ActiveBranchChange().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ActiveBranchChange().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ActiveBranchChange, a, b2);
      }
      static $() {
        return ["ActiveBranchChange|1 path 9|2 branch_name 9"];
      }
    };
    FeedbackRequestCategory = class _FeedbackRequestCategory extends __protoMessage386 {
      constructor(data) {
        super();
        this.id = "";
        this.label = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FeedbackRequestCategory().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FeedbackRequestCategory().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FeedbackRequestCategory().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FeedbackRequestCategory, a, b2);
      }
      static $() {
        return ["FeedbackRequestCategory|1 id 9|2 label 9"];
      }
    };
    FeedbackRequestCategoryGroup = class _FeedbackRequestCategoryGroup extends __protoMessage386 {
      constructor(data) {
        super();
        this.id = "";
        this.prompt = "";
        this.categories = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FeedbackRequestCategoryGroup().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FeedbackRequestCategoryGroup().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FeedbackRequestCategoryGroup().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FeedbackRequestCategoryGroup, a, b2);
      }
      static $() {
        return ["FeedbackRequestCategoryGroup|1 id 9|2 prompt 9|3 categories #0*", FeedbackRequestCategory];
      }
    };
    FeedbackRequestUpdate = class _FeedbackRequestUpdate extends __protoMessage386 {
      constructor(data) {
        super();
        this.requestId = "";
        this.categories = [];
        this.categoryGroups = [];
        this.showFormImmediately = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FeedbackRequestUpdate().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FeedbackRequestUpdate().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FeedbackRequestUpdate().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FeedbackRequestUpdate, a, b2);
      }
      static $() {
        return ["FeedbackRequestUpdate|1 request_id 9|2 canonical_model_name 9?|3 categories #0*|4 category_groups #1*|5 show_form_immediately 8|6 title 9?|7 negative_title 9?|8 comment_placeholder 9?", FeedbackRequestCategory, FeedbackRequestCategoryGroup];
      }
    };
    ResponseComparisonStarted = class _ResponseComparisonStarted extends __protoMessage386 {
      constructor(data) {
        super();
        this.displayOrder = ResponseComparisonDisplayOrder.UNSPECIFIED;
        this.parentInvocationId = "";
        this.alternateInvocationId = "";
        this.parentResponse = "";
        this.comparisonConfigId = "";
        this.alternateModelId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ResponseComparisonStarted().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ResponseComparisonStarted().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ResponseComparisonStarted().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ResponseComparisonStarted, a, b2);
      }
      static $() {
        return ["ResponseComparisonStarted|1 display_order #0|2 parent_invocation_id 9|3 alternate_invocation_id 9|4 parent_response 9|5 comparison_config_id 9|6 alternate_model_id 9", ResponseComparisonDisplayOrder];
      }
    };