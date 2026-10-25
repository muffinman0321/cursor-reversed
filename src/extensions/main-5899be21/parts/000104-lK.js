class lK extends Pz {
      constructor(t) {
        super(), this.shouldAutoRun = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lK().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lK().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lK().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lK, t, r);
      }
      static $() {
        return ["GetEditorBugbotAutoRunStatusResponse|1 should_auto_run 8"];
      }
    }
    class mK extends Pz {
      constructor(t) {
        super(), this.status = dK.UNSPECIFIED, this.message = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mK().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mK().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mK().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mK, t, r);
      }
      static $() {
        return ["BugBotStatus|1 status #0|2 message 9|3 iterations_completed 5?|4 total_iterations 5?|5 total_tokens 5?|6 processed_tokens 5?|7 processed_cost 2?|8 thinking_tokens 5?|9 thinking_cost 2?", dK];
      }
    }
    var dK = (0, u.QT)(a.proto3, kz, "BugBotStatus.Status", [[0, "UNSPECIFIED"], [1, "IN_PROGRESS"], [2, "IN_PROGRESS_ITERATIONS"], [3, "DONE"], [4, "ERROR"]], 1);
    class fK extends Pz {
      constructor(t) {
        super(), this.show = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fK().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fK().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fK().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fK, t, r);
      }
      static $() {
        return ["BugbotTrialNotification|1 show 8|2 message 9?|3 learn_more_url 9?"];
      }
    }
    class pK extends Pz {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pK().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pK().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pK().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pK, t, r);
      }
      static $() {
        return ["StreamBugBotResponse|1 bug_reports #0?|2 status #1|3 summary 9?|4 trial_notification #2?|5 num_turns 5?", IM, mK, fK];
      }
    }
    class hK extends Pz {
      constructor(t) {
        super(), this.message = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hK().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hK().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hK().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hK, t, r);
      }
      static $() {
        return ["StreamBugBotAgenticClientMessage|1 start #0 message|2 exec_client_message #1 message|3 exec_client_control_message #2 message", TM, cI, sI];
      }
    }
    class gK extends Pz {
      constructor(t) {
        super(), this.message = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gK().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gK().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gK().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gK, t, r);
      }
      static $() {
        return ["StreamBugBotAgenticServerMessage|1 bugbot_response #0 message|2 exec_server_message #1 message|3 exec_server_control_message #2 message", pK, uI, oI];
      }
    }
    class _K extends Pz {
      constructor(t) {
        super(), this.composerId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _K().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _K().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _K().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_K, t, r);
      }
      static $() {
        return ["UiBestOfNJudgeCandidate|1 composer_id 9|2 diff #0", Oa];
      }
    }
    class yK extends Pz {
      constructor(t) {
        super(), this.task = "", this.candidates = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new yK().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new yK().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new yK().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(yK, t, r);
      }
      static $() {
        return ["StreamUiBestOfNJudgeStartRequest|1 task 9|2 candidates #0*", _K];
      }
    }
    class wK extends Pz {
      constructor(t) {
        super(), this.winnerComposerId = "", this.reasoning = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wK().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wK().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wK().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wK, t, r);
      }
      static $() {
        return ["UiBestOfNJudgeFinalResult|1 winner_composer_id 9|2 reasoning 9"];
      }
    }
    class JK extends Pz {
      constructor(t) {
        super(), this.message = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new JK().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new JK().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new JK().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(JK, t, r);
      }
      static $() {
        return ["StreamUiBestOfNJudgeClientMessage|1 start #0 message|2 exec_client_message #1 message|3 exec_client_control_message #2 message", yK, cI, sI];
      }
    }
    class SK extends Pz {
      constructor(t) {
        super(), this.message = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new SK().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new SK().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new SK().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(SK, t, r);
      }
      static $() {
        return ["StreamUiBestOfNJudgeServerMessage|1 final_result #0 message|2 exec_server_message #1 message|3 exec_server_control_message #2 message", wK, uI, oI];
      }
    }
    class BK extends Pz {
      constructor(t) {
        super(), this.chatConversationHistory = [], this.cppDiffTrajectories = [], this.candidateFiles = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new BK().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new BK().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new BK().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(BK, t, r);
      }
      static $() {
        return ["ContextRerankingRequest|1 current_file #0?|2 chat_conversation_history #1*|3 cpp_diff_trajectories #2*|4 candidate_files #3*", iu, iN, x$, KN];
      }
    }
    class qK extends Pz {
      constructor(t) {
        super(), this.rerankingScores = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qK().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qK().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qK().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qK, t, r);
      }
      static $() {
        return ["ContextRerankingResponse|1 reranking_scores 2*"];
      }
    }
    class bK extends Pz {
      constructor(t) {
        super(), this.messages = [], this.isProject = !1, this.credentials = {
          case: void 0
        }, this.conversationId = "", this.isSideChat = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bK().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bK().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bK().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bK, t, r);
      }
      static $() {
        return ["NameTabRequest|1 messages #0*|2 is_project 8|3 api_key_credentials #1 credentials|4 azure_credentials #2 credentials|5 bedrock_credentials #3 credentials|6 conversation_id 9|7 is_side_chat 8", iN, UB, AB, OB];
      }
    }
    class vK extends Pz {
      constructor(t) {
        super(), this.name = "", this.reason = "", this.icon = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vK().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vK().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vK().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vK, t, r);
      }
      static $() {
        return ["NameTabResponse|1 name 9|2 reason 9|3 icon 9"];
      }
    }
    class kK extends Pz {
      constructor(t) {
        super(), this.id = "", this.title = "", this.state = Iz.UNSPECIFIED, this.note = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new kK().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new kK().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new kK().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(kK, t, r);
      }
      static $() {
        return ["TaskListItem|1 id 9|2 title 9|3 state #0|4 note 9", Iz];
      }
    }
    class PK extends Pz {
      constructor(t) {
        super(), this.items = [], this.messages = [], this.conversationId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new PK().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new PK().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new PK().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(PK, t, r);
      }
      static $() {
        return ["KeepTaskListRequest|1 items #0*|2 messages #1*|3 conversation_id 9", kK, iN];
      }
    }
    class IK extends Pz {
      constructor(t) {
        super(), this.id = "", this.title = "", this.state = Iz.UNSPECIFIED, this.isRemoved = !1, this.note = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new IK().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new IK().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new IK().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(IK, t, r);
      }
      static $() {
        return ["TaskListChange|1 id 9|2 title 9|3 state #0|4 is_removed 8|5 note 9", Iz];
      }
    }
    class TK extends Pz {
      constructor(t) {
        super(), this.changes = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new TK().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new TK().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new TK().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(TK, t, r);
      }
      static $() {
        return ["KeepTaskListResponse|1 changes #0*", IK];
      }
    }
    class xK extends Pz {
      constructor(t) {
        super(), this.modelName = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xK().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xK().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xK().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xK, t, r);
      }
      static $() {
        return ["TestModelStatusRequest|1 model_name 9"];
      }
    }
    class EK extends Pz {
      constructor(t) {
        super(), this.text = "", this.latency = 0, this.ttft = 0, this.maxTimeBetweenChunks = 0, this.serverTiming = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new EK().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new EK().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new EK().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(EK, t, r);
      }
      static $() {
        return ["TestModelStatusResponse|1 text 9|2 latency 2|3 ttft 2|4 max_time_between_chunks 2|5 server_timing 9"];
      }
    }
    class RK extends Pz {
      constructor(t) {
        super(), this.name = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new RK().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new RK().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new RK().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(RK, t, r);
      }
      static $() {
        return ["LlmGatewayModelTestStage|1 name 9|2 status 9?|3 error_class 9?"];
      }
    }
    class CK extends Pz {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new CK().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new CK().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new CK().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(CK, t, r);
      }
      static $() {
        return ["LlmGatewayModelTestInspect|1 http_status 5?|2 request 9?|3 response 9?|4 latency_ms 5?"];
      }
    }
    class UK extends Pz {
      constructor(t) {
        super(), this.billed = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new UK().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new UK().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new UK().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(UK, t, r);
      }
      static $() {
        return ["LlmGatewayModelTestUsage|1 billed 8"];
      }
    }
    class AK extends Pz {
      constructor(t) {
        super(), this.teamId = 0, this.modelId = "", this.prompt = "", this.headerOverrides = {}, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new AK().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new AK().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new AK().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(AK, t, r);
      }
      static $() {
        return ["LlmGatewayConnectionTesterRequest|1 team_id 5|2 model_id 9|3 prompt 9|4 auth_token_override 9?|5 header_overrides 9,9"];
      }
    }
    class OK extends Pz {
      constructor(t) {
        super(), this.stages = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new OK().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new OK().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new OK().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(OK, t, r);
      }
      static $() {
        return ["LlmGatewayConnectionTesterResponse|1 stages #0*|2 inspect #1|3 usage #2", RK, CK, UK];
      }
    }
    class NK extends Pz {
      constructor(t) {
        super(), this.teamId = 0, this.endpointUrl = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new NK().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new NK().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new NK().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(NK, t, r);
      }
      static $() {
        return ["TestTeamInferenceHookConnectionRequest|1 team_id 5|2 endpoint_url 9|3 headers #0|4 verdict_timeout_ms 5?", MK];
      }
    }
    class MK extends Pz {
      constructor(t) {
        super(), this.values = {}, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new MK().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new MK().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new MK().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(MK, t, r);
      }
      static $() {
        return ["TestTeamInferenceHookConnectionRequest.Headers|1 values 9,9"];
      }
    }
    class $K extends Pz {
      constructor(t) {
        super(), this.ok = !1, this.outcome = Tz.UNSPECIFIED, this.message = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $K().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $K().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $K().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($K, t, r);
      }
      static $() {
        return ["TestTeamInferenceHookConnectionResponse|1 ok 8|2 outcome #0|3 status_code 5?|4 latency_ms 3?|5 message 9|6 deny_reason 9?|7 reference_id 9?", Tz];
      }
    }
    class DK extends Pz {
      constructor(t) {
        super(), this.prompt = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new DK().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new DK().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new DK().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(DK, t, r);
      }
      static $() {
        return ["EvaluatePromptHookRequest|1 prompt 9|2 hook_input_json #0|3 model_name 9?", a.Value];
      }
    }
    class FK extends Pz {
      constructor(t) {
        super(), this.ok = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new FK().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new FK().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new FK().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(FK, t, r);
      }
      static $() {
        return ["EvaluatePromptHookResponse|1 ok 8|2 reason 9?"];
      }
    }
    class LK extends Pz {
      constructor(t) {
        super(), this.id = 0, this.role = "", this.name = "", this.flags = [], this.actions = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new LK().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new LK().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new LK().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(LK, t, r);
      }
      static $() {
        return ["ComputerUseAxElement|1 id 13|2 role 9|3 name 9|4 value 9?|5 flags 9*|6 actions 9*"];
      }
    }
    class GK extends Pz {
      constructor(t) {
        super(), this.kind = "", this.treeChanged = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new GK().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new GK().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new GK().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(GK, t, r);
      }
      static $() {
        return ["ComputerUsePastAction|1 kind 9|2 element #0?|3 key 9?|4 tree_changed 8", LK];
      }
    }
    class zK extends Pz {
      constructor(t) {
        super(), this.valueChanges = [], this.added = [], this.removed = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zK().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zK().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zK().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zK, t, r);
      }
      static $() {
        return ["ComputerUseTreeDiff|1 value_changes 9*|2 added 9*|3 removed 9*"];
      }
    }
    class KK extends Pz {
      constructor(t) {
        super(), this.attemptId = "", this.stepIndex = 0, this.iteration = 0, this.goal = "", this.candidates = [], this.actions = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new KK().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new KK().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new KK().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(KK, t, r);
      }
      static $() {
        return ["ComputerUseDecideNextActionRequest|1 attempt_id 9|2 step_index 13|3 iteration 13|4 goal 9|5 expect 9?|6 candidates #0*|7 actions #1*|8 changed_since_last_action #2?", LK, GK, zK];
      }
    }
    class jK extends Pz {
      constructor(t) {
        super(), this.label = "", this.probabilities = {}, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jK().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jK().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jK().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jK, t, r);
      }
      static $() {
        return ["ComputerUseActionChoice|1 label 9|2 probabilities 9,1"];
      }
    }
    class VK extends Pz {
      constructor(t) {
        super(), this.present = 0, this.goalReached = 0, this.unreachable = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new VK().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new VK().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new VK().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(VK, t, r);
      }
      static $() {
        return ["ComputerUseDecideNextActionResponse|1 kind #0|2 item #0|3 key #0|4 present 1|5 goal_reached 1|6 unreachable 1|7 last_landed 1?|8 expect 1?", jK];
      }
    }
    class HK extends Pz {
      constructor(t) {
        super(), this.workspaceRelativePath = "", this.text = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new HK().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new HK().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new HK().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(HK, t, r);
      }
      static $() {
        return ["TryParseTypeScriptTreeSitterRequest|1 workspace_relative_path 9|2 text 9"];
      }
    }
    class WK extends Pz {
      constructor(t) {
        super(), this.text = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new WK().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new WK().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new WK().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(WK, t, r);
      }
      static $() {
        return ["TryParseTypeScriptTreeSitterResponse|1 text 9"];
      }
    }
    class QK extends Pz {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new QK().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new QK().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new QK().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(QK, t, r);
      }
      static $() {
        return ["DevOnlyGetPastRequestIdsRequest|1 count 5?|2 page 5?"];
      }
    }
    class YK extends Pz {
      constructor(t) {
        super(), this.requestId = "", this.dateTime = "", this.modelName = "", this.featureName = "", this.s3Uri = "", this.status = "", this.numPromptTokens = 0, this.numCompletionTokens = 0, this.apiCallMethod = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new YK().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new YK().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new YK().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(YK, t, r);
      }
      static $() {
        return ["DevOnlyPastRequest|1 request_id 9|2 date_time 9|3 model_name 9|4 feature_name 9|5 s3_uri 9|6 status 9|7 num_prompt_tokens 5|8 num_completion_tokens 5|9 api_call_method 9"];
      }
    }
    class XK extends Pz {
      constructor(t) {
        super(), this.pastRequests = [], this.totalCount = 0, this.hasMore = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new XK().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new XK().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new XK().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(XK, t, r);
      }
      static $() {
        return ["DevOnlyGetPastRequestIdsResponse|1 past_requests #0*|10 total_count 5|11 has_more 8", YK];
      }
    }
    class ZK extends Pz {
      constructor(t) {
        super(), this.questions = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ZK().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ZK().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ZK().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ZK, t, r);
      }
      static $() {
        return ["GetCodebaseQuestionsResponse|1 questions 9*"];
      }
    }
    class tj extends Pz {
      constructor(t) {
        super(), this.index = 0, this.text = "", this.type = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new tj().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new tj().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new tj().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(tj, t, r);
      }
      static $() {
        return ["AtSymbolOption|1 index 5|2 text 9|3 type 9"];
      }
    }
    class rj extends Pz {
      constructor(t) {
        super(), this.name = "", this.fromFile = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rj().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rj().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rj().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rj, t, r);
      }
      static $() {
        return ["AtSymbolDependencyInformation|1 name 9|2 from_file 9"];
      }
    }
    class ej extends Pz {
      constructor(t) {
        super(), this.atSymbolDependencies = [], this.atSymbolOptions = [], this.userQuery = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ej().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ej().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ej().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ej, t, r);
      }
      static $() {
        return ["GetAtSymbolSuggestionsRequest|1 current_file_info #0|2 at_symbol_dependencies #1*|3 at_symbol_options #2*|4 user_query 9|5 model_details #3", iu, rj, tj, cu];
      }
    }
    class nj extends Pz {
      constructor(t) {
        super(), this.indices = [], this.explanation = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new nj().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new nj().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new nj().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(nj, t, r);
      }
      static $() {
        return ["GetAtSymbolSuggestionsResponse|1 indices 5*|2 explanation 9"];
      }
    }
    class sj extends Pz {
      constructor(t) {
        super(), this.name = "", this.isFolder = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new sj().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new sj().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new sj().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(sj, t, r);
      }
      static $() {
        return ["CurrentFolderFileOrFolder|1 name 9|2 is_folder 8"];
      }
    }
    class ij extends Pz {
      constructor(t) {
        super(), this.currentCommand = "", this.commandHistory = [], this.fileDiffHistories = [], this.commitHistory = [], this.pastResults = [], this.userPlatform = "", this.currentFolder = "", this.currentFolderStructure = [], this.relevantFiles = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ij().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ij().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ij().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ij, t, r);
      }
      static $() {
        return ["GetTerminalCompletionRequest|1 current_command 9|2 command_history 9*|3 model_name 9?|4 file_diff_histories #0*|5 git_diff 9?|6 commit_history 9*|7 past_results 9*|8 model_details #1|9 user_platform 9|10 current_folder 9|11 current_folder_structure #2*|12 relevant_files #3*", x$, cu, sj, Za];
      }
    }
    class oj extends Pz {
      constructor(t) {
        super(), this.command = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new oj().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new oj().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new oj().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(oj, t, r);
      }
      static $() {
        return ["GetTerminalCompletionResponse|1 command 9"];
      }
    }
    class aj extends Pz {
      constructor(t) {
        super(), this.type = uj.UNSPECIFIED, this.startLine = 0, this.endLine = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new aj().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new aj().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new aj().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(aj, t, r);
      }
      static $() {
        return ["HeuristicsSelection|1 type #0|2 start_line 5|3 end_line 5", uj];
      }
    }
    var uj = (0, u.QT)(a.proto3, kz, "HeuristicsSelection.HeuristicsSelectionType", [[0, "UNSPECIFIED"], [1, "GROUP"], [2, "LINE"], [3, "FOLDING"]], 1);
    class cj extends Pz {
      constructor(t) {
        super(), this.heuristicsSelections = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cj().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cj().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cj().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cj, t, r);
      }
      static $() {
        return ["CalculateAutoSelectionRequest|1 current_file_info #0|2 cursor_position #1|3 selection_range #2|4 model_details #3|5 heuristics_selections #4*", iu, Ia, Da, cu, aj];
      }
    }
    class lj extends Pz {
      constructor(t) {
        super(), this.text = "", this.startLine = 0, this.endLine = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lj().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lj().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lj().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lj, t, r);
      }
      static $() {
        return ["AutoSelectionInstructions|1 text 9|2 start_line 5|3 end_line 5"];
      }
    }
    class mj extends Pz {
      constructor(t) {
        super(), this.startLine = 0, this.endLine = 0, this.instructions = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mj().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mj().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mj().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mj, t, r);
      }
      static $() {
        return ["AutoSelectionResult|1 start_line 5|2 end_line 5|3 instructions #0*", lj];
      }
    }
    class dj extends Pz {
      constructor(t) {
        super(), this.results = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dj().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dj().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dj().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dj, t, r);
      }
      static $() {
        return ["CalculateAutoSelectionResponse|1 results #0*", mj];
      }
    }
    class fj extends Pz {
      constructor(t) {
        super(), this.instruction = "", this.type = pj.UNSPECIFIED, this.proposedChangeHistory = [], this.relatedCodeBlocks = [], this.diffHistory = [], this.linterErrors = [], this.usefulTypes = [], this.recentlyViewedFiles = [], this.recentDiffs = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fj().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fj().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fj().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fj, t, r);
      }
      static $() {
        return ["BackgroundCmdKRequest|1 instruction 9|2 current_file #0|3 selection_range #1|4 type #2|5 proposed_change_history #3*|6 related_code_blocks #4*|7 diff_history #5*|8 linter_errors #6*|9 useful_types #7*|10 recently_viewed_files #8*|11 recent_diffs #9*|12 multiple_completions 8?", iu, Da, pj, yj, Wa, x$, hj, wj, Jj, Bj];
      }
    }
    var pj = (0, u.QT)(a.proto3, kz, "BackgroundCmdKRequest.Type", [[0, "UNSPECIFIED"], [1, "REFLECT"], [2, "LOOP_ON_LINTS"], [3, "CHAT_AND_APPLY"], [4, "COALESCE_GENERATIONS"], [5, "CODEBASE_CHUNKS"], [6, "SPEC_AND_APPLY"], [7, "ASK_CODEBASE"], [8, "FINETUNED_INSTRUCTIONS"], [9, "USEFUL_TYPES"], [10, "CHAT_AND_APPLY_UNDERSPECIFIED"]], 1);