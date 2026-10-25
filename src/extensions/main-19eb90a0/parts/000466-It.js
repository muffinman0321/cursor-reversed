class It extends f {
        constructor(e) {
          super(), this.blobs = [], this.missingBlobIds = [], this.oversizeBlobIds = [], this.remainingBlobIds = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new It().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new It().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new It().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(It, e, t);
        }
        static $() {
          return ["GetAgentHostSessionBlobsResponse|1 blobs #0*|2 missing_blob_ids 12*|4 oversize_blob_ids 12*|3 remaining_blob_ids 12*", kt];
        }
      }
      class xt extends f {
        constructor(e) {
          super(), this.path = "", this.readOffset = n.protoInt64.zero, this.readLimit = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xt, e, t);
        }
        static $() {
          return ["ReadAgentHostFileRequest|1 path 9|2 read_offset 4|3 read_limit 4|4 cached_mtime_ms 3?"];
        }
      }
      class Et extends f {
        constructor(e) {
          super(), this.totalBytes = n.protoInt64.zero, this.mtimeMs = n.protoInt64.zero, this.result = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Et().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Et().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Et().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Et, e, t);
        }
        static $() {
          return ["ReadAgentHostFileResponse|1 total_bytes 4|2 mtime_ms 3|3 chunk #0 result|4 not_modified #1 result|5 too_large #2 result", Ct, Tt, Pt];
        }
      }
      class Ct extends f {
        constructor(e) {
          super(), this.offset = n.protoInt64.zero, this.data = new Uint8Array(0), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ct().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ct().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ct().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ct, e, t);
        }
        static $() {
          return ["AgentHostFileChunk|1 offset 4|2 data 12"];
        }
      }
      class Tt extends f {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Tt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Tt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Tt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Tt, e, t);
        }
        static $() {
          return ["AgentHostFileNotModified"];
        }
      }
      class Pt extends f {
        constructor(e) {
          super(), this.maxBytes = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Pt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Pt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Pt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Pt, e, t);
        }
        static $() {
          return ["AgentHostFileTooLarge|1 max_bytes 4"];
        }
      }
      class At extends f {
        constructor(e) {
          super(), this.expectedApiSchemaRevision = "", this.desiredLocalLoopEnabled = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new At().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new At().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new At().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(At, e, t);
        }
        static $() {
          return ["GetAgentHostDaemonInfoRequest|1 expected_api_schema_revision 9|2 desired_local_loop_enabled 8|3 allow_newer_schema 8?"];
        }
      }
      class Jt extends f {
        constructor(e) {
          super(), this.daemonVersion = "", this.apiSchemaRevision = "", this.localLoopEnabled = !1, this.listenAddress = "", this.processPid = 0, this.runningSessionCount = 0, this.buildIdentity = "", this.capabilities = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Jt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Jt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Jt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Jt, e, t);
        }
        static $() {
          return ["GetAgentHostDaemonInfoResponse|1 daemon_version 9|2 api_schema_revision 9|3 local_loop_enabled 8|4 listen_address 9|5 process_pid 13|6 running_session_count 13|7 build_identity 9|8 capabilities 9*"];
        }
      }
      class Rt extends f {
        constructor(e) {
          super(), this.reason = "", this.onlyIfIdle = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Rt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Rt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Rt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Rt, e, t);
        }
        static $() {
          return ["ShutdownAgentHostDaemonRequest|1 reason 9|2 only_if_idle 8"];
        }
      }
      class Bt extends f {
        constructor(e) {
          super(), this.shutdownScheduled = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Bt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Bt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Bt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Bt, e, t);
        }
        static $() {
          return ["ShutdownAgentHostDaemonResponse|1 shutdown_scheduled 8"];
        }
      }
      class Mt extends f {
        constructor(e) {
          super(), this.accessToken = "", this.issuedAtMs = n.protoInt64.zero, this.clientInstanceId = "", this.signedOut = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Mt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Mt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Mt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Mt, e, t);
        }
        static $() {
          return ["UpdateAgentHostDaemonAuthRequest|1 access_token 9|2 issued_at_ms 4|3 expires_at_ms 4?|4 client_instance_id 9|5 signed_out 8"];
        }
      }
      class qt extends f {
        constructor(e) {
          super(), this.accepted = !1, this.privacyMode = u.Y.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new qt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new qt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new qt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(qt, e, t);
        }
        static $() {
          return ["UpdateAgentHostDaemonAuthResponse|1 accepted 8|2 rejection_reason 9?|3 privacy_mode #0", u.Y];
        }
      }
      class Ot extends f {
        constructor(e) {
          super(), this.sessionId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ot().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ot().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ot().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ot, e, t);
        }
        static $() {
          return ["SetAgentHostSessionTitleRequest|1 session_id 9|2 title 9?"];
        }
      }
      class Dt extends f {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Dt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Dt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Dt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Dt, e, t);
        }
        static $() {
          return ["SetAgentHostSessionTitleResponse"];
        }
      }
      class Nt extends f {
        constructor(e) {
          super(), this.sessionId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Nt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Nt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Nt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Nt, e, t);
        }
        static $() {
          return ["PauseAgentHostGoalRequest|1 session_id 9"];
        }
      }
      class Ut extends f {
        constructor(e) {
          super(), this.paused = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ut().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ut().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ut().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ut, e, t);
        }
        static $() {
          return ["PauseAgentHostGoalResponse|1 paused 8"];
        }
      }
      class Ft extends f {
        constructor(e) {
          super(), this.sessionId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ft().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ft().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ft().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ft, e, t);
        }
        static $() {
          return ["ResumeAgentHostGoalRequest|1 session_id 9"];
        }
      }
      class $t extends f {
        constructor(e) {
          super(), this.resumed = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $t().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $t().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $t().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($t, e, t);
        }
        static $() {
          return ["ResumeAgentHostGoalResponse|1 resumed 8"];
        }
      }
      class Lt extends f {
        constructor(e) {
          super(), this.eventId = n.protoInt64.zero, this.event = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Lt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Lt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Lt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Lt, e, t);
        }
        static $() {
          return ["AgentHostSessionEvent|1 event_id 4|14 keepalive 8?|2 interaction_update #0 event|3 conversation_state #1 event|4 turn_started #2 event|8 turn_awaiting_input #3 event|9 turn_settled #4 event|10 interaction_resolved #5 event|11 subagent_started #6 event|12 background_task_completed #7 event|13 turn_interactions_superseded #8 event", s.Uq, s.Y9z, or, ar, dr, ur, sr, jt, ir];
        }
      }
      class jt extends f {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new jt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new jt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new jt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(jt, e, t);
        }
        static $() {
          return ["AgentHostBackgroundTaskCompleted|1 completion #0", s.KFq];
        }
      }
      class Gt extends f {
        constructor(e) {
          super(), this.turnId = "", this.event = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Gt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Gt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Gt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Gt, e, t);
        }
        static $() {
          return ["AgentHostTurnLifecycle|1 turn_id 9|2 network_phase_started #0 event|3 response_metadata #1 event|4 connection_state_changed #2 event|5 first_message #3 event|6 first_message_network #4 event|7 first_non_heartbeat_response #5 event|8 ttft_breakdown #6 event|9 finished #7 event|10 turn_runtime_selected #8 event|11 gateway_request #9 event", Ht, Kt, Yt, Xt, er, tr, rr, zt, Wt, nr];
        }
      }
      class zt extends f {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new zt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new zt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new zt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(zt, e, t);
        }
        static $() {
          return ["AgentHostTurnLifecycleFinished"];
        }
      }
      class Ht extends f {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ht().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ht().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ht().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ht, e, t);
        }
        static $() {
          return ["AgentHostNetworkPhaseStarted"];
        }
      }
      class Wt extends f {
        constructor(e) {
          super(), this.runtime = "", this.reason = "", this.replacesEarlierRoute = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Wt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Wt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Wt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Wt, e, t);
        }
        static $() {
          return ["AgentHostTurnRuntimeSelected|1 runtime 9|2 reason 9|3 replaces_earlier_route 8"];
        }
      }
      class Kt extends f {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Kt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Kt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Kt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Kt, e, t);
        }
        static $() {
          return ["AgentHostResponseMetadata|1 server_region 9?|2 transport_mode 9?"];
        }
      }
      class Vt extends f {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Vt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Vt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Vt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Vt, e, t);
        }
        static $() {
          return ["AgentHostReconnectTrigger|1 error_class 9?|2 connect_code 13?|3 connect_code_name 9?|4 error_code 13?|5 count_as_server_error 8?|6 count_as_transport_error 8?|7 stall_aborted 8?|8 originating_request_id 9?|9 attempt_request_id 9?|10 endpoint_url 9?|11 transport_failure_kind 9?|12 transport_mode 9?|13 loop 9?"];
        }
      }
      class Yt extends f {
        constructor(e) {
          super(), this.state = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Yt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Yt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Yt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Yt, e, t);
        }
        static $() {
          return ["AgentHostConnectionStateChanged|1 connected #0 state|2 reconnecting #1 state", Zt, Qt];
        }
      }
      class Zt extends f {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Zt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Zt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Zt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Zt, e, t);
        }
        static $() {
          return ["AgentHostConnected"];
        }
      }
      class Qt extends f {
        constructor(e) {
          super(), this.attempt = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Qt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Qt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Qt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Qt, e, t);
        }
        static $() {
          return ["AgentHostReconnecting|1 attempt 13|2 trigger #0?", Vt];
        }
      }
      class Xt extends f {
        constructor(e) {
          super(), this.elapsedMs = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Xt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Xt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Xt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Xt, e, t);
        }
        static $() {
          return ["AgentHostFirstMessage|1 elapsed_ms 1"];
        }
      }
      class er extends f {
        constructor(e) {
          super(), this.elapsedMs = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new er().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new er().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new er().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(er, e, t);
        }
        static $() {
          return ["AgentHostFirstMessageNetwork|1 elapsed_ms 1"];
        }
      }
      class tr extends f {
        constructor(e) {
          super(), this.handshakeMs = 0, this.attempt = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new tr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new tr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new tr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(tr, e, t);
        }
        static $() {
          return ["AgentHostFirstNonHeartbeatResponse|1 handshake_ms 1|2 attempt 13"];
        }
      }
      class rr extends f {
        constructor(e) {
          super(), this.serverFirstTokenMs = 0, this.preStreamSetupMs = 0, this.waitForFirstEventMs = 0, this.slowPoolWaitMs = 0, this.attempt = 0, this.clientClock = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new rr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new rr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new rr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(rr, e, t);
        }
        static $() {
          return ["AgentHostTtftBreakdown|1 server_first_token_ms 1|2 pre_stream_setup_ms 1|3 wait_for_first_event_ms 1|4 provider_ttft_ms 1?|5 slow_pool_wait_ms 1|6 attempt 13|7 client_prep_ms 1?|8 client_clock 8"];
        }
      }
      class nr extends f {
        constructor(e) {
          super(), this.requestId = "", this.attempt = 0, this.requestIndex = 0, this.sentAtEpochMs = 0, this.totalMs = 0, this.outcome = C.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new nr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new nr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new nr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(nr, e, t);
        }
        static $() {
          return ["AgentHostGatewayRequest|1 request_id 9|2 attempt 13|3 request_index 13|4 sent_at_epoch_ms 1|5 ttfb_ms 1?|6 first_event_ms 1?|7 first_content_ms 1?|8 stream_ms 1?|9 total_ms 1|10 http_status 13?|11 output_tokens 13?|12 output_tokens_per_second 1?|13 gateway_request_id 9?|14 model_id 9?|15 outcome #0|16 error_name 9?", C];
        }
      }
      class sr extends f {
        constructor(e) {
          super(), this.turnId = "", this.parentToolCallId = "", this.childSessionId = "", this.rootSessionId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new sr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new sr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new sr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(sr, e, t);
        }
        static $() {
          return ["AgentHostSubagentStarted|1 turn_id 9|2 parent_tool_call_id 9|3 child_session_id 9|4 root_session_id 9"];
        }
      }
      class or extends f {
        constructor(e) {
          super(), this.turnId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new or().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new or().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new or().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(or, e, t);
        }
        static $() {
          return ["AgentHostTurnStarted|1 turn_id 9"];
        }
      }
      class ir extends f {
        constructor(e) {
          super(), this.turnId = "", this.continuation = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ir().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ir().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ir().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ir, e, t);
        }
        static $() {
          return ["AgentHostTurnInteractionsSuperseded|1 turn_id 9|2 replay_action_from_state #0 continuation|3 resume_from_checkpoint #0 continuation", s.Y9z];
        }
      }
      class ar extends f {
        constructor(e) {
          super(), this.turnId = "", this.requestId = "", this.interactionId = "", this.question = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ar().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ar().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ar().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ar, e, t);
        }
        static $() {
          return ["AgentHostTurnAwaitingInput|1 turn_id 9|2 request_id 9|3 interaction_id 9|4 interaction_query #0 question|5 exec_approval #1 question|6 mcp_elicitation #2 question", s.Pd7, Ue, Ge];
        }
      }
      class cr extends f {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new cr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new cr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new cr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(cr, e, t);
        }
        static $() {
          return ["AgentHostInteractionCancelled|1 reason 9?"];
        }
      }
      class lr extends f {
        constructor(e) {
          super(), this.error = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new lr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new lr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new lr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(lr, e, t);
        }
        static $() {
          return ["AgentHostInteractionFailed|1 error 9"];
        }
      }
      class ur extends f {
        constructor(e) {
          super(), this.turnId = "", this.interactionId = "", this.resolution = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ur().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ur().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ur().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ur, e, t);
        }
        static $() {
          return ["AgentHostInteractionResolved|1 turn_id 9|2 interaction_id 9|3 responded #0 resolution|4 cancelled #1 resolution|5 failed #2 resolution|6 exec_approval #3 resolution|7 mcp_elicitation #4 resolution", s.Y5, cr, lr, Fe, Le];
        }
      }
      class dr extends f {
        constructor(e) {
          super(), this.turnId = "", this.outcome = T.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new dr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new dr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new dr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(dr, e, t);
        }
        static $() {
          return ["AgentHostTurnSettled|1 turn_id 9|2 outcome #0|3 detail 9?|4 error #1?|5 interrupted_by #2?|6 stop_reason #3?", T, pr, P, A];
        }
      }
      class pr extends f {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new pr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new pr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new pr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(pr, e, t);
        }
        static $() {
          return ["AgentHostTurnError|1 kind 9?|2 title 9?|3 detail 9?|4 is_retryable 8?|5 connect_code 13?|6 inference_request_error_type 9?|7 request_id 9?|8 error_details #0?|9 action 9?", d.vj];
        }
      }
      class mr extends f {
        constructor(e) {
          super(), this.selectedSubagentModels = [], this.subagentModelOverrides = [], this.requestHeaders = {}, this.allowedTools = [], this.excludedTools = [], this.privateInferenceTurnedOffModelIds = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new mr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new mr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new mr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(mr, e, t);
        }
        static $() {
          return ["AgentHostTurnOptions|1 generation_uuid 9?|2 custom_system_prompt 9?|3 exclude_workspace_context 8?|4 enable_agent_retries 8?|5 fixed_retry_delay_ms 13?|6 endless_retries 8?|7 agent_session_id 9?|8 is_running_in_test 8?|9 stall_advisory_timeout_ms 13?|10 stall_fail_timeout_ms 13?|11 selected_subagent_models #0*|12 subagent_model_overrides #1*|13 request_context_blob_transport_mode 9?|14 request_context_blob_max_bytes 13?|15 request_context_dynamic_inline_max_bytes 13?|17 blob_encryption_key 9?|18 client_supports_inline_images 8?|19 client_supports_preview_card 8?|20 client_supports_send_to_user 8?|22 client_supports_routed_model_update 8?|23 request_headers 9,9|24 system_prompt_spec #2?|25 max_steps 13?|26 allowed_tools 9*|27 excluded_tools 9*|28 can_create_cloud_subagents 8?|29 started_as_new_project 8?|30 first_project_onboarding 8?|31 harness 9?|32 subagent_smart_mode_auto_run 8?|33 local_loop_gate_enabled 8?|35 private_inference_turned_off_model_ids 9*", i.G4, s.Bjv, p.$];
        }
      }