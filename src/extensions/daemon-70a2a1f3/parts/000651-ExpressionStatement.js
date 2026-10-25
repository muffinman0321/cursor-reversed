CppTriggerEvent = class _CppTriggerEvent extends __protoMessage3134 {
      constructor(data) {
        super();
        this.generationUuid = "";
        this.modelVersion = 0;
        this.source = CppSource.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CppTriggerEvent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CppTriggerEvent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CppTriggerEvent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CppTriggerEvent, a, b2);
      }
      static $() {
        return ["CppTriggerEvent|1 generation_uuid 9|2 model_version 5|3 cursor_position #0|4 point_in_time_model #1|5 source #2", OneIndexedPosition, PointInTimeModel, CppSource];
      }
    };
    FinishedCppGenerationEvent = class _FinishedCppGenerationEvent extends __protoMessage3134 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FinishedCppGenerationEvent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FinishedCppGenerationEvent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FinishedCppGenerationEvent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FinishedCppGenerationEvent, a, b2);
      }
      static $() {
        return ["FinishedCppGenerationEvent|1 point_in_time_model #0|2 recoverable_cpp_data #1", PointInTimeModel, RecoverableCppData];
      }
    };
    CppRejectEventNew = class _CppRejectEventNew extends __protoMessage3134 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CppRejectEventNew().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CppRejectEventNew().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CppRejectEventNew().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CppRejectEventNew, a, b2);
      }
      static $() {
        return ["CppRejectEventNew|1 cpp_suggestion #0|7 point_in_time_model #1", CurrentlyShownCppSuggestion, PointInTimeModel];
      }
    };
    Edit = class _Edit extends __protoMessage3134 {
      constructor(data) {
        super();
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _Edit().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _Edit().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _Edit().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_Edit, a, b2);
      }
      static $() {
        return ["Edit|1 text 9|2 range #0", IRange];
      }
    };
    CppPartialAcceptEvent = class _CppPartialAcceptEvent extends __protoMessage3134 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CppPartialAcceptEvent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CppPartialAcceptEvent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CppPartialAcceptEvent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CppPartialAcceptEvent, a, b2);
      }
      static $() {
        return ["CppPartialAcceptEvent|1 cpp_suggestion #0|2 edit #1|3 point_in_time_model #2", CurrentlyShownCppSuggestion, Edit, PointInTimeModel];
      }
    };
    CursorPrediction = class _CursorPrediction extends __protoMessage3134 {
      constructor(data) {
        super();
        this.requestId = "";
        this.predictionId = 0;
        this.lineNumber = 0;
        this.source = CursorPrediction_CursorPredictionSource.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CursorPrediction().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CursorPrediction().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CursorPrediction().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CursorPrediction, a, b2);
      }
      static $() {
        return ["CursorPrediction|1 request_id 9|2 prediction_id 5|3 line_number 5|4 source #0|5 binding_id 9?", CursorPrediction_CursorPredictionSource];
      }
    };
    CursorPrediction_CursorPredictionSource = enumType2(proto3, __protoPackage142, "CursorPrediction.CursorPredictionSource", [[0, "UNSPECIFIED"], [1, "ALWAYS_ON"], [2, "ACCEPT"], [3, "UNDO"], [4, "EDITOR_CHANGE"]], 1);
    SuggestCursorPredictionEvent = class _SuggestCursorPredictionEvent extends __protoMessage3134 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SuggestCursorPredictionEvent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SuggestCursorPredictionEvent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SuggestCursorPredictionEvent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SuggestCursorPredictionEvent, a, b2);
      }
      static $() {
        return ["SuggestCursorPredictionEvent|1 cursor_prediction #0|2 point_in_time_model #1", CursorPrediction, PointInTimeModel];
      }
    };
    AcceptCursorPredictionEvent = class _AcceptCursorPredictionEvent extends __protoMessage3134 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AcceptCursorPredictionEvent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AcceptCursorPredictionEvent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AcceptCursorPredictionEvent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AcceptCursorPredictionEvent, a, b2);
      }
      static $() {
        return ["AcceptCursorPredictionEvent|1 cursor_prediction #0|2 point_in_time_model #1", CursorPrediction, PointInTimeModel];
      }
    };
    RejectCursorPredictionEvent = class _RejectCursorPredictionEvent extends __protoMessage3134 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RejectCursorPredictionEvent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RejectCursorPredictionEvent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RejectCursorPredictionEvent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RejectCursorPredictionEvent, a, b2);
      }
      static $() {
        return ["RejectCursorPredictionEvent|1 cursor_prediction #0|2 point_in_time_model #1", CursorPrediction, PointInTimeModel];
      }
    };
    MaybeDefinedPointInTimeModel = class _MaybeDefinedPointInTimeModel extends __protoMessage3134 {
      constructor(data) {
        super();
        this.modelVersion = 0;
        this.relativePath = "";
        this.modelId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _MaybeDefinedPointInTimeModel().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _MaybeDefinedPointInTimeModel().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _MaybeDefinedPointInTimeModel().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MaybeDefinedPointInTimeModel, a, b2);
      }
      static $() {
        return ["MaybeDefinedPointInTimeModel|1 model_uuid 9?|2 model_version 5|3 relative_path 9|4 model_id 9"];
      }
    };
    PointInTimeModel = class _PointInTimeModel extends __protoMessage3134 {
      constructor(data) {
        super();
        this.modelUuid = "";
        this.modelVersion = 0;
        this.relativePath = "";
        this.modelId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PointInTimeModel().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PointInTimeModel().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PointInTimeModel().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PointInTimeModel, a, b2);
      }
      static $() {
        return ["PointInTimeModel|1 model_uuid 9|2 model_version 5|3 relative_path 9|4 model_id 9"];
      }
    };
    CppManualTriggerEventNew = class _CppManualTriggerEventNew extends __protoMessage3134 {
      constructor(data) {
        super();
        this.lineNumberOneIndexed = 0;
        this.columnNumberOneIndexed = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CppManualTriggerEventNew().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CppManualTriggerEventNew().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CppManualTriggerEventNew().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CppManualTriggerEventNew, a, b2);
      }
      static $() {
        return ["CppManualTriggerEventNew|1 line_number_one_indexed 5|2 column_number_one_indexed 5|7 point_in_time_model #0", PointInTimeModel];
      }
    };
    CppStoppedTrackingModelEvent = class _CppStoppedTrackingModelEvent extends __protoMessage3134 {
      constructor(data) {
        super();
        this.modelUuid = "";
        this.relativePath = "";
        this.reason = CppStoppedTrackingModelEvent_StoppedTrackingModelReason.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CppStoppedTrackingModelEvent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CppStoppedTrackingModelEvent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CppStoppedTrackingModelEvent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CppStoppedTrackingModelEvent, a, b2);
      }
      static $() {
        return ["CppStoppedTrackingModelEvent|1 model_uuid 9|2 relative_path 9|3 reason #0", CppStoppedTrackingModelEvent_StoppedTrackingModelReason];
      }
    };
    CppStoppedTrackingModelEvent_StoppedTrackingModelReason = enumType2(proto3, __protoPackage142, "CppStoppedTrackingModelEvent.StoppedTrackingModelReason", [[0, "UNSPECIFIED"], [1, "FILE_TOO_BIG"], [2, "FILE_DISPOSED"], [3, "CHANGE_TOO_BIG"]], 1);
    CppLinterErrorEvent = class _CppLinterErrorEvent extends __protoMessage3134 {
      constructor(data) {
        super();
        this.addedErrors = [];
        this.removedErrors = [];
        this.errors = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CppLinterErrorEvent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CppLinterErrorEvent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CppLinterErrorEvent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CppLinterErrorEvent, a, b2);
      }
      static $() {
        return ["CppLinterErrorEvent|1 point_in_time_model #0|2 added_errors #1*|3 removed_errors #1*|4 errors #1*", PointInTimeModel, LinterError];
      }
    };
    CppDebouncedCursorMovementEvent = class _CppDebouncedCursorMovementEvent extends __protoMessage3134 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CppDebouncedCursorMovementEvent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CppDebouncedCursorMovementEvent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CppDebouncedCursorMovementEvent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CppDebouncedCursorMovementEvent, a, b2);
      }
      static $() {
        return ["CppDebouncedCursorMovementEvent|1 point_in_time_model #0|2 cursor_position #1", PointInTimeModel, OneIndexedPosition];
      }
    };
    CppEditorChangedEvent = class _CppEditorChangedEvent extends __protoMessage3134 {
      constructor(data) {
        super();
        this.visibleRanges = [];
        this.editorId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CppEditorChangedEvent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CppEditorChangedEvent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CppEditorChangedEvent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CppEditorChangedEvent, a, b2);
      }
      static $() {
        return ["CppEditorChangedEvent|1 point_in_time_model #0|2 cursor_position #1|3 visible_ranges #2*|4 editor_id 9", PointInTimeModel, OneIndexedPosition, IRange];
      }
    };
    CppCopyEvent = class _CppCopyEvent extends __protoMessage3134 {
      constructor(data) {
        super();
        this.clipboardContents = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CppCopyEvent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CppCopyEvent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CppCopyEvent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CppCopyEvent, a, b2);
      }
      static $() {
        return ["CppCopyEvent|1 clipboard_contents 9"];
      }
    };
    CppQuickActionCommand = class _CppQuickActionCommand extends __protoMessage3134 {
      constructor(data) {
        super();
        this.title = "";
        this.id = "";
        this.arguments = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CppQuickActionCommand().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CppQuickActionCommand().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CppQuickActionCommand().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CppQuickActionCommand, a, b2);
      }
      static $() {
        return ["CppQuickActionCommand|1 title 9|2 id 9|3 arguments 9*"];
      }
    };
    CppQuickAction = class _CppQuickAction extends __protoMessage3134 {
      constructor(data) {
        super();
        this.title = "";
        this.edits = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CppQuickAction().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CppQuickAction().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CppQuickAction().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CppQuickAction, a, b2);
      }
      static $() {
        return ["CppQuickAction|1 title 9|2 edits #0*|3 is_preferred 8?|4 command #1", CppQuickAction_Edit, CppQuickActionCommand];
      }
    };
    CppQuickAction_Edit = class _CppQuickAction_Edit extends __protoMessage3134 {
      constructor(data) {
        super();
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CppQuickAction_Edit().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CppQuickAction_Edit().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CppQuickAction_Edit().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CppQuickAction_Edit, a, b2);
      }
      static $() {
        return ["CppQuickAction.Edit|1 text 9|2 range #0", IRange];
      }
    };
    CppChangeQuickActionEvent = class _CppChangeQuickActionEvent extends __protoMessage3134 {
      constructor(data) {
        super();
        this.added = [];
        this.removed = [];
        this.actions = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CppChangeQuickActionEvent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CppChangeQuickActionEvent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CppChangeQuickActionEvent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CppChangeQuickActionEvent, a, b2);
      }
      static $() {
        return ["CppChangeQuickActionEvent|1 point_in_time_model #0|2 added #1*|3 removed #1*|4 actions #1*", PointInTimeModel, CppQuickAction];
      }
    };
    CppQuickActionFireEvent = class _CppQuickActionFireEvent extends __protoMessage3134 {
      constructor(data) {
        super();
        this.actionIdentifier = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CppQuickActionFireEvent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CppQuickActionFireEvent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CppQuickActionFireEvent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CppQuickActionFireEvent, a, b2);
      }
      static $() {
        return ["CppQuickActionFireEvent|1 point_in_time_model #0|2 quick_action_command #1 action_identifier|3 quick_action_event #2 action_identifier", PointInTimeModel, CppQuickActionCommand, CppQuickAction];
      }
    };
    CmdKEvent = class _CmdKEvent extends __protoMessage3134 {
      constructor(data) {
        super();
        this.requestId = "";
        this.eventType = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CmdKEvent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CmdKEvent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CmdKEvent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CmdKEvent, a, b2);
      }
      static $() {
        return ["CmdKEvent|1 point_in_time_model #0|2 request_id 9|20 prompt_bar_id 9?|3 submit_prompt #1 event_type|4 end_of_generation #2 event_type|5 interrupt_generation #3 event_type|6 accept_all #4 event_type|7 reject_all #5 event_type|8 reject_partial_diff #6 event_type|9 accept_partial_diff #7 event_type|10 after_reject #8 event_type", PointInTimeModel, CmdKEvent_SubmitPrompt, CmdKEvent_EndOfGeneration, CmdKEvent_InterruptGeneration, CmdKEvent_AcceptDiffs, CmdKEvent_RejectDiffs, CmdKEvent_RejectPartialDiff, CmdKEvent_AcceptPartialDiff, CmdKEvent_AfterReject];
      }
    };
    CmdKEvent_SubmitPrompt = class _CmdKEvent_SubmitPrompt extends __protoMessage3134 {
      constructor(data) {
        super();
        this.originalText = "";
        this.prompt = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CmdKEvent_SubmitPrompt().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CmdKEvent_SubmitPrompt().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CmdKEvent_SubmitPrompt().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CmdKEvent_SubmitPrompt, a, b2);
      }
      static $() {
        return ["CmdKEvent.SubmitPrompt|1 original_range #0|2 original_text 9|3 prompt 9", IRange];
      }
    };
    CmdKEvent_EndOfGeneration = class _CmdKEvent_EndOfGeneration extends __protoMessage3134 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CmdKEvent_EndOfGeneration().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CmdKEvent_EndOfGeneration().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CmdKEvent_EndOfGeneration().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CmdKEvent_EndOfGeneration, a, b2);
      }
      static $() {
        return ["CmdKEvent.EndOfGeneration"];
      }
    };
    CmdKEvent_InterruptGeneration = class _CmdKEvent_InterruptGeneration extends __protoMessage3134 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CmdKEvent_InterruptGeneration().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CmdKEvent_InterruptGeneration().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CmdKEvent_InterruptGeneration().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CmdKEvent_InterruptGeneration, a, b2);
      }
      static $() {
        return ["CmdKEvent.InterruptGeneration"];
      }
    };
    CmdKEvent_AcceptDiffs = class _CmdKEvent_AcceptDiffs extends __protoMessage3134 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CmdKEvent_AcceptDiffs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CmdKEvent_AcceptDiffs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CmdKEvent_AcceptDiffs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CmdKEvent_AcceptDiffs, a, b2);
      }
      static $() {
        return ["CmdKEvent.AcceptDiffs"];
      }
    };
    CmdKEvent_RejectDiffs = class _CmdKEvent_RejectDiffs extends __protoMessage3134 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CmdKEvent_RejectDiffs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CmdKEvent_RejectDiffs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CmdKEvent_RejectDiffs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CmdKEvent_RejectDiffs, a, b2);
      }
      static $() {
        return ["CmdKEvent.RejectDiffs|1 actor_request_id 9?|2 silent 8?"];
      }
    };
    CmdKEvent_AcceptPartialDiff = class _CmdKEvent_AcceptPartialDiff extends __protoMessage3134 {
      constructor(data) {
        super();
        this.greenLines = [];
        this.redLines = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CmdKEvent_AcceptPartialDiff().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CmdKEvent_AcceptPartialDiff().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CmdKEvent_AcceptPartialDiff().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CmdKEvent_AcceptPartialDiff, a, b2);
      }
      static $() {
        return ["CmdKEvent.AcceptPartialDiff|1 green_range #0|2 green_lines 9*|3 red_lines 9*", IRange];
      }
    };
    CmdKEvent_RejectPartialDiff = class _CmdKEvent_RejectPartialDiff extends __protoMessage3134 {
      constructor(data) {
        super();
        this.greenLines = [];
        this.redLines = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CmdKEvent_RejectPartialDiff().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CmdKEvent_RejectPartialDiff().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CmdKEvent_RejectPartialDiff().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CmdKEvent_RejectPartialDiff, a, b2);
      }
      static $() {
        return ["CmdKEvent.RejectPartialDiff|1 green_range #0|2 green_lines 9*|3 red_lines 9*", IRange];
      }
    };
    CmdKEvent_AfterReject = class _CmdKEvent_AfterReject extends __protoMessage3134 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CmdKEvent_AfterReject().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CmdKEvent_AfterReject().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CmdKEvent_AfterReject().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CmdKEvent_AfterReject, a, b2);
      }
      static $() {
        return ["CmdKEvent.AfterReject"];
      }
    };
    ChatEvent = class _ChatEvent extends __protoMessage3134 {
      constructor(data) {
        super();
        this.requestId = "";
        this.eventType = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ChatEvent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ChatEvent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ChatEvent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ChatEvent, a, b2);
      }
      static $() {
        return ["ChatEvent|1 request_id 9|2 submit_prompt #0 event_type|3 end_of_any_generation #1 event_type|4 end_of_uninterrupted_generation #2 event_type", ChatEvent_SubmitPrompt, ChatEvent_EndOfAnyGeneration, ChatEvent_EndOfUninterruptedGeneration];
      }
    };
    ChatEvent_SubmitPrompt = class _ChatEvent_SubmitPrompt extends __protoMessage3134 {
      constructor(data) {
        super();
        this.prompt = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ChatEvent_SubmitPrompt().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ChatEvent_SubmitPrompt().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ChatEvent_SubmitPrompt().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ChatEvent_SubmitPrompt, a, b2);
      }
      static $() {
        return ["ChatEvent.SubmitPrompt|1 prompt 9"];
      }
    };
    ChatEvent_EndOfAnyGeneration = class _ChatEvent_EndOfAnyGeneration extends __protoMessage3134 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ChatEvent_EndOfAnyGeneration().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ChatEvent_EndOfAnyGeneration().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ChatEvent_EndOfAnyGeneration().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ChatEvent_EndOfAnyGeneration, a, b2);
      }
      static $() {
        return ["ChatEvent.EndOfAnyGeneration"];
      }
    };
    ChatEvent_EndOfUninterruptedGeneration = class _ChatEvent_EndOfUninterruptedGeneration extends __protoMessage3134 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ChatEvent_EndOfUninterruptedGeneration().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ChatEvent_EndOfUninterruptedGeneration().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ChatEvent_EndOfUninterruptedGeneration().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ChatEvent_EndOfUninterruptedGeneration, a, b2);
      }
      static $() {
        return ["ChatEvent.EndOfUninterruptedGeneration"];
      }
    };
    BugBotLinterEvent = class _BugBotLinterEvent extends __protoMessage3134 {
      constructor(data) {
        super();
        this.requestId = "";
        this.eventType = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BugBotLinterEvent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BugBotLinterEvent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BugBotLinterEvent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BugBotLinterEvent, a, b2);
      }
      static $() {
        return ["BugBotLinterEvent|1 request_id 9|2 point_in_time_model #0|3 lint_generated #1 event_type|4 lint_dismissed #2 event_type|5 user_feedback #3 event_type|6 viewed_report #4 event_type|7 unviewed_report #5 event_type|8 started #6 event_type|9 not_shown_because_heuristic #7 event_type", PointInTimeModel, BugBotLinterEvent_LintGenerated, BugBotLinterEvent_LintDismissed, BugBotLinterEvent_UserFeedback, BugBotLinterEvent_ViewedReport, BugBotLinterEvent_UnviewedReport, BugBotLinterEvent_Started, BugBotLinterEvent_NotShownBecauseHeuristic];
      }
    };
    BugBotLinterEvent_Started = class _BugBotLinterEvent_Started extends __protoMessage3134 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BugBotLinterEvent_Started().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BugBotLinterEvent_Started().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BugBotLinterEvent_Started().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BugBotLinterEvent_Started, a, b2);
      }
      static $() {
        return ["BugBotLinterEvent.Started"];
      }
    };
    BugBotLinterEvent_LintGenerated = class _BugBotLinterEvent_LintGenerated extends __protoMessage3134 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BugBotLinterEvent_LintGenerated().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BugBotLinterEvent_LintGenerated().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BugBotLinterEvent_LintGenerated().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BugBotLinterEvent_LintGenerated, a, b2);
      }
      static $() {
        return ["BugBotLinterEvent.LintGenerated|1 bug_report #0", BugReport];
      }
    };
    BugBotLinterEvent_LintDismissed = class _BugBotLinterEvent_LintDismissed extends __protoMessage3134 {
      constructor(data) {
        super();
        this.bugReportId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BugBotLinterEvent_LintDismissed().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BugBotLinterEvent_LintDismissed().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BugBotLinterEvent_LintDismissed().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BugBotLinterEvent_LintDismissed, a, b2);
      }
      static $() {
        return ["BugBotLinterEvent.LintDismissed|1 bug_report_id 9"];
      }
    };
    BugBotLinterEvent_UserFeedback = class _BugBotLinterEvent_UserFeedback extends __protoMessage3134 {
      constructor(data) {
        super();
        this.bugReportId = "";
        this.feedback = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BugBotLinterEvent_UserFeedback().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BugBotLinterEvent_UserFeedback().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BugBotLinterEvent_UserFeedback().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BugBotLinterEvent_UserFeedback, a, b2);
      }
      static $() {
        return ["BugBotLinterEvent.UserFeedback|1 bug_report_id 9|2 feedback 9"];
      }
    };