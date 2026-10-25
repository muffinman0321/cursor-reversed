class $P extends RP {
      constructor(t) {
        super(), this.type = "", this.filePath = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $P().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $P().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $P().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($P, t, r);
      }
      static $() {
        return ["BeforeSubmitPromptAttachment|1 type 9|2 file_path 9"];
      }
    }
    class DP extends RP {
      constructor(t) {
        super(), this.prompt = "", this.attachments = [], this.modelParams = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new DP().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new DP().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new DP().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(DP, t, r);
      }
      static $() {
        return ["BeforeSubmitPromptRequestQuery|1 prompt 9|2 attachments #0*|3 composer_mode 9?|4 conversation_id 9?|5 generation_id 9?|6 model 9?|7 model_id 9?|8 model_params #1*", $P, MB];
      }
    }
    class FP extends RP {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new FP().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new FP().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new FP().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(FP, t, r);
      }
      static $() {
        return ["BeforeSubmitPromptRequestResponse|1 continue 8?|2 user_message 9?|3 additional_context 9?"];
      }
    }
    class LP extends RP {
      constructor(t) {
        super(), this.text = "", this.modelParams = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new LP().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new LP().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new LP().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(LP, t, r);
      }
      static $() {
        return ["AfterAgentResponseRequestQuery|1 text 9|2 conversation_id 9?|3 generation_id 9?|4 model 9?|5 model_id 9?|6 model_params #0*|7 input_tokens 3?|8 output_tokens 3?|9 cache_read_tokens 3?|10 cache_write_tokens 3?", MB];
      }
    }
    class GP extends RP {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new GP().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new GP().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new GP().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(GP, t, r);
      }
      static $() {
        return ["AfterAgentResponseRequestResponse"];
      }
    }
    class zP extends RP {
      constructor(t) {
        super(), this.text = "", this.modelParams = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zP().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zP().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zP().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zP, t, r);
      }
      static $() {
        return ["AfterAgentThoughtRequestQuery|1 text 9|2 duration_ms 3?|3 conversation_id 9?|4 generation_id 9?|5 model 9?|6 model_id 9?|7 model_params #0*", MB];
      }
    }
    class KP extends RP {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new KP().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new KP().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new KP().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(KP, t, r);
      }
      static $() {
        return ["AfterAgentThoughtRequestResponse"];
      }
    }
    class jP extends RP {
      constructor(t) {
        super(), this.status = "", this.loopCount = 0, this.modelParams = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jP().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jP().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jP().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jP, t, r);
      }
      static $() {
        return ["StopRequestQuery|1 status 9|2 loop_count 5|3 conversation_id 9?|4 generation_id 9?|5 model 9?|6 model_id 9?|7 model_params #0*|8 input_tokens 3?|9 output_tokens 3?|10 cache_read_tokens 3?|11 cache_write_tokens 3?", MB];
      }
    }
    class VP extends RP {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new VP().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new VP().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new VP().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(VP, t, r);
      }
      static $() {
        return ["StopRequestResponse|1 followup_message 9?"];
      }
    }
    class HP extends RP {
      constructor(t) {
        super(), this.toolName = "", this.toolUseId = "", this.modelParams = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new HP().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new HP().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new HP().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(HP, t, r);
      }
      static $() {
        return ["PreToolUseRequestQuery|1 tool_name 9|2 tool_input #0|3 tool_use_id 9|4 cwd 9?|5 conversation_id 9?|6 generation_id 9?|7 model 9?|8 model_id 9?|9 model_params #1*|10 parent_tool_call_id 9?", a.Struct, MB];
      }
    }
    class WP extends RP {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new WP().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new WP().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new WP().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(WP, t, r);
      }
      static $() {
        return ["PreToolUseRequestResponse|1 permission 9?|2 user_message 9?|3 agent_message 9?|4 updated_input 9?|5 additional_context 9?"];
      }
    }
    class QP extends RP {
      constructor(t) {
        super(), this.toolName = "", this.toolOutput = "", this.durationMs = a.protoInt64.zero, this.toolUseId = "", this.modelParams = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new QP().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new QP().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new QP().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(QP, t, r);
      }
      static $() {
        return ["PostToolUseRequestQuery|1 tool_name 9|2 tool_input #0|3 tool_output 9|4 duration_ms 3|5 tool_use_id 9|6 cwd 9?|7 conversation_id 9?|8 generation_id 9?|9 model 9?|10 model_id 9?|11 model_params #1*|12 parent_tool_call_id 9?", a.Struct, MB];
      }
    }
    class YP extends RP {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new YP().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new YP().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new YP().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(YP, t, r);
      }
      static $() {
        return ["PostToolUseRequestResponse|1 additional_context 9?"];
      }
    }
    class XP extends RP {
      constructor(t) {
        super(), this.toolName = "", this.errorMessage = "", this.failureType = "", this.durationMs = a.protoInt64.zero, this.toolUseId = "", this.isInterrupt = !1, this.modelParams = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new XP().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new XP().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new XP().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(XP, t, r);
      }
      static $() {
        return ["PostToolUseFailureRequestQuery|1 tool_name 9|2 tool_input #0|3 error_message 9|4 failure_type 9|5 duration_ms 3|6 tool_use_id 9|7 is_interrupt 8|8 conversation_id 9?|9 generation_id 9?|10 model 9?|11 model_id 9?|12 model_params #1*|13 parent_tool_call_id 9?", a.Struct, MB];
      }
    }
    class ZP extends RP {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ZP().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ZP().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ZP().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ZP, t, r);
      }
      static $() {
        return ["PostToolUseFailureRequestResponse|1 additional_context 9?"];
      }
    }
    class tI extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class rI extends tI {
      constructor(t) {
        super(), this.id = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rI().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rI().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rI().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rI, t, r);
      }
      static $() {
        return ["ExecClientStreamClose|1 id 13"];
      }
    }
    class eI extends tI {
      constructor(t) {
        super(), this.id = 0, this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new eI().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new eI().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new eI().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(eI, t, r);
      }
      static $() {
        return ["ExecClientThrow|1 id 13|2 error 9|3 stack_trace 9?|4 error_code 9?"];
      }
    }
    class nI extends tI {
      constructor(t) {
        super(), this.id = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new nI().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new nI().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new nI().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(nI, t, r);
      }
      static $() {
        return ["ExecClientHeartbeat|1 id 13"];
      }
    }
    class sI extends tI {
      constructor(t) {
        super(), this.message = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new sI().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new sI().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new sI().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(sI, t, r);
      }
      static $() {
        return ["ExecClientControlMessage|1 stream_close #0 message|2 throw #1 message|3 heartbeat #2 message", rI, eI, nI];
      }
    }
    class iI extends tI {
      constructor(t) {
        super(), this.id = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new iI().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new iI().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new iI().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(iI, t, r);
      }
      static $() {
        return ["ExecServerAbort|1 id 13"];
      }
    }
    class oI extends tI {
      constructor(t) {
        super(), this.message = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new oI().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new oI().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new oI().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(oI, t, r);
      }
      static $() {
        return ["ExecServerControlMessage|1 abort #0 message", iI];
      }
    }
    class aI extends tI {
      constructor(t) {
        super(), this.traceId = "", this.spanId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new aI().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new aI().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new aI().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(aI, t, r);
      }
      static $() {
        return ["SpanContext|1 trace_id 9|2 span_id 9|3 trace_flags 13?|4 trace_state 9?"];
      }
    }
    class uI extends tI {
      constructor(t) {
        super(), this.id = 0, this.execId = "", this.message = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new uI().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new uI().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new uI().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(uI, t, r);
      }
      static $() {
        return ["ExecServerMessage|1 id 13|15 exec_id 9|57 machine_id 9?|2 shell_args #0 message|3 write_args #1 message|4 delete_args #2 message|5 grep_args #3 message|7 read_args #4 message|29 redacted_read_args #4 message|8 ls_args #5 message|9 diagnostics_args #6 message|10 request_context_args #7 message|11 mcp_args #8 message|14 shell_stream_args #0 message|16 background_shell_spawn_args #9 message|17 list_mcp_resources_exec_args #10 message|18 read_mcp_resource_exec_args #11 message|36 mcp_state_exec_args #12 message|20 fetch_args #13 message|21 record_screen_args #14 message|22 computer_use_args #15 message|23 write_shell_stdin_args #16 message|27 execute_hook_args #17 message|28 subagent_args #18 message|30 force_background_shell_args #19 message|31 force_background_subagent_args #20 message|37 subagent_await_args #21 message|38 smart_mode_classifier_args #22 message|40 canvas_diagnostics_args #23 message|41 shell_allowlist_precheck_args #24 message|42 mcp_allowlist_precheck_args #25 message|43 web_fetch_allowlist_precheck_args #26 message|44 git_diff_request #27 message|45 pi_read_args #28 message|46 pi_bash_args #29 message|47 pi_edit_args #30 message|48 pi_write_args #31 message|49 pi_grep_args #32 message|50 pi_find_args #33 message|51 pi_ls_args #34 message|52 mini_swe_agent_bash_args #0 message|53 conversation_search_args #35 message|54 agent_store_conflict_args #36 message|19 span_context #37?|55 accept_hook_additional_contexts 8?", os, Mv, xs, Hs, jv, Wi, lo, cS, $o, Zf, aa, fa, ra, Fd, wf, Uf, np, lI, nk, es, pk, ok, Bk, Tk, Uk, Nk, Dk, Ea, Gk, Hk, Zk, iP, mP, gP, SP, by, PP, aI];
      }
    }
    class cI extends tI {
      constructor(t) {
        super(), this.id = 0, this.execId = "", this.hookAdditionalContexts = [], this.message = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cI().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cI().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cI().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cI, t, r);
      }
      static $() {
        return ["ExecClientMessage|1 id 13|15 exec_id 9|39 local_execution_time_ms 5?|45 hook_additional_contexts #0*|2 shell_result #1 message|3 write_result #2 message|4 delete_result #3 message|5 grep_result #4 message|7 read_result #5 message|29 redacted_read_result #5 message|8 ls_result #6 message|9 diagnostics_result #7 message|10 request_context_result #8 message|11 mcp_result #9 message|14 shell_stream #10 message|16 background_shell_spawn_result #11 message|17 list_mcp_resources_exec_result #12 message|18 read_mcp_resource_exec_result #13 message|36 mcp_state_exec_result #14 message|20 fetch_result #15 message|21 record_screen_result #16 message|22 computer_use_result #17 message|23 write_shell_stdin_result #18 message|27 execute_hook_result #19 message|28 subagent_result #20 message|30 force_background_shell_result #21 message|31 force_background_subagent_result #22 message|37 subagent_await_result #23 message|38 smart_mode_classifier_result #24 message|40 canvas_diagnostics_result #25 message|41 shell_allowlist_precheck_result #26 message|42 mcp_allowlist_precheck_result #27 message|43 web_fetch_allowlist_precheck_result #28 message|44 git_diff_response #29 message|46 pi_read_result #30 message|47 pi_bash_result #31 message|48 pi_edit_result #32 message|49 pi_write_result #33 message|50 pi_grep_result #34 message|51 pi_find_result #35 message|52 pi_ls_result #36 message|53 conversation_search_result #37 message|54 agent_store_conflict_result #38 message|55 mini_swe_agent_bash_result #1 message", Fn, as, $v, Es, Ws, Vv, Qi, mo, lS, Fo, _s, tp, ua, pa, ea, Ld, Jf, Hf, sp, mI, ik, ns, hk, ak, bk, xk, Ak, Mk, Fk, Ca, zk, Wk, tP, oP, dP, _P, BP, vy, TP];
      }
    }
    class lI extends tI {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lI().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lI().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lI().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lI, t, r);
      }
      static $() {
        return ["ExecuteHookArgs|1 request #0", dI];
      }
    }
    class mI extends tI {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mI().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mI().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mI().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mI, t, r);
      }
      static $() {
        return ["ExecuteHookResult|1 response #0", fI];
      }
    }
    class dI extends tI {
      constructor(t) {
        super(), this.request = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dI().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dI().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dI().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dI, t, r);
      }
      static $() {
        return ["ExecuteHookRequest|1 pre_compact #0 request|2 subagent_start #1 request|3 subagent_stop #2 request|4 pre_tool_use #3 request|5 post_tool_use #4 request|6 post_tool_use_failure #5 request|7 before_submit_prompt #6 request|8 after_agent_response #7 request|9 after_agent_thought #8 request|11 stop #9 request", CP, AP, NP, HP, QP, XP, DP, LP, zP, jP];
      }
    }
    class fI extends tI {
      constructor(t) {
        super(), this.response = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fI().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fI().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fI().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fI, t, r);
      }
      static $() {
        return ["ExecuteHookResponse|1 pre_compact #0 response|2 subagent_start #1 response|3 subagent_stop #2 response|4 pre_tool_use #3 response|5 post_tool_use #4 response|6 post_tool_use_failure #5 response|7 before_submit_prompt #6 response|8 after_agent_response #7 response|9 after_agent_thought #8 response|11 stop #9 response", UP, OP, MP, WP, YP, ZP, FP, GP, KP, VP];
      }
    }
    class pI extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class hI extends pI {
      constructor(t) {
        super(), this.message = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hI().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hI().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hI().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hI, t, r);
      }
      static $() {
        return ["Error|1 message 9"];
      }
    }
    class gI extends pI {
      constructor(t) {
        super(), this.blobId = new Uint8Array(0), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gI().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gI().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gI().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gI, t, r);
      }
      static $() {
        return ["GetBlobArgs|1 blob_id 12"];
      }
    }
    class _I extends pI {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _I().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _I().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _I().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_I, t, r);
      }
      static $() {
        return ["GetBlobResult|1 blob_data 12?|2 error #0?", hI];
      }
    }
    class yI extends pI {
      constructor(t) {
        super(), this.blobId = new Uint8Array(0), this.blobData = new Uint8Array(0), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new yI().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new yI().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new yI().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(yI, t, r);
      }
      static $() {
        return ["SetBlobArgs|1 blob_id 12|2 blob_data 12"];
      }
    }
    class wI extends pI {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wI().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wI().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wI().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wI, t, r);
      }
      static $() {
        return ["SetBlobResult|1 error #0?", hI];
      }
    }
    class JI extends pI {
      constructor(t) {
        super(), this.id = 0, this.message = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new JI().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new JI().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new JI().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(JI, t, r);
      }
      static $() {
        return ["KvServerMessage|1 id 13|2 get_blob_args #0 message|3 set_blob_args #1 message|4 span_context #2?", gI, yI, aI];
      }
    }
    class SI extends pI {
      constructor(t) {
        super(), this.id = 0, this.message = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new SI().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new SI().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new SI().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(SI, t, r);
      }
      static $() {
        return ["KvClientMessage|1 id 13|2 get_blob_result #0 message|3 set_blob_result #1 message", _I, wI];
      }
    }
    const BI = "agent.v1.";
    class qI extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return BI;
      }
    }
    var bI = (0, u.QT)(a.proto3, BI, "LocalPromptQualityInvocationStatus", [[0, "UNSPECIFIED"], [1, "SUCCESS"], [2, "ERRORED"], [3, "ABORTED"]], 1),
      vI = (0, u.QT)(a.proto3, BI, "LocalAgentMailboxGapReason", [[0, "UNSPECIFIED"], [1, "TRIMMED"], [2, "LOST"]], 1),
      kI = (0, u.QT)(a.proto3, BI, "LocalAgentMailboxEndedReason", [[0, "UNSPECIFIED"], [1, "NO_ACTIVE_SUBSCRIPTIONS"], [2, "STORE_DELETED"], [3, "MIGRATED_TO_CLOUD"]], 1);
    class PI extends qI {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new PI().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new PI().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new PI().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(PI, t, r);
      }
      static $() {
        return ["ClientHeartbeat"];
      }
    }
    class II extends qI {
      constructor(t) {
        super(), this.selectedSubagentModels = [], this.selectedSubagentModelDetails = [], this.preFetchedBlobs = [], this.subagentModelOverrides = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new II().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new II().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new II().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(II, t, r);
      }
      static $() {
        return ["PrewarmRequest|1 model_details #0|9 requested_model #1?|2 conversation_id 9?|3 conversation_state #2|4 mcp_tools #3|5 mcp_file_system_options #4?|6 best_of_n_group_id 9?|7 try_use_best_of_n_promotion 8?|8 custom_system_prompt 9?|11 subagent_type_name 9?|12 exclude_workspace_context 8?|13 harness 9?|14 selected_subagent_models #1*|15 selected_subagent_model_details #0*|16 conversation_group_id 9?|17 pre_fetched_blobs #5*|18 client_supports_inline_images 8?|19 subagent_model_overrides #6*|20 can_create_cloud_subagents 8?|21 suppress_subagent_progress_update_tool 8?|22 client_supports_send_to_user 8?|23 computer_use_coordinate_mode 9?|24 agent_session_id 9?|26 client_supports_routed_model_update 8?|27 client_llm_gateway_credential #7?|28 client_supports_preview_card 8?|29 started_as_new_project 8?|30 first_project_onboarding 8?", Yb, NB, Hb, xo, Uo, Zb, Xb, Qb];
      }
    }
    class TI extends qI {
      constructor(t) {
        super(), this.message = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new TI().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new TI().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new TI().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(TI, t, r);
      }
      static $() {
        return ["AgentClientMessage|1 run_request #0 message|2 exec_client_message #1 message|5 exec_client_control_message #2 message|3 kv_client_message #3 message|4 conversation_action #4 message|6 interaction_response #5 message|7 client_heartbeat #6 message|8 prewarm_request #7 message", tv, cI, sI, SI, qq, Uv, PI, II];
      }
    }
    class xI extends qI {
      constructor(t) {
        super(), this.serverFirstTokenMs = 0, this.preStreamSetupMs = 0, this.waitForFirstEventMs = 0, this.slowPoolWaitMs = 0, this.clientClock = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xI().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xI().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xI().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xI, t, r);
      }
      static $() {
        return ["TtftBreakdown|1 server_first_token_ms 1|2 pre_stream_setup_ms 1|3 wait_for_first_event_ms 1|4 provider_ttft_ms 1?|5 slow_pool_wait_ms 1|6 client_prep_ms 1?|7 client_clock 8"];
      }
    }
    class EI extends qI {
      constructor(t) {
        super(), this.message = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new EI().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new EI().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new EI().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(EI, t, r);
      }
      static $() {
        return ["AgentServerMessage|1 interaction_update #0 message|2 exec_server_message #1 message|5 exec_server_control_message #2 message|3 conversation_checkpoint_update #3 message|4 kv_server_message #4 message|7 interaction_query #5 message|8 ttft_breakdown #6", Tv, uI, oI, Hb, JI, Cv, xI];
      }
    }
    class RI extends qI {
      constructor(t) {
        super(), this.userMessage = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new RI().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new RI().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new RI().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(RI, t, r);
      }
      static $() {
        return ["NameAgentRequest|1 user_message 9"];
      }
    }
    class CI extends qI {
      constructor(t) {
        super(), this.name = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new CI().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new CI().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new CI().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(CI, t, r);
      }
      static $() {
        return ["NameAgentResponse|1 name 9"];
      }
    }
    class UI extends qI {
      constructor(t) {
        super(), this.conversationId = "", this.workspacePaths = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new UI().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new UI().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new UI().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(UI, t, r);
      }
      static $() {
        return ["UpdateConversationMetadataRequest|1 conversation_id 9|2 name 9?|3 only_set_name_if_empty 8?|4 workspace_paths 9*"];
      }
    }
    class AI extends qI {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new AI().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new AI().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new AI().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(AI, t, r);
      }
      static $() {
        return ["UpdateConversationMetadataResponse"];
      }
    }
    class OI extends qI {
      constructor(t) {
        super(), this.conversationId = "", this.rootPromptMessagesJson = [], this.selfContained = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new OI().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new OI().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new OI().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(OI, t, r);
      }
      static $() {
        return ["GetPromptContextUsageRequest|1 conversation_id 9|3 root_prompt_messages_json 12*|5 self_contained 8"];
      }
    }
    class NI extends qI {
      constructor(t) {
        super(), this.unavailableBlobCount = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new NI().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new NI().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new NI().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(NI, t, r);
      }
      static $() {
        return ["GetPromptContextUsageResponse|2 unavailable_blob_count 13|3 tree #0", Nb];
      }
    }
    class MI extends qI {
      constructor(t) {
        super(), this.formattedConversation = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new MI().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new MI().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new MI().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(MI, t, r);
      }
      static $() {
        return ["CreateTranscriptOverviewRequest|1 formatted_conversation 9"];
      }
    }
    class $I extends qI {
      constructor(t) {
        super(), this.overview = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $I().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $I().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $I().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($I, t, r);
      }
      static $() {
        return ["CreateTranscriptOverviewResponse|1 overview 9"];
      }
    }
    class DI extends qI {
      constructor(t) {
        super(), this.customModelIds = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new DI().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new DI().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new DI().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(DI, t, r);
      }
      static $() {
        return ["GetUsableModelsRequest|1 custom_model_ids 9*"];
      }
    }
    class FI extends qI {
      constructor(t) {
        super(), this.models = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new FI().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new FI().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new FI().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(FI, t, r);
      }
      static $() {
        return ["GetUsableModelsResponse|1 models #0*", Yb];
      }
    }