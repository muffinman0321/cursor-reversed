UpdateAgentHostDaemonAuthResponse = class _UpdateAgentHostDaemonAuthResponse extends __protoMessage3124 {
      constructor(data) {
        super();
        this.accepted = false;
        this.privacyMode = PrivacyMode.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateAgentHostDaemonAuthResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateAgentHostDaemonAuthResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateAgentHostDaemonAuthResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateAgentHostDaemonAuthResponse, a, b2);
      }
      static $() {
        return ["UpdateAgentHostDaemonAuthResponse|1 accepted 8|2 rejection_reason 9?|3 privacy_mode #0", PrivacyMode];
      }
    };
    SetAgentHostSessionTitleRequest = class _SetAgentHostSessionTitleRequest extends __protoMessage3124 {
      constructor(data) {
        super();
        this.sessionId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetAgentHostSessionTitleRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetAgentHostSessionTitleRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetAgentHostSessionTitleRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetAgentHostSessionTitleRequest, a, b2);
      }
      static $() {
        return ["SetAgentHostSessionTitleRequest|1 session_id 9|2 title 9?"];
      }
    };
    SetAgentHostSessionTitleResponse = class _SetAgentHostSessionTitleResponse extends __protoMessage3124 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetAgentHostSessionTitleResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetAgentHostSessionTitleResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetAgentHostSessionTitleResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetAgentHostSessionTitleResponse, a, b2);
      }
      static $() {
        return ["SetAgentHostSessionTitleResponse"];
      }
    };
    PauseAgentHostGoalRequest = class _PauseAgentHostGoalRequest extends __protoMessage3124 {
      constructor(data) {
        super();
        this.sessionId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PauseAgentHostGoalRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PauseAgentHostGoalRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PauseAgentHostGoalRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PauseAgentHostGoalRequest, a, b2);
      }
      static $() {
        return ["PauseAgentHostGoalRequest|1 session_id 9"];
      }
    };
    PauseAgentHostGoalResponse = class _PauseAgentHostGoalResponse extends __protoMessage3124 {
      constructor(data) {
        super();
        this.paused = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PauseAgentHostGoalResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PauseAgentHostGoalResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PauseAgentHostGoalResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PauseAgentHostGoalResponse, a, b2);
      }
      static $() {
        return ["PauseAgentHostGoalResponse|1 paused 8"];
      }
    };
    ResumeAgentHostGoalRequest = class _ResumeAgentHostGoalRequest extends __protoMessage3124 {
      constructor(data) {
        super();
        this.sessionId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ResumeAgentHostGoalRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ResumeAgentHostGoalRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ResumeAgentHostGoalRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ResumeAgentHostGoalRequest, a, b2);
      }
      static $() {
        return ["ResumeAgentHostGoalRequest|1 session_id 9"];
      }
    };
    ResumeAgentHostGoalResponse = class _ResumeAgentHostGoalResponse extends __protoMessage3124 {
      constructor(data) {
        super();
        this.resumed = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ResumeAgentHostGoalResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ResumeAgentHostGoalResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ResumeAgentHostGoalResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ResumeAgentHostGoalResponse, a, b2);
      }
      static $() {
        return ["ResumeAgentHostGoalResponse|1 resumed 8"];
      }
    };
    AgentHostSessionEvent = class _AgentHostSessionEvent extends __protoMessage3124 {
      constructor(data) {
        super();
        this.eventId = protoInt64.zero;
        this.event = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostSessionEvent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostSessionEvent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostSessionEvent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostSessionEvent, a, b2);
      }
      static $() {
        return ["AgentHostSessionEvent|1 event_id 4|14 keepalive 8?|2 interaction_update #0 event|3 conversation_state #1 event|4 turn_started #2 event|8 turn_awaiting_input #3 event|9 turn_settled #4 event|10 interaction_resolved #5 event|11 subagent_started #6 event|12 background_task_completed #7 event|13 turn_interactions_superseded #8 event", InteractionUpdate, ConversationStateStructure, AgentHostTurnStarted, AgentHostTurnAwaitingInput, AgentHostTurnSettled, AgentHostInteractionResolved, AgentHostSubagentStarted, AgentHostBackgroundTaskCompleted, AgentHostTurnInteractionsSuperseded];
      }
    };
    AgentHostBackgroundTaskCompleted = class _AgentHostBackgroundTaskCompleted extends __protoMessage3124 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostBackgroundTaskCompleted().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostBackgroundTaskCompleted().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostBackgroundTaskCompleted().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostBackgroundTaskCompleted, a, b2);
      }
      static $() {
        return ["AgentHostBackgroundTaskCompleted|1 completion #0", BackgroundTaskCompletion];
      }
    };
    AgentHostTurnLifecycle = class _AgentHostTurnLifecycle extends __protoMessage3124 {
      constructor(data) {
        super();
        this.turnId = "";
        this.event = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostTurnLifecycle().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostTurnLifecycle().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostTurnLifecycle().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostTurnLifecycle, a, b2);
      }
      static $() {
        return ["AgentHostTurnLifecycle|1 turn_id 9|2 network_phase_started #0 event|3 response_metadata #1 event|4 connection_state_changed #2 event|5 first_message #3 event|6 first_message_network #4 event|7 first_non_heartbeat_response #5 event|8 ttft_breakdown #6 event|9 finished #7 event|10 turn_runtime_selected #8 event|11 gateway_request #9 event", AgentHostNetworkPhaseStarted, AgentHostResponseMetadata, AgentHostConnectionStateChanged, AgentHostFirstMessage, AgentHostFirstMessageNetwork, AgentHostFirstNonHeartbeatResponse, AgentHostTtftBreakdown, AgentHostTurnLifecycleFinished, AgentHostTurnRuntimeSelected, AgentHostGatewayRequest];
      }
    };
    AgentHostTurnLifecycleFinished = class _AgentHostTurnLifecycleFinished extends __protoMessage3124 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostTurnLifecycleFinished().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostTurnLifecycleFinished().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostTurnLifecycleFinished().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostTurnLifecycleFinished, a, b2);
      }
      static $() {
        return ["AgentHostTurnLifecycleFinished"];
      }
    };
    AgentHostNetworkPhaseStarted = class _AgentHostNetworkPhaseStarted extends __protoMessage3124 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostNetworkPhaseStarted().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostNetworkPhaseStarted().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostNetworkPhaseStarted().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostNetworkPhaseStarted, a, b2);
      }
      static $() {
        return ["AgentHostNetworkPhaseStarted"];
      }
    };
    AgentHostTurnRuntimeSelected = class _AgentHostTurnRuntimeSelected extends __protoMessage3124 {
      constructor(data) {
        super();
        this.runtime = "";
        this.reason = "";
        this.replacesEarlierRoute = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostTurnRuntimeSelected().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostTurnRuntimeSelected().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostTurnRuntimeSelected().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostTurnRuntimeSelected, a, b2);
      }
      static $() {
        return ["AgentHostTurnRuntimeSelected|1 runtime 9|2 reason 9|3 replaces_earlier_route 8"];
      }
    };
    AgentHostResponseMetadata = class _AgentHostResponseMetadata extends __protoMessage3124 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostResponseMetadata().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostResponseMetadata().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostResponseMetadata().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostResponseMetadata, a, b2);
      }
      static $() {
        return ["AgentHostResponseMetadata|1 server_region 9?|2 transport_mode 9?"];
      }
    };
    AgentHostReconnectTrigger = class _AgentHostReconnectTrigger extends __protoMessage3124 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostReconnectTrigger().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostReconnectTrigger().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostReconnectTrigger().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostReconnectTrigger, a, b2);
      }
      static $() {
        return ["AgentHostReconnectTrigger|1 error_class 9?|2 connect_code 13?|3 connect_code_name 9?|4 error_code 13?|5 count_as_server_error 8?|6 count_as_transport_error 8?|7 stall_aborted 8?|8 originating_request_id 9?|9 attempt_request_id 9?|10 endpoint_url 9?|11 transport_failure_kind 9?|12 transport_mode 9?|13 loop 9?"];
      }
    };
    AgentHostConnectionStateChanged = class _AgentHostConnectionStateChanged extends __protoMessage3124 {
      constructor(data) {
        super();
        this.state = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostConnectionStateChanged().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostConnectionStateChanged().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostConnectionStateChanged().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostConnectionStateChanged, a, b2);
      }
      static $() {
        return ["AgentHostConnectionStateChanged|1 connected #0 state|2 reconnecting #1 state", AgentHostConnected, AgentHostReconnecting];
      }
    };
    AgentHostConnected = class _AgentHostConnected extends __protoMessage3124 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostConnected().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostConnected().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostConnected().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostConnected, a, b2);
      }
      static $() {
        return ["AgentHostConnected"];
      }
    };
    AgentHostReconnecting = class _AgentHostReconnecting extends __protoMessage3124 {
      constructor(data) {
        super();
        this.attempt = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostReconnecting().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostReconnecting().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostReconnecting().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostReconnecting, a, b2);
      }
      static $() {
        return ["AgentHostReconnecting|1 attempt 13|2 trigger #0?", AgentHostReconnectTrigger];
      }
    };
    AgentHostFirstMessage = class _AgentHostFirstMessage extends __protoMessage3124 {
      constructor(data) {
        super();
        this.elapsedMs = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostFirstMessage().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostFirstMessage().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostFirstMessage().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostFirstMessage, a, b2);
      }
      static $() {
        return ["AgentHostFirstMessage|1 elapsed_ms 1"];
      }
    };
    AgentHostFirstMessageNetwork = class _AgentHostFirstMessageNetwork extends __protoMessage3124 {
      constructor(data) {
        super();
        this.elapsedMs = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostFirstMessageNetwork().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostFirstMessageNetwork().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostFirstMessageNetwork().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostFirstMessageNetwork, a, b2);
      }
      static $() {
        return ["AgentHostFirstMessageNetwork|1 elapsed_ms 1"];
      }
    };
    AgentHostFirstNonHeartbeatResponse = class _AgentHostFirstNonHeartbeatResponse extends __protoMessage3124 {
      constructor(data) {
        super();
        this.handshakeMs = 0;
        this.attempt = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostFirstNonHeartbeatResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostFirstNonHeartbeatResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostFirstNonHeartbeatResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostFirstNonHeartbeatResponse, a, b2);
      }
      static $() {
        return ["AgentHostFirstNonHeartbeatResponse|1 handshake_ms 1|2 attempt 13"];
      }
    };
    AgentHostTtftBreakdown = class _AgentHostTtftBreakdown extends __protoMessage3124 {
      constructor(data) {
        super();
        this.serverFirstTokenMs = 0;
        this.preStreamSetupMs = 0;
        this.waitForFirstEventMs = 0;
        this.slowPoolWaitMs = 0;
        this.attempt = 0;
        this.clientClock = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostTtftBreakdown().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostTtftBreakdown().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostTtftBreakdown().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostTtftBreakdown, a, b2);
      }
      static $() {
        return ["AgentHostTtftBreakdown|1 server_first_token_ms 1|2 pre_stream_setup_ms 1|3 wait_for_first_event_ms 1|4 provider_ttft_ms 1?|5 slow_pool_wait_ms 1|6 attempt 13|7 client_prep_ms 1?|8 client_clock 8"];
      }
    };
    AgentHostGatewayRequest = class _AgentHostGatewayRequest extends __protoMessage3124 {
      constructor(data) {
        super();
        this.requestId = "";
        this.attempt = 0;
        this.requestIndex = 0;
        this.sentAtEpochMs = 0;
        this.totalMs = 0;
        this.outcome = AgentHostGatewayRequestOutcome.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostGatewayRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostGatewayRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostGatewayRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostGatewayRequest, a, b2);
      }
      static $() {
        return ["AgentHostGatewayRequest|1 request_id 9|2 attempt 13|3 request_index 13|4 sent_at_epoch_ms 1|5 ttfb_ms 1?|6 first_event_ms 1?|7 first_content_ms 1?|8 stream_ms 1?|9 total_ms 1|10 http_status 13?|11 output_tokens 13?|12 output_tokens_per_second 1?|13 gateway_request_id 9?|14 model_id 9?|15 outcome #0|16 error_name 9?", AgentHostGatewayRequestOutcome];
      }
    };
    AgentHostSubagentStarted = class _AgentHostSubagentStarted extends __protoMessage3124 {
      constructor(data) {
        super();
        this.turnId = "";
        this.parentToolCallId = "";
        this.childSessionId = "";
        this.rootSessionId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostSubagentStarted().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostSubagentStarted().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostSubagentStarted().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostSubagentStarted, a, b2);
      }
      static $() {
        return ["AgentHostSubagentStarted|1 turn_id 9|2 parent_tool_call_id 9|3 child_session_id 9|4 root_session_id 9"];
      }
    };
    AgentHostTurnStarted = class _AgentHostTurnStarted extends __protoMessage3124 {
      constructor(data) {
        super();
        this.turnId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostTurnStarted().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostTurnStarted().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostTurnStarted().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostTurnStarted, a, b2);
      }
      static $() {
        return ["AgentHostTurnStarted|1 turn_id 9"];
      }
    };
    AgentHostTurnInteractionsSuperseded = class _AgentHostTurnInteractionsSuperseded extends __protoMessage3124 {
      constructor(data) {
        super();
        this.turnId = "";
        this.continuation = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostTurnInteractionsSuperseded().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostTurnInteractionsSuperseded().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostTurnInteractionsSuperseded().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostTurnInteractionsSuperseded, a, b2);
      }
      static $() {
        return ["AgentHostTurnInteractionsSuperseded|1 turn_id 9|2 replay_action_from_state #0 continuation|3 resume_from_checkpoint #0 continuation", ConversationStateStructure];
      }
    };
    AgentHostTurnAwaitingInput = class _AgentHostTurnAwaitingInput extends __protoMessage3124 {
      constructor(data) {
        super();
        this.turnId = "";
        this.requestId = "";
        this.interactionId = "";
        this.question = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostTurnAwaitingInput().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostTurnAwaitingInput().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostTurnAwaitingInput().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostTurnAwaitingInput, a, b2);
      }
      static $() {
        return ["AgentHostTurnAwaitingInput|1 turn_id 9|2 request_id 9|3 interaction_id 9|4 interaction_query #0 question|5 exec_approval #1 question|6 mcp_elicitation #2 question", InteractionQuery, AgentHostApprovalRequest, AgentHostMcpElicitationRequest];
      }
    };
    AgentHostInteractionCancelled = class _AgentHostInteractionCancelled extends __protoMessage3124 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostInteractionCancelled().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostInteractionCancelled().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostInteractionCancelled().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostInteractionCancelled, a, b2);
      }
      static $() {
        return ["AgentHostInteractionCancelled|1 reason 9?"];
      }
    };
    AgentHostInteractionFailed = class _AgentHostInteractionFailed extends __protoMessage3124 {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostInteractionFailed().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostInteractionFailed().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostInteractionFailed().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostInteractionFailed, a, b2);
      }
      static $() {
        return ["AgentHostInteractionFailed|1 error 9"];
      }
    };
    AgentHostInteractionResolved = class _AgentHostInteractionResolved extends __protoMessage3124 {
      constructor(data) {
        super();
        this.turnId = "";
        this.interactionId = "";
        this.resolution = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostInteractionResolved().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostInteractionResolved().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostInteractionResolved().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostInteractionResolved, a, b2);
      }
      static $() {
        return ["AgentHostInteractionResolved|1 turn_id 9|2 interaction_id 9|3 responded #0 resolution|4 cancelled #1 resolution|5 failed #2 resolution|6 exec_approval #3 resolution|7 mcp_elicitation #4 resolution", InteractionResponse, AgentHostInteractionCancelled, AgentHostInteractionFailed, AgentHostApprovalResult, McpElicitationResponse];
      }
    };
    AgentHostTurnSettled = class _AgentHostTurnSettled extends __protoMessage3124 {
      constructor(data) {
        super();
        this.turnId = "";
        this.outcome = AgentHostTurnOutcome.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostTurnSettled().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostTurnSettled().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostTurnSettled().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostTurnSettled, a, b2);
      }
      static $() {
        return ["AgentHostTurnSettled|1 turn_id 9|2 outcome #0|3 detail 9?|4 error #1?|5 interrupted_by #2?|6 stop_reason #3?", AgentHostTurnOutcome, AgentHostTurnError, AgentHostTurnInterruptInitiator, AgentHostTurnStopReason];
      }
    };
    AgentHostTurnError = class _AgentHostTurnError extends __protoMessage3124 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostTurnError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostTurnError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostTurnError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostTurnError, a, b2);
      }
      static $() {
        return ["AgentHostTurnError|1 kind 9?|2 title 9?|3 detail 9?|4 is_retryable 8?|5 connect_code 13?|6 inference_request_error_type 9?|7 request_id 9?|8 error_details #0?|9 action 9?", ErrorDetails];
      }
    };
    AgentHostTurnOptions = class _AgentHostTurnOptions extends __protoMessage3124 {
      constructor(data) {
        super();
        this.selectedSubagentModels = [];
        this.subagentModelOverrides = [];
        this.requestHeaders = {};
        this.allowedTools = [];
        this.excludedTools = [];
        this.privateInferenceTurnedOffModelIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostTurnOptions().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostTurnOptions().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostTurnOptions().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostTurnOptions, a, b2);
      }
      static $() {
        return ["AgentHostTurnOptions|1 generation_uuid 9?|2 custom_system_prompt 9?|3 exclude_workspace_context 8?|4 enable_agent_retries 8?|5 fixed_retry_delay_ms 13?|6 endless_retries 8?|7 agent_session_id 9?|8 is_running_in_test 8?|9 stall_advisory_timeout_ms 13?|10 stall_fail_timeout_ms 13?|11 selected_subagent_models #0*|12 subagent_model_overrides #1*|13 request_context_blob_transport_mode 9?|14 request_context_blob_max_bytes 13?|15 request_context_dynamic_inline_max_bytes 13?|17 blob_encryption_key 9?|18 client_supports_inline_images 8?|19 client_supports_preview_card 8?|20 client_supports_send_to_user 8?|22 client_supports_routed_model_update 8?|23 request_headers 9,9|24 system_prompt_spec #2?|25 max_steps 13?|26 allowed_tools 9*|27 excluded_tools 9*|28 can_create_cloud_subagents 8?|29 started_as_new_project 8?|30 first_project_onboarding 8?|31 harness 9?|32 subagent_smart_mode_auto_run 8?|33 local_loop_gate_enabled 8?|35 private_inference_turned_off_model_ids 9*", RequestedModel, SubagentModelOverride, SystemPromptSpec];
      }
    };