class ke extends H {
        constructor(e) {
          super(), this.isHealthy = !1, n.proto3.util.initPartial(e, this);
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
          return ["CheckBugBotTelemetryHealthyResponse|1 is_healthy 8"];
        }
      }
      class Ie extends H {
        constructor(e) {
          super(), this.bugId = "", this.reaction = "", n.proto3.util.initPartial(e, this);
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
          return ["RecordIdeBugReactionRequest|1 bug_id 9|2 reaction 9"];
        }
      }
      class xe extends H {
        constructor(e) {
          super(), this.success = !1, n.proto3.util.initPartial(e, this);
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
          return ["RecordIdeBugReactionResponse|1 success 8"];
        }
      }
      class Ee extends H {
        constructor(e) {
          super(), this.diffCharLen = 0, n.proto3.util.initPartial(e, this);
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
          return ["GetSuggestedBugBotIterationsRequest|1 diff_char_len 5|2 model_details #0", i.Gm];
        }
      }
      class Ce extends H {
        constructor(e) {
          super(), this.iterations = 0, n.proto3.util.initPartial(e, this);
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
          return ["GetSuggestedBugBotIterationsResponse|1 iterations 5"];
        }
      }
      class Te extends H {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["GetEditorBugbotAutoRunStatusRequest"];
        }
      }
      class Pe extends H {
        constructor(e) {
          super(), this.shouldAutoRun = !1, n.proto3.util.initPartial(e, this);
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
          return ["GetEditorBugbotAutoRunStatusResponse|1 should_auto_run 8"];
        }
      }
      class Ae extends H {
        constructor(e) {
          super(), this.status = Je.UNSPECIFIED, this.message = "", n.proto3.util.initPartial(e, this);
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
          return ["BugBotStatus|1 status #0|2 message 9|3 iterations_completed 5?|4 total_iterations 5?|5 total_tokens 5?|6 processed_tokens 5?|7 processed_cost 2?|8 thinking_tokens 5?|9 thinking_cost 2?", Je];
        }
      }
      var Je = (0, v.QT)(n.proto3, z, "BugBotStatus.Status", [[0, "UNSPECIFIED"], [1, "IN_PROGRESS"], [2, "IN_PROGRESS_ITERATIONS"], [3, "DONE"], [4, "ERROR"]], 1);
      class Re extends H {
        constructor(e) {
          super(), this.show = !1, n.proto3.util.initPartial(e, this);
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
          return ["BugbotTrialNotification|1 show 8|2 message 9?|3 learn_more_url 9?"];
        }
      }
      class Be extends H {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["StreamBugBotResponse|1 bug_reports #0?|2 status #1|3 summary 9?|4 trial_notification #2?|5 num_turns 5?", a.gl, Ae, Re];
        }
      }
      class Me extends H {
        constructor(e) {
          super(), this.message = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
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
          return ["StreamBugBotAgenticClientMessage|1 start #0 message|2 exec_client_message #1 message|3 exec_client_control_message #2 message", a.HC, c.yT, c.$Y];
        }
      }
      class qe extends H {
        constructor(e) {
          super(), this.message = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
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
          return ["StreamBugBotAgenticServerMessage|1 bugbot_response #0 message|2 exec_server_message #1 message|3 exec_server_control_message #2 message", Be, c.Ye, c.Nv];
        }
      }
      class Oe extends H {
        constructor(e) {
          super(), this.composerId = "", n.proto3.util.initPartial(e, this);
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
          return ["UiBestOfNJudgeCandidate|1 composer_id 9|2 diff #0", i.o$];
        }
      }
      class De extends H {
        constructor(e) {
          super(), this.task = "", this.candidates = [], n.proto3.util.initPartial(e, this);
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
          return ["StreamUiBestOfNJudgeStartRequest|1 task 9|2 candidates #0*", Oe];
        }
      }
      class Ne extends H {
        constructor(e) {
          super(), this.winnerComposerId = "", this.reasoning = "", n.proto3.util.initPartial(e, this);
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
          return ["UiBestOfNJudgeFinalResult|1 winner_composer_id 9|2 reasoning 9"];
        }
      }
      class Ue extends H {
        constructor(e) {
          super(), this.message = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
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
          return ["StreamUiBestOfNJudgeClientMessage|1 start #0 message|2 exec_client_message #1 message|3 exec_client_control_message #2 message", De, c.yT, c.$Y];
        }
      }
      class Fe extends H {
        constructor(e) {
          super(), this.message = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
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
          return ["StreamUiBestOfNJudgeServerMessage|1 final_result #0 message|2 exec_server_message #1 message|3 exec_server_control_message #2 message", Ne, c.Ye, c.Nv];
        }
      }
      class $e extends H {
        constructor(e) {
          super(), this.chatConversationHistory = [], this.cppDiffTrajectories = [], this.candidateFiles = [], n.proto3.util.initPartial(e, this);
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
          return ["ContextRerankingRequest|1 current_file #0?|2 chat_conversation_history #1*|3 cpp_diff_trajectories #2*|4 candidate_files #3*", i.qW, s.hS, l.lIu, s.An];
        }
      }
      class Le extends H {
        constructor(e) {
          super(), this.rerankingScores = [], n.proto3.util.initPartial(e, this);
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
          return ["ContextRerankingResponse|1 reranking_scores 2*"];
        }
      }
      class je extends H {
        constructor(e) {
          super(), this.messages = [], this.isProject = !1, this.credentials = {
            case: void 0
          }, this.conversationId = "", this.isSideChat = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new je().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new je().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new je().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(je, e, t);
        }
        static $() {
          return ["NameTabRequest|1 messages #0*|2 is_project 8|3 api_key_credentials #1 credentials|4 azure_credentials #2 credentials|5 bedrock_credentials #3 credentials|6 conversation_id 9|7 is_side_chat 8", s.hS, u.G0, u.ih, u.R4];
        }
      }
      class Ge extends H {
        constructor(e) {
          super(), this.name = "", this.reason = "", this.icon = "", n.proto3.util.initPartial(e, this);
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
          return ["NameTabResponse|1 name 9|2 reason 9|3 icon 9"];
        }
      }
      class ze extends H {
        constructor(e) {
          super(), this.id = "", this.title = "", this.state = W.UNSPECIFIED, this.note = "", n.proto3.util.initPartial(e, this);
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
          return ["TaskListItem|1 id 9|2 title 9|3 state #0|4 note 9", W];
        }
      }
      class He extends H {
        constructor(e) {
          super(), this.items = [], this.messages = [], this.conversationId = "", n.proto3.util.initPartial(e, this);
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
          return ["KeepTaskListRequest|1 items #0*|2 messages #1*|3 conversation_id 9", ze, s.hS];
        }
      }
      class We extends H {
        constructor(e) {
          super(), this.id = "", this.title = "", this.state = W.UNSPECIFIED, this.isRemoved = !1, this.note = "", n.proto3.util.initPartial(e, this);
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
          return ["TaskListChange|1 id 9|2 title 9|3 state #0|4 is_removed 8|5 note 9", W];
        }
      }
      class Ke extends H {
        constructor(e) {
          super(), this.changes = [], n.proto3.util.initPartial(e, this);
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
          return ["KeepTaskListResponse|1 changes #0*", We];
        }
      }
      class Ve extends H {
        constructor(e) {
          super(), this.modelName = "", n.proto3.util.initPartial(e, this);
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
          return ["TestModelStatusRequest|1 model_name 9"];
        }
      }
      class Ye extends H {
        constructor(e) {
          super(), this.text = "", this.latency = 0, this.ttft = 0, this.maxTimeBetweenChunks = 0, this.serverTiming = "", n.proto3.util.initPartial(e, this);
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
          return ["TestModelStatusResponse|1 text 9|2 latency 2|3 ttft 2|4 max_time_between_chunks 2|5 server_timing 9"];
        }
      }
      class Ze extends H {
        constructor(e) {
          super(), this.name = "", n.proto3.util.initPartial(e, this);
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
          return ["LlmGatewayModelTestStage|1 name 9|2 status 9?|3 error_class 9?"];
        }
      }
      class Qe extends H {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["LlmGatewayModelTestInspect|1 http_status 5?|2 request 9?|3 response 9?|4 latency_ms 5?"];
        }
      }
      class Xe extends H {
        constructor(e) {
          super(), this.billed = !1, n.proto3.util.initPartial(e, this);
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
          return ["LlmGatewayModelTestUsage|1 billed 8"];
        }
      }
      class et extends H {
        constructor(e) {
          super(), this.teamId = 0, this.modelId = "", this.prompt = "", this.headerOverrides = {}, n.proto3.util.initPartial(e, this);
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
          return ["LlmGatewayConnectionTesterRequest|1 team_id 5|2 model_id 9|3 prompt 9|4 auth_token_override 9?|5 header_overrides 9,9"];
        }
      }
      class tt extends H {
        constructor(e) {
          super(), this.stages = [], n.proto3.util.initPartial(e, this);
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
          return ["LlmGatewayConnectionTesterResponse|1 stages #0*|2 inspect #1|3 usage #2", Ze, Qe, Xe];
        }
      }
      class rt extends H {
        constructor(e) {
          super(), this.teamId = 0, this.endpointUrl = "", n.proto3.util.initPartial(e, this);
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
          return ["TestTeamInferenceHookConnectionRequest|1 team_id 5|2 endpoint_url 9|3 headers #0|4 verdict_timeout_ms 5?", nt];
        }
      }
      class nt extends H {
        constructor(e) {
          super(), this.values = {}, n.proto3.util.initPartial(e, this);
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
          return ["TestTeamInferenceHookConnectionRequest.Headers|1 values 9,9"];
        }
      }
      class st extends H {
        constructor(e) {
          super(), this.ok = !1, this.outcome = K.UNSPECIFIED, this.message = "", n.proto3.util.initPartial(e, this);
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
          return ["TestTeamInferenceHookConnectionResponse|1 ok 8|2 outcome #0|3 status_code 5?|4 latency_ms 3?|5 message 9|6 deny_reason 9?|7 reference_id 9?", K];
        }
      }
      class ot extends H {
        constructor(e) {
          super(), this.prompt = "", n.proto3.util.initPartial(e, this);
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
          return ["EvaluatePromptHookRequest|1 prompt 9|2 hook_input_json #0|3 model_name 9?", n.Value];
        }
      }
      class it extends H {
        constructor(e) {
          super(), this.ok = !1, n.proto3.util.initPartial(e, this);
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
          return ["EvaluatePromptHookResponse|1 ok 8|2 reason 9?"];
        }
      }
      class at extends H {
        constructor(e) {
          super(), this.id = 0, this.role = "", this.name = "", this.flags = [], this.actions = [], n.proto3.util.initPartial(e, this);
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
          return ["ComputerUseAxElement|1 id 13|2 role 9|3 name 9|4 value 9?|5 flags 9*|6 actions 9*"];
        }
      }
      class ct extends H {
        constructor(e) {
          super(), this.kind = "", this.treeChanged = !1, n.proto3.util.initPartial(e, this);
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
          return ["ComputerUsePastAction|1 kind 9|2 element #0?|3 key 9?|4 tree_changed 8", at];
        }
      }
      class lt extends H {
        constructor(e) {
          super(), this.valueChanges = [], this.added = [], this.removed = [], n.proto3.util.initPartial(e, this);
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
          return ["ComputerUseTreeDiff|1 value_changes 9*|2 added 9*|3 removed 9*"];
        }
      }
      class ut extends H {
        constructor(e) {
          super(), this.attemptId = "", this.stepIndex = 0, this.iteration = 0, this.goal = "", this.candidates = [], this.actions = [], n.proto3.util.initPartial(e, this);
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
          return ["ComputerUseDecideNextActionRequest|1 attempt_id 9|2 step_index 13|3 iteration 13|4 goal 9|5 expect 9?|6 candidates #0*|7 actions #1*|8 changed_since_last_action #2?", at, ct, lt];
        }
      }
      class dt extends H {
        constructor(e) {
          super(), this.label = "", this.probabilities = {}, n.proto3.util.initPartial(e, this);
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
          return ["ComputerUseActionChoice|1 label 9|2 probabilities 9,1"];
        }
      }
      class pt extends H {
        constructor(e) {
          super(), this.present = 0, this.goalReached = 0, this.unreachable = 0, n.proto3.util.initPartial(e, this);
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
          return ["ComputerUseDecideNextActionResponse|1 kind #0|2 item #0|3 key #0|4 present 1|5 goal_reached 1|6 unreachable 1|7 last_landed 1?|8 expect 1?", dt];
        }
      }
      class mt extends H {
        constructor(e) {
          super(), this.workspaceRelativePath = "", this.text = "", n.proto3.util.initPartial(e, this);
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
          return ["TryParseTypeScriptTreeSitterRequest|1 workspace_relative_path 9|2 text 9"];
        }
      }
      class ht extends H {
        constructor(e) {
          super(), this.text = "", n.proto3.util.initPartial(e, this);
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
          return ["TryParseTypeScriptTreeSitterResponse|1 text 9"];
        }
      }
      class ft extends H {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["DevOnlyGetPastRequestIdsRequest|1 count 5?|2 page 5?"];
        }
      }
      class gt extends H {
        constructor(e) {
          super(), this.requestId = "", this.dateTime = "", this.modelName = "", this.featureName = "", this.s3Uri = "", this.status = "", this.numPromptTokens = 0, this.numCompletionTokens = 0, this.apiCallMethod = "", n.proto3.util.initPartial(e, this);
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
          return ["DevOnlyPastRequest|1 request_id 9|2 date_time 9|3 model_name 9|4 feature_name 9|5 s3_uri 9|6 status 9|7 num_prompt_tokens 5|8 num_completion_tokens 5|9 api_call_method 9"];
        }
      }
      class yt extends H {
        constructor(e) {
          super(), this.pastRequests = [], this.totalCount = 0, this.hasMore = !1, n.proto3.util.initPartial(e, this);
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
          return ["DevOnlyGetPastRequestIdsResponse|1 past_requests #0*|10 total_count 5|11 has_more 8", gt];
        }
      }
      class wt extends H {
        constructor(e) {
          super(), this.questions = [], n.proto3.util.initPartial(e, this);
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
          return ["GetCodebaseQuestionsResponse|1 questions 9*"];
        }
      }
      class vt extends H {
        constructor(e) {
          super(), this.index = 0, this.text = "", this.type = "", n.proto3.util.initPartial(e, this);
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
          return ["AtSymbolOption|1 index 5|2 text 9|3 type 9"];
        }
      }
      class _t extends H {
        constructor(e) {
          super(), this.name = "", this.fromFile = "", n.proto3.util.initPartial(e, this);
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
          return ["AtSymbolDependencyInformation|1 name 9|2 from_file 9"];
        }
      }
      class bt extends H {
        constructor(e) {
          super(), this.atSymbolDependencies = [], this.atSymbolOptions = [], this.userQuery = "", n.proto3.util.initPartial(e, this);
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
          return ["GetAtSymbolSuggestionsRequest|1 current_file_info #0|2 at_symbol_dependencies #1*|3 at_symbol_options #2*|4 user_query 9|5 model_details #3", i.qW, _t, vt, i.Gm];
        }
      }
      class St extends H {
        constructor(e) {
          super(), this.indices = [], this.explanation = "", n.proto3.util.initPartial(e, this);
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
          return ["GetAtSymbolSuggestionsResponse|1 indices 5*|2 explanation 9"];
        }
      }
      class kt extends H {
        constructor(e) {
          super(), this.name = "", this.isFolder = !1, n.proto3.util.initPartial(e, this);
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
          return ["CurrentFolderFileOrFolder|1 name 9|2 is_folder 8"];
        }
      }