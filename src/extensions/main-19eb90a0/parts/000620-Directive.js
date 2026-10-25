"use strict";

      r.d(t, {
        AC: () => X,
        Am: () => C,
        By: () => ge,
        C7: () => w,
        D4: () => we,
        DI: () => P,
        FN: () => p,
        FT: () => pe,
        Fw: () => Ee,
        G2: () => ye,
        Hc: () => l,
        IS: () => oe,
        KU: () => k,
        Mg: () => S,
        NN: () => h,
        R8: () => m,
        RK: () => g,
        S0: () => me,
        SD: () => ce,
        ST: () => de,
        Vr: () => T,
        WC: () => b,
        X0: () => ee,
        YG: () => he,
        Zc: () => f,
        Zf: () => ie,
        b7: () => _,
        bn: () => v,
        dU: () => fe,
        eQ: () => L,
        fJ: () => ve,
        iG: () => Q,
        iv: () => ae,
        jK: () => A,
        jR: () => se,
        kG: () => re,
        lj: () => le,
        m3: () => x,
        nF: () => y,
        nO: () => E,
        ni: () => ue,
        pQ: () => Z,
        qL: () => d,
        tB: () => u,
        up: () => j,
        yJ: () => te
      });
      var n = r(13342),
        s = r(43955),
        o = r(8592);
      const i = "aiserver.v1.";
      class a extends o.HL {
        static get runtime() {
          return (0, o.kU)(this, "runtime", n.proto3);
        }
        static $p() {
          return i;
        }
      }
      var c = (0, o.QT)(n.proto3, i, "InferenceReason", [[0, "UNSPECIFIED"], [1, "GEMINI_VIDEO_SUBAGENT"], [2, "GROK_BOT_PROACTIVITY_SUBAGENT"]], 1),
        l = (0, o.QT)(n.proto3, i, "InferenceAssistantPartKind", [[0, "UNSPECIFIED"], [1, "REASONING"], [2, "TEXT"], [3, "TOOL_CALL"]], 1),
        u = (0, o.QT)(n.proto3, i, "InferenceMessageRole", [[0, "UNSPECIFIED"], [1, "USER"], [2, "ASSISTANT"], [3, "TOOL"], [4, "SYSTEM"]], 1),
        d = (0, o.QT)(n.proto3, i, "InferenceStreamErrorType", [[0, "UNSPECIFIED"], [1, "UNKNOWN"], [2, "INPUT_TOKEN_LIMIT"], [3, "OUTPUT_TOKEN_LIMIT"], [4, "RATE_LIMIT"], [5, "AUTHENTICATION"], [6, "PERMISSION"], [7, "OVERLOADED"], [8, "CONTENT_FILTER"]], 1),
        p = (0, o.QT)(n.proto3, i, "RunInferenceAgentModuleSource", [[0, "UNSPECIFIED"], [1, "STATIC"], [2, "FLOOR"], [3, "INSTALLED"]], 1),
        m = (0, o.QT)(n.proto3, i, "RunInferenceRoutingRole", [[0, "UNSPECIFIED"], [1, "USER"], [2, "ASSISTANT"]], 1),
        h = (0, o.QT)(n.proto3, i, "RunInferenceInvocationPurpose", [[0, "UNSPECIFIED"], [1, "CONTEXT_SUMMARIZATION"]], 1);
      class f extends a {
        constructor(e) {
          super(), this.messages = [], this.tools = [], this.providerDefinedTools = [], this.acceptedUnadvertisedToolNames = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new f().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new f().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new f().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(f, e, t);
        }
        static $() {
          return ["InferenceStreamRequest|1 messages #0*|2 tools #1*|3 provider_defined_tools #2*|4 model_config #3?|5 model_id 9?|6 invocation_id 9?|7 requested_model #4?|8 conversation_id 9?|9 accepted_unadvertised_tool_names 9*|10 automation_id 9?|11 inference_reason #5?|12 conversation_group_id 9?|13 parent_request_id 9?|14 root_parent_request_id 9?|15 parent_agent_tool_call_id 9?|16 subagent_type 9?|17 compaction_epoch 5?|18 turn_unit_id 9?|19 turn_unit_type 9?|20 originating_flow 9?|21 routing_reason 9?|22 summarized_message_count 5?|23 is_simulated_msg 8?|24 simulated_msg_reason 5?", w, E, T, P, g, c];
        }
      }
      class g extends a {
        constructor(e) {
          super(), this.modelId = "", this.maxMode = !1, this.parameters = [], this.builtInModel = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new g().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new g().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new g().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(g, e, t);
        }
        static $() {
          return ["InferenceRequestedModel|1 model_id 9|2 max_mode 8|3 parameters #0*|4 built_in_model 8", y];
        }
      }
      class y extends a {
        constructor(e) {
          super(), this.id = "", this.value = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new y().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new y().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new y().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(y, e, t);
        }
        static $() {
          return ["InferenceModelParameterValue|1 id 9|2 value 9"];
        }
      }
      class w extends a {
        constructor(e) {
          super(), this.role = u.UNSPECIFIED, this.content = {
            case: void 0
          }, this.toolCalls = [], this.reasoningParts = [], this.assistantPartOrder = [], this.assistantTextParts = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new w().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new w().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new w().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(w, e, t);
        }
        static $() {
          return ["InferenceCoreMessage|1 role #0|2 text 9 content|3 parts #1 content|6 tool_content #2 content|4 tool_calls #3*|7 reasoning_parts #4*|8 model_provider_message_id 9?|9 openai_phase 9?|10 openai_phase_null 8?|11 cursor_inference_reason 9?|12 cursor_feature_type 9?|13 cursor_is_summary 8?|14 cursor_clear_at 9?|15 cursor_fallback_insert_before 9?|16 assistant_part_order #5*|17 assistant_text_parts 9*|18 anthropic_native_content 9?|19 lineage_tag 9?|20 cursor_request_id 9?", u, _, L, x, v, l];
        }
      }
      class v extends a {
        constructor(e) {
          super(), this.isRedacted = !1, this.text = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new v().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new v().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new v().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(v, e, t);
        }
        static $() {
          return ["InferenceReasoningPart|1 is_redacted 8|2 text 9|3 signature 9?|4 redacted_data 9?|5 model_name 9?|6 lineage_tag 9?"];
        }
      }
      class _ extends a {
        constructor(e) {
          super(), this.parts = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_, e, t);
        }
        static $() {
          return ["InferenceContentParts|1 parts #0*", b];
        }
      }
      class b extends a {
        constructor(e) {
          super(), this.part = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new b().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new b().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new b().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(b, e, t);
        }
        static $() {
          return ["InferenceContentPart|1 text #0 part|2 image #1 part|3 file #2 part", S, k, I];
        }
      }
      class S extends a {
        constructor(e) {
          super(), this.text = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new S().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new S().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new S().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(S, e, t);
        }
        static $() {
          return ["InferenceTextPart|1 text 9|2 provider_options #0?", Z];
        }
      }
      class k extends a {
        constructor(e) {
          super(), this.data = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new k().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new k().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new k().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(k, e, t);
        }
        static $() {
          return ["InferenceImagePart|1 data 9|2 mime_type 9?|3 provider_options #0?", Z];
        }
      }
      class I extends a {
        constructor(e) {
          super(), this.data = "", this.mediaType = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new I().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new I().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new I().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(I, e, t);
        }
        static $() {
          return ["InferenceFilePart|1 data 9|2 media_type 9|3 filename 9?|4 provider_options #0?", Z];
        }
      }
      class x extends a {
        constructor(e) {
          super(), this.toolCallId = "", this.toolName = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new x().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new x().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new x().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(x, e, t);
        }
        static $() {
          return ["InferenceToolCall|1 tool_call_id 9|2 tool_name 9|3 args #0|4 raw_tool_call_args 9?", n.Struct];
        }
      }
      class E extends a {
        constructor(e) {
          super(), this.name = "", this.description = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new E().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new E().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new E().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(E, e, t);
        }
        static $() {
          return ["InferenceAgentTool|1 name 9|2 description 9|3 parameters #0|4 custom_tool_format #1?", n.Struct, C];
        }
      }
      class C extends a {
        constructor(e) {
          super(), this.type = "", this.definition = "", this.syntax = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new C().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new C().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new C().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(C, e, t);
        }
        static $() {
          return ["InferenceCustomToolFormat|1 type 9|2 definition 9|3 syntax 9"];
        }
      }
      class T extends a {
        constructor(e) {
          super(), this.name = "", this.id = "", this.type = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new T().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new T().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new T().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(T, e, t);
        }
        static $() {
          return ["InferenceNamedProviderDefinedTool|1 name 9|2 id 9|3 type 9|4 options #0", n.Struct];
        }
      }
      class P extends a {
        constructor(e) {
          super(), this.stopSequences = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new P().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new P().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new P().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(P, e, t);
        }
        static $() {
          return ["InferenceModelConfig|1 max_tokens 5?|2 temperature 2?|3 top_p 2?|4 stop_sequences 9*|5 top_k 5?|6 chat_template_kwargs #0?|7 continue_final_message 8?", n.Struct];
        }
      }
      class A extends a {
        constructor(e) {
          super(), this.response = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new A().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new A().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new A().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(A, e, t);
        }
        static $() {
          return ["InferenceStreamResponse|1 text_part #0 response|2 tool_call_part #1 response|3 usage #2 response|4 response_info #3 response|5 extended_usage #4 response|6 provider_metadata #5 response|7 invocation_id #6 response|8 error #7 response|9 thinking_part #8 response|10 image_descriptions #9 response|11 lineage_tags #10 response", q, D, N, F, U, K, V, Y, O, B, J];
        }
      }
      class J extends a {
        constructor(e) {
          super(), this.tags = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new J().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new J().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new J().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(J, e, t);
        }
        static $() {
          return ["InferenceLineageTagsInfo|1 tags #0*", R];
        }
      }
      class R extends a {
        constructor(e) {
          super(), this.messageIndex = 0, this.tag = "", this.reasoningTags = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new R().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new R().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new R().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(R, e, t);
        }
        static $() {
          return ["InferenceLineageTag|1 message_index 5|2 tag 9|3 reasoning_tags 9*"];
        }
      }
      class B extends a {
        constructor(e) {
          super(), this.descriptions = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new B().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new B().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new B().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(B, e, t);
        }
        static $() {
          return ["InferenceImageDescriptionsInfo|1 descriptions #0*", M];
        }
      }
      class M extends a {
        constructor(e) {
          super(), this.messageIndex = 0, this.partIndex = 0, this.description = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new M().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new M().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new M().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(M, e, t);
        }
        static $() {
          return ["InferenceImageDescription|1 message_index 5|2 part_index 5|3 exp_content_index 5?|4 description 9"];
        }
      }
      class q extends a {
        constructor(e) {
          super(), this.text = "", this.isFinal = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new q().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new q().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new q().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(q, e, t);
        }
        static $() {
          return ["InferenceTextStreamPart|1 text 9|2 is_final 8"];
        }
      }
      class O extends a {
        constructor(e) {
          super(), this.text = "", this.isFinal = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new O().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new O().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new O().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(O, e, t);
        }
        static $() {
          return ["InferenceThinkingStreamPart|1 text 9|2 signature 9?|3 is_final 8|4 is_already_summarized 8?|5 model_name 9?|6 redacted_data 9?"];
        }
      }
      class D extends a {
        constructor(e) {
          super(), this.toolCallId = "", this.toolName = "", this.args = "", this.isComplete = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new D().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new D().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new D().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(D, e, t);
        }
        static $() {
          return ["InferenceToolCallStreamPart|1 tool_call_id 9|2 tool_name 9|3 args 9|4 is_complete 8|5 tool_index 5?|6 call_signature 9?"];
        }
      }
      class N extends a {
        constructor(e) {
          super(), this.promptTokens = 0, this.completionTokens = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new N().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new N().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new N().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(N, e, t);
        }
        static $() {
          return ["InferenceUsageInfo|1 prompt_tokens 5|2 completion_tokens 5|3 total_tokens 5?"];
        }
      }
      class U extends a {
        constructor(e) {
          super(), this.inputTokens = 0, this.outputTokens = 0, this.cacheReadTokens = 0, this.cacheWriteTokens = 0, this.maxTokens = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new U().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new U().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new U().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(U, e, t);
        }
        static $() {
          return ["InferenceExtendedUsageInfo|1 input_tokens 5|2 output_tokens 5|3 cache_read_tokens 5|4 cache_write_tokens 5|5 max_tokens 5|6 reasoning_tokens 5?"];
        }
      }
      class F extends a {
        constructor(e) {
          super(), this.id = "", this.model = "", this.createdAt = n.protoInt64.zero, this.messages = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new F().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new F().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new F().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(F, e, t);
        }
        static $() {
          return ["InferenceResponseInfo|1 id 9|2 model 9|3 created_at 3|4 messages #0*|5 error_message 9?|6 inference_extra_data #1?|7 supports_self_summary 8?|8 early_compaction_context_token_threshold 5?|9 self_summary_flavor 9?", $, G];
        }
      }
      class $ extends a {
        constructor(e) {
          super(), this.id = "", this.role = u.UNSPECIFIED, this.toolCalls = [], this.reasoningParts = [], this.assistantPartOrder = [], this.assistantTextParts = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($, e, t);
        }
        static $() {
          return ["InferenceResponseMessage|1 id 9|2 role #0|3 content 9?|4 tool_calls #1*|5 tool_result #2?|6 reasoning_parts #3*|7 model_provider_message_id 9?|8 openai_phase 9?|9 openai_phase_null 8?|10 assistant_part_order #4*|11 assistant_text_parts 9*|12 anthropic_native_content 9?|13 lineage_tag 9?", u, x, L, v, l];
        }
      }
      class L extends a {
        constructor(e) {
          super(), this.parts = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new L().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new L().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new L().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(L, e, t);
        }
        static $() {
          return ["InferenceToolResultContent|1 parts #0*", j];
        }
      }
      class j extends a {
        constructor(e) {
          super(), this.toolCallId = "", this.toolName = "", this.isError = !1, this.experimentalContent = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new j().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new j().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new j().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(j, e, t);
        }
        static $() {
          return ["InferenceToolResultPart|1 tool_call_id 9|2 tool_name 9|3 result #0|4 is_error 8|5 experimental_content #1*|6 provider_options #2?|7 cursor_tool_call_is_error 8?", n.Value, b, Z];
        }
      }
      class G extends a {
        constructor(e) {
          super(), this.tokenLogprobs = [], this.tokenIds = [], this.promptTokenIds = [], this.extraTokens = [], this.extraLogprobs = [], this.routingMatrix = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new G().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new G().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new G().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(G, e, t);
        }
        static $() {
          return ["InferenceExtraData|1 token_logprobs #0*|2 token_ids #1*|3 prompt_token_ids #1*|4 extra_tokens #1*|5 extra_logprobs #0*|6 routing_matrix #2*", z, H, W];
        }
      }
      class z extends a {
        constructor(e) {
          super(), this.values = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new z().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new z().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new z().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(z, e, t);
        }
        static $() {
          return ["InferenceTokenLogprobs|1 values 1*"];
        }
      }
      class H extends a {
        constructor(e) {
          super(), this.values = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new H().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new H().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new H().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(H, e, t);
        }
        static $() {
          return ["InferenceTokenIds|1 values 3*"];
        }
      }
      class W extends a {
        constructor(e) {
          super(), this.values = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new W().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new W().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new W().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(W, e, t);
        }
        static $() {
          return ["InferenceRoutingRow|1 values 9*"];
        }
      }
      class K extends a {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new K().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new K().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new K().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(K, e, t);
        }
        static $() {
          return ["InferenceProviderMetadataInfo|1 metadata #0", n.Struct];
        }
      }
      class V extends a {
        constructor(e) {
          super(), this.invocationId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new V().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new V().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new V().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(V, e, t);
        }
        static $() {
          return ["InferenceInvocationIdInfo|1 invocation_id 9"];
        }
      }
      class Y extends a {
        constructor(e) {
          super(), this.message = "", this.code = "", this.isInputTokenLimitError = !1, this.isOutputTokenLimitError = !1, this.errorType = d.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Y().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Y().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Y().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Y, e, t);
        }
        static $() {
          return ["InferenceStreamError|1 message 9|2 code 9|3 is_input_token_limit_error 8|4 is_output_token_limit_error 8|5 error_type #0", d];
        }
      }
      class Z extends a {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Z().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Z().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Z().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Z, e, t);
        }
        static $() {
          return ["InferenceProviderOptions|1 anthropic #0?|2 cursor #1?", X, Q];
        }
      }
      class Q extends a {
        constructor(e) {
          super(), this.imageDescriptions = {}, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Q().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Q().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Q().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Q, e, t);
        }
        static $() {
          return ["InferenceCursorOptions|1 image_description 9?|2 image_descriptions 5,9|3 image_content_sha256 9?"];
        }
      }
      class X extends a {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new X().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new X().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new X().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(X, e, t);
        }
        static $() {
          return ["InferenceAnthropicOptions|1 cache_control #0?", ee];
        }
      }
      class ee extends a {
        constructor(e) {
          super(), this.type = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ee().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ee().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ee().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ee, e, t);
        }
        static $() {
          return ["InferenceCacheControl|1 type 9"];
        }
      }
      class te extends a {
        constructor(e) {
          super(), this.requestId = "", this.replyingToRequestId = "", this.messages = [], this.messageRequestIds = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new te().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new te().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new te().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(te, e, t);
        }
        static $() {
          return ["AgentFollowupCategorizationRequest|1 request_id 9|2 replying_to_request_id 9|3 messages #0*|4 conversation_id 9?|5 agent_mode 9?|6 model_name 9?|7 served_model_name 9?|8 turn_agent_mode 9?|9 message_request_ids 9*", w];
        }
      }
      class re extends a {
        constructor(e) {
          super(), this.requestId = "", this.messages = [], this.externalSends = [], this.parentMessages = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new re().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new re().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new re().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(re, e, t);
        }
        static $() {
          return ["AgentPostTurnLabelingRequest|1 request_id 9|2 messages #0*|3 conversation_id 9?|4 agent_mode 9?|5 model_name 9?|6 external_sends #1*|7 external_send_only 8?|8 request_source 9?|9 is_subagent 8?|10 parent_messages #0*|11 external_send_reported 8?|12 turn_agent_mode 9?", w, ne];
        }
      }
      class ne extends a {
        constructor(e) {
          super(), this.toolCallId = "", this.toolName = "", this.connector = "", this.humanApprovedCard = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ne().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ne().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ne().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ne, e, t);
        }
        static $() {
          return ["AgentPostTurnExternalSend|1 tool_call_id 9|2 tool_name 9|3 connector 9|4 human_approved_card 8"];
        }
      }
      class se extends a {
        constructor(e) {
          super(), this.message = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new se().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new se().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new se().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(se, e, t);
        }
        static $() {
          return ["RunInferenceClientMessage|1 run_request #0 message|2 invoke_model #1 message|3 cancel_invocation #2 message|4 finish_run #3 message|5 client_heartbeat #4 message|6 agent_event #5 message|7 run_request_log #6 message|9 resolve_subagent_models #7 message", le, he, ye, we, oe, ce, ie, ae];
        }
      }
      class oe extends a {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new oe().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new oe().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new oe().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(oe, e, t);
        }
        static $() {
          return ["RunInferenceClientHeartbeat"];
        }
      }
      class ie extends a {
        constructor(e) {
          super(), this.agentRunRequest = new Uint8Array(0), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ie().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ie().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ie().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ie, e, t);
        }
        static $() {
          return ["RunInferenceRunRequestLog|1 agent_run_request 12"];
        }
      }
      class ae extends a {
        constructor(e) {
          super(), this.resolutionId = "", this.requestedModels = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ae().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ae().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ae().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ae, e, t);
        }
        static $() {
          return ["RunInferenceResolveSubagentModels|1 resolution_id 9|2 requested_models 9*"];
        }
      }
      class ce extends a {
        constructor(e) {
          super(), this.methodName = "", this.optionsJson = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ce().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ce().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ce().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ce, e, t);
        }
        static $() {
          return ["RunInferenceAgentEvent|1 method_name 9|2 options_json 9|3 client_reported_at_ms 3?"];
        }
      }