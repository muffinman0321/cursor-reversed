class le extends a {
        constructor(e) {
          super(), this.conversationId = "", this.routingConversation = [], this.selectedSubagentModels = [], this.subagentModelOverrides = [], this.supportsLongReasoningReminder = !1, this.supportsAgentLoopError = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new le().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new le().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new le().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(le, e, t);
        }
        static $() {
          return ["RunInferenceRunRequest|1 conversation_id 9|2 conversation_group_id 9?|3 requested_model #0|4 routing_conversation #1*|5 agent_mode 9?|6 subagent_type_name 9?|7 selected_subagent_models #0*|8 subagent_model_overrides #2*|9 is_summarize_action 8?|10 supports_long_reasoning_reminder 8|11 agent_module #3?|12 previous_request_id 9?|15 execute_plan #4?|16 turn_agent_mode 9?|17 supports_agent_loop_error 8", g, me, pe, de, ue];
        }
      }
      class ue extends a {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ue().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ue().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ue().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ue, e, t);
        }
        static $() {
          return ["RunInferenceExecutePlan|1 plan_file_uri 9?|2 plan_file_content 9?"];
        }
      }
      class de extends a {
        constructor(e) {
          super(), this.generation = "", this.source = p.UNSPECIFIED, this.channel = "", this.interfaceRevision = 0, this.promptVersions = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new de().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new de().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new de().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(de, e, t);
        }
        static $() {
          return ["RunInferenceAgentModule|1 generation 9|2 source #0|3 channel 9|4 commit 9?|5 interface_revision 13|6 prompt_versions 9*", p];
        }
      }
      class pe extends a {
        constructor(e) {
          super(), this.subagentType = "", this.selection = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new pe().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new pe().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new pe().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(pe, e, t);
        }
        static $() {
          return ["RunInferenceSubagentModelOverride|1 subagent_type 9|2 model #0 selection|3 inherit 8 selection|4 disabled 8 selection", g];
        }
      }
      class me extends a {
        constructor(e) {
          super(), this.role = m.UNSPECIFIED, this.text = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new me().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new me().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new me().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(me, e, t);
        }
        static $() {
          return ["RunInferenceRoutingMessage|1 role #0|2 text 9", m];
        }
      }
      class he extends a {
        constructor(e) {
          super(), this.invocationId = "", this.purpose = h.UNSPECIFIED, this.toolCallBatches = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new he().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new he().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new he().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(he, e, t);
        }
        static $() {
          return ["RunInferenceInvokeModel|1 invocation_id 9|2 request #0|3 purpose #1|4 tool_call_batches #2*", f, h, fe];
        }
      }
      class fe extends a {
        constructor(e) {
          super(), this.toolCalls = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new fe().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new fe().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new fe().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(fe, e, t);
        }
        static $() {
          return ["RunInferenceToolCallBatch|1 invocation_id 9?|2 tool_calls #0*", ge];
        }
      }
      class ge extends a {
        constructor(e) {
          super(), this.toolCallId = "", this.toolIdentifier = "", this.startedAtMs = n.protoInt64.zero, this.endedAtMs = n.protoInt64.zero, this.success = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ge().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ge().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ge().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ge, e, t);
        }
        static $() {
          return ["RunInferenceToolCallEvent|1 tool_call_id 9|2 tool_identifier 9|3 started_at_ms 3|4 ended_at_ms 3|5 success 8|6 error_class 9?|7 error_classification 9?|8 result_chars 13?|9 result_images 13?"];
        }
      }
      class ye extends a {
        constructor(e) {
          super(), this.invocationId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ye().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ye().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ye().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ye, e, t);
        }
        static $() {
          return ["RunInferenceCancelInvocation|1 invocation_id 9"];
        }
      }
      class we extends a {
        constructor(e) {
          super(), this.aborted = !1, this.toolCallBatches = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new we().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new we().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new we().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(we, e, t);
        }
        static $() {
          return ["RunInferenceFinishRun|1 aborted 8|2 turn_completed 8?|3 tool_call_batches #0*", fe];
        }
      }
      class ve extends a {
        constructor(e) {
          super(), this.message = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ve().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ve().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ve().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ve, e, t);
        }
        static $() {
          return ["RunInferenceServerMessage|1 heartbeat #0 message|2 run_ready #1 message|3 invocation_response #2 message|4 invocation_end #3 message|5 subagent_models_resolved #4 message", _e, ke, De, Ne, be];
        }
      }
      class _e extends a {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _e().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _e().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _e().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_e, e, t);
        }
        static $() {
          return ["RunInferenceHeartbeat"];
        }
      }
      class be extends a {
        constructor(e) {
          super(), this.resolutionId = "", this.models = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new be().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new be().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new be().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(be, e, t);
        }
        static $() {
          return ["RunInferenceSubagentModelsResolved|1 resolution_id 9|2 models #0*", Se];
        }
      }
      class Se extends a {
        constructor(e) {
          super(), this.requested = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Se().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Se().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Se().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Se, e, t);
        }
        static $() {
          return ["RunInferenceResolvedSubagentModel|1 requested 9|2 resolved_slug 9?"];
        }
      }
      class ke extends a {
        constructor(e) {
          super(), this.supportsSelfSummary = !1, this.nonFileRules = [], this.acceptsClientHeartbeat = !1, this.acceptsAgentEvents = !1, this.agentRunRequestLogRequested = !1, this.kvBlobTelemetryEnabled = !1, this.acceptsAbortedFinish = !1, this.metricLabels = {}, this.acceptsSubagentModelResolution = !1, this.acceptsToolCallEvents = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ke().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ke().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ke().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ke, e, t);
        }
        static $() {
          return ["RunInferenceRunReady|1 resolved_model #0|2 supports_self_summary 8|3 routed_model_display_name 9?|4 prompt_model_metadata #1|5 summarization #2|6 non_file_rules #3*|7 accepts_client_heartbeat 8|8 accepts_agent_events 8|10 agent_run_request_log_requested 8|9 kv_blob_telemetry_enabled 8|13 accepts_aborted_finish 8|12 metric_labels 9,9|14 accepts_subagent_model_resolution 8|15 accepts_tool_call_events 8", g, Ee, Ie, s.DX];
        }
      }
      class Ie extends a {
        constructor(e) {
          super(), this.isFallbackToMainModel = !1, this.maxPromptChars = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ie().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ie().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ie().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ie, e, t);
        }
        static $() {
          return ["RunInferenceSummarizationConfig|1 model #0|2 is_fallback_to_main_model 8|3 max_prompt_chars 5|4 background #1", g, xe];
        }
      }
      class xe extends a {
        constructor(e) {
          super(), this.requireTriggerThresholdForMidLoopPersist = !1, this.discardOnError = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xe().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xe().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xe().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xe, e, t);
        }
        static $() {
          return ["RunInferenceBackgroundSummarizationConfig|1 unused_tokens_threshold_to_start 5?|2 unused_percent_tokens_threshold_to_start 1?|3 unused_tokens_threshold_to_persist 5?|4 unused_percent_tokens_threshold_to_persist 1?|5 require_trigger_threshold_for_mid_loop_persist 8|6 discard_on_error 8"];
        }
      }
      class Ee extends a {
        constructor(e) {
          super(), this.vendor = "", this.promptVersion = "", this.isSonnet45 = !1, this.isGemini3 = !1, this.isGpt51 = !1, this.isGpt52 = !1, this.isGpt5 = !1, this.isGpt55 = !1, this.isGpt56 = !1, this.isSonnet4 = !1, this.isCodexFamily = !1, this.isGpt54 = !1, this.isGpt52Codex = !1, this.isGpt53Codex = !1, this.isGpt53CodexSpark = !1, this.isClaude4x = !1, this.isOpus45 = !1, this.isOpus46 = !1, this.isOpus48 = !1, this.isOpus5 = !1, this.isOpus55 = !1, this.isFable5 = !1, this.isFable51 = !1, this.isFruitcake = !1, this.isGpt5Family = !1, this.isComposer1 = !1, this.isComposer15 = !1, this.isComposer2 = !1, this.isComposerMatterhorn = !1, this.isGrok45ProductPrompt = !1, this.isRawTrainingSlug = !1, this.isGrok46ProductPrompt = !1, this.useDsv3Harness = !1, this.persona = "", this.featureFlags = {}, this.supportsAssistantMessagePrefill = !1, this.enableLineNumbers = !1, this.useSparseReadLineNumbers = !1, this.selfIdentityName = "", this.agentModeConfigs = [], this.postToolReminders = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ee().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ee().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ee().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ee, e, t);
        }
        static $() {
          return ["RunInferencePromptModelMetadata|1 vendor 9|2 prompt_version 9|3 is_sonnet45 8|4 is_gemini3 8|5 is_gpt51 8|6 is_gpt52 8|7 is_gpt5 8|8 is_gpt55 8|9 is_gpt56 8|10 is_sonnet4 8|11 is_codex_family 8|12 is_gpt54 8|13 is_gpt52_codex 8|14 is_gpt53_codex 8|15 is_gpt53_codex_spark 8|16 is_claude_4x 8|17 is_opus45 8|18 is_opus46 8|19 is_opus48 8|20 is_opus5 8|50 is_opus55 8|21 is_fable5 8|43 is_fable51 8|22 is_fruitcake 8|23 is_gpt5_family 8|24 is_composer1 8|25 is_composer15 8|26 is_composer2 8|27 is_composer_matterhorn 8|28 is_grok45_product_prompt 8|29 is_raw_training_slug 8|34 is_grok46_product_prompt 8|30 reasoning_effort 9?|31 use_dsv3_harness 8|32 agent_token_limit 5?|33 estimated_cache_ttl_ms 5?|35 persona 9|36 feature_flags 9,#0|37 loop_nudge #1?|38 progress_reminder_threshold 5?|39 effort_level 9?|40 supports_assistant_message_prefill 8|41 enable_line_numbers 8|42 use_sparse_read_line_numbers 8|44 self_identity_name 9|45 dsv3_is_thinking 8?|46 agent_mode_configs #2*|47 use_new_plan_mode_prompts 8?|48 ask_question_config #3?|49 subagent_model_config #4?|51 post_tool_reminders #5*|52 enable_semantic_search 8?|53 long_reasoning_reminder #6?|54 smart_mode_classifier_mode 8?|55 smart_mode_classifier_shadow_mode 8?", qe, Oe, Be, Re, Pe, Ce, Te];
        }
      }
      class Ce extends a {
        constructor(e) {
          super(), this.id = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ce().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ce().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ce().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ce, e, t);
        }
        static $() {
          return ["RunInferencePostToolReminder|1 id 9|2 interval_tool_calls 13?"];
        }
      }
      class Te extends a {
        constructor(e) {
          super(), this.arm = "", this.enabled = !1, this.thresholdTokens = 0, this.delayCalls = 0, this.reminderText = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Te().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Te().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Te().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Te, e, t);
        }
        static $() {
          return ["RunInferenceLongReasoningReminderConfig|1 arm 9|2 enabled 8|3 threshold_tokens 13|4 delay_calls 13|5 reminder_text 9"];
        }
      }
      class Pe extends a {
        constructor(e) {
          super(), this.forcePolicy = "", this.parentMaxMode = !1, this.models = [], this.overrides = [], this.taskToolOmitted = !1, this.parentRequestedModelName = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Pe().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Pe().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Pe().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Pe, e, t);
        }
        static $() {
          return ["RunInferenceSubagentModelConfig|1 force_policy 9|2 force_model_id 9?|3 parent_max_mode 8|4 models #0*|5 overrides #1*|6 task_tool_omitted 8|7 parent_requested_model_name 9", Ae, Je];
        }
      }
      class Ae extends a {
        constructor(e) {
          super(), this.slug = "", this.advertised = !1, this.valid = !1, this.blocked = !1, this.requiresMaxMode = !1, this.representativeCostDollars = 0, this.legacyAliases = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ae().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ae().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ae().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ae, e, t);
        }
        static $() {
          return ["RunInferenceSubagentModelPolicy|1 slug 9|2 advertised 8|3 valid 8|4 blocked 8|5 requires_max_mode 8|6 representative_cost_dollars 1|7 legacy_aliases 9*"];
        }
      }
      class Je extends a {
        constructor(e) {
          super(), this.subagentType = "", this.kind = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Je().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Je().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Je().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Je, e, t);
        }
        static $() {
          return ["RunInferenceResolvedSubagentModelOverride|1 subagent_type 9|2 kind 9|3 model_id 9?"];
        }
      }
      class Re extends a {
        constructor(e) {
          super(), this.toolName = "", this.autoRejectFirst = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Re().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Re().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Re().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Re, e, t);
        }
        static $() {
          return ["RunInferenceAskQuestionConfig|1 tool_name 9|2 auto_reject_first 8"];
        }
      }
      class Be extends a {
        constructor(e) {
          super(), this.modeId = "", this.enableAskQuestionTool = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Be().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Be().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Be().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Be, e, t);
        }
        static $() {
          return ["RunInferenceAgentModeConfig|1 mode_id 9|2 enable_ask_question_tool 8|3 switch_mode_tool_config #0?", Me];
        }
      }
      class Me extends a {
        constructor(e) {
          super(), this.targetModes = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Me().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Me().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Me().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Me, e, t);
        }
        static $() {
          return ["RunInferenceSwitchModeToolConfig|1 target_modes 9*"];
        }
      }
      class qe extends a {
        constructor(e) {
          super(), this.value = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new qe().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new qe().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new qe().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(qe, e, t);
        }
        static $() {
          return ["RunInferenceFlagValue|1 bool_value 8 value|2 number_value 1 value|3 string_value 9 value"];
        }
      }
      class Oe extends a {
        constructor(e) {
          super(), this.minRepetitions = 0, this.minMessageLength = 0, this.injectReminder = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Oe().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Oe().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Oe().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Oe, e, t);
        }
        static $() {
          return ["RunInferenceLoopNudgeConfig|1 min_repetitions 5|2 min_message_length 5|3 inject_reminder 8"];
        }
      }
      class De extends a {
        constructor(e) {
          super(), this.invocationId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new De().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new De().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new De().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(De, e, t);
        }
        static $() {
          return ["RunInferenceInvocationResponse|1 invocation_id 9|2 response #0", A];
        }
      }
      class Ne extends a {
        constructor(e) {
          super(), this.invocationId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ne().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ne().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ne().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ne, e, t);
        }
        static $() {
          return ["RunInferenceInvocationEnd|1 invocation_id 9|2 error #0?", Ue];
        }
      }
      class Ue extends a {
        constructor(e) {
          super(), this.code = 0, this.message = "", this.details = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ue().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ue().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ue().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ue, e, t);
        }
        static $() {
          return ["RunInferenceInvocationError|1 code 5|2 message 9|3 details #0*", Fe];
        }
      }
      class Fe extends a {
        constructor(e) {
          super(), this.type = "", this.value = new Uint8Array(0), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Fe().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Fe().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Fe().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Fe, e, t);
        }
        static $() {
          return ["RunInferenceErrorDetail|1 type 9|2 value 12"];
        }
      }