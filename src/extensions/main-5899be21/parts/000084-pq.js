class pq extends DB {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pq().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pq().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pq().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pq, t, r);
      }
      static $() {
        return ["SetActiveBranchToolCall|1 args #0|2 result #1", lq, fq];
      }
    }
    class hq extends DB {
      constructor(t) {
        super(), this.tool = {
          case: void 0
        }, this.hookAdditionalContexts = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hq().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hq().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hq().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hq, t, r);
      }
      static $() {
        return ["ToolCall|1 shell_tool_call #0 tool|3 delete_tool_call #1 tool|4 glob_tool_call #2 tool|5 grep_tool_call #3 tool|8 read_tool_call #4 tool|9 update_todos_tool_call #5 tool|10 read_todos_tool_call #6 tool|12 edit_tool_call #7 tool|13 ls_tool_call #8 tool|14 read_lints_tool_call #9 tool|15 mcp_tool_call #10 tool|16 sem_search_tool_call #11 tool|17 create_plan_tool_call #12 tool|18 web_search_tool_call #13 tool|19 task_tool_call #14 tool|20 list_mcp_resources_tool_call #15 tool|21 read_mcp_resource_tool_call #16 tool|22 apply_agent_diff_tool_call #17 tool|23 ask_question_tool_call #18 tool|24 fetch_tool_call #19 tool|25 switch_mode_tool_call #20 tool|28 generate_image_tool_call #21 tool|29 record_screen_tool_call #22 tool|30 computer_use_tool_call #23 tool|31 write_shell_stdin_tool_call #24 tool|32 reflect_tool_call #25 tool|33 setup_vm_environment_tool_call #26 tool|34 truncated_tool_call #27 tool|35 start_grind_execution_tool_call #28 tool|36 start_grind_planning_tool_call #29 tool|37 web_fetch_tool_call #30 tool|38 report_bugfix_results_tool_call #31 tool|39 ai_attribution_tool_call #32 tool|40 pr_management_tool_call #33 tool|41 mcp_auth_tool_call #34 tool|42 await_tool_call #35 tool|43 blame_by_file_path_tool_call #36 tool|44 get_mcp_tools_tool_call #37 tool|45 report_bug_tool_call #38 tool|46 set_active_branch_tool_call #39 tool|48 communicate_update_tool_call #40 tool|49 send_final_summary_tool_call #41 tool|51 replace_env_tool_call #42 tool|52 edit_pr_labels_tool_call #43 tool|53 record_ci_investigation_findings_tool_call #44 tool|55 send_message_tool_call #45 tool|56 fetch_cloud_agent_data_tool_call #46 tool|58 send_to_user_tool_call #47 tool|61 pi_read_tool_call #48 tool|62 pi_bash_tool_call #49 tool|63 pi_edit_tool_call #50 tool|64 pi_write_tool_call #51 tool|65 pi_grep_tool_call #52 tool|66 pi_find_tool_call #53 tool|67 pi_ls_tool_call #54 tool|68 connect_scm_tool_call #55 tool|69 search_conversations_tool_call #56 tool|70 create_goal_tool_call #57 tool|71 update_goal_tool_call #58 tool|73 get_agent_status_tool_call #59 tool|74 send_to_agent_tool_call #60 tool|75 read_agent_transcript_tool_call #61 tool|76 create_agent_tool_call #62 tool|77 stop_agent_tool_call #63 tool|79 write_canvas_tool_call #64 tool|80 read_canvas_tool_call #65 tool|81 generate_video_tool_call #66 tool|82 x_search_tool_call #67 tool|83 get_origin_pr_code_tour_tool_call #68 tool|84 update_origin_pr_code_tour_tool_call #69 tool|85 list_tracked_tasks_tool_call #70 tool|86 create_tracked_tasks_tool_call #71 tool|87 update_tracked_tasks_tool_call #72 tool|88 delete_tracked_tasks_tool_call #73 tool|89 update_tracked_task_statuses_tool_call #74 tool|54 hook_additional_contexts #75*|57 tool_call_id 9?|59 started_at_ms 4?|60 completed_at_ms 4?", vs, Ds, js, oi, _i, Pi, Ri, ji, oo, Jo, Ba, Km, Ym, dd, uq, yd, wd, Bd, xd, jd, Zd, lf, kf, Yf, up, pp, wp, Jq, vp, Ep, Mp, Yp, nh, qh, Eh, Gh, Wh, rg, ag, pq, fg, wg, Tg, Og, zg, Xg, s_, l_, p_, J_, P_, U_, F_, V_, Z_, hy, xy, My, Ly, Yy, sw, cw, pw, ww, _J, BJ, IJ, OJ, GJ, YJ, Rw, $w, Hw, Zw, iJ, Fn];
      }
    }
    class gq extends DB {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gq().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gq().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gq().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gq, t, r);
      }
      static $() {
        return ["TruncatedToolCallArgs"];
      }
    }
    class _q extends DB {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _q().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _q().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _q().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_q, t, r);
      }
      static $() {
        return ["TruncatedToolCallSuccess"];
      }
    }
    class yq extends DB {
      constructor(t) {
        super(), this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new yq().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new yq().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new yq().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(yq, t, r);
      }
      static $() {
        return ["TruncatedToolCallError|1 error 9"];
      }
    }
    class wq extends DB {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wq().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wq().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wq().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wq, t, r);
      }
      static $() {
        return ["TruncatedToolCallResult|1 success #0 result|2 error #1 result", _q, yq];
      }
    }
    class Jq extends DB {
      constructor(t) {
        super(), this.originalStepBlobId = new Uint8Array(0), this.originalStepSizeBytes = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Jq().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Jq().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Jq().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Jq, t, r);
      }
      static $() {
        return ["TruncatedToolCall|1 original_step_blob_id 12|2 args #0|3 result #1|4 original_step_size_bytes 13|5 preview #2", gq, wq, hq];
      }
    }
    class Sq extends DB {
      constructor(t) {
        super(), this.delta = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Sq().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Sq().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Sq().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Sq, t, r);
      }
      static $() {
        return ["ToolCallDelta|1 shell_tool_call_delta #0 delta|2 task_tool_call_delta #1 delta|3 edit_tool_call_delta #2 delta|4 replace_env_tool_call_delta #3 delta", Is, cq, Vi, xg];
      }
    }
    class Bq extends DB {
      constructor(t) {
        super(), this.message = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Bq().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Bq().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Bq().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Bq, t, r);
      }
      static $() {
        return ["ConversationStep|1 assistant_message #0 message|2 tool_call #1 message|3 thinking_message #2 message", Pb, hq, Ib];
      }
    }
    class qq extends DB {
      constructor(t) {
        super(), this.action = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qq().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qq().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qq().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qq, t, r);
      }
      static $() {
        return ["ConversationAction|1 user_message_action #0 action|2 resume_action #1 action|3 cancel_action #2 action|4 summarize_action #3 action|5 shell_command_action #4 action|6 start_plan_action #5 action|7 execute_plan_action #6 action|8 async_ask_question_completion_action #7 action|10 cancel_subagent_action #8 action|12 background_task_completion_action #9 action|13 background_shell_action #10 action|14 background_subagent_action #11 action|16 subscription_notification_action #12 action|18 goal_continuation_action #13 action|19 inject_context_action #14 action|11 triggering_auth_id 9?|15 triggering_user_info #15?|17 request_context_parts #16?", jq, lb, cb, db, fb, pb, hb, mb, Iq, vq, Tq, xq, Vq, Hq, Wq, bq, kS];
      }
    }
    class bq extends DB {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bq().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bq().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bq().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bq, t, r);
      }
      static $() {
        return ["TriggeringUserInfo|1 auth_id 9?|2 user_id 5?"];
      }
    }
    class vq extends DB {
      constructor(t) {
        super(), this.completions = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vq().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vq().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vq().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vq, t, r);
      }
      static $() {
        return ["BackgroundTaskCompletionAction|1 completions #0*|2 system_reminder 9?|3 request_context #1", kq, vS];
      }
    }
    class kq extends DB {
      constructor(t) {
        super(), this.taskId = "", this.kind = LB.UNSPECIFIED, this.status = GB.UNSPECIFIED, this.title = "", this.reason = mn.UNSPECIFIED, this.notificationContext = zB.UNSPECIFIED, this.recordOnly = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new kq().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new kq().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new kq().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(kq, t, r);
      }
      static $() {
        return ["BackgroundTaskCompletion|1 task_id 9|2 kind #0|3 status #1|4 title 9|5 detail 9?|6 output_path 9?|7 thread_id 9?|8 reason #2|9 subagent_id 9?|10 tool_call_id 9?|11 notification_context #3|12 completed_at_ms 4?|13 record_only 8", LB, GB, mn, zB];
      }
    }
    class Pq extends DB {
      constructor(t) {
        super(), this.parentToolCallId = "", this.environment = cn.UNSPECIFIED, this.status = KB.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Pq().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Pq().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Pq().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Pq, t, r);
      }
      static $() {
        return ["SubagentRunState|1 parent_tool_call_id 9|2 subagent_id 9?|3 environment #0|4 status #1|5 title 9?|6 detail 9?|7 transcript_path 9?|8 output_path 9?|9 completed_timestamp_ms 4?|10 completion_reason #2?", cn, KB, mn];
      }
    }
    class Iq extends DB {
      constructor(t) {
        super(), this.subagentId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Iq().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Iq().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Iq().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Iq, t, r);
      }
      static $() {
        return ["CancelSubagentAction|1 subagent_id 9"];
      }
    }
    class Tq extends DB {
      constructor(t) {
        super(), this.toolCallId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Tq().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Tq().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Tq().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Tq, t, r);
      }
      static $() {
        return ["BackgroundShellAction|1 tool_call_id 9"];
      }
    }
    class xq extends DB {
      constructor(t) {
        super(), this.toolCallId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xq().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xq().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xq().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xq, t, r);
      }
      static $() {
        return ["BackgroundSubagentAction|1 tool_call_id 9"];
      }
    }
    class Eq extends DB {
      constructor(t) {
        super(), this.toolCallId = "", this.resolution = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Eq().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Eq().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Eq().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Eq, t, r);
      }
      static $() {
        return ["InterruptedPendingToolCallResolution|1 tool_call_id 9|2 shell_result #0 resolution|3 task_result #1 resolution", as, aq];
      }
    }
    class Rq extends DB {
      constructor(t) {
        super(), this.resolutions = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Rq().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Rq().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Rq().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Rq, t, r);
      }
      static $() {
        return ["InterruptedPendingToolCallResolutions|1 resolutions #0*", Eq];
      }
    }
    class Cq extends DB {
      constructor(t) {
        super(), this.messages = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Cq().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Cq().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Cq().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Cq, t, r);
      }
      static $() {
        return ["ConversationHistory|1 messages #0*|2 replace_user_info 8?", Uq];
      }
    }
    class Uq extends DB {
      constructor(t) {
        super(), this.message = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Uq().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Uq().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Uq().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Uq, t, r);
      }
      static $() {
        return ["ConversationHistoryMessage|1 user #0 message|2 assistant #1 message|3 tool #2 message", Aq, $q, zq];
      }
    }
    class Aq extends DB {
      constructor(t) {
        super(), this.content = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Aq().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Aq().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Aq().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Aq, t, r);
      }
      static $() {
        return ["ConversationHistoryUserMessage|1 content #0*", Oq];
      }
    }
    class Oq extends DB {
      constructor(t) {
        super(), this.content = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Oq().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Oq().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Oq().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Oq, t, r);
      }
      static $() {
        return ["ConversationHistoryUserContent|1 text #0 content|2 image #1 content", Nq, Mq];
      }
    }
    class Nq extends DB {
      constructor(t) {
        super(), this.text = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Nq().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Nq().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Nq().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Nq, t, r);
      }
      static $() {
        return ["ConversationHistoryTextContent|1 text 9"];
      }
    }
    class Mq extends DB {
      constructor(t) {
        super(), this.data = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Mq().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Mq().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Mq().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Mq, t, r);
      }
      static $() {
        return ["ConversationHistoryImageContent|1 data 9|2 mime_type 9?"];
      }
    }
    class $q extends DB {
      constructor(t) {
        super(), this.content = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $q().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $q().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $q().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($q, t, r);
      }
      static $() {
        return ["ConversationHistoryAssistantMessage|1 content #0*", Dq];
      }
    }
    class Dq extends DB {
      constructor(t) {
        super(), this.content = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Dq().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Dq().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Dq().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Dq, t, r);
      }
      static $() {
        return ["ConversationHistoryAssistantContent|1 text #0 content|2 reasoning #1 content|3 redacted_reasoning #2 content|4 tool_call #3 content", Nq, Fq, Lq, Gq];
      }
    }
    class Fq extends DB {
      constructor(t) {
        super(), this.text = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Fq().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Fq().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Fq().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Fq, t, r);
      }
      static $() {
        return ["ConversationHistoryReasoningContent|1 text 9|2 signature 9?"];
      }
    }
    class Lq extends DB {
      constructor(t) {
        super(), this.data = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Lq().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Lq().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Lq().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Lq, t, r);
      }
      static $() {
        return ["ConversationHistoryRedactedReasoningContent|1 data 9"];
      }
    }
    class Gq extends DB {
      constructor(t) {
        super(), this.toolCallId = "", this.toolName = "", this.argsJson = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Gq().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Gq().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Gq().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Gq, t, r);
      }
      static $() {
        return ["ConversationHistoryToolCall|1 tool_call_id 9|2 tool_name 9|3 args_json 9"];
      }
    }
    class zq extends DB {
      constructor(t) {
        super(), this.toolCallId = "", this.toolName = "", this.content = [], this.hookAdditionalContexts = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zq().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zq().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zq().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zq, t, r);
      }
      static $() {
        return ["ConversationHistoryToolMessage|1 tool_call_id 9|2 tool_name 9|3 content #0*|4 is_error 8?|5 hook_additional_contexts #1*", Kq, Fn];
      }
    }
    class Kq extends DB {
      constructor(t) {
        super(), this.content = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Kq().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Kq().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Kq().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Kq, t, r);
      }
      static $() {
        return ["ConversationHistoryToolResultContent|1 text #0 content|2 image #1 content", Nq, Mq];
      }
    }
    class jq extends DB {
      constructor(t) {
        super(), this.prependUserMessages = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jq().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jq().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jq().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jq, t, r);
      }
      static $() {
        return ["UserMessageAction|1 user_message #0|2 request_context #1|3 send_to_interaction_listener 8?|4 prepend_user_messages #0*|6 interrupted_pending_tool_call_resolutions #2?|7 conversation_history #3?|8 trailing_conversation_history #3?", qb, vS, Rq, Cq];
      }
    }
    class Vq extends DB {
      constructor(t) {
        super(), this.notifications = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Vq().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Vq().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Vq().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Vq, t, r);
      }
      static $() {
        return ["SubscriptionNotificationAction|1 notifications #0*|2 request_context #1|3 send_to_interaction_listener 8?", qb, vS];
      }
    }
    class Hq extends DB {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Hq().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Hq().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Hq().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Hq, t, r);
      }
      static $() {
        return ["GoalContinuationAction"];
      }
    }
    class Wq extends DB {
      constructor(t) {
        super(), this.injectionId = "", this.expectedRunId = "", this.payload = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Wq().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Wq().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Wq().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Wq, t, r);
      }
      static $() {
        return ["InjectContextAction|1 injection_id 9|2 expected_run_id 9|3 user_context #0 payload|4 system_context #1 payload", Qq, Yq];
      }
    }
    class Qq extends DB {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Qq().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Qq().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Qq().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Qq, t, r);
      }
      static $() {
        return ["UserContextInjection|1 user_message #0|2 request_context #1", qb, vS];
      }
    }
    class Yq extends DB {
      constructor(t) {
        super(), this.producer = "", this.content = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Yq().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Yq().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Yq().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Yq, t, r);
      }
      static $() {
        return ["SystemContextInjection|1 producer 9|2 content 9"];
      }
    }
    class Xq extends DB {
      constructor(t) {
        super(), this.state = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Xq().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Xq().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Xq().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Xq, t, r);
      }
      static $() {
        return ["ContextInjectionState|1 queued #0 state|2 delivered #1 state|3 queued_for_next_turn #2 state|4 cancelled #3 state|5 rejected #4 state", Zq, tb, rb, eb, nb];
      }
    }
    class Zq extends DB {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Zq().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Zq().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Zq().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Zq, t, r);
      }
      static $() {
        return ["ContextInjectionQueued"];
      }
    }
    class tb extends DB {
      constructor(t) {
        super(), this.step = 0, this.deliveryBatchId = "", this.deliveredAtMs = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new tb().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new tb().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new tb().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(tb, t, r);
      }
      static $() {
        return ["ContextInjectionDelivered|1 step 5|2 delivery_batch_id 9|3 delivered_at_ms 3"];
      }
    }
    class rb extends DB {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rb().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rb().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rb().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rb, t, r);
      }
      static $() {
        return ["ContextInjectionQueuedForNextTurn"];
      }
    }
    class eb extends DB {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new eb().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new eb().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new eb().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(eb, t, r);
      }
      static $() {
        return ["ContextInjectionCancelled"];
      }
    }
    class nb extends DB {
      constructor(t) {
        super(), this.reason = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new nb().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new nb().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new nb().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(nb, t, r);
      }
      static $() {
        return ["ContextInjectionRejected|1 reason 9"];
      }
    }
    class sb extends DB {
      constructor(t) {
        super(), this.id = "", this.label = "", this.source = jB.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new sb().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new sb().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new sb().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(sb, t, r);
      }
      static $() {
        return ["SubmittedCustomMode|1 id 9|2 label 9|5 source #0|6 source_path 9?|7 source_hash 9?|10 managed_skill_id 9?|11 plugin_id 9?|12 plugin_snapshot_token 9?", jB];
      }
    }
    class ib extends DB {
      constructor(t) {
        super(), this.id = "", this.label = "", this.source = jB.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ib().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ib().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ib().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ib, t, r);
      }
      static $() {
        return ["CustomModeDescriptor|1 id 9|2 label 9|3 description 9?|4 icon 9?|5 color 9?|6 source #0|7 source_path 9?|8 source_hash 9?|9 managed_skill_id 9?|10 plugin_id 9?|11 plugin_snapshot_token 9?", jB];
      }
    }
    class ob extends DB {
      constructor(t) {
        super(), this.id = "", this.label = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ob().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ob().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ob().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ob, t, r);
      }
      static $() {
        return ["SubmittedExitedCustomMode|1 id 9|2 label 9"];
      }
    }
    class ab extends DB {
      constructor(t) {
        super(), this.nextMode = FB.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ab().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ab().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ab().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ab, t, r);
      }
      static $() {
        return ["CustomModeExitIntent|1 next_mode #0|2 exited_mode #1", FB, ob];
      }
    }
    class ub extends DB {
      constructor(t) {
        super(), this.intent = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ub().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ub().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ub().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ub, t, r);
      }
      static $() {
        return ["CustomModeIntent|1 enter #0 intent|2 exit #1 intent", sb, ab];
      }
    }
    class cb extends DB {
      constructor(t) {
        super(), this.reason = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cb().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cb().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cb().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cb, t, r);
      }
      static $() {
        return ["CancelAction|1 reason 9|3 interrupted_pending_tool_call_resolutions #0?", Rq];
      }
    }
    class lb extends DB {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lb().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lb().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lb().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lb, t, r);
      }
      static $() {
        return ["ResumeAction|2 request_context #0", vS];
      }
    }
    class mb extends DB {
      constructor(t) {
        super(), this.originalToolCallId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mb().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mb().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mb().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mb, t, r);
      }
      static $() {
        return ["AsyncAskQuestionCompletionAction|1 original_tool_call_id 9|2 original_args #0|3 result #1|4 request_context #2", Ed, Ad, vS];
      }
    }
    class db extends DB {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new db().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new db().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new db().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(db, t, r);
      }
      static $() {
        return ["SummarizeAction"];
      }
    }
    class fb extends DB {
      constructor(t) {
        super(), this.execId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fb().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fb().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fb().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fb, t, r);
      }
      static $() {
        return ["ShellCommandAction|1 shell_command #0|2 exec_id 9", Tb];
      }
    }