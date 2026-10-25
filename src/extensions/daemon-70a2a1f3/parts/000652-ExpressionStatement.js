BugBotLinterEvent_ViewedReport = class _BugBotLinterEvent_ViewedReport extends __protoMessage3134 {
      constructor(data) {
        super();
        this.bugReportId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BugBotLinterEvent_ViewedReport().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BugBotLinterEvent_ViewedReport().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BugBotLinterEvent_ViewedReport().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BugBotLinterEvent_ViewedReport, a, b2);
      }
      static $() {
        return ["BugBotLinterEvent.ViewedReport|1 bug_report_id 9"];
      }
    };
    BugBotLinterEvent_UnviewedReport = class _BugBotLinterEvent_UnviewedReport extends __protoMessage3134 {
      constructor(data) {
        super();
        this.bugReportId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BugBotLinterEvent_UnviewedReport().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BugBotLinterEvent_UnviewedReport().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BugBotLinterEvent_UnviewedReport().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BugBotLinterEvent_UnviewedReport, a, b2);
      }
      static $() {
        return ["BugBotLinterEvent.UnviewedReport|1 bug_report_id 9"];
      }
    };
    BugBotLinterEvent_NotShownBecauseHeuristic = class _BugBotLinterEvent_NotShownBecauseHeuristic extends __protoMessage3134 {
      constructor(data) {
        super();
        this.heuristic = BugBotLinterEvent_NotShownBecauseHeuristic_Heuristic.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BugBotLinterEvent_NotShownBecauseHeuristic().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BugBotLinterEvent_NotShownBecauseHeuristic().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BugBotLinterEvent_NotShownBecauseHeuristic().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BugBotLinterEvent_NotShownBecauseHeuristic, a, b2);
      }
      static $() {
        return ["BugBotLinterEvent.NotShownBecauseHeuristic|1 heuristic #0", BugBotLinterEvent_NotShownBecauseHeuristic_Heuristic];
      }
    };
    BugBotLinterEvent_NotShownBecauseHeuristic_Heuristic = enumType2(proto3, __protoPackage142, "BugBotLinterEvent.NotShownBecauseHeuristic.Heuristic", [[0, "UNSPECIFIED"], [1, "LINT_OVERLAP"], [2, "LINES_MISMATCH"]], 1);
    BugBotEvent = class _BugBotEvent extends __protoMessage3134 {
      constructor(data) {
        super();
        this.requestId = "";
        this.eventType = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BugBotEvent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BugBotEvent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BugBotEvent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BugBotEvent, a, b2);
      }
      static $() {
        return ["BugBotEvent|1 request_id 9|2 started #0 event_type|3 reports_generated #1 event_type|4 pressed_fix_in_composer #2 event_type|5 pressed_open_in_editor #3 event_type|6 viewed_report #4 event_type|7 user_feedback #5 event_type|8 pressed_add_to_chat #6 event_type|9 background_interval_started #7 event_type|10 background_interval_ended #8 event_type|11 background_interval_interrupted #9 event_type|12 background_interval_errored #10 event_type", BugBotEvent_Started, BugBotEvent_ReportsGenerated, BugBotEvent_PressedFixInComposer, BugBotEvent_PressedOpenInEditor, BugBotEvent_ViewedReport, BugBotEvent_UserFeedback, BugBotEvent_PressedAddToChat, BugBotEvent_BackgroundIntervalStarted, BugBotEvent_BackgroundIntervalEnded, BugBotEvent_BackgroundIntervalInterrupted, BugBotEvent_BackgroundIntervalErrored];
      }
    };
    BugBotEvent_BackgroundIntervalInterruptedReason = enumType2(proto3, __protoPackage142, "BugBotEvent.BackgroundIntervalInterruptedReason", [[0, "UNSPECIFIED"], [1, "DISABLED"], [2, "TOO_RECENT"], [3, "UNVIEWED_BUG_REPORTS"], [4, "NOT_IN_GIT_REPO"], [5, "DEFAULT_BRANCH_IS_NOT_CURRENT_BRANCH"], [6, "NO_GIT_USER"], [7, "NO_LAST_COMMIT"], [8, "LAST_COMMIT_NOT_MADE_BY_USER"], [9, "LAST_COMMIT_TOO_OLD"], [10, "DIFF_TOO_LONG"], [11, "DIFF_TOO_SHORT"], [12, "TELEMETRY_UNHEALTHY"]], 1);
    BugBotEvent_Started = class _BugBotEvent_Started extends __protoMessage3134 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BugBotEvent_Started().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BugBotEvent_Started().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BugBotEvent_Started().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BugBotEvent_Started, a, b2);
      }
      static $() {
        return ["BugBotEvent.Started"];
      }
    };
    BugBotEvent_ReportsGenerated = class _BugBotEvent_ReportsGenerated extends __protoMessage3134 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BugBotEvent_ReportsGenerated().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BugBotEvent_ReportsGenerated().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BugBotEvent_ReportsGenerated().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BugBotEvent_ReportsGenerated, a, b2);
      }
      static $() {
        return ["BugBotEvent.ReportsGenerated|1 bug_reports #0", BugReports];
      }
    };
    BugBotEvent_PressedFixInComposer = class _BugBotEvent_PressedFixInComposer extends __protoMessage3134 {
      constructor(data) {
        super();
        this.bugReportId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BugBotEvent_PressedFixInComposer().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BugBotEvent_PressedFixInComposer().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BugBotEvent_PressedFixInComposer().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BugBotEvent_PressedFixInComposer, a, b2);
      }
      static $() {
        return ["BugBotEvent.PressedFixInComposer|1 bug_report_id 9"];
      }
    };
    BugBotEvent_PressedAddToChat = class _BugBotEvent_PressedAddToChat extends __protoMessage3134 {
      constructor(data) {
        super();
        this.bugReportId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BugBotEvent_PressedAddToChat().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BugBotEvent_PressedAddToChat().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BugBotEvent_PressedAddToChat().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BugBotEvent_PressedAddToChat, a, b2);
      }
      static $() {
        return ["BugBotEvent.PressedAddToChat|1 bug_report_id 9"];
      }
    };
    BugBotEvent_PressedOpenInEditor = class _BugBotEvent_PressedOpenInEditor extends __protoMessage3134 {
      constructor(data) {
        super();
        this.bugReportId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BugBotEvent_PressedOpenInEditor().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BugBotEvent_PressedOpenInEditor().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BugBotEvent_PressedOpenInEditor().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BugBotEvent_PressedOpenInEditor, a, b2);
      }
      static $() {
        return ["BugBotEvent.PressedOpenInEditor|1 bug_location #0|2 bug_report_id 9", BugLocation];
      }
    };
    BugBotEvent_ViewedReport = class _BugBotEvent_ViewedReport extends __protoMessage3134 {
      constructor(data) {
        super();
        this.secondsViewed = 0;
        this.reportViews = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BugBotEvent_ViewedReport().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BugBotEvent_ViewedReport().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BugBotEvent_ViewedReport().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BugBotEvent_ViewedReport, a, b2);
      }
      static $() {
        return ["BugBotEvent.ViewedReport|1 seconds_viewed 5|2 report_views #0*", BugBotEvent_ViewedReport_ReportView];
      }
    };
    BugBotEvent_ViewedReport_ReportView = class _BugBotEvent_ViewedReport_ReportView extends __protoMessage3134 {
      constructor(data) {
        super();
        this.bugReportId = "";
        this.viewPercentage = 0;
        this.textPercentage = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BugBotEvent_ViewedReport_ReportView().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BugBotEvent_ViewedReport_ReportView().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BugBotEvent_ViewedReport_ReportView().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BugBotEvent_ViewedReport_ReportView, a, b2);
      }
      static $() {
        return ["BugBotEvent.ViewedReport.ReportView|1 bug_report_id 9|2 view_percentage 1|3 text_percentage 1"];
      }
    };
    BugBotEvent_UserFeedback = class _BugBotEvent_UserFeedback extends __protoMessage3134 {
      constructor(data) {
        super();
        this.bugReportId = "";
        this.feedback = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BugBotEvent_UserFeedback().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BugBotEvent_UserFeedback().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BugBotEvent_UserFeedback().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BugBotEvent_UserFeedback, a, b2);
      }
      static $() {
        return ["BugBotEvent.UserFeedback|1 bug_report_id 9|2 feedback 9"];
      }
    };
    BugBotEvent_BackgroundIntervalStarted = class _BugBotEvent_BackgroundIntervalStarted extends __protoMessage3134 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BugBotEvent_BackgroundIntervalStarted().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BugBotEvent_BackgroundIntervalStarted().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BugBotEvent_BackgroundIntervalStarted().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BugBotEvent_BackgroundIntervalStarted, a, b2);
      }
      static $() {
        return ["BugBotEvent.BackgroundIntervalStarted"];
      }
    };
    BugBotEvent_BackgroundIntervalEnded = class _BugBotEvent_BackgroundIntervalEnded extends __protoMessage3134 {
      constructor(data) {
        super();
        this.success = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BugBotEvent_BackgroundIntervalEnded().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BugBotEvent_BackgroundIntervalEnded().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BugBotEvent_BackgroundIntervalEnded().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BugBotEvent_BackgroundIntervalEnded, a, b2);
      }
      static $() {
        return ["BugBotEvent.BackgroundIntervalEnded|1 success 8"];
      }
    };
    BugBotEvent_BackgroundIntervalInterrupted = class _BugBotEvent_BackgroundIntervalInterrupted extends __protoMessage3134 {
      constructor(data) {
        super();
        this.reason = BugBotEvent_BackgroundIntervalInterruptedReason.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BugBotEvent_BackgroundIntervalInterrupted().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BugBotEvent_BackgroundIntervalInterrupted().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BugBotEvent_BackgroundIntervalInterrupted().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BugBotEvent_BackgroundIntervalInterrupted, a, b2);
      }
      static $() {
        return ["BugBotEvent.BackgroundIntervalInterrupted|1 reason #0", BugBotEvent_BackgroundIntervalInterruptedReason];
      }
    };
    BugBotEvent_BackgroundIntervalErrored = class _BugBotEvent_BackgroundIntervalErrored extends __protoMessage3134 {
      constructor(data) {
        super();
        this.errorMessage = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BugBotEvent_BackgroundIntervalErrored().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BugBotEvent_BackgroundIntervalErrored().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BugBotEvent_BackgroundIntervalErrored().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BugBotEvent_BackgroundIntervalErrored, a, b2);
      }
      static $() {
        return ["BugBotEvent.BackgroundIntervalErrored|1 error_message 9"];
      }
    };
    AiRequestEvent = class _AiRequestEvent extends __protoMessage3134 {
      constructor(data) {
        super();
        this.requestType = AiRequestEvent_RequestType.UNSPECIFIED;
        this.requestId = "";
        this.source = AiRequestEvent_Source.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AiRequestEvent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AiRequestEvent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AiRequestEvent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AiRequestEvent, a, b2);
      }
      static $() {
        return ["AiRequestEvent|1 request_type #0|2 request_id 9|3 source #1", AiRequestEvent_RequestType, AiRequestEvent_Source];
      }
    };
    AiRequestEvent_RequestType = enumType2(proto3, __protoPackage142, "AiRequestEvent.RequestType", [[0, "UNSPECIFIED"], [1, "START"], [2, "END"]], 1);
    AiRequestEvent_Source = enumType2(proto3, __protoPackage142, "AiRequestEvent.Source", [[0, "UNSPECIFIED"], [1, "CHAT"], [2, "CMDK"], [3, "APPLY"], [4, "COMPOSER"], [5, "TASK"], [6, "CODE_INTERPRETER"], [7, "INTERPRETER_EXECUTION"], [8, "BUGBOT"]], 1);
    ModelOpenedEvent = class _ModelOpenedEvent extends __protoMessage3134 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ModelOpenedEvent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ModelOpenedEvent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ModelOpenedEvent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ModelOpenedEvent, a, b2);
      }
      static $() {
        return ["ModelOpenedEvent|1 point_in_time_model #0|2 maybe_defined_point_in_time_model #1", PointInTimeModel, MaybeDefinedPointInTimeModel];
      }
    };
    BackgroundFilesEvent = class _BackgroundFilesEvent extends __protoMessage3134 {
      constructor(data) {
        super();
        this.files = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BackgroundFilesEvent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BackgroundFilesEvent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BackgroundFilesEvent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundFilesEvent, a, b2);
      }
      static $() {
        return ["BackgroundFilesEvent|2 files #0*", BackgroundFilesEvent_BackgroundFile];
      }
    };
    BackgroundFilesEvent_BackgroundFile = class _BackgroundFilesEvent_BackgroundFile extends __protoMessage3134 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.contents = "";
        this.hash = "";
        this.fullPath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BackgroundFilesEvent_BackgroundFile().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BackgroundFilesEvent_BackgroundFile().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BackgroundFilesEvent_BackgroundFile().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundFilesEvent_BackgroundFile, a, b2);
      }
      static $() {
        return ["BackgroundFilesEvent.BackgroundFile|1 relative_workspace_path 9|2 contents 9|3 hash 9|4 full_path 9"];
      }
    };
    ScrollEvent = class _ScrollEvent extends __protoMessage3134 {
      constructor(data) {
        super();
        this.visibleRanges = [];
        this.editorId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ScrollEvent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ScrollEvent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ScrollEvent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ScrollEvent, a, b2);
      }
      static $() {
        return ["ScrollEvent|1 point_in_time_model #0|2 visible_ranges #1*|3 editor_id 9", PointInTimeModel, IRange];
      }
    };
    EditorCloseEvent = class _EditorCloseEvent extends __protoMessage3134 {
      constructor(data) {
        super();
        this.editorId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EditorCloseEvent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EditorCloseEvent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EditorCloseEvent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EditorCloseEvent, a, b2);
      }
      static $() {
        return ["EditorCloseEvent|1 editor_id 9"];
      }
    };
    TabCloseEvent = class _TabCloseEvent extends __protoMessage3134 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TabCloseEvent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TabCloseEvent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TabCloseEvent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TabCloseEvent, a, b2);
      }
      static $() {
        return ["TabCloseEvent|1 point_in_time_model #0", MaybeDefinedPointInTimeModel];
      }
    };
    ModelAddedEvent = class _ModelAddedEvent extends __protoMessage3134 {
      constructor(data) {
        super();
        this.fullUri = "";
        this.modelId = "";
        this.uriScheme = "";
        this.isTooLargeForSyncing = false;
        this.isTooLargeForTokenization = false;
        this.isTooLargeForHeapOperation = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ModelAddedEvent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ModelAddedEvent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ModelAddedEvent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ModelAddedEvent, a, b2);
      }
      static $() {
        return ["ModelAddedEvent|1 point_in_time_model #0|2 full_uri 9|3 model_id 9|4 uri_scheme 9|5 is_too_large_for_syncing 8|6 is_too_large_for_tokenization 8|7 is_too_large_for_heap_operation 8", MaybeDefinedPointInTimeModel];
      }
    };
    AnythingQuickAccessItem = class _AnythingQuickAccessItem extends __protoMessage3134 {
      constructor(data) {
        super();
        this.item = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AnythingQuickAccessItem().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AnythingQuickAccessItem().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AnythingQuickAccessItem().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AnythingQuickAccessItem, a, b2);
      }
      static $() {
        return ["AnythingQuickAccessItem|1 resource #0 item|2 separator 9 item|3 section 9 item", AnythingQuickAccessItem_Resource];
      }
    };
    AnythingQuickAccessItem_Resource = class _AnythingQuickAccessItem_Resource extends __protoMessage3134 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AnythingQuickAccessItem_Resource().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AnythingQuickAccessItem_Resource().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AnythingQuickAccessItem_Resource().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AnythingQuickAccessItem_Resource, a, b2);
      }
      static $() {
        return ["AnythingQuickAccessItem.Resource|1 model #0?|2 range #1?|3 uri 9?", PointInTimeModel, IRange];
      }
    };
    AnythingQuickAccessSelectionEvent = class _AnythingQuickAccessSelectionEvent extends __protoMessage3134 {
      constructor(data) {
        super();
        this.query = "";
        this.items = [];
        this.selectedIndices = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AnythingQuickAccessSelectionEvent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AnythingQuickAccessSelectionEvent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AnythingQuickAccessSelectionEvent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AnythingQuickAccessSelectionEvent, a, b2);
      }
      static $() {
        return ["AnythingQuickAccessSelectionEvent|1 query 9|2 items #0*|3 selected_indices 5*", AnythingQuickAccessItem];
      }
    };
    LspSuggestionEvent = class _LspSuggestionEvent extends __protoMessage3134 {
      constructor(data) {
        super();
        this.suggestions = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _LspSuggestionEvent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _LspSuggestionEvent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _LspSuggestionEvent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LspSuggestionEvent, a, b2);
      }
      static $() {
        return ["LspSuggestionEvent|1 suggestions 9*|2 request_id 9?|3 editor_id 9?|4 point_in_time_model #0", PointInTimeModel];
      }
    };
    CppSessionEvent = class _CppSessionEvent extends __protoMessage3134 {
      constructor(data) {
        super();
        this.event = {
          case: void 0
        };
        this.performanceNowTimestamp = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CppSessionEvent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CppSessionEvent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CppSessionEvent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CppSessionEvent, a, b2);
      }
      static $() {
        return ["CppSessionEvent|2 accept_event #0 event|3 reject_event #1 event|4 manual_trigger_event #2 event|6 stopped_tracking_model_event #3 event|7 suggest_event #4 event|8 linter_error_event #5 event|9 debounced_cursor_movement_event #6 event|10 editor_changed_event #7 event|11 copy_event #8 event|13 quick_action_event #9 event|14 quick_action_fire_event #10 event|15 model_opened_event #11 event|17 cmd_k_event #12 event|18 chat_event #13 event|19 ai_event #14 event|21 scroll_event #15 event|22 editor_close_event #16 event|23 tab_close_event #17 event|33 model_added_event #18 event|26 partial_accept_event #19 event|27 accept_cursor_prediction_event #20 event|28 reject_cursor_prediction_event #21 event|29 suggest_cursor_prediction_event #22 event|30 cpp_trigger_event #23 event|31 finished_cpp_generation_event #24 event|32 bug_bot_event #25 event|34 bug_bot_linter_event #26 event|35 anything_quick_access_selection_event #27 event|36 lsp_suggestion_event #28 event|37 ntp_event #29 event|38 repo_event #30 event|39 git_event #31 event|40 tool_call_event #32 event|46 before_ai_edit_event #33 event|47 search_event #34 event|48 terminal_event #35 event|49 worktree_event #36 event|50 review_changes_opened_event #37 event|51 browser_event #38 event|16 background_files_event #39 event|5 performance_now_timestamp 1|25 performance_time_origin 1?|41 global_index 3?|42 performance_now_flush_time 1?|43 event_index 5?|44 flush_index 5?|45 global_index_v2 5?", CppAcceptEventNew, CppRejectEventNew, CppManualTriggerEventNew, CppStoppedTrackingModelEvent, CppSuggestEvent, CppLinterErrorEvent, CppDebouncedCursorMovementEvent, CppEditorChangedEvent, CppCopyEvent, CppChangeQuickActionEvent, CppQuickActionFireEvent, ModelOpenedEvent, CmdKEvent, ChatEvent, AiRequestEvent, ScrollEvent, EditorCloseEvent, TabCloseEvent, ModelAddedEvent, CppPartialAcceptEvent, AcceptCursorPredictionEvent, RejectCursorPredictionEvent, SuggestCursorPredictionEvent, CppTriggerEvent, FinishedCppGenerationEvent, BugBotEvent, BugBotLinterEvent, AnythingQuickAccessSelectionEvent, LspSuggestionEvent, NtpEvent, RepoEvent, GitEvent, ToolCallEvent, BeforeAiEditEvent, SearchEvent, TerminalEvent, WorktreeEvent, ReviewChangesOpenedEvent, BrowserEvent, BackgroundFilesEvent];
      }
    };
    BeforeAiEditEvent = class _BeforeAiEditEvent extends __protoMessage3134 {
      constructor(data) {
        super();
        this.model = {
          case: void 0
        };
        this.toolCallId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BeforeAiEditEvent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BeforeAiEditEvent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BeforeAiEditEvent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BeforeAiEditEvent, a, b2);
      }
      static $() {
        return ["BeforeAiEditEvent|1 point_in_time_model #0 model|5 relative_workspace_path 9 model|2 tool_call_id 9|3 request_id 9?|4 tool_name 9?", PointInTimeModel];
      }
    };
    CppAppendRequest = class _CppAppendRequest extends __protoMessage3134 {
      constructor(data) {
        super();
        this.changes = new Uint8Array(0);
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CppAppendRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CppAppendRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CppAppendRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CppAppendRequest, a, b2);
      }
      static $() {
        return ["CppAppendRequest|1 changes 12"];
      }
    };
    CppAppendResponse = class _CppAppendResponse extends __protoMessage3134 {
      constructor(data) {
        super();
        this.success = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CppAppendResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CppAppendResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CppAppendResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CppAppendResponse, a, b2);
      }
      static $() {
        return ["CppAppendResponse|1 success 8"];
      }
    };
    EditHistoryAppendChangesRequest = class _EditHistoryAppendChangesRequest extends __protoMessage3134 {
      constructor(data) {
        super();
        this.sessionId = "";
        this.modelUuid = "";
        this.relativePath = "";
        this.uri = "";
        this.clientVersion = "";
        this.changes = [];
        this.sessionEvents = [];
        this.modelChangesMayBeOutOfOrder = false;
        this.privacyModeStatus = EditHistoryAppendChangesRequest_PrivacyModeStatus.UNSPECIFIED;
        this.events = [];
        this.timeOrigin = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EditHistoryAppendChangesRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EditHistoryAppendChangesRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EditHistoryAppendChangesRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EditHistoryAppendChangesRequest, a, b2);
      }
      static $() {
        return ["EditHistoryAppendChangesRequest|1 session_id 9|2 model_uuid 9|3 starting_model_value 9?|10 starting_model_version 5?|5 relative_path 9|14 uri 9|6 client_version 9|8 client_commit 9?|4 changes #0*|9 session_events #1*|11 model_changes_may_be_out_of_order 8|12 privacy_mode_status #2|7 events #3*|13 time_origin 2", ModelChange, CppSessionEvent, EditHistoryAppendChangesRequest_PrivacyModeStatus, CppHistoryAppendEvent];
      }
    };
    EditHistoryAppendChangesRequest_PrivacyModeStatus = enumType2(proto3, __protoPackage142, "EditHistoryAppendChangesRequest.PrivacyModeStatus", [[0, "UNSPECIFIED"], [1, "PRIVACY_ENABLED"], [2, "IMPLICIT_NO_PRIVACY"], [3, "EXPLICIT_NO_PRIVACY"]], 1);
    EditHistoryAppendChangesResponse = class _EditHistoryAppendChangesResponse extends __protoMessage3134 {
      constructor(data) {
        super();
        this.success = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EditHistoryAppendChangesResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EditHistoryAppendChangesResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EditHistoryAppendChangesResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EditHistoryAppendChangesResponse, a, b2);
      }
      static $() {
        return ["EditHistoryAppendChangesResponse|1 success 8"];
      }
    };
    CppEditHistoryStatusRequest = class _CppEditHistoryStatusRequest extends __protoMessage3134 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CppEditHistoryStatusRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CppEditHistoryStatusRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CppEditHistoryStatusRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CppEditHistoryStatusRequest, a, b2);
      }
      static $() {
        return ["CppEditHistoryStatusRequest"];
      }
    };