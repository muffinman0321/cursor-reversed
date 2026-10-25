class H3 extends Pz {
      constructor(t) {
        super(), this.voiceId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new H3().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new H3().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new H3().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(H3, t, r);
      }
      static $() {
        return ["GetRealtimeVoiceResponse|1 voice_id 9"];
      }
    }
    class W3 extends Pz {
      constructor(t) {
        super(), this.instructions = "", this.toolsJson = "", this.greetingInstructions = "", this.speeds = [], this.languages = [], this.defaultSpeed = 0, this.defaultLanguage = "", this.voiceOptions = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new W3().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new W3().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new W3().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(W3, t, r);
      }
      static $() {
        return ["RealtimeVoiceSessionPlan|1 instructions 9|2 tools_json 9|3 greeting_instructions 9|4 under_way_receipt #0|5 queued_receipt #0|6 stay_silent_refusals #1|7 reply_lines #2|9 speeds #3*|10 languages #4*|12 default_speed 1|13 default_language 9|14 voice_options #4*", Q3, Y3, X3, t1, Z3];
      }
    }
    class Q3 extends Pz {
      constructor(t) {
        super(), this.outputJson = "", this.instructions = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Q3().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Q3().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Q3().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Q3, t, r);
      }
      static $() {
        return ["RealtimeVoiceSessionPlan.Receipt|1 output_json 9|2 instructions 9"];
      }
    }
    class Y3 extends Pz {
      constructor(t) {
        super(), this.theyJustSpoke = "", this.receiptOwed = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Y3().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Y3().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Y3().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Y3, t, r);
      }
      static $() {
        return ["RealtimeVoiceSessionPlan.StaySilentRefusals|1 they_just_spoke 9|2 receipt_owed 9"];
      }
    }
    class X3 extends Pz {
      constructor(t) {
        super(), this.unknownToolErrorTemplate = "", this.agentUnreachableAnswer = "", this.pauseLine = "", this.parkedRefusal = "", this.stoppedLine = "", this.errorLine = "", this.noReplyLine = "", this.unreadableLine = "", this.newsOwed = "", this.toolFailedError = "", this.sendTaskMissingRequestError = "", this.sendTaskRequestTooLongError = "", this.earlierUpdatesAreInTheChat = "", this.typedRequestFrameTemplate = "", this.ranAfterAnEarlierJobFrameTemplate = "", this.answersRequestFrameTemplate = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new X3().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new X3().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new X3().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(X3, t, r);
      }
      static $() {
        return ["RealtimeVoiceSessionPlan.ReplyLines|1 unknown_tool_error_template 9|2 agent_unreachable_answer 9|3 pause_line 9|4 parked_refusal 9|5 stopped_line 9|6 error_line 9|7 no_reply_line 9|8 unreadable_line 9|9 news_owed 9|10 tool_failed_error 9|11 send_task_missing_request_error 9|12 send_task_request_too_long_error 9|13 earlier_updates_are_in_the_chat 9|14 typed_request_frame_template 9|15 ran_after_an_earlier_job_frame_template 9|16 answers_request_frame_template 9"];
      }
    }
    class Z3 extends Pz {
      constructor(t) {
        super(), this.id = "", this.label = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Z3().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Z3().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Z3().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Z3, t, r);
      }
      static $() {
        return ["RealtimeVoiceSessionPlan.Option|1 id 9|2 label 9"];
      }
    }
    class t1 extends Pz {
      constructor(t) {
        super(), this.value = 0, this.label = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new t1().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new t1().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new t1().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(t1, t, r);
      }
      static $() {
        return ["RealtimeVoiceSessionPlan.SpeedOption|1 value 1|2 label 9"];
      }
    }
    const r1 = "aiserver.v1.";
    class e1 extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return r1;
      }
    }
    class n1 extends e1 {
      constructor(t) {
        super(), this.repositories = [], this.contextBlocks = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new n1().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new n1().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new n1().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(n1, t, r);
      }
      static $() {
        return ["StreamInlineLongCompletionRequest|1 current_file #0|6 repositories #1*|7 context_blocks #2*|13 explicit_context #3|14 model_details #4|15 linter_errors #5", iu, mm, s1, wu, cu, gu];
      }
    }
    class s1 extends e1 {
      constructor(t) {
        super(), this.contextType = i1.UNSPECIFIED, this.blocks = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new s1().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new s1().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new s1().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(s1, t, r);
      }
      static $() {
        return ["StreamInlineLongCompletionRequest.ContextBlock|1 context_type #0|2 blocks #1*", i1, Wa];
      }
    }
    var i1 = (0, u.QT)(a.proto3, r1, "StreamInlineLongCompletionRequest.ContextBlock.ContextType", [[0, "UNSPECIFIED"], [1, "RECENT_LOCATIONS"]], 1);
    class o1 extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "aiserver.v1.";
      }
    }
    class a1 extends o1 {
      constructor(t) {
        super(), this.mainSymbolsToAnalyzeFromGoToDef = [], this.relatedSymbols = [], this.mainSymbolsToAnalyzeFromImplementations = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new a1().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new a1().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new a1().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(a1, t, r);
      }
      static $() {
        return ["StreamAiPreviewsIntent|1 main_symbols_to_analyze_from_go_to_def #0*|4 main_symbol_hover_details #1|3 related_symbols #0*|6 main_symbols_to_analyze_from_implementations #0*", ku, bu];
      }
    }
    class u1 extends o1 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new u1().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new u1().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new u1().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(u1, t, r);
      }
      static $() {
        return ["StreamAiPreviewsRequest|1 current_file #0|2 intent #1|14 model_details #2|15 is_detailed 8?", iu, a1, cu];
      }
    }
    class c1 extends o1 {
      constructor(t) {
        super(), this.text = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new c1().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new c1().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new c1().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(c1, t, r);
      }
      static $() {
        return ["StreamAiPreviewsResponse|1 text 9"];
      }
    }