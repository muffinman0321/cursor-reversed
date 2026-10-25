StreamConversationResponse = class _StreamConversationResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.message = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamConversationResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamConversationResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamConversationResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamConversationResponse, a, b2);
      }
      static $() {
        return ["StreamConversationResponse|3 initial_state #0 message|4 interaction_update_with_offset #1 message|5 cloud_agent_state_with_id_and_offset #2 message|6 workflow_status_with_offset #3 message|7 prefetched_blobs #4 message|8 stream_signal #5 message|9 transient_error_with_offset #6 message|10 dev_banner_message #7 message|11 worker_lifecycle_event_with_offset #8 message|12 interaction_query_with_offset #9 message|13 read_only_shared_pod_lifecycle_event_with_offset #10 message|14 stream_heartbeat #11 message|15 interaction_settled_with_offset #12 message", StreamConversationResponse_InitialState, StreamConversationResponse_InteractionUpdateWithOffset, StreamConversationResponse_CloudAgentStateWithIdAndOffset, StreamConversationResponse_WorkflowStatusWithOffset, StreamConversationResponse_PrefetchedBlobs, StreamConversationResponse_StreamSignal, StreamConversationResponse_TransientErrorWithOffset, StreamConversationResponse_DevBannerMessage, StreamConversationResponse_WorkerLifecycleEventWithOffset, StreamConversationResponse_InteractionQueryWithOffset, StreamConversationResponse_ReadOnlySharedPodLifecycleEventWithOffset, StreamConversationResponse_StreamHeartbeat, StreamConversationResponse_InteractionSettledWithOffset];
      }
    };
    StreamConversationResponse_StreamSignal = enumType2(proto3, __protoPackage155, "StreamConversationResponse.StreamSignal", [[0, "UNSPECIFIED"], [1, "END_OF_INITIAL_STATE_PREFETCH"], [2, "CAUGHT_UP"]], 1);
    StreamConversationResponse_PrefetchedBlobs = class _StreamConversationResponse_PrefetchedBlobs extends __protoMessage3146 {
      constructor(data) {
        super();
        this.preFetchedBlobs = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamConversationResponse_PrefetchedBlobs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamConversationResponse_PrefetchedBlobs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamConversationResponse_PrefetchedBlobs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamConversationResponse_PrefetchedBlobs, a, b2);
      }
      static $() {
        return ["StreamConversationResponse.PrefetchedBlobs|1 pre_fetched_blobs #0*", PreFetchedBlob2];
      }
    };
    StreamConversationResponse_InitialState = class _StreamConversationResponse_InitialState extends __protoMessage3146 {
      constructor(data) {
        super();
        this.blobId = new Uint8Array(0);
        this.preFetchedBlobs = [];
        this.workflowStatus = CloudAgentWorkflowStatus.UNSPECIFIED;
        this.userDisplayInfos = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamConversationResponse_InitialState().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamConversationResponse_InitialState().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamConversationResponse_InitialState().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamConversationResponse_InitialState, a, b2);
      }
      static $() {
        return ["StreamConversationResponse.InitialState|1 blob_id 12|2 cloud_agent_state #0|4 pre_fetched_blobs #1*|5 workflow_status #2|6 user_display_infos #3*", CloudAgentState, PreFetchedBlob2, CloudAgentWorkflowStatus, UserDisplayInfo];
      }
    };
    StreamConversationResponse_CloudAgentStateWithIdAndOffset = class _StreamConversationResponse_CloudAgentStateWithIdAndOffset extends __protoMessage3146 {
      constructor(data) {
        super();
        this.offsetKey = "";
        this.blobId = new Uint8Array(0);
        this.preFetchedBlobs = [];
        this.userDisplayInfos = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamConversationResponse_CloudAgentStateWithIdAndOffset().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamConversationResponse_CloudAgentStateWithIdAndOffset().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamConversationResponse_CloudAgentStateWithIdAndOffset().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamConversationResponse_CloudAgentStateWithIdAndOffset, a, b2);
      }
      static $() {
        return ["StreamConversationResponse.CloudAgentStateWithIdAndOffset|1 offset_key 9|2 blob_id 12|3 cloud_agent_state #0|4 pre_fetched_blobs #1*|5 user_display_infos #2*", CloudAgentState, PreFetchedBlob2, UserDisplayInfo];
      }
    };
    StreamConversationResponse_InteractionUpdateWithOffset = class _StreamConversationResponse_InteractionUpdateWithOffset extends __protoMessage3146 {
      constructor(data) {
        super();
        this.offsetKey = "";
        this.userDisplayInfos = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamConversationResponse_InteractionUpdateWithOffset().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamConversationResponse_InteractionUpdateWithOffset().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamConversationResponse_InteractionUpdateWithOffset().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamConversationResponse_InteractionUpdateWithOffset, a, b2);
      }
      static $() {
        return ["StreamConversationResponse.InteractionUpdateWithOffset|1 offset_key 9|2 interaction_update #0|3 user_display_infos #1*", InteractionUpdate, UserDisplayInfo];
      }
    };
    StreamConversationResponse_InteractionQueryWithOffset = class _StreamConversationResponse_InteractionQueryWithOffset extends __protoMessage3146 {
      constructor(data) {
        super();
        this.offsetKey = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamConversationResponse_InteractionQueryWithOffset().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamConversationResponse_InteractionQueryWithOffset().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamConversationResponse_InteractionQueryWithOffset().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamConversationResponse_InteractionQueryWithOffset, a, b2);
      }
      static $() {
        return ["StreamConversationResponse.InteractionQueryWithOffset|1 offset_key 9|2 interaction_query #0", InteractionQuery];
      }
    };
    StreamConversationResponse_WorkflowStatusWithOffset = class _StreamConversationResponse_WorkflowStatusWithOffset extends __protoMessage3146 {
      constructor(data) {
        super();
        this.offsetKey = "";
        this.workflowStatus = CloudAgentWorkflowStatus.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamConversationResponse_WorkflowStatusWithOffset().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamConversationResponse_WorkflowStatusWithOffset().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamConversationResponse_WorkflowStatusWithOffset().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamConversationResponse_WorkflowStatusWithOffset, a, b2);
      }
      static $() {
        return ["StreamConversationResponse.WorkflowStatusWithOffset|1 offset_key 9|2 workflow_status #0", CloudAgentWorkflowStatus];
      }
    };
    StreamConversationResponse_TransientErrorWithOffset = class _StreamConversationResponse_TransientErrorWithOffset extends __protoMessage3146 {
      constructor(data) {
        super();
        this.offsetKey = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamConversationResponse_TransientErrorWithOffset().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamConversationResponse_TransientErrorWithOffset().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamConversationResponse_TransientErrorWithOffset().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamConversationResponse_TransientErrorWithOffset, a, b2);
      }
      static $() {
        return ["StreamConversationResponse.TransientErrorWithOffset|1 offset_key 9|2 transient_error #0", TransientError];
      }
    };
    StreamConversationResponse_DevBannerMessage = class _StreamConversationResponse_DevBannerMessage extends __protoMessage3146 {
      constructor(data) {
        super();
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamConversationResponse_DevBannerMessage().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamConversationResponse_DevBannerMessage().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamConversationResponse_DevBannerMessage().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamConversationResponse_DevBannerMessage, a, b2);
      }
      static $() {
        return ["StreamConversationResponse.DevBannerMessage|1 text 9"];
      }
    };
    StreamConversationResponse_StreamHeartbeat = class _StreamConversationResponse_StreamHeartbeat extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamConversationResponse_StreamHeartbeat().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamConversationResponse_StreamHeartbeat().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamConversationResponse_StreamHeartbeat().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamConversationResponse_StreamHeartbeat, a, b2);
      }
      static $() {
        return ["StreamConversationResponse.StreamHeartbeat"];
      }
    };
    StreamConversationResponse_WorkerLifecycleEventWithOffset = class _StreamConversationResponse_WorkerLifecycleEventWithOffset extends __protoMessage3146 {
      constructor(data) {
        super();
        this.offsetKey = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamConversationResponse_WorkerLifecycleEventWithOffset().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamConversationResponse_WorkerLifecycleEventWithOffset().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamConversationResponse_WorkerLifecycleEventWithOffset().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamConversationResponse_WorkerLifecycleEventWithOffset, a, b2);
      }
      static $() {
        return ["StreamConversationResponse.WorkerLifecycleEventWithOffset|1 offset_key 9|2 worker_lifecycle_event #0", WorkerLifecycleEvent];
      }
    };
    StreamConversationResponse_ReadOnlySharedPodLifecycleEventWithOffset = class _StreamConversationResponse_ReadOnlySharedPodLifecycleEventWithOffset extends __protoMessage3146 {
      constructor(data) {
        super();
        this.offsetKey = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamConversationResponse_ReadOnlySharedPodLifecycleEventWithOffset().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamConversationResponse_ReadOnlySharedPodLifecycleEventWithOffset().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamConversationResponse_ReadOnlySharedPodLifecycleEventWithOffset().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamConversationResponse_ReadOnlySharedPodLifecycleEventWithOffset, a, b2);
      }
      static $() {
        return ["StreamConversationResponse.ReadOnlySharedPodLifecycleEventWithOffset|1 offset_key 9|2 read_only_shared_pod_lifecycle_event #0", ReadOnlySharedPodLifecycleEvent];
      }
    };
    StreamConversationResponse_InteractionSettledWithOffset = class _StreamConversationResponse_InteractionSettledWithOffset extends __protoMessage3146 {
      constructor(data) {
        super();
        this.offsetKey = "";
        this.interactionId = "";
        this.state = OpenInteractionState.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamConversationResponse_InteractionSettledWithOffset().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamConversationResponse_InteractionSettledWithOffset().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamConversationResponse_InteractionSettledWithOffset().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamConversationResponse_InteractionSettledWithOffset, a, b2);
      }
      static $() {
        return ["StreamConversationResponse.InteractionSettledWithOffset|1 offset_key 9|2 interaction_id 9|3 state #0|4 reason 9?|5 answer #1?", OpenInteractionState, AskQuestionResult];
      }
    };
    GetLatestAgentConversationStateRequest = class _GetLatestAgentConversationStateRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetLatestAgentConversationStateRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetLatestAgentConversationStateRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetLatestAgentConversationStateRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetLatestAgentConversationStateRequest, a, b2);
      }
      static $() {
        return ["GetLatestAgentConversationStateRequest|1 bc_id 9"];
      }
    };
    LatestAgentConversationState = class _LatestAgentConversationState extends __protoMessage3146 {
      constructor(data) {
        super();
        this.numPriorInteractionUpdates = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _LatestAgentConversationState().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _LatestAgentConversationState().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _LatestAgentConversationState().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LatestAgentConversationState, a, b2);
      }
      static $() {
        return ["LatestAgentConversationState|1 conversation_state #0|2 num_prior_interaction_updates 13|3 conversation_rewind_epoch 13?", ConversationStateStructure];
      }
    };
    GetLatestAgentConversationStateResponse = class _GetLatestAgentConversationStateResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.preFetchedBlobs = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetLatestAgentConversationStateResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetLatestAgentConversationStateResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetLatestAgentConversationStateResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetLatestAgentConversationStateResponse, a, b2);
      }
      static $() {
        return ["GetLatestAgentConversationStateResponse|1 latest_conversation_state #0|2 pre_fetched_blobs #1*", LatestAgentConversationState, PreFetchedBlob2];
      }
    };
    GetBlobForAgentKVRequest = class _GetBlobForAgentKVRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        this.blobId = new Uint8Array(0);
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetBlobForAgentKVRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetBlobForAgentKVRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetBlobForAgentKVRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBlobForAgentKVRequest, a, b2);
      }
      static $() {
        return ["GetBlobForAgentKVRequest|1 bc_id 9|2 blob_id 12|3 expected_scope #0", CloudAgentRequestScope];
      }
    };
    GetBlobForAgentKVResponse = class _GetBlobForAgentKVResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.blobData = new Uint8Array(0);
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetBlobForAgentKVResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetBlobForAgentKVResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetBlobForAgentKVResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBlobForAgentKVResponse, a, b2);
      }
      static $() {
        return ["GetBlobForAgentKVResponse|1 blob_data 12"];
      }
    };
    GetConversationPageRequest = class _GetConversationPageRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        this.turnIds = [];
        this.heldStepsOfFirst = 0;
        this.windowSteps = 0;
        this.previewTruncatedSteps = false;
        this.omitEditFullFileContents = false;
        this.filterHeavyStepData = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetConversationPageRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetConversationPageRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetConversationPageRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetConversationPageRequest, a, b2);
      }
      static $() {
        return ["GetConversationPageRequest|1 bc_id 9|2 turn_ids 12*|3 held_steps_of_first 13|4 window_steps 13|5 preview_truncated_steps 8|6 omit_edit_full_file_contents 8|7 filter_heavy_step_data 8|8 expected_scope #0", CloudAgentRequestScope];
      }
    };
    GetConversationPageResponse = class _GetConversationPageResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.blobs = [];
        this.steps = 0;
        this.reachedFirstTurn = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetConversationPageResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetConversationPageResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetConversationPageResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetConversationPageResponse, a, b2);
      }
      static $() {
        return ["GetConversationPageResponse|1 blobs #0*|2 steps 13|3 reached_first_turn 8", PreFetchedBlob2];
      }
    };
    HeadlessAgenticComposerResponse = class _HeadlessAgenticComposerResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.text = "";
        this.isMessageDone = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _HeadlessAgenticComposerResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _HeadlessAgenticComposerResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _HeadlessAgenticComposerResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_HeadlessAgenticComposerResponse, a, b2);
      }
      static $() {
        return ["HeadlessAgenticComposerResponse|1 text 9|2 tool_call #0?|3 final_tool_result #1?|6 streamed_back_tool_call #2?|4 user_message #3|5 is_message_done 8|7 error #4?|8 human_message #5|9 thinking #6?|10 thinking_duration_ms 5?|12 thinking_style #7?|11 status #8?", ClientSideToolV2Call, HeadlessAgenticComposerResponse_FinalToolResult, StreamedBackToolCall, HeadlessAgenticComposerResponse_UserMessage, HeadlessAgenticComposerResponse_Error, ConversationMessage, ConversationMessage_Thinking, ConversationMessage_ThinkingStyle, HeadlessAgenticComposerResponse_Status];
      }
    };
    HeadlessAgenticComposerResponse_UserMessage = class _HeadlessAgenticComposerResponse_UserMessage extends __protoMessage3146 {
      constructor(data) {
        super();
        this.text = "";
        this.richText = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _HeadlessAgenticComposerResponse_UserMessage().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _HeadlessAgenticComposerResponse_UserMessage().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _HeadlessAgenticComposerResponse_UserMessage().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_HeadlessAgenticComposerResponse_UserMessage, a, b2);
      }
      static $() {
        return ["HeadlessAgenticComposerResponse.UserMessage|1 text 9|2 rich_text 9"];
      }
    };
    HeadlessAgenticComposerResponse_FinalToolResult = class _HeadlessAgenticComposerResponse_FinalToolResult extends __protoMessage3146 {
      constructor(data) {
        super();
        this.toolCallId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _HeadlessAgenticComposerResponse_FinalToolResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _HeadlessAgenticComposerResponse_FinalToolResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _HeadlessAgenticComposerResponse_FinalToolResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_HeadlessAgenticComposerResponse_FinalToolResult, a, b2);
      }
      static $() {
        return ["HeadlessAgenticComposerResponse.FinalToolResult|1 tool_call_id 9|2 result #0", ClientSideToolV2Result];
      }
    };
    HeadlessAgenticComposerResponse_Error = class _HeadlessAgenticComposerResponse_Error extends __protoMessage3146 {
      constructor(data) {
        super();
        this.message = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _HeadlessAgenticComposerResponse_Error().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _HeadlessAgenticComposerResponse_Error().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _HeadlessAgenticComposerResponse_Error().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_HeadlessAgenticComposerResponse_Error, a, b2);
      }
      static $() {
        return ["HeadlessAgenticComposerResponse.Error|1 message 9|2 error_details #0", ErrorDetails];
      }
    };
    HeadlessAgenticComposerResponse_Status = class _HeadlessAgenticComposerResponse_Status extends __protoMessage3146 {
      constructor(data) {
        super();
        this.type = HeadlessAgenticComposerResponse_Status_StatusType.UNSPECIFIED;
        this.message = "";
        this.isComplete = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _HeadlessAgenticComposerResponse_Status().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _HeadlessAgenticComposerResponse_Status().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _HeadlessAgenticComposerResponse_Status().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_HeadlessAgenticComposerResponse_Status, a, b2);
      }
      static $() {
        return ["HeadlessAgenticComposerResponse.Status|1 type #0|2 message 9|3 is_complete 8", HeadlessAgenticComposerResponse_Status_StatusType];
      }
    };
    HeadlessAgenticComposerResponse_Status_StatusType = enumType2(proto3, __protoPackage155, "HeadlessAgenticComposerResponse.Status.StatusType", [[0, "UNSPECIFIED"], [1, "INDEX_SYNC"], [2, "GENERIC"]], 1);
    HeadlessAgenticComposerRepositoryInfo = class _HeadlessAgenticComposerRepositoryInfo extends __protoMessage3146 {
      constructor(data) {
        super();
        this.pathEncryptionKey = "";
        this.repositoryInfoShouldQueryStaging = false;
        this.repositoryInfoShouldQueryProd = false;
        this.repoQueryAuthToken = "";
        this.shouldSyncIndex = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _HeadlessAgenticComposerRepositoryInfo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _HeadlessAgenticComposerRepositoryInfo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _HeadlessAgenticComposerRepositoryInfo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_HeadlessAgenticComposerRepositoryInfo, a, b2);
      }
      static $() {
        return ["HeadlessAgenticComposerRepositoryInfo|1 repository_info #0|2 path_encryption_key 9|3 repository_info_should_query_staging 8|4 repository_info_should_query_prod 8|5 repo_query_auth_token 9|6 should_sync_index 8|7 query_only_repo_access #1", RepositoryInfo, QueryOnlyRepoAccess];
      }
    };
    HeadlessAgenticComposerPrompt = class _HeadlessAgenticComposerPrompt extends __protoMessage3146 {
      constructor(data) {
        super();
        this.text = "";
        this.richText = "";
        this.fileSelections = [];
        this.fileAttachments = [];
        this.images = [];
        this.conversationHistory = [];
        this.documentationIdentifiers = [];
        this.externalLinks = [];
        this.blobDataPerMessage = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _HeadlessAgenticComposerPrompt().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _HeadlessAgenticComposerPrompt().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _HeadlessAgenticComposerPrompt().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_HeadlessAgenticComposerPrompt, a, b2);
      }
      static $() {
        return ["HeadlessAgenticComposerPrompt|5 base_conversation_message #0|1 text 9|6 rich_text 9|2 file_selections #1*|3 file_attachments #2*|4 images #3*|7 conversation_history #0*|8 documentation_identifiers 9*|9 use_web 8?|10 external_links #4*|11 blob_data_per_message #5*", ConversationMessage, HeadlessAgenticComposerPrompt_FileSelection, HeadlessAgenticComposerPrompt_FileAttachment, ImageProto, ComposerExternalLink, BlobDataPerMessage];
      }
    };
    HeadlessAgenticComposerPrompt_FileSelection = class _HeadlessAgenticComposerPrompt_FileSelection extends __protoMessage3146 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _HeadlessAgenticComposerPrompt_FileSelection().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _HeadlessAgenticComposerPrompt_FileSelection().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _HeadlessAgenticComposerPrompt_FileSelection().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_HeadlessAgenticComposerPrompt_FileSelection, a, b2);
      }
      static $() {
        return ["HeadlessAgenticComposerPrompt.FileSelection|1 relative_workspace_path 9"];
      }
    };
    HeadlessAgenticComposerPrompt_FileAttachment = class _HeadlessAgenticComposerPrompt_FileAttachment extends __protoMessage3146 {
      constructor(data) {
        super();
        this.name = "";
        this.contents = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _HeadlessAgenticComposerPrompt_FileAttachment().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _HeadlessAgenticComposerPrompt_FileAttachment().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _HeadlessAgenticComposerPrompt_FileAttachment().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_HeadlessAgenticComposerPrompt_FileAttachment, a, b2);
      }
      static $() {
        return ["HeadlessAgenticComposerPrompt.FileAttachment|1 name 9|2 contents 9"];
      }
    };
    GetBackgroundComposerStatusRequest = class _GetBackgroundComposerStatusRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetBackgroundComposerStatusRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetBackgroundComposerStatusRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetBackgroundComposerStatusRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBackgroundComposerStatusRequest, a, b2);
      }
      static $() {
        return ["GetBackgroundComposerStatusRequest|1 bc_id 9|2 expected_scope #0", CloudAgentRequestScope];
      }
    };
    GetBackgroundComposerStatusResponse = class _GetBackgroundComposerStatusResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.status = BackgroundComposerStatus.UNSPECIFIED;
        this.isUnread = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetBackgroundComposerStatusResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetBackgroundComposerStatusResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetBackgroundComposerStatusResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBackgroundComposerStatusResponse, a, b2);
      }
      static $() {
        return ["GetBackgroundComposerStatusResponse|1 status #0|2 is_unread 8", BackgroundComposerStatus];
      }
    };
    AddAsyncFollowupBackgroundComposerRequest = class _AddAsyncFollowupBackgroundComposerRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        this.followup = "";
        this.richFollowup = "";
        this.synchronous = false;
        this.requestedAdditionalStoreIds = [];
        this.runEnvVars = {};
        this.storeMounts = [];
        this.openInteractionSettlements = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AddAsyncFollowupBackgroundComposerRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AddAsyncFollowupBackgroundComposerRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AddAsyncFollowupBackgroundComposerRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AddAsyncFollowupBackgroundComposerRequest, a, b2);
      }
      static $() {
        return ["AddAsyncFollowupBackgroundComposerRequest|1 bc_id 9|2 followup 9|4 rich_followup 9|3 synchronous 8|5 followup_message #0|6 model_details #1?|15 requested_model #2?|7 followup_source #3?|8 continue_rebase 8?|9 plan_followup_type #4?|10 followup_conversation_action #5?|11 followup_id 9?|12 time_budget_ms 3?|13 time_budget_seconds 3?|14 followup_system_reminder 9?|16 mcp_config_json 9?|17 requested_additional_store_ids 9*|18 run_env_vars 9,9|19 store_mounts #6*|20 resubmit_from_message_id 9?|21 use_experimental_model_opt_out 8?|22 coalescing_key 9?|23 pr_head_sha 9?|24 expected_scope #7|25 pr_agent_view #8|26 open_interaction_settlements #9*", ConversationMessage, ModelDetails, RequestedModel, BackgroundComposerSource, PlanFollowupType, ConversationAction, AgentStoreMount, CloudAgentRequestScope, PrAgentView, OpenInteractionSettlement];
      }
    };