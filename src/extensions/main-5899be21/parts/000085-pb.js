class pb extends DB {
      constructor(t) {
        super(), this.isSpec = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pb().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pb().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pb().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pb, t, r);
      }
      static $() {
        return ["StartPlanAction|1 user_message #0|2 request_context #1|3 is_spec 8", qb, vS];
      }
    }
    class hb extends DB {
      constructor(t) {
        super(), this.executionMode = FB.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hb().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hb().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hb().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hb, t, r);
      }
      static $() {
        return ["ExecutePlanAction|1 request_context #0|2 plan #1?|3 plan_file_uri 9?|4 plan_file_content 9?|5 execution_mode #2|6 kickoff_message_id 9?|7 plan_id 9?|8 plan_file_path 9?", vS, xb, FB];
      }
    }
    class gb extends DB {
      constructor(t) {
        super(), this.interactionId = "", this.skippedQuestionIds = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gb().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gb().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gb().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gb, t, r);
      }
      static $() {
        return ["InteractionResponseMetadata|1 interaction_id 9|2 response #0?|3 skipped_question_ids 9*", Uv];
      }
    }
    class _b extends DB {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _b().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _b().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _b().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_b, t, r);
      }
      static $() {
        return ["SubscriptionEventDisplay|1 display_label 9?|2 resource_url 9?|3 subscription_id 9?"];
      }
    }
    class yb extends DB {
      constructor(t) {
        super(), this.userId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new yb().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new yb().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new yb().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(yb, t, r);
      }
      static $() {
        return ["UserDisplayInfo|1 user_id 5|2 display_name 9?|3 email 9?|4 profile_picture_url 9?"];
      }
    }
    class wb extends DB {
      constructor(t) {
        super(), this.planId = "", this.planTitle = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wb().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wb().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wb().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wb, t, r);
      }
      static $() {
        return ["ExecutePlanInfo|1 plan_id 9|2 plan_title 9"];
      }
    }
    class Jb extends DB {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Jb().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Jb().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Jb().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Jb, t, r);
      }
      static $() {
        return ["ProjectDetails|1 name 9?|2 subagent #0?|3 side_chat #1?|4 init_description 9?", Sb, Bb];
      }
    }
    class Sb extends DB {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Sb().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Sb().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Sb().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Sb, t, r);
      }
      static $() {
        return ["ProjectSubagentDetails|2 store_dir 9?"];
      }
    }
    class Bb extends DB {
      constructor(t) {
        super(), this.storeDir = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Bb().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Bb().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Bb().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Bb, t, r);
      }
      static $() {
        return ["ProjectSideChatDetails|1 store_dir 9"];
      }
    }
    class qb extends DB {
      constructor(t) {
        super(), this.text = "", this.messageId = "", this.mode = FB.UNSPECIFIED, this.conversationStateBlobId = new Uint8Array(0), this.hookAdditionalContexts = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qb().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qb().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qb().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qb, t, r);
      }
      static $() {
        return ["UserMessage|1 text 9|2 message_id 9|3 selected_context #0?|4 mode #1|5 is_simulated_msg 8?|6 best_of_n_group_id 9?|7 try_use_best_of_n_promotion 8?|8 rich_text 9?|9 simulated_msg_reason #2?|10 conversation_state_blob_id 12|11 subagent_system_reminder 9?|13 triggering_user_info #3?|14 execute_plan_info #4?|15 simulated_message_metadata #5?|16 prompt_reference_id 9?|17 thread_id 9?|18 text_blob_id 12?|19 rich_text_blob_id 12?|21 hook_additional_contexts #6*|22 custom_mode_intent #7?|23 project_details #8?|24 turn_steer 8?|25 started_at_ms 4?|26 completed_at_ms 4?|27 sent_by_agent_id 9?|28 sent_by_voice_call 8?|29 sender #9?|30 forked_context 9?|31 reply_to 9?", qB, FB, VB, bq, wb, bb, Fn, ub, Jb, vb];
      }
    }
    class bb extends DB {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bb().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bb().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bb().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bb, t, r);
      }
      static $() {
        return ["UserMessage.SimulatedMessageMetadata|1 title 9?|2 task_id 9?|3 fsd_finding_action 9?|4 url 9?|5 subscription_source #0?|6 subscription_event_display #1?|7 interaction_response #2?", HB, _b, gb];
      }
    }
    class vb extends DB {
      constructor(t) {
        super(), this.kind = kb.UNSPECIFIED, this.id = "", this.displayName = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vb().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vb().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vb().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vb, t, r);
      }
      static $() {
        return ["MessageSender|1 kind #0|2 id 9|3 display_name 9", kb];
      }
    }
    var kb = (0, u.QT)(a.proto3, $B, "MessageSender.Kind", [[0, "UNSPECIFIED"], [1, "AGENT"], [2, "VOICE_CALL"], [3, "MAIN_BOT"], [4, "PROJECT"]], 1);
    class Pb extends DB {
      constructor(t) {
        super(), this.text = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Pb().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Pb().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Pb().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Pb, t, r);
      }
      static $() {
        return ["AssistantMessage|1 text 9|2 started_at_ms 4?|3 completed_at_ms 4?"];
      }
    }
    class Ib extends DB {
      constructor(t) {
        super(), this.text = "", this.durationMs = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ib().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ib().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ib().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ib, t, r);
      }
      static $() {
        return ["ThinkingMessage|1 text 9|2 duration_ms 13|3 started_at_ms 4?|4 completed_at_ms 4?"];
      }
    }
    class Tb extends DB {
      constructor(t) {
        super(), this.command = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Tb().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Tb().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Tb().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Tb, t, r);
      }
      static $() {
        return ["ShellCommand|1 command 9"];
      }
    }
    class xb extends DB {
      constructor(t) {
        super(), this.plan = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xb().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xb().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xb().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xb, t, r);
      }
      static $() {
        return ["ConversationPlan|1 plan 9"];
      }
    }
    class Eb extends DB {
      constructor(t) {
        super(), this.id = "", this.path = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Eb().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Eb().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Eb().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Eb, t, r);
      }
      static $() {
        return ["PlanRegistryEntry|1 id 9|2 path 9"];
      }
    }
    class Rb extends DB {
      constructor(t) {
        super(), this.conversationId = "", this.goalId = "", this.objective = "", this.status = Cy.UNSPECIFIED, this.idleContinuationsWithoutToolCalls = 0, this.continuationCount = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Rb().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Rb().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Rb().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Rb, t, r);
      }
      static $() {
        return ["GoalState|1 conversation_id 9|2 goal_id 9|3 objective 9|4 status #0|5 idle_continuations_without_tool_calls 13|6 active_duration_ms 4?|7 last_accrued_at_ms 4?|8 continuation_count 13|9 agent_session_id 9?|11 context_tokens_added 3?", Cy];
      }
    }
    class Cb extends DB {
      constructor(t) {
        super(), this.id = "", this.label = "", this.estimatedTokens = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Cb().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Cb().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Cb().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Cb, t, r);
      }
      static $() {
        return ["PromptTokenBreakdownCategory|1 id 9|2 label 9|3 estimated_tokens 13|4 character_count 13?"];
      }
    }
    class Ub extends DB {
      constructor(t) {
        super(), this.totalUsedTokens = 0, this.maxTokens = 0, this.categories = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ub().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ub().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ub().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ub, t, r);
      }
      static $() {
        return ["PromptTokenBreakdownSnapshot|1 total_used_tokens 13|2 max_tokens 13|3 categories #0*", Cb];
      }
    }
    class Ab extends DB {
      constructor(t) {
        super(), this.sourceType = "", this.messageIndex = 0, this.contentPath = "", this.startOffset = 0, this.endOffset = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ab().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ab().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ab().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ab, t, r);
      }
      static $() {
        return ["PromptContextSourceRef|1 source_type 9|3 message_index 13|4 content_path 9|5 start_offset 13|6 end_offset 13"];
      }
    }
    class Ob extends DB {
      constructor(t) {
        super(), this.id = "", this.kind = "", this.label = "", this.categoryId = "", this.estimatedTokens = 0, this.characterCount = 0, this.contentAvailable = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ob().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ob().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ob().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ob, t, r);
      }
      static $() {
        return ["PromptContextNode|1 id 9|2 parent_id 9?|3 kind 9|4 label 9|5 category_id 9|6 estimated_tokens 13|7 character_count 13|9 content_available 8|11 source #0?|12 inline_content 9?", Ab];
      }
    }
    class Nb extends DB {
      constructor(t) {
        super(), this.schemaVersion = 0, this.nodes = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Nb().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Nb().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Nb().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Nb, t, r);
      }
      static $() {
        return ["PromptContextUsageTree|1 schema_version 13|2 nodes #0*", Ob];
      }
    }
    class Mb extends DB {
      constructor(t) {
        super(), this.usedTokens = 0, this.maxTokens = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Mb().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Mb().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Mb().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Mb, t, r);
      }
      static $() {
        return ["ConversationTokenDetails|1 used_tokens 13|2 max_tokens 13|3 breakdown #0?|4 prompt_context_usage_tree #1?", Ub, Nb];
      }
    }
    class $b extends DB {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $b().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $b().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $b().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($b, t, r);
      }
      static $() {
        return ["FileState|1 content 9?|2 initial_content 9?"];
      }
    }
    class Db extends DB {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Db().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Db().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Db().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Db, t, r);
      }
      static $() {
        return ["FileStateStructure|1 content 12?|2 initial_content 12?"];
      }
    }
    class Fb extends DB {
      constructor(t) {
        super(), this.durationMs = a.protoInt64.zero, this.timestampMs = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Fb().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Fb().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Fb().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Fb, t, r);
      }
      static $() {
        return ["StepTiming|1 duration_ms 4|2 timestamp_ms 4"];
      }
    }
    class Lb extends DB {
      constructor(t) {
        super(), this.completedTurnCountCapped = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Lb().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Lb().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Lb().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Lb, t, r);
      }
      static $() {
        return ["TurnTelemetryState|1 completed_turn_count_capped 13|2 last_completed_turn_timestamp_ms 4?"];
      }
    }
    class Gb extends DB {
      constructor(t) {
        super(), this.step = "", this.messageIndex = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Gb().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Gb().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Gb().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Gb, t, r);
      }
      static $() {
        return ["CommunicateUpdateHistoryEntry|1 step 9|3 message_index 13"];
      }
    }
    class zb extends DB {
      constructor(t) {
        super(), this.history = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zb().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zb().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zb().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zb, t, r);
      }
      static $() {
        return ["CommunicateUpdateTurnState|1 history #0*|2 final_summary 9?|3 completed_subtitle 9?", Gb];
      }
    }
    class Kb extends DB {
      constructor(t) {
        super(), this.createdTimestampMs = a.protoInt64.zero, this.lastUsedTimestampMs = a.protoInt64.zero, this.environment = cn.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Kb().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Kb().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Kb().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Kb, t, r);
      }
      static $() {
        return ["SubagentPersistedState|1 conversation_state #0|2 created_timestamp_ms 4|3 last_used_timestamp_ms 4|4 subagent_type #1|5 model_id 9?|6 environment #2|7 cloud_subagent #3?|8 first_class_bc_id 9?|9 cloud_requested_environment_build_id 9?|10 machine #4?", Hb, fn, cn, jb, ZB];
      }
    }
    class jb extends DB {
      constructor(t) {
        super(), this.bcId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jb().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jb().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jb().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jb, t, r);
      }
      static $() {
        return ["CloudSubagentReference|1 bc_id 9|2 transcript_path 9?"];
      }
    }
    class Vb extends DB {
      constructor(t) {
        super(), this.repoPath = "", this.branchName = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Vb().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Vb().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Vb().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Vb, t, r);
      }
      static $() {
        return ["TrackedGitRepo|1 repo_path 9|2 branch_name 9"];
      }
    }
    class Hb extends DB {
      constructor(t) {
        super(), this.rootPromptMessagesJson = [], this.turns = [], this.todos = [], this.pendingToolCalls = [], this.previousWorkspaceUris = [], this.fileStates = {}, this.fileStatesV2 = {}, this.summaryArchives = [], this.turnTimings = [], this.subagentStates = {}, this.selfSummaryCount = 0, this.readPaths = [], this.plans = {}, this.trackedGitRepoBranches = [], this.communicateUpdateHistory = [], this.subagentThreads = {}, this.communicateUpdateStatesByParentToolCallId = {}, this.subagentRunsByParentToolCallId = {}, this.subagentStateRefs = {}, this.completedAskQuestionToolCallIds = [], this.durableSkillBlocks = [], this.recentUserMessageIds = [], this.mentionedAgentIds = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Hb().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Hb().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Hb().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Hb, t, r);
      }
      static $() {
        return ["ConversationStateStructure|1 root_prompt_messages_json 12*|8 turns 12*|3 todos 12*|4 pending_tool_calls 9*|5 token_details #0|6 summary 12?|7 plan 12?|9 previous_workspace_uris 9*|10 mode #1?|11 summary_archive 12?|12 file_states 9,12|15 file_states_v2 9,#2|13 summary_archives 12*|14 turn_timings #3*|16 subagent_states 9,#4|17 self_summary_count 13|18 read_paths 9*|19 active_branch_name 9?|20 plans 9,#5|21 tracked_git_repo_branches #6*|22 agent_type 9?|23 communicate_update_history #7*|24 subagent_threads 9,9|25 communicate_update_final_summary 9?|28 communicate_update_completed_subtitle 9?|29 communicate_update_states_by_parent_tool_call_id 9,#8|30 subagent_runs_by_parent_tool_call_id 9,#9|26 conversation_started_timestamp_ms 4?|27 conversation_started_time_zone 9?|31 subagent_state_refs 9,12|32 goal_state #10?|33 is_root_project_conversation 8?|34 completed_ask_question_tool_call_ids 9*|35 durable_skill_blocks 9*|36 durable_custom_mode_id 9?|37 message_count_at_last_compaction 13?|38 recent_user_message_ids 9*|39 recent_user_message_ids_older_turn_count 13?|40 turn_telemetry #11?|42 mentioned_agent_ids 9*", Mb, FB, Db, Fb, Kb, Eb, Vb, Gb, zb, Pq, Rb, Lb];
      }
    }
    class Wb extends DB {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Wb().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Wb().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Wb().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Wb, t, r);
      }
      static $() {
        return ["ThinkingDetails"];
      }
    }
    class Qb extends DB {
      constructor(t) {
        super(), this.bearerToken = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Qb().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Qb().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Qb().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Qb, t, r);
      }
      static $() {
        return ["ClientLlmGatewayCredential|1 bearer_token 9"];
      }
    }
    class Yb extends DB {
      constructor(t) {
        super(), this.modelId = "", this.displayModelId = "", this.displayName = "", this.displayNameShort = "", this.aliases = [], this.credentials = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Yb().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Yb().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Yb().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Yb, t, r);
      }
      static $() {
        return ["ModelDetails|1 model_id 9|3 display_model_id 9|4 display_name 9|5 display_name_short 9|6 aliases 9*|2 thinking_details #0?|7 max_mode 8?|8 api_key_credentials #1 credentials|9 azure_credentials #2 credentials|10 bedrock_credentials #3 credentials", Wb, UB, AB, OB];
      }
    }
    class Xb extends DB {
      constructor(t) {
        super(), this.subagentType = "", this.selection = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Xb().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Xb().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Xb().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Xb, t, r);
      }
      static $() {
        return ["SubagentModelOverride|1 subagent_type 9|2 model #0 selection|3 inherit 8 selection|4 disabled 8 selection", NB];
      }
    }
    class Zb extends DB {
      constructor(t) {
        super(), this.id = new Uint8Array(0), this.value = new Uint8Array(0), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Zb().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Zb().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Zb().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Zb, t, r);
      }
      static $() {
        return ["PreFetchedBlob|1 id 12|2 value 12"];
      }
    }
    class tv extends DB {
      constructor(t) {
        super(), this.selectedSubagentModels = [], this.selectedSubagentModelDetails = [], this.preFetchedBlobs = [], this.subagentModelOverrides = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new tv().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new tv().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new tv().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(tv, t, r);
      }
      static $() {
        return ["AgentRunRequest|1 conversation_state #0|2 action #1|3 model_details #2|9 requested_model #3?|4 mcp_tools #4|5 conversation_id 9?|6 mcp_file_system_options #5?|7 skill_options #6?|8 custom_system_prompt 9?|11 subagent_type_name 9?|12 exclude_workspace_context 8?|13 harness 9?|14 selected_subagent_models #3*|15 selected_subagent_model_details #2*|16 conversation_group_id 9?|17 pre_fetched_blobs #7*|18 dev_raw_model_slug 9?|19 client_supports_inline_images 8?|20 subagent_model_overrides #8*|21 can_create_cloud_subagents 8?|22 suppress_subagent_progress_update_tool 8?|23 client_supports_send_to_user 8?|24 computer_use_coordinate_mode 9?|25 run_id 9?|26 agent_session_id 9?|28 client_supports_routed_model_update 8?|29 system_prompt_spec #9?|30 client_llm_gateway_credential #10?|31 client_supports_preview_card 8?|32 started_as_new_project 8?|33 first_project_onboarding 8?|34 next_interaction_query_id 13?", Hb, qq, Yb, NB, xo, Uo, JS, Zb, Xb, iS, Qb];
      }
    }
    class rv extends DB {
      constructor(t) {
        super(), this.text = "", this.isServerNotice = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rv().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rv().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rv().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rv, t, r);
      }
      static $() {
        return ["TextDeltaUpdate|1 text 9|2 is_server_notice 8"];
      }
    }
    class ev extends DB {
      constructor(t) {
        super(), this.displayName = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ev().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ev().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ev().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ev, t, r);
      }
      static $() {
        return ["RoutedModelUpdate|1 display_name 9"];
      }
    }
    class nv extends DB {
      constructor(t) {
        super(), this.callId = "", this.modelCallId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new nv().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new nv().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new nv().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(nv, t, r);
      }
      static $() {
        return ["ToolCallStartedUpdate|1 call_id 9|2 tool_call #0|3 model_call_id 9", hq];
      }
    }
    class sv extends DB {
      constructor(t) {
        super(), this.callId = "", this.modelCallId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new sv().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new sv().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new sv().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(sv, t, r);
      }
      static $() {
        return ["ToolCallCompletedUpdate|1 call_id 9|2 tool_call #0|3 model_call_id 9", hq];
      }
    }
    class iv extends DB {
      constructor(t) {
        super(), this.callId = "", this.modelCallId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new iv().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new iv().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new iv().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(iv, t, r);
      }
      static $() {
        return ["ToolCallDeltaUpdate|1 call_id 9|2 tool_call_delta #0|3 model_call_id 9", Sq];
      }
    }
    class ov extends DB {
      constructor(t) {
        super(), this.callId = "", this.argsTextDelta = "", this.modelCallId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ov().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ov().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ov().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ov, t, r);
      }
      static $() {
        return ["PartialToolCallUpdate|1 call_id 9|2 tool_call #0|3 args_text_delta 9|4 model_call_id 9", hq];
      }
    }
    class av extends DB {
      constructor(t) {
        super(), this.text = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new av().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new av().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new av().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(av, t, r);
      }
      static $() {
        return ["ThinkingDeltaUpdate|1 text 9|2 thinking_style #0?", WB];
      }
    }
    class uv extends DB {
      constructor(t) {
        super(), this.thinkingDurationMs = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new uv().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new uv().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new uv().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(uv, t, r);
      }
      static $() {
        return ["ThinkingCompletedUpdate|1 thinking_duration_ms 5"];
      }
    }
    class cv extends DB {
      constructor(t) {
        super(), this.tokens = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cv().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cv().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cv().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cv, t, r);
      }
      static $() {
        return ["TokenDeltaUpdate|1 tokens 5"];
      }
    }
    class lv extends DB {
      constructor(t) {
        super(), this.summary = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lv().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lv().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lv().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lv, t, r);
      }
      static $() {
        return ["SummaryUpdate|1 summary 9"];
      }
    }
    class mv extends DB {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mv().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mv().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mv().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mv, t, r);
      }
      static $() {
        return ["SummaryStartedUpdate"];
      }
    }
    class dv extends DB {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dv().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dv().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dv().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dv, t, r);
      }
      static $() {
        return ["HeartbeatUpdate"];
      }
    }
    class fv extends DB {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fv().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fv().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fv().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fv, t, r);
      }
      static $() {
        return ["SummaryCompletedUpdate|1 hook_message 9?|2 failed 8?"];
      }
    }
    class pv extends DB {
      constructor(t) {
        super(), this.event = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pv().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pv().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pv().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pv, t, r);
      }
      static $() {
        return ["ShellOutputDeltaUpdate|1 stdout #0 event|2 stderr #1 event|3 exit #2 event|4 start #3 event", ls, ms, ds, fs];
      }
    }