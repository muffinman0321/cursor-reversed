class PD extends i$ {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new PD().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new PD().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new PD().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(PD, t, r);
      }
      static $() {
        return ["BugBotLinterEvent.Started"];
      }
    }
    class ID extends i$ {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ID().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ID().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ID().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ID, t, r);
      }
      static $() {
        return ["BugBotLinterEvent.LintGenerated|1 bug_report #0", PM];
      }
    }
    class TD extends i$ {
      constructor(t) {
        super(), this.bugReportId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new TD().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new TD().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new TD().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(TD, t, r);
      }
      static $() {
        return ["BugBotLinterEvent.LintDismissed|1 bug_report_id 9"];
      }
    }
    class xD extends i$ {
      constructor(t) {
        super(), this.bugReportId = "", this.feedback = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xD().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xD().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xD().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xD, t, r);
      }
      static $() {
        return ["BugBotLinterEvent.UserFeedback|1 bug_report_id 9|2 feedback 9"];
      }
    }
    class ED extends i$ {
      constructor(t) {
        super(), this.bugReportId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ED().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ED().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ED().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ED, t, r);
      }
      static $() {
        return ["BugBotLinterEvent.ViewedReport|1 bug_report_id 9"];
      }
    }
    class RD extends i$ {
      constructor(t) {
        super(), this.bugReportId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new RD().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new RD().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new RD().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(RD, t, r);
      }
      static $() {
        return ["BugBotLinterEvent.UnviewedReport|1 bug_report_id 9"];
      }
    }
    class CD extends i$ {
      constructor(t) {
        super(), this.heuristic = UD.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new CD().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new CD().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new CD().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(CD, t, r);
      }
      static $() {
        return ["BugBotLinterEvent.NotShownBecauseHeuristic|1 heuristic #0", UD];
      }
    }
    var UD = (0, u.QT)(a.proto3, s$, "BugBotLinterEvent.NotShownBecauseHeuristic.Heuristic", [[0, "UNSPECIFIED"], [1, "LINT_OVERLAP"], [2, "LINES_MISMATCH"]], 1);
    class AD extends i$ {
      constructor(t) {
        super(), this.requestId = "", this.eventType = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new AD().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new AD().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new AD().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(AD, t, r);
      }
      static $() {
        return ["BugBotEvent|1 request_id 9|2 started #0 event_type|3 reports_generated #1 event_type|4 pressed_fix_in_composer #2 event_type|5 pressed_open_in_editor #3 event_type|6 viewed_report #4 event_type|7 user_feedback #5 event_type|8 pressed_add_to_chat #6 event_type|9 background_interval_started #7 event_type|10 background_interval_ended #8 event_type|11 background_interval_interrupted #9 event_type|12 background_interval_errored #10 event_type", ND, MD, $D, FD, LD, zD, DD, KD, jD, VD, HD];
      }
    }
    var OD = (0, u.QT)(a.proto3, s$, "BugBotEvent.BackgroundIntervalInterruptedReason", [[0, "UNSPECIFIED"], [1, "DISABLED"], [2, "TOO_RECENT"], [3, "UNVIEWED_BUG_REPORTS"], [4, "NOT_IN_GIT_REPO"], [5, "DEFAULT_BRANCH_IS_NOT_CURRENT_BRANCH"], [6, "NO_GIT_USER"], [7, "NO_LAST_COMMIT"], [8, "LAST_COMMIT_NOT_MADE_BY_USER"], [9, "LAST_COMMIT_TOO_OLD"], [10, "DIFF_TOO_LONG"], [11, "DIFF_TOO_SHORT"], [12, "TELEMETRY_UNHEALTHY"]], 1);
    class ND extends i$ {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ND().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ND().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ND().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ND, t, r);
      }
      static $() {
        return ["BugBotEvent.Started"];
      }
    }
    class MD extends i$ {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new MD().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new MD().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new MD().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(MD, t, r);
      }
      static $() {
        return ["BugBotEvent.ReportsGenerated|1 bug_reports #0", IM];
      }
    }
    class $D extends i$ {
      constructor(t) {
        super(), this.bugReportId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $D().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $D().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $D().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($D, t, r);
      }
      static $() {
        return ["BugBotEvent.PressedFixInComposer|1 bug_report_id 9"];
      }
    }
    class DD extends i$ {
      constructor(t) {
        super(), this.bugReportId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new DD().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new DD().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new DD().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(DD, t, r);
      }
      static $() {
        return ["BugBotEvent.PressedAddToChat|1 bug_report_id 9"];
      }
    }
    class FD extends i$ {
      constructor(t) {
        super(), this.bugReportId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new FD().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new FD().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new FD().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(FD, t, r);
      }
      static $() {
        return ["BugBotEvent.PressedOpenInEditor|1 bug_location #0|2 bug_report_id 9", kM];
      }
    }
    class LD extends i$ {
      constructor(t) {
        super(), this.secondsViewed = 0, this.reportViews = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new LD().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new LD().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new LD().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(LD, t, r);
      }
      static $() {
        return ["BugBotEvent.ViewedReport|1 seconds_viewed 5|2 report_views #0*", GD];
      }
    }
    class GD extends i$ {
      constructor(t) {
        super(), this.bugReportId = "", this.viewPercentage = 0, this.textPercentage = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new GD().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new GD().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new GD().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(GD, t, r);
      }
      static $() {
        return ["BugBotEvent.ViewedReport.ReportView|1 bug_report_id 9|2 view_percentage 1|3 text_percentage 1"];
      }
    }
    class zD extends i$ {
      constructor(t) {
        super(), this.bugReportId = "", this.feedback = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zD().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zD().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zD().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zD, t, r);
      }
      static $() {
        return ["BugBotEvent.UserFeedback|1 bug_report_id 9|2 feedback 9"];
      }
    }
    class KD extends i$ {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new KD().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new KD().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new KD().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(KD, t, r);
      }
      static $() {
        return ["BugBotEvent.BackgroundIntervalStarted"];
      }
    }
    class jD extends i$ {
      constructor(t) {
        super(), this.success = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jD().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jD().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jD().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jD, t, r);
      }
      static $() {
        return ["BugBotEvent.BackgroundIntervalEnded|1 success 8"];
      }
    }
    class VD extends i$ {
      constructor(t) {
        super(), this.reason = OD.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new VD().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new VD().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new VD().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(VD, t, r);
      }
      static $() {
        return ["BugBotEvent.BackgroundIntervalInterrupted|1 reason #0", OD];
      }
    }
    class HD extends i$ {
      constructor(t) {
        super(), this.errorMessage = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new HD().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new HD().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new HD().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(HD, t, r);
      }
      static $() {
        return ["BugBotEvent.BackgroundIntervalErrored|1 error_message 9"];
      }
    }
    class WD extends i$ {
      constructor(t) {
        super(), this.requestType = QD.UNSPECIFIED, this.requestId = "", this.source = YD.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new WD().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new WD().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new WD().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(WD, t, r);
      }
      static $() {
        return ["AiRequestEvent|1 request_type #0|2 request_id 9|3 source #1", QD, YD];
      }
    }
    var QD = (0, u.QT)(a.proto3, s$, "AiRequestEvent.RequestType", [[0, "UNSPECIFIED"], [1, "START"], [2, "END"]], 1),
      YD = (0, u.QT)(a.proto3, s$, "AiRequestEvent.Source", [[0, "UNSPECIFIED"], [1, "CHAT"], [2, "CMDK"], [3, "APPLY"], [4, "COMPOSER"], [5, "TASK"], [6, "CODE_INTERPRETER"], [7, "INTERPRETER_EXECUTION"], [8, "BUGBOT"]], 1);
    class XD extends i$ {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new XD().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new XD().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new XD().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(XD, t, r);
      }
      static $() {
        return ["ModelOpenedEvent|1 point_in_time_model #0|2 maybe_defined_point_in_time_model #1", tD, Z$];
      }
    }
    class ZD extends i$ {
      constructor(t) {
        super(), this.files = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ZD().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ZD().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ZD().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ZD, t, r);
      }
      static $() {
        return ["BackgroundFilesEvent|2 files #0*", tF];
      }
    }
    class tF extends i$ {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.contents = "", this.hash = "", this.fullPath = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new tF().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new tF().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new tF().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(tF, t, r);
      }
      static $() {
        return ["BackgroundFilesEvent.BackgroundFile|1 relative_workspace_path 9|2 contents 9|3 hash 9|4 full_path 9"];
      }
    }
    class rF extends i$ {
      constructor(t) {
        super(), this.visibleRanges = [], this.editorId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rF().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rF().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rF().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rF, t, r);
      }
      static $() {
        return ["ScrollEvent|1 point_in_time_model #0|2 visible_ranges #1*|3 editor_id 9", tD, A$];
      }
    }
    class eF extends i$ {
      constructor(t) {
        super(), this.editorId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new eF().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new eF().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new eF().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(eF, t, r);
      }
      static $() {
        return ["EditorCloseEvent|1 editor_id 9"];
      }
    }
    class nF extends i$ {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new nF().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new nF().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new nF().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(nF, t, r);
      }
      static $() {
        return ["TabCloseEvent|1 point_in_time_model #0", Z$];
      }
    }
    class sF extends i$ {
      constructor(t) {
        super(), this.fullUri = "", this.modelId = "", this.uriScheme = "", this.isTooLargeForSyncing = !1, this.isTooLargeForTokenization = !1, this.isTooLargeForHeapOperation = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new sF().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new sF().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new sF().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(sF, t, r);
      }
      static $() {
        return ["ModelAddedEvent|1 point_in_time_model #0|2 full_uri 9|3 model_id 9|4 uri_scheme 9|5 is_too_large_for_syncing 8|6 is_too_large_for_tokenization 8|7 is_too_large_for_heap_operation 8", Z$];
      }
    }
    class iF extends i$ {
      constructor(t) {
        super(), this.item = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new iF().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new iF().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new iF().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(iF, t, r);
      }
      static $() {
        return ["AnythingQuickAccessItem|1 resource #0 item|2 separator 9 item|3 section 9 item", oF];
      }
    }
    class oF extends i$ {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new oF().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new oF().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new oF().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(oF, t, r);
      }
      static $() {
        return ["AnythingQuickAccessItem.Resource|1 model #0?|2 range #1?|3 uri 9?", tD, A$];
      }
    }
    class aF extends i$ {
      constructor(t) {
        super(), this.query = "", this.items = [], this.selectedIndices = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new aF().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new aF().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new aF().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(aF, t, r);
      }
      static $() {
        return ["AnythingQuickAccessSelectionEvent|1 query 9|2 items #0*|3 selected_indices 5*", iF];
      }
    }
    class uF extends i$ {
      constructor(t) {
        super(), this.suggestions = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new uF().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new uF().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new uF().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(uF, t, r);
      }
      static $() {
        return ["LspSuggestionEvent|1 suggestions 9*|2 request_id 9?|3 editor_id 9?|4 point_in_time_model #0", tD];
      }
    }
    class cF extends i$ {
      constructor(t) {
        super(), this.event = {
          case: void 0
        }, this.performanceNowTimestamp = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cF().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cF().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cF().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cF, t, r);
      }
      static $() {
        return ["CppSessionEvent|2 accept_event #0 event|3 reject_event #1 event|4 manual_trigger_event #2 event|6 stopped_tracking_model_event #3 event|7 suggest_event #4 event|8 linter_error_event #5 event|9 debounced_cursor_movement_event #6 event|10 editor_changed_event #7 event|11 copy_event #8 event|13 quick_action_event #9 event|14 quick_action_fire_event #10 event|15 model_opened_event #11 event|17 cmd_k_event #12 event|18 chat_event #13 event|19 ai_event #14 event|21 scroll_event #15 event|22 editor_close_event #16 event|23 tab_close_event #17 event|33 model_added_event #18 event|26 partial_accept_event #19 event|27 accept_cursor_prediction_event #20 event|28 reject_cursor_prediction_event #21 event|29 suggest_cursor_prediction_event #22 event|30 cpp_trigger_event #23 event|31 finished_cpp_generation_event #24 event|32 bug_bot_event #25 event|34 bug_bot_linter_event #26 event|35 anything_quick_access_selection_event #27 event|36 lsp_suggestion_event #28 event|37 ntp_event #29 event|38 repo_event #30 event|39 git_event #31 event|40 tool_call_event #32 event|46 before_ai_edit_event #33 event|47 search_event #34 event|48 terminal_event #35 event|49 worktree_event #36 event|50 review_changes_opened_event #37 event|51 browser_event #38 event|16 background_files_event #39 event|5 performance_now_timestamp 1|25 performance_time_origin 1?|41 global_index 3?|42 performance_now_flush_time 1?|43 event_index 5?|44 flush_index 5?|45 global_index_v2 5?", D$, K$, rD, eD, L$, sD, iD, oD, aD, mD, dD, XD, fD, BD, WD, rF, eF, nF, sF, V$, Y$, X$, Q$, G$, z$, AD, kD, aF, uF, NF, MF, DF, VF, lF, QF, kF, LF, jF, EF, ZD];
      }
    }
    class lF extends i$ {
      constructor(t) {
        super(), this.model = {
          case: void 0
        }, this.toolCallId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lF().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lF().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lF().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lF, t, r);
      }
      static $() {
        return ["BeforeAiEditEvent|1 point_in_time_model #0 model|5 relative_workspace_path 9 model|2 tool_call_id 9|3 request_id 9?|4 tool_name 9?", tD];
      }
    }
    class mF extends i$ {
      constructor(t) {
        super(), this.changes = new Uint8Array(0), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mF().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mF().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mF().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mF, t, r);
      }
      static $() {
        return ["CppAppendRequest|1 changes 12"];
      }
    }
    class dF extends i$ {
      constructor(t) {
        super(), this.success = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dF().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dF().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dF().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dF, t, r);
      }
      static $() {
        return ["CppAppendResponse|1 success 8"];
      }
    }
    class fF extends i$ {
      constructor(t) {
        super(), this.sessionId = "", this.modelUuid = "", this.relativePath = "", this.uri = "", this.clientVersion = "", this.changes = [], this.sessionEvents = [], this.modelChangesMayBeOutOfOrder = !1, this.privacyModeStatus = pF.UNSPECIFIED, this.events = [], this.timeOrigin = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fF().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fF().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fF().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fF, t, r);
      }
      static $() {
        return ["EditHistoryAppendChangesRequest|1 session_id 9|2 model_uuid 9|3 starting_model_value 9?|10 starting_model_version 5?|5 relative_path 9|14 uri 9|6 client_version 9|8 client_commit 9?|4 changes #0*|9 session_events #1*|11 model_changes_may_be_out_of_order 8|12 privacy_mode_status #2|7 events #3*|13 time_origin 2", M$, cF, pF, SF];
      }
    }
    var pF = (0, u.QT)(a.proto3, s$, "EditHistoryAppendChangesRequest.PrivacyModeStatus", [[0, "UNSPECIFIED"], [1, "PRIVACY_ENABLED"], [2, "IMPLICIT_NO_PRIVACY"], [3, "EXPLICIT_NO_PRIVACY"]], 1);
    class hF extends i$ {
      constructor(t) {
        super(), this.success = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hF().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hF().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hF().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hF, t, r);
      }
      static $() {
        return ["EditHistoryAppendChangesResponse|1 success 8"];
      }
    }
    class gF extends i$ {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gF().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gF().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gF().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gF, t, r);
      }
      static $() {
        return ["CppEditHistoryStatusRequest"];
      }
    }
    class _F extends i$ {
      constructor(t) {
        super(), this.on = !1, this.onlyIfExplicit = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _F().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _F().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _F().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_F, t, r);
      }
      static $() {
        return ["CppEditHistoryStatusResponse|1 on 8|2 only_if_explicit 8"];
      }
    }
    class yF extends i$ {
      constructor(t) {
        super(), this.changes = [], this.relativePath = "", this.modelUuid = "", this.startFromChangeIndex = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new yF().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new yF().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new yF().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(yF, t, r);
      }
      static $() {
        return ["BlockDiffPatch|1 start_model_window #0|3 changes #1*|4 relative_path 9|7 model_uuid 9|5 start_from_change_index 5", JF, wF];
      }
    }
    class wF extends i$ {
      constructor(t) {
        super(), this.text = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wF().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wF().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wF().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wF, t, r);
      }
      static $() {
        return ["BlockDiffPatch.Change|1 text 9|2 range #0", A$];
      }
    }
    class JF extends i$ {
      constructor(t) {
        super(), this.lines = [], this.startLineNumber = 0, this.endLineNumber = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new JF().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new JF().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new JF().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(JF, t, r);
      }
      static $() {
        return ["BlockDiffPatch.ModelWindow|1 lines 9*|2 start_line_number 5|3 end_line_number 5"];
      }
    }
    class SF extends i$ {
      constructor(t) {
        super(), this.event = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new SF().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new SF().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new SF().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(SF, t, r);
      }
      static $() {
        return ["CppHistoryAppendEvent|1 model_change #0 event|2 accept_event #1 event|3 reject_event #2 event|4 manual_trigger_event #3 event|10 final_model_hash 9?", M$, qF, bF, BF];
      }
    }
    class BF extends i$ {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new BF().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new BF().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new BF().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(BF, t, r);
      }
      static $() {
        return ["CppManualTriggerEvent|2 position #0", Ia];
      }
    }
    class qF extends i$ {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qF().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qF().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qF().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qF, t, r);
      }
      static $() {
        return ["CppAcceptEvent|1 cpp_suggestion #0", vF];
      }
    }
    class bF extends i$ {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bF().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bF().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bF().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bF, t, r);
      }
      static $() {
        return ["CppRejectEvent|1 cpp_suggestion #0", vF];
      }
    }
    class vF extends i$ {
      constructor(t) {
        super(), this.suggestionText = "", this.seen = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vF().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vF().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vF().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vF, t, r);
      }
      static $() {
        return ["CppSuggestion|1 suggestion_text 9|2 range #0|5 seen 8|6 editor_selection_before_peek #1|7 binding_id 9?", A$, xa];
      }
    }
    a.proto3;
    class kF extends i$ {
      constructor(t) {
        super(), this.uri = "", this.event = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new kF().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new kF().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new kF().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(kF, t, r);
      }
      static $() {
        return ["TerminalEvent|1 uri 9|2 create #0 event|3 exit #1 event|4 command_start #2 event|5 command_finish #3 event", PF, IF, TF, xF];
      }
    }
    class PF extends i$ {
      constructor(t) {
        super(), this.isRemote = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new PF().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new PF().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new PF().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(PF, t, r);
      }
      static $() {
        return ["TerminalEvent.Create|1 is_remote 8"];
      }
    }
    class IF extends i$ {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new IF().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new IF().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new IF().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(IF, t, r);
      }
      static $() {
        return ["TerminalEvent.Exit|1 exit_code 5?"];
      }
    }
    class TF extends i$ {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new TF().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new TF().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new TF().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(TF, t, r);
      }
      static $() {
        return ["TerminalEvent.CommandStart|1 point_in_time_model #0|2 cwd 9?", tD];
      }
    }
    class xF extends i$ {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xF().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xF().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xF().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xF, t, r);
      }
      static $() {
        return ["TerminalEvent.CommandFinish|1 point_in_time_model #0|2 exit_code 5?", tD];
      }
    }
    class EF extends i$ {
      constructor(t) {
        super(), this.viewId = "", this.event = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new EF().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new EF().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new EF().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(EF, t, r);
      }
      static $() {
        return ["BrowserEvent|1 view_id 9|2 tab_created #0 event|3 tab_closed #1 event|4 navigation #2 event|5 tool_action #3 event", RF, CF, UF, AF];
      }
    }
    class RF extends i$ {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new RF().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new RF().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new RF().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(RF, t, r);
      }
      static $() {
        return ["BrowserEvent.TabCreated"];
      }
    }
    class CF extends i$ {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new CF().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new CF().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new CF().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(CF, t, r);
      }
      static $() {
        return ["BrowserEvent.TabClosed"];
      }
    }