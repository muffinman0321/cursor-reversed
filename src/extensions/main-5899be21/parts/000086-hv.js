class hv extends DB {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hv().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hv().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hv().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hv, t, r);
      }
      static $() {
        return ["TurnEndedUpdate|1 input_tokens 3?|2 output_tokens 3?|3 cache_read_tokens 3?|4 cache_write_tokens 3?|5 reasoning_tokens 3?|6 ended_at_ms 4?"];
      }
    }
    class gv extends DB {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gv().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gv().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gv().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gv, t, r);
      }
      static $() {
        return ["UserMessageAppendedUpdate|1 user_message #0", qb];
      }
    }
    class _v extends DB {
      constructor(t) {
        super(), this.stepId = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _v().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _v().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _v().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_v, t, r);
      }
      static $() {
        return ["StepStartedUpdate|1 step_id 4"];
      }
    }
    class yv extends DB {
      constructor(t) {
        super(), this.callCount = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new yv().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new yv().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new yv().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(yv, t, r);
      }
      static $() {
        return ["ToolRequestsListedUpdate|1 call_count 13"];
      }
    }
    class wv extends DB {
      constructor(t) {
        super(), this.stepId = a.protoInt64.zero, this.stepDurationMs = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wv().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wv().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wv().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wv, t, r);
      }
      static $() {
        return ["StepCompletedUpdate|1 step_id 4|2 step_duration_ms 3"];
      }
    }
    class Jv extends DB {
      constructor(t) {
        super(), this.path = "", this.branchName = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Jv().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Jv().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Jv().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Jv, t, r);
      }
      static $() {
        return ["ActiveBranchChange|1 path 9|2 branch_name 9"];
      }
    }
    class Sv extends DB {
      constructor(t) {
        super(), this.id = "", this.label = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Sv().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Sv().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Sv().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Sv, t, r);
      }
      static $() {
        return ["FeedbackRequestCategory|1 id 9|2 label 9"];
      }
    }
    class Bv extends DB {
      constructor(t) {
        super(), this.id = "", this.prompt = "", this.categories = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Bv().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Bv().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Bv().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Bv, t, r);
      }
      static $() {
        return ["FeedbackRequestCategoryGroup|1 id 9|2 prompt 9|3 categories #0*", Sv];
      }
    }
    class qv extends DB {
      constructor(t) {
        super(), this.requestId = "", this.categories = [], this.categoryGroups = [], this.showFormImmediately = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qv().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qv().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qv().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qv, t, r);
      }
      static $() {
        return ["FeedbackRequestUpdate|1 request_id 9|2 canonical_model_name 9?|3 categories #0*|4 category_groups #1*|5 show_form_immediately 8|6 title 9?|7 negative_title 9?|8 comment_placeholder 9?", Sv, Bv];
      }
    }
    class bv extends DB {
      constructor(t) {
        super(), this.displayOrder = QB.UNSPECIFIED, this.parentInvocationId = "", this.alternateInvocationId = "", this.parentResponse = "", this.comparisonConfigId = "", this.alternateModelId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bv().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bv().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bv().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bv, t, r);
      }
      static $() {
        return ["ResponseComparisonStarted|1 display_order #0|2 parent_invocation_id 9|3 alternate_invocation_id 9|4 parent_response 9|5 comparison_config_id 9|6 alternate_model_id 9", QB];
      }
    }
    class vv extends DB {
      constructor(t) {
        super(), this.text = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vv().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vv().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vv().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vv, t, r);
      }
      static $() {
        return ["ResponseComparisonTextDelta|1 text 9"];
      }
    }
    class kv extends DB {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new kv().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new kv().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new kv().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(kv, t, r);
      }
      static $() {
        return ["ResponseComparisonCompleted"];
      }
    }
    class Pv extends DB {
      constructor(t) {
        super(), this.reason = YB.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Pv().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Pv().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Pv().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Pv, t, r);
      }
      static $() {
        return ["ResponseComparisonSkipped|1 reason #0", YB];
      }
    }
    class Iv extends DB {
      constructor(t) {
        super(), this.comparisonId = "", this.event = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Iv().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Iv().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Iv().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Iv, t, r);
      }
      static $() {
        return ["ResponseComparisonUpdate|1 comparison_id 9|2 started #0 event|3 text_delta #1 event|4 completed #2 event|5 skipped #3 event", bv, vv, kv, Pv];
      }
    }
    class Tv extends DB {
      constructor(t) {
        super(), this.message = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Tv().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Tv().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Tv().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Tv, t, r);
      }
      static $() {
        return ["InteractionUpdate|1 text_delta #0 message|7 partial_tool_call #1 message|15 tool_call_delta #2 message|2 tool_call_started #3 message|3 tool_call_completed #4 message|4 thinking_delta #5 message|5 thinking_completed #6 message|6 user_message_appended #7 message|8 token_delta #8 message|9 summary #9 message|10 summary_started #10 message|11 summary_completed #11 message|12 shell_output_delta #12 message|13 heartbeat #13 message|14 turn_ended #14 message|16 step_started #15 message|17 step_completed #16 message|27 tool_requests_listed #17 message|19 post_request_prompt #18 message|20 active_branch_change #19 message|21 feedback_request #20 message|22 response_comparison #21 message|23 context_injection_state #22 message|24 routed_model #23 message|26 grok_bot_nudge #24 message|25 message_started_at_ms 4?", rv, ov, iv, nv, sv, av, uv, gv, cv, lv, mv, fv, pv, dv, hv, _v, wv, yv, Ev, Jv, qv, Iv, xv, ev, Rv];
      }
    }
    class xv extends DB {
      constructor(t) {
        super(), this.injectionId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xv().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xv().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xv().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xv, t, r);
      }
      static $() {
        return ["ContextInjectionStateUpdate|1 injection_id 9|2 state #0", Xq];
      }
    }
    class Ev extends DB {
      constructor(t) {
        super(), this.title = "", this.message = "", this.buttonLabel = "", this.buttonUrl = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ev().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ev().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ev().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ev, t, r);
      }
      static $() {
        return ["PostRequestPromptUpdate|1 title 9|2 message 9|3 button_label 9|4 button_url 9"];
      }
    }
    class Rv extends DB {
      constructor(t) {
        super(), this.job = "", this.description = "", this.showNumber = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Rv().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Rv().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Rv().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Rv, t, r);
      }
      static $() {
        return ["GrokBotNudgeUpdate|1 job 9|2 description 9|3 show_number 13"];
      }
    }
    class Cv extends DB {
      constructor(t) {
        super(), this.id = 0, this.query = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Cv().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Cv().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Cv().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Cv, t, r);
      }
      static $() {
        return ["InteractionQuery|1 id 13|2 web_search_request_query #0 query|3 ask_question_interaction_query #1 query|4 switch_mode_request_query #2 query|7 create_plan_request_query #3 query|8 setup_vm_environment_args #4 query|9 web_fetch_request_query #5 query|10 pr_management_request_query #6 query|11 mcp_auth_request_query #7 query|12 generate_image_request_query #8 query|13 replace_env_args #9 query|14 connect_scm_request_query #10 query", fd, Av, tf, nd, gp, $p, bh, Rh, mf, vg, gy];
      }
    }
    class Uv extends DB {
      constructor(t) {
        super(), this.id = 0, this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Uv().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Uv().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Uv().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Uv, t, r);
      }
      static $() {
        return ["InteractionResponse|1 id 13|2 web_search_request_response #0 result|3 ask_question_interaction_response #1 result|4 switch_mode_request_response #2 result|7 create_plan_request_response #3 result|8 setup_vm_environment_result #4 result|9 web_fetch_request_response #5 result|10 pr_management_result #6 result|11 mcp_auth_request_response #7 result|12 generate_image_request_response #8 result|13 replace_env_result #9 result|14 connect_scm_request_response #10 result", pd, Ov, rf, sd, _p, Dp, _h, Ch, df, Ig, _y];
      }
    }
    class Av extends DB {
      constructor(t) {
        super(), this.toolCallId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Av().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Av().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Av().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Av, t, r);
      }
      static $() {
        return ["AskQuestionInteractionQuery|1 args #0|2 tool_call_id 9", Ed];
      }
    }
    class Ov extends DB {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ov().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ov().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ov().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ov, t, r);
      }
      static $() {
        return ["AskQuestionInteractionResponse|1 result #0", Ad];
      }
    }
    class Nv extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class Mv extends Nv {
      constructor(t) {
        super(), this.path = "", this.fileText = "", this.toolCallId = "", this.returnFileContentAfterWrite = !1, this.fileBytes = new Uint8Array(0), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Mv().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Mv().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Mv().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Mv, t, r);
      }
      static $() {
        return ["WriteArgs|1 path 9|2 file_text 9|3 tool_call_id 9|4 return_file_content_after_write 8|5 file_bytes 12|6 encoding_hint 9?"];
      }
    }
    class $v extends Nv {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $v().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $v().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $v().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($v, t, r);
      }
      static $() {
        return ["WriteResult|1 success #0 result|3 permission_denied #1 result|4 no_space #2 result|5 error #3 result|6 rejected #4 result", Dv, Fv, Lv, Gv, zv];
      }
    }
    class Dv extends Nv {
      constructor(t) {
        super(), this.path = "", this.linesCreated = 0, this.fileSize = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Dv().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Dv().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Dv().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Dv, t, r);
      }
      static $() {
        return ["WriteSuccess|1 path 9|2 lines_created 5|3 file_size 5|4 file_content_after_write 9?"];
      }
    }
    class Fv extends Nv {
      constructor(t) {
        super(), this.path = "", this.directory = "", this.operation = "", this.error = "", this.isReadonly = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Fv().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Fv().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Fv().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Fv, t, r);
      }
      static $() {
        return ["WritePermissionDenied|1 path 9|2 directory 9|3 operation 9|4 error 9|5 is_readonly 8"];
      }
    }
    class Lv extends Nv {
      constructor(t) {
        super(), this.path = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Lv().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Lv().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Lv().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Lv, t, r);
      }
      static $() {
        return ["WriteNoSpace|1 path 9"];
      }
    }
    class Gv extends Nv {
      constructor(t) {
        super(), this.path = "", this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Gv().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Gv().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Gv().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Gv, t, r);
      }
      static $() {
        return ["WriteError|1 path 9|2 error 9"];
      }
    }
    class zv extends Nv {
      constructor(t) {
        super(), this.path = "", this.reason = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zv().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zv().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zv().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zv, t, r);
      }
      static $() {
        return ["WriteRejected|1 path 9|2 reason 9"];
      }
    }
    class Kv extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class jv extends Kv {
      constructor(t) {
        super(), this.path = "", this.toolCallId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jv().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jv().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jv().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jv, t, r);
      }
      static $() {
        return ["ReadArgs|1 path 9|2 tool_call_id 9|4 offset 5?|5 limit 13?|6 encoding_hint 9?|7 digest_only 8?"];
      }
    }
    class Vv extends Kv {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Vv().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Vv().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Vv().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Vv, t, r);
      }
      static $() {
        return ["ReadResult|1 success #0 result|2 error #1 result|3 rejected #2 result|4 file_not_found #3 result|5 permission_denied #4 result|6 invalid_file #5 result", Hv, Wv, Qv, Yv, Xv, Zv];
      }
    }
    class Hv extends Kv {
      constructor(t) {
        super(), this.path = "", this.output = {
          case: void 0
        }, this.totalLines = 0, this.fileSize = a.protoInt64.zero, this.truncated = !1, this.rangeApplied = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Hv().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Hv().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Hv().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Hv, t, r);
      }
      static $() {
        return ["ReadSuccess|1 path 9|2 content 9 output|5 data 12 output|3 total_lines 5|4 file_size 3|6 truncated 8|7 output_blob_id 12?|8 range_applied 8|9 sha256 9?|10 size_bytes 3?"];
      }
    }
    class Wv extends Kv {
      constructor(t) {
        super(), this.path = "", this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Wv().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Wv().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Wv().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Wv, t, r);
      }
      static $() {
        return ["ReadError|1 path 9|2 error 9"];
      }
    }
    class Qv extends Kv {
      constructor(t) {
        super(), this.path = "", this.reason = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Qv().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Qv().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Qv().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Qv, t, r);
      }
      static $() {
        return ["ReadRejected|1 path 9|2 reason 9"];
      }
    }
    class Yv extends Kv {
      constructor(t) {
        super(), this.path = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Yv().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Yv().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Yv().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Yv, t, r);
      }
      static $() {
        return ["ReadFileNotFound|1 path 9"];
      }
    }
    class Xv extends Kv {
      constructor(t) {
        super(), this.path = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Xv().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Xv().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Xv().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Xv, t, r);
      }
      static $() {
        return ["ReadPermissionDenied|1 path 9"];
      }
    }
    class Zv extends Kv {
      constructor(t) {
        super(), this.path = "", this.reason = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Zv().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Zv().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Zv().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Zv, t, r);
      }
      static $() {
        return ["ReadInvalidFile|1 path 9|2 reason 9"];
      }
    }
    const tk = "agent.v1.";
    class rk extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return tk;
      }
    }
    var ek = (0, u.QT)(a.proto3, tk, "ForceBackgroundSubagentStatus", [[0, "UNSPECIFIED"], [1, "ACCEPTED"], [2, "NOT_FOUND"]], 1);
    class nk extends rk {
      constructor(t) {
        super(), this.toolCallId = "", this.subagentType = "", this.modelId = "", this.prompt = "", this.readonly = !1, this.credentials = {
          case: void 0
        }, this.mode = dn.UNSPECIFIED, this.environment = cn.UNSPECIFIED, this.modelParameters = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new nk().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new nk().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new nk().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(nk, t, r);
      }
      static $() {
        return ["SubagentArgs|1 tool_call_id 9|2 subagent_type 9|3 model_id 9|4 prompt 9|5 readonly 8|6 resume_agent_id 9?|7 run_in_background 8?|8 continuation_config #0|9 parent_conversation_id 9?|10 api_key_credentials #1 credentials|11 azure_credentials #2 credentials|12 bedrock_credentials #3 credentials|13 interrupt 8?|14 mode #4|15 fork_agent_id 9?|16 root_parent_conversation_id 9?|17 selected_context #5?|18 direct_meta_parent_child_subagent 8?|19 environment #6|20 cloud_base_branch 9?|21 model_parameters #7*", sk, UB, AB, OB, dn, qB, cn, MB];
      }
    }
    class sk extends rk {
      constructor(t) {
        super(), this.idleThreshold = 0, this.maxLoops = 0, this.nudgeMessage = "", this.escapeMessageTemplate = "", this.collectBackgroundChildren = !1, this.childrenCompletedMessageTemplate = "", this.continuationRoundDelayMs = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new sk().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new sk().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new sk().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(sk, t, r);
      }
      static $() {
        return ["ClientContinuationConfig|1 idle_threshold 5|2 max_loops 5|3 nudge_message 9|4 escape_message_template 9|5 collect_background_children 8|6 children_completed_message_template 9|7 continuation_round_delay_ms 5"];
      }
    }
    class ik extends rk {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ik().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ik().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ik().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ik, t, r);
      }
      static $() {
        return ["SubagentResult|1 success #0 result|2 error #1 result", dk, fk];
      }
    }
    class ok extends rk {
      constructor(t) {
        super(), this.agentId = "", this.timeoutMs = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ok().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ok().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ok().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ok, t, r);
      }
      static $() {
        return ["SubagentAwaitArgs|1 agent_id 9|2 timeout_ms 13"];
      }
    }
    class ak extends rk {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ak().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ak().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ak().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ak, t, r);
      }
      static $() {
        return ["SubagentAwaitResult|1 complete #0 result|2 still_running #1 result|3 not_found #2 result|4 error #3 result", uk, ck, lk, mk];
      }
    }
    class uk extends rk {
      constructor(t) {
        super(), this.agentId = "", this.toolCallCount = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new uk().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new uk().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new uk().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(uk, t, r);
      }
      static $() {
        return ["SubagentAwaitComplete|1 agent_id 9|2 transcript_path 9?|3 tool_call_count 5|4 final_message 9?"];
      }
    }
    class ck extends rk {
      constructor(t) {
        super(), this.agentId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ck().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ck().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ck().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ck, t, r);
      }
      static $() {
        return ["SubagentAwaitStillRunning|1 agent_id 9|2 transcript_path 9?"];
      }
    }
    class lk extends rk {
      constructor(t) {
        super(), this.agentId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lk().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lk().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lk().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lk, t, r);
      }
      static $() {
        return ["SubagentAwaitNotFound|1 agent_id 9"];
      }
    }
    class mk extends rk {
      constructor(t) {
        super(), this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mk().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mk().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mk().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mk, t, r);
      }
      static $() {
        return ["SubagentAwaitError|1 agent_id 9?|2 error 9"];
      }
    }
    class dk extends rk {
      constructor(t) {
        super(), this.agentId = "", this.toolCallCount = 0, this.backgroundReason = ln.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dk().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dk().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dk().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dk, t, r);
      }
      static $() {
        return ["SubagentSuccess|1 agent_id 9|2 final_message 9?|3 tool_call_count 5|4 background_reason #0|5 transcript_path 9?", ln];
      }
    }
    class fk extends rk {
      constructor(t) {
        super(), this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fk().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fk().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fk().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fk, t, r);
      }
      static $() {
        return ["SubagentError|1 agent_id 9?|2 error 9"];
      }
    }
    class pk extends rk {
      constructor(t) {
        super(), this.toolCallId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pk().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pk().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pk().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pk, t, r);
      }
      static $() {
        return ["ForceBackgroundSubagentArgs|1 tool_call_id 9"];
      }
    }
    class hk extends rk {
      constructor(t) {
        super(), this.status = ek.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hk().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hk().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hk().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hk, t, r);
      }
      static $() {
        return ["ForceBackgroundSubagentResult|1 status #0", ek];
      }
    }
    const gk = "agent.v1.";
    class _k extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return gk;
      }
    }
    var yk = (0, u.QT)(a.proto3, gk, "SmartModeClassifierDecision", [[0, "UNSPECIFIED"], [1, "ALLOW"], [2, "BLOCK"]], 1),
      wk = (0, u.QT)(a.proto3, gk, "SmartModeClassifierRuleEffect", [[0, "UNSPECIFIED"], [1, "ALLOW"], [2, "ASK_FIRST"]], 1),
      Jk = (0, u.QT)(a.proto3, gk, "SmartModeClassifierRuleSource", [[0, "UNSPECIFIED"], [1, "CUSTOM_RULE"], [2, "TEAM_RULE"]], 1);
    class Sk extends _k {
      constructor(t) {
        super(), this.role = "", this.content = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Sk().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Sk().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Sk().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Sk, t, r);
      }
      static $() {
        return ["SmartModeClassifierConversationMessage|1 role 9|2 content 9|3 position 13?"];
      }
    }
    class Bk extends _k {
      constructor(t) {
        super(), this.toolCallId = "", this.conversationContext = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Bk().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Bk().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Bk().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Bk, t, r);
      }
      static $() {
        return ["SmartModeClassifierArgs|1 tool_call_id 9|2 parent_conversation_id 9?|3 target #0|4 conversation_context #1*", qk, Sk];
      }
    }
    class qk extends _k {
      constructor(t) {
        super(), this.action = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qk().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qk().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qk().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qk, t, r);
      }
      static $() {
        return ["SmartModeRiskTarget|1 action 9|2 arguments #0", a.Struct];
      }
    }