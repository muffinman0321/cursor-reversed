class KT extends UT {
      constructor(t) {
        super(), this.numLinesInFileBeforeEdit = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new KT().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new KT().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new KT().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(KT, t, r);
      }
      static $() {
        return ["ToolResultError.EditFileError|1 num_lines_in_file_before_edit 5"];
      }
    }
    class jT extends UT {
      constructor(t) {
        super(), this.numLinesInFileBeforeEdit = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jT().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jT().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jT().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jT, t, r);
      }
      static $() {
        return ["ToolResultError.SearchReplaceError|1 num_lines_in_file_before_edit 5"];
      }
    }
    class VT extends UT {
      constructor(t) {
        super(), this.tool = AT.UNSPECIFIED, this.params = {
          case: void 0
        }, this.toolCallId = "", this.name = "", this.isStreaming = !1, this.isLastMessage = !1, this.internal = !1, this.rawArgs = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new VT().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new VT().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new VT().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(VT, t, r);
      }
      static $() {
        return ["ClientSideToolV2Call|1 tool #0|2 read_semsearch_files_params #1 params|5 ripgrep_search_params #2 params|8 read_file_params #3 params|12 list_dir_params #4 params|13 edit_file_params #5 params|16 file_search_params #6 params|17 semantic_search_full_params #7 params|19 delete_file_params #8 params|20 reapply_params #9 params|23 run_terminal_command_v2_params #10 params|24 fetch_rules_params #11 params|26 web_search_params #12 params|27 mcp_params #13 params|31 search_symbols_params #14 params|41 gotodef_params #15 params|32 background_composer_followup_params #16 params|33 knowledge_base_params #17 params|34 fetch_pull_request_params #18 params|35 deep_search_params #19 params|36 create_diagram_params #20 params|37 fix_lints_params #21 params|38 read_lints_params #22 params|42 task_params #23 params|43 await_task_params #24 params|44 todo_read_params #25 params|45 todo_write_params #26 params|50 edit_file_v2_params #27 params|52 list_dir_v2_params #28 params|53 read_file_v2_params #29 params|54 ripgrep_raw_search_params #30 params|55 glob_file_search_params #31 params|56 create_plan_params #32 params|57 list_mcp_resources_params #33 params|58 read_mcp_resource_params #34 params|59 read_project_params #35 params|60 update_project_params #36 params|61 task_v2_params #37 params|62 call_mcp_tool_params #38 params|63 apply_agent_diff_params #39 params|64 ask_question_params #40 params|65 switch_mode_params #41 params|66 computer_use_params #42 params|67 write_shell_stdin_params #43 params|68 record_screen_params #44 params|69 web_fetch_params #45 params|70 report_bugfix_results_params #46 params|71 mcp_auth_params #47 params|72 get_mcp_tools_params #48 params|73 connect_scm_params #49 params|3 tool_call_id 9|6 timeout_ms 1?|9 name 9|14 is_streaming 8|15 is_last_message 8|51 internal 8|10 raw_args 9|48 tool_index 13?|49 model_call_id 9?", AT, sE, Tx, kx, Bx, ax, yx, mE, pE, MT, xR, FT, OR, DR, tC, ZE, sC, aC, lC, hC, yC, SC, vC, TC, QC, tU, sU, ex, aU, dU, NC, hU, vU, KR, HR, EU, AU, UC, QR, $T, MU, zU, VU, np, wf, YU, tA, nA, XR, oA];
      }
    }
    class HT extends UT {
      constructor(t) {
        super(), this.tool = AT.UNSPECIFIED, this.result = {
          case: void 0
        }, this.toolCallId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new HT().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new HT().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new HT().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(HT, t, r);
      }
      static $() {
        return ["ClientSideToolV2Result|1 tool #0|2 read_semsearch_files_result #1 result|4 ripgrep_search_result #2 result|6 read_file_result #3 result|9 list_dir_result #4 result|10 edit_file_result #5 result|11 file_search_result #6 result|18 semantic_search_full_result #7 result|20 delete_file_result #8 result|21 reapply_result #9 result|24 run_terminal_command_v2_result #10 result|25 fetch_rules_result #11 result|27 web_search_result #12 result|28 mcp_result #13 result|32 search_symbols_result #14 result|33 background_composer_followup_result #15 result|34 knowledge_base_result #16 result|36 fetch_pull_request_result #17 result|37 deep_search_result #18 result|38 create_diagram_result #19 result|39 fix_lints_result #20 result|40 read_lints_result #21 result|41 gotodef_result #22 result|42 task_result #23 result|43 await_task_result #24 result|44 todo_read_result #25 result|45 todo_write_result #26 result|51 edit_file_v2_result #27 result|52 list_dir_v2_result #28 result|53 read_file_v2_result #29 result|54 ripgrep_raw_search_result #30 result|55 glob_file_search_result #31 result|56 create_plan_result #32 result|57 list_mcp_resources_result #33 result|58 read_mcp_resource_result #34 result|59 read_project_result #35 result|60 update_project_result #36 result|61 task_v2_result #37 result|62 call_mcp_tool_result #38 result|63 apply_agent_diff_result #39 result|64 ask_question_result #40 result|65 switch_mode_result #41 result|66 computer_use_result #42 result|67 generate_image_result #43 result|68 write_shell_stdin_result #44 result|69 record_screen_result #45 result|70 web_fetch_result #46 result|71 report_bugfix_results_result #47 result|72 ai_attribution_result #48 result|73 mcp_auth_result #49 result|74 get_mcp_tools_result #50 result|75 connect_scm_result #51 result|35 tool_call_id 9|8 error #52?|48 model_call_id 9?|49 tool_index 13?|50 attachments #53?", AT, cE, $x, Px, qx, ux, Jx, dE, hE, DT, CR, LT, NR, GR, rC, iC, uC, mC, gC, wC, BC, kC, rR, xC, YC, eU, iU, ix, uU, fU, MC, gU, kU, jR, WR, RU, OU, AC, YR, bd, FU, KU, HU, af, sp, Jf, XU, rA, th, sA, ZR, cA, zT, QT];
      }
    }
    class WT extends UT {
      constructor(t) {
        super(), this.rawMessage = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new WT().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new WT().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new WT().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(WT, t, r);
      }
      static $() {
        return ["NudgeMessage|1 raw_message 9"];
      }
    }
    class QT extends UT {
      constructor(t) {
        super(), this.originalTodos = [], this.updatedTodos = [], this.nudgeMessages = [], this.shouldShowTodoWriteReminder = !1, this.todoReminderType = YT.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new QT().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new QT().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new QT().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(QT, t, r);
      }
      static $() {
        return ["ToolResultAttachments|1 original_todos #0*|2 updated_todos #0*|3 nudge_messages #1*|4 should_show_todo_write_reminder 8|5 todo_reminder_type #2|6 discovery_budget_reminder #3?", rU, WT, YT, XT];
      }
    }
    var YT = (0, u.QT)(a.proto3, CT, "ToolResultAttachments.TodoReminderType", [[0, "UNSPECIFIED"], [1, "EVERY_10_TURNS"], [2, "AFTER_EDIT"]], 1);
    class XT extends UT {
      constructor(t) {
        super(), this.discoveryRoundsRemaining = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new XT().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new XT().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new XT().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(XT, t, r);
      }
      static $() {
        return ["ToolResultAttachments.DiscoveryBudgetReminder|1 discovery_rounds_remaining 5|2 discovery_effort 9?"];
      }
    }
    class ZT extends UT {
      constructor(t) {
        super(), this.tool = AT.UNSPECIFIED, this.toolCallId = "", this.name = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ZT().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ZT().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ZT().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ZT, t, r);
      }
      static $() {
        return ["StreamedBackPartialToolCall|1 tool #0|2 tool_call_id 9|3 name 9|4 tool_index 13?|5 model_call_id 9?", AT];
      }
    }
    class tx extends UT {
      constructor(t) {
        super(), this.tool = AT.UNSPECIFIED, this.toolCallId = "", this.params = {
          case: void 0
        }, this.name = "", this.rawArgs = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new tx().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new tx().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new tx().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(tx, t, r);
      }
      static $() {
        return ["StreamedBackToolCall|1 tool #0|2 tool_call_id 9|3 read_semsearch_files_stream #1 params|5 ripgrep_search_stream #2 params|7 read_file_stream #3 params|12 list_dir_stream #4 params|13 edit_file_stream #5 params|14 file_search_stream #6 params|19 semantic_search_full_stream #7 params|21 delete_file_stream #8 params|22 reapply_stream #9 params|25 run_terminal_command_v2_stream #10 params|26 fetch_rules_stream #11 params|28 web_search_stream #12 params|29 mcp_stream #13 params|33 search_symbols_stream #14 params|41 gotodef_stream #15 params|34 background_composer_followup_stream #16 params|35 knowledge_base_stream #17 params|36 fetch_pull_request_stream #18 params|37 deep_search_stream #19 params|38 create_diagram_stream #20 params|39 fix_lints_stream #21 params|40 read_lints_stream #22 params|42 task_stream #23 params|43 await_task_stream #24 params|44 todo_read_stream #25 params|45 todo_write_stream #26 params|52 edit_file_v2_stream #27 params|53 list_dir_v2_stream #28 params|54 read_file_v2_stream #29 params|55 ripgrep_raw_search_stream #30 params|56 glob_file_search_stream #31 params|57 create_plan_stream #32 params|58 list_mcp_resources_stream #33 params|59 read_mcp_resource_stream #34 params|60 read_project_stream #35 params|61 update_project_stream #36 params|62 task_v2_stream #37 params|63 call_mcp_tool_stream #38 params|64 ask_question_stream #39 params|65 switch_mode_stream #40 params|66 computer_use_stream #41 params|67 write_shell_stdin_stream #42 params|68 web_fetch_stream #43 params|69 report_bugfix_results_stream #44 params|70 mcp_auth_stream #45 params|71 connect_scm_stream #46 params|8 name 9|9 raw_args 9|10 error #47?|50 tool_index 13?|51 model_call_id 9?", AT, lE, nE, Ix, vx, _x, wx, fE, gE, GT, UR, AR, $R, zR, nC, IC, oC, cC, fC, _C, JC, bC, PC, CC, ZC, nU, oU, ox, mU, pU, WC, wU, xU, JU, BU, CU, NU, OC, SU, GU, jU, WU, QU, ZU, eA, iA, lA, zT];
      }
    }
    class rx extends UT {
      constructor(t) {
        super(), this.tool = AT.UNSPECIFIED, this.toolCallId = "", this.params = {
          case: void 0
        }, this.name = "", this.rawArgs = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rx().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rx().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rx().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rx, t, r);
      }
      static $() {
        return ["StreamedBackToolCallV2|1 tool #0|2 tool_call_id 9|3 read_semsearch_files_params #1 params|5 ripgrep_search_params #2 params|9 read_file_params #3 params|12 list_dir_params #4 params|13 edit_file_params #5 params|16 file_search_params #6 params|17 semantic_search_full_params #7 params|19 delete_file_params #8 params|20 reapply_params #9 params|23 run_terminal_command_v2_params #10 params|24 fetch_rules_params #11 params|26 web_search_params #12 params|27 mcp_params #13 params|31 search_symbols_params #14 params|41 gotodef_params #15 params|32 background_composer_followup_params #16 params|33 knowledge_base_params #17 params|34 fetch_pull_request_params #18 params|35 deep_search_params #19 params|36 create_diagram_params #20 params|37 fix_lints_params #21 params|38 read_lints_params #22 params|42 task_params #23 params|43 await_task_params #24 params|44 todo_read_params #25 params|45 todo_write_params #26 params|48 edit_file_v2_params #27 params|49 list_dir_v2_params #28 params|61 read_file_v2_params #29 params|62 ripgrep_raw_search_params #30 params|63 glob_file_search_params #31 params|64 create_plan_params #32 params|65 list_mcp_resources_params #33 params|66 read_mcp_resource_params #34 params|67 read_project_params #35 params|68 update_project_params #36 params|69 task_v2_params #37 params|70 call_mcp_tool_params #38 params|71 apply_agent_diff_params #39 params|72 ask_question_params #40 params|73 switch_mode_params #41 params|74 computer_use_params #42 params|75 write_shell_stdin_params #43 params|76 record_screen_params #44 params|77 web_fetch_params #45 params|78 report_bugfix_results_params #46 params|79 mcp_auth_params #47 params|80 get_mcp_tools_params #48 params|81 connect_scm_params #49 params|8 name 9|10 raw_args 9|11 error #50?|50 tool_index 13?|51 model_call_id 9?", AT, sE, Tx, kx, Bx, ax, yx, mE, pE, MT, xR, FT, OR, DR, tC, ZE, sC, aC, lC, hC, yC, SC, vC, TC, QC, tU, sU, ex, aU, dU, NC, hU, vU, KR, HR, EU, AU, UC, QR, $T, MU, zU, VU, np, wf, YU, tA, nA, XR, oA, zT];
      }
    }
    class ex extends UT {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.streamingEdit = {
          case: void 0
        }, this.shouldSendBackLinterErrors = !1, this.resultForModel = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ex().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ex().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ex().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ex, t, r);
      }
      static $() {
        return ["EditFileV2Params|1 relative_workspace_path 9|2 contents_after_edit 9?|3 waiting_for_file_contents 8?|4 text #0 streaming_edit|5 code #1 streaming_edit|6 should_send_back_linter_errors 8|7 diff #2?|8 result_for_model 9|9 streaming_content 9?|10 no_codeblock 8?|11 cloud_agent_edit 8?", nx, sx, cx];
      }
    }
    class nx extends UT {
      constructor(t) {
        super(), this.text = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new nx().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new nx().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new nx().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(nx, t, r);
      }
      static $() {
        return ["EditFileV2Params.StreamingEditText|1 text 9"];
      }
    }
    class sx extends UT {
      constructor(t) {
        super(), this.code = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new sx().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new sx().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new sx().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(sx, t, r);
      }
      static $() {
        return ["EditFileV2Params.StreamingEditCode|1 code 9"];
      }
    }
    class ix extends UT {
      constructor(t) {
        super(), this.fileWasCreated = !1, this.linterErrors = [], this.sentBackLinterErrors = !1, this.shouldAutoFixLints = !1, this.resultForModel = "", this.afterContentId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ix().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ix().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ix().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ix, t, r);
      }
      static $() {
        return ["EditFileV2Result|1 contents_before_edit 9?|9 eol_sequence 9?|11 detected_language 9?|2 file_was_created 8|3 diff #0?|4 rejected 8?|5 linter_errors #1*|6 sent_back_linter_errors 8|8 should_auto_fix_lints 8|7 human_review_v2 #2?|10 result_for_model 9|12 contents_after_edit 9?|13 before_content_id 9?|14 after_content_id 9", cx, hu, gx];
      }
    }
    class ox extends UT {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ox().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ox().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ox().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ox, t, r);
      }
      static $() {
        return ["EditFileV2Stream"];
      }
    }
    class ax extends UT {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.language = "", this.blocking = !1, this.contents = "", this.lineRanges = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ax().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ax().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ax().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ax, t, r);
      }
      static $() {
        return ["EditFileParams|1 relative_workspace_path 9|2 language 9|4 blocking 8|3 contents 9|5 instructions 9?|12 should_edit_file_fail_for_large_files 8?|6 old_string 9?|7 new_string 9?|8 allow_multiple_matches 8?|10 use_whitespace_insensitive_fallback 8?|11 use_did_you_mean_fuzzy_match 8?|16 gracefully_handle_recoverable_errors 8?|9 line_ranges #0*|13 notebook_cell_idx 5?|14 is_new_cell 8?|15 cell_language 9?|17 edit_category 9?|18 should_eagerly_process_lints 8?", ja];
      }
    }
    class ux extends UT {
      constructor(t) {
        super(), this.isApplied = !1, this.applyFailed = !1, this.linterErrors = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ux().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ux().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ux().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ux, t, r);
      }
      static $() {
        return ["EditFileResult|1 diff #0|2 is_applied 8|3 apply_failed 8|4 linter_errors #1*|5 rejected 8?|6 num_matches 5?|7 whitespace_insensitive_fallback_found_match 8?|8 no_match_found_in_line_ranges 8?|11 recoverable_error #2?|9 num_lines_in_file 5?|10 is_subagent_edit 8?|12 diff_became_no_op_due_to_on_save_fixes 8?|13 human_review #3?|14 human_feedback #4?|15 should_eagerly_process_lints 8?|16 human_review_v2 #5?|17 were_all_new_linter_errors_resolved_by_this_edit 8?", cx, hu, dx, px, hx, gx];
      }
    }
    class cx extends UT {
      constructor(t) {
        super(), this.chunks = [], this.editor = lx.UNSPECIFIED, this.hitTimeout = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cx().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cx().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cx().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cx, t, r);
      }
      static $() {
        return ["EditFileResult.FileDiff|1 chunks #0*|2 editor #1|3 hit_timeout 8", mx, lx];
      }
    }
    var lx = (0, u.QT)(a.proto3, CT, "EditFileResult.FileDiff.Editor", [[0, "UNSPECIFIED"], [1, "AI"], [2, "HUMAN"]], 1);
    class mx extends UT {
      constructor(t) {
        super(), this.diffString = "", this.oldStart = 0, this.newStart = 0, this.oldLines = 0, this.newLines = 0, this.linesRemoved = 0, this.linesAdded = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mx().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mx().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mx().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mx, t, r);
      }
      static $() {
        return ["EditFileResult.FileDiff.ChunkDiff|1 diff_string 9|2 old_start 5|3 new_start 5|4 old_lines 5|5 new_lines 5|6 lines_removed 5|7 lines_added 5"];
      }
    }
    class dx extends UT {
      constructor(t) {
        super(), this.errorType = fx.UNSPECIFIED, this.modelMessage = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dx().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dx().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dx().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dx, t, r);
      }
      static $() {
        return ["EditFileResult.RecoverableError|1 error_type #0|2 model_message 9", fx];
      }
    }
    var fx = (0, u.QT)(a.proto3, CT, "EditFileResult.RecoverableError.RecoverableErrorType", [[0, "UNSPECIFIED"], [1, "SEARCH_STRING_NOT_FOUND"], [2, "AMBIGUOUS_SEARCH_STRING"]], 1);
    class px extends UT {
      constructor(t) {
        super(), this.isEditAccepted = !1, this.textResult = "", this.stopAndGetNewUserInput = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new px().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new px().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new px().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(px, t, r);
      }
      static $() {
        return ["EditFileResult.EditFileHumanReview|1 is_edit_accepted 8|2 text_result 9|3 stop_and_get_new_user_input 8"];
      }
    }
    class hx extends UT {
      constructor(t) {
        super(), this.selectedOption = "", this.feedbackText = "", this.submitFeedbackAsNewMessage = !1, this.bubbleId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hx().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hx().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hx().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hx, t, r);
      }
      static $() {
        return ["EditFileResult.HumanFeedback|1 selected_option 9|2 feedback_text 9|3 submit_feedback_as_new_message 8|4 bubble_id 9"];
      }
    }
    class gx extends UT {
      constructor(t) {
        super(), this.selectedOption = "", this.feedbackText = "", this.submitFeedbackAsNewMessage = !1, this.bubbleId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gx().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gx().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gx().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gx, t, r);
      }
      static $() {
        return ["HumanReview|1 selected_option 9|2 feedback_text 9|3 submit_feedback_as_new_message 8|4 bubble_id 9"];
      }
    }
    class _x extends UT {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _x().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _x().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _x().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_x, t, r);
      }
      static $() {
        return ["EditFileStream"];
      }
    }
    class yx extends UT {
      constructor(t) {
        super(), this.query = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new yx().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new yx().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new yx().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(yx, t, r);
      }
      static $() {
        return ["ToolCallFileSearchParams|1 query 9"];
      }
    }
    class wx extends UT {
      constructor(t) {
        super(), this.query = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wx().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wx().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wx().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wx, t, r);
      }
      static $() {
        return ["ToolCallFileSearchStream|1 query 9"];
      }
    }
    class Jx extends UT {
      constructor(t) {
        super(), this.files = [], this.numResults = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Jx().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Jx().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Jx().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Jx, t, r);
      }
      static $() {
        return ["ToolCallFileSearchResult|1 files #0*|2 limit_hit 8?|3 num_results 5", Sx];
      }
    }
    class Sx extends UT {
      constructor(t) {
        super(), this.uri = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Sx().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Sx().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Sx().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Sx, t, r);
      }
      static $() {
        return ["ToolCallFileSearchResult.File|1 uri 9"];
      }
    }
    class Bx extends UT {
      constructor(t) {
        super(), this.directoryPath = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Bx().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Bx().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Bx().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Bx, t, r);
      }
      static $() {
        return ["ListDirParams|1 directory_path 9"];
      }
    }
    class qx extends UT {
      constructor(t) {
        super(), this.files = [], this.directoryRelativeWorkspacePath = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qx().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qx().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qx().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qx, t, r);
      }
      static $() {
        return ["ListDirResult|1 files #0*|2 directory_relative_workspace_path 9", bx];
      }
    }
    class bx extends UT {
      constructor(t) {
        super(), this.name = "", this.isDirectory = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bx().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bx().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bx().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bx, t, r);
      }
      static $() {
        return ["ListDirResult.File|1 name 9|2 is_directory 8|3 size 3?|4 last_modified #0?|5 num_children 5?|6 num_lines 5?", a.Timestamp];
      }
    }
    class vx extends UT {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vx().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vx().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vx().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vx, t, r);
      }
      static $() {
        return ["ListDirStream"];
      }
    }
    class kx extends UT {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.readEntireFile = !1, this.fileIsAllowedToBeReadEntirely = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new kx().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new kx().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new kx().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(kx, t, r);
      }
      static $() {
        return ["ReadFileParams|1 relative_workspace_path 9|2 read_entire_file 8|3 start_line_one_indexed 5?|4 end_line_one_indexed_inclusive 5?|5 file_is_allowed_to_be_read_entirely 8|6 max_lines 5?|7 max_chars 5?|8 min_lines 5?"];
      }
    }
    class Px extends UT {
      constructor(t) {
        super(), this.contents = "", this.didDowngradeToLineRange = !1, this.didShortenLineRange = !1, this.didSetDefaultLineRange = !1, this.relativeWorkspacePath = "", this.didShortenCharRange = !1, this.matchingCursorRules = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Px().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Px().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Px().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Px, t, r);
      }
      static $() {
        return ["ReadFileResult|1 contents 9|2 did_downgrade_to_line_range 8|3 did_shorten_line_range 8|4 did_set_default_line_range 8|5 full_file_contents 9?|6 outline 9?|7 start_line_one_indexed 5?|8 end_line_one_indexed_inclusive 5?|9 relative_workspace_path 9|10 did_shorten_char_range 8|11 read_full_file 8?|12 total_lines 5?|13 matching_cursor_rules #0*|14 file_git_context #1", yu, Xa];
      }
    }
    class Ix extends UT {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ix().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ix().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ix().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ix, t, r);
      }
      static $() {
        return ["ReadFileStream"];
      }
    }
    class Tx extends UT {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Tx().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Tx().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Tx().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Tx, t, r);
      }
      static $() {
        return ["RipgrepSearchParams|1 options #0|2 pattern_info #1", Rx, xx];
      }
    }
    class xx extends UT {
      constructor(t) {
        super(), this.pattern = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xx().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xx().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xx().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xx, t, r);
      }
      static $() {
        return ["RipgrepSearchParams.IPatternInfoProto|1 pattern 9|2 is_reg_exp 8?|3 is_word_match 8?|4 word_separators 9?|5 is_multiline 8?|6 is_unicode 8?|7 is_case_sensitive 8?|8 notebook_info #0|9 pattern_was_escaped 8?", Ex];
      }
    }
    class Ex extends UT {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ex().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ex().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ex().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ex, t, r);
      }
      static $() {
        return ["RipgrepSearchParams.IPatternInfoProto.INotebookPatternInfoProto|1 is_in_notebook_markdown_input 8?|2 is_in_notebook_markdown_preview 8?|3 is_in_notebook_cell_input 8?|4 is_in_notebook_cell_output 8?"];
      }
    }
    class Rx extends UT {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Rx().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Rx().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Rx().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Rx, t, r);
      }
      static $() {
        return ["RipgrepSearchParams.ITextQueryBuilderOptionsProto|1 preview_options #0|2 file_encoding 9?|3 surrounding_context 5?|4 is_smart_case 8?|5 notebook_search_config #1|6 exclude_pattern #2|7 include_pattern #3|8 expand_patterns 8?|9 max_results 5?|10 max_file_size 5?|11 disregard_ignore_files 8?|12 disregard_global_ignore_files 8?|13 disregard_parent_ignore_files 8?|14 disregard_exclude_settings 8?|15 disregard_search_exclude_settings 8?|16 ignore_symlinks 8?|17 only_open_editors 8?|18 only_file_scheme 8?|19 reason 9?|20 extra_file_resources #4", Nx, Mx, Ux, Ox, Cx];
      }
    }
    class Cx extends UT {
      constructor(t) {
        super(), this.extraFileResources = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Cx().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Cx().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Cx().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Cx, t, r);
      }
      static $() {
        return ["RipgrepSearchParams.ITextQueryBuilderOptionsProto.ExtraFileResourcesProto|1 extra_file_resources 9*"];
      }
    }
    class Ux extends UT {
      constructor(t) {
        super(), this.excludePattern = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ux().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ux().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ux().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ux, t, r);
      }
      static $() {
        return ["RipgrepSearchParams.ITextQueryBuilderOptionsProto.ExcludePatternProto|1 exclude_pattern #0*", Ax];
      }
    }