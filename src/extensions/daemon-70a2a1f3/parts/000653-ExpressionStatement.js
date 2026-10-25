CppEditHistoryStatusResponse = class _CppEditHistoryStatusResponse extends __protoMessage3134 {
      constructor(data) {
        super();
        this.on = false;
        this.onlyIfExplicit = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CppEditHistoryStatusResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CppEditHistoryStatusResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CppEditHistoryStatusResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CppEditHistoryStatusResponse, a, b2);
      }
      static $() {
        return ["CppEditHistoryStatusResponse|1 on 8|2 only_if_explicit 8"];
      }
    };
    BlockDiffPatch = class _BlockDiffPatch extends __protoMessage3134 {
      constructor(data) {
        super();
        this.changes = [];
        this.relativePath = "";
        this.modelUuid = "";
        this.startFromChangeIndex = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BlockDiffPatch().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BlockDiffPatch().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BlockDiffPatch().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BlockDiffPatch, a, b2);
      }
      static $() {
        return ["BlockDiffPatch|1 start_model_window #0|3 changes #1*|4 relative_path 9|7 model_uuid 9|5 start_from_change_index 5", BlockDiffPatch_ModelWindow, BlockDiffPatch_Change];
      }
    };
    BlockDiffPatch_Change = class _BlockDiffPatch_Change extends __protoMessage3134 {
      constructor(data) {
        super();
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BlockDiffPatch_Change().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BlockDiffPatch_Change().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BlockDiffPatch_Change().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BlockDiffPatch_Change, a, b2);
      }
      static $() {
        return ["BlockDiffPatch.Change|1 text 9|2 range #0", IRange];
      }
    };
    BlockDiffPatch_ModelWindow = class _BlockDiffPatch_ModelWindow extends __protoMessage3134 {
      constructor(data) {
        super();
        this.lines = [];
        this.startLineNumber = 0;
        this.endLineNumber = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BlockDiffPatch_ModelWindow().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BlockDiffPatch_ModelWindow().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BlockDiffPatch_ModelWindow().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BlockDiffPatch_ModelWindow, a, b2);
      }
      static $() {
        return ["BlockDiffPatch.ModelWindow|1 lines 9*|2 start_line_number 5|3 end_line_number 5"];
      }
    };
    CppHistoryAppendEvent = class _CppHistoryAppendEvent extends __protoMessage3134 {
      constructor(data) {
        super();
        this.event = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CppHistoryAppendEvent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CppHistoryAppendEvent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CppHistoryAppendEvent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CppHistoryAppendEvent, a, b2);
      }
      static $() {
        return ["CppHistoryAppendEvent|1 model_change #0 event|2 accept_event #1 event|3 reject_event #2 event|4 manual_trigger_event #3 event|10 final_model_hash 9?", ModelChange, CppAcceptEvent, CppRejectEvent, CppManualTriggerEvent];
      }
    };
    CppManualTriggerEvent = class _CppManualTriggerEvent extends __protoMessage3134 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CppManualTriggerEvent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CppManualTriggerEvent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CppManualTriggerEvent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CppManualTriggerEvent, a, b2);
      }
      static $() {
        return ["CppManualTriggerEvent|2 position #0", CursorPosition];
      }
    };
    CppAcceptEvent = class _CppAcceptEvent extends __protoMessage3134 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CppAcceptEvent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CppAcceptEvent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CppAcceptEvent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CppAcceptEvent, a, b2);
      }
      static $() {
        return ["CppAcceptEvent|1 cpp_suggestion #0", CppSuggestion];
      }
    };
    CppRejectEvent = class _CppRejectEvent extends __protoMessage3134 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CppRejectEvent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CppRejectEvent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CppRejectEvent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CppRejectEvent, a, b2);
      }
      static $() {
        return ["CppRejectEvent|1 cpp_suggestion #0", CppSuggestion];
      }
    };
    CppSuggestion = class _CppSuggestion extends __protoMessage3134 {
      constructor(data) {
        super();
        this.suggestionText = "";
        this.seen = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CppSuggestion().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CppSuggestion().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CppSuggestion().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CppSuggestion, a, b2);
      }
      static $() {
        return ["CppSuggestion|1 suggestion_text 9|2 range #0|5 seen 8|6 editor_selection_before_peek #1|7 binding_id 9?", IRange, SelectionWithOrientation];
      }
    };
    TerminalEvent = class _TerminalEvent extends __protoMessage3134 {
      constructor(data) {
        super();
        this.uri = "";
        this.event = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TerminalEvent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TerminalEvent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TerminalEvent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TerminalEvent, a, b2);
      }
      static $() {
        return ["TerminalEvent|1 uri 9|2 create #0 event|3 exit #1 event|4 command_start #2 event|5 command_finish #3 event", TerminalEvent_Create, TerminalEvent_Exit, TerminalEvent_CommandStart, TerminalEvent_CommandFinish];
      }
    };
    TerminalEvent_Create = class _TerminalEvent_Create extends __protoMessage3134 {
      constructor(data) {
        super();
        this.isRemote = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TerminalEvent_Create().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TerminalEvent_Create().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TerminalEvent_Create().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TerminalEvent_Create, a, b2);
      }
      static $() {
        return ["TerminalEvent.Create|1 is_remote 8"];
      }
    };
    TerminalEvent_Exit = class _TerminalEvent_Exit extends __protoMessage3134 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TerminalEvent_Exit().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TerminalEvent_Exit().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TerminalEvent_Exit().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TerminalEvent_Exit, a, b2);
      }
      static $() {
        return ["TerminalEvent.Exit|1 exit_code 5?"];
      }
    };
    TerminalEvent_CommandStart = class _TerminalEvent_CommandStart extends __protoMessage3134 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TerminalEvent_CommandStart().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TerminalEvent_CommandStart().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TerminalEvent_CommandStart().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TerminalEvent_CommandStart, a, b2);
      }
      static $() {
        return ["TerminalEvent.CommandStart|1 point_in_time_model #0|2 cwd 9?", PointInTimeModel];
      }
    };
    TerminalEvent_CommandFinish = class _TerminalEvent_CommandFinish extends __protoMessage3134 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TerminalEvent_CommandFinish().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TerminalEvent_CommandFinish().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TerminalEvent_CommandFinish().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TerminalEvent_CommandFinish, a, b2);
      }
      static $() {
        return ["TerminalEvent.CommandFinish|1 point_in_time_model #0|2 exit_code 5?", PointInTimeModel];
      }
    };
    BrowserEvent = class _BrowserEvent extends __protoMessage3134 {
      constructor(data) {
        super();
        this.viewId = "";
        this.event = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BrowserEvent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BrowserEvent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BrowserEvent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BrowserEvent, a, b2);
      }
      static $() {
        return ["BrowserEvent|1 view_id 9|2 tab_created #0 event|3 tab_closed #1 event|4 navigation #2 event|5 tool_action #3 event", BrowserEvent_TabCreated, BrowserEvent_TabClosed, BrowserEvent_Navigation, BrowserEvent_ToolAction];
      }
    };
    BrowserEvent_TabCreated = class _BrowserEvent_TabCreated extends __protoMessage3134 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BrowserEvent_TabCreated().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BrowserEvent_TabCreated().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BrowserEvent_TabCreated().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BrowserEvent_TabCreated, a, b2);
      }
      static $() {
        return ["BrowserEvent.TabCreated"];
      }
    };
    BrowserEvent_TabClosed = class _BrowserEvent_TabClosed extends __protoMessage3134 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BrowserEvent_TabClosed().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BrowserEvent_TabClosed().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BrowserEvent_TabClosed().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BrowserEvent_TabClosed, a, b2);
      }
      static $() {
        return ["BrowserEvent.TabClosed"];
      }
    };
    BrowserEvent_Navigation = class _BrowserEvent_Navigation extends __protoMessage3134 {
      constructor(data) {
        super();
        this.url = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BrowserEvent_Navigation().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BrowserEvent_Navigation().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BrowserEvent_Navigation().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BrowserEvent_Navigation, a, b2);
      }
      static $() {
        return ["BrowserEvent.Navigation|1 url 9|2 title 9?"];
      }
    };
    BrowserEvent_ToolAction = class _BrowserEvent_ToolAction extends __protoMessage3134 {
      constructor(data) {
        super();
        this.toolName = "";
        this.argsJson = "";
        this.source = BrowserEvent_ToolAction_Source.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BrowserEvent_ToolAction().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BrowserEvent_ToolAction().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BrowserEvent_ToolAction().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BrowserEvent_ToolAction, a, b2);
      }
      static $() {
        return ["BrowserEvent.ToolAction|1 tool_name 9|2 args_json 9|3 success 8?|4 post_snapshot_yaml 9?|5 post_url 9?|6 post_title 9?|7 source #0", BrowserEvent_ToolAction_Source];
      }
    };
    BrowserEvent_ToolAction_Source = enumType2(proto3, __protoPackage142, "BrowserEvent.ToolAction.Source", [[0, "UNSPECIFIED"], [1, "MCP_TOOL"], [2, "MANUAL_USER"]], 1);
    NtpEvent = class _NtpEvent extends __protoMessage3134 {
      constructor(data) {
        super();
        this.originateTimestamp = 0;
        this.receiveTimestamp = 0;
        this.transmitTimestamp = 0;
        this.destinationTimestamp = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _NtpEvent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _NtpEvent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _NtpEvent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_NtpEvent, a, b2);
      }
      static $() {
        return ["NtpEvent|1 originate_timestamp 1|2 receive_timestamp 1|3 transmit_timestamp 1|4 destination_timestamp 1"];
      }
    };
    RepoEvent = class _RepoEvent extends __protoMessage3134 {
      constructor(data) {
        super();
        this.repoOwner = "";
        this.repoName = "";
        this.eventType = RepoEvent_Type.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RepoEvent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RepoEvent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RepoEvent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RepoEvent, a, b2);
      }
      static $() {
        return ["RepoEvent|1 repo_owner 9|2 repo_name 9|3 event_type #0", RepoEvent_Type];
      }
    };
    RepoEvent_Type = enumType2(proto3, __protoPackage142, "RepoEvent.Type", [[0, "UNSPECIFIED"], [1, "SYNCED"], [2, "LOADING"], [3, "INDEXING_SETUP"], [4, "INDEXING_INIT_FROM_SIMILAR_CODEBASE"], [5, "PAUSED"], [6, "INDEXING"], [7, "ERROR"], [8, "NOT_AUTO_INDEXING"], [9, "NOT_INDEXED"]], 1);
    GitEvent = class _GitEvent extends __protoMessage3134 {
      constructor(data) {
        super();
        this.operationType = GitEvent_OperationType.UNSPECIFIED;
        this.repositoryPath = "";
        this.operationSuccess = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GitEvent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GitEvent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GitEvent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GitEvent, a, b2);
      }
      static $() {
        return ["GitEvent|1 operation_type #0|2 repository_path 9|3 operation_success 8|4 branch_name 9?|5 error_message 9?|6 is_default_branch 8?|7 default_branch_name 9?|8 commit_hash 9?|9 previous_commit_hash 9?|10 remote_url 9?", GitEvent_OperationType];
      }
    };
    GitEvent_OperationType = enumType2(proto3, __protoPackage142, "GitEvent.OperationType", [[0, "UNSPECIFIED"], [1, "COMMIT"], [2, "CHECKOUT"], [3, "PULL"], [4, "FETCH"], [5, "MERGE"], [6, "REBASE"], [7, "STASH"], [8, "BRANCH"], [9, "TAG"]], 1);
    WorktreeEvent = class _WorktreeEvent extends __protoMessage3134 {
      constructor(data) {
        super();
        this.eventType = WorktreeEvent_EventType.UNSPECIFIED;
        this.allWorktreePaths = [];
        this.worktreeComposerMappings = [];
        this.backgroundAgentComposerMappings = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WorktreeEvent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WorktreeEvent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WorktreeEvent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WorktreeEvent, a, b2);
      }
      static $() {
        return ["WorktreeEvent|1 event_type #0|2 model_name 9?|3 best_of_n_group_id 9?|4 all_worktree_paths 9*|5 applied_worktree_path 9?|6 worktree_composer_mappings #1*|7 background_agent_composer_mappings #2*|8 applied_composer_id 9?|9 viewed_composer_id 9?", WorktreeEvent_EventType, WorktreeEvent_WorktreeComposerMapping, WorktreeEvent_BackgroundAgentComposerMapping];
      }
    };
    WorktreeEvent_EventType = enumType2(proto3, __protoPackage142, "WorktreeEvent.EventType", [[0, "UNSPECIFIED"], [1, "APPLY_TO_MAIN"], [2, "UNDO_APPLY"], [3, "VIEW_SUBCOMPOSER"]], 1);
    WorktreeEvent_WorktreeComposerMapping = class _WorktreeEvent_WorktreeComposerMapping extends __protoMessage3134 {
      constructor(data) {
        super();
        this.worktreePath = "";
        this.composerId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WorktreeEvent_WorktreeComposerMapping().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WorktreeEvent_WorktreeComposerMapping().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WorktreeEvent_WorktreeComposerMapping().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WorktreeEvent_WorktreeComposerMapping, a, b2);
      }
      static $() {
        return ["WorktreeEvent.WorktreeComposerMapping|1 worktree_path 9|2 composer_id 9"];
      }
    };
    WorktreeEvent_BackgroundAgentComposerMapping = class _WorktreeEvent_BackgroundAgentComposerMapping extends __protoMessage3134 {
      constructor(data) {
        super();
        this.bcId = "";
        this.composerId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WorktreeEvent_BackgroundAgentComposerMapping().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WorktreeEvent_BackgroundAgentComposerMapping().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WorktreeEvent_BackgroundAgentComposerMapping().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WorktreeEvent_BackgroundAgentComposerMapping, a, b2);
      }
      static $() {
        return ["WorktreeEvent.BackgroundAgentComposerMapping|1 bc_id 9|2 composer_id 9"];
      }
    };
    ReviewChangesOpenedEvent = class _ReviewChangesOpenedEvent extends __protoMessage3134 {
      constructor(data) {
        super();
        this.composerId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReviewChangesOpenedEvent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReviewChangesOpenedEvent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReviewChangesOpenedEvent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReviewChangesOpenedEvent, a, b2);
      }
      static $() {
        return ["ReviewChangesOpenedEvent|1 composer_id 9|2 best_of_n_group_id 9?"];
      }
    };
    ToolCallEvent = class _ToolCallEvent extends __protoMessage3134 {
      constructor(data) {
        super();
        this.toolCallId = "";
        this.requestId = "";
        this.toolName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ToolCallEvent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ToolCallEvent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ToolCallEvent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ToolCallEvent, a, b2);
      }
      static $() {
        return ["ToolCallEvent|1 tool_call_id 9|2 request_id 9|3 tool_name 9"];
      }
    };
    SearchMatch = class _SearchMatch extends __protoMessage3134 {
      constructor(data) {
        super();
        this.lineNumber = 0;
        this.column = 0;
        this.matchText = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SearchMatch().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SearchMatch().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SearchMatch().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SearchMatch, a, b2);
      }
      static $() {
        return ["SearchMatch|1 line_number 5|2 column 5|3 match_text 9"];
      }
    };
    SearchResultFile = class _SearchResultFile extends __protoMessage3134 {
      constructor(data) {
        super();
        this.filePath = "";
        this.matchCount = 0;
        this.matches = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SearchResultFile().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SearchResultFile().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SearchResultFile().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SearchResultFile, a, b2);
      }
      static $() {
        return ["SearchResultFile|1 file_path 9|2 match_count 5|3 matches #0*", SearchMatch];
      }
    };
    SearchEvent = class _SearchEvent extends __protoMessage3134 {
      constructor(data) {
        super();
        this.query = "";
        this.resultCount = 0;
        this.fileCount = 0;
        this.isRegex = false;
        this.isCaseSensitive = false;
        this.isWholeWord = false;
        this.durationMs = 0;
        this.results = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SearchEvent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SearchEvent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SearchEvent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SearchEvent, a, b2);
      }
      static $() {
        return ["SearchEvent|1 query 9|2 result_count 5|3 file_count 5|4 is_regex 8|5 is_case_sensitive 8|6 is_whole_word 8|7 files_to_include 9?|8 files_to_exclude 9?|9 duration_ms 5|10 results #0*", SearchResultFile];
      }
    };