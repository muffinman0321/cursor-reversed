class Ea extends ct {
        constructor(e) {
          super(), this.toolCallId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ea().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ea().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ea().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ea, e, t);
        }
        static $() {
          return ["HeadlessAgenticComposerResponse.FinalToolResult|1 tool_call_id 9|2 result #0", Be.Ue3];
        }
      }
      class Ia extends ct {
        constructor(e) {
          super(), this.message = "", n.proto3.util.initPartial(e, this);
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
          return ["HeadlessAgenticComposerResponse.Error|1 message 9|2 error_details #0", s.vj];
        }
      }
      class Ta extends ct {
        constructor(e) {
          super(), this.type = Ca.UNSPECIFIED, this.message = "", this.isComplete = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ta().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ta().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ta().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ta, e, t);
        }
        static $() {
          return ["HeadlessAgenticComposerResponse.Status|1 type #0|2 message 9|3 is_complete 8", Ca];
        }
      }
      var Ca = (0, i.QT)(n.proto3, at, "HeadlessAgenticComposerResponse.Status.StatusType", [[0, "UNSPECIFIED"], [1, "INDEX_SYNC"], [2, "GENERIC"]], 1);
      class Pa extends ct {
        constructor(e) {
          super(), this.pathEncryptionKey = "", this.repositoryInfoShouldQueryStaging = !1, this.repositoryInfoShouldQueryProd = !1, this.repoQueryAuthToken = "", this.shouldSyncIndex = !1, n.proto3.util.initPartial(e, this);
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
          return ["HeadlessAgenticComposerRepositoryInfo|1 repository_info #0|2 path_encryption_key 9|3 repository_info_should_query_staging 8|4 repository_info_should_query_prod 8|5 repo_query_auth_token 9|6 should_sync_index 8|7 query_only_repo_access #1", De.bn, De.bq];
        }
      }
      class Aa extends ct {
        constructor(e) {
          super(), this.text = "", this.richText = "", this.fileSelections = [], this.fileAttachments = [], this.images = [], this.conversationHistory = [], this.documentationIdentifiers = [], this.externalLinks = [], this.blobDataPerMessage = [], n.proto3.util.initPartial(e, this);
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
          return ["HeadlessAgenticComposerPrompt|5 base_conversation_message #0|1 text 9|6 rich_text 9|2 file_selections #1*|3 file_attachments #2*|4 images #3*|7 conversation_history #0*|8 documentation_identifiers 9*|9 use_web 8?|10 external_links #4*|11 blob_data_per_message #5*", ue.hS, Ra, Ma, s.UR, s.ot, $e];
        }
      }
      class Ra extends ct {
        constructor(e) {
          super(), this.relativeWorkspacePath = "", n.proto3.util.initPartial(e, this);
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
          return ["HeadlessAgenticComposerPrompt.FileSelection|1 relative_workspace_path 9"];
        }
      }
      class Ma extends ct {
        constructor(e) {
          super(), this.name = "", this.contents = "", n.proto3.util.initPartial(e, this);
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
          return ["HeadlessAgenticComposerPrompt.FileAttachment|1 name 9|2 contents 9"];
        }
      }
      class Ja extends ct {
        constructor(e) {
          super(), this.bcId = "", n.proto3.util.initPartial(e, this);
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
          return ["GetBackgroundComposerStatusRequest|1 bc_id 9|2 expected_scope #0", ie.Y];
        }
      }
      class Oa extends ct {
        constructor(e) {
          super(), this.status = gt.UNSPECIFIED, this.isUnread = !1, n.proto3.util.initPartial(e, this);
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
          return ["GetBackgroundComposerStatusResponse|1 status #0|2 is_unread 8", gt];
        }
      }
      class Ba extends ct {
        constructor(e) {
          super(), this.bcId = "", this.followup = "", this.richFollowup = "", this.synchronous = !1, this.requestedAdditionalStoreIds = [], this.runEnvVars = {}, this.storeMounts = [], this.openInteractionSettlements = [], n.proto3.util.initPartial(e, this);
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
          return ["AddAsyncFollowupBackgroundComposerRequest|1 bc_id 9|2 followup 9|4 rich_followup 9|3 synchronous 8|5 followup_message #0|6 model_details #1?|15 requested_model #2?|7 followup_source #3?|8 continue_rebase 8?|9 plan_followup_type #4?|10 followup_conversation_action #5?|11 followup_id 9?|12 time_budget_ms 3?|13 time_budget_seconds 3?|14 followup_system_reminder 9?|16 mcp_config_json 9?|17 requested_additional_store_ids 9*|18 run_env_vars 9,9|19 store_mounts #6*|20 resubmit_from_message_id 9?|21 use_experimental_model_opt_out 8?|22 coalescing_key 9?|23 pr_head_sha 9?|24 expected_scope #7|25 pr_agent_view #8|26 open_interaction_settlements #9*", ue.hS, s.Gm, ce.G4, wt, Ot, le.QFf, he.Yn, ie.Y, ro, Bp];
        }
      }
      class Da extends ct {
        constructor(e) {
          super(), this.runId = "", n.proto3.util.initPartial(e, this);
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
          return ["AddAsyncFollowupBackgroundComposerResponse|1 run_id 9"];
        }
      }
      class qa extends ct {
        constructor(e) {
          super(), this.bcId = "", this.source = wt.UNSPECIFIED, this.promoteFollowupId = "", n.proto3.util.initPartial(e, this);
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
          return ["InjectBackgroundComposerContextRequest|1 bc_id 9|2 inject_context_action #0|3 source #1|4 followup_message #2|5 promote_followup_id 9|6 expected_scope #3", le.hGJ, wt, ue.hS, ie.Y];
        }
      }
      class Na extends ct {
        constructor(e) {
          super(), this.outcome = Fa.UNSPECIFIED, this.queuedRunId = "", this.fallbackReason = "", n.proto3.util.initPartial(e, this);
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
          return ["InjectBackgroundComposerContextResponse|1 outcome #0|2 queued_run_id 9|3 fallback_reason 9", Fa];
        }
      }
      var Fa = (0, i.QT)(n.proto3, at, "InjectBackgroundComposerContextResponse.Outcome", [[0, "UNSPECIFIED"], [1, "QUEUED"], [2, "QUEUED_FOR_NEXT_TURN"], [3, "REJECTED"]], 1);
      class Ua extends ct {
        constructor(e) {
          super(), this.bcId = "", n.proto3.util.initPartial(e, this);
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
          return ["SubmitInteractionResponseBackgroundComposerRequest|1 bc_id 9|2 interaction_response #0|3 ask_question_tool_call_id 9?|4 interaction_id 9?", le.Y5];
        }
      }
      class La extends ct {
        constructor(e) {
          super(), this.resolutionOutcome = $a.UNSPECIFIED, n.proto3.util.initPartial(e, this);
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
          return ["SubmitInteractionResponseBackgroundComposerResponse|1 resolution_outcome #0", $a];
        }
      }
      var $a = (0, i.QT)(n.proto3, at, "SubmitInteractionResponseBackgroundComposerResponse.ResolutionOutcome", [[0, "UNSPECIFIED"], [1, "SIGNAL_ENQUEUED"], [2, "NOT_PAUSED"], [3, "QUERY_ID_SIGNAL_ENQUEUED"], [4, "ANSWER_ENQUEUED"]], 1);
      class ja extends ct {
        constructor(e) {
          super(), this.bcId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ja().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ja().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ja().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ja, e, t);
        }
        static $() {
          return ["ListPendingFollowupsRequest|1 bc_id 9|2 expected_scope #0", ie.Y];
        }
      }
      class Ga extends ct {
        constructor(e) {
          super(), this.followupId = "", this.text = "", this.richText = "", this.createdAtMs = n.protoInt64.zero, this.source = wt.UNSPECIFIED, this.cursorCommands = [], this.cursorCommandsExplicitlySet = !1, this.pastChats = [], this.pastChatsExplicitlySet = !1, this.blobData = [], n.proto3.util.initPartial(e, this);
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
          return ["PendingFollowup|1 followup_id 9|2 text 9|3 rich_text 9|4 created_at_ms 3|5 source #0|6 cursor_commands #1*|7 cursor_commands_explicitly_set 8|8 past_chats #2*|9 past_chats_explicitly_set 8|10 conversation_action #3?|11 blob_data #4*|12 use_experimental_model_opt_out 8?", wt, je.Ps, je.AW, le.QFf, Le];
        }
      }
      class za extends ct {
        constructor(e) {
          super(), this.pendingFollowups = [], n.proto3.util.initPartial(e, this);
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
          return ["ListPendingFollowupsResponse|1 pending_followups #0*", Ga];
        }
      }
      class Wa extends ct {
        constructor(e) {
          super(), this.bcId = "", this.followupId = "", n.proto3.util.initPartial(e, this);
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
          return ["UpdatePendingFollowupRequest|1 bc_id 9|2 followup_id 9|3 updated_message #0|4 expected_scope #1", ue.hS, ie.Y];
        }
      }
      class Ha extends ct {
        constructor(e) {
          super(), this.success = !1, this.errorMessage = "", n.proto3.util.initPartial(e, this);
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
          return ["UpdatePendingFollowupResponse|1 success 8|2 error_message 9"];
        }
      }
      class Ka extends ct {
        constructor(e) {
          super(), this.bcId = "", this.followupId = "", n.proto3.util.initPartial(e, this);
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
          return ["DeletePendingFollowupRequest|1 bc_id 9|2 followup_id 9|3 expected_scope #0", ie.Y];
        }
      }
      class Va extends ct {
        constructor(e) {
          super(), this.success = !1, this.errorMessage = "", n.proto3.util.initPartial(e, this);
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
          return ["DeletePendingFollowupResponse|1 success 8|2 error_message 9"];
        }
      }
      class Ya extends ct {
        constructor(e) {
          super(), this.bcId = "", this.followupId = "", this.targetFollowupId = "", this.insertAfter = !1, n.proto3.util.initPartial(e, this);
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
          return ["ReorderPendingFollowupRequest|1 bc_id 9|2 followup_id 9|3 target_followup_id 9|4 insert_after 8|5 expected_scope #0", ie.Y];
        }
      }
      class Qa extends ct {
        constructor(e) {
          super(), this.success = !1, this.errorMessage = "", n.proto3.util.initPartial(e, this);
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
          return ["ReorderPendingFollowupResponse|1 success 8|2 error_message 9"];
        }
      }
      class Xa extends ct {
        constructor(e) {
          super(), this.bcId = "", this.followupId = "", n.proto3.util.initPartial(e, this);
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
          return ["SubmitPendingFollowupNowRequest|1 bc_id 9|2 followup_id 9|3 expected_scope #0", ie.Y];
        }
      }
      class Za extends ct {
        constructor(e) {
          super(), this.success = !1, this.errorMessage = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Za().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Za().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Za().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Za, e, t);
        }
        static $() {
          return ["SubmitPendingFollowupNowResponse|1 success 8|2 error_message 9"];
        }
      }
      class ec extends ct {
        constructor(e) {
          super(), this.bcId = "", this.followupId = "", n.proto3.util.initPartial(e, this);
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
          return ["MarkFollowupEditingRequest|1 bc_id 9|2 followup_id 9|3 editing 8?|4 expected_scope #0", ie.Y];
        }
      }
      class tc extends ct {
        constructor(e) {
          super(), this.success = !1, this.errorMessage = "", n.proto3.util.initPartial(e, this);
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
          return ["MarkFollowupEditingResponse|1 success 8|2 error_message 9"];
        }
      }
      class rc extends ct {
        constructor(e) {
          super(), this.bcId = "", n.proto3.util.initPartial(e, this);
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
          return ["StartSlackStreamingForFollowupRequest|1 bc_id 9"];
        }
      }
      class nc extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["StartSlackStreamingForFollowupResponse"];
        }
      }
      class sc extends ct {
        constructor(e) {
          super(), this.bcId = "", n.proto3.util.initPartial(e, this);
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
          return ["StartGithubStreamingForFollowupRequest|1 bc_id 9"];
        }
      }
      class oc extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["StartGithubStreamingForFollowupResponse"];
        }
      }
      class ic extends ct {
        constructor(e) {
          super(), this.bcId = "", n.proto3.util.initPartial(e, this);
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
          return ["StartLinearStreamingForFollowupRequest|1 bc_id 9"];
        }
      }
      class ac extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["StartLinearStreamingForFollowupResponse"];
        }
      }
      class cc extends ct {
        constructor(e) {
          super(), this.bcId = "", this.includeDiff = !1, this.doNotThrowIfSetupNotFinished = !1, n.proto3.util.initPartial(e, this);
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
          return ["GetBackgroundComposerInfoRequest|1 bc_id 9|2 include_diff 8|3 do_not_throw_if_setup_not_finished 8|4 expected_scope #0|5 descendant_prs_as_refs 8?", ie.Y];
        }
      }
      class lc extends ct {
        constructor(e) {
          super(), this.bcId = "", n.proto3.util.initPartial(e, this);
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
          return ["GetBackgroundComposerTimingsRequest|1 bc_id 9"];
        }
      }
      class uc extends ct {
        constructor(e) {
          super(), this.timestampMs = 0, this.event = Bt.UNSPECIFIED, n.proto3.util.initPartial(e, this);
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
          return ["CloudAgentTimingEvent|1 timestamp_ms 1|2 event #0|3 turn_number 13?", Bt];
        }
      }
      class dc extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["UsedEnvironmentBuildInfo|1 boot_info #0?", U];
        }
      }
      class pc extends ct {
        constructor(e) {
          super(), this.startingCommit = "", this.baseBranch = "", this.status = gt.UNSPECIFIED, this.unread = !1, this.environmentPorts = [], this.videoAnnotations = [], this.prs = [], this.vmProvisionedSkills = [], this.labels = [], this.startupWarnings = [], this.canvasStoreRoots = [], n.proto3.util.initPartial(e, this);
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
          return ["DetailedBackgroundComposer|1 composer #0|2 starting_commit 9|3 base_branch 9|4 prompt #1|5 status #2|6 diff_since_start #3|7 start_error #4|8 model_details #5|9 unread 8|10 summary 9?|11 environment_ports #6*|12 auto_create_pr 8?|13 open_as_cursor_github_app 8?|14 skip_reviewer_request 8?|15 local_state_branch 9?|16 permanent_error #4?|18 video_annotations #7*|19 auto_branch 8?|20 prs #8*|21 vm_provisioned_skills #9*|22 original_conversation_action #10?|23 repo_config #11?|24 environment_name 9?|25 use_private_worker 8?|26 labels #12*|27 used_environment_version #13?|28 requested_model #14?|29 cloud_subagent_parent #15?|30 startup_warnings #16*|31 used_environment_build #17?|34 use_experimental_model_opt_out 8?|36 canvas_store_roots #18*|37 full_details_version 9?", Ho, Aa, gt, s.o$, s.vj, s.Gm, ip, vc, fc, hc, le.QFf, xi, Ym, nu, ce.G4, pi, qp, dc, mc];
        }
      }
      class mc extends ct {
        constructor(e) {
          super(), this.canvasesRoot = "", this.storeId = "", this.storeKind = "", n.proto3.util.initPartial(e, this);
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
          return ["CanvasStoreRoot|1 canvases_root 9|2 store_id 9|3 store_kind 9"];
        }
      }
      class hc extends ct {
        constructor(e) {
          super(), this.skillId = "", this.description = "", this.environments = [], this.disabledEnvironments = [], n.proto3.util.initPartial(e, this);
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
          return ["VmProvisionedSkill|1 skill_id 9|2 description 9|3 environments 9*|4 disabled_environments 9*|5 custom_mode #0?|6 display_name 9?|7 icon 9?|8 color 9?", le.o7L];
        }
      }
      class fc extends ct {
        constructor(e) {
          super(), this.branchName = "", this.baseBranch = "", n.proto3.util.initPartial(e, this);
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
          return ["BackgroundComposerPr|1 branch_name 9|2 base_branch 9|3 scm_repo_node_id 9?|4 pull_number 5?|5 pr_status #0?|6 pr_url 9?|7 scm_provider 9?|8 worker_bc_id 9?", Et];
        }
      }
      class gc extends ct {
        constructor(e) {
          super(), this.minutes = 0, this.seconds = 0, n.proto3.util.initPartial(e, this);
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
          return ["VideoTimestamp|1 minutes 5|2 seconds 1"];
        }
      }
      class yc extends ct {
        constructor(e) {
          super(), this.label = "", this.shouldHide = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new yc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new yc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new yc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(yc, e, t);
        }
        static $() {
          return ["VideoChapter|1 start_time #0|3 label 9|4 should_hide 8", gc];
        }
      }
      class wc extends ct {
        constructor(e) {
          super(), this.labeledChapters = [], n.proto3.util.initPartial(e, this);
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
          return ["VideoAnnotation|1 labeled_chapters #0*|2 thumbnail_timestamp #1|3 trim_start_seconds 1?|4 trim_end_seconds 1?", yc, gc];
        }
      }
      class vc extends ct {
        constructor(e) {
          super(), this.artifactPath = "", n.proto3.util.initPartial(e, this);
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
          return ["VideoAnnotationEntry|1 artifact_path 9|2 annotation #0", wc];
        }
      }
      class _c extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["GetBackgroundComposerInfoResponse|1 composer #0", pc];
        }
      }
      class bc extends ct {
        constructor(e) {
          super(), this.events = [], n.proto3.util.initPartial(e, this);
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
          return ["GetBackgroundComposerTimingsResponse|1 events #0*", uc];
        }
      }
      class Sc extends ct {
        constructor(e) {
          super(), this.bcId = "", n.proto3.util.initPartial(e, this);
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
          return ["GetBackgroundComposerRepositoryInfoRequest|1 bc_id 9"];
        }
      }
      class kc extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["GetBackgroundComposerRepositoryInfoResponse|1 repository_info #0|2 path_encryption_key 9?|3 query_only_repo_access #1", De.bn, De.bq];
        }
      }
      class xc extends ct {
        constructor(e) {
          super(), this.bcId = "", this.mintDesktopTicket = !1, n.proto3.util.initPartial(e, this);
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
          return ["GetMachineRequest|1 bc_id 9|2 mint_desktop_ticket 8"];
        }
      }