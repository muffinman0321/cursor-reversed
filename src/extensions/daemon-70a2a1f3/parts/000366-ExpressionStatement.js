ListSandMcpToolsResponse_Server = class _ListSandMcpToolsResponse_Server extends __protoMessage3116 {
      constructor(data) {
        super();
        this.serverIdentifier = "";
        this.status = "";
        this.tools = [];
        this.accountLabel = "";
        this.rowServerIdentifier = "";
        this.servedBy = McpServedBy.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListSandMcpToolsResponse_Server().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListSandMcpToolsResponse_Server().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListSandMcpToolsResponse_Server().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListSandMcpToolsResponse_Server, a, b2);
      }
      static $() {
        return ["ListSandMcpToolsResponse.Server|1 server_identifier 9|2 status 9|3 tools #0*|4 account_label 9|5 row_server_identifier 9|6 served_by #1|7 status_detail 9?|8 grok_connector_id 9?", McpToolDefinition, McpServedBy];
      }
    };
    PreviewTeamMcpToolsRequest = class _PreviewTeamMcpToolsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.serverId = protoInt64.zero;
        this.oauthRedirectUri = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PreviewTeamMcpToolsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PreviewTeamMcpToolsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PreviewTeamMcpToolsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PreviewTeamMcpToolsRequest, a, b2);
      }
      static $() {
        return ["PreviewTeamMcpToolsRequest|1 team_id 5|2 server_id 3|3 oauth_redirect_uri 9"];
      }
    };
    PreviewTeamMcpToolsResponse = class _PreviewTeamMcpToolsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.status = "";
        this.tools = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PreviewTeamMcpToolsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PreviewTeamMcpToolsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PreviewTeamMcpToolsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PreviewTeamMcpToolsResponse, a, b2);
      }
      static $() {
        return ["PreviewTeamMcpToolsResponse|1 status 9|2 auth_url 9?|3 error 9?|4 tools #0*", McpToolDefinition];
      }
    };
    ExecuteSandMcpToolRequest = class _ExecuteSandMcpToolRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.serverIdentifier = "";
        this.toolName = "";
        this.toolCallId = "";
        this.agentId = "";
        this.turnId = "";
        this.eventSequence = protoInt64.zero;
        this.mcpAnalyticsReportedByCaller = false;
        this.modelName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ExecuteSandMcpToolRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ExecuteSandMcpToolRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ExecuteSandMcpToolRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ExecuteSandMcpToolRequest, a, b2);
      }
      static $() {
        return ["ExecuteSandMcpToolRequest|1 server_identifier 9|2 tool_name 9|3 args #0|4 tool_call_id 9|5 agent_id 9|6 turn_id 9|7 mcp_config_json 9?|8 grok_bot_plugin_scope #1?|9 event_sequence 3|10 mcp_analytics_reported_by_caller 8|11 model_name 9", Struct, GrokBotPluginScope];
      }
    };
    ClassifySandAutoReviewRequest = class _ClassifySandAutoReviewRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ClassifySandAutoReviewRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ClassifySandAutoReviewRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ClassifySandAutoReviewRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ClassifySandAutoReviewRequest, a, b2);
      }
      static $() {
        return ["ClassifySandAutoReviewRequest|1 args #0|2 attempt_index 13?|3 mode 9?", SmartModeClassifierArgs];
      }
    };
    ClassifySandAutoReviewResponse = class _ClassifySandAutoReviewResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ClassifySandAutoReviewResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ClassifySandAutoReviewResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ClassifySandAutoReviewResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ClassifySandAutoReviewResponse, a, b2);
      }
      static $() {
        return ["ClassifySandAutoReviewResponse|1 result #0", SmartModeClassifierResult];
      }
    };
    ExecuteSandMcpToolResponse = class _ExecuteSandMcpToolResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ExecuteSandMcpToolResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ExecuteSandMcpToolResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ExecuteSandMcpToolResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ExecuteSandMcpToolResponse, a, b2);
      }
      static $() {
        return ["ExecuteSandMcpToolResponse|1 result #0", McpResult];
      }
    };
    ReadSandMcpResourceRequest = class _ReadSandMcpResourceRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.serverIdentifier = "";
        this.uri = "";
        this.agentId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadSandMcpResourceRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadSandMcpResourceRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadSandMcpResourceRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadSandMcpResourceRequest, a, b2);
      }
      static $() {
        return ["ReadSandMcpResourceRequest|1 server_identifier 9|2 uri 9|3 agent_id 9|4 mcp_config_json 9?|5 grok_bot_plugin_scope #0?", GrokBotPluginScope];
      }
    };
    ReadSandMcpResourceResponse = class _ReadSandMcpResourceResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.contents = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadSandMcpResourceResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadSandMcpResourceResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadSandMcpResourceResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadSandMcpResourceResponse, a, b2);
      }
      static $() {
        return ["ReadSandMcpResourceResponse|1 contents #0*|2 error 9?", ReadSandMcpResourceResponse_Content];
      }
    };
    ReadSandMcpResourceResponse_Content = class _ReadSandMcpResourceResponse_Content extends __protoMessage3116 {
      constructor(data) {
        super();
        this.uri = "";
        this.body = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadSandMcpResourceResponse_Content().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadSandMcpResourceResponse_Content().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadSandMcpResourceResponse_Content().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadSandMcpResourceResponse_Content, a, b2);
      }
      static $() {
        return ["ReadSandMcpResourceResponse.Content|1 uri 9|2 mime_type 9?|3 text 9 body|4 blob 12 body|5 meta_json 9?"];
      }
    };
    SandAuditEvent = class _SandAuditEvent extends __protoMessage3116 {
      constructor(data) {
        super();
        this.eventId = "";
        this.occurredAtMs = protoInt64.zero;
        this.agentId = "";
        this.turnId = "";
        this.boxId = "";
        this.eventSequence = protoInt64.zero;
        this.toolCallId = "";
        this.initiatedBy = "";
        this.action = {
          case: void 0
        };
        this.rootTurnId = "";
        this.subagentId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SandAuditEvent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SandAuditEvent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SandAuditEvent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SandAuditEvent, a, b2);
      }
      static $() {
        return ["SandAuditEvent|1 event_id 9|2 occurred_at_ms 3|3 agent_id 9|4 turn_id 9|5 box_id 9|10 event_sequence 3|11 tool_call_id 9|19 initiated_by 9|6 mcp_tool_call #0 action|7 shell_command #1 action|8 browser_navigation #2 action|9 computer_use_session #3 action|12 tool_result #4 action|15 message_delivery #5 action|21 file_transfer #6 action|22 guardrail #7 action|14 automation_run #8 action|23 skill_activated #9 action|13 tool_decision #10 action|20 delegation #11 action|16 root_turn_id 9|17 subagent_id 9", SandAuditEvent_McpToolCall, SandAuditEvent_ShellCommand, SandAuditEvent_BrowserNavigation, SandAuditEvent_ComputerUseSession, SandAuditEvent_ToolResult, SandAuditEvent_MessageDelivery, SandAuditEvent_FileTransfer, SandAuditEvent_Guardrail, SandAuditEvent_AutomationRun, SandAuditEvent_SkillActivated, SandAuditEvent_ToolDecision, SandAuditEvent_Delegation];
      }
    };
    SandAuditEvent_McpToolCall = class _SandAuditEvent_McpToolCall extends __protoMessage3116 {
      constructor(data) {
        super();
        this.toolCallId = "";
        this.serverIdentifier = "";
        this.serverName = "";
        this.toolName = "";
        this.status = "";
        this.durationMs = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SandAuditEvent_McpToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SandAuditEvent_McpToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SandAuditEvent_McpToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SandAuditEvent_McpToolCall, a, b2);
      }
      static $() {
        return ["SandAuditEvent.McpToolCall|1 tool_call_id 9|2 server_identifier 9|3 server_name 9|4 tool_name 9|5 status 9|6 duration_ms 3"];
      }
    };
    SandAuditEvent_ShellCommand = class _SandAuditEvent_ShellCommand extends __protoMessage3116 {
      constructor(data) {
        super();
        this.command = "";
        this.kind = "";
        this.target = "";
        this.allowed = false;
        this.blockedReason = "";
        this.classificationReasons = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SandAuditEvent_ShellCommand().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SandAuditEvent_ShellCommand().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SandAuditEvent_ShellCommand().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SandAuditEvent_ShellCommand, a, b2);
      }
      static $() {
        return ["SandAuditEvent.ShellCommand|1 command 9|2 kind 9|3 target 9|4 allowed 8|5 blocked_reason 9|6 classification_reasons 9*|7 machine_id 9?|8 exit_code 5?|9 duration_ms 3?"];
      }
    };
    SandAuditEvent_BrowserNavigation = class _SandAuditEvent_BrowserNavigation extends __protoMessage3116 {
      constructor(data) {
        super();
        this.url = "";
        this.pageTitle = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SandAuditEvent_BrowserNavigation().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SandAuditEvent_BrowserNavigation().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SandAuditEvent_BrowserNavigation().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SandAuditEvent_BrowserNavigation, a, b2);
      }
      static $() {
        return ["SandAuditEvent.BrowserNavigation|1 url 9|2 page_title 9"];
      }
    };
    SandAuditEvent_ComputerUseSession = class _SandAuditEvent_ComputerUseSession extends __protoMessage3116 {
      constructor(data) {
        super();
        this.toolCallId = "";
        this.actionCount = protoInt64.zero;
        this.actionCounts = {};
        this.durationMs = protoInt64.zero;
        this.screenshotCount = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SandAuditEvent_ComputerUseSession().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SandAuditEvent_ComputerUseSession().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SandAuditEvent_ComputerUseSession().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SandAuditEvent_ComputerUseSession, a, b2);
      }
      static $() {
        return ["SandAuditEvent.ComputerUseSession|1 tool_call_id 9|2 action_count 3|3 action_counts 9,3|4 duration_ms 3|5 screenshot_count 3"];
      }
    };
    SandAuditEvent_ToolResult = class _SandAuditEvent_ToolResult extends __protoMessage3116 {
      constructor(data) {
        super();
        this.toolName = "";
        this.outcome = "";
        this.durationMs = protoInt64.zero;
        this.errorCategory = "";
        this.targetHost = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SandAuditEvent_ToolResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SandAuditEvent_ToolResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SandAuditEvent_ToolResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SandAuditEvent_ToolResult, a, b2);
      }
      static $() {
        return ["SandAuditEvent.ToolResult|1 tool_name 9|2 outcome 9|3 duration_ms 3|4 error_category 9|5 target_host 9"];
      }
    };
    SandAuditEvent_MessageDelivery = class _SandAuditEvent_MessageDelivery extends __protoMessage3116 {
      constructor(data) {
        super();
        this.destinationType = "";
        this.destinationId = "";
        this.result = "";
        this.failureCategory = "";
        this.messageId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SandAuditEvent_MessageDelivery().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SandAuditEvent_MessageDelivery().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SandAuditEvent_MessageDelivery().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SandAuditEvent_MessageDelivery, a, b2);
      }
      static $() {
        return ["SandAuditEvent.MessageDelivery|1 destination_type 9|2 destination_id 9|3 result 9|4 failure_category 9|5 message_id 9"];
      }
    };
    SandAuditEvent_FileTransfer = class _SandAuditEvent_FileTransfer extends __protoMessage3116 {
      constructor(data) {
        super();
        this.direction = "";
        this.target = "";
        this.outcome = "";
        this.errorCategory = "";
        this.machineId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SandAuditEvent_FileTransfer().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SandAuditEvent_FileTransfer().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SandAuditEvent_FileTransfer().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SandAuditEvent_FileTransfer, a, b2);
      }
      static $() {
        return ["SandAuditEvent.FileTransfer|1 direction 9|2 target 9|3 byte_count 3?|4 outcome 9|5 error_category 9|6 machine_id 9"];
      }
    };
    SandAuditEvent_Guardrail = class _SandAuditEvent_Guardrail extends __protoMessage3116 {
      constructor(data) {
        super();
        this.kind = "";
        this.detector = "";
        this.action = "";
        this.count = protoInt64.zero;
        this.targetHost = "";
        this.source = "";
        this.toolName = "";
        this.resolution = "";
        this.decisionId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SandAuditEvent_Guardrail().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SandAuditEvent_Guardrail().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SandAuditEvent_Guardrail().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SandAuditEvent_Guardrail, a, b2);
      }
      static $() {
        return ["SandAuditEvent.Guardrail|1 kind 9|2 detector 9|3 action 9|4 count 3|5 target_host 9|6 source 9|7 tool_name 9|8 resolution 9|9 duration_ms 3?|10 decision_id 9"];
      }
    };
    SandAuditEvent_AutomationRun = class _SandAuditEvent_AutomationRun extends __protoMessage3116 {
      constructor(data) {
        super();
        this.automationId = "";
        this.runId = "";
        this.trigger = "";
        this.outcome = "";
        this.durationMs = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SandAuditEvent_AutomationRun().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SandAuditEvent_AutomationRun().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SandAuditEvent_AutomationRun().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SandAuditEvent_AutomationRun, a, b2);
      }
      static $() {
        return ["SandAuditEvent.AutomationRun|1 automation_id 9|2 run_id 9|3 trigger 9|4 outcome 9|5 duration_ms 3"];
      }
    };
    SandAuditEvent_SkillActivated = class _SandAuditEvent_SkillActivated extends __protoMessage3116 {
      constructor(data) {
        super();
        this.skillName = "";
        this.trigger = "";
        this.source = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SandAuditEvent_SkillActivated().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SandAuditEvent_SkillActivated().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SandAuditEvent_SkillActivated().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SandAuditEvent_SkillActivated, a, b2);
      }
      static $() {
        return ["SandAuditEvent.SkillActivated|1 skill_name 9|2 trigger 9|3 source 9"];
      }
    };
    SandAuditEvent_ToolDecision = class _SandAuditEvent_ToolDecision extends __protoMessage3116 {
      constructor(data) {
        super();
        this.decisionId = "";
        this.toolName = "";
        this.source = "";
        this.approvalMode = "";
        this.outcome = "";
        this.ruleId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SandAuditEvent_ToolDecision().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SandAuditEvent_ToolDecision().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SandAuditEvent_ToolDecision().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SandAuditEvent_ToolDecision, a, b2);
      }
      static $() {
        return ["SandAuditEvent.ToolDecision|1 decision_id 9|2 tool_name 9|3 source 9|4 approval_mode 9|5 outcome 9|6 rule_id 9"];
      }
    };
    SandAuditEvent_Delegation = class _SandAuditEvent_Delegation extends __protoMessage3116 {
      constructor(data) {
        super();
        this.direction = "";
        this.target = "";
        this.targetId = "";
        this.outcome = "";
        this.kind = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SandAuditEvent_Delegation().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SandAuditEvent_Delegation().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SandAuditEvent_Delegation().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SandAuditEvent_Delegation, a, b2);
      }
      static $() {
        return ["SandAuditEvent.Delegation|1 direction 9|2 target 9|3 target_id 9|4 outcome 9|5 duration_ms 3?|6 kind 9"];
      }
    };
    RecordSandAuditEventsRequest = class _RecordSandAuditEventsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.events = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RecordSandAuditEventsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RecordSandAuditEventsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RecordSandAuditEventsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RecordSandAuditEventsRequest, a, b2);
      }
      static $() {
        return ["RecordSandAuditEventsRequest|1 events #0*", SandAuditEvent];
      }
    };
    RecordSandAuditEventsResponse = class _RecordSandAuditEventsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.recordedCount = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RecordSandAuditEventsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RecordSandAuditEventsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RecordSandAuditEventsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RecordSandAuditEventsResponse, a, b2);
      }
      static $() {
        return ["RecordSandAuditEventsResponse|1 recorded_count 5"];
      }
    };
    McpOAuthRefreshLockBeginRequest = class _McpOAuthRefreshLockBeginRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.serverUrl = "";
        this.executorKind = McpOAuthRefreshLockExecutorKind.UNSPECIFIED;
        this.executorId = "";
        this.accountKey = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _McpOAuthRefreshLockBeginRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _McpOAuthRefreshLockBeginRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _McpOAuthRefreshLockBeginRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_McpOAuthRefreshLockBeginRequest, a, b2);
      }
      static $() {
        return ["McpOAuthRefreshLockBeginRequest|1 server_url 9|2 executor_kind #0|3 executor_id 9|4 observed_updated_at_ms 3?|5 service_account_id 9?|6 account_key 9", McpOAuthRefreshLockExecutorKind];
      }
    };
    McpOAuthRefreshLockBeginResponse = class _McpOAuthRefreshLockBeginResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.outcome = McpOAuthRefreshLockBeginOutcome.UNSPECIFIED;
        this.shouldEnforce = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _McpOAuthRefreshLockBeginResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _McpOAuthRefreshLockBeginResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _McpOAuthRefreshLockBeginResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_McpOAuthRefreshLockBeginResponse, a, b2);
      }
      static $() {
        return ["McpOAuthRefreshLockBeginResponse|1 outcome #0|2 lease_handle 9?|3 should_enforce 8", McpOAuthRefreshLockBeginOutcome];
      }
    };
    McpOAuthRefreshLockReleaseRequest = class _McpOAuthRefreshLockReleaseRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.leaseHandle = "";
        this.reason = McpOAuthRefreshLockReleaseReason.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _McpOAuthRefreshLockReleaseRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _McpOAuthRefreshLockReleaseRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _McpOAuthRefreshLockReleaseRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_McpOAuthRefreshLockReleaseRequest, a, b2);
      }
      static $() {
        return ["McpOAuthRefreshLockReleaseRequest|1 lease_handle 9|2 reason #0", McpOAuthRefreshLockReleaseReason];
      }
    };
    McpOAuthRefreshLockReleaseResponse = class _McpOAuthRefreshLockReleaseResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _McpOAuthRefreshLockReleaseResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _McpOAuthRefreshLockReleaseResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _McpOAuthRefreshLockReleaseResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_McpOAuthRefreshLockReleaseResponse, a, b2);
      }
      static $() {
        return ["McpOAuthRefreshLockReleaseResponse"];
      }
    };
    DeleteMcpOAuthTokenRequest = class _DeleteMcpOAuthTokenRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.serverUrl = "";
        this.accountKey = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteMcpOAuthTokenRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteMcpOAuthTokenRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteMcpOAuthTokenRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteMcpOAuthTokenRequest, a, b2);
      }
      static $() {
        return ["DeleteMcpOAuthTokenRequest|1 server_url 9|2 service_account_id 9?|3 source 9?|4 account_key 9|5 server_identifier 9?"];
      }
    };
    DeleteMcpOAuthTokenResponse = class _DeleteMcpOAuthTokenResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.outcome = DeleteMcpOAuthTokenResponse_Outcome.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteMcpOAuthTokenResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteMcpOAuthTokenResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteMcpOAuthTokenResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteMcpOAuthTokenResponse, a, b2);
      }
      static $() {
        return ["DeleteMcpOAuthTokenResponse|1 outcome #0", DeleteMcpOAuthTokenResponse_Outcome];
      }
    };
    DeleteMcpOAuthTokenResponse_Outcome = enumType2(proto3, __protoPackage120, "DeleteMcpOAuthTokenResponse.Outcome", [[0, "UNSPECIFIED"], [1, "DELETED"], [2, "NOT_FOUND"]], 1);
    ValidateMcpOAuthTokensRequest = class _ValidateMcpOAuthTokensRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.serverUrls = [];
        this.targets = [];
        this.serverIdentifiers = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ValidateMcpOAuthTokensRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ValidateMcpOAuthTokensRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ValidateMcpOAuthTokensRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ValidateMcpOAuthTokensRequest, a, b2);
      }
      static $() {
        return ["ValidateMcpOAuthTokensRequest|1 server_urls 9*|2 service_account_id 9?|3 targets #0*|4 server_identifiers 9*", ValidateMcpOAuthTokensRequest_Target];
      }
    };
    ValidateMcpOAuthTokensRequest_Target = class _ValidateMcpOAuthTokensRequest_Target extends __protoMessage3116 {
      constructor(data) {
        super();
        this.serverUrl = "";
        this.accountKey = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ValidateMcpOAuthTokensRequest_Target().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ValidateMcpOAuthTokensRequest_Target().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ValidateMcpOAuthTokensRequest_Target().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ValidateMcpOAuthTokensRequest_Target, a, b2);
      }
      static $() {
        return ["ValidateMcpOAuthTokensRequest.Target|1 server_url 9|2 account_key 9"];
      }
    };
    ValidateMcpOAuthTokensResponse = class _ValidateMcpOAuthTokensResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.results = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ValidateMcpOAuthTokensResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ValidateMcpOAuthTokensResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ValidateMcpOAuthTokensResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ValidateMcpOAuthTokensResponse, a, b2);
      }
      static $() {
        return ["ValidateMcpOAuthTokensResponse|1 results #0*", ValidateMcpOAuthTokensResponse_Result];
      }
    };
    ValidateMcpOAuthTokensResponse_Result = class _ValidateMcpOAuthTokensResponse_Result extends __protoMessage3116 {
      constructor(data) {
        super();
        this.serverUrl = "";
        this.hasValidToken = false;
        this.accountKey = "";
        this.servedBy = McpServedBy.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ValidateMcpOAuthTokensResponse_Result().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ValidateMcpOAuthTokensResponse_Result().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ValidateMcpOAuthTokensResponse_Result().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ValidateMcpOAuthTokensResponse_Result, a, b2);
      }
      static $() {
        return ["ValidateMcpOAuthTokensResponse.Result|1 server_url 9|2 has_valid_token 8|3 account_key 9|4 server_identifier 9?|5 served_by #0|6 auth_state #1?", McpServedBy, McpConnectorAuthState];
      }
    };