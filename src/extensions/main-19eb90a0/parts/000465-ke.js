class ke extends f {
        constructor(e) {
          super(), this.interrupted = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ke().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ke().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ke().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ke, e, t);
        }
        static $() {
          return ["InterruptAgentHostTurnResponse|1 interrupted 8"];
        }
      }
      class Ie extends f {
        constructor(e) {
          super(), this.sessionId = "", this.turnId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ie().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ie().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ie().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ie, e, t);
        }
        static $() {
          return ["CancelQueuedAgentHostTurnRequest|1 session_id 9|2 turn_id 9|3 reason 9?|4 initiated_by #0?", P];
        }
      }
      class xe extends f {
        constructor(e) {
          super(), this.cancelled = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xe().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xe().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xe().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xe, e, t);
        }
        static $() {
          return ["CancelQueuedAgentHostTurnResponse|1 cancelled 8"];
        }
      }
      class Ee extends f {
        constructor(e) {
          super(), this.sessionId = "", this.turnIds = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ee().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ee().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ee().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ee, e, t);
        }
        static $() {
          return ["ReorderQueuedAgentHostTurnsRequest|1 session_id 9|2 turn_ids 9*"];
        }
      }
      class Ce extends f {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ce().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ce().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ce().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ce, e, t);
        }
        static $() {
          return ["ReorderQueuedAgentHostTurnsResponse"];
        }
      }
      class Te extends f {
        constructor(e) {
          super(), this.sessionId = "", this.turnId = "", this.edit = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Te().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Te().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Te().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Te, e, t);
        }
        static $() {
          return ["EditQueuedAgentHostTurnRequest|1 session_id 9|2 turn_id 9|3 user_message #0 edit|4 shell_command #1 edit", Pe, Je];
        }
      }
      class Pe extends f {
        constructor(e) {
          super(), this.text = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Pe().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Pe().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Pe().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Pe, e, t);
        }
        static $() {
          return ["QueuedAgentHostUserMessageEdit|1 text 9|2 images #0?", Ae];
        }
      }
      class Ae extends f {
        constructor(e) {
          super(), this.images = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ae().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ae().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ae().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ae, e, t);
        }
        static $() {
          return ["QueuedAgentHostImages|1 images #0*", l.d];
        }
      }
      class Je extends f {
        constructor(e) {
          super(), this.command = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Je().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Je().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Je().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Je, e, t);
        }
        static $() {
          return ["QueuedAgentHostShellCommandEdit|1 command 9"];
        }
      }
      class Re extends f {
        constructor(e) {
          super(), this.edited = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Re().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Re().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Re().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Re, e, t);
        }
        static $() {
          return ["EditQueuedAgentHostTurnResponse|1 edited 8"];
        }
      }
      class Be extends f {
        constructor(e) {
          super(), this.path = "", this.reason = "", this.isNewFile = !1, this.diffString = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Be().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Be().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Be().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Be, e, t);
        }
        static $() {
          return ["AgentHostApprovalWriteDetails|1 path 9|2 reason 9|3 is_new_file 8|4 diff_string 9|5 before 9?|6 after 9?|7 block_reason #0?", _];
        }
      }
      class Me extends f {
        constructor(e) {
          super(), this.path = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Me().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Me().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Me().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Me, e, t);
        }
        static $() {
          return ["AgentHostApprovalReadDetails|1 path 9|2 reason 9?"];
        }
      }
      class qe extends f {
        constructor(e) {
          super(), this.command = "", this.workingDirectory = "", this.timeout = 0, this.notAllowedCommands = [], this.suggestedAllowlistEntries = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new qe().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new qe().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new qe().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(qe, e, t);
        }
        static $() {
          return ["AgentHostApprovalShellDetails|1 command 9|2 working_directory 9|3 timeout 13|4 reason 9?|5 hook_source #0?|6 is_sandbox_available 8?|7 is_sandbox_enabled 8?|8 can_allowlist 8?|9 not_allowed_commands 9*|10 suggested_allowlist_entries 9*|11 smart_mode_approval_reason 9?|12 smart_mode_approval_request_id 9?", b];
        }
      }
      class Oe extends f {
        constructor(e) {
          super(), this.path = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Oe().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Oe().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Oe().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Oe, e, t);
        }
        static $() {
          return ["AgentHostApprovalDeleteDetails|1 path 9"];
        }
      }
      class De extends f {
        constructor(e) {
          super(), this.name = "", this.toolName = "", this.providerIdentifier = "", this.args = {}, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new De().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new De().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new De().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(De, e, t);
        }
        static $() {
          return ["AgentHostApprovalMcpDetails|1 name 9|2 tool_name 9|3 provider_identifier 9|4 args 9,#0|5 source 9?|6 reason 9?|7 hook_source #1?|8 can_allowlist 8?|9 smart_mode_approval_reason 9?|10 smart_mode_approval_request_id 9?", n.Value, b];
        }
      }
      class Ne extends f {
        constructor(e) {
          super(), this.type = S.UNSPECIFIED, this.details = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ne().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ne().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ne().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ne, e, t);
        }
        static $() {
          return ["AgentHostApprovalOperation|1 type #0|2 write #1 details|3 read #2 details|4 shell #3 details|5 delete #4 details|6 mcp #5 details", S, Be, Me, qe, Oe, De];
        }
      }
      class Ue extends f {
        constructor(e) {
          super(), this.toolCallId = "", this.offeredAllowlistEntries = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ue().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ue().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ue().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ue, e, t);
        }
        static $() {
          return ["AgentHostApprovalRequest|1 tool_call_id 9|2 operation #0|3 offered_allowlist_entries 9*", Ne];
        }
      }
      class Fe extends f {
        constructor(e) {
          super(), this.approved = !1, this.allowlistEntries = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Fe().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Fe().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Fe().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Fe, e, t);
        }
        static $() {
          return ["AgentHostApprovalResult|1 approved 8|2 reason 9?|3 allowlist_entries 9*"];
        }
      }
      class $e extends f {
        constructor(e) {
          super(), this.requestId = "", this.message = "", this.requestedSchemaJson = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $e().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $e().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $e().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($e, e, t);
        }
        static $() {
          return ["McpElicitationRequest|1 request_id 9|2 message 9|3 requested_schema_json 9"];
        }
      }
      class Le extends f {
        constructor(e) {
          super(), this.action = je.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Le().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Le().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Le().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Le, e, t);
        }
        static $() {
          return ["McpElicitationResponse|1 action #0|2 content #1", je, n.Struct];
        }
      }
      var je = (0, m.QT)(n.proto3, h, "McpElicitationResponse.Action", [[0, "UNSPECIFIED"], [1, "ACCEPT"], [2, "DECLINE"], [3, "CANCEL"]], 1);
      class Ge extends f {
        constructor(e) {
          super(), this.serverName = "", this.toolName = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ge().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ge().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ge().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ge, e, t);
        }
        static $() {
          return ["AgentHostMcpElicitationRequest|1 server_name 9|2 tool_name 9|3 tool_call_id 9?|4 elicitation #0", $e];
        }
      }
      class ze extends f {
        constructor(e) {
          super(), this.sessionId = "", this.interactionId = "", this.answer = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ze().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ze().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ze().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ze, e, t);
        }
        static $() {
          return ["RespondToAgentHostInteractionRequest|1 session_id 9|2 interaction_id 9|3 interaction_response #0 answer|4 exec_approval #1 answer|5 mcp_elicitation #2 answer", s.Y5, Fe, Le];
        }
      }
      class He extends f {
        constructor(e) {
          super(), this.status = k.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new He().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new He().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new He().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(He, e, t);
        }
        static $() {
          return ["RespondToAgentHostInteractionResponse|1 status #0", k];
        }
      }
      class We extends f {
        constructor(e) {
          super(), this.interactionId = "", this.turnId = "", this.question = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new We().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new We().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new We().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(We, e, t);
        }
        static $() {
          return ["AgentHostPendingInteraction|1 interaction_id 9|2 turn_id 9|3 interaction_query #0 question|4 exec_approval #1 question|5 mcp_elicitation #2 question", s.Pd7, Ue, Ge];
        }
      }
      class Ke extends f {
        constructor(e) {
          super(), this.sessionId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ke().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ke().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ke().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ke, e, t);
        }
        static $() {
          return ["WatchAgentHostSessionInteractionsRequest|1 session_id 9"];
        }
      }
      class Ve extends f {
        constructor(e) {
          super(), this.event = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ve().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ve().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ve().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ve, e, t);
        }
        static $() {
          return ["WatchAgentHostSessionInteractionsEvent|1 snapshot #0 event|2 state #1 event", Ye, Ze];
        }
      }
      class Ye extends f {
        constructor(e) {
          super(), this.interactions = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ye().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ye().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ye().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ye, e, t);
        }
        static $() {
          return ["AgentHostSessionInteractionsSnapshot|1 interactions #0*", We];
        }
      }
      class Ze extends f {
        constructor(e) {
          super(), this.interactions = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ze().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ze().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ze().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ze, e, t);
        }
        static $() {
          return ["AgentHostSessionInteractionsState|1 interactions #0*", We];
        }
      }
      class Qe extends f {
        constructor(e) {
          super(), this.id = "", this.kind = I.UNSPECIFIED, this.state = x.UNSPECIFIED, this.hasAbort = !1, this.metadata = {}, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Qe().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Qe().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Qe().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Qe, e, t);
        }
        static $() {
          return ["AgentHostBackgroundWork|1 id 9|2 kind #0|3 state #1|4 owner_id 9?|5 has_abort 8|6 metadata 9,9", I, x];
        }
      }
      class Xe extends f {
        constructor(e) {
          super(), this.sessionId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Xe().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Xe().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Xe().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Xe, e, t);
        }
        static $() {
          return ["WatchAgentHostSessionBackgroundWorkRequest|1 session_id 9|2 kind #0?|3 state #1?|4 owner_id 9?", I, x];
        }
      }
      class et extends f {
        constructor(e) {
          super(), this.event = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new et().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new et().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new et().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(et, e, t);
        }
        static $() {
          return ["WatchAgentHostSessionBackgroundWorkEvent|1 snapshot #0 event|2 state #1 event", st, ot];
        }
      }
      class tt extends f {
        constructor(e) {
          super(), this.sessionId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new tt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new tt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new tt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(tt, e, t);
        }
        static $() {
          return ["WatchAgentHostSessionTurnLifecycleRequest|1 session_id 9"];
        }
      }
      class rt extends f {
        constructor(e) {
          super(), this.event = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new rt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new rt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new rt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(rt, e, t);
        }
        static $() {
          return ["WatchAgentHostSessionTurnLifecycleEvent|1 ready #0 event|2 lifecycle #1 event", nt, Gt];
        }
      }
      class nt extends f {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new nt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new nt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new nt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(nt, e, t);
        }
        static $() {
          return ["AgentHostTurnLifecycleWatchReady"];
        }
      }
      class st extends f {
        constructor(e) {
          super(), this.work = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new st().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new st().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new st().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(st, e, t);
        }
        static $() {
          return ["AgentHostSessionBackgroundWorkSnapshot|1 work #0*", Qe];
        }
      }
      class ot extends f {
        constructor(e) {
          super(), this.work = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ot().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ot().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ot().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ot, e, t);
        }
        static $() {
          return ["AgentHostSessionBackgroundWorkState|1 work #0*", Qe];
        }
      }
      class it extends f {
        constructor(e) {
          super(), this.clientInstanceId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new it().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new it().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new it().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(it, e, t);
        }
        static $() {
          return ["WatchAgentHostTurnsRequest|1 client_instance_id 9"];
        }
      }
      class at extends f {
        constructor(e) {
          super(), this.event = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new at().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new at().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new at().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(at, e, t);
        }
        static $() {
          return ["WatchAgentHostTurnsEvent|1 ready #0 event|2 turn #1 event", ct, lt];
        }
      }
      class ct extends f {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ct().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ct().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ct().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ct, e, t);
        }
        static $() {
          return ["AgentHostTurnsWatchReady"];
        }
      }
      class lt extends f {
        constructor(e) {
          super(), this.sessionId = "", this.event = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new lt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new lt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new lt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(lt, e, t);
        }
        static $() {
          return ["AgentHostTurnEvent|1 session_id 9|2 started #0 event|3 settled #1 event", or, dr];
        }
      }
      class ut extends f {
        constructor(e) {
          super(), this.sessionId = "", this.workId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ut().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ut().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ut().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ut, e, t);
        }
        static $() {
          return ["AbortAgentHostBackgroundWorkRequest|1 session_id 9|2 work_id 9"];
        }
      }
      class dt extends f {
        constructor(e) {
          super(), this.aborted = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new dt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new dt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new dt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(dt, e, t);
        }
        static $() {
          return ["AbortAgentHostBackgroundWorkResponse|1 aborted 8"];
        }
      }
      class pt extends f {
        constructor(e) {
          super(), this.sessionId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new pt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new pt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new pt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(pt, e, t);
        }
        static $() {
          return ["AbortAllAgentHostBackgroundWorkRequest|1 session_id 9|2 kind #0?|3 state #1?|4 owner_id 9?", I, x];
        }
      }
      class mt extends f {
        constructor(e) {
          super(), this.abortedCount = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new mt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new mt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new mt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(mt, e, t);
        }
        static $() {
          return ["AbortAllAgentHostBackgroundWorkResponse|1 aborted_count 13"];
        }
      }
      class ht extends f {
        constructor(e) {
          super(), this.sessionId = "", this.shellId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ht().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ht().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ht().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ht, e, t);
        }
        static $() {
          return ["WatchAgentHostSessionShellOutputRequest|1 session_id 9|2 shell_id 9|3 include_snapshot 8?|4 from_output_offset 4?"];
        }
      }
      class ft extends f {
        constructor(e) {
          super(), this.event = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ft().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ft().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ft().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ft, e, t);
        }
        static $() {
          return ["WatchAgentHostSessionShellOutputEvent|1 snapshot #0 event|2 output #1 event|3 lifecycle #2 event", gt, yt, wt];
        }
      }
      class gt extends f {
        constructor(e) {
          super(), this.shellId = "", this.command = "", this.cwd = "", this.state = E.UNSPECIFIED, this.bufferedOutput = new Uint8Array(0), this.nextOutputOffset = n.protoInt64.zero, this.adopted = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new gt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new gt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new gt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(gt, e, t);
        }
        static $() {
          return ["AgentHostShellOutputSnapshot|1 shell_id 9|2 command 9|3 cwd 9|4 state #0|5 buffered_output 12|6 next_output_offset 4|7 tool_call_id 9?|8 title 9?|9 adopted 8", E];
        }
      }
      class yt extends f {
        constructor(e) {
          super(), this.shellId = "", this.outputOffset = n.protoInt64.zero, this.stream = {
            case: void 0
          }, this.isBackpressured = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new yt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new yt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new yt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(yt, e, t);
        }
        static $() {
          return ["AgentHostShellOutputChunk|1 shell_id 9|2 output_offset 4|3 stdout 12 stream|4 stderr 12 stream|5 is_backpressured 8"];
        }
      }
      class wt extends f {
        constructor(e) {
          super(), this.shellId = "", this.state = E.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new wt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new wt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new wt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(wt, e, t);
        }
        static $() {
          return ["AgentHostShellLifecycle|1 shell_id 9|2 state #0|3 exit_code 5?|4 abort_reason 9?", E];
        }
      }
      class vt extends f {
        constructor(e) {
          super(), this.sessionId = "", this.shellId = "", this.data = new Uint8Array(0), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new vt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new vt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new vt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(vt, e, t);
        }
        static $() {
          return ["WriteAgentHostSessionShellInputRequest|1 session_id 9|2 shell_id 9|3 data 12"];
        }
      }
      class _t extends f {
        constructor(e) {
          super(), this.bytesAccepted = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _t().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _t().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _t().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_t, e, t);
        }
        static $() {
          return ["WriteAgentHostSessionShellInputResponse|1 bytes_accepted 4"];
        }
      }
      class bt extends f {
        constructor(e) {
          super(), this.sessionId = "", this.clientInstanceId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new bt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new bt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new bt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(bt, e, t);
        }
        static $() {
          return ["AttachAgentHostSessionRequest|1 session_id 9|2 last_event_id 4?|3 background_task_completions_only 8?|4 client_instance_id 9|5 turn_id 9?"];
        }
      }
      class St extends f {
        constructor(e) {
          super(), this.sessionId = "", this.blobIds = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new St().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new St().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new St().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(St, e, t);
        }
        static $() {
          return ["GetAgentHostSessionBlobsRequest|1 session_id 9|2 blob_ids 12*|3 max_response_bytes 4?"];
        }
      }
      class kt extends f {
        constructor(e) {
          super(), this.blobId = new Uint8Array(0), this.data = new Uint8Array(0), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new kt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new kt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new kt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(kt, e, t);
        }
        static $() {
          return ["AgentHostSessionBlob|1 blob_id 12|2 data 12"];
        }
      }