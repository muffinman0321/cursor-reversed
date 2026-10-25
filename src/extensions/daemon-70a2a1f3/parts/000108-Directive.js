"use strict";

    init_esm2();
    init_subagents_pb();
    init_shell_tool_pb();
    init_delete_tool_pb();
    init_glob_tool_pb();
    init_grep_tool_pb();
    init_read_tool_pb();
    init_todo_tool_pb();
    init_edit_tool_pb();
    init_ls_tool_pb();
    init_read_lints_tool_pb();
    init_mcp_tool_pb();
    init_semsearch_tool_pb();
    init_create_plan_tool_pb();
    init_web_search_tool_pb();
    init_mcp_resource_tool_pb();
    init_apply_agent_diff_tool_pb();
    init_ask_question_tool_pb();
    init_fetch_tool_pb();
    init_switch_mode_tool_pb();
    init_generate_image_tool_pb();
    init_record_screen_tool_pb();
    init_computer_use_tool_pb();
    init_write_shell_stdin_tool_pb();
    init_reflect_tool_pb();
    init_setup_vm_environment_tool_pb();
    init_start_grind_execution_tool_pb();
    init_start_grind_planning_tool_pb();
    init_web_fetch_tool_pb();
    init_report_bugfix_results_tool_pb();
    init_ai_attribution_tool_pb();
    init_pr_management_tool_pb();
    init_mcp_auth_tool_pb();
    init_await_tool_pb();
    init_blame_by_file_path_tool_pb();
    init_get_mcp_tools_tool_pb();
    init_report_bug_tool_pb();
    init_communicate_update_tool_pb();
    init_send_final_summary_tool_pb();
    init_replace_env_tool_pb();
    init_edit_pr_labels_tool_pb();
    init_record_ci_investigation_findings_tool_pb();
    init_send_message_tool_pb();
    init_fetch_cloud_agent_data_tool_pb();
    init_send_to_user_tool_pb();
    init_pi_read_tool_pb();
    init_pi_bash_tool_pb();
    init_pi_edit_tool_pb();
    init_pi_write_tool_pb();
    init_pi_grep_tool_pb();
    init_pi_find_tool_pb();
    init_pi_ls_tool_pb();
    init_connect_scm_tool_pb();
    init_search_conversations_tool_pb();
    init_goal_tool_pb();
    init_coordinator_tools_pb();
    init_cloud_canvas_tool_pb();
    init_generate_video_tool_pb();
    init_x_search_tool_pb();
    init_get_pr_code_tour_tool_pb();
    init_update_pr_code_tour_tool_pb();
    init_hook_additional_context_pb();
    init_request_context_exec_pb();
    init_shell_exec_pb();
    init_selected_context_pb();
    init_requested_model_pb();
    init_mcp_pb();
    init_system_prompt_pb();
    init_compact();
    __protoPackage87 = "agent.v1.";
    __protoMessage386 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage87;
      }
    };
    AgentMode = enumType2(proto3, __protoPackage87, "AgentMode", [[0, "UNSPECIFIED"], [1, "AGENT"], [2, "ASK"], [3, "PLAN"], [4, "DEBUG"], [5, "TRIAGE"], [7, "MULTITASK"], [8, "CUSTOM"]], 1);
    BackgroundTaskKind = enumType2(proto3, __protoPackage87, "BackgroundTaskKind", [[0, "UNSPECIFIED"], [1, "SHELL"], [2, "SUBAGENT"]], 1);
    BackgroundTaskStatus = enumType2(proto3, __protoPackage87, "BackgroundTaskStatus", [[0, "UNSPECIFIED"], [1, "SUCCESS"], [2, "ERROR"], [3, "ABORTED"]], 1);
    BackgroundTaskNotificationContext = enumType2(proto3, __protoPackage87, "BackgroundTaskNotificationContext", [[0, "UNSPECIFIED"], [1, "USER_DRIVEN_INTERACTIVE_CHILD"]], 1);
    SubagentRunStatus = enumType2(proto3, __protoPackage87, "SubagentRunStatus", [[0, "UNSPECIFIED"], [1, "RUNNING"], [2, "BACKGROUNDED"], [3, "SUCCESS"], [4, "ERROR"], [5, "ABORTED"]], 1);
    SubagentDispatchTool = enumType2(proto3, __protoPackage87, "SubagentDispatchTool", [[0, "UNSPECIFIED"], [1, "TASK"], [2, "CREATE_AGENT"], [3, "SEND_TO_AGENT"]], 1);
    CustomModeSource = enumType2(proto3, __protoPackage87, "CustomModeSource", [[0, "UNSPECIFIED"], [1, "AGENT_SKILL"], [2, "PLUGIN_SKILL"], [3, "REPO_SKILL"], [4, "MANAGED_SKILL"]], 1);
    SimulatedMsgReason = enumType2(proto3, __protoPackage87, "SimulatedMsgReason", [[0, "UNSPECIFIED"], [1, "PLAN_EXECUTION"], [2, "COMMIT_REMINDER"], [3, "BACKGROUND_TASK_COMPLETION"], [4, "DIFF_TAB_COMMIT"], [5, "DIFF_TAB_COMMIT_AND_PUSH"], [6, "DIFF_TAB_PUSH"], [7, "DIFF_TAB_CREATE_PR"], [8, "DIFF_TAB_FIX_MERGE_CONFLICTS"], [9, "USER_SENT_TO_SUBAGENT"], [10, "USER_INTERRUPTED_SUBAGENT"], [11, "USER_QUEUED_TO_SUBAGENT"], [12, "BABYSIT_PR_IN_CLOUD"], [13, "CI_PANEL_INVESTIGATE_FAILURE"], [14, "MULTITASK"], [15, "BUILD_IN_PARALLEL"], [16, "MULTITASK_SPLIT_PRS"], [17, "APPLY_LOCALLY"], [18, "CHECKOUT_BRANCH"], [19, "DIFF_TAB_UPDATE_BRANCH"], [20, "PR_TAB_BUGBOT_FIX"], [22, "RUN_BUGBOT_REVIEW"], [23, "RUN_SECURITY_REVIEW"], [24, "FSD_APPLY_FINDING"], [25, "FSD_UNDO_FINDING"], [26, "FSD_START"], [27, "FSD_PR_INTERRUPT"], [28, "SUBSCRIPTION"], [29, "DIFF_TAB_CREATE_BRANCH"], [30, "AGENT_STORE_CONFLICT"], [31, "GOAL_CONTINUATION"], [32, "PROJECT_KICKOFF"], [33, "MARKDOWN_PROMPT_BUTTON"], [34, "USER_QUICK_ACTION"], [35, "INTERACTION_RESPONSE"]], 1);
    SubscriptionSource = enumType2(proto3, __protoPackage87, "SubscriptionSource", [[0, "UNSPECIFIED"], [1, "SLACK"], [2, "GITHUB"], [3, "LINEAR"], [4, "ORIGIN"], [5, "FACTORY"]], 1);
    ThinkingStyle = enumType2(proto3, __protoPackage87, "ThinkingStyle", [[0, "UNSPECIFIED"], [1, "DEFAULT"], [2, "CODEX"], [3, "GPT5"]], 1);
    ResponseComparisonDisplayOrder = enumType2(proto3, __protoPackage87, "ResponseComparisonDisplayOrder", [[0, "UNSPECIFIED"], [1, "PARENT_FIRST"], [2, "ALTERNATE_FIRST"]], 1);
    ResponseComparisonSkipReason = enumType2(proto3, __protoPackage87, "ResponseComparisonSkipReason", [[0, "UNSPECIFIED"], [1, "ALTERNATE_TOOL_CALL"], [2, "INFERENCE_ERROR"], [3, "TIMEOUT"], [4, "CANCELLED"]], 1);
    TaskArgs = class _TaskArgs extends __protoMessage386 {
      constructor(data) {
        super();
        this.description = "";
        this.prompt = "";
        this.attachments = [];
        this.mode = TaskMode.UNSPECIFIED;
        this.respondingToMessageIds = [];
        this.environment = SubagentExecutionEnvironment.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TaskArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TaskArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TaskArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskArgs, a, b2);
      }
      static $() {
        return ["TaskArgs|1 description 9|2 prompt 9|3 subagent_type #0|4 model 9?|5 resume 9?|6 agent_id 9?|7 attachments 9*|8 mode #1|9 responding_to_message_ids 9*|10 environment #2|11 machine #3?", SubagentType, TaskMode, SubagentExecutionEnvironment, TargetMachine];
      }
    };
    TargetMachine = class _TargetMachine extends __protoMessage386 {
      constructor(data) {
        super();
        this.machine = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TargetMachine().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TargetMachine().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TargetMachine().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TargetMachine, a, b2);
      }
      static $() {
        return ["TargetMachine|1 same_machine #0 machine|2 new_cloud_vm #1 machine|3 self_hosted_worker #2 machine|4 self_hosted_pool #3 machine", SameMachineTarget, NewCloudVmTarget, SelfHostedWorkerTarget, SelfHostedPoolTarget];
      }
    };
    SameMachineTarget = class _SameMachineTarget extends __protoMessage386 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SameMachineTarget().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SameMachineTarget().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SameMachineTarget().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SameMachineTarget, a, b2);
      }
      static $() {
        return ["SameMachineTarget"];
      }
    };
    NewCloudVmTarget = class _NewCloudVmTarget extends __protoMessage386 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _NewCloudVmTarget().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _NewCloudVmTarget().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _NewCloudVmTarget().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_NewCloudVmTarget, a, b2);
      }
      static $() {
        return ["NewCloudVmTarget|1 environment_build_id 9?|2 base_branch 9?"];
      }
    };
    SelfHostedWorkerTarget = class _SelfHostedWorkerTarget extends __protoMessage386 {
      constructor(data) {
        super();
        this.workerId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SelfHostedWorkerTarget().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SelfHostedWorkerTarget().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SelfHostedWorkerTarget().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SelfHostedWorkerTarget, a, b2);
      }
      static $() {
        return ["SelfHostedWorkerTarget|1 worker_id 9"];
      }
    };
    SelfHostedPoolTarget = class _SelfHostedPoolTarget extends __protoMessage386 {
      constructor(data) {
        super();
        this.labels = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SelfHostedPoolTarget().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SelfHostedPoolTarget().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SelfHostedPoolTarget().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SelfHostedPoolTarget, a, b2);
      }
      static $() {
        return ["SelfHostedPoolTarget|1 pool 9?|2 labels #0*", SelfHostedWorkerLabel];
      }
    };
    SelfHostedWorkerLabel = class _SelfHostedWorkerLabel extends __protoMessage386 {
      constructor(data) {
        super();
        this.key = "";
        this.value = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SelfHostedWorkerLabel().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SelfHostedWorkerLabel().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SelfHostedWorkerLabel().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SelfHostedWorkerLabel, a, b2);
      }
      static $() {
        return ["SelfHostedWorkerLabel|1 key 9|2 value 9"];
      }
    };
    TaskSuccess = class _TaskSuccess extends __protoMessage386 {
      constructor(data) {
        super();
        this.conversationSteps = [];
        this.isBackground = false;
        this.backgroundReason = SubagentBackgroundReason.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TaskSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TaskSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TaskSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskSuccess, a, b2);
      }
      static $() {
        return ["TaskSuccess|1 conversation_steps #0*|2 agent_id 9?|3 is_background 8|4 duration_ms 4?|5 result_suffix 9?|6 background_reason #1|7 transcript_path 9?", ConversationStep, SubagentBackgroundReason];
      }
    };
    TaskError = class _TaskError extends __protoMessage386 {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TaskError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TaskError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TaskError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskError, a, b2);
      }
      static $() {
        return ["TaskError|1 error 9"];
      }
    };
    TaskResult = class _TaskResult extends __protoMessage386 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TaskResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TaskResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TaskResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskResult, a, b2);
      }
      static $() {
        return ["TaskResult|1 success #0 result|2 error #1 result", TaskSuccess, TaskError];
      }
    };
    TaskToolCall = class _TaskToolCall extends __protoMessage386 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TaskToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TaskToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TaskToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskToolCall, a, b2);
      }
      static $() {
        return ["TaskToolCall|1 args #0|2 result #1|3 cloud_agent_bc_id 9?", TaskArgs, TaskResult];
      }
    };
    TaskToolCallDelta = class _TaskToolCallDelta extends __protoMessage386 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TaskToolCallDelta().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TaskToolCallDelta().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TaskToolCallDelta().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskToolCallDelta, a, b2);
      }
      static $() {
        return ["TaskToolCallDelta|1 interaction_update #0", InteractionUpdate];
      }
    };
    SetActiveBranchArgs = class _SetActiveBranchArgs extends __protoMessage386 {
      constructor(data) {
        super();
        this.path = "";
        this.branchName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetActiveBranchArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetActiveBranchArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetActiveBranchArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetActiveBranchArgs, a, b2);
      }
      static $() {
        return ["SetActiveBranchArgs|1 path 9|2 branch_name 9"];
      }
    };
    SetActiveBranchSuccess = class _SetActiveBranchSuccess extends __protoMessage386 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetActiveBranchSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetActiveBranchSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetActiveBranchSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetActiveBranchSuccess, a, b2);
      }
      static $() {
        return ["SetActiveBranchSuccess"];
      }
    };
    SetActiveBranchError = class _SetActiveBranchError extends __protoMessage386 {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetActiveBranchError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetActiveBranchError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetActiveBranchError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetActiveBranchError, a, b2);
      }
      static $() {
        return ["SetActiveBranchError|1 error 9"];
      }
    };
    SetActiveBranchResult = class _SetActiveBranchResult extends __protoMessage386 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetActiveBranchResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetActiveBranchResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetActiveBranchResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetActiveBranchResult, a, b2);
      }
      static $() {
        return ["SetActiveBranchResult|1 success #0 result|2 error #1 result", SetActiveBranchSuccess, SetActiveBranchError];
      }
    };
    SetActiveBranchToolCall = class _SetActiveBranchToolCall extends __protoMessage386 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetActiveBranchToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetActiveBranchToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetActiveBranchToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetActiveBranchToolCall, a, b2);
      }
      static $() {
        return ["SetActiveBranchToolCall|1 args #0|2 result #1", SetActiveBranchArgs, SetActiveBranchResult];
      }
    };
    ToolCall = class _ToolCall extends __protoMessage386 {
      constructor(data) {
        super();
        this.tool = {
          case: void 0
        };
        this.hookAdditionalContexts = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ToolCall, a, b2);
      }
      static $() {
        return ["ToolCall|1 shell_tool_call #0 tool|3 delete_tool_call #1 tool|4 glob_tool_call #2 tool|5 grep_tool_call #3 tool|8 read_tool_call #4 tool|9 update_todos_tool_call #5 tool|10 read_todos_tool_call #6 tool|12 edit_tool_call #7 tool|13 ls_tool_call #8 tool|14 read_lints_tool_call #9 tool|15 mcp_tool_call #10 tool|16 sem_search_tool_call #11 tool|17 create_plan_tool_call #12 tool|18 web_search_tool_call #13 tool|19 task_tool_call #14 tool|20 list_mcp_resources_tool_call #15 tool|21 read_mcp_resource_tool_call #16 tool|22 apply_agent_diff_tool_call #17 tool|23 ask_question_tool_call #18 tool|24 fetch_tool_call #19 tool|25 switch_mode_tool_call #20 tool|28 generate_image_tool_call #21 tool|29 record_screen_tool_call #22 tool|30 computer_use_tool_call #23 tool|31 write_shell_stdin_tool_call #24 tool|32 reflect_tool_call #25 tool|33 setup_vm_environment_tool_call #26 tool|34 truncated_tool_call #27 tool|35 start_grind_execution_tool_call #28 tool|36 start_grind_planning_tool_call #29 tool|37 web_fetch_tool_call #30 tool|38 report_bugfix_results_tool_call #31 tool|39 ai_attribution_tool_call #32 tool|40 pr_management_tool_call #33 tool|41 mcp_auth_tool_call #34 tool|42 await_tool_call #35 tool|43 blame_by_file_path_tool_call #36 tool|44 get_mcp_tools_tool_call #37 tool|45 report_bug_tool_call #38 tool|46 set_active_branch_tool_call #39 tool|48 communicate_update_tool_call #40 tool|49 send_final_summary_tool_call #41 tool|51 replace_env_tool_call #42 tool|52 edit_pr_labels_tool_call #43 tool|53 record_ci_investigation_findings_tool_call #44 tool|55 send_message_tool_call #45 tool|56 fetch_cloud_agent_data_tool_call #46 tool|58 send_to_user_tool_call #47 tool|61 pi_read_tool_call #48 tool|62 pi_bash_tool_call #49 tool|63 pi_edit_tool_call #50 tool|64 pi_write_tool_call #51 tool|65 pi_grep_tool_call #52 tool|66 pi_find_tool_call #53 tool|67 pi_ls_tool_call #54 tool|68 connect_scm_tool_call #55 tool|69 search_conversations_tool_call #56 tool|70 create_goal_tool_call #57 tool|71 update_goal_tool_call #58 tool|73 get_agent_status_tool_call #59 tool|74 send_to_agent_tool_call #60 tool|75 read_agent_transcript_tool_call #61 tool|76 create_agent_tool_call #62 tool|77 stop_agent_tool_call #63 tool|79 write_canvas_tool_call #64 tool|80 read_canvas_tool_call #65 tool|81 generate_video_tool_call #66 tool|82 x_search_tool_call #67 tool|83 get_origin_pr_code_tour_tool_call #68 tool|84 update_origin_pr_code_tour_tool_call #69 tool|85 list_tracked_tasks_tool_call #70 tool|86 create_tracked_tasks_tool_call #71 tool|87 update_tracked_tasks_tool_call #72 tool|88 delete_tracked_tasks_tool_call #73 tool|89 update_tracked_task_statuses_tool_call #74 tool|54 hook_additional_contexts #75*|57 tool_call_id 9?|59 started_at_ms 4?|60 completed_at_ms 4?", ShellToolCall, DeleteToolCall, GlobToolCall, GrepToolCall, ReadToolCall, UpdateTodosToolCall, ReadTodosToolCall, EditToolCall, LsToolCall, ReadLintsToolCall, McpToolCall, SemSearchToolCall, CreatePlanToolCall, WebSearchToolCall, TaskToolCall, ListMcpResourcesToolCall, ReadMcpResourceToolCall, ApplyAgentDiffToolCall, AskQuestionToolCall, FetchToolCall, SwitchModeToolCall, GenerateImageToolCall, RecordScreenToolCall, ComputerUseToolCall, WriteShellStdinToolCall, ReflectToolCall, SetupVmEnvironmentToolCall, TruncatedToolCall, StartGrindExecutionToolCall, StartGrindPlanningToolCall, WebFetchToolCall, ReportBugfixResultsToolCall, AiAttributionToolCall, PrManagementToolCall, McpAuthToolCall, AwaitToolCall, BlameByFilePathToolCall, GetMcpToolsToolCall, ReportBugToolCall, SetActiveBranchToolCall, CommunicateUpdateToolCall, SendFinalSummaryToolCall, ReplaceEnvToolCall, EditPrLabelsToolCall, RecordCiInvestigationFindingsToolCall, SendMessageToolCall, FetchCloudAgentDataToolCall, SendToUserToolCall, PiReadToolCall, PiBashToolCall, PiEditToolCall, PiWriteToolCall, PiGrepToolCall, PiFindToolCall, PiLsToolCall, ConnectScmToolCall, SearchConversationsToolCall, CreateGoalToolCall, UpdateGoalToolCall, GetAgentStatusToolCall, SendToAgentToolCall, ReadAgentTranscriptToolCall, CreateAgentToolCall, StopAgentToolCall, WriteCanvasToolCall, ReadCanvasToolCall, GenerateVideoToolCall, XSearchToolCall, GetPrCodeTourToolCall, UpdatePrCodeTourToolCall, ListTrackedTasksToolCall, CreateTrackedTasksToolCall, UpdateTrackedTasksToolCall, DeleteTrackedTasksToolCall, UpdateTrackedTaskStatusesToolCall, HookAdditionalContext];
      }
    };
    TruncatedToolCallArgs = class _TruncatedToolCallArgs extends __protoMessage386 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TruncatedToolCallArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TruncatedToolCallArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TruncatedToolCallArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TruncatedToolCallArgs, a, b2);
      }
      static $() {
        return ["TruncatedToolCallArgs"];
      }
    };
    TruncatedToolCallSuccess = class _TruncatedToolCallSuccess extends __protoMessage386 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TruncatedToolCallSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TruncatedToolCallSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TruncatedToolCallSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TruncatedToolCallSuccess, a, b2);
      }
      static $() {
        return ["TruncatedToolCallSuccess"];
      }
    };
    TruncatedToolCallError = class _TruncatedToolCallError extends __protoMessage386 {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TruncatedToolCallError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TruncatedToolCallError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TruncatedToolCallError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TruncatedToolCallError, a, b2);
      }
      static $() {
        return ["TruncatedToolCallError|1 error 9"];
      }
    };
    TruncatedToolCallResult = class _TruncatedToolCallResult extends __protoMessage386 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TruncatedToolCallResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TruncatedToolCallResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TruncatedToolCallResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TruncatedToolCallResult, a, b2);
      }
      static $() {
        return ["TruncatedToolCallResult|1 success #0 result|2 error #1 result", TruncatedToolCallSuccess, TruncatedToolCallError];
      }
    };
    TruncatedToolCall = class _TruncatedToolCall extends __protoMessage386 {
      constructor(data) {
        super();
        this.originalStepBlobId = new Uint8Array(0);
        this.originalStepSizeBytes = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TruncatedToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TruncatedToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TruncatedToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TruncatedToolCall, a, b2);
      }
      static $() {
        return ["TruncatedToolCall|1 original_step_blob_id 12|2 args #0|3 result #1|4 original_step_size_bytes 13|5 preview #2", TruncatedToolCallArgs, TruncatedToolCallResult, ToolCall];
      }
    };
    ToolCallDelta = class _ToolCallDelta extends __protoMessage386 {
      constructor(data) {
        super();
        this.delta = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ToolCallDelta().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ToolCallDelta().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ToolCallDelta().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ToolCallDelta, a, b2);
      }
      static $() {
        return ["ToolCallDelta|1 shell_tool_call_delta #0 delta|2 task_tool_call_delta #1 delta|3 edit_tool_call_delta #2 delta|4 replace_env_tool_call_delta #3 delta", ShellToolCallDelta, TaskToolCallDelta, EditToolCallDelta, ReplaceEnvToolCallDelta];
      }
    };
    ConversationStep = class _ConversationStep extends __protoMessage386 {
      constructor(data) {
        super();
        this.message = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationStep().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationStep().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationStep().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationStep, a, b2);
      }
      static $() {
        return ["ConversationStep|1 assistant_message #0 message|2 tool_call #1 message|3 thinking_message #2 message", AssistantMessage, ToolCall, ThinkingMessage];
      }
    };
    ConversationAction = class _ConversationAction extends __protoMessage386 {
      constructor(data) {
        super();
        this.action = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationAction().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationAction().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationAction().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationAction, a, b2);
      }
      static $() {
        return ["ConversationAction|1 user_message_action #0 action|2 resume_action #1 action|3 cancel_action #2 action|4 summarize_action #3 action|5 shell_command_action #4 action|6 start_plan_action #5 action|7 execute_plan_action #6 action|8 async_ask_question_completion_action #7 action|10 cancel_subagent_action #8 action|12 background_task_completion_action #9 action|13 background_shell_action #10 action|14 background_subagent_action #11 action|16 subscription_notification_action #12 action|18 goal_continuation_action #13 action|19 inject_context_action #14 action|11 triggering_auth_id 9?|15 triggering_user_info #15?|17 request_context_parts #16?", UserMessageAction, ResumeAction, CancelAction, SummarizeAction, ShellCommandAction, StartPlanAction, ExecutePlanAction, AsyncAskQuestionCompletionAction, CancelSubagentAction, BackgroundTaskCompletionAction, BackgroundShellAction, BackgroundSubagentAction, SubscriptionNotificationAction, GoalContinuationAction, InjectContextAction, TriggeringUserInfo, RequestContextPartReferences];
      }
    };
    TriggeringUserInfo = class _TriggeringUserInfo extends __protoMessage386 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TriggeringUserInfo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TriggeringUserInfo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TriggeringUserInfo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TriggeringUserInfo, a, b2);
      }
      static $() {
        return ["TriggeringUserInfo|1 auth_id 9?|2 user_id 5?"];
      }
    };
    BackgroundTaskCompletionAction = class _BackgroundTaskCompletionAction extends __protoMessage386 {
      constructor(data) {
        super();
        this.completions = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BackgroundTaskCompletionAction().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BackgroundTaskCompletionAction().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BackgroundTaskCompletionAction().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundTaskCompletionAction, a, b2);
      }
      static $() {
        return ["BackgroundTaskCompletionAction|1 completions #0*|2 system_reminder 9?|3 request_context #1", BackgroundTaskCompletion, RequestContext];
      }
    };
    BackgroundTaskCompletion = class _BackgroundTaskCompletion extends __protoMessage386 {
      constructor(data) {
        super();
        this.taskId = "";
        this.kind = BackgroundTaskKind.UNSPECIFIED;
        this.status = BackgroundTaskStatus.UNSPECIFIED;
        this.title = "";
        this.reason = BackgroundTaskCompletionReason.UNSPECIFIED;
        this.notificationContext = BackgroundTaskNotificationContext.UNSPECIFIED;
        this.recordOnly = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BackgroundTaskCompletion().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BackgroundTaskCompletion().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BackgroundTaskCompletion().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundTaskCompletion, a, b2);
      }
      static $() {
        return ["BackgroundTaskCompletion|1 task_id 9|2 kind #0|3 status #1|4 title 9|5 detail 9?|6 output_path 9?|7 thread_id 9?|8 reason #2|9 subagent_id 9?|10 tool_call_id 9?|11 notification_context #3|12 completed_at_ms 4?|13 record_only 8", BackgroundTaskKind, BackgroundTaskStatus, BackgroundTaskCompletionReason, BackgroundTaskNotificationContext];
      }
    };