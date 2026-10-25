class gr extends ye {
        constructor(e) {
          super(), this.userMessage = new Uint8Array(0), this.steps = [], this.sendMessageStepIndices = [], this.subagentDispatchSteps = [], this.dynamicToolNames = [], this.longReasoningReminderExposureLogged = !1, this.assistantTextStepIndices = [], this.appSecretsRequestStepIndices = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new gr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new gr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new gr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(gr, e, t);
        }
        static $() {
          return ["AgentConversationTurnStructure|1 user_message 12|2 steps 12*|3 request_id 9?|4 encrypted_model 9?|5 dynamic_tool_count 13?|6 send_message_step_indices 13*|7 routed_model_display_name 9?|8 subagent_dispatch_steps #0*|9 dynamic_tool_names 9*|10 user_message_id 9?|11 long_reasoning_reminder #1?|12 long_reasoning_reminder_exposure_logged 8|13 assistant_text_step_indices 13*|14 assistant_text_steps_recorded 8?|15 app_secrets_request_step_indices 13*", it, yr];
        }
      }
      class yr extends ye {
        constructor(e) {
          super(), this.remainingDelayCalls = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new yr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new yr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new yr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(yr, e, t);
        }
        static $() {
          return ["LongReasoningReminderState|1 remaining_delay_calls 13"];
        }
      }
      class wr extends ye {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new wr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new wr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new wr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(wr, e, t);
        }
        static $() {
          return ["ShellConversationTurn|1 shell_command #0|2 shell_output #1", cr, lr];
        }
      }
      class vr extends ye {
        constructor(e) {
          super(), this.shellCommand = new Uint8Array(0), this.shellOutput = new Uint8Array(0), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new vr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new vr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new vr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(vr, e, t);
        }
        static $() {
          return ["ShellConversationTurnStructure|1 shell_command 12|2 shell_output 12"];
        }
      }
      class _r extends ye {
        constructor(e) {
          super(), this.summary = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _r().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _r().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _r().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_r, e, t);
        }
        static $() {
          return ["ConversationSummary|1 summary 9"];
        }
      }
      class br extends ye {
        constructor(e) {
          super(), this.summarizedMessages = [], this.summary = "", this.windowTail = 0, this.summaryMessage = new Uint8Array(0), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new br().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new br().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new br().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(br, e, t);
        }
        static $() {
          return ["ConversationSummaryArchive|1 summarized_messages 12*|2 summary 9|3 window_tail 13|4 summary_message 12"];
        }
      }
      class Sr extends ye {
        constructor(e) {
          super(), this.id = "", this.label = "", this.estimatedTokens = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Sr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Sr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Sr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Sr, e, t);
        }
        static $() {
          return ["PromptTokenBreakdownCategory|1 id 9|2 label 9|3 estimated_tokens 13|4 character_count 13?"];
        }
      }
      class kr extends ye {
        constructor(e) {
          super(), this.totalUsedTokens = 0, this.maxTokens = 0, this.categories = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new kr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new kr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new kr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(kr, e, t);
        }
        static $() {
          return ["PromptTokenBreakdownSnapshot|1 total_used_tokens 13|2 max_tokens 13|3 categories #0*", Sr];
        }
      }
      class xr extends ye {
        constructor(e) {
          super(), this.sourceType = "", this.messageIndex = 0, this.contentPath = "", this.startOffset = 0, this.endOffset = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xr, e, t);
        }
        static $() {
          return ["PromptContextSourceRef|1 source_type 9|3 message_index 13|4 content_path 9|5 start_offset 13|6 end_offset 13"];
        }
      }
      class Er extends ye {
        constructor(e) {
          super(), this.id = "", this.kind = "", this.label = "", this.categoryId = "", this.estimatedTokens = 0, this.characterCount = 0, this.contentAvailable = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Er().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Er().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Er().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Er, e, t);
        }
        static $() {
          return ["PromptContextNode|1 id 9|2 parent_id 9?|3 kind 9|4 label 9|5 category_id 9|6 estimated_tokens 13|7 character_count 13|9 content_available 8|11 source #0?|12 inline_content 9?", xr];
        }
      }
      class Ir extends ye {
        constructor(e) {
          super(), this.schemaVersion = 0, this.nodes = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ir().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ir().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ir().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ir, e, t);
        }
        static $() {
          return ["PromptContextUsageTree|1 schema_version 13|2 nodes #0*", Er];
        }
      }
      class Tr extends ye {
        constructor(e) {
          super(), this.usedTokens = 0, this.maxTokens = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Tr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Tr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Tr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Tr, e, t);
        }
        static $() {
          return ["ConversationTokenDetails|1 used_tokens 13|2 max_tokens 13|3 breakdown #0?|4 prompt_context_usage_tree #1?", kr, Ir];
        }
      }
      class Cr extends ye {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Cr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Cr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Cr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Cr, e, t);
        }
        static $() {
          return ["FileState|1 content 9?|2 initial_content 9?"];
        }
      }
      class Pr extends ye {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Pr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Pr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Pr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Pr, e, t);
        }
        static $() {
          return ["FileStateStructure|1 content 12?|2 initial_content 12?"];
        }
      }
      class Ar extends ye {
        constructor(e) {
          super(), this.durationMs = n.protoInt64.zero, this.timestampMs = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ar().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ar().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ar().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ar, e, t);
        }
        static $() {
          return ["StepTiming|1 duration_ms 4|2 timestamp_ms 4"];
        }
      }
      class Rr extends ye {
        constructor(e) {
          super(), this.completedTurnCountCapped = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Rr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Rr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Rr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Rr, e, t);
        }
        static $() {
          return ["TurnTelemetryState|1 completed_turn_count_capped 13|2 last_completed_turn_timestamp_ms 4?"];
        }
      }
      class Mr extends ye {
        constructor(e) {
          super(), this.step = "", this.messageIndex = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Mr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Mr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Mr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Mr, e, t);
        }
        static $() {
          return ["CommunicateUpdateHistoryEntry|1 step 9|3 message_index 13"];
        }
      }
      class Jr extends ye {
        constructor(e) {
          super(), this.history = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Jr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Jr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Jr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Jr, e, t);
        }
        static $() {
          return ["CommunicateUpdateTurnState|1 history #0*|2 final_summary 9?|3 completed_subtitle 9?", Mr];
        }
      }
      class Or extends ye {
        constructor(e) {
          super(), this.createdTimestampMs = n.protoInt64.zero, this.lastUsedTimestampMs = n.protoInt64.zero, this.environment = s.dU.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Or().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Or().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Or().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Or, e, t);
        }
        static $() {
          return ["SubagentPersistedState|1 conversation_state #0|2 created_timestamp_ms 4|3 last_used_timestamp_ms 4|4 subagent_type #1|5 model_id 9?|6 environment #2|7 cloud_subagent #3?|8 first_class_bc_id 9?|9 cloud_requested_environment_build_id 9?|10 machine #4?", qr, s._L, s.dU, Br, Re];
        }
      }
      class Br extends ye {
        constructor(e) {
          super(), this.bcId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Br().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Br().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Br().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Br, e, t);
        }
        static $() {
          return ["CloudSubagentReference|1 bc_id 9|2 transcript_path 9?"];
        }
      }
      class Dr extends ye {
        constructor(e) {
          super(), this.repoPath = "", this.branchName = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Dr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Dr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Dr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Dr, e, t);
        }
        static $() {
          return ["TrackedGitRepo|1 repo_path 9|2 branch_name 9"];
        }
      }
      class qr extends ye {
        constructor(e) {
          super(), this.rootPromptMessagesJson = [], this.turns = [], this.todos = [], this.pendingToolCalls = [], this.previousWorkspaceUris = [], this.fileStates = {}, this.fileStatesV2 = {}, this.summaryArchives = [], this.turnTimings = [], this.subagentStates = {}, this.selfSummaryCount = 0, this.readPaths = [], this.plans = {}, this.trackedGitRepoBranches = [], this.communicateUpdateHistory = [], this.subagentThreads = {}, this.communicateUpdateStatesByParentToolCallId = {}, this.subagentRunsByParentToolCallId = {}, this.subagentStateRefs = {}, this.completedAskQuestionToolCallIds = [], this.durableSkillBlocks = [], this.recentUserMessageIds = [], this.mentionedAgentIds = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new qr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new qr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new qr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(qr, e, t);
        }
        static $() {
          return ["ConversationStateStructure|1 root_prompt_messages_json 12*|8 turns 12*|3 todos 12*|4 pending_tool_calls 9*|5 token_details #0|6 summary 12?|7 plan 12?|9 previous_workspace_uris 9*|10 mode #1?|11 summary_archive 12?|12 file_states 9,12|15 file_states_v2 9,#2|13 summary_archives 12*|14 turn_timings #3*|16 subagent_states 9,#4|17 self_summary_count 13|18 read_paths 9*|19 active_branch_name 9?|20 plans 9,#5|21 tracked_git_repo_branches #6*|22 agent_type 9?|23 communicate_update_history #7*|24 subagent_threads 9,9|25 communicate_update_final_summary 9?|28 communicate_update_completed_subtitle 9?|29 communicate_update_states_by_parent_tool_call_id 9,#8|30 subagent_runs_by_parent_tool_call_id 9,#9|26 conversation_started_timestamp_ms 4?|27 conversation_started_time_zone 9?|31 subagent_state_refs 9,12|32 goal_state #10?|33 is_root_project_conversation 8?|34 completed_ask_question_tool_call_ids 9*|35 durable_skill_blocks 9*|36 durable_custom_mode_id 9?|37 message_count_at_last_compaction 13?|38 recent_user_message_ids 9*|39 recent_user_message_ids_older_turn_count 13?|40 turn_telemetry #11?|42 mentioned_agent_ids 9*", Tr, we, Pr, Ar, Or, pr, Dr, Mr, Jr, ot, mr, Rr];
        }
      }
      class Nr extends ye {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Nr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Nr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Nr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Nr, e, t);
        }
        static $() {
          return ["ThinkingDetails"];
        }
      }
      class Fr extends ye {
        constructor(e) {
          super(), this.bearerToken = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Fr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Fr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Fr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Fr, e, t);
        }
        static $() {
          return ["ClientLlmGatewayCredential|1 bearer_token 9"];
        }
      }
      class Ur extends ye {
        constructor(e) {
          super(), this.modelId = "", this.displayModelId = "", this.displayName = "", this.displayNameShort = "", this.aliases = [], this.credentials = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ur().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ur().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ur().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ur, e, t);
        }
        static $() {
          return ["ModelDetails|1 model_id 9|3 display_model_id 9|4 display_name 9|5 display_name_short 9|6 aliases 9*|2 thinking_details #0?|7 max_mode 8?|8 api_key_credentials #1 credentials|9 azure_credentials #2 credentials|10 bedrock_credentials #3 credentials", Nr, he.G0, he.ih, he.R4];
        }
      }
      class Lr extends ye {
        constructor(e) {
          super(), this.subagentType = "", this.selection = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Lr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Lr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Lr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Lr, e, t);
        }
        static $() {
          return ["SubagentModelOverride|1 subagent_type 9|2 model #0 selection|3 inherit 8 selection|4 disabled 8 selection", he.G4];
        }
      }
      class $r extends ye {
        constructor(e) {
          super(), this.text = "", this.isServerNotice = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $r().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $r().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $r().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($r, e, t);
        }
        static $() {
          return ["TextDeltaUpdate|1 text 9|2 is_server_notice 8"];
        }
      }
      class jr extends ye {
        constructor(e) {
          super(), this.displayName = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new jr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new jr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new jr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(jr, e, t);
        }
        static $() {
          return ["RoutedModelUpdate|1 display_name 9"];
        }
      }
      class Gr extends ye {
        constructor(e) {
          super(), this.callId = "", this.modelCallId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Gr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Gr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Gr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Gr, e, t);
        }
        static $() {
          return ["ToolCallStartedUpdate|1 call_id 9|2 tool_call #0|3 model_call_id 9", He];
        }
      }
      class zr extends ye {
        constructor(e) {
          super(), this.callId = "", this.modelCallId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new zr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new zr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new zr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(zr, e, t);
        }
        static $() {
          return ["ToolCallCompletedUpdate|1 call_id 9|2 tool_call #0|3 model_call_id 9", He];
        }
      }
      class Wr extends ye {
        constructor(e) {
          super(), this.callId = "", this.modelCallId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Wr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Wr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Wr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Wr, e, t);
        }
        static $() {
          return ["ToolCallDeltaUpdate|1 call_id 9|2 tool_call_delta #0|3 model_call_id 9", Ze];
        }
      }
      class Hr extends ye {
        constructor(e) {
          super(), this.callId = "", this.argsTextDelta = "", this.modelCallId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Hr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Hr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Hr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Hr, e, t);
        }
        static $() {
          return ["PartialToolCallUpdate|1 call_id 9|2 tool_call #0|3 args_text_delta 9|4 model_call_id 9", He];
        }
      }
      class Kr extends ye {
        constructor(e) {
          super(), this.text = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Kr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Kr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Kr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Kr, e, t);
        }
        static $() {
          return ["ThinkingDeltaUpdate|1 text 9|2 thinking_style #0?", Te];
        }
      }
      class Vr extends ye {
        constructor(e) {
          super(), this.thinkingDurationMs = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Vr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Vr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Vr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Vr, e, t);
        }
        static $() {
          return ["ThinkingCompletedUpdate|1 thinking_duration_ms 5"];
        }
      }
      class Yr extends ye {
        constructor(e) {
          super(), this.tokens = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Yr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Yr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Yr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Yr, e, t);
        }
        static $() {
          return ["TokenDeltaUpdate|1 tokens 5"];
        }
      }
      class Qr extends ye {
        constructor(e) {
          super(), this.summary = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Qr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Qr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Qr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Qr, e, t);
        }
        static $() {
          return ["SummaryUpdate|1 summary 9"];
        }
      }
      class Xr extends ye {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Xr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Xr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Xr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Xr, e, t);
        }
        static $() {
          return ["SummaryStartedUpdate"];
        }
      }
      class Zr extends ye {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Zr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Zr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Zr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Zr, e, t);
        }
        static $() {
          return ["HeartbeatUpdate"];
        }
      }
      class en extends ye {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new en().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new en().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new en().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(en, e, t);
        }
        static $() {
          return ["SummaryCompletedUpdate|1 hook_message 9?|2 failed 8?"];
        }
      }
      class tn extends ye {
        constructor(e) {
          super(), this.event = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new tn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new tn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new tn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(tn, e, t);
        }
        static $() {
          return ["ShellOutputDeltaUpdate|1 stdout #0 event|2 stderr #1 event|3 exit #2 event|4 start #3 event", pe.o0, pe.Db, pe.vb, pe.tD];
        }
      }
      class rn extends ye {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new rn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new rn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new rn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(rn, e, t);
        }
        static $() {
          return ["TurnEndedUpdate|1 input_tokens 3?|2 output_tokens 3?|3 cache_read_tokens 3?|4 cache_write_tokens 3?|5 reasoning_tokens 3?|6 ended_at_ms 4?"];
        }
      }
      class nn extends ye {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new nn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new nn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new nn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(nn, e, t);
        }
        static $() {
          return ["UserMessageAppendedUpdate|1 user_message #0", rr];
        }
      }
      class sn extends ye {
        constructor(e) {
          super(), this.stepId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new sn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new sn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new sn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(sn, e, t);
        }
        static $() {
          return ["StepStartedUpdate|1 step_id 4"];
        }
      }
      class on extends ye {
        constructor(e) {
          super(), this.callCount = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new on().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new on().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new on().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(on, e, t);
        }
        static $() {
          return ["ToolRequestsListedUpdate|1 call_count 13"];
        }
      }
      class an extends ye {
        constructor(e) {
          super(), this.stepId = n.protoInt64.zero, this.stepDurationMs = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new an().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new an().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new an().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(an, e, t);
        }
        static $() {
          return ["StepCompletedUpdate|1 step_id 4|2 step_duration_ms 3"];
        }
      }
      class cn extends ye {
        constructor(e) {
          super(), this.path = "", this.branchName = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new cn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new cn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new cn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(cn, e, t);
        }
        static $() {
          return ["ActiveBranchChange|1 path 9|2 branch_name 9"];
        }
      }
      class ln extends ye {
        constructor(e) {
          super(), this.id = "", this.label = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ln().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ln().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ln().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ln, e, t);
        }
        static $() {
          return ["FeedbackRequestCategory|1 id 9|2 label 9"];
        }
      }
      class un extends ye {
        constructor(e) {
          super(), this.id = "", this.prompt = "", this.categories = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new un().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new un().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new un().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(un, e, t);
        }
        static $() {
          return ["FeedbackRequestCategoryGroup|1 id 9|2 prompt 9|3 categories #0*", ln];
        }
      }
      class dn extends ye {
        constructor(e) {
          super(), this.requestId = "", this.categories = [], this.categoryGroups = [], this.showFormImmediately = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new dn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new dn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new dn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(dn, e, t);
        }
        static $() {
          return ["FeedbackRequestUpdate|1 request_id 9|2 canonical_model_name 9?|3 categories #0*|4 category_groups #1*|5 show_form_immediately 8|6 title 9?|7 negative_title 9?|8 comment_placeholder 9?", ln, un];
        }
      }
      class pn extends ye {
        constructor(e) {
          super(), this.displayOrder = Ce.UNSPECIFIED, this.parentInvocationId = "", this.alternateInvocationId = "", this.parentResponse = "", this.comparisonConfigId = "", this.alternateModelId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new pn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new pn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new pn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(pn, e, t);
        }
        static $() {
          return ["ResponseComparisonStarted|1 display_order #0|2 parent_invocation_id 9|3 alternate_invocation_id 9|4 parent_response 9|5 comparison_config_id 9|6 alternate_model_id 9", Ce];
        }
      }
      class mn extends ye {
        constructor(e) {
          super(), this.text = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new mn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new mn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new mn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(mn, e, t);
        }
        static $() {
          return ["ResponseComparisonTextDelta|1 text 9"];
        }
      }
      class hn extends ye {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new hn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new hn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new hn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(hn, e, t);
        }
        static $() {
          return ["ResponseComparisonCompleted"];
        }
      }