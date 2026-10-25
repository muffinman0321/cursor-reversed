class Ri extends ct {
        constructor(e) {
          super(), this.snapshotNameOrId = "", this.prompt = "", this.richPrompt = "", this.files = [], this.additionalModelDetails = [], this.requestedModels = [], this.snapshotWorkspaceRootPath = "", this.startForAuthIdOnTeam = "", this.autoBranch = !1, this.returnImmediately = !1, this.images = [], this.conversationHistory = [], this.documentationIdentifiers = [], this.externalLinks = [], this.bcId = "", this.preFetchedBlobs = [], this.labels = [], this.skills = [], this.customSubagents = [], this.requestedAdditionalStoreIds = [], this.storeMounts = [], this.runEnvVars = {}, this.externalMetadata = {}, this.teamMcpServerNames = [], n.proto3.util.initPartial(e, this);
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
          return ["StartBackgroundComposerFromSnapshotRequest|1 snapshot_name_or_id 9|11 devcontainer_starting_point #0|2 prompt 9|17 rich_prompt 9|3 files #1*|4 model_details #2|16 additional_model_details #2*|58 requested_models #3*|5 repository_info #4|6 snapshot_workspace_root_path 9|8 start_for_auth_id_on_team 9|9 auto_branch 8|10 return_immediately 8|12 force_vm_backend 9?|15 force_cluster 9?|29 force_machine_template 9?|13 images #5*|14 repo_url 9?|18 conversation_history #6*|23 source #7?|19 documentation_identifiers 9*|20 use_web 8?|21 external_links #8*|22 bc_id 9|24 slack_channel_id 9?|25 slack_message_timestamp 9?|27 slack_team_id 9?|28 linear_issue_id 9?|40 github_issue_id 9?|26 add_initial_message_to_responses 8?|30 linear_org_id 9?|33 linear_issue_identifier 9?|94 external_source_metadata #9?|31 base_branch 9?|38 custom_branch_name 9?|32 client_ip 9?|34 prompt_group_id 9?|53 should_synthesize 8?|35 pod_id 9?|36 wait_on_branch_name 8?|37 auto_create_pr 8?|39 webhook_config #10?|41 starting_message_type #11?|42 open_as_cursor_github_app 8?|43 skip_reviewer_request 8?|44 conversation_action #12?|45 test_mode_enabled 8?|60 skip_user_install_commands_and_cloud_testing 8?|46 agent_session_id 9?|47 conversation_state #13?|48 pre_fetched_blobs #14*|49 kickoff_message_id 9?|50 name 9?|51 enable_setup_vm_environment_tool 8?|52 grind_mode_config #15?|73 automation_id 9?|55 use_private_worker 8?|59 labels #16*|97 private_worker_owner_filter #17?|100 private_workspace_identifier #18?|110 workspace_binding #19?|56 force_non_chargeable 8?|57 pr_url 9?|75 effort_mode #20?|76 auto_proceed_after_planning 8?|77 time_budget_seconds 3?|78 time_budget_ms 3?|79 init_empty_repo 8?|80 skills #21*|81 cloud_plugin_manifest_json 9?|82 cloud_plugin_snapshot_token 9?|95 mcp_config_json 9?|96 custom_subagents #22*|98 team_id 5?|99 cloud_subagent_parent #23?|101 requested_additional_store_ids 9*|108 store_mounts #24*|104 is_slack_v2 8?|113 is_slack_v1_5 8?|105 named_agent_id 9?|106 named_agent_session_key 9?|107 named_agent_session_kind 9?|109 named_agent_profile #25?|111 run_env_vars 9,9|112 selected_private_worker_id 9?|114 use_experimental_model_opt_out 8?|115 forked_from_bc_id 9?|116 requested_environment_build_id 9?|137 resolved_environment_build_id 9?|117 external_metadata 9,9|118 environment_setup_run_started_metadata #26?|119 project_details #27?|120 disable_pr_management_tool 8?|121 system_prompt_spec #28?|122 project_metadata #29?|123 new_project_seeded_empty_root 8?|124 manager_spawn_kind #30?|125 grok_bot_handoff_lineage #31?|126 same_vm_machine_owner_bc_id 9?|127 manager_bc_id 9?|128 manager_tool_call_id 9?|129 expected_scope #32|130 pr_agent_view #33|131 placement_grant_id 9?|132 agent_store_owner_bc_id 9?|133 staged_project_id 9?|135 eval_overrides #34?|136 slack_code_channels_admitted 8?|138 create_tracked_task_list 8?|139 team_mcp_server_names 9*", Ii, Mi, s.Gm, ce.G4, Pa, s.UR, ue.hS, wt, s.ot, ai, Ji, or, le.QFf, le.Y9z, ta, Ti, Ym, yh, ci, li, de.K$, pe.N, me.zz, pi, he.Yn, Vo, Pi, le.umU, fe.$, Or, lt, Oi, ie.Y, ro, Ai];
        }
      }
      class Mi extends ct {
        constructor(e) {
          super(), this.relativeWorkspacePath = "", this.contents = "", n.proto3.util.initPartial(e, this);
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
          return ["StartBackgroundComposerFromSnapshotRequest.File|1 relative_workspace_path 9|2 contents 9"];
        }
      }
      class Ji extends ct {
        constructor(e) {
          super(), this.url = "", n.proto3.util.initPartial(e, this);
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
          return ["StartBackgroundComposerFromSnapshotRequest.WebhookConfig|1 url 9|2 secret 9?"];
        }
      }
      class Oi extends ct {
        constructor(e) {
          super(), this.grokBotAgentId = "", this.launchingRequestId = "", this.launchingRootRequestId = "", this.launchingToolCallId = "", n.proto3.util.initPartial(e, this);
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
          return ["GrokBotHandoffLineage|1 grok_bot_agent_id 9|2 launching_request_id 9|3 launching_root_request_id 9|4 launching_tool_call_id 9"];
        }
      }
      class Bi extends ct {
        constructor(e) {
          super(), this.bcId = "", this.repoUrl = "", n.proto3.util.initPartial(e, this);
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
          return ["CloudOnboardingAutoEnvSetupAcceptResult|1 bc_id 9|2 repo_url 9"];
        }
      }
      class Di extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["StartBackgroundComposerFromSnapshotResponse|1 composer #0|2 was_swapped_to_default 8?|3 initial_run_id 9?|4 auto_env_setup #1?|5 owner 9?", Ho, Bi];
        }
      }
      class qi extends ct {
        constructor(e) {
          super(), this.scmProvider = "", this.startFromScratch = !1, n.proto3.util.initPartial(e, this);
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
          return ["StartCloudOnboardingRequest|1 start_request #0|2 scm_provider 9|3 start_from_scratch 8", Ri];
        }
      }
      class Ni extends ct {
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
          return ["StartChangeMonitorOnboardingRequest|1 start_request #0", Ri];
        }
      }
      class Fi extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["EnsureMainBotRequest"];
        }
      }
      class Ui extends ct {
        constructor(e) {
          super(), this.implementation = At.UNSPECIFIED, this.created = !1, n.proto3.util.initPartial(e, this);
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
          return ["EnsureMainBotResponse|1 implementation #0|2 bc_id 9?|3 created 8", At];
        }
      }
      class Li extends ct {
        constructor(e) {
          super(), this.scmProvider = "", this.excludedRepositoryKeys = [], this.excludedRepositoryNodeIds = [], n.proto3.util.initPartial(e, this);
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
          return ["StartCloudOnboardingHeuristicEnvSetupRequest|1 scm_provider 9|2 excluded_repository_keys 9*|3 excluded_repository_node_ids 9*|4 max_results 5?"];
        }
      }
      class $i extends ct {
        constructor(e) {
          super(), this.admitted = !1, n.proto3.util.initPartial(e, this);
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
          return ["StartCloudOnboardingHeuristicEnvSetupResponse|1 admitted 8"];
        }
      }
      class ji extends ct {
        constructor(e) {
          super(), this.sourceBcId = "", this.mode = Rt.UNSPECIFIED, n.proto3.util.initPartial(e, this);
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
          return ["ForkBackgroundComposerRequest|1 source_bc_id 9|2 mode #0|3 name 9?|4 turn_count 13?", Rt];
        }
      }
      class Gi extends ct {
        constructor(e) {
          super(), this.bcId = "", this.sourceBcId = "", this.mode = Rt.UNSPECIFIED, n.proto3.util.initPartial(e, this);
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
          return ["ForkBackgroundComposerResponse|1 composer #0|2 bc_id 9|3 source_bc_id 9|4 mode #1|5 initial_run_id 9?", Ho, Rt];
        }
      }
      class zi extends ct {
        constructor(e) {
          super(), this.bcId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new zi().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new zi().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new zi().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(zi, e, t);
        }
        static $() {
          return ["AttachBackgroundComposerLogsRequest|1 bc_id 9|2 last_event_id 9?|3 worker_index 13?|4 last_docker_build_event_id 9?|5 last_setup_event_id 9?|6 associated_pod_key 9?|7 expected_scope #0", ie.Y];
        }
      }
      class Wi extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["AttachBackgroundComposerLogsResponse|1 event #0|2 updated_status #1|3 start_error #2", Hi, H, s.vj];
        }
      }
      class Hi extends ct {
        constructor(e) {
          super(), this.eventId = "", n.proto3.util.initPartial(e, this);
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
          return ["AttachBackgroundComposerLogsResponse.Event|1 event_id 9|2 event #0|3 waterfall_update #1", h, Se];
        }
      }
      class Ki extends ct {
        constructor(e) {
          super(), this.bcId = "", n.proto3.util.initPartial(e, this);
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
          return ["AttachBackgroundComposerRequest|1 bc_id 9|2 starting_index 5?"];
        }
      }
      class Vi extends ct {
        constructor(e) {
          super(), this.startingCommit = "", this.baseBranch = "", this.statusUpdate = gt.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Vi().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Vi().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Vi().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Vi, e, t);
        }
        static $() {
          return ["AttachBackgroundComposerResponse|1 headless_agentic_composer_response #0|2 prompt #1|4 starting_commit 9|5 base_branch 9|6 status_update #2|3 diff_since_start #3", ka, Aa, gt, s.o$];
        }
      }
      class Yi extends ct {
        constructor(e) {
          super(), this.bcId = "", this.shouldSendPrefetchedBlobsFirst = !1, this.preFetchedBlobIds = [], n.proto3.util.initPartial(e, this);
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
          return ["StreamConversationRequest|1 bc_id 9|2 offset_key 9?|3 filter_heavy_step_data 8?|4 should_send_prefetched_blobs_first 8|5 pre_fetched_blob_ids 12*|6 prefetch_only_last_step_per_turn 8?|7 send_stream_signal_after_prefetch 8?|8 max_blobs_after_prefetch 13?|9 allow_streaming_when_terminal_status 8?|10 pre_fetched_blob_filter #0?|11 include_stream_heartbeats 8?|12 purpose #1?|13 expected_scope #2|14 max_turns_to_prefetch 13?|15 slim_cloud_agent_state 8?|16 tail_after_state_cursor 8?|17 send_caught_up_signal 8?|18 prefetch_window_steps 13?|19 omit_task_transcripts_in_updates 8?|20 preview_truncated_steps 8?|22 omit_edit_full_file_contents 8?|23 view #3?", Qi, Mt, ie.Y, Jt];
        }
      }
      class Qi extends ct {
        constructor(e) {
          super(), this.seed = 0, this.segmentLength = 0, this.segmentCount = 0, this.fingerprintBits = 0, this.slotCount = 0, this.packedFingerprints = new Uint8Array(0), n.proto3.util.initPartial(e, this);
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
          return ["PreFetchedBlobFilter|1 seed 13|2 segment_length 13|3 segment_count 13|4 fingerprint_bits 13|5 slot_count 13|6 packed_fingerprints 12"];
        }
      }
      class Xi extends ct {
        constructor(e) {
          super(), this.phase = Zi.UNSPECIFIED, n.proto3.util.initPartial(e, this);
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
          return ["ReadOnlySharedPodLifecycleEvent|1 phase #0", Zi];
        }
      }
      var Zi = (0, i.QT)(n.proto3, at, "ReadOnlySharedPodLifecycleEvent.Phase", [[0, "UNSPECIFIED"], [2, "AWAITING_FULL_POD"], [3, "INACTIVE"]], 1);
      class ea extends ct {
        constructor(e) {
          super(), this.workerIndex = 0, this.event = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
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
          return ["WorkerLifecycleEvent|1 worker_index 13|2 creating #0 event|3 pinned_worker_offline #0 event|4 pinned_worker_reconnected #0 event", n.Empty];
        }
      }
      class ta extends ct {
        constructor(e) {
          super(), this.id = new Uint8Array(0), this.value = new Uint8Array(0), n.proto3.util.initPartial(e, this);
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
          return ["PreFetchedBlob|1 id 12|2 value 12"];
        }
      }
      class ra extends ct {
        constructor(e) {
          super(), this.message = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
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
          return ["StreamConversationResponse|3 initial_state #0 message|4 interaction_update_with_offset #1 message|5 cloud_agent_state_with_id_and_offset #2 message|6 workflow_status_with_offset #3 message|7 prefetched_blobs #4 message|8 stream_signal #5 message|9 transient_error_with_offset #6 message|10 dev_banner_message #7 message|11 worker_lifecycle_event_with_offset #8 message|12 interaction_query_with_offset #9 message|13 read_only_shared_pod_lifecycle_event_with_offset #10 message|14 stream_heartbeat #11 message|15 interaction_settled_with_offset #12 message", oa, aa, ia, la, sa, na, ua, da, ma, ca, ha, pa, fa];
        }
      }
      var na = (0, i.QT)(n.proto3, at, "StreamConversationResponse.StreamSignal", [[0, "UNSPECIFIED"], [1, "END_OF_INITIAL_STATE_PREFETCH"], [2, "CAUGHT_UP"]], 1);
      class sa extends ct {
        constructor(e) {
          super(), this.preFetchedBlobs = [], n.proto3.util.initPartial(e, this);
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
          return ["StreamConversationResponse.PrefetchedBlobs|1 pre_fetched_blobs #0*", ta];
        }
      }
      class oa extends ct {
        constructor(e) {
          super(), this.blobId = new Uint8Array(0), this.preFetchedBlobs = [], this.workflowStatus = yt.UNSPECIFIED, this.userDisplayInfos = [], n.proto3.util.initPartial(e, this);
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
          return ["StreamConversationResponse.InitialState|1 blob_id 12|2 cloud_agent_state #0|4 pre_fetched_blobs #1*|5 workflow_status #2|6 user_display_infos #3*", Tp, ta, yt, le._8g];
        }
      }
      class ia extends ct {
        constructor(e) {
          super(), this.offsetKey = "", this.blobId = new Uint8Array(0), this.preFetchedBlobs = [], this.userDisplayInfos = [], n.proto3.util.initPartial(e, this);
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
          return ["StreamConversationResponse.CloudAgentStateWithIdAndOffset|1 offset_key 9|2 blob_id 12|3 cloud_agent_state #0|4 pre_fetched_blobs #1*|5 user_display_infos #2*", Tp, ta, le._8g];
        }
      }
      class aa extends ct {
        constructor(e) {
          super(), this.offsetKey = "", this.userDisplayInfos = [], n.proto3.util.initPartial(e, this);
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
          return ["StreamConversationResponse.InteractionUpdateWithOffset|1 offset_key 9|2 interaction_update #0|3 user_display_infos #1*", le.Uq, le._8g];
        }
      }
      class ca extends ct {
        constructor(e) {
          super(), this.offsetKey = "", n.proto3.util.initPartial(e, this);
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
          return ["StreamConversationResponse.InteractionQueryWithOffset|1 offset_key 9|2 interaction_query #0", le.Pd7];
        }
      }
      class la extends ct {
        constructor(e) {
          super(), this.offsetKey = "", this.workflowStatus = yt.UNSPECIFIED, n.proto3.util.initPartial(e, this);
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
          return ["StreamConversationResponse.WorkflowStatusWithOffset|1 offset_key 9|2 workflow_status #0", yt];
        }
      }
      class ua extends ct {
        constructor(e) {
          super(), this.offsetKey = "", n.proto3.util.initPartial(e, this);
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
          return ["StreamConversationResponse.TransientErrorWithOffset|1 offset_key 9|2 transient_error #0", Op];
        }
      }
      class da extends ct {
        constructor(e) {
          super(), this.text = "", n.proto3.util.initPartial(e, this);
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
          return ["StreamConversationResponse.DevBannerMessage|1 text 9"];
        }
      }
      class pa extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["StreamConversationResponse.StreamHeartbeat"];
        }
      }
      class ma extends ct {
        constructor(e) {
          super(), this.offsetKey = "", n.proto3.util.initPartial(e, this);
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
          return ["StreamConversationResponse.WorkerLifecycleEventWithOffset|1 offset_key 9|2 worker_lifecycle_event #0", ea];
        }
      }
      class ha extends ct {
        constructor(e) {
          super(), this.offsetKey = "", n.proto3.util.initPartial(e, this);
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
          return ["StreamConversationResponse.ReadOnlySharedPodLifecycleEventWithOffset|1 offset_key 9|2 read_only_shared_pod_lifecycle_event #0", Xi];
        }
      }
      class fa extends ct {
        constructor(e) {
          super(), this.offsetKey = "", this.interactionId = "", this.state = ar.UNSPECIFIED, n.proto3.util.initPartial(e, this);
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
          return ["StreamConversationResponse.InteractionSettledWithOffset|1 offset_key 9|2 interaction_id 9|3 state #0|4 reason 9?|5 answer #1?", ar, Oe.tz];
        }
      }
      class ga extends ct {
        constructor(e) {
          super(), this.bcId = "", n.proto3.util.initPartial(e, this);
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
          return ["GetLatestAgentConversationStateRequest|1 bc_id 9"];
        }
      }
      class ya extends ct {
        constructor(e) {
          super(), this.numPriorInteractionUpdates = 0, n.proto3.util.initPartial(e, this);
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
          return ["LatestAgentConversationState|1 conversation_state #0|2 num_prior_interaction_updates 13|3 conversation_rewind_epoch 13?", le.Y9z];
        }
      }
      class wa extends ct {
        constructor(e) {
          super(), this.preFetchedBlobs = [], n.proto3.util.initPartial(e, this);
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
          return ["GetLatestAgentConversationStateResponse|1 latest_conversation_state #0|2 pre_fetched_blobs #1*", ya, ta];
        }
      }
      class va extends ct {
        constructor(e) {
          super(), this.bcId = "", this.blobId = new Uint8Array(0), n.proto3.util.initPartial(e, this);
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
          return ["GetBlobForAgentKVRequest|1 bc_id 9|2 blob_id 12|3 expected_scope #0", ie.Y];
        }
      }
      class _a extends ct {
        constructor(e) {
          super(), this.blobData = new Uint8Array(0), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _a().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _a().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _a().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_a, e, t);
        }
        static $() {
          return ["GetBlobForAgentKVResponse|1 blob_data 12"];
        }
      }
      class ba extends ct {
        constructor(e) {
          super(), this.bcId = "", this.turnIds = [], this.heldStepsOfFirst = 0, this.windowSteps = 0, this.previewTruncatedSteps = !1, this.omitEditFullFileContents = !1, this.filterHeavyStepData = !1, n.proto3.util.initPartial(e, this);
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
          return ["GetConversationPageRequest|1 bc_id 9|2 turn_ids 12*|3 held_steps_of_first 13|4 window_steps 13|5 preview_truncated_steps 8|6 omit_edit_full_file_contents 8|7 filter_heavy_step_data 8|8 expected_scope #0", ie.Y];
        }
      }
      class Sa extends ct {
        constructor(e) {
          super(), this.blobs = [], this.steps = 0, this.reachedFirstTurn = !1, n.proto3.util.initPartial(e, this);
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
          return ["GetConversationPageResponse|1 blobs #0*|2 steps 13|3 reached_first_turn 8", ta];
        }
      }
      class ka extends ct {
        constructor(e) {
          super(), this.text = "", this.isMessageDone = !1, n.proto3.util.initPartial(e, this);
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
          return ["HeadlessAgenticComposerResponse|1 text 9|2 tool_call #0?|3 final_tool_result #1?|6 streamed_back_tool_call #2?|4 user_message #3|5 is_message_done 8|7 error #4?|8 human_message #5|9 thinking #6?|10 thinking_duration_ms 5?|12 thinking_style #7?|11 status #8?", Be.TE4, Ea, Be.Faf, xa, Ia, ue.hS, ue.I8, ue.ZP, Ta];
        }
      }
      class xa extends ct {
        constructor(e) {
          super(), this.text = "", this.richText = "", n.proto3.util.initPartial(e, this);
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
          return ["HeadlessAgenticComposerResponse.UserMessage|1 text 9|2 rich_text 9"];
        }
      }