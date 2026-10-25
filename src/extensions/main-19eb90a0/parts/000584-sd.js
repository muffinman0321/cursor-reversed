class sd extends T {
        constructor(e) {
          super(), this.serverUrl = "", this.updatedAtMs = n.protoInt64.zero, this.accountKey = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new sd().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new sd().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new sd().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(sd, e, t);
        }
        static $() {
          return ["GetMcpOAuthTokensResponse.Entry|1 server_url 9|2 token_data #0|3 updated_at_ms 3|4 account_key 9", i.rD];
        }
      }
      class od extends T {
        constructor(e) {
          super(), this.serverIdentifiers = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new od().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new od().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new od().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(od, e, t);
        }
        static $() {
          return ["ListSandMcpToolsRequest|1 server_identifiers 9*|2 mcp_config_json 9?|3 grok_bot_plugin_scope #0?", Ru];
        }
      }
      class id extends T {
        constructor(e) {
          super(), this.servers = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new id().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new id().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new id().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(id, e, t);
        }
        static $() {
          return ["ListSandMcpToolsResponse|1 servers #0*", ad];
        }
      }
      class ad extends T {
        constructor(e) {
          super(), this.serverIdentifier = "", this.status = "", this.tools = [], this.accountLabel = "", this.rowServerIdentifier = "", this.servedBy = ye.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ad().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ad().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ad().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ad, e, t);
        }
        static $() {
          return ["ListSandMcpToolsResponse.Server|1 server_identifier 9|2 status 9|3 tools #0*|4 account_label 9|5 row_server_identifier 9|6 served_by #1|7 status_detail 9?|8 grok_connector_id 9?", s.gd, ye];
        }
      }
      class cd extends T {
        constructor(e) {
          super(), this.teamId = 0, this.serverId = n.protoInt64.zero, this.oauthRedirectUri = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new cd().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new cd().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new cd().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(cd, e, t);
        }
        static $() {
          return ["PreviewTeamMcpToolsRequest|1 team_id 5|2 server_id 3|3 oauth_redirect_uri 9"];
        }
      }
      class ld extends T {
        constructor(e) {
          super(), this.status = "", this.tools = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ld().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ld().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ld().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ld, e, t);
        }
        static $() {
          return ["PreviewTeamMcpToolsResponse|1 status 9|2 auth_url 9?|3 error 9?|4 tools #0*", s.gd];
        }
      }
      class ud extends T {
        constructor(e) {
          super(), this.serverIdentifier = "", this.toolName = "", this.toolCallId = "", this.agentId = "", this.turnId = "", this.eventSequence = n.protoInt64.zero, this.mcpAnalyticsReportedByCaller = !1, this.modelName = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ud().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ud().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ud().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ud, e, t);
        }
        static $() {
          return ["ExecuteSandMcpToolRequest|1 server_identifier 9|2 tool_name 9|3 args #0|4 tool_call_id 9|5 agent_id 9|6 turn_id 9|7 mcp_config_json 9?|8 grok_bot_plugin_scope #1?|9 event_sequence 3|10 mcp_analytics_reported_by_caller 8|11 model_name 9", n.Struct, Ru];
        }
      }
      class dd extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new dd().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new dd().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new dd().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(dd, e, t);
        }
        static $() {
          return ["ClassifySandAutoReviewRequest|1 args #0|2 attempt_index 13?|3 mode 9?", a.Th];
        }
      }
      class pd extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new pd().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new pd().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new pd().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(pd, e, t);
        }
        static $() {
          return ["ClassifySandAutoReviewResponse|1 result #0", a.bN];
        }
      }
      class md extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new md().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new md().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new md().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(md, e, t);
        }
        static $() {
          return ["ExecuteSandMcpToolResponse|1 result #0", c.iz];
        }
      }
      class hd extends T {
        constructor(e) {
          super(), this.serverIdentifier = "", this.uri = "", this.agentId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new hd().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new hd().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new hd().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(hd, e, t);
        }
        static $() {
          return ["ReadSandMcpResourceRequest|1 server_identifier 9|2 uri 9|3 agent_id 9|4 mcp_config_json 9?|5 grok_bot_plugin_scope #0?", Ru];
        }
      }
      class fd extends T {
        constructor(e) {
          super(), this.contents = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new fd().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new fd().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new fd().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(fd, e, t);
        }
        static $() {
          return ["ReadSandMcpResourceResponse|1 contents #0*|2 error 9?", gd];
        }
      }
      class gd extends T {
        constructor(e) {
          super(), this.uri = "", this.body = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new gd().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new gd().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new gd().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(gd, e, t);
        }
        static $() {
          return ["ReadSandMcpResourceResponse.Content|1 uri 9|2 mime_type 9?|3 text 9 body|4 blob 12 body|5 meta_json 9?"];
        }
      }
      class yd extends T {
        constructor(e) {
          super(), this.eventId = "", this.occurredAtMs = n.protoInt64.zero, this.agentId = "", this.turnId = "", this.boxId = "", this.eventSequence = n.protoInt64.zero, this.toolCallId = "", this.initiatedBy = "", this.action = {
            case: void 0
          }, this.rootTurnId = "", this.subagentId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new yd().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new yd().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new yd().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(yd, e, t);
        }
        static $() {
          return ["SandAuditEvent|1 event_id 9|2 occurred_at_ms 3|3 agent_id 9|4 turn_id 9|5 box_id 9|10 event_sequence 3|11 tool_call_id 9|19 initiated_by 9|6 mcp_tool_call #0 action|7 shell_command #1 action|8 browser_navigation #2 action|9 computer_use_session #3 action|12 tool_result #4 action|15 message_delivery #5 action|21 file_transfer #6 action|22 guardrail #7 action|14 automation_run #8 action|23 skill_activated #9 action|13 tool_decision #10 action|20 delegation #11 action|16 root_turn_id 9|17 subagent_id 9", wd, vd, _d, bd, Sd, kd, Id, xd, Ed, Cd, Td, Pd];
        }
      }
      class wd extends T {
        constructor(e) {
          super(), this.toolCallId = "", this.serverIdentifier = "", this.serverName = "", this.toolName = "", this.status = "", this.durationMs = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new wd().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new wd().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new wd().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(wd, e, t);
        }
        static $() {
          return ["SandAuditEvent.McpToolCall|1 tool_call_id 9|2 server_identifier 9|3 server_name 9|4 tool_name 9|5 status 9|6 duration_ms 3"];
        }
      }
      class vd extends T {
        constructor(e) {
          super(), this.command = "", this.kind = "", this.target = "", this.allowed = !1, this.blockedReason = "", this.classificationReasons = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new vd().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new vd().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new vd().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(vd, e, t);
        }
        static $() {
          return ["SandAuditEvent.ShellCommand|1 command 9|2 kind 9|3 target 9|4 allowed 8|5 blocked_reason 9|6 classification_reasons 9*|7 machine_id 9?|8 exit_code 5?|9 duration_ms 3?"];
        }
      }
      class _d extends T {
        constructor(e) {
          super(), this.url = "", this.pageTitle = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _d().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _d().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _d().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_d, e, t);
        }
        static $() {
          return ["SandAuditEvent.BrowserNavigation|1 url 9|2 page_title 9"];
        }
      }
      class bd extends T {
        constructor(e) {
          super(), this.toolCallId = "", this.actionCount = n.protoInt64.zero, this.actionCounts = {}, this.durationMs = n.protoInt64.zero, this.screenshotCount = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new bd().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new bd().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new bd().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(bd, e, t);
        }
        static $() {
          return ["SandAuditEvent.ComputerUseSession|1 tool_call_id 9|2 action_count 3|3 action_counts 9,3|4 duration_ms 3|5 screenshot_count 3"];
        }
      }
      class Sd extends T {
        constructor(e) {
          super(), this.toolName = "", this.outcome = "", this.durationMs = n.protoInt64.zero, this.errorCategory = "", this.targetHost = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Sd().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Sd().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Sd().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Sd, e, t);
        }
        static $() {
          return ["SandAuditEvent.ToolResult|1 tool_name 9|2 outcome 9|3 duration_ms 3|4 error_category 9|5 target_host 9"];
        }
      }
      class kd extends T {
        constructor(e) {
          super(), this.destinationType = "", this.destinationId = "", this.result = "", this.failureCategory = "", this.messageId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new kd().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new kd().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new kd().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(kd, e, t);
        }
        static $() {
          return ["SandAuditEvent.MessageDelivery|1 destination_type 9|2 destination_id 9|3 result 9|4 failure_category 9|5 message_id 9"];
        }
      }
      class Id extends T {
        constructor(e) {
          super(), this.direction = "", this.target = "", this.outcome = "", this.errorCategory = "", this.machineId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Id().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Id().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Id().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Id, e, t);
        }
        static $() {
          return ["SandAuditEvent.FileTransfer|1 direction 9|2 target 9|3 byte_count 3?|4 outcome 9|5 error_category 9|6 machine_id 9"];
        }
      }
      class xd extends T {
        constructor(e) {
          super(), this.kind = "", this.detector = "", this.action = "", this.count = n.protoInt64.zero, this.targetHost = "", this.source = "", this.toolName = "", this.resolution = "", this.decisionId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xd().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xd().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xd().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xd, e, t);
        }
        static $() {
          return ["SandAuditEvent.Guardrail|1 kind 9|2 detector 9|3 action 9|4 count 3|5 target_host 9|6 source 9|7 tool_name 9|8 resolution 9|9 duration_ms 3?|10 decision_id 9"];
        }
      }
      class Ed extends T {
        constructor(e) {
          super(), this.automationId = "", this.runId = "", this.trigger = "", this.outcome = "", this.durationMs = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ed().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ed().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ed().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ed, e, t);
        }
        static $() {
          return ["SandAuditEvent.AutomationRun|1 automation_id 9|2 run_id 9|3 trigger 9|4 outcome 9|5 duration_ms 3"];
        }
      }
      class Cd extends T {
        constructor(e) {
          super(), this.skillName = "", this.trigger = "", this.source = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Cd().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Cd().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Cd().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Cd, e, t);
        }
        static $() {
          return ["SandAuditEvent.SkillActivated|1 skill_name 9|2 trigger 9|3 source 9"];
        }
      }
      class Td extends T {
        constructor(e) {
          super(), this.decisionId = "", this.toolName = "", this.source = "", this.approvalMode = "", this.outcome = "", this.ruleId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Td().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Td().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Td().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Td, e, t);
        }
        static $() {
          return ["SandAuditEvent.ToolDecision|1 decision_id 9|2 tool_name 9|3 source 9|4 approval_mode 9|5 outcome 9|6 rule_id 9"];
        }
      }
      class Pd extends T {
        constructor(e) {
          super(), this.direction = "", this.target = "", this.targetId = "", this.outcome = "", this.kind = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Pd().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Pd().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Pd().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Pd, e, t);
        }
        static $() {
          return ["SandAuditEvent.Delegation|1 direction 9|2 target 9|3 target_id 9|4 outcome 9|5 duration_ms 3?|6 kind 9"];
        }
      }
      class Ad extends T {
        constructor(e) {
          super(), this.events = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ad().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ad().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ad().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ad, e, t);
        }
        static $() {
          return ["RecordSandAuditEventsRequest|1 events #0*", yd];
        }
      }
      class Jd extends T {
        constructor(e) {
          super(), this.recordedCount = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Jd().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Jd().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Jd().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Jd, e, t);
        }
        static $() {
          return ["RecordSandAuditEventsResponse|1 recorded_count 5"];
        }
      }
      class Rd extends T {
        constructor(e) {
          super(), this.serverUrl = "", this.executorKind = we.UNSPECIFIED, this.executorId = "", this.accountKey = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Rd().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Rd().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Rd().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Rd, e, t);
        }
        static $() {
          return ["McpOAuthRefreshLockBeginRequest|1 server_url 9|2 executor_kind #0|3 executor_id 9|4 observed_updated_at_ms 3?|5 service_account_id 9?|6 account_key 9", we];
        }
      }
      class Bd extends T {
        constructor(e) {
          super(), this.outcome = ve.UNSPECIFIED, this.shouldEnforce = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Bd().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Bd().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Bd().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Bd, e, t);
        }
        static $() {
          return ["McpOAuthRefreshLockBeginResponse|1 outcome #0|2 lease_handle 9?|3 should_enforce 8", ve];
        }
      }
      class Md extends T {
        constructor(e) {
          super(), this.leaseHandle = "", this.reason = _e.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Md().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Md().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Md().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Md, e, t);
        }
        static $() {
          return ["McpOAuthRefreshLockReleaseRequest|1 lease_handle 9|2 reason #0", _e];
        }
      }
      class qd extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new qd().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new qd().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new qd().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(qd, e, t);
        }
        static $() {
          return ["McpOAuthRefreshLockReleaseResponse"];
        }
      }
      class Od extends T {
        constructor(e) {
          super(), this.serverUrl = "", this.accountKey = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Od().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Od().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Od().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Od, e, t);
        }
        static $() {
          return ["DeleteMcpOAuthTokenRequest|1 server_url 9|2 service_account_id 9?|3 source 9?|4 account_key 9|5 server_identifier 9?"];
        }
      }
      class Dd extends T {
        constructor(e) {
          super(), this.outcome = Nd.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Dd().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Dd().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Dd().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Dd, e, t);
        }
        static $() {
          return ["DeleteMcpOAuthTokenResponse|1 outcome #0", Nd];
        }
      }
      var Nd = (0, d.QT)(n.proto3, C, "DeleteMcpOAuthTokenResponse.Outcome", [[0, "UNSPECIFIED"], [1, "DELETED"], [2, "NOT_FOUND"]], 1);
      class Ud extends T {
        constructor(e) {
          super(), this.serverUrls = [], this.targets = [], this.serverIdentifiers = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ud().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ud().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ud().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ud, e, t);
        }
        static $() {
          return ["ValidateMcpOAuthTokensRequest|1 server_urls 9*|2 service_account_id 9?|3 targets #0*|4 server_identifiers 9*", Fd];
        }
      }
      class Fd extends T {
        constructor(e) {
          super(), this.serverUrl = "", this.accountKey = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Fd().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Fd().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Fd().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Fd, e, t);
        }
        static $() {
          return ["ValidateMcpOAuthTokensRequest.Target|1 server_url 9|2 account_key 9"];
        }
      }
      class $d extends T {
        constructor(e) {
          super(), this.results = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $d().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $d().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $d().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($d, e, t);
        }
        static $() {
          return ["ValidateMcpOAuthTokensResponse|1 results #0*", Ld];
        }
      }
      class Ld extends T {
        constructor(e) {
          super(), this.serverUrl = "", this.hasValidToken = !1, this.accountKey = "", this.servedBy = ye.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ld().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ld().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ld().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ld, e, t);
        }
        static $() {
          return ["ValidateMcpOAuthTokensResponse.Result|1 server_url 9|2 has_valid_token 8|3 account_key 9|4 server_identifier 9?|5 served_by #0|6 auth_state #1?", ye, be];
        }
      }
      class jd extends T {
        constructor(e) {
          super(), this.serverIds = [], this.oauthRedirectUri = "", this.forceReauth = !1, this.accountKey = "", this.serverIdentifiers = [], this.statusOnly = !1, this.showMcpAccessDisabledStatus = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new jd().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new jd().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new jd().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(jd, e, t);
        }
        static $() {
          return ["CheckHttpMcpStatusRequest|1 server_ids 5*|2 oauth_redirect_uri 9|3 team_id 5?|4 service_account_id 9?|5 force_reauth 8|6 service_account_type 9?|7 post_auth_return_url 9?|8 account_key 9|9 server_identifiers 9*|10 grok_bot_plugin_scope #0?|11 grok_bot_agent_id 9?|12 status_only 8|13 show_mcp_access_disabled_status 8", Ru];
        }
      }
      class Gd extends T {
        constructor(e) {
          super(), this.statuses = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Gd().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Gd().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Gd().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Gd, e, t);
        }
        static $() {
          return ["CheckHttpMcpStatusResponse|1 statuses #0*", zd];
        }
      }
      class zd extends T {
        constructor(e) {
          super(), this.id = 0, this.isAvailable = !1, this.requiresAuth = !1, this.hasValidToken = !1, this.servedBy = ye.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new zd().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new zd().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new zd().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(zd, e, t);
        }
        static $() {
          return ["CheckHttpMcpStatusResponse.ServerStatus|1 id 5|2 is_available 8|3 requires_auth 8|4 auth_url 9?|5 error 9?|6 has_valid_token 8|7 server_identifier 9?|8 served_by #0", ye];
        }
      }
      class Hd extends T {
        constructor(e) {
          super(), this.serverUrl = "", this.codeVerifier = "", this.accountKey = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Hd().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Hd().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Hd().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Hd, e, t);
        }
        static $() {
          return ["StoreMcpOAuthPendingStateRequest|1 server_url 9|2 code_verifier 9|3 client_id 9?|4 client_secret 9?|5 redirect_uri 9?|6 service_account_id 9?|7 account_key 9"];
        }
      }
      class Wd extends T {
        constructor(e) {
          super(), this.stateId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Wd().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Wd().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Wd().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Wd, e, t);
        }
        static $() {
          return ["StoreMcpOAuthPendingStateResponse|1 state_id 9"];
        }
      }
      class Kd extends T {
        constructor(e) {
          super(), this.stateId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Kd().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Kd().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Kd().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Kd, e, t);
        }
        static $() {
          return ["GetMcpOAuthPendingStateRequest|1 state_id 9"];
        }
      }
      class Vd extends T {
        constructor(e) {
          super(), this.serverUrl = "", this.codeVerifier = "", this.accountKey = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Vd().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Vd().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Vd().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Vd, e, t);
        }
        static $() {
          return ["GetMcpOAuthPendingStateResponse|1 server_url 9|2 code_verifier 9|3 client_id 9?|4 client_secret 9?|5 redirect_uri 9?|6 service_account_id 9?|7 post_auth_return_url 9?|8 account_key 9"];
        }
      }
      class Yd extends T {
        constructor(e) {
          super(), this.stateId = "", this.authorizationCode = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Yd().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Yd().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Yd().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Yd, e, t);
        }
        static $() {
          return ["CompleteMcpOAuthRequest|1 state_id 9|2 authorization_code 9"];
        }
      }
      class Zd extends T {
        constructor(e) {
          super(), this.postAuthReturnUrl = "", this.accountKey = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Zd().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Zd().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Zd().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Zd, e, t);
        }
        static $() {
          return ["CompleteMcpOAuthResponse|1 post_auth_return_url 9|2 account_key 9"];
        }
      }
      class Qd extends T {
        constructor(e) {
          super(), this.serverId = 0, this.accountKey = "", this.newAccountKey = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Qd().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Qd().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Qd().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Qd, e, t);
        }
        static $() {
          return ["RenameMcpOAuthAccountRequest|1 server_id 5|2 account_key 9|3 new_account_key 9"];
        }
      }
      class Xd extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Xd().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Xd().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Xd().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Xd, e, t);
        }
        static $() {
          return ["RenameMcpOAuthAccountResponse"];
        }
      }
      class ep extends T {
        constructor(e) {
          super(), this.serverId = 0, this.accountKey = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ep().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ep().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ep().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ep, e, t);
        }
        static $() {
          return ["DeleteMcpOAuthAccountRequest|1 server_id 5|2 account_key 9"];
        }
      }
      class tp extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new tp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new tp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new tp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(tp, e, t);
        }
        static $() {
          return ["DeleteMcpOAuthAccountResponse"];
        }
      }