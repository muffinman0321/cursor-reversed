class AY extends Pz {
      constructor(t) {
        super(), this.toolformerSessionId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new AY().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new AY().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new AY().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(AY, t, r);
      }
      static $() {
        return ["StreamChatToolformerContinueRequest|1 toolformer_session_id 9|2 tool_result #0", bE];
      }
    }
    class OY extends Pz {
      constructor(t) {
        super(), this.responseType = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new OY().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new OY().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new OY().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(OY, t, r);
      }
      static $() {
        return ["StreamChatToolformerResponse|1 toolformer_session_id 9?|2 output #0 response_type|3 tool_action #1 response_type|4 thought #2 response_type", NY, $Y, MY];
      }
    }
    class NY extends Pz {
      constructor(t) {
        super(), this.text = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new NY().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new NY().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new NY().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(NY, t, r);
      }
      static $() {
        return ["StreamChatToolformerResponse.Output|1 text 9"];
      }
    }
    class MY extends Pz {
      constructor(t) {
        super(), this.text = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new MY().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new MY().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new MY().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(MY, t, r);
      }
      static $() {
        return ["StreamChatToolformerResponse.Thought|1 text 9"];
      }
    }
    class $Y extends Pz {
      constructor(t) {
        super(), this.userFacingText = "", this.rawModelOutput = "", this.moreToCome = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $Y().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $Y().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $Y().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($Y, t, r);
      }
      static $() {
        return ["StreamChatToolformerResponse.ToolAction|1 user_facing_text 9|3 raw_model_output 9|2 tool_call #0|4 more_to_come 8", qE];
      }
    }
    class DY extends Pz {
      constructor(t) {
        super(), this.text = "", this.attachedCodeChunks = [], this.repositories = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new DY().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new DY().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new DY().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(DY, t, r);
      }
      static $() {
        return ["TaskInstruction|1 text 9|2 attached_code_chunks #0*|3 current_file #1|4 repositories #2*|5 explicit_context #3", FY, iu, mm, wu];
      }
    }
    class FY extends Pz {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.startLineNumber = 0, this.lines = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new FY().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new FY().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new FY().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(FY, t, r);
      }
      static $() {
        return ["TaskInstruction.CodeChunk|1 relative_workspace_path 9|2 start_line_number 5|3 lines 9*"];
      }
    }
    class LY extends Pz {
      constructor(t) {
        super(), this.text = "", this.attachedCodeChunks = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new LY().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new LY().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new LY().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(LY, t, r);
      }
      static $() {
        return ["TaskUserMessage|1 text 9|2 attached_code_chunks #0*", GY];
      }
    }
    class GY extends Pz {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.startLineNumber = 0, this.lines = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new GY().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new GY().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new GY().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(GY, t, r);
      }
      static $() {
        return ["TaskUserMessage.CodeChunk|1 relative_workspace_path 9|2 start_line_number 5|3 lines 9*"];
      }
    }
    class zY extends Pz {
      constructor(t) {
        super(), this.thought = "", this.automated = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zY().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zY().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zY().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zY, t, r);
      }
      static $() {
        return ["PushAiThoughtRequest|1 thought 9|2 cmd_k_debug_info #0|3 automated 8|4 metadata #1?", Fa, KY];
      }
    }
    class KY extends Pz {
      constructor(t) {
        super(), this.event = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new KY().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new KY().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new KY().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(KY, t, r);
      }
      static $() {
        return ["PushAiThoughtRequest.Metadata|1 accepted_hallucinated_function_event #0 event", jY];
      }
    }
    class jY extends Pz {
      constructor(t) {
        super(), this.implementationUuid = "", this.hallucinatedFunctionUuid = "", this.implementation = "", this.source = "", this.implementationReqid = "", this.planReqid = "", this.reflectionReqid = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jY().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jY().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jY().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jY, t, r);
      }
      static $() {
        return ["PushAiThoughtRequest.Metadata.AcceptedHallucinatedFunctionEvent|1 implementation_uuid 9|2 hallucinated_function_uuid 9|3 implementation 9|4 source 9|5 implementation_reqid 9|6 plan_reqid 9|7 reflection_reqid 9"];
      }
    }
    class VY extends Pz {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new VY().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new VY().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new VY().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(VY, t, r);
      }
      static $() {
        return ["PushAiThoughtResponse"];
      }
    }
    class HY extends Pz {
      constructor(t) {
        super(), this.modelOutput = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new HY().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new HY().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new HY().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(HY, t, r);
      }
      static $() {
        return ["CheckDoableAsTaskRequest|1 model_output 9|2 model_details #0", cu];
      }
    }
    class WY extends Pz {
      constructor(t) {
        super(), this.doableAsTask = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new WY().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new WY().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new WY().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(WY, t, r);
      }
      static $() {
        return ["CheckDoableAsTaskResponse|1 doable_as_task 8"];
      }
    }
    class QY extends Pz {
      constructor(t) {
        super(), this.debuggingOnlyLiveMode = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new QY().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new QY().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new QY().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(QY, t, r);
      }
      static $() {
        return ["InterfaceAgentInitRequest|1 model_details #0|2 debugging_only_live_mode 8|3 interface_agent_client_state #1", cu, qz];
      }
    }
    class YY extends Pz {
      constructor(t) {
        super(), this.taskUuid = "", this.humanReadableTitle = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new YY().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new YY().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new YY().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(YY, t, r);
      }
      static $() {
        return ["InterfaceAgentInitResponse|1 task_uuid 9|2 human_readable_title 9"];
      }
    }
    class XY extends Pz {
      constructor(t) {
        super(), this.taskUuid = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new XY().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new XY().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new XY().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(XY, t, r);
      }
      static $() {
        return ["StreamInterfaceAgentStatusRequest|1 task_uuid 9"];
      }
    }
    class ZY extends Pz {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ZY().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ZY().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ZY().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ZY, t, r);
      }
      static $() {
        return ["StreamInterfaceAgentStatusResponse|1 status #0", bz];
      }
    }
    class tX extends Pz {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new tX().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new tX().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new tX().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(tX, t, r);
      }
      static $() {
        return ["TaskGetInterfaceAgentStatusRequest|1 interface_agent_client_state #0", qz];
      }
    }
    class rX extends Pz {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rX().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rX().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rX().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rX, t, r);
      }
      static $() {
        return ["TaskGetInterfaceAgentStatusResponse|1 status #0", bz];
      }
    }
    class eX extends Pz {
      constructor(t) {
        super(), this.response = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new eX().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new eX().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new eX().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(eX, t, r);
      }
      static $() {
        return ["TaskGetInterfaceAgentStatusResponseWrapped|1 real_response #0 response|2 background_task_uuid 9 response", rX];
      }
    }
    class nX extends Pz {
      constructor(t) {
        super(), this.debuggingOnlyLiveMode = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new nX().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new nX().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new nX().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(nX, t, r);
      }
      static $() {
        return ["TaskInitRequest|1 instruction #0|2 model_details #1|3 debugging_only_live_mode 8|4 engine_id 9?", DY, cu];
      }
    }
    class sX extends Pz {
      constructor(t) {
        super(), this.taskUuid = "", this.humanReadableTitle = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new sX().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new sX().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new sX().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(sX, t, r);
      }
      static $() {
        return ["TaskInitResponse|1 task_uuid 9|2 human_readable_title 9"];
      }
    }
    class iX extends Pz {
      constructor(t) {
        super(), this.taskUuid = "", this.startSequenceNumber = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new iX().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new iX().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new iX().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(iX, t, r);
      }
      static $() {
        return ["TaskStreamLogRequest|1 task_uuid 9|2 start_sequence_number 5"];
      }
    }
    class oX extends Pz {
      constructor(t) {
        super(), this.text = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new oX().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new oX().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new oX().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(oX, t, r);
      }
      static $() {
        return ["TaskLogOutput|1 text 9"];
      }
    }
    class aX extends Pz {
      constructor(t) {
        super(), this.userFacingText = "", this.rawModelOutput = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new aX().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new aX().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new aX().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(aX, t, r);
      }
      static $() {
        return ["TaskLogToolAction|1 user_facing_text 9|3 raw_model_output 9|2 tool_call #0", qE];
      }
    }
    class uX extends Pz {
      constructor(t) {
        super(), this.text = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new uX().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new uX().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new uX().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(uX, t, r);
      }
      static $() {
        return ["TaskLogThought|1 text 9"];
      }
    }
    class cX extends Pz {
      constructor(t) {
        super(), this.actionSequenceNumber = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cX().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cX().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cX().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cX, t, r);
      }
      static $() {
        return ["TaskLogToolResult|1 tool_result #0|2 action_sequence_number 5", bE];
      }
    }
    class lX extends Pz {
      constructor(t) {
        super(), this.sequenceNumber = 0, this.isNotDone = !1, this.logItem = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lX().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lX().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lX().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lX, t, r);
      }
      static $() {
        return ["TaskLogItem|1 sequence_number 5|2 is_not_done 8|3 output #0 log_item|4 tool_action #1 log_item|5 thought #2 log_item|6 user_message #3 log_item|7 instruction #4 log_item|8 tool_result #5 log_item", oX, aX, uX, LY, DY, cX];
      }
    }
    class mX extends Pz {
      constructor(t) {
        super(), this.taskUuid = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mX().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mX().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mX().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mX, t, r);
      }
      static $() {
        return ["TaskInfoRequest|1 task_uuid 9"];
      }
    }
    class dX extends Pz {
      constructor(t) {
        super(), this.taskUuid = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dX().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dX().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dX().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dX, t, r);
      }
      static $() {
        return ["TaskPauseRequest|1 task_uuid 9"];
      }
    }
    class fX extends Pz {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fX().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fX().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fX().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fX, t, r);
      }
      static $() {
        return ["TaskPauseResponse"];
      }
    }
    class pX extends Pz {
      constructor(t) {
        super(), this.humanReadableTitle = "", this.taskStatus = Rz.UNSPECIFIED, this.lastLogSequenceNumber = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pX().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pX().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pX().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pX, t, r);
      }
      static $() {
        return ["TaskInfoResponse|1 human_readable_title 9|2 task_status #0|3 last_log_sequence_number 5", Rz];
      }
    }
    class hX extends Pz {
      constructor(t) {
        super(), this.response = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hX().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hX().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hX().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hX, t, r);
      }
      static $() {
        return ["TaskStreamLogResponse|1 streamed_log_item #0 response|2 info_update #1 response|3 initial_task_info #2 response", lX, gX, pX];
      }
    }
    class gX extends Pz {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gX().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gX().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gX().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gX, t, r);
      }
      static $() {
        return ["TaskStreamLogResponse.InfoUpdate|1 human_readable_title 9?|2 task_status #0?", Rz];
      }
    }
    class _X extends Pz {
      constructor(t) {
        super(), this.taskUuid = "", this.actionSequenceNumber = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _X().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _X().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _X().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_X, t, r);
      }
      static $() {
        return ["TaskProvideResultRequest|1 task_uuid 9|2 action_sequence_number 5|3 tool_result #0", bE];
      }
    }
    class yX extends Pz {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new yX().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new yX().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new yX().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(yX, t, r);
      }
      static $() {
        return ["TaskProvideResultResponse"];
      }
    }
    class wX extends Pz {
      constructor(t) {
        super(), this.taskUuid = "", this.wantsAttentionRightNow = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wX().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wX().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wX().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wX, t, r);
      }
      static $() {
        return ["TaskSendMessageRequest|1 task_uuid 9|2 user_message #0|3 wants_attention_right_now 8", LY];
      }
    }
    class JX extends Pz {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new JX().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new JX().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new JX().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(JX, t, r);
      }
      static $() {
        return ["TaskSendMessageResponse"];
      }
    }
    class SX extends Pz {
      constructor(t) {
        super(), this.feedback = "", this.feedbackType = BX.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new SX().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new SX().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new SX().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(SX, t, r);
      }
      static $() {
        return ["ReportFeedbackRequest|1 feedback 9|2 feedback_type #0", BX];
      }
    }
    var BX = (0, u.QT)(a.proto3, kz, "ReportFeedbackRequest.FeedbackType", [[0, "UNSPECIFIED"], [1, "LOW_PRIORITY"], [2, "HIGH_PRIORITY"]], 1);
    class qX extends Pz {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qX().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qX().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qX().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qX, t, r);
      }
      static $() {
        return ["ReportFeedbackResponse"];
      }
    }
    class bX extends Pz {
      constructor(t) {
        super(), this.relativePathToCursorFolder = "", this.contents = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bX().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bX().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bX().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bX, t, r);
      }
      static $() {
        return ["LogFile|1 relative_path_to_cursor_folder 9|2 contents 9"];
      }
    }
    class vX extends Pz {
      constructor(t) {
        super(), this.data = new Uint8Array(0), this.mimeType = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vX().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vX().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vX().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vX, t, r);
      }
      static $() {
        return ["BugReportScreenshot|1 data 12|2 mime_type 9"];
      }
    }
    class kX extends Pz {
      constructor(t) {
        super(), this.screenshots = [], this.conversation = [], this.logs = [], this.consoleLogs = "", this.cursorVersion = "", this.os = "", this.protoUrl = "", this.failingRequstId = "", this.connectionErrorRaw = "", this.binaryScreenshots = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new kX().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new kX().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new kX().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(kX, t, r);
      }
      static $() {
        return ["BugContext|1 screenshots 9*|2 current_file #0|3 conversation #1*|4 logs #2*|5 console_logs 9|6 cursor_version 9|7 os 9|8 proto_url 9|9 failing_requst_id 9|10 connection_error_raw 9|12 debug_info #3|13 connect_error_code 5?|14 error_detail_code #4?|15 error_detail_title 9?|16 error_detail_detail 9?|17 binary_screenshots #5*|18 agent_host_module #6", iu, iN, bX, Fa, Iu, vX, PX];
      }
    }
    class PX extends Pz {
      constructor(t) {
        super(), this.hostLost = !1, this.history = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new PX().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new PX().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new PX().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(PX, t, r);
      }
      static $() {
        return ["BugReportAgentHostModule|1 current #0|2 host_lost 8|3 history #0*", IX];
      }
    }
    class IX extends Pz {
      constructor(t) {
        super(), this.generation = "", this.source = "", this.channel = "", this.cause = "", this.sinceUnixMs = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new IX().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new IX().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new IX().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(IX, t, r);
      }
      static $() {
        return ["BugReportAgentHostModuleServe|1 generation 9|2 source 9|3 channel 9|4 commit 9?|5 built 9?|6 cause 9|7 since_unix_ms 1"];
      }
    }
    class TX extends Pz {
      constructor(t) {
        super(), this.bug = "", this.bugType = xX.UNSPECIFIED, this.contactEmail = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new TX().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new TX().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new TX().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(TX, t, r);
      }
      static $() {
        return ["ReportBugRequest|1 bug 9|2 bug_type #0|3 context #1|4 contact_email 9", xX, kX];
      }
    }
    var xX = (0, u.QT)(a.proto3, kz, "ReportBugRequest.BugType", [[0, "UNSPECIFIED"], [1, "LOW"], [2, "MEDIUM"], [3, "URGENT"], [4, "CRASH"], [5, "CONNECTION_ERROR"], [6, "IDEA"], [7, "MISC_AUTOMATIC_ERROR"]], 1);
    class EX extends Pz {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new EX().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new EX().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new EX().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(EX, t, r);
      }
      static $() {
        return ["ReportBugResponse"];
      }
    }
    class RX extends Pz {
      constructor(t) {
        super(), this.markers = [], this.iterationNumber = 0, this.sequenceId = "", this.userInstruction = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new RX().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new RX().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new RX().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(RX, t, r);
      }
      static $() {
        return ["FixMarkersRequest|1 markers #0*|2 model_details #1|3 iteration_number 5|4 sequence_id 9|5 user_instruction 9", CX, cu];
      }
    }
    class CX extends Pz {
      constructor(t) {
        super(), this.lines = [], this.startLine = 0, this.endLineInclusive = 0, this.message = "", this.relativeWorkspacePath = "", this.relatedInformation = [], this.contextRanges = [], this.ancestorTypeDefinitions = [], this.insertedSymbolTypes = [], this.quickFixes = [], this.startColumn = 0, this.endColumnInclusive = 0, this.classInformation = [], this.functionSignatures = [], this.snapshot = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new CX().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new CX().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new CX().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(CX, t, r);
      }
      static $() {
        return ["FixMarkersRequest.Marker|1 lines 9*|2 start_line 5|3 end_line_inclusive 5|4 message 9|5 relative_workspace_path 9|6 related_information #0*|7 context_ranges #1*|8 ancestor_type_definitions #2*|9 inserted_symbol_types #3*|10 quick_fixes #4*|11 start_column 5|12 end_column_inclusive 5|13 class_information #5*|14 function_signatures #6*|15 snapshot 5", UX, AX, OX, NX, MX, DX, LX];
      }
    }
    class UX extends Pz {
      constructor(t) {
        super(), this.message = "", this.relativeWorkspacePath = "", this.relevantLines = [], this.startLine = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new UX().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new UX().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new UX().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(UX, t, r);
      }
      static $() {
        return ["FixMarkersRequest.Marker.RelatedInformation|1 message 9|2 relative_workspace_path 9|3 relevant_lines 9*|4 start_line 5"];
      }
    }
    class AX extends Pz {
      constructor(t) {
        super(), this.startLine = 0, this.endLineInclusive = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new AX().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new AX().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new AX().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(AX, t, r);
      }
      static $() {
        return ["FixMarkersRequest.Marker.ContextRange|1 start_line 5|2 end_line_inclusive 5"];
      }
    }
    class OX extends Pz {
      constructor(t) {
        super(), this.name = "", this.relativeWorkspacePath = "", this.startLine = 0, this.lines = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new OX().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new OX().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new OX().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(OX, t, r);
      }
      static $() {
        return ["FixMarkersRequest.Marker.AncestorTypeDefinition|1 name 9|2 relative_workspace_path 9|3 start_line 5|4 lines 9*"];
      }
    }
    class NX extends Pz {
      constructor(t) {
        super(), this.symbolName = "", this.symbolType = "", this.relativeWorkspacePath = "", this.symbolLine = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new NX().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new NX().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new NX().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(NX, t, r);
      }
      static $() {
        return ["FixMarkersRequest.Marker.InsertedSymbolType|1 symbol_name 9|2 symbol_type 9|3 relative_workspace_path 9|4 symbol_line 5"];
      }
    }
    class MX extends Pz {
      constructor(t) {
        super(), this.message = "", this.kind = "", this.isPreferred = !1, this.edits = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new MX().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new MX().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new MX().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(MX, t, r);
      }
      static $() {
        return ["FixMarkersRequest.Marker.QuickFix|1 message 9|2 kind 9|3 is_preferred 8|4 edits #0*", $X];
      }
    }