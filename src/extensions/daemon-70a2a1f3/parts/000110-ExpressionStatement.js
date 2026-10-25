SummarizeAction = class _SummarizeAction extends __protoMessage386 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SummarizeAction().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SummarizeAction().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SummarizeAction().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SummarizeAction, a, b2);
      }
      static $() {
        return ["SummarizeAction"];
      }
    };
    ShellCommandAction = class _ShellCommandAction extends __protoMessage386 {
      constructor(data) {
        super();
        this.execId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ShellCommandAction().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ShellCommandAction().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ShellCommandAction().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ShellCommandAction, a, b2);
      }
      static $() {
        return ["ShellCommandAction|1 shell_command #0|2 exec_id 9", ShellCommand];
      }
    };
    StartPlanAction = class _StartPlanAction extends __protoMessage386 {
      constructor(data) {
        super();
        this.isSpec = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StartPlanAction().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StartPlanAction().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StartPlanAction().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartPlanAction, a, b2);
      }
      static $() {
        return ["StartPlanAction|1 user_message #0|2 request_context #1|3 is_spec 8", UserMessage, RequestContext];
      }
    };
    ExecutePlanAction = class _ExecutePlanAction extends __protoMessage386 {
      constructor(data) {
        super();
        this.executionMode = AgentMode.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ExecutePlanAction().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ExecutePlanAction().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ExecutePlanAction().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ExecutePlanAction, a, b2);
      }
      static $() {
        return ["ExecutePlanAction|1 request_context #0|2 plan #1?|3 plan_file_uri 9?|4 plan_file_content 9?|5 execution_mode #2|6 kickoff_message_id 9?|7 plan_id 9?|8 plan_file_path 9?", RequestContext, ConversationPlan, AgentMode];
      }
    };
    InteractionResponseMetadata = class _InteractionResponseMetadata extends __protoMessage386 {
      constructor(data) {
        super();
        this.interactionId = "";
        this.skippedQuestionIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InteractionResponseMetadata().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InteractionResponseMetadata().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InteractionResponseMetadata().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InteractionResponseMetadata, a, b2);
      }
      static $() {
        return ["InteractionResponseMetadata|1 interaction_id 9|2 response #0?|3 skipped_question_ids 9*", InteractionResponse];
      }
    };
    SubscriptionEventDisplay = class _SubscriptionEventDisplay extends __protoMessage386 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SubscriptionEventDisplay().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SubscriptionEventDisplay().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SubscriptionEventDisplay().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SubscriptionEventDisplay, a, b2);
      }
      static $() {
        return ["SubscriptionEventDisplay|1 display_label 9?|2 resource_url 9?|3 subscription_id 9?"];
      }
    };
    UserDisplayInfo = class _UserDisplayInfo extends __protoMessage386 {
      constructor(data) {
        super();
        this.userId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UserDisplayInfo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UserDisplayInfo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UserDisplayInfo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UserDisplayInfo, a, b2);
      }
      static $() {
        return ["UserDisplayInfo|1 user_id 5|2 display_name 9?|3 email 9?|4 profile_picture_url 9?"];
      }
    };
    ExecutePlanInfo = class _ExecutePlanInfo extends __protoMessage386 {
      constructor(data) {
        super();
        this.planId = "";
        this.planTitle = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ExecutePlanInfo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ExecutePlanInfo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ExecutePlanInfo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ExecutePlanInfo, a, b2);
      }
      static $() {
        return ["ExecutePlanInfo|1 plan_id 9|2 plan_title 9"];
      }
    };
    ProjectDetails = class _ProjectDetails extends __protoMessage386 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ProjectDetails().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ProjectDetails().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ProjectDetails().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ProjectDetails, a, b2);
      }
      static $() {
        return ["ProjectDetails|1 name 9?|2 subagent #0?|3 side_chat #1?|4 init_description 9?", ProjectSubagentDetails, ProjectSideChatDetails];
      }
    };
    ProjectSubagentDetails = class _ProjectSubagentDetails extends __protoMessage386 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ProjectSubagentDetails().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ProjectSubagentDetails().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ProjectSubagentDetails().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ProjectSubagentDetails, a, b2);
      }
      static $() {
        return ["ProjectSubagentDetails|2 store_dir 9?"];
      }
    };
    ProjectSideChatDetails = class _ProjectSideChatDetails extends __protoMessage386 {
      constructor(data) {
        super();
        this.storeDir = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ProjectSideChatDetails().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ProjectSideChatDetails().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ProjectSideChatDetails().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ProjectSideChatDetails, a, b2);
      }
      static $() {
        return ["ProjectSideChatDetails|1 store_dir 9"];
      }
    };
    UserMessage = class _UserMessage extends __protoMessage386 {
      constructor(data) {
        super();
        this.text = "";
        this.messageId = "";
        this.mode = AgentMode.UNSPECIFIED;
        this.conversationStateBlobId = new Uint8Array(0);
        this.hookAdditionalContexts = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UserMessage().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UserMessage().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UserMessage().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UserMessage, a, b2);
      }
      static $() {
        return ["UserMessage|1 text 9|2 message_id 9|3 selected_context #0?|4 mode #1|5 is_simulated_msg 8?|6 best_of_n_group_id 9?|7 try_use_best_of_n_promotion 8?|8 rich_text 9?|9 simulated_msg_reason #2?|10 conversation_state_blob_id 12|11 subagent_system_reminder 9?|13 triggering_user_info #3?|14 execute_plan_info #4?|15 simulated_message_metadata #5?|16 prompt_reference_id 9?|17 thread_id 9?|18 text_blob_id 12?|19 rich_text_blob_id 12?|21 hook_additional_contexts #6*|22 custom_mode_intent #7?|23 project_details #8?|24 turn_steer 8?|25 started_at_ms 4?|26 completed_at_ms 4?|27 sent_by_agent_id 9?|28 sent_by_voice_call 8?|29 sender #9?|30 forked_context 9?|31 reply_to 9?", SelectedContext, AgentMode, SimulatedMsgReason, TriggeringUserInfo, ExecutePlanInfo, UserMessage_SimulatedMessageMetadata, HookAdditionalContext, CustomModeIntent, ProjectDetails, MessageSender];
      }
    };
    UserMessage_SimulatedMessageMetadata = class _UserMessage_SimulatedMessageMetadata extends __protoMessage386 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UserMessage_SimulatedMessageMetadata().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UserMessage_SimulatedMessageMetadata().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UserMessage_SimulatedMessageMetadata().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UserMessage_SimulatedMessageMetadata, a, b2);
      }
      static $() {
        return ["UserMessage.SimulatedMessageMetadata|1 title 9?|2 task_id 9?|3 fsd_finding_action 9?|4 url 9?|5 subscription_source #0?|6 subscription_event_display #1?|7 interaction_response #2?", SubscriptionSource, SubscriptionEventDisplay, InteractionResponseMetadata];
      }
    };
    MessageSender = class _MessageSender extends __protoMessage386 {
      constructor(data) {
        super();
        this.kind = MessageSender_Kind.UNSPECIFIED;
        this.id = "";
        this.displayName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _MessageSender().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _MessageSender().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _MessageSender().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MessageSender, a, b2);
      }
      static $() {
        return ["MessageSender|1 kind #0|2 id 9|3 display_name 9", MessageSender_Kind];
      }
    };
    MessageSender_Kind = enumType2(proto3, __protoPackage87, "MessageSender.Kind", [[0, "UNSPECIFIED"], [1, "AGENT"], [2, "VOICE_CALL"], [3, "MAIN_BOT"], [4, "PROJECT"]], 1);
    AssistantMessage = class _AssistantMessage extends __protoMessage386 {
      constructor(data) {
        super();
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AssistantMessage().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AssistantMessage().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AssistantMessage().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AssistantMessage, a, b2);
      }
      static $() {
        return ["AssistantMessage|1 text 9|2 started_at_ms 4?|3 completed_at_ms 4?"];
      }
    };
    ThinkingMessage = class _ThinkingMessage extends __protoMessage386 {
      constructor(data) {
        super();
        this.text = "";
        this.durationMs = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ThinkingMessage().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ThinkingMessage().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ThinkingMessage().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ThinkingMessage, a, b2);
      }
      static $() {
        return ["ThinkingMessage|1 text 9|2 duration_ms 13|3 started_at_ms 4?|4 completed_at_ms 4?"];
      }
    };
    ShellCommand = class _ShellCommand extends __protoMessage386 {
      constructor(data) {
        super();
        this.command = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ShellCommand().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ShellCommand().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ShellCommand().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ShellCommand, a, b2);
      }
      static $() {
        return ["ShellCommand|1 command 9"];
      }
    };
    ShellOutput = class _ShellOutput extends __protoMessage386 {
      constructor(data) {
        super();
        this.stdout = "";
        this.stderr = "";
        this.exitCode = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ShellOutput().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ShellOutput().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ShellOutput().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ShellOutput, a, b2);
      }
      static $() {
        return ["ShellOutput|1 stdout 9|2 stderr 9|3 exit_code 5"];
      }
    };
    ConversationTurn = class _ConversationTurn extends __protoMessage386 {
      constructor(data) {
        super();
        this.turn = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationTurn().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationTurn().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationTurn().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationTurn, a, b2);
      }
      static $() {
        return ["ConversationTurn|1 agent_conversation_turn #0 turn|2 shell_conversation_turn #1 turn", AgentConversationTurn, ShellConversationTurn];
      }
    };
    ConversationPlan = class _ConversationPlan extends __protoMessage386 {
      constructor(data) {
        super();
        this.plan = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationPlan().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationPlan().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationPlan().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationPlan, a, b2);
      }
      static $() {
        return ["ConversationPlan|1 plan 9"];
      }
    };
    PlanRegistryEntry = class _PlanRegistryEntry extends __protoMessage386 {
      constructor(data) {
        super();
        this.id = "";
        this.path = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PlanRegistryEntry().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PlanRegistryEntry().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PlanRegistryEntry().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PlanRegistryEntry, a, b2);
      }
      static $() {
        return ["PlanRegistryEntry|1 id 9|2 path 9"];
      }
    };
    GoalState = class _GoalState extends __protoMessage386 {
      constructor(data) {
        super();
        this.conversationId = "";
        this.goalId = "";
        this.objective = "";
        this.status = GoalStatus.UNSPECIFIED;
        this.idleContinuationsWithoutToolCalls = 0;
        this.continuationCount = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GoalState().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GoalState().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GoalState().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GoalState, a, b2);
      }
      static $() {
        return ["GoalState|1 conversation_id 9|2 goal_id 9|3 objective 9|4 status #0|5 idle_continuations_without_tool_calls 13|6 active_duration_ms 4?|7 last_accrued_at_ms 4?|8 continuation_count 13|9 agent_session_id 9?|11 context_tokens_added 3?", GoalStatus];
      }
    };
    ConversationTurnStructure = class _ConversationTurnStructure extends __protoMessage386 {
      constructor(data) {
        super();
        this.turn = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationTurnStructure().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationTurnStructure().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationTurnStructure().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationTurnStructure, a, b2);
      }
      static $() {
        return ["ConversationTurnStructure|1 agent_conversation_turn #0 turn|2 shell_conversation_turn #1 turn", AgentConversationTurnStructure, ShellConversationTurnStructure];
      }
    };
    AgentConversationTurn = class _AgentConversationTurn extends __protoMessage386 {
      constructor(data) {
        super();
        this.steps = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentConversationTurn().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentConversationTurn().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentConversationTurn().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentConversationTurn, a, b2);
      }
      static $() {
        return ["AgentConversationTurn|1 user_message #0|2 steps #1*|3 request_id 9?", UserMessage, ConversationStep];
      }
    };
    AgentConversationTurnStructure = class _AgentConversationTurnStructure extends __protoMessage386 {
      constructor(data) {
        super();
        this.userMessage = new Uint8Array(0);
        this.steps = [];
        this.sendMessageStepIndices = [];
        this.subagentDispatchSteps = [];
        this.dynamicToolNames = [];
        this.longReasoningReminderExposureLogged = false;
        this.assistantTextStepIndices = [];
        this.appSecretsRequestStepIndices = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentConversationTurnStructure().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentConversationTurnStructure().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentConversationTurnStructure().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentConversationTurnStructure, a, b2);
      }
      static $() {
        return ["AgentConversationTurnStructure|1 user_message 12|2 steps 12*|3 request_id 9?|4 encrypted_model 9?|5 dynamic_tool_count 13?|6 send_message_step_indices 13*|7 routed_model_display_name 9?|8 subagent_dispatch_steps #0*|9 dynamic_tool_names 9*|10 user_message_id 9?|11 long_reasoning_reminder #1?|12 long_reasoning_reminder_exposure_logged 8|13 assistant_text_step_indices 13*|14 assistant_text_steps_recorded 8?|15 app_secrets_request_step_indices 13*", SubagentDispatchStep, LongReasoningReminderState];
      }
    };
    LongReasoningReminderState = class _LongReasoningReminderState extends __protoMessage386 {
      constructor(data) {
        super();
        this.remainingDelayCalls = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _LongReasoningReminderState().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _LongReasoningReminderState().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _LongReasoningReminderState().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LongReasoningReminderState, a, b2);
      }
      static $() {
        return ["LongReasoningReminderState|1 remaining_delay_calls 13"];
      }
    };
    ShellConversationTurn = class _ShellConversationTurn extends __protoMessage386 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ShellConversationTurn().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ShellConversationTurn().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ShellConversationTurn().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ShellConversationTurn, a, b2);
      }
      static $() {
        return ["ShellConversationTurn|1 shell_command #0|2 shell_output #1", ShellCommand, ShellOutput];
      }
    };
    ShellConversationTurnStructure = class _ShellConversationTurnStructure extends __protoMessage386 {
      constructor(data) {
        super();
        this.shellCommand = new Uint8Array(0);
        this.shellOutput = new Uint8Array(0);
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ShellConversationTurnStructure().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ShellConversationTurnStructure().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ShellConversationTurnStructure().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ShellConversationTurnStructure, a, b2);
      }
      static $() {
        return ["ShellConversationTurnStructure|1 shell_command 12|2 shell_output 12"];
      }
    };
    ConversationSummary = class _ConversationSummary extends __protoMessage386 {
      constructor(data) {
        super();
        this.summary = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationSummary().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationSummary().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationSummary().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationSummary, a, b2);
      }
      static $() {
        return ["ConversationSummary|1 summary 9"];
      }
    };
    ConversationSummaryArchive = class _ConversationSummaryArchive extends __protoMessage386 {
      constructor(data) {
        super();
        this.summarizedMessages = [];
        this.summary = "";
        this.windowTail = 0;
        this.summaryMessage = new Uint8Array(0);
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationSummaryArchive().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationSummaryArchive().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationSummaryArchive().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationSummaryArchive, a, b2);
      }
      static $() {
        return ["ConversationSummaryArchive|1 summarized_messages 12*|2 summary 9|3 window_tail 13|4 summary_message 12"];
      }
    };
    PromptTokenBreakdownCategory = class _PromptTokenBreakdownCategory extends __protoMessage386 {
      constructor(data) {
        super();
        this.id = "";
        this.label = "";
        this.estimatedTokens = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PromptTokenBreakdownCategory().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PromptTokenBreakdownCategory().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PromptTokenBreakdownCategory().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PromptTokenBreakdownCategory, a, b2);
      }
      static $() {
        return ["PromptTokenBreakdownCategory|1 id 9|2 label 9|3 estimated_tokens 13|4 character_count 13?"];
      }
    };
    PromptTokenBreakdownSnapshot = class _PromptTokenBreakdownSnapshot extends __protoMessage386 {
      constructor(data) {
        super();
        this.totalUsedTokens = 0;
        this.maxTokens = 0;
        this.categories = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PromptTokenBreakdownSnapshot().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PromptTokenBreakdownSnapshot().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PromptTokenBreakdownSnapshot().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PromptTokenBreakdownSnapshot, a, b2);
      }
      static $() {
        return ["PromptTokenBreakdownSnapshot|1 total_used_tokens 13|2 max_tokens 13|3 categories #0*", PromptTokenBreakdownCategory];
      }
    };
    PromptContextSourceRef = class _PromptContextSourceRef extends __protoMessage386 {
      constructor(data) {
        super();
        this.sourceType = "";
        this.messageIndex = 0;
        this.contentPath = "";
        this.startOffset = 0;
        this.endOffset = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PromptContextSourceRef().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PromptContextSourceRef().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PromptContextSourceRef().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PromptContextSourceRef, a, b2);
      }
      static $() {
        return ["PromptContextSourceRef|1 source_type 9|3 message_index 13|4 content_path 9|5 start_offset 13|6 end_offset 13"];
      }
    };
    PromptContextNode = class _PromptContextNode extends __protoMessage386 {
      constructor(data) {
        super();
        this.id = "";
        this.kind = "";
        this.label = "";
        this.categoryId = "";
        this.estimatedTokens = 0;
        this.characterCount = 0;
        this.contentAvailable = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PromptContextNode().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PromptContextNode().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PromptContextNode().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PromptContextNode, a, b2);
      }
      static $() {
        return ["PromptContextNode|1 id 9|2 parent_id 9?|3 kind 9|4 label 9|5 category_id 9|6 estimated_tokens 13|7 character_count 13|9 content_available 8|11 source #0?|12 inline_content 9?", PromptContextSourceRef];
      }
    };
    PromptContextUsageTree = class _PromptContextUsageTree extends __protoMessage386 {
      constructor(data) {
        super();
        this.schemaVersion = 0;
        this.nodes = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PromptContextUsageTree().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PromptContextUsageTree().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PromptContextUsageTree().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PromptContextUsageTree, a, b2);
      }
      static $() {
        return ["PromptContextUsageTree|1 schema_version 13|2 nodes #0*", PromptContextNode];
      }
    };
    ConversationTokenDetails = class _ConversationTokenDetails extends __protoMessage386 {
      constructor(data) {
        super();
        this.usedTokens = 0;
        this.maxTokens = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationTokenDetails().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationTokenDetails().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationTokenDetails().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationTokenDetails, a, b2);
      }
      static $() {
        return ["ConversationTokenDetails|1 used_tokens 13|2 max_tokens 13|3 breakdown #0?|4 prompt_context_usage_tree #1?", PromptTokenBreakdownSnapshot, PromptContextUsageTree];
      }
    };
    FileState = class _FileState extends __protoMessage386 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FileState().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FileState().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FileState().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FileState, a, b2);
      }
      static $() {
        return ["FileState|1 content 9?|2 initial_content 9?"];
      }
    };
    FileStateStructure = class _FileStateStructure extends __protoMessage386 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FileStateStructure().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FileStateStructure().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FileStateStructure().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FileStateStructure, a, b2);
      }
      static $() {
        return ["FileStateStructure|1 content 12?|2 initial_content 12?"];
      }
    };
    StepTiming = class _StepTiming extends __protoMessage386 {
      constructor(data) {
        super();
        this.durationMs = protoInt64.zero;
        this.timestampMs = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StepTiming().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StepTiming().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StepTiming().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StepTiming, a, b2);
      }
      static $() {
        return ["StepTiming|1 duration_ms 4|2 timestamp_ms 4"];
      }
    };
    TurnTelemetryState = class _TurnTelemetryState extends __protoMessage386 {
      constructor(data) {
        super();
        this.completedTurnCountCapped = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TurnTelemetryState().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TurnTelemetryState().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TurnTelemetryState().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TurnTelemetryState, a, b2);
      }
      static $() {
        return ["TurnTelemetryState|1 completed_turn_count_capped 13|2 last_completed_turn_timestamp_ms 4?"];
      }
    };