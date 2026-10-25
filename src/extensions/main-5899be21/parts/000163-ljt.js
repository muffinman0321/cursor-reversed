class ljt extends bDt {
      constructor(t) {
        super(), this.bcId = "", this.shouldSendPrefetchedBlobsFirst = !1, this.preFetchedBlobIds = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ljt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ljt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ljt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ljt, t, r);
      }
      static $() {
        return ["StreamConversationRequest|1 bc_id 9|2 offset_key 9?|3 filter_heavy_step_data 8?|4 should_send_prefetched_blobs_first 8|5 pre_fetched_blob_ids 12*|6 prefetch_only_last_step_per_turn 8?|7 send_stream_signal_after_prefetch 8?|8 max_blobs_after_prefetch 13?|9 allow_streaming_when_terminal_status 8?|10 pre_fetched_blob_filter #0?|11 include_stream_heartbeats 8?|12 purpose #1?|13 expected_scope #2|14 max_turns_to_prefetch 13?|15 slim_cloud_agent_state 8?|16 tail_after_state_cursor 8?|17 send_caught_up_signal 8?|18 prefetch_window_steps 13?|19 omit_task_transcripts_in_updates 8?|20 preview_truncated_steps 8?|22 omit_edit_full_file_contents 8?|23 view #3?", mjt, HDt, EG, WDt];
      }
    }
    class mjt extends bDt {
      constructor(t) {
        super(), this.seed = 0, this.segmentLength = 0, this.segmentCount = 0, this.fingerprintBits = 0, this.slotCount = 0, this.packedFingerprints = new Uint8Array(0), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mjt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mjt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mjt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mjt, t, r);
      }
      static $() {
        return ["PreFetchedBlobFilter|1 seed 13|2 segment_length 13|3 segment_count 13|4 fingerprint_bits 13|5 slot_count 13|6 packed_fingerprints 12"];
      }
    }
    class djt extends bDt {
      constructor(t) {
        super(), this.phase = fjt.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new djt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new djt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new djt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(djt, t, r);
      }
      static $() {
        return ["ReadOnlySharedPodLifecycleEvent|1 phase #0", fjt];
      }
    }
    var fjt = (0, u.QT)(a.proto3, qDt, "ReadOnlySharedPodLifecycleEvent.Phase", [[0, "UNSPECIFIED"], [2, "AWAITING_FULL_POD"], [3, "INACTIVE"]], 1);
    class pjt extends bDt {
      constructor(t) {
        super(), this.workerIndex = 0, this.event = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pjt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pjt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pjt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pjt, t, r);
      }
      static $() {
        return ["WorkerLifecycleEvent|1 worker_index 13|2 creating #0 event|3 pinned_worker_offline #0 event|4 pinned_worker_reconnected #0 event", a.Empty];
      }
    }
    class hjt extends bDt {
      constructor(t) {
        super(), this.id = new Uint8Array(0), this.value = new Uint8Array(0), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hjt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hjt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hjt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hjt, t, r);
      }
      static $() {
        return ["PreFetchedBlob|1 id 12|2 value 12"];
      }
    }
    class gjt extends bDt {
      constructor(t) {
        super(), this.message = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gjt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gjt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gjt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gjt, t, r);
      }
      static $() {
        return ["StreamConversationResponse|3 initial_state #0 message|4 interaction_update_with_offset #1 message|5 cloud_agent_state_with_id_and_offset #2 message|6 workflow_status_with_offset #3 message|7 prefetched_blobs #4 message|8 stream_signal #5 message|9 transient_error_with_offset #6 message|10 dev_banner_message #7 message|11 worker_lifecycle_event_with_offset #8 message|12 interaction_query_with_offset #9 message|13 read_only_shared_pod_lifecycle_event_with_offset #10 message|14 stream_heartbeat #11 message|15 interaction_settled_with_offset #12 message", wjt, Sjt, Jjt, qjt, yjt, _jt, bjt, vjt, Pjt, Bjt, Ijt, kjt, Tjt];
      }
    }
    var _jt = (0, u.QT)(a.proto3, qDt, "StreamConversationResponse.StreamSignal", [[0, "UNSPECIFIED"], [1, "END_OF_INITIAL_STATE_PREFETCH"], [2, "CAUGHT_UP"]], 1);
    class yjt extends bDt {
      constructor(t) {
        super(), this.preFetchedBlobs = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new yjt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new yjt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new yjt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(yjt, t, r);
      }
      static $() {
        return ["StreamConversationResponse.PrefetchedBlobs|1 pre_fetched_blobs #0*", hjt];
      }
    }
    class wjt extends bDt {
      constructor(t) {
        super(), this.blobId = new Uint8Array(0), this.preFetchedBlobs = [], this.workflowStatus = CDt.UNSPECIFIED, this.userDisplayInfos = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wjt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wjt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wjt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wjt, t, r);
      }
      static $() {
        return ["StreamConversationResponse.InitialState|1 blob_id 12|2 cloud_agent_state #0|4 pre_fetched_blobs #1*|5 workflow_status #2|6 user_display_infos #3*", FYt, hjt, CDt, yb];
      }
    }
    class Jjt extends bDt {
      constructor(t) {
        super(), this.offsetKey = "", this.blobId = new Uint8Array(0), this.preFetchedBlobs = [], this.userDisplayInfos = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Jjt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Jjt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Jjt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Jjt, t, r);
      }
      static $() {
        return ["StreamConversationResponse.CloudAgentStateWithIdAndOffset|1 offset_key 9|2 blob_id 12|3 cloud_agent_state #0|4 pre_fetched_blobs #1*|5 user_display_infos #2*", FYt, hjt, yb];
      }
    }
    class Sjt extends bDt {
      constructor(t) {
        super(), this.offsetKey = "", this.userDisplayInfos = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Sjt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Sjt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Sjt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Sjt, t, r);
      }
      static $() {
        return ["StreamConversationResponse.InteractionUpdateWithOffset|1 offset_key 9|2 interaction_update #0|3 user_display_infos #1*", Tv, yb];
      }
    }
    class Bjt extends bDt {
      constructor(t) {
        super(), this.offsetKey = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Bjt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Bjt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Bjt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Bjt, t, r);
      }
      static $() {
        return ["StreamConversationResponse.InteractionQueryWithOffset|1 offset_key 9|2 interaction_query #0", Cv];
      }
    }
    class qjt extends bDt {
      constructor(t) {
        super(), this.offsetKey = "", this.workflowStatus = CDt.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qjt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qjt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qjt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qjt, t, r);
      }
      static $() {
        return ["StreamConversationResponse.WorkflowStatusWithOffset|1 offset_key 9|2 workflow_status #0", CDt];
      }
    }
    class bjt extends bDt {
      constructor(t) {
        super(), this.offsetKey = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bjt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bjt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bjt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bjt, t, r);
      }
      static $() {
        return ["StreamConversationResponse.TransientErrorWithOffset|1 offset_key 9|2 transient_error #0", HYt];
      }
    }
    class vjt extends bDt {
      constructor(t) {
        super(), this.text = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vjt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vjt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vjt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vjt, t, r);
      }
      static $() {
        return ["StreamConversationResponse.DevBannerMessage|1 text 9"];
      }
    }
    class kjt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new kjt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new kjt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new kjt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(kjt, t, r);
      }
      static $() {
        return ["StreamConversationResponse.StreamHeartbeat"];
      }
    }
    class Pjt extends bDt {
      constructor(t) {
        super(), this.offsetKey = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Pjt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Pjt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Pjt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Pjt, t, r);
      }
      static $() {
        return ["StreamConversationResponse.WorkerLifecycleEventWithOffset|1 offset_key 9|2 worker_lifecycle_event #0", pjt];
      }
    }
    class Ijt extends bDt {
      constructor(t) {
        super(), this.offsetKey = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ijt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ijt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ijt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ijt, t, r);
      }
      static $() {
        return ["StreamConversationResponse.ReadOnlySharedPodLifecycleEventWithOffset|1 offset_key 9|2 read_only_shared_pod_lifecycle_event #0", djt];
      }
    }
    class Tjt extends bDt {
      constructor(t) {
        super(), this.offsetKey = "", this.interactionId = "", this.state = qFt.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Tjt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Tjt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Tjt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Tjt, t, r);
      }
      static $() {
        return ["StreamConversationResponse.InteractionSettledWithOffset|1 offset_key 9|2 interaction_id 9|3 state #0|4 reason 9?|5 answer #1?", qFt, Ad];
      }
    }
    class xjt extends bDt {
      constructor(t) {
        super(), this.bcId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xjt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xjt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xjt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xjt, t, r);
      }
      static $() {
        return ["GetLatestAgentConversationStateRequest|1 bc_id 9"];
      }
    }
    class Ejt extends bDt {
      constructor(t) {
        super(), this.numPriorInteractionUpdates = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ejt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ejt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ejt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ejt, t, r);
      }
      static $() {
        return ["LatestAgentConversationState|1 conversation_state #0|2 num_prior_interaction_updates 13|3 conversation_rewind_epoch 13?", Hb];
      }
    }
    class Rjt extends bDt {
      constructor(t) {
        super(), this.preFetchedBlobs = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Rjt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Rjt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Rjt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Rjt, t, r);
      }
      static $() {
        return ["GetLatestAgentConversationStateResponse|1 latest_conversation_state #0|2 pre_fetched_blobs #1*", Ejt, hjt];
      }
    }
    class Cjt extends bDt {
      constructor(t) {
        super(), this.bcId = "", this.blobId = new Uint8Array(0), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Cjt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Cjt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Cjt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Cjt, t, r);
      }
      static $() {
        return ["GetBlobForAgentKVRequest|1 bc_id 9|2 blob_id 12|3 expected_scope #0", EG];
      }
    }
    class Ujt extends bDt {
      constructor(t) {
        super(), this.blobData = new Uint8Array(0), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ujt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ujt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ujt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ujt, t, r);
      }
      static $() {
        return ["GetBlobForAgentKVResponse|1 blob_data 12"];
      }
    }
    class Ajt extends bDt {
      constructor(t) {
        super(), this.bcId = "", this.turnIds = [], this.heldStepsOfFirst = 0, this.windowSteps = 0, this.previewTruncatedSteps = !1, this.omitEditFullFileContents = !1, this.filterHeavyStepData = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ajt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ajt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ajt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ajt, t, r);
      }
      static $() {
        return ["GetConversationPageRequest|1 bc_id 9|2 turn_ids 12*|3 held_steps_of_first 13|4 window_steps 13|5 preview_truncated_steps 8|6 omit_edit_full_file_contents 8|7 filter_heavy_step_data 8|8 expected_scope #0", EG];
      }
    }
    class Ojt extends bDt {
      constructor(t) {
        super(), this.blobs = [], this.steps = 0, this.reachedFirstTurn = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ojt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ojt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ojt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ojt, t, r);
      }
      static $() {
        return ["GetConversationPageResponse|1 blobs #0*|2 steps 13|3 reached_first_turn 8", hjt];
      }
    }
    class Njt extends bDt {
      constructor(t) {
        super(), this.text = "", this.isMessageDone = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Njt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Njt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Njt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Njt, t, r);
      }
      static $() {
        return ["HeadlessAgenticComposerResponse|1 text 9|2 tool_call #0?|3 final_tool_result #1?|6 streamed_back_tool_call #2?|4 user_message #3|5 is_message_done 8|7 error #4?|8 human_message #5|9 thinking #6?|10 thinking_duration_ms 5?|12 thinking_style #7?|11 status #8?", VT, $jt, tx, Mjt, Djt, iN, qN, aN, Fjt];
      }
    }
    class Mjt extends bDt {
      constructor(t) {
        super(), this.text = "", this.richText = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Mjt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Mjt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Mjt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Mjt, t, r);
      }
      static $() {
        return ["HeadlessAgenticComposerResponse.UserMessage|1 text 9|2 rich_text 9"];
      }
    }
    class $jt extends bDt {
      constructor(t) {
        super(), this.toolCallId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $jt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $jt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $jt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($jt, t, r);
      }
      static $() {
        return ["HeadlessAgenticComposerResponse.FinalToolResult|1 tool_call_id 9|2 result #0", HT];
      }
    }
    class Djt extends bDt {
      constructor(t) {
        super(), this.message = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Djt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Djt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Djt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Djt, t, r);
      }
      static $() {
        return ["HeadlessAgenticComposerResponse.Error|1 message 9|2 error_details #0", Pu];
      }
    }
    class Fjt extends bDt {
      constructor(t) {
        super(), this.type = Ljt.UNSPECIFIED, this.message = "", this.isComplete = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Fjt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Fjt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Fjt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Fjt, t, r);
      }
      static $() {
        return ["HeadlessAgenticComposerResponse.Status|1 type #0|2 message 9|3 is_complete 8", Ljt];
      }
    }
    var Ljt = (0, u.QT)(a.proto3, qDt, "HeadlessAgenticComposerResponse.Status.StatusType", [[0, "UNSPECIFIED"], [1, "INDEX_SYNC"], [2, "GENERIC"]], 1);
    class Gjt extends bDt {
      constructor(t) {
        super(), this.pathEncryptionKey = "", this.repositoryInfoShouldQueryStaging = !1, this.repositoryInfoShouldQueryProd = !1, this.repoQueryAuthToken = "", this.shouldSyncIndex = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Gjt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Gjt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Gjt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Gjt, t, r);
      }
      static $() {
        return ["HeadlessAgenticComposerRepositoryInfo|1 repository_info #0|2 path_encryption_key 9|3 repository_info_should_query_staging 8|4 repository_info_should_query_prod 8|5 repo_query_auth_token 9|6 should_sync_index 8|7 query_only_repo_access #1", mm, em];
      }
    }
    class zjt extends bDt {
      constructor(t) {
        super(), this.text = "", this.richText = "", this.fileSelections = [], this.fileAttachments = [], this.images = [], this.conversationHistory = [], this.documentationIdentifiers = [], this.externalLinks = [], this.blobDataPerMessage = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zjt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zjt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zjt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zjt, t, r);
      }
      static $() {
        return ["HeadlessAgenticComposerPrompt|5 base_conversation_message #0|1 text 9|6 rich_text 9|2 file_selections #1*|3 file_attachments #2*|4 images #3*|7 conversation_history #0*|8 documentation_identifiers 9*|9 use_web 8?|10 external_links #4*|11 blob_data_per_message #5*", iN, Kjt, jjt, Lu, ju, J2];
      }
    }
    class Kjt extends bDt {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Kjt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Kjt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Kjt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Kjt, t, r);
      }
      static $() {
        return ["HeadlessAgenticComposerPrompt.FileSelection|1 relative_workspace_path 9"];
      }
    }
    class jjt extends bDt {
      constructor(t) {
        super(), this.name = "", this.contents = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jjt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jjt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jjt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jjt, t, r);
      }
      static $() {
        return ["HeadlessAgenticComposerPrompt.FileAttachment|1 name 9|2 contents 9"];
      }
    }
    class Vjt extends bDt {
      constructor(t) {
        super(), this.bcId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Vjt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Vjt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Vjt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Vjt, t, r);
      }
      static $() {
        return ["GetBackgroundComposerStatusRequest|1 bc_id 9|2 expected_scope #0", EG];
      }
    }
    class Hjt extends bDt {
      constructor(t) {
        super(), this.status = RDt.UNSPECIFIED, this.isUnread = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Hjt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Hjt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Hjt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Hjt, t, r);
      }
      static $() {
        return ["GetBackgroundComposerStatusResponse|1 status #0|2 is_unread 8", RDt];
      }
    }
    class Wjt extends bDt {
      constructor(t) {
        super(), this.bcId = "", this.followup = "", this.richFollowup = "", this.synchronous = !1, this.requestedAdditionalStoreIds = [], this.runEnvVars = {}, this.storeMounts = [], this.openInteractionSettlements = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Wjt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Wjt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Wjt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Wjt, t, r);
      }
      static $() {
        return ["AddAsyncFollowupBackgroundComposerRequest|1 bc_id 9|2 followup 9|4 rich_followup 9|3 synchronous 8|5 followup_message #0|6 model_details #1?|15 requested_model #2?|7 followup_source #3?|8 continue_rebase 8?|9 plan_followup_type #4?|10 followup_conversation_action #5?|11 followup_id 9?|12 time_budget_ms 3?|13 time_budget_seconds 3?|14 followup_system_reminder 9?|16 mcp_config_json 9?|17 requested_additional_store_ids 9*|18 run_env_vars 9,9|19 store_mounts #6*|20 resubmit_from_message_id 9?|21 use_experimental_model_opt_out 8?|22 coalescing_key 9?|23 pr_head_sha 9?|24 expected_scope #7|25 pr_agent_view #8|26 open_interaction_settlements #9*", iN, cu, NB, UDt, QDt, qq, v0, EG, _zt, WYt];
      }
    }
    class Qjt extends bDt {
      constructor(t) {
        super(), this.runId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Qjt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Qjt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Qjt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Qjt, t, r);
      }
      static $() {
        return ["AddAsyncFollowupBackgroundComposerResponse|1 run_id 9"];
      }
    }
    class Yjt extends bDt {
      constructor(t) {
        super(), this.bcId = "", this.source = UDt.UNSPECIFIED, this.promoteFollowupId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Yjt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Yjt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Yjt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Yjt, t, r);
      }
      static $() {
        return ["InjectBackgroundComposerContextRequest|1 bc_id 9|2 inject_context_action #0|3 source #1|4 followup_message #2|5 promote_followup_id 9|6 expected_scope #3", Wq, UDt, iN, EG];
      }
    }
    class Xjt extends bDt {
      constructor(t) {
        super(), this.outcome = Zjt.UNSPECIFIED, this.queuedRunId = "", this.fallbackReason = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Xjt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Xjt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Xjt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Xjt, t, r);
      }
      static $() {
        return ["InjectBackgroundComposerContextResponse|1 outcome #0|2 queued_run_id 9|3 fallback_reason 9", Zjt];
      }
    }
    var Zjt = (0, u.QT)(a.proto3, qDt, "InjectBackgroundComposerContextResponse.Outcome", [[0, "UNSPECIFIED"], [1, "QUEUED"], [2, "QUEUED_FOR_NEXT_TURN"], [3, "REJECTED"]], 1);
    class tVt extends bDt {
      constructor(t) {
        super(), this.bcId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new tVt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new tVt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new tVt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(tVt, t, r);
      }
      static $() {
        return ["SubmitInteractionResponseBackgroundComposerRequest|1 bc_id 9|2 interaction_response #0|3 ask_question_tool_call_id 9?|4 interaction_id 9?", Uv];
      }
    }
    class rVt extends bDt {
      constructor(t) {
        super(), this.resolutionOutcome = eVt.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rVt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rVt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rVt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rVt, t, r);
      }
      static $() {
        return ["SubmitInteractionResponseBackgroundComposerResponse|1 resolution_outcome #0", eVt];
      }
    }
    var eVt = (0, u.QT)(a.proto3, qDt, "SubmitInteractionResponseBackgroundComposerResponse.ResolutionOutcome", [[0, "UNSPECIFIED"], [1, "SIGNAL_ENQUEUED"], [2, "NOT_PAUSED"], [3, "QUERY_ID_SIGNAL_ENQUEUED"], [4, "ANSWER_ENQUEUED"]], 1);
    class nVt extends bDt {
      constructor(t) {
        super(), this.bcId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new nVt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new nVt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new nVt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(nVt, t, r);
      }
      static $() {
        return ["ListPendingFollowupsRequest|1 bc_id 9|2 expected_scope #0", EG];
      }
    }
    class sVt extends bDt {
      constructor(t) {
        super(), this.followupId = "", this.text = "", this.richText = "", this.createdAtMs = a.protoInt64.zero, this.source = UDt.UNSPECIFIED, this.cursorCommands = [], this.cursorCommandsExplicitlySet = !1, this.pastChats = [], this.pastChatsExplicitlySet = !1, this.blobData = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new sVt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new sVt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new sVt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(sVt, t, r);
      }
      static $() {
        return ["PendingFollowup|1 followup_id 9|2 text 9|3 rich_text 9|4 created_at_ms 3|5 source #0|6 cursor_commands #1*|7 cursor_commands_explicitly_set 8|8 past_chats #2*|9 past_chats_explicitly_set 8|10 conversation_action #3?|11 blob_data #4*|12 use_experimental_model_opt_out 8?", UDt, eB, sB, qq, w2];
      }
    }
    class iVt extends bDt {
      constructor(t) {
        super(), this.pendingFollowups = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new iVt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new iVt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new iVt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(iVt, t, r);
      }
      static $() {
        return ["ListPendingFollowupsResponse|1 pending_followups #0*", sVt];
      }
    }
    class oVt extends bDt {
      constructor(t) {
        super(), this.bcId = "", this.followupId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new oVt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new oVt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new oVt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(oVt, t, r);
      }
      static $() {
        return ["UpdatePendingFollowupRequest|1 bc_id 9|2 followup_id 9|3 updated_message #0|4 expected_scope #1", iN, EG];
      }
    }
    class aVt extends bDt {
      constructor(t) {
        super(), this.success = !1, this.errorMessage = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new aVt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new aVt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new aVt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(aVt, t, r);
      }
      static $() {
        return ["UpdatePendingFollowupResponse|1 success 8|2 error_message 9"];
      }
    }
    class uVt extends bDt {
      constructor(t) {
        super(), this.bcId = "", this.followupId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new uVt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new uVt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new uVt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(uVt, t, r);
      }
      static $() {
        return ["DeletePendingFollowupRequest|1 bc_id 9|2 followup_id 9|3 expected_scope #0", EG];
      }
    }
    class cVt extends bDt {
      constructor(t) {
        super(), this.success = !1, this.errorMessage = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cVt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cVt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cVt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cVt, t, r);
      }
      static $() {
        return ["DeletePendingFollowupResponse|1 success 8|2 error_message 9"];
      }
    }
    class lVt extends bDt {
      constructor(t) {
        super(), this.bcId = "", this.followupId = "", this.targetFollowupId = "", this.insertAfter = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lVt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lVt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lVt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lVt, t, r);
      }
      static $() {
        return ["ReorderPendingFollowupRequest|1 bc_id 9|2 followup_id 9|3 target_followup_id 9|4 insert_after 8|5 expected_scope #0", EG];
      }
    }
    class mVt extends bDt {
      constructor(t) {
        super(), this.success = !1, this.errorMessage = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mVt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mVt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mVt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mVt, t, r);
      }
      static $() {
        return ["ReorderPendingFollowupResponse|1 success 8|2 error_message 9"];
      }
    }