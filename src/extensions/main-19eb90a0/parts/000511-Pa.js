class Pa extends H {
        constructor(e) {
          super(), this.text = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Pa().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Pa().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Pa().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Pa, e, t);
        }
        static $() {
          return ["TaskLogThought|1 text 9"];
        }
      }
      class Aa extends H {
        constructor(e) {
          super(), this.actionSequenceNumber = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Aa().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Aa().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Aa().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Aa, e, t);
        }
        static $() {
          return ["TaskLogToolResult|1 tool_result #0|2 action_sequence_number 5", o.I8K];
        }
      }
      class Ja extends H {
        constructor(e) {
          super(), this.sequenceNumber = 0, this.isNotDone = !1, this.logItem = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ja().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ja().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ja().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ja, e, t);
        }
        static $() {
          return ["TaskLogItem|1 sequence_number 5|2 is_not_done 8|3 output #0 log_item|4 tool_action #1 log_item|5 thought #2 log_item|6 user_message #3 log_item|7 instruction #4 log_item|8 tool_result #5 log_item", Ca, Ta, Pa, la, aa, Aa];
        }
      }
      class Ra extends H {
        constructor(e) {
          super(), this.taskUuid = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ra().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ra().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ra().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ra, e, t);
        }
        static $() {
          return ["TaskInfoRequest|1 task_uuid 9"];
        }
      }
      class Ba extends H {
        constructor(e) {
          super(), this.taskUuid = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ba().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ba().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ba().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ba, e, t);
        }
        static $() {
          return ["TaskPauseRequest|1 task_uuid 9"];
        }
      }
      class Ma extends H {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ma().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ma().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ma().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ma, e, t);
        }
        static $() {
          return ["TaskPauseResponse"];
        }
      }
      class qa extends H {
        constructor(e) {
          super(), this.humanReadableTitle = "", this.taskStatus = Z.UNSPECIFIED, this.lastLogSequenceNumber = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new qa().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new qa().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new qa().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(qa, e, t);
        }
        static $() {
          return ["TaskInfoResponse|1 human_readable_title 9|2 task_status #0|3 last_log_sequence_number 5", Z];
        }
      }
      class Oa extends H {
        constructor(e) {
          super(), this.response = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Oa().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Oa().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Oa().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Oa, e, t);
        }
        static $() {
          return ["TaskStreamLogResponse|1 streamed_log_item #0 response|2 info_update #1 response|3 initial_task_info #2 response", Ja, Da, qa];
        }
      }
      class Da extends H {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Da().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Da().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Da().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Da, e, t);
        }
        static $() {
          return ["TaskStreamLogResponse.InfoUpdate|1 human_readable_title 9?|2 task_status #0?", Z];
        }
      }
      class Na extends H {
        constructor(e) {
          super(), this.taskUuid = "", this.actionSequenceNumber = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Na().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Na().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Na().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Na, e, t);
        }
        static $() {
          return ["TaskProvideResultRequest|1 task_uuid 9|2 action_sequence_number 5|3 tool_result #0", o.I8K];
        }
      }
      class Ua extends H {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ua().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ua().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ua().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ua, e, t);
        }
        static $() {
          return ["TaskProvideResultResponse"];
        }
      }
      class Fa extends H {
        constructor(e) {
          super(), this.taskUuid = "", this.wantsAttentionRightNow = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Fa().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Fa().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Fa().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Fa, e, t);
        }
        static $() {
          return ["TaskSendMessageRequest|1 task_uuid 9|2 user_message #0|3 wants_attention_right_now 8", la];
        }
      }
      class $a extends H {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $a().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $a().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $a().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($a, e, t);
        }
        static $() {
          return ["TaskSendMessageResponse"];
        }
      }
      class La extends H {
        constructor(e) {
          super(), this.feedback = "", this.feedbackType = ja.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new La().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new La().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new La().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(La, e, t);
        }
        static $() {
          return ["ReportFeedbackRequest|1 feedback 9|2 feedback_type #0", ja];
        }
      }
      var ja = (0, v.QT)(n.proto3, z, "ReportFeedbackRequest.FeedbackType", [[0, "UNSPECIFIED"], [1, "LOW_PRIORITY"], [2, "HIGH_PRIORITY"]], 1);
      class Ga extends H {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ga().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ga().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ga().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ga, e, t);
        }
        static $() {
          return ["ReportFeedbackResponse"];
        }
      }
      class za extends H {
        constructor(e) {
          super(), this.relativePathToCursorFolder = "", this.contents = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new za().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new za().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new za().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(za, e, t);
        }
        static $() {
          return ["LogFile|1 relative_path_to_cursor_folder 9|2 contents 9"];
        }
      }
      class Ha extends H {
        constructor(e) {
          super(), this.data = new Uint8Array(0), this.mimeType = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ha().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ha().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ha().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ha, e, t);
        }
        static $() {
          return ["BugReportScreenshot|1 data 12|2 mime_type 9"];
        }
      }
      class Wa extends H {
        constructor(e) {
          super(), this.screenshots = [], this.conversation = [], this.logs = [], this.consoleLogs = "", this.cursorVersion = "", this.os = "", this.protoUrl = "", this.failingRequstId = "", this.connectionErrorRaw = "", this.binaryScreenshots = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Wa().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Wa().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Wa().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Wa, e, t);
        }
        static $() {
          return ["BugContext|1 screenshots 9*|2 current_file #0|3 conversation #1*|4 logs #2*|5 console_logs 9|6 cursor_version 9|7 os 9|8 proto_url 9|9 failing_requst_id 9|10 connection_error_raw 9|12 debug_info #3|13 connect_error_code 5?|14 error_detail_code #4?|15 error_detail_title 9?|16 error_detail_detail 9?|17 binary_screenshots #5*|18 agent_host_module #6", i.qW, s.hS, za, i.n6, i.yM, Ha, Ka];
        }
      }
      class Ka extends H {
        constructor(e) {
          super(), this.hostLost = !1, this.history = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ka().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ka().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ka().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ka, e, t);
        }
        static $() {
          return ["BugReportAgentHostModule|1 current #0|2 host_lost 8|3 history #0*", Va];
        }
      }
      class Va extends H {
        constructor(e) {
          super(), this.generation = "", this.source = "", this.channel = "", this.cause = "", this.sinceUnixMs = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Va().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Va().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Va().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Va, e, t);
        }
        static $() {
          return ["BugReportAgentHostModuleServe|1 generation 9|2 source 9|3 channel 9|4 commit 9?|5 built 9?|6 cause 9|7 since_unix_ms 1"];
        }
      }
      class Ya extends H {
        constructor(e) {
          super(), this.bug = "", this.bugType = Za.UNSPECIFIED, this.contactEmail = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ya().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ya().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ya().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ya, e, t);
        }
        static $() {
          return ["ReportBugRequest|1 bug 9|2 bug_type #0|3 context #1|4 contact_email 9", Za, Wa];
        }
      }
      var Za = (0, v.QT)(n.proto3, z, "ReportBugRequest.BugType", [[0, "UNSPECIFIED"], [1, "LOW"], [2, "MEDIUM"], [3, "URGENT"], [4, "CRASH"], [5, "CONNECTION_ERROR"], [6, "IDEA"], [7, "MISC_AUTOMATIC_ERROR"]], 1);
      class Qa extends H {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Qa().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Qa().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Qa().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Qa, e, t);
        }
        static $() {
          return ["ReportBugResponse"];
        }
      }
      class Xa extends H {
        constructor(e) {
          super(), this.markers = [], this.iterationNumber = 0, this.sequenceId = "", this.userInstruction = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Xa().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Xa().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Xa().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Xa, e, t);
        }
        static $() {
          return ["FixMarkersRequest|1 markers #0*|2 model_details #1|3 iteration_number 5|4 sequence_id 9|5 user_instruction 9", ec, i.Gm];
        }
      }
      class ec extends H {
        constructor(e) {
          super(), this.lines = [], this.startLine = 0, this.endLineInclusive = 0, this.message = "", this.relativeWorkspacePath = "", this.relatedInformation = [], this.contextRanges = [], this.ancestorTypeDefinitions = [], this.insertedSymbolTypes = [], this.quickFixes = [], this.startColumn = 0, this.endColumnInclusive = 0, this.classInformation = [], this.functionSignatures = [], this.snapshot = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ec().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ec().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ec().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ec, e, t);
        }
        static $() {
          return ["FixMarkersRequest.Marker|1 lines 9*|2 start_line 5|3 end_line_inclusive 5|4 message 9|5 relative_workspace_path 9|6 related_information #0*|7 context_ranges #1*|8 ancestor_type_definitions #2*|9 inserted_symbol_types #3*|10 quick_fixes #4*|11 start_column 5|12 end_column_inclusive 5|13 class_information #5*|14 function_signatures #6*|15 snapshot 5", tc, rc, nc, sc, oc, ac, lc];
        }
      }
      class tc extends H {
        constructor(e) {
          super(), this.message = "", this.relativeWorkspacePath = "", this.relevantLines = [], this.startLine = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new tc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new tc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new tc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(tc, e, t);
        }
        static $() {
          return ["FixMarkersRequest.Marker.RelatedInformation|1 message 9|2 relative_workspace_path 9|3 relevant_lines 9*|4 start_line 5"];
        }
      }
      class rc extends H {
        constructor(e) {
          super(), this.startLine = 0, this.endLineInclusive = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new rc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new rc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new rc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(rc, e, t);
        }
        static $() {
          return ["FixMarkersRequest.Marker.ContextRange|1 start_line 5|2 end_line_inclusive 5"];
        }
      }
      class nc extends H {
        constructor(e) {
          super(), this.name = "", this.relativeWorkspacePath = "", this.startLine = 0, this.lines = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new nc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new nc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new nc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(nc, e, t);
        }
        static $() {
          return ["FixMarkersRequest.Marker.AncestorTypeDefinition|1 name 9|2 relative_workspace_path 9|3 start_line 5|4 lines 9*"];
        }
      }
      class sc extends H {
        constructor(e) {
          super(), this.symbolName = "", this.symbolType = "", this.relativeWorkspacePath = "", this.symbolLine = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new sc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new sc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new sc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(sc, e, t);
        }
        static $() {
          return ["FixMarkersRequest.Marker.InsertedSymbolType|1 symbol_name 9|2 symbol_type 9|3 relative_workspace_path 9|4 symbol_line 5"];
        }
      }
      class oc extends H {
        constructor(e) {
          super(), this.message = "", this.kind = "", this.isPreferred = !1, this.edits = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new oc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new oc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new oc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(oc, e, t);
        }
        static $() {
          return ["FixMarkersRequest.Marker.QuickFix|1 message 9|2 kind 9|3 is_preferred 8|4 edits #0*", ic];
        }
      }
      class ic extends H {
        constructor(e) {
          super(), this.relativeWorkspacePath = "", this.startLine = 0, this.endLineInclusive = 0, this.deletedLines = [], this.addLines = [], this.snapshot = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ic().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ic().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ic().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ic, e, t);
        }
        static $() {
          return ["FixMarkersRequest.Marker.QuickFix.Edit|1 relative_workspace_path 9|2 start_line 5|3 end_line_inclusive 5|4 deleted_lines 9*|5 add_lines 9*|6 snapshot 5"];
        }
      }
      class ac extends H {
        constructor(e) {
          super(), this.className = "", this.startLine = 0, this.topLevelLines = [], this.lines = [], this.constructors = [], this.detail = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ac().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ac().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ac().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ac, e, t);
        }
        static $() {
          return ["FixMarkersRequest.Marker.ClassInformation|1 class_name 9|2 start_line 5|3 top_level_lines 5*|4 lines 9*|5 constructors #0*|6 detail 9", cc];
        }
      }
      class cc extends H {
        constructor(e) {
          super(), this.startLine = 0, this.endLineInclusive = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new cc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new cc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new cc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(cc, e, t);
        }
        static $() {
          return ["FixMarkersRequest.Marker.ClassInformation.Constructor|1 start_line 5|2 end_line_inclusive 5"];
        }
      }
      class lc extends H {
        constructor(e) {
          super(), this.label = "", this.documentation = "", this.parameters = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new lc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new lc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new lc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(lc, e, t);
        }
        static $() {
          return ["FixMarkersRequest.Marker.FunctionSignature|1 label 9|2 documentation 9|3 parameters #0*", uc];
        }
      }
      class uc extends H {
        constructor(e) {
          super(), this.label = "", this.documentation = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new uc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new uc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new uc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(uc, e, t);
        }
        static $() {
          return ["FixMarkersRequest.Marker.FunctionSignature.FunctionParameter|1 label 9|2 documentation 9"];
        }
      }
      class dc extends H {
        constructor(e) {
          super(), this.relativeWorkspacePath = "", this.changes = [], this.success = !1, this.iterationNumber = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new dc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new dc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new dc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(dc, e, t);
        }
        static $() {
          return ["FixMarkersResponse|1 relative_workspace_path 9|2 changes #0*|3 success 8|4 iteration_number 5", pc];
        }
      }
      class pc extends H {
        constructor(e) {
          super(), this.startLine = 0, this.endLineExclusive = 0, this.deletedLines = [], this.addLines = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new pc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new pc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new pc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(pc, e, t);
        }
        static $() {
          return ["FixMarkersResponse.Change|1 start_line 5|2 end_line_exclusive 5|3 deleted_lines 9*|4 add_lines 9*"];
        }
      }
      class mc extends H {
        constructor(e) {
          super(), this.conversation = [], this.repositories = [], this.query = "", this.codeBlocks = [], this.documentationIdentifiers = [], this.badNotifications = [], this.lintRules = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new mc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new mc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new mc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(mc, e, t);
        }
        static $() {
          return ["StreamLintRequest|1 current_file #0|2 conversation #1*|3 repositories #2*|4 explicit_context #3|5 workspace_root_path 9?|6 query 9|7 code_blocks #4*|9 model_details #5|10 documentation_identifiers 9*|11 bad_notifications 9*|12 lint_rules 9", i.qW, s.hS, h.bn, i.Y1, i.NG, i.Gm];
        }
      }
      class hc extends H {
        constructor(e) {
          super(), this.requestId = "", this.timeSinceCompletedActionMs = 0, this.featureType = i.lo.UNSPECIFIED, this.relativeWorkspacePath = "", this.contents = "", this.linesAboveAndBelow = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new hc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new hc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new hc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(hc, e, t);
        }
        static $() {
          return ["ReportGroundTruthCandidateRequest|1 request_id 9|2 time_since_completed_action_ms 5|3 feature_type #0|4 relative_workspace_path 9|5 contents 9|6 selection_in_question #1|7 lines_above_and_below 5", i.lo, i.MT];
        }
      }
      class fc extends H {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new fc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new fc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new fc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(fc, e, t);
        }
        static $() {
          return ["ReportGroundTruthCandidateResponse"];
        }
      }
      class gc extends H {
        constructor(e) {
          super(), this.requestId = "", this.fate = yc.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new gc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new gc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new gc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(gc, e, t);
        }
        static $() {
          return ["ReportCmdKFateRequest|1 request_id 9|2 fate #0", yc];
        }
      }
      var yc = (0, v.QT)(n.proto3, z, "ReportCmdKFateRequest.Fate", [[0, "UNSPECIFIED"], [1, "CANCELLED"], [2, "ACCEPTED"], [3, "REJECTED"], [4, "FOLLOWED_UP"], [5, "REPROMPTED"]], 1);
      class wc extends H {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new wc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new wc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new wc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(wc, e, t);
        }
        static $() {
          return ["ReportCmdKFateResponse"];
        }
      }
      class vc extends H {
        constructor(e) {
          super(), this.conversation = [], this.files = [], this.contextResults = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new vc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new vc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new vc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(vc, e, t);
        }
        static $() {
          return ["GetFilesForComposerRequest|1 conversation #0*|2 files #1*|3 rerank_results 8?|4 file_search_results #2 context_results|5 code_search_results #3 context_results|6 rerank_results_v2 8?|7 long_context_mode 8?|8 is_eval 8?|9 request_id 9?|10 model_details #4", s.hS, i.qW, yn, wn, i.Gm];
        }
      }
      class _c extends H {
        constructor(e) {
          super(), this.relativeWorkspacePaths = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _c().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _c().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _c().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_c, e, t);
        }
        static $() {
          return ["GetFilesForComposerResponse|1 relative_workspace_paths 9*"];
        }
      }
      class bc extends H {
        constructor(e) {
          super(), this.message = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new bc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new bc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new bc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(bc, e, t);
        }
        static $() {
          return ["ComposerEnhancerClientMessage|1 request #0 message|2 tool_result #1 message", kc, Ec];
        }
      }
      class Sc extends H {
        constructor(e) {
          super(), this.message = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Sc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Sc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Sc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Sc, e, t);
        }
        static $() {
          return ["ComposerEnhancerServerMessage|1 response #0 message|2 tool_call #1 message", Ic, xc];
        }
      }
      class kc extends H {
        constructor(e) {
          super(), this.inputText = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new kc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new kc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new kc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(kc, e, t);
        }
        static $() {
          return ["ComposerEnhancerRequest|1 input_text 9|2 composer_id 9?"];
        }
      }
      class Ic extends H {
        constructor(e) {
          super(), this.improvedText = "", this.isFinal = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ic().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ic().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ic().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ic, e, t);
        }
        static $() {
          return ["ComposerEnhancerResponse|1 improved_text 9|2 is_final 8"];
        }
      }
      class xc extends H {
        constructor(e) {
          super(), this.toolCallId = "", this.toolName = "", this.toolArgs = "", this.toolIndex = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xc, e, t);
        }
        static $() {
          return ["ComposerEnhancerToolCall|1 tool_call_id 9|2 tool_name 9|3 tool_args 9|4 tool_index 5"];
        }
      }
      class Ec extends H {
        constructor(e) {
          super(), this.toolCallId = "", this.result = "", this.isError = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ec().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ec().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ec().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ec, e, t);
        }
        static $() {
          return ["ComposerEnhancerToolResult|1 tool_call_id 9|2 result 9|3 is_error 8"];
        }
      }
      class Cc extends H {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Cc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Cc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Cc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Cc, e, t);
        }
        static $() {
          return ["FindBugsRequest|1 current_file #0|2 model_details #1", i.qW, i.Gm];
        }
      }
      class Tc extends H {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Tc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Tc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Tc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Tc, e, t);
        }
        static $() {
          return ["FindBugsResponse|1 bug #0?", Pc];
        }
      }