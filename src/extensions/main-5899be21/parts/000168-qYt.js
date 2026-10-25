class qYt extends bDt {
      constructor(t) {
        super(), this.deviceId = "", this.platform = yFt.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qYt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qYt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qYt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qYt, t, r);
      }
      static $() {
        return ["DeletePushNotificationTokenRequest|1 device_id 9|2 platform #0", yFt];
      }
    }
    class bYt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bYt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bYt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bYt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bYt, t, r);
      }
      static $() {
        return ["DeletePushNotificationTokenResponse"];
      }
    }
    class vYt extends bDt {
      constructor(t) {
        super(), this.approvalId = "", this.resolution = wFt.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vYt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vYt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vYt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vYt, t, r);
      }
      static $() {
        return ["ResolveOriginAgentApprovalRequest|1 approval_id 9|2 resolution #0", wFt];
      }
    }
    class kYt extends bDt {
      constructor(t) {
        super(), this.accepted = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new kYt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new kYt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new kYt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(kYt, t, r);
      }
      static $() {
        return ["ResolveOriginAgentApprovalResponse|1 accepted 8"];
      }
    }
    class PYt extends bDt {
      constructor(t) {
        super(), this.approvalId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new PYt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new PYt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new PYt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(PYt, t, r);
      }
      static $() {
        return ["GetOriginAgentApprovalRequest|1 approval_id 9"];
      }
    }
    class IYt extends bDt {
      constructor(t) {
        super(), this.summary = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new IYt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new IYt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new IYt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(IYt, t, r);
      }
      static $() {
        return ["GetOriginAgentApprovalResponse|1 summary 9|2 approval #0?", BGt];
      }
    }
    class TYt extends bDt {
      constructor(t) {
        super(), this.bcId = "", this.title = "", this.status = RDt.UNSPECIFIED, this.startedAtEpochSeconds = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new TYt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new TYt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new TYt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(TYt, t, r);
      }
      static $() {
        return ["LiveActivityAgentEntry|1 bc_id 9|2 title 9|3 status #0|4 started_at_epoch_seconds 3|5 repo_label 9?|6 branch_name 9?|7 finished_at_epoch_seconds 3?|8 result_type 9?|9 lines_added 5?|10 lines_removed 5?|11 changed_files 5?|12 project_started_at_epoch_seconds 3?", RDt];
      }
    }
    class xYt extends bDt {
      constructor(t) {
        super(), this.agents = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xYt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xYt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xYt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xYt, t, r);
      }
      static $() {
        return ["LiveActivityContentState|1 agents #0*", TYt];
      }
    }
    class EYt extends bDt {
      constructor(t) {
        super(), this.deviceId = "", this.platform = yFt.UNSPECIFIED, this.activityPushToken = "", this.stateVersion = a.protoInt64.zero, this.bundleId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new EYt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new EYt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new EYt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(EYt, t, r);
      }
      static $() {
        return ["SyncLiveActivityRequest|1 device_id 9|2 platform #0|3 activity_push_token 9|4 content_state #1|5 state_version 4|6 bundle_id 9", yFt, xYt];
      }
    }
    class RYt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new RYt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new RYt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new RYt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(RYt, t, r);
      }
      static $() {
        return ["SyncLiveActivityResponse"];
      }
    }
    class CYt extends bDt {
      constructor(t) {
        super(), this.deviceId = "", this.platform = yFt.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new CYt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new CYt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new CYt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(CYt, t, r);
      }
      static $() {
        return ["DeleteLiveActivityRequest|1 device_id 9|2 platform #0", yFt];
      }
    }
    class UYt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new UYt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new UYt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new UYt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(UYt, t, r);
      }
      static $() {
        return ["DeleteLiveActivityResponse"];
      }
    }
    class AYt extends bDt {
      constructor(t) {
        super(), this.bcId = "", this.accessType = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new AYt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new AYt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new AYt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(AYt, t, r);
      }
      static $() {
        return ["VerifyBackgroundComposerAccessRequest|1 bc_id 9|2 access_type 9"];
      }
    }
    class OYt extends bDt {
      constructor(t) {
        super(), this.hasAccess = !1, this.denialReason = JFt.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new OYt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new OYt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new OYt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(OYt, t, r);
      }
      static $() {
        return ["VerifyBackgroundComposerAccessResponse|1 has_access 8|2 denial_reason #0|3 owner 9?", JFt];
      }
    }
    class NYt extends bDt {
      constructor(t) {
        super(), this.bcId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new NYt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new NYt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new NYt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(NYt, t, r);
      }
      static $() {
        return ["ConvertPullRequestFromDraftRequest|1 bc_id 9|2 pr_url 9?"];
      }
    }
    class MYt extends bDt {
      constructor(t) {
        super(), this.success = !1, this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new MYt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new MYt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new MYt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(MYt, t, r);
      }
      static $() {
        return ["ConvertPullRequestFromDraftResponse|1 success 8|2 error 9"];
      }
    }
    class $Yt extends bDt {
      constructor(t) {
        super(), this.prUrl = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $Yt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $Yt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $Yt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($Yt, t, r);
      }
      static $() {
        return ["UpdatePullRequestBranchRequest|1 pr_url 9"];
      }
    }
    class DYt extends bDt {
      constructor(t) {
        super(), this.success = !1, this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new DYt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new DYt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new DYt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(DYt, t, r);
      }
      static $() {
        return ["UpdatePullRequestBranchResponse|1 success 8|2 error 9|3 new_head_sha 9?"];
      }
    }
    a.proto3;
    class FYt extends bDt {
      constructor(t) {
        super(), this.numPriorInteractionUpdates = 0, this.prBody = new Uint8Array(0), this.summary = new Uint8Array(0), this.branchName = new Uint8Array(0), this.prUrl = new Uint8Array(0), this.agentName = new Uint8Array(0), this.lastInteractionUpdateOffsetKey = "", this.config = new Uint8Array(0), this.originalPromptBlobId = new Uint8Array(0), this.repositoryInfoBlobId = new Uint8Array(0), this.originalConversationActionBlobId = new Uint8Array(0), this.videoAnnotationsBlobId = new Uint8Array(0), this.turnStartTodoIds = [], this.commits = [], this.numCompletedTurns = 0, this.startRequestBlobId = new Uint8Array(0), this.commitReminderStateBlobId = new Uint8Array(0), this.grindModeTrackingStateBlobId = new Uint8Array(0), this.workflowControlStateBlobId = new Uint8Array(0), this.workerCreations = [], this.resolvedEgressPolicyBlobId = new Uint8Array(0), this.pendingPrBlobId = new Uint8Array(0), this.nextTurnSystemRemindersBlobId = new Uint8Array(0), this.cloudPluginManifestBlobId = new Uint8Array(0), this.perBranchOptimizedDiffs = {}, this.startupWarnings = [], this.pendingSummarizationStateBlobId = new Uint8Array(0), this.pendingSummarizationSnapshotBlobId = new Uint8Array(0), this.admittedCustomModeStateBlobId = new Uint8Array(0), this.suggestedRepoNames = [], this.voiceCallsBlobId = new Uint8Array(0), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new FYt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new FYt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new FYt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(FYt, t, r);
      }
      static $() {
        return ["CloudAgentState|1 conversation_state #0|2 num_prior_interaction_updates 13|3 pr_body 12|4 summary 12|5 branch_name 12|6 pr_url 12|8 agent_name 12|7 last_interaction_update_offset_key 9|9 starting_commit 9?|10 base_branch 9?|11 config 12|12 local_state_branch 9?|13 original_prompt_blob_id 12|14 repository_info_blob_id 12|15 original_conversation_action_blob_id 12|16 video_annotations_blob_id 12|17 last_user_turn_commit 9?|18 last_followup_source #1?|19 continue_rebase 8?|20 turn_start_todo_ids 9*|21 original_request_start_unix_ms 3?|22 initial_turn_latency_reported 8?|23 agent_session_id 9?|24 kickoff_message_id 9?|25 grind_mode_config #2?|26 commits #3*|27 commit_count 5?|28 user_facing_error_details #4?|29 initial_source #1?|30 num_completed_turns 13|31 synthesis_subagent_config #5?|32 start_request_blob_id 12|33 commit_reminder_state_blob_id 12|34 grind_mode_tracking_state_blob_id 12|35 workflow_control_state_blob_id 12|36 worker_creations #6*|37 is_time_limit_expired 8?|38 resolved_egress_policy_blob_id 12|39 optimized_diff #7?|40 pending_pr_blob_id 12|41 is_pod_finalized 8?|42 next_turn_system_reminders_blob_id 12|43 cloud_plugin_manifest_blob_id 12|44 per_branch_optimized_diffs 9,#7|45 startup_warnings #8*|46 private_workspace_identifier #9?|49 conversation_rewind_epoch 13?|50 pending_summarization_state_blob_id 12|51 pending_summarization_snapshot_blob_id 12|52 admitted_custom_mode_state_blob_id 12|53 agent_store_artifacts_symlink_enabled 8?|54 project_details #10?|55 uses_coordinator_membership 8?|56 suggested_repo_names 9*|57 resolved_environment_mcp_server_allowlist #11?|58 new_project_seeded_empty_root 8?|59 manager_spawn_kind #12?|60 carried_request_context #13?|61 voice_calls_blob_id 12", Hb, UDt, FKt, tXt, QYt, VYt, jYt, KYt, YYt, BKt, Jb, GYt, vDt, LYt];
      }
    }
    class LYt extends bDt {
      constructor(t) {
        super(), this.blobId = new Uint8Array(0), this.teamOwnedHookSteps = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new LYt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new LYt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new LYt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(LYt, t, r);
      }
      static $() {
        return ["CarriedRequestContext|1 blob_id 12|2 pod_id 9?|4 captured_at_unix_ms 3?|5 source #0?|6 was_complete 8?|7 conversation_rewind_epoch 13?|8 team_owned_hook_steps 9*|9 mcp_correction_streak 13?", BFt];
      }
    }
    class GYt extends bDt {
      constructor(t) {
        super(), this.entries = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new GYt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new GYt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new GYt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(GYt, t, r);
      }
      static $() {
        return ["EnvironmentMcpServerAllowlist|1 entries #0*|2 disable_all_mcp_servers 8?", zYt];
      }
    }
    class zYt extends bDt {
      constructor(t) {
        super(), this.toolAllowlist = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zYt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zYt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zYt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zYt, t, r);
      }
      static $() {
        return ["EnvironmentMcpServerAllowlist.Entry|1 server_url 9?|2 command 9?|3 tool_allowlist 9*"];
      }
    }
    class KYt extends bDt {
      constructor(t) {
        super(), this.state = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new KYt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new KYt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new KYt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(KYt, t, r);
      }
      static $() {
        return ["OptimizedDiffState|1 pending #0 state|2 diff_blob_id 12 state|3 branch_name 9?|4 base_branch 9?|5 repo_url 9?", a.Empty];
      }
    }
    class jYt extends bDt {
      constructor(t) {
        super(), this.workerIndex = 0, this.createdAtUnixMs = a.protoInt64.zero, this.numCompletedTurns = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jYt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jYt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jYt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jYt, t, r);
      }
      static $() {
        return ["WorkerCreation|1 worker_index 13|2 created_at_unix_ms 3|3 num_completed_turns 13"];
      }
    }
    class VYt extends bDt {
      constructor(t) {
        super(), this.additionalModelNames = [], this.originalUserPromptBlobId = new Uint8Array(0), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new VYt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new VYt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new VYt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(VYt, t, r);
      }
      static $() {
        return ["SynthesisSubagentConfig|1 additional_model_names 9*|2 original_user_prompt_blob_id 12"];
      }
    }
    class HYt extends bDt {
      constructor(t) {
        super(), this.errorMessage = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new HYt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new HYt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new HYt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(HYt, t, r);
      }
      static $() {
        return ["TransientError|1 error_message 9"];
      }
    }
    class WYt extends bDt {
      constructor(t) {
        super(), this.interactionId = "", this.skippedQuestionIds = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new WYt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new WYt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new WYt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(WYt, t, r);
      }
      static $() {
        return ["OpenInteractionSettlement|1 interaction_id 9|2 answered #0?|3 skipped_question_ids 9*", Ad];
      }
    }
    class QYt extends bDt {
      constructor(t) {
        super(), this.errorMessage = "", this.errorCode = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new QYt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new QYt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new QYt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(QYt, t, r);
      }
      static $() {
        return ["CloudAgentErrorDetails|1 error_message 9|2 error_code 9|3 dev_only_message 9?|4 error_details #0?", Pu];
      }
    }
    class YYt extends bDt {
      constructor(t) {
        super(), this.warningType = bFt.UNSPECIFIED, this.userFacingMessage = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new YYt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new YYt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new YYt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(YYt, t, r);
      }
      static $() {
        return ["CloudAgentStartupWarning|1 warning_type #0|2 user_facing_message 9", bFt];
      }
    }
    class XYt extends bDt {
      constructor(t) {
        super(), this.bcId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new XYt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new XYt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new XYt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(XYt, t, r);
      }
      static $() {
        return ["GetBackgroundComposerVmUsageRequest|1 bc_id 9"];
      }
    }
    class ZYt extends bDt {
      constructor(t) {
        super(), this.totalDurationMs = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ZYt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ZYt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ZYt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ZYt, t, r);
      }
      static $() {
        return ["GetBackgroundComposerVmUsageResponse|1 total_duration_ms 3"];
      }
    }
    class tXt extends bDt {
      constructor(t) {
        super(), this.sha = "", this.message = "", this.authorName = "", this.authorEmail = "", this.timestamp = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new tXt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new tXt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new tXt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(tXt, t, r);
      }
      static $() {
        return ["BackgroundComposerCommit|1 sha 9|2 message 9|3 author_name 9|4 author_email 9|5 timestamp 9"];
      }
    }
    class rXt extends bDt {
      constructor(t) {
        super(), this.bcId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rXt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rXt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rXt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rXt, t, r);
      }
      static $() {
        return ["GetCloudAgentDebugDetailsRequest|1 bc_id 9|2 agent_blob_id 12?|3 blob_id 12?"];
      }
    }
    class eXt extends bDt {
      constructor(t) {
        super(), this.entries = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new eXt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new eXt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new eXt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(eXt, t, r);
      }
      static $() {
        return ["CloudAgentVmHistory|1 entries #0*", nXt];
      }
    }
    class nXt extends bDt {
      constructor(t) {
        super(), this.workerIndex = 0, this.isCurrentWorker = !1, this.info = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new nXt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new nXt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new nXt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(nXt, t, r);
      }
      static $() {
        return ["CloudAgentVmHistoryEntry|1 worker_index 5|2 is_current_worker 8|3 environment_version_id 3?|4 replaced_at_unix_ms 3?|5 anyrun #0 info|6 anyrun_pending_docker_build #1 info", sXt, iXt];
      }
    }
    class sXt extends bDt {
      constructor(t) {
        super(), this.tenantId = "", this.podId = "", this.anyrunCluster = "", this.workspaceRootPath = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new sXt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new sXt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new sXt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(sXt, t, r);
      }
      static $() {
        return ["CloudAgentAnyrunVmInfo|1 tenant_id 9|2 pod_id 9|3 anyrun_cluster 9|4 workspace_root_path 9|5 docker_build_events_redis_stream_key 9?|6 setup_events_redis_stream_key 9?|7 prewarm_workflow_id 9?|8 environment_build_boot_info #0?", z1];
      }
    }
    class iXt extends bDt {
      constructor(t) {
        super(), this.anyrunCluster = "", this.dockerBuildEventsRedisStreamKey = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new iXt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new iXt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new iXt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(iXt, t, r);
      }
      static $() {
        return ["CloudAgentAnyrunPendingDockerBuildVmInfo|1 anyrun_cluster 9|2 docker_build_events_redis_stream_key 9"];
      }
    }
    class oXt extends bDt {
      constructor(t) {
        super(), this.cloudAgentStateBlobId = new Uint8Array(0), this.streamMessages = [], this.preFetchedBlobs = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new oXt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new oXt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new oXt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(oXt, t, r);
      }
      static $() {
        return ["GetCloudAgentDebugDetailsResponse|1 cloud_agent_state_blob_id 12|2 cloud_agent_state #0|3 stream_messages #1*|4 pre_fetched_blobs #2*|5 vm_history #3", FYt, gjt, hjt, eXt];
      }
    }
    class aXt extends bDt {
      constructor(t) {
        super(), this.teamId = 0, this.count = 0, this.namePrefix = "", this.poolName = "", this.createdBy = "", this.provisionOriginRepos = !1, this.originNamespace = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new aXt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new aXt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new aXt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(aXt, t, r);
      }
      static $() {
        return ["ProvisionSyntheticsServiceAccountsRequest|1 team_id 5|2 count 5|3 name_prefix 9|4 pool_name 9|5 created_by 9|6 provision_origin_repos 8|7 origin_namespace 9"];
      }
    }
    class uXt extends bDt {
      constructor(t) {
        super(), this.identityId = "", this.serviceAccountId = "", this.serviceAccountName = "", this.maskedApiKey = "", this.repoUrl = "", this.repoRef = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new uXt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new uXt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new uXt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(uXt, t, r);
      }
      static $() {
        return ["ProvisionedSyntheticsIdentity|1 identity_id 9|2 service_account_id 9|3 service_account_name 9|4 masked_api_key 9|5 repo_url 9|6 repo_ref 9"];
      }
    }
    class cXt extends bDt {
      constructor(t) {
        super(), this.identities = [], this.poolId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cXt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cXt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cXt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cXt, t, r);
      }
      static $() {
        return ["ProvisionSyntheticsServiceAccountsResponse|1 identities #0*|2 pool_id 9", uXt];
      }
    }
    class lXt extends bDt {
      constructor(t) {
        super(), this.name = "", this.prompt = "", this.model = "", this.repoUrl = "", this.repoRef = "", this.canary = !1, this.maxDurationSec = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lXt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lXt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lXt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lXt, t, r);
      }
      static $() {
        return ["CloudAgentSyntheticsScenarioInput|1 name 9|2 prompt 9|3 model 9|4 repo_url 9|5 repo_ref 9|6 canary 8|7 max_duration_sec 13"];
      }
    }
    class mXt extends bDt {
      constructor(t) {
        super(), this.scenarioName = "", this.poolId = "", this.count = 0, this.perIdentityCreatePerMin = 0, this.rampUpSec = 0, this.createdBy = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mXt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mXt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mXt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mXt, t, r);
      }
      static $() {
        return ["StartCloudAgentLoadTestRequest|1 scenario_name 9|2 custom_scenario #0|3 pool_id 9|4 count 13|5 per_identity_create_per_min 13|6 ramp_up_sec 13|7 created_by 9", lXt];
      }
    }
    class dXt extends bDt {
      constructor(t) {
        super(), this.temporalWorkflowId = "", this.temporalRunId = "", this.loadTestRunId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dXt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dXt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dXt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dXt, t, r);
      }
      static $() {
        return ["StartCloudAgentLoadTestResponse|1 temporal_workflow_id 9|2 temporal_run_id 9|3 load_test_run_id 9"];
      }
    }
    class fXt extends bDt {
      constructor(t) {
        super(), this.runId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fXt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fXt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fXt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fXt, t, r);
      }
      static $() {
        return ["EnsureModelRoutingLoadTestStartedRequest|1 run_id 9"];
      }
    }
    class pXt extends bDt {
      constructor(t) {
        super(), this.temporalRunId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pXt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pXt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pXt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pXt, t, r);
      }
      static $() {
        return ["EnsureModelRoutingLoadTestStartedResponse|1 temporal_run_id 9"];
      }
    }
    class hXt extends bDt {
      constructor(t) {
        super(), this.runId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hXt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hXt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hXt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hXt, t, r);
      }
      static $() {
        return ["CancelModelRoutingLoadTestRequest|1 run_id 9"];
      }
    }
    class gXt extends bDt {
      constructor(t) {
        super(), this.outcome = vFt.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gXt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gXt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gXt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gXt, t, r);
      }
      static $() {
        return ["CancelModelRoutingLoadTestResponse|1 outcome #0", vFt];
      }
    }
    class _Xt extends bDt {
      constructor(t) {
        super(), this.teamId = 0, this.allowedHosts = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _Xt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _Xt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _Xt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_Xt, t, r);
      }
      static $() {
        return ["MintCustomerPrivatelinkProxyTokenRequest|1 team_id 5|2 allowed_hosts 9*"];
      }
    }
    class yXt extends bDt {
      constructor(t) {
        super(), this.proxyUsername = "", this.token = "", this.allowedHosts = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new yXt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new yXt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new yXt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(yXt, t, r);
      }
      static $() {
        return ["MintCustomerPrivatelinkProxyTokenResponse|1 proxy_username 9|2 token 9|3 allowed_hosts 9*"];
      }
    }
    class wXt extends bDt {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wXt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wXt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wXt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wXt, t, r);
      }
      static $() {
        return ["ListCustomerPrivatelinkAllowedHostsRequest|1 team_id 5"];
      }
    }
    class JXt extends bDt {
      constructor(t) {
        super(), this.destinations = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new JXt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new JXt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new JXt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(JXt, t, r);
      }
      static $() {
        return ["ListCustomerPrivatelinkAllowedHostsResponse|1 destinations 9*"];
      }
    }