class M0t extends O1t {
      constructor(t) {
        super(), this.conversationId = "", this.routingConversation = [], this.selectedSubagentModels = [], this.subagentModelOverrides = [], this.supportsLongReasoningReminder = !1, this.supportsAgentLoopError = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new M0t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new M0t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new M0t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(M0t, t, r);
      }
      static $() {
        return ["RunInferenceRunRequest|1 conversation_id 9|2 conversation_group_id 9?|3 requested_model #0|4 routing_conversation #1*|5 agent_mode 9?|6 subagent_type_name 9?|7 selected_subagent_models #0*|8 subagent_model_overrides #2*|9 is_summarize_action 8?|10 supports_long_reasoning_reminder 8|11 agent_module #3?|12 previous_request_id 9?|15 execute_plan #4?|16 turn_agent_mode 9?|17 supports_agent_loop_error 8", K1t, L0t, F0t, D0t, $0t];
      }
    }
    class $0t extends O1t {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $0t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $0t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $0t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($0t, t, r);
      }
      static $() {
        return ["RunInferenceExecutePlan|1 plan_file_uri 9?|2 plan_file_content 9?"];
      }
    }
    class D0t extends O1t {
      constructor(t) {
        super(), this.generation = "", this.source = F1t.UNSPECIFIED, this.channel = "", this.interfaceRevision = 0, this.promptVersions = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new D0t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new D0t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new D0t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(D0t, t, r);
      }
      static $() {
        return ["RunInferenceAgentModule|1 generation 9|2 source #0|3 channel 9|4 commit 9?|5 interface_revision 13|6 prompt_versions 9*", F1t];
      }
    }
    class F0t extends O1t {
      constructor(t) {
        super(), this.subagentType = "", this.selection = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new F0t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new F0t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new F0t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(F0t, t, r);
      }
      static $() {
        return ["RunInferenceSubagentModelOverride|1 subagent_type 9|2 model #0 selection|3 inherit 8 selection|4 disabled 8 selection", K1t];
      }
    }
    class L0t extends O1t {
      constructor(t) {
        super(), this.role = L1t.UNSPECIFIED, this.text = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new L0t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new L0t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new L0t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(L0t, t, r);
      }
      static $() {
        return ["RunInferenceRoutingMessage|1 role #0|2 text 9", L1t];
      }
    }
    class G0t extends O1t {
      constructor(t) {
        super(), this.invocationId = "", this.purpose = G1t.UNSPECIFIED, this.toolCallBatches = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new G0t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new G0t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new G0t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(G0t, t, r);
      }
      static $() {
        return ["RunInferenceInvokeModel|1 invocation_id 9|2 request #0|3 purpose #1|4 tool_call_batches #2*", z1t, G1t, z0t];
      }
    }
    class z0t extends O1t {
      constructor(t) {
        super(), this.toolCalls = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new z0t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new z0t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new z0t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(z0t, t, r);
      }
      static $() {
        return ["RunInferenceToolCallBatch|1 invocation_id 9?|2 tool_calls #0*", K0t];
      }
    }
    class K0t extends O1t {
      constructor(t) {
        super(), this.toolCallId = "", this.toolIdentifier = "", this.startedAtMs = a.protoInt64.zero, this.endedAtMs = a.protoInt64.zero, this.success = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new K0t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new K0t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new K0t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(K0t, t, r);
      }
      static $() {
        return ["RunInferenceToolCallEvent|1 tool_call_id 9|2 tool_identifier 9|3 started_at_ms 3|4 ended_at_ms 3|5 success 8|6 error_class 9?|7 error_classification 9?|8 result_chars 13?|9 result_images 13?"];
      }
    }
    class j0t extends O1t {
      constructor(t) {
        super(), this.invocationId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new j0t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new j0t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new j0t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(j0t, t, r);
      }
      static $() {
        return ["RunInferenceCancelInvocation|1 invocation_id 9"];
      }
    }
    class V0t extends O1t {
      constructor(t) {
        super(), this.aborted = !1, this.toolCallBatches = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new V0t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new V0t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new V0t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(V0t, t, r);
      }
      static $() {
        return ["RunInferenceFinishRun|1 aborted 8|2 turn_completed 8?|3 tool_call_batches #0*", z0t];
      }
    }
    class H0t extends O1t {
      constructor(t) {
        super(), this.message = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new H0t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new H0t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new H0t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(H0t, t, r);
      }
      static $() {
        return ["RunInferenceServerMessage|1 heartbeat #0 message|2 run_ready #1 message|3 invocation_response #2 message|4 invocation_end #3 message|5 subagent_models_resolved #4 message", W0t, X0t, d9t, f9t, Q0t];
      }
    }
    class W0t extends O1t {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new W0t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new W0t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new W0t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(W0t, t, r);
      }
      static $() {
        return ["RunInferenceHeartbeat"];
      }
    }
    class Q0t extends O1t {
      constructor(t) {
        super(), this.resolutionId = "", this.models = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Q0t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Q0t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Q0t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Q0t, t, r);
      }
      static $() {
        return ["RunInferenceSubagentModelsResolved|1 resolution_id 9|2 models #0*", Y0t];
      }
    }
    class Y0t extends O1t {
      constructor(t) {
        super(), this.requested = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Y0t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Y0t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Y0t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Y0t, t, r);
      }
      static $() {
        return ["RunInferenceResolvedSubagentModel|1 requested 9|2 resolved_slug 9?"];
      }
    }
    class X0t extends O1t {
      constructor(t) {
        super(), this.supportsSelfSummary = !1, this.nonFileRules = [], this.acceptsClientHeartbeat = !1, this.acceptsAgentEvents = !1, this.agentRunRequestLogRequested = !1, this.kvBlobTelemetryEnabled = !1, this.acceptsAbortedFinish = !1, this.metricLabels = {}, this.acceptsSubagentModelResolution = !1, this.acceptsToolCallEvents = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new X0t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new X0t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new X0t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(X0t, t, r);
      }
      static $() {
        return ["RunInferenceRunReady|1 resolved_model #0|2 supports_self_summary 8|3 routed_model_display_name 9?|4 prompt_model_metadata #1|5 summarization #2|6 non_file_rules #3*|7 accepts_client_heartbeat 8|8 accepts_agent_events 8|10 agent_run_request_log_requested 8|9 kv_blob_telemetry_enabled 8|13 accepts_aborted_finish 8|12 metric_labels 9,9|14 accepts_subagent_model_resolution 8|15 accepts_tool_call_events 8", K1t, r9t, Z0t, hi];
      }
    }
    class Z0t extends O1t {
      constructor(t) {
        super(), this.isFallbackToMainModel = !1, this.maxPromptChars = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Z0t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Z0t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Z0t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Z0t, t, r);
      }
      static $() {
        return ["RunInferenceSummarizationConfig|1 model #0|2 is_fallback_to_main_model 8|3 max_prompt_chars 5|4 background #1", K1t, t9t];
      }
    }
    class t9t extends O1t {
      constructor(t) {
        super(), this.requireTriggerThresholdForMidLoopPersist = !1, this.discardOnError = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new t9t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new t9t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new t9t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(t9t, t, r);
      }
      static $() {
        return ["RunInferenceBackgroundSummarizationConfig|1 unused_tokens_threshold_to_start 5?|2 unused_percent_tokens_threshold_to_start 1?|3 unused_tokens_threshold_to_persist 5?|4 unused_percent_tokens_threshold_to_persist 1?|5 require_trigger_threshold_for_mid_loop_persist 8|6 discard_on_error 8"];
      }
    }
    class r9t extends O1t {
      constructor(t) {
        super(), this.vendor = "", this.promptVersion = "", this.isSonnet45 = !1, this.isGemini3 = !1, this.isGpt51 = !1, this.isGpt52 = !1, this.isGpt5 = !1, this.isGpt55 = !1, this.isGpt56 = !1, this.isSonnet4 = !1, this.isCodexFamily = !1, this.isGpt54 = !1, this.isGpt52Codex = !1, this.isGpt53Codex = !1, this.isGpt53CodexSpark = !1, this.isClaude4x = !1, this.isOpus45 = !1, this.isOpus46 = !1, this.isOpus48 = !1, this.isOpus5 = !1, this.isOpus55 = !1, this.isFable5 = !1, this.isFable51 = !1, this.isFruitcake = !1, this.isGpt5Family = !1, this.isComposer1 = !1, this.isComposer15 = !1, this.isComposer2 = !1, this.isComposerMatterhorn = !1, this.isGrok45ProductPrompt = !1, this.isRawTrainingSlug = !1, this.isGrok46ProductPrompt = !1, this.useDsv3Harness = !1, this.persona = "", this.featureFlags = {}, this.supportsAssistantMessagePrefill = !1, this.enableLineNumbers = !1, this.useSparseReadLineNumbers = !1, this.selfIdentityName = "", this.agentModeConfigs = [], this.postToolReminders = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new r9t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new r9t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new r9t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(r9t, t, r);
      }
      static $() {
        return ["RunInferencePromptModelMetadata|1 vendor 9|2 prompt_version 9|3 is_sonnet45 8|4 is_gemini3 8|5 is_gpt51 8|6 is_gpt52 8|7 is_gpt5 8|8 is_gpt55 8|9 is_gpt56 8|10 is_sonnet4 8|11 is_codex_family 8|12 is_gpt54 8|13 is_gpt52_codex 8|14 is_gpt53_codex 8|15 is_gpt53_codex_spark 8|16 is_claude_4x 8|17 is_opus45 8|18 is_opus46 8|19 is_opus48 8|20 is_opus5 8|50 is_opus55 8|21 is_fable5 8|43 is_fable51 8|22 is_fruitcake 8|23 is_gpt5_family 8|24 is_composer1 8|25 is_composer15 8|26 is_composer2 8|27 is_composer_matterhorn 8|28 is_grok45_product_prompt 8|29 is_raw_training_slug 8|34 is_grok46_product_prompt 8|30 reasoning_effort 9?|31 use_dsv3_harness 8|32 agent_token_limit 5?|33 estimated_cache_ttl_ms 5?|35 persona 9|36 feature_flags 9,#0|37 loop_nudge #1?|38 progress_reminder_threshold 5?|39 effort_level 9?|40 supports_assistant_message_prefill 8|41 enable_line_numbers 8|42 use_sparse_read_line_numbers 8|44 self_identity_name 9|45 dsv3_is_thinking 8?|46 agent_mode_configs #2*|47 use_new_plan_mode_prompts 8?|48 ask_question_config #3?|49 subagent_model_config #4?|51 post_tool_reminders #5*|52 enable_semantic_search 8?|53 long_reasoning_reminder #6?|54 smart_mode_classifier_mode 8?|55 smart_mode_classifier_shadow_mode 8?", l9t, m9t, u9t, a9t, s9t, e9t, n9t];
      }
    }
    class e9t extends O1t {
      constructor(t) {
        super(), this.id = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new e9t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new e9t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new e9t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(e9t, t, r);
      }
      static $() {
        return ["RunInferencePostToolReminder|1 id 9|2 interval_tool_calls 13?"];
      }
    }
    class n9t extends O1t {
      constructor(t) {
        super(), this.arm = "", this.enabled = !1, this.thresholdTokens = 0, this.delayCalls = 0, this.reminderText = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new n9t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new n9t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new n9t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(n9t, t, r);
      }
      static $() {
        return ["RunInferenceLongReasoningReminderConfig|1 arm 9|2 enabled 8|3 threshold_tokens 13|4 delay_calls 13|5 reminder_text 9"];
      }
    }
    class s9t extends O1t {
      constructor(t) {
        super(), this.forcePolicy = "", this.parentMaxMode = !1, this.models = [], this.overrides = [], this.taskToolOmitted = !1, this.parentRequestedModelName = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new s9t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new s9t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new s9t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(s9t, t, r);
      }
      static $() {
        return ["RunInferenceSubagentModelConfig|1 force_policy 9|2 force_model_id 9?|3 parent_max_mode 8|4 models #0*|5 overrides #1*|6 task_tool_omitted 8|7 parent_requested_model_name 9", i9t, o9t];
      }
    }
    class i9t extends O1t {
      constructor(t) {
        super(), this.slug = "", this.advertised = !1, this.valid = !1, this.blocked = !1, this.requiresMaxMode = !1, this.representativeCostDollars = 0, this.legacyAliases = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new i9t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new i9t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new i9t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(i9t, t, r);
      }
      static $() {
        return ["RunInferenceSubagentModelPolicy|1 slug 9|2 advertised 8|3 valid 8|4 blocked 8|5 requires_max_mode 8|6 representative_cost_dollars 1|7 legacy_aliases 9*"];
      }
    }
    class o9t extends O1t {
      constructor(t) {
        super(), this.subagentType = "", this.kind = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new o9t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new o9t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new o9t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(o9t, t, r);
      }
      static $() {
        return ["RunInferenceResolvedSubagentModelOverride|1 subagent_type 9|2 kind 9|3 model_id 9?"];
      }
    }
    class a9t extends O1t {
      constructor(t) {
        super(), this.toolName = "", this.autoRejectFirst = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new a9t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new a9t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new a9t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(a9t, t, r);
      }
      static $() {
        return ["RunInferenceAskQuestionConfig|1 tool_name 9|2 auto_reject_first 8"];
      }
    }
    class u9t extends O1t {
      constructor(t) {
        super(), this.modeId = "", this.enableAskQuestionTool = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new u9t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new u9t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new u9t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(u9t, t, r);
      }
      static $() {
        return ["RunInferenceAgentModeConfig|1 mode_id 9|2 enable_ask_question_tool 8|3 switch_mode_tool_config #0?", c9t];
      }
    }
    class c9t extends O1t {
      constructor(t) {
        super(), this.targetModes = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new c9t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new c9t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new c9t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(c9t, t, r);
      }
      static $() {
        return ["RunInferenceSwitchModeToolConfig|1 target_modes 9*"];
      }
    }
    class l9t extends O1t {
      constructor(t) {
        super(), this.value = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new l9t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new l9t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new l9t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(l9t, t, r);
      }
      static $() {
        return ["RunInferenceFlagValue|1 bool_value 8 value|2 number_value 1 value|3 string_value 9 value"];
      }
    }
    class m9t extends O1t {
      constructor(t) {
        super(), this.minRepetitions = 0, this.minMessageLength = 0, this.injectReminder = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new m9t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new m9t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new m9t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(m9t, t, r);
      }
      static $() {
        return ["RunInferenceLoopNudgeConfig|1 min_repetitions 5|2 min_message_length 5|3 inject_reminder 8"];
      }
    }
    class d9t extends O1t {
      constructor(t) {
        super(), this.invocationId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new d9t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new d9t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new d9t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(d9t, t, r);
      }
      static $() {
        return ["RunInferenceInvocationResponse|1 invocation_id 9|2 response #0", i0t];
      }
    }
    class f9t extends O1t {
      constructor(t) {
        super(), this.invocationId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new f9t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new f9t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new f9t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(f9t, t, r);
      }
      static $() {
        return ["RunInferenceInvocationEnd|1 invocation_id 9|2 error #0?", p9t];
      }
    }
    class p9t extends O1t {
      constructor(t) {
        super(), this.code = 0, this.message = "", this.details = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new p9t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new p9t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new p9t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(p9t, t, r);
      }
      static $() {
        return ["RunInferenceInvocationError|1 code 5|2 message 9|3 details #0*", h9t];
      }
    }
    class h9t extends O1t {
      constructor(t) {
        super(), this.type = "", this.value = new Uint8Array(0), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new h9t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new h9t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new h9t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(h9t, t, r);
      }
      static $() {
        return ["RunInferenceErrorDetail|1 type 9|2 value 12"];
      }
    }
    const g9t = {
        typeName: "aiserver.v1.InferenceService",
        methods: {
          stream: {
            name: "Stream",
            I: z1t,
            O: i0t,
            kind: a.MethodKind.ServerStreaming
          },
          recordAgentFollowupClassification: {
            name: "RecordAgentFollowupClassification",
            I: x0t,
            O: a.Empty,
            kind: a.MethodKind.Unary
          },
          recordAgentPostTurnLabeling: {
            name: "RecordAgentPostTurnLabeling",
            I: E0t,
            O: a.Empty,
            kind: a.MethodKind.Unary
          },
          runInference: {
            name: "RunInference",
            I: C0t,
            O: H0t,
            kind: a.MethodKind.BiDiStreaming
          },
          runInferenceSSE: {
            name: "RunInferenceSSE",
            I: PT,
            O: H0t,
            kind: a.MethodKind.ServerStreaming
          },
          runInferencePoll: {
            name: "RunInferencePoll",
            I: xT,
            O: ET,
            kind: a.MethodKind.ServerStreaming
          }
        }
      },
      _9t = "aiserver.v1.";
    class y9t extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return _9t;
      }
    }
    var w9t = (0, u.QT)(a.proto3, _9t, "PrivateInferenceInvocationStatus", [[0, "UNSPECIFIED"], [1, "SUCCESS"], [2, "ABORTED"], [3, "ERRORED"]], 1);
    class J9t extends y9t {
      constructor(t) {
        super(), this.modelName = "", this.conversationId = "", this.clientTurnId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new J9t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new J9t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new J9t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(J9t, t, r);
      }
      static $() {
        return ["AdmitRunRequest|1 model_name 9|2 conversation_id 9|3 client_turn_id 9|4 prompt_model_name 9?|5 prompt_model #0?", K1t];
      }
    }
    class S9t extends y9t {
      constructor(t) {
        super(), this.usageUuid = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new S9t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new S9t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new S9t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(S9t, t, r);
      }
      static $() {
        return ["AdmitRunResponse|1 usage_uuid 9|2 prompt_model_metadata #0", r9t];
      }
    }
    class B9t extends y9t {
      constructor(t) {
        super(), this.invocations = [], this.turns = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new B9t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new B9t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new B9t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(B9t, t, r);
      }
      static $() {
        return ["ReportPrivateInferenceUsageRequest|1 invocations #0*|2 turns #1*", v9t, q9t];
      }
    }
    class q9t extends y9t {
      constructor(t) {
        super(), this.usageUuid = "", this.invocationCount = 0, this.modelOutputDelivered = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new q9t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new q9t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new q9t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(q9t, t, r);
      }
      static $() {
        return ["PrivateInferenceTurnOutcome|1 usage_uuid 9|2 finished_at #0|3 invocation_count 5|4 model_output_delivered 8", a.Timestamp];
      }
    }
    class b9t extends y9t {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new b9t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new b9t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new b9t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(b9t, t, r);
      }
      static $() {
        return ["ReportPrivateInferenceUsageResponse"];
      }
    }
    class v9t extends y9t {
      constructor(t) {
        super(), this.usageUuid = "", this.invocationId = "", this.modelId = "", this.status = w9t.UNSPECIFIED, this.usage = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new v9t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new v9t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new v9t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(v9t, t, r);
      }
      static $() {
        return ["PrivateInferenceInvocationUsage|1 usage_uuid 9|2 invocation_id 9|3 model_id 9|4 observed_at #0|5 status #1|6 inference_reason 9?|7 header_usage #2|10 openai_chat_completions #3 usage|11 openai_responses #4 usage|12 anthropic_messages #5 usage|13 bedrock_converse #6 usage", a.Timestamp, w9t, k9t, P9t, x9t, C9t, N9t];
      }
    }
    class k9t extends y9t {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new k9t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new k9t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new k9t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(k9t, t, r);
      }
      static $() {
        return ["PrivateInferenceHeaderUsage|1 prompt_tokens 5?|2 cached_prompt_tokens 5?"];
      }
    }
    class P9t extends y9t {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new P9t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new P9t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new P9t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(P9t, t, r);
      }
      static $() {
        return ["OpenAIChatCompletionsUsage|1 prompt_tokens 5?|2 completion_tokens 5?|3 prompt_tokens_details #0|4 completion_tokens_details #1|5 input_tokens 5?|6 output_tokens 5?|7 cache_read_input_tokens 5?|8 cache_creation_input_tokens 5?", I9t, T9t];
      }
    }
    class I9t extends y9t {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new I9t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new I9t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new I9t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(I9t, t, r);
      }
      static $() {
        return ["OpenAIPromptTokensDetails|1 cached_tokens 5?|2 cache_write_tokens 5?"];
      }
    }
    class T9t extends y9t {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new T9t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new T9t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new T9t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(T9t, t, r);
      }
      static $() {
        return ["OpenAICompletionTokensDetails|1 reasoning_tokens 5?"];
      }
    }
    class x9t extends y9t {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new x9t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new x9t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new x9t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(x9t, t, r);
      }
      static $() {
        return ["OpenAIResponsesUsage|1 input_tokens 5?|2 output_tokens 5?|3 input_tokens_details #0|4 output_tokens_details #1", E9t, R9t];
      }
    }
    class E9t extends y9t {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new E9t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new E9t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new E9t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(E9t, t, r);
      }
      static $() {
        return ["OpenAIInputTokensDetails|1 cached_tokens 5?|2 cache_write_tokens 5?"];
      }
    }
    class R9t extends y9t {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new R9t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new R9t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new R9t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(R9t, t, r);
      }
      static $() {
        return ["OpenAIOutputTokensDetails|1 reasoning_tokens 5?"];
      }
    }
    class C9t extends y9t {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new C9t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new C9t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new C9t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(C9t, t, r);
      }
      static $() {
        return ["AnthropicMessagesUsage|1 initial #0|2 final #0", U9t];
      }
    }
    class U9t extends y9t {
      constructor(t) {
        super(), this.iterations = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new U9t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new U9t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new U9t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(U9t, t, r);
      }
      static $() {
        return ["AnthropicUsage|1 input_tokens 5?|2 output_tokens 5?|3 cache_creation_input_tokens 5?|4 cache_read_input_tokens 5?|5 iterations #0*|6 cache_creation #1", A9t, O9t];
      }
    }
    class A9t extends y9t {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new A9t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new A9t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new A9t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(A9t, t, r);
      }
      static $() {
        return ["AnthropicUsageIteration|1 type 9?|2 model 9?|3 input_tokens 5?|4 output_tokens 5?|5 cache_creation_input_tokens 5?|6 cache_read_input_tokens 5?|7 cache_creation #0", O9t];
      }
    }
    class O9t extends y9t {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new O9t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new O9t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new O9t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(O9t, t, r);
      }
      static $() {
        return ["AnthropicCacheCreationUsage|1 ephemeral_5m_input_tokens 5?|2 ephemeral_1h_input_tokens 5?"];
      }
    }