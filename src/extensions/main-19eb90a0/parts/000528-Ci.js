class Ci extends et {
        constructor(e) {
          super(), this.bcId = "", this.repoUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ci().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ci().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ci().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ci, e, t);
        }
        static $() {
          return ["CloudOnboardingAutoEnvSetupAcceptResult|1 bc_id 9|2 repo_url 9"];
        }
      }
      class Ti extends et {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ti().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ti().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ti().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ti, e, t);
        }
        static $() {
          return ["StartBackgroundComposerFromSnapshotResponse|1 composer #0|2 was_swapped_to_default 8?|3 initial_run_id 9?|4 auto_env_setup #1?|5 owner 9?", Uo, Ci];
        }
      }
      class Pi extends et {
        constructor(e) {
          super(), this.scmProvider = "", this.startFromScratch = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Pi().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Pi().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Pi().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Pi, e, t);
        }
        static $() {
          return ["StartCloudOnboardingRequest|1 start_request #0|2 scm_provider 9|3 start_from_scratch 8", ki];
        }
      }
      class Ai extends et {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ai().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ai().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ai().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ai, e, t);
        }
        static $() {
          return ["StartChangeMonitorOnboardingRequest|1 start_request #0", ki];
        }
      }
      class Ji extends et {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ji().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ji().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ji().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ji, e, t);
        }
        static $() {
          return ["EnsureMainBotRequest"];
        }
      }
      class Ri extends et {
        constructor(e) {
          super(), this.implementation = St.UNSPECIFIED, this.created = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ri().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ri().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ri().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ri, e, t);
        }
        static $() {
          return ["EnsureMainBotResponse|1 implementation #0|2 bc_id 9?|3 created 8", St];
        }
      }
      class Bi extends et {
        constructor(e) {
          super(), this.scmProvider = "", this.excludedRepositoryKeys = [], this.excludedRepositoryNodeIds = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Bi().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Bi().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Bi().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Bi, e, t);
        }
        static $() {
          return ["StartCloudOnboardingHeuristicEnvSetupRequest|1 scm_provider 9|2 excluded_repository_keys 9*|3 excluded_repository_node_ids 9*|4 max_results 5?"];
        }
      }
      class Mi extends et {
        constructor(e) {
          super(), this.admitted = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Mi().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Mi().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Mi().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Mi, e, t);
        }
        static $() {
          return ["StartCloudOnboardingHeuristicEnvSetupResponse|1 admitted 8"];
        }
      }
      class qi extends et {
        constructor(e) {
          super(), this.sourceBcId = "", this.mode = kt.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new qi().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new qi().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new qi().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(qi, e, t);
        }
        static $() {
          return ["ForkBackgroundComposerRequest|1 source_bc_id 9|2 mode #0|3 name 9?|4 turn_count 13?", kt];
        }
      }
      class Oi extends et {
        constructor(e) {
          super(), this.bcId = "", this.sourceBcId = "", this.mode = kt.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Oi().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Oi().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Oi().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Oi, e, t);
        }
        static $() {
          return ["ForkBackgroundComposerResponse|1 composer #0|2 bc_id 9|3 source_bc_id 9|4 mode #1|5 initial_run_id 9?", Uo, kt];
        }
      }
      class Di extends et {
        constructor(e) {
          super(), this.bcId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Di().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Di().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Di().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Di, e, t);
        }
        static $() {
          return ["AttachBackgroundComposerLogsRequest|1 bc_id 9|2 last_event_id 9?|3 worker_index 13?|4 last_docker_build_event_id 9?|5 last_setup_event_id 9?|6 associated_pod_key 9?|7 expected_scope #0", ie.Y];
        }
      }
      class Ni extends et {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ni().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ni().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ni().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ni, e, t);
        }
        static $() {
          return ["AttachBackgroundComposerLogsResponse|1 event #0|2 updated_status #1|3 start_error #2", Ui, W, s.vj];
        }
      }
      class Ui extends et {
        constructor(e) {
          super(), this.eventId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ui().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ui().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ui().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ui, e, t);
        }
        static $() {
          return ["AttachBackgroundComposerLogsResponse.Event|1 event_id 9|2 event #0|3 waterfall_update #1", h, Se];
        }
      }
      class Fi extends et {
        constructor(e) {
          super(), this.bcId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Fi().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Fi().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Fi().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Fi, e, t);
        }
        static $() {
          return ["AttachBackgroundComposerRequest|1 bc_id 9|2 starting_index 5?"];
        }
      }
      class $i extends et {
        constructor(e) {
          super(), this.startingCommit = "", this.baseBranch = "", this.statusUpdate = ct.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $i().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $i().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $i().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($i, e, t);
        }
        static $() {
          return ["AttachBackgroundComposerResponse|1 headless_agentic_composer_response #0|2 prompt #1|4 starting_commit 9|5 base_branch 9|6 status_update #2|3 diff_since_start #3", fa, Sa, ct, s.o$];
        }
      }
      class Li extends et {
        constructor(e) {
          super(), this.bcId = "", this.shouldSendPrefetchedBlobsFirst = !1, this.preFetchedBlobIds = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Li().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Li().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Li().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Li, e, t);
        }
        static $() {
          return ["StreamConversationRequest|1 bc_id 9|2 offset_key 9?|3 filter_heavy_step_data 8?|4 should_send_prefetched_blobs_first 8|5 pre_fetched_blob_ids 12*|6 prefetch_only_last_step_per_turn 8?|7 send_stream_signal_after_prefetch 8?|8 max_blobs_after_prefetch 13?|9 allow_streaming_when_terminal_status 8?|10 pre_fetched_blob_filter #0?|11 include_stream_heartbeats 8?|12 purpose #1?|13 expected_scope #2|14 max_turns_to_prefetch 13?|15 slim_cloud_agent_state 8?|16 tail_after_state_cursor 8?|17 send_caught_up_signal 8?|18 prefetch_window_steps 13?|19 omit_task_transcripts_in_updates 8?|20 preview_truncated_steps 8?|22 omit_edit_full_file_contents 8?|23 view #3?", ji, It, ie.Y, xt];
        }
      }
      class ji extends et {
        constructor(e) {
          super(), this.seed = 0, this.segmentLength = 0, this.segmentCount = 0, this.fingerprintBits = 0, this.slotCount = 0, this.packedFingerprints = new Uint8Array(0), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ji().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ji().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ji().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ji, e, t);
        }
        static $() {
          return ["PreFetchedBlobFilter|1 seed 13|2 segment_length 13|3 segment_count 13|4 fingerprint_bits 13|5 slot_count 13|6 packed_fingerprints 12"];
        }
      }
      class Gi extends et {
        constructor(e) {
          super(), this.phase = zi.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Gi().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Gi().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Gi().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Gi, e, t);
        }
        static $() {
          return ["ReadOnlySharedPodLifecycleEvent|1 phase #0", zi];
        }
      }
      var zi = (0, i.QT)(n.proto3, Xe, "ReadOnlySharedPodLifecycleEvent.Phase", [[0, "UNSPECIFIED"], [2, "AWAITING_FULL_POD"], [3, "INACTIVE"]], 1);
      class Hi extends et {
        constructor(e) {
          super(), this.workerIndex = 0, this.event = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Hi().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Hi().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Hi().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Hi, e, t);
        }
        static $() {
          return ["WorkerLifecycleEvent|1 worker_index 13|2 creating #0 event|3 pinned_worker_offline #0 event|4 pinned_worker_reconnected #0 event", n.Empty];
        }
      }
      class Wi extends et {
        constructor(e) {
          super(), this.id = new Uint8Array(0), this.value = new Uint8Array(0), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Wi().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Wi().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Wi().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Wi, e, t);
        }
        static $() {
          return ["PreFetchedBlob|1 id 12|2 value 12"];
        }
      }
      class Ki extends et {
        constructor(e) {
          super(), this.message = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ki().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ki().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ki().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ki, e, t);
        }
        static $() {
          return ["StreamConversationResponse|3 initial_state #0 message|4 interaction_update_with_offset #1 message|5 cloud_agent_state_with_id_and_offset #2 message|6 workflow_status_with_offset #3 message|7 prefetched_blobs #4 message|8 stream_signal #5 message|9 transient_error_with_offset #6 message|10 dev_banner_message #7 message|11 worker_lifecycle_event_with_offset #8 message|12 interaction_query_with_offset #9 message|13 read_only_shared_pod_lifecycle_event_with_offset #10 message|14 stream_heartbeat #11 message|15 interaction_settled_with_offset #12 message", Zi, Xi, Qi, ta, Yi, Vi, ra, na, oa, ea, ia, sa, aa];
        }
      }
      var Vi = (0, i.QT)(n.proto3, Xe, "StreamConversationResponse.StreamSignal", [[0, "UNSPECIFIED"], [1, "END_OF_INITIAL_STATE_PREFETCH"], [2, "CAUGHT_UP"]], 1);
      class Yi extends et {
        constructor(e) {
          super(), this.preFetchedBlobs = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Yi().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Yi().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Yi().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Yi, e, t);
        }
        static $() {
          return ["StreamConversationResponse.PrefetchedBlobs|1 pre_fetched_blobs #0*", Wi];
        }
      }
      class Zi extends et {
        constructor(e) {
          super(), this.blobId = new Uint8Array(0), this.preFetchedBlobs = [], this.workflowStatus = lt.UNSPECIFIED, this.userDisplayInfos = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Zi().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Zi().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Zi().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Zi, e, t);
        }
        static $() {
          return ["StreamConversationResponse.InitialState|1 blob_id 12|2 cloud_agent_state #0|4 pre_fetched_blobs #1*|5 workflow_status #2|6 user_display_infos #3*", vp, Wi, lt, le._8g];
        }
      }
      class Qi extends et {
        constructor(e) {
          super(), this.offsetKey = "", this.blobId = new Uint8Array(0), this.preFetchedBlobs = [], this.userDisplayInfos = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Qi().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Qi().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Qi().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Qi, e, t);
        }
        static $() {
          return ["StreamConversationResponse.CloudAgentStateWithIdAndOffset|1 offset_key 9|2 blob_id 12|3 cloud_agent_state #0|4 pre_fetched_blobs #1*|5 user_display_infos #2*", vp, Wi, le._8g];
        }
      }
      class Xi extends et {
        constructor(e) {
          super(), this.offsetKey = "", this.userDisplayInfos = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Xi().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Xi().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Xi().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Xi, e, t);
        }
        static $() {
          return ["StreamConversationResponse.InteractionUpdateWithOffset|1 offset_key 9|2 interaction_update #0|3 user_display_infos #1*", le.Uq, le._8g];
        }
      }
      class ea extends et {
        constructor(e) {
          super(), this.offsetKey = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ea().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ea().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ea().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ea, e, t);
        }
        static $() {
          return ["StreamConversationResponse.InteractionQueryWithOffset|1 offset_key 9|2 interaction_query #0", le.Pd7];
        }
      }
      class ta extends et {
        constructor(e) {
          super(), this.offsetKey = "", this.workflowStatus = lt.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ta().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ta().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ta().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ta, e, t);
        }
        static $() {
          return ["StreamConversationResponse.WorkflowStatusWithOffset|1 offset_key 9|2 workflow_status #0", lt];
        }
      }
      class ra extends et {
        constructor(e) {
          super(), this.offsetKey = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ra().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ra().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ra().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ra, e, t);
        }
        static $() {
          return ["StreamConversationResponse.TransientErrorWithOffset|1 offset_key 9|2 transient_error #0", Ep];
        }
      }
      class na extends et {
        constructor(e) {
          super(), this.text = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new na().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new na().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new na().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(na, e, t);
        }
        static $() {
          return ["StreamConversationResponse.DevBannerMessage|1 text 9"];
        }
      }
      class sa extends et {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new sa().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new sa().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new sa().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(sa, e, t);
        }
        static $() {
          return ["StreamConversationResponse.StreamHeartbeat"];
        }
      }
      class oa extends et {
        constructor(e) {
          super(), this.offsetKey = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new oa().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new oa().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new oa().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(oa, e, t);
        }
        static $() {
          return ["StreamConversationResponse.WorkerLifecycleEventWithOffset|1 offset_key 9|2 worker_lifecycle_event #0", Hi];
        }
      }
      class ia extends et {
        constructor(e) {
          super(), this.offsetKey = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ia().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ia().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ia().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ia, e, t);
        }
        static $() {
          return ["StreamConversationResponse.ReadOnlySharedPodLifecycleEventWithOffset|1 offset_key 9|2 read_only_shared_pod_lifecycle_event #0", Gi];
        }
      }
      class aa extends et {
        constructor(e) {
          super(), this.offsetKey = "", this.interactionId = "", this.state = Xt.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new aa().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new aa().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new aa().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(aa, e, t);
        }
        static $() {
          return ["StreamConversationResponse.InteractionSettledWithOffset|1 offset_key 9|2 interaction_id 9|3 state #0|4 reason 9?|5 answer #1?", Xt, Me.tz];
        }
      }
      class ca extends et {
        constructor(e) {
          super(), this.bcId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ca().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ca().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ca().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ca, e, t);
        }
        static $() {
          return ["GetLatestAgentConversationStateRequest|1 bc_id 9"];
        }
      }
      class la extends et {
        constructor(e) {
          super(), this.numPriorInteractionUpdates = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new la().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new la().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new la().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(la, e, t);
        }
        static $() {
          return ["LatestAgentConversationState|1 conversation_state #0|2 num_prior_interaction_updates 13|3 conversation_rewind_epoch 13?", le.Y9z];
        }
      }
      class ua extends et {
        constructor(e) {
          super(), this.preFetchedBlobs = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ua().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ua().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ua().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ua, e, t);
        }
        static $() {
          return ["GetLatestAgentConversationStateResponse|1 latest_conversation_state #0|2 pre_fetched_blobs #1*", la, Wi];
        }
      }
      class da extends et {
        constructor(e) {
          super(), this.bcId = "", this.blobId = new Uint8Array(0), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new da().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new da().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new da().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(da, e, t);
        }
        static $() {
          return ["GetBlobForAgentKVRequest|1 bc_id 9|2 blob_id 12|3 expected_scope #0", ie.Y];
        }
      }
      class pa extends et {
        constructor(e) {
          super(), this.blobData = new Uint8Array(0), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new pa().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new pa().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new pa().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(pa, e, t);
        }
        static $() {
          return ["GetBlobForAgentKVResponse|1 blob_data 12"];
        }
      }
      class ma extends et {
        constructor(e) {
          super(), this.bcId = "", this.turnIds = [], this.heldStepsOfFirst = 0, this.windowSteps = 0, this.previewTruncatedSteps = !1, this.omitEditFullFileContents = !1, this.filterHeavyStepData = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ma().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ma().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ma().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ma, e, t);
        }
        static $() {
          return ["GetConversationPageRequest|1 bc_id 9|2 turn_ids 12*|3 held_steps_of_first 13|4 window_steps 13|5 preview_truncated_steps 8|6 omit_edit_full_file_contents 8|7 filter_heavy_step_data 8|8 expected_scope #0", ie.Y];
        }
      }
      class ha extends et {
        constructor(e) {
          super(), this.blobs = [], this.steps = 0, this.reachedFirstTurn = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ha().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ha().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ha().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ha, e, t);
        }
        static $() {
          return ["GetConversationPageResponse|1 blobs #0*|2 steps 13|3 reached_first_turn 8", Wi];
        }
      }
      class fa extends et {
        constructor(e) {
          super(), this.text = "", this.isMessageDone = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new fa().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new fa().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new fa().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(fa, e, t);
        }
        static $() {
          return ["HeadlessAgenticComposerResponse|1 text 9|2 tool_call #0?|3 final_tool_result #1?|6 streamed_back_tool_call #2?|4 user_message #3|5 is_message_done 8|7 error #4?|8 human_message #5|9 thinking #6?|10 thinking_duration_ms 5?|12 thinking_style #7?|11 status #8?", qe.TE4, ya, qe.Faf, ga, wa, ue.hS, ue.I8, ue.ZP, va];
        }
      }
      class ga extends et {
        constructor(e) {
          super(), this.text = "", this.richText = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ga().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ga().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ga().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ga, e, t);
        }
        static $() {
          return ["HeadlessAgenticComposerResponse.UserMessage|1 text 9|2 rich_text 9"];
        }
      }
      class ya extends et {
        constructor(e) {
          super(), this.toolCallId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ya().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ya().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ya().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ya, e, t);
        }
        static $() {
          return ["HeadlessAgenticComposerResponse.FinalToolResult|1 tool_call_id 9|2 result #0", qe.Ue3];
        }
      }
      class wa extends et {
        constructor(e) {
          super(), this.message = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new wa().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new wa().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new wa().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(wa, e, t);
        }
        static $() {
          return ["HeadlessAgenticComposerResponse.Error|1 message 9|2 error_details #0", s.vj];
        }
      }
      class va extends et {
        constructor(e) {
          super(), this.type = _a.UNSPECIFIED, this.message = "", this.isComplete = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new va().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new va().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new va().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(va, e, t);
        }
        static $() {
          return ["HeadlessAgenticComposerResponse.Status|1 type #0|2 message 9|3 is_complete 8", _a];
        }
      }
      var _a = (0, i.QT)(n.proto3, Xe, "HeadlessAgenticComposerResponse.Status.StatusType", [[0, "UNSPECIFIED"], [1, "INDEX_SYNC"], [2, "GENERIC"]], 1);
      class ba extends et {
        constructor(e) {
          super(), this.pathEncryptionKey = "", this.repositoryInfoShouldQueryStaging = !1, this.repositoryInfoShouldQueryProd = !1, this.repoQueryAuthToken = "", this.shouldSyncIndex = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ba().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ba().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ba().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ba, e, t);
        }
        static $() {
          return ["HeadlessAgenticComposerRepositoryInfo|1 repository_info #0|2 path_encryption_key 9|3 repository_info_should_query_staging 8|4 repository_info_should_query_prod 8|5 repo_query_auth_token 9|6 should_sync_index 8|7 query_only_repo_access #1", Oe.bn, Oe.bq];
        }
      }
      class Sa extends et {
        constructor(e) {
          super(), this.text = "", this.richText = "", this.fileSelections = [], this.fileAttachments = [], this.images = [], this.conversationHistory = [], this.documentationIdentifiers = [], this.externalLinks = [], this.blobDataPerMessage = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Sa().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Sa().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Sa().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Sa, e, t);
        }
        static $() {
          return ["HeadlessAgenticComposerPrompt|5 base_conversation_message #0|1 text 9|6 rich_text 9|2 file_selections #1*|3 file_attachments #2*|4 images #3*|7 conversation_history #0*|8 documentation_identifiers 9*|9 use_web 8?|10 external_links #4*|11 blob_data_per_message #5*", ue.hS, ka, Ia, s.UR, s.ot, Le];
        }
      }
      class ka extends et {
        constructor(e) {
          super(), this.relativeWorkspacePath = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ka().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ka().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ka().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ka, e, t);
        }
        static $() {
          return ["HeadlessAgenticComposerPrompt.FileSelection|1 relative_workspace_path 9"];
        }
      }
      class Ia extends et {
        constructor(e) {
          super(), this.name = "", this.contents = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ia().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ia().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ia().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ia, e, t);
        }
        static $() {
          return ["HeadlessAgenticComposerPrompt.FileAttachment|1 name 9|2 contents 9"];
        }
      }
      class xa extends et {
        constructor(e) {
          super(), this.bcId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xa().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xa().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xa().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xa, e, t);
        }
        static $() {
          return ["GetBackgroundComposerStatusRequest|1 bc_id 9|2 expected_scope #0", ie.Y];
        }
      }