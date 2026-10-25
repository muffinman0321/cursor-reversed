AddAsyncFollowupBackgroundComposerResponse = class _AddAsyncFollowupBackgroundComposerResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.runId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AddAsyncFollowupBackgroundComposerResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AddAsyncFollowupBackgroundComposerResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AddAsyncFollowupBackgroundComposerResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AddAsyncFollowupBackgroundComposerResponse, a, b2);
      }
      static $() {
        return ["AddAsyncFollowupBackgroundComposerResponse|1 run_id 9"];
      }
    };
    InjectBackgroundComposerContextRequest = class _InjectBackgroundComposerContextRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        this.source = BackgroundComposerSource.UNSPECIFIED;
        this.promoteFollowupId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InjectBackgroundComposerContextRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InjectBackgroundComposerContextRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InjectBackgroundComposerContextRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InjectBackgroundComposerContextRequest, a, b2);
      }
      static $() {
        return ["InjectBackgroundComposerContextRequest|1 bc_id 9|2 inject_context_action #0|3 source #1|4 followup_message #2|5 promote_followup_id 9|6 expected_scope #3", InjectContextAction, BackgroundComposerSource, ConversationMessage, CloudAgentRequestScope];
      }
    };
    InjectBackgroundComposerContextResponse = class _InjectBackgroundComposerContextResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.outcome = InjectBackgroundComposerContextResponse_Outcome.UNSPECIFIED;
        this.queuedRunId = "";
        this.fallbackReason = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InjectBackgroundComposerContextResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InjectBackgroundComposerContextResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InjectBackgroundComposerContextResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InjectBackgroundComposerContextResponse, a, b2);
      }
      static $() {
        return ["InjectBackgroundComposerContextResponse|1 outcome #0|2 queued_run_id 9|3 fallback_reason 9", InjectBackgroundComposerContextResponse_Outcome];
      }
    };
    InjectBackgroundComposerContextResponse_Outcome = enumType2(proto3, __protoPackage155, "InjectBackgroundComposerContextResponse.Outcome", [[0, "UNSPECIFIED"], [1, "QUEUED"], [2, "QUEUED_FOR_NEXT_TURN"], [3, "REJECTED"]], 1);
    SubmitInteractionResponseBackgroundComposerRequest = class _SubmitInteractionResponseBackgroundComposerRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SubmitInteractionResponseBackgroundComposerRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SubmitInteractionResponseBackgroundComposerRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SubmitInteractionResponseBackgroundComposerRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SubmitInteractionResponseBackgroundComposerRequest, a, b2);
      }
      static $() {
        return ["SubmitInteractionResponseBackgroundComposerRequest|1 bc_id 9|2 interaction_response #0|3 ask_question_tool_call_id 9?|4 interaction_id 9?", InteractionResponse];
      }
    };
    SubmitInteractionResponseBackgroundComposerResponse = class _SubmitInteractionResponseBackgroundComposerResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.resolutionOutcome = SubmitInteractionResponseBackgroundComposerResponse_ResolutionOutcome.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SubmitInteractionResponseBackgroundComposerResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SubmitInteractionResponseBackgroundComposerResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SubmitInteractionResponseBackgroundComposerResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SubmitInteractionResponseBackgroundComposerResponse, a, b2);
      }
      static $() {
        return ["SubmitInteractionResponseBackgroundComposerResponse|1 resolution_outcome #0", SubmitInteractionResponseBackgroundComposerResponse_ResolutionOutcome];
      }
    };
    SubmitInteractionResponseBackgroundComposerResponse_ResolutionOutcome = enumType2(proto3, __protoPackage155, "SubmitInteractionResponseBackgroundComposerResponse.ResolutionOutcome", [[0, "UNSPECIFIED"], [1, "SIGNAL_ENQUEUED"], [2, "NOT_PAUSED"], [3, "QUERY_ID_SIGNAL_ENQUEUED"], [4, "ANSWER_ENQUEUED"]], 1);
    ListPendingFollowupsRequest = class _ListPendingFollowupsRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListPendingFollowupsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListPendingFollowupsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListPendingFollowupsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListPendingFollowupsRequest, a, b2);
      }
      static $() {
        return ["ListPendingFollowupsRequest|1 bc_id 9|2 expected_scope #0", CloudAgentRequestScope];
      }
    };
    PendingFollowup = class _PendingFollowup extends __protoMessage3146 {
      constructor(data) {
        super();
        this.followupId = "";
        this.text = "";
        this.richText = "";
        this.createdAtMs = protoInt64.zero;
        this.source = BackgroundComposerSource.UNSPECIFIED;
        this.cursorCommands = [];
        this.cursorCommandsExplicitlySet = false;
        this.pastChats = [];
        this.pastChatsExplicitlySet = false;
        this.blobData = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PendingFollowup().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PendingFollowup().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PendingFollowup().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PendingFollowup, a, b2);
      }
      static $() {
        return ["PendingFollowup|1 followup_id 9|2 text 9|3 rich_text 9|4 created_at_ms 3|5 source #0|6 cursor_commands #1*|7 cursor_commands_explicitly_set 8|8 past_chats #2*|9 past_chats_explicitly_set 8|10 conversation_action #3?|11 blob_data #4*|12 use_experimental_model_opt_out 8?", BackgroundComposerSource, SelectedCursorCommand, SelectedPastChat, ConversationAction, BlobData];
      }
    };
    ListPendingFollowupsResponse = class _ListPendingFollowupsResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.pendingFollowups = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListPendingFollowupsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListPendingFollowupsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListPendingFollowupsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListPendingFollowupsResponse, a, b2);
      }
      static $() {
        return ["ListPendingFollowupsResponse|1 pending_followups #0*", PendingFollowup];
      }
    };
    UpdatePendingFollowupRequest = class _UpdatePendingFollowupRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        this.followupId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdatePendingFollowupRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdatePendingFollowupRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdatePendingFollowupRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdatePendingFollowupRequest, a, b2);
      }
      static $() {
        return ["UpdatePendingFollowupRequest|1 bc_id 9|2 followup_id 9|3 updated_message #0|4 expected_scope #1", ConversationMessage, CloudAgentRequestScope];
      }
    };
    UpdatePendingFollowupResponse = class _UpdatePendingFollowupResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.success = false;
        this.errorMessage = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdatePendingFollowupResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdatePendingFollowupResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdatePendingFollowupResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdatePendingFollowupResponse, a, b2);
      }
      static $() {
        return ["UpdatePendingFollowupResponse|1 success 8|2 error_message 9"];
      }
    };
    DeletePendingFollowupRequest = class _DeletePendingFollowupRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        this.followupId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeletePendingFollowupRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeletePendingFollowupRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeletePendingFollowupRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeletePendingFollowupRequest, a, b2);
      }
      static $() {
        return ["DeletePendingFollowupRequest|1 bc_id 9|2 followup_id 9|3 expected_scope #0", CloudAgentRequestScope];
      }
    };
    DeletePendingFollowupResponse = class _DeletePendingFollowupResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.success = false;
        this.errorMessage = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeletePendingFollowupResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeletePendingFollowupResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeletePendingFollowupResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeletePendingFollowupResponse, a, b2);
      }
      static $() {
        return ["DeletePendingFollowupResponse|1 success 8|2 error_message 9"];
      }
    };
    ReorderPendingFollowupRequest = class _ReorderPendingFollowupRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        this.followupId = "";
        this.targetFollowupId = "";
        this.insertAfter = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReorderPendingFollowupRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReorderPendingFollowupRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReorderPendingFollowupRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReorderPendingFollowupRequest, a, b2);
      }
      static $() {
        return ["ReorderPendingFollowupRequest|1 bc_id 9|2 followup_id 9|3 target_followup_id 9|4 insert_after 8|5 expected_scope #0", CloudAgentRequestScope];
      }
    };
    ReorderPendingFollowupResponse = class _ReorderPendingFollowupResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.success = false;
        this.errorMessage = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReorderPendingFollowupResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReorderPendingFollowupResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReorderPendingFollowupResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReorderPendingFollowupResponse, a, b2);
      }
      static $() {
        return ["ReorderPendingFollowupResponse|1 success 8|2 error_message 9"];
      }
    };
    SubmitPendingFollowupNowRequest = class _SubmitPendingFollowupNowRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        this.followupId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SubmitPendingFollowupNowRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SubmitPendingFollowupNowRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SubmitPendingFollowupNowRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SubmitPendingFollowupNowRequest, a, b2);
      }
      static $() {
        return ["SubmitPendingFollowupNowRequest|1 bc_id 9|2 followup_id 9|3 expected_scope #0", CloudAgentRequestScope];
      }
    };
    SubmitPendingFollowupNowResponse = class _SubmitPendingFollowupNowResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.success = false;
        this.errorMessage = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SubmitPendingFollowupNowResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SubmitPendingFollowupNowResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SubmitPendingFollowupNowResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SubmitPendingFollowupNowResponse, a, b2);
      }
      static $() {
        return ["SubmitPendingFollowupNowResponse|1 success 8|2 error_message 9"];
      }
    };
    MarkFollowupEditingRequest = class _MarkFollowupEditingRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        this.followupId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _MarkFollowupEditingRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _MarkFollowupEditingRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _MarkFollowupEditingRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MarkFollowupEditingRequest, a, b2);
      }
      static $() {
        return ["MarkFollowupEditingRequest|1 bc_id 9|2 followup_id 9|3 editing 8?|4 expected_scope #0", CloudAgentRequestScope];
      }
    };
    MarkFollowupEditingResponse = class _MarkFollowupEditingResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.success = false;
        this.errorMessage = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _MarkFollowupEditingResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _MarkFollowupEditingResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _MarkFollowupEditingResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MarkFollowupEditingResponse, a, b2);
      }
      static $() {
        return ["MarkFollowupEditingResponse|1 success 8|2 error_message 9"];
      }
    };
    StartSlackStreamingForFollowupRequest = class _StartSlackStreamingForFollowupRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StartSlackStreamingForFollowupRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StartSlackStreamingForFollowupRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StartSlackStreamingForFollowupRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartSlackStreamingForFollowupRequest, a, b2);
      }
      static $() {
        return ["StartSlackStreamingForFollowupRequest|1 bc_id 9"];
      }
    };
    StartSlackStreamingForFollowupResponse = class _StartSlackStreamingForFollowupResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StartSlackStreamingForFollowupResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StartSlackStreamingForFollowupResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StartSlackStreamingForFollowupResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartSlackStreamingForFollowupResponse, a, b2);
      }
      static $() {
        return ["StartSlackStreamingForFollowupResponse"];
      }
    };
    StartGithubStreamingForFollowupRequest = class _StartGithubStreamingForFollowupRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StartGithubStreamingForFollowupRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StartGithubStreamingForFollowupRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StartGithubStreamingForFollowupRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartGithubStreamingForFollowupRequest, a, b2);
      }
      static $() {
        return ["StartGithubStreamingForFollowupRequest|1 bc_id 9"];
      }
    };
    StartGithubStreamingForFollowupResponse = class _StartGithubStreamingForFollowupResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StartGithubStreamingForFollowupResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StartGithubStreamingForFollowupResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StartGithubStreamingForFollowupResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartGithubStreamingForFollowupResponse, a, b2);
      }
      static $() {
        return ["StartGithubStreamingForFollowupResponse"];
      }
    };
    StartLinearStreamingForFollowupRequest = class _StartLinearStreamingForFollowupRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StartLinearStreamingForFollowupRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StartLinearStreamingForFollowupRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StartLinearStreamingForFollowupRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartLinearStreamingForFollowupRequest, a, b2);
      }
      static $() {
        return ["StartLinearStreamingForFollowupRequest|1 bc_id 9"];
      }
    };
    StartLinearStreamingForFollowupResponse = class _StartLinearStreamingForFollowupResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StartLinearStreamingForFollowupResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StartLinearStreamingForFollowupResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StartLinearStreamingForFollowupResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartLinearStreamingForFollowupResponse, a, b2);
      }
      static $() {
        return ["StartLinearStreamingForFollowupResponse"];
      }
    };
    GetBackgroundComposerInfoRequest = class _GetBackgroundComposerInfoRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        this.includeDiff = false;
        this.doNotThrowIfSetupNotFinished = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetBackgroundComposerInfoRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetBackgroundComposerInfoRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetBackgroundComposerInfoRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBackgroundComposerInfoRequest, a, b2);
      }
      static $() {
        return ["GetBackgroundComposerInfoRequest|1 bc_id 9|2 include_diff 8|3 do_not_throw_if_setup_not_finished 8|4 expected_scope #0|5 descendant_prs_as_refs 8?", CloudAgentRequestScope];
      }
    };
    GetBackgroundComposerTimingsRequest = class _GetBackgroundComposerTimingsRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetBackgroundComposerTimingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetBackgroundComposerTimingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetBackgroundComposerTimingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBackgroundComposerTimingsRequest, a, b2);
      }
      static $() {
        return ["GetBackgroundComposerTimingsRequest|1 bc_id 9"];
      }
    };
    CloudAgentTimingEvent = class _CloudAgentTimingEvent extends __protoMessage3146 {
      constructor(data) {
        super();
        this.timestampMs = 0;
        this.event = CloudAgentTimingEventType.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CloudAgentTimingEvent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CloudAgentTimingEvent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CloudAgentTimingEvent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CloudAgentTimingEvent, a, b2);
      }
      static $() {
        return ["CloudAgentTimingEvent|1 timestamp_ms 1|2 event #0|3 turn_number 13?", CloudAgentTimingEventType];
      }
    };
    UsedEnvironmentBuildInfo = class _UsedEnvironmentBuildInfo extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UsedEnvironmentBuildInfo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UsedEnvironmentBuildInfo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UsedEnvironmentBuildInfo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UsedEnvironmentBuildInfo, a, b2);
      }
      static $() {
        return ["UsedEnvironmentBuildInfo|1 boot_info #0?", EnvironmentBuildBootInfo];
      }
    };
    DetailedBackgroundComposer = class _DetailedBackgroundComposer extends __protoMessage3146 {
      constructor(data) {
        super();
        this.startingCommit = "";
        this.baseBranch = "";
        this.status = BackgroundComposerStatus.UNSPECIFIED;
        this.unread = false;
        this.environmentPorts = [];
        this.videoAnnotations = [];
        this.prs = [];
        this.vmProvisionedSkills = [];
        this.labels = [];
        this.startupWarnings = [];
        this.canvasStoreRoots = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DetailedBackgroundComposer().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DetailedBackgroundComposer().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DetailedBackgroundComposer().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DetailedBackgroundComposer, a, b2);
      }
      static $() {
        return ["DetailedBackgroundComposer|1 composer #0|2 starting_commit 9|3 base_branch 9|4 prompt #1|5 status #2|6 diff_since_start #3|7 start_error #4|8 model_details #5|9 unread 8|10 summary 9?|11 environment_ports #6*|12 auto_create_pr 8?|13 open_as_cursor_github_app 8?|14 skip_reviewer_request 8?|15 local_state_branch 9?|16 permanent_error #4?|18 video_annotations #7*|19 auto_branch 8?|20 prs #8*|21 vm_provisioned_skills #9*|22 original_conversation_action #10?|23 repo_config #11?|24 environment_name 9?|25 use_private_worker 8?|26 labels #12*|27 used_environment_version #13?|28 requested_model #14?|29 cloud_subagent_parent #15?|30 startup_warnings #16*|31 used_environment_build #17?|34 use_experimental_model_opt_out 8?|36 canvas_store_roots #18*|37 full_details_version 9?", BackgroundComposer, HeadlessAgenticComposerPrompt, BackgroundComposerStatus, GitDiff, ErrorDetails, ModelDetails, EnvironmentPort, VideoAnnotationEntry, BackgroundComposerPr, VmProvisionedSkill, ConversationAction, EnvironmentRepoConfig, PrivateWorkerLabel, EnvironmentVersionSummary, RequestedModel, CloudSubagentParentReference, CloudAgentStartupWarning, UsedEnvironmentBuildInfo, CanvasStoreRoot];
      }
    };
    CanvasStoreRoot = class _CanvasStoreRoot extends __protoMessage3146 {
      constructor(data) {
        super();
        this.canvasesRoot = "";
        this.storeId = "";
        this.storeKind = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CanvasStoreRoot().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CanvasStoreRoot().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CanvasStoreRoot().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CanvasStoreRoot, a, b2);
      }
      static $() {
        return ["CanvasStoreRoot|1 canvases_root 9|2 store_id 9|3 store_kind 9"];
      }
    };
    VmProvisionedSkill = class _VmProvisionedSkill extends __protoMessage3146 {
      constructor(data) {
        super();
        this.skillId = "";
        this.description = "";
        this.environments = [];
        this.disabledEnvironments = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _VmProvisionedSkill().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _VmProvisionedSkill().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _VmProvisionedSkill().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_VmProvisionedSkill, a, b2);
      }
      static $() {
        return ["VmProvisionedSkill|1 skill_id 9|2 description 9|3 environments 9*|4 disabled_environments 9*|5 custom_mode #0?|6 display_name 9?|7 icon 9?|8 color 9?", CustomModeDescriptor];
      }
    };
    BackgroundComposerPr = class _BackgroundComposerPr extends __protoMessage3146 {
      constructor(data) {
        super();
        this.branchName = "";
        this.baseBranch = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BackgroundComposerPr().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BackgroundComposerPr().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BackgroundComposerPr().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundComposerPr, a, b2);
      }
      static $() {
        return ["BackgroundComposerPr|1 branch_name 9|2 base_branch 9|3 scm_repo_node_id 9?|4 pull_number 5?|5 pr_status #0?|6 pr_url 9?|7 scm_provider 9?|8 worker_bc_id 9?", PRStatus];
      }
    };
    VideoTimestamp = class _VideoTimestamp extends __protoMessage3146 {
      constructor(data) {
        super();
        this.minutes = 0;
        this.seconds = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _VideoTimestamp().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _VideoTimestamp().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _VideoTimestamp().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_VideoTimestamp, a, b2);
      }
      static $() {
        return ["VideoTimestamp|1 minutes 5|2 seconds 1"];
      }
    };
    VideoChapter = class _VideoChapter extends __protoMessage3146 {
      constructor(data) {
        super();
        this.label = "";
        this.shouldHide = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _VideoChapter().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _VideoChapter().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _VideoChapter().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_VideoChapter, a, b2);
      }
      static $() {
        return ["VideoChapter|1 start_time #0|3 label 9|4 should_hide 8", VideoTimestamp];
      }
    };
    VideoAnnotation = class _VideoAnnotation extends __protoMessage3146 {
      constructor(data) {
        super();
        this.labeledChapters = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _VideoAnnotation().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _VideoAnnotation().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _VideoAnnotation().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_VideoAnnotation, a, b2);
      }
      static $() {
        return ["VideoAnnotation|1 labeled_chapters #0*|2 thumbnail_timestamp #1|3 trim_start_seconds 1?|4 trim_end_seconds 1?", VideoChapter, VideoTimestamp];
      }
    };
    VideoAnnotationEntry = class _VideoAnnotationEntry extends __protoMessage3146 {
      constructor(data) {
        super();
        this.artifactPath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _VideoAnnotationEntry().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _VideoAnnotationEntry().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _VideoAnnotationEntry().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_VideoAnnotationEntry, a, b2);
      }
      static $() {
        return ["VideoAnnotationEntry|1 artifact_path 9|2 annotation #0", VideoAnnotation];
      }
    };