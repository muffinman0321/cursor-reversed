class x1t extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "aiserver.v1.";
      }
    }
    class E1t extends x1t {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new E1t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new E1t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new E1t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(E1t, t, r);
      }
      static $() {
        return ["HealthEmptyRequest"];
      }
    }
    class R1t extends x1t {
      constructor(t) {
        super(), this.payload = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new R1t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new R1t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new R1t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(R1t, t, r);
      }
      static $() {
        return ["HealthRequest|1 payload 9|2 simulate_error 8?"];
      }
    }
    class C1t extends x1t {
      constructor(t) {
        super(), this.payload = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new C1t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new C1t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new C1t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(C1t, t, r);
      }
      static $() {
        return ["HealthResponse|1 payload 9"];
      }
    }
    const U1t = {
        typeName: "aiserver.v1.HealthService",
        methods: {
          ping: {
            name: "Ping",
            I: R1t,
            O: C1t,
            kind: a.MethodKind.Unary
          },
          unary: {
            name: "Unary",
            I: E1t,
            O: C1t,
            kind: a.MethodKind.Unary
          },
          stream: {
            name: "Stream",
            I: R1t,
            O: C1t,
            kind: a.MethodKind.ServerStreaming
          },
          streamSSE: {
            name: "StreamSSE",
            I: R1t,
            O: C1t,
            kind: a.MethodKind.ServerStreaming
          },
          streamBidi: {
            name: "StreamBidi",
            I: R1t,
            O: C1t,
            kind: a.MethodKind.BiDiStreaming
          },
          streamBidiSSE: {
            name: "StreamBidiSSE",
            I: PT,
            O: C1t,
            kind: a.MethodKind.ServerStreaming
          },
          streamBidiPoll: {
            name: "StreamBidiPoll",
            I: xT,
            O: ET,
            kind: a.MethodKind.ServerStreaming
          }
        }
      },
      A1t = "aiserver.v1.";
    class O1t extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return A1t;
      }
    }
    var N1t = (0, u.QT)(a.proto3, A1t, "InferenceReason", [[0, "UNSPECIFIED"], [1, "GEMINI_VIDEO_SUBAGENT"], [2, "GROK_BOT_PROACTIVITY_SUBAGENT"]], 1),
      M1t = (0, u.QT)(a.proto3, A1t, "InferenceAssistantPartKind", [[0, "UNSPECIFIED"], [1, "REASONING"], [2, "TEXT"], [3, "TOOL_CALL"]], 1),
      $1t = (0, u.QT)(a.proto3, A1t, "InferenceMessageRole", [[0, "UNSPECIFIED"], [1, "USER"], [2, "ASSISTANT"], [3, "TOOL"], [4, "SYSTEM"]], 1),
      D1t = (0, u.QT)(a.proto3, A1t, "InferenceStreamErrorType", [[0, "UNSPECIFIED"], [1, "UNKNOWN"], [2, "INPUT_TOKEN_LIMIT"], [3, "OUTPUT_TOKEN_LIMIT"], [4, "RATE_LIMIT"], [5, "AUTHENTICATION"], [6, "PERMISSION"], [7, "OVERLOADED"], [8, "CONTENT_FILTER"]], 1),
      F1t = (0, u.QT)(a.proto3, A1t, "RunInferenceAgentModuleSource", [[0, "UNSPECIFIED"], [1, "STATIC"], [2, "FLOOR"], [3, "INSTALLED"]], 1),
      L1t = (0, u.QT)(a.proto3, A1t, "RunInferenceRoutingRole", [[0, "UNSPECIFIED"], [1, "USER"], [2, "ASSISTANT"]], 1),
      G1t = (0, u.QT)(a.proto3, A1t, "RunInferenceInvocationPurpose", [[0, "UNSPECIFIED"], [1, "CONTEXT_SUMMARIZATION"]], 1);
    class z1t extends O1t {
      constructor(t) {
        super(), this.messages = [], this.tools = [], this.providerDefinedTools = [], this.acceptedUnadvertisedToolNames = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new z1t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new z1t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new z1t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(z1t, t, r);
      }
      static $() {
        return ["InferenceStreamRequest|1 messages #0*|2 tools #1*|3 provider_defined_tools #2*|4 model_config #3?|5 model_id 9?|6 invocation_id 9?|7 requested_model #4?|8 conversation_id 9?|9 accepted_unadvertised_tool_names 9*|10 automation_id 9?|11 inference_reason #5?|12 conversation_group_id 9?|13 parent_request_id 9?|14 root_parent_request_id 9?|15 parent_agent_tool_call_id 9?|16 subagent_type 9?|17 compaction_epoch 5?|18 turn_unit_id 9?|19 turn_unit_type 9?|20 originating_flow 9?|21 routing_reason 9?|22 summarized_message_count 5?|23 is_simulated_msg 8?|24 simulated_msg_reason 5?", V1t, r0t, n0t, s0t, K1t, N1t];
      }
    }
    class K1t extends O1t {
      constructor(t) {
        super(), this.modelId = "", this.maxMode = !1, this.parameters = [], this.builtInModel = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new K1t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new K1t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new K1t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(K1t, t, r);
      }
      static $() {
        return ["InferenceRequestedModel|1 model_id 9|2 max_mode 8|3 parameters #0*|4 built_in_model 8", j1t];
      }
    }
    class j1t extends O1t {
      constructor(t) {
        super(), this.id = "", this.value = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new j1t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new j1t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new j1t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(j1t, t, r);
      }
      static $() {
        return ["InferenceModelParameterValue|1 id 9|2 value 9"];
      }
    }
    class V1t extends O1t {
      constructor(t) {
        super(), this.role = $1t.UNSPECIFIED, this.content = {
          case: void 0
        }, this.toolCalls = [], this.reasoningParts = [], this.assistantPartOrder = [], this.assistantTextParts = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new V1t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new V1t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new V1t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(V1t, t, r);
      }
      static $() {
        return ["InferenceCoreMessage|1 role #0|2 text 9 content|3 parts #1 content|6 tool_content #2 content|4 tool_calls #3*|7 reasoning_parts #4*|8 model_provider_message_id 9?|9 openai_phase 9?|10 openai_phase_null 8?|11 cursor_inference_reason 9?|12 cursor_feature_type 9?|13 cursor_is_summary 8?|14 cursor_clear_at 9?|15 cursor_fallback_insert_before 9?|16 assistant_part_order #5*|17 assistant_text_parts 9*|18 anthropic_native_content 9?|19 lineage_tag 9?|20 cursor_request_id 9?", $1t, W1t, _0t, t0t, H1t, M1t];
      }
    }
    class H1t extends O1t {
      constructor(t) {
        super(), this.isRedacted = !1, this.text = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new H1t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new H1t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new H1t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(H1t, t, r);
      }
      static $() {
        return ["InferenceReasoningPart|1 is_redacted 8|2 text 9|3 signature 9?|4 redacted_data 9?|5 model_name 9?|6 lineage_tag 9?"];
      }
    }
    class W1t extends O1t {
      constructor(t) {
        super(), this.parts = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new W1t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new W1t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new W1t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(W1t, t, r);
      }
      static $() {
        return ["InferenceContentParts|1 parts #0*", Q1t];
      }
    }
    class Q1t extends O1t {
      constructor(t) {
        super(), this.part = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Q1t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Q1t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Q1t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Q1t, t, r);
      }
      static $() {
        return ["InferenceContentPart|1 text #0 part|2 image #1 part|3 file #2 part", Y1t, X1t, Z1t];
      }
    }
    class Y1t extends O1t {
      constructor(t) {
        super(), this.text = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Y1t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Y1t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Y1t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Y1t, t, r);
      }
      static $() {
        return ["InferenceTextPart|1 text 9|2 provider_options #0?", k0t];
      }
    }
    class X1t extends O1t {
      constructor(t) {
        super(), this.data = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new X1t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new X1t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new X1t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(X1t, t, r);
      }
      static $() {
        return ["InferenceImagePart|1 data 9|2 mime_type 9?|3 provider_options #0?", k0t];
      }
    }
    class Z1t extends O1t {
      constructor(t) {
        super(), this.data = "", this.mediaType = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Z1t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Z1t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Z1t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Z1t, t, r);
      }
      static $() {
        return ["InferenceFilePart|1 data 9|2 media_type 9|3 filename 9?|4 provider_options #0?", k0t];
      }
    }
    class t0t extends O1t {
      constructor(t) {
        super(), this.toolCallId = "", this.toolName = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new t0t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new t0t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new t0t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(t0t, t, r);
      }
      static $() {
        return ["InferenceToolCall|1 tool_call_id 9|2 tool_name 9|3 args #0|4 raw_tool_call_args 9?", a.Struct];
      }
    }
    class r0t extends O1t {
      constructor(t) {
        super(), this.name = "", this.description = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new r0t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new r0t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new r0t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(r0t, t, r);
      }
      static $() {
        return ["InferenceAgentTool|1 name 9|2 description 9|3 parameters #0|4 custom_tool_format #1?", a.Struct, e0t];
      }
    }
    class e0t extends O1t {
      constructor(t) {
        super(), this.type = "", this.definition = "", this.syntax = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new e0t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new e0t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new e0t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(e0t, t, r);
      }
      static $() {
        return ["InferenceCustomToolFormat|1 type 9|2 definition 9|3 syntax 9"];
      }
    }
    class n0t extends O1t {
      constructor(t) {
        super(), this.name = "", this.id = "", this.type = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new n0t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new n0t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new n0t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(n0t, t, r);
      }
      static $() {
        return ["InferenceNamedProviderDefinedTool|1 name 9|2 id 9|3 type 9|4 options #0", a.Struct];
      }
    }
    class s0t extends O1t {
      constructor(t) {
        super(), this.stopSequences = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new s0t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new s0t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new s0t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(s0t, t, r);
      }
      static $() {
        return ["InferenceModelConfig|1 max_tokens 5?|2 temperature 2?|3 top_p 2?|4 stop_sequences 9*|5 top_k 5?|6 chat_template_kwargs #0?|7 continue_final_message 8?", a.Struct];
      }
    }
    class i0t extends O1t {
      constructor(t) {
        super(), this.response = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new i0t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new i0t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new i0t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(i0t, t, r);
      }
      static $() {
        return ["InferenceStreamResponse|1 text_part #0 response|2 tool_call_part #1 response|3 usage #2 response|4 response_info #3 response|5 extended_usage #4 response|6 provider_metadata #5 response|7 invocation_id #6 response|8 error #7 response|9 thinking_part #8 response|10 image_descriptions #9 response|11 lineage_tags #10 response", l0t, d0t, f0t, h0t, p0t, q0t, b0t, v0t, m0t, u0t, o0t];
      }
    }
    class o0t extends O1t {
      constructor(t) {
        super(), this.tags = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new o0t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new o0t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new o0t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(o0t, t, r);
      }
      static $() {
        return ["InferenceLineageTagsInfo|1 tags #0*", a0t];
      }
    }
    class a0t extends O1t {
      constructor(t) {
        super(), this.messageIndex = 0, this.tag = "", this.reasoningTags = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new a0t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new a0t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new a0t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(a0t, t, r);
      }
      static $() {
        return ["InferenceLineageTag|1 message_index 5|2 tag 9|3 reasoning_tags 9*"];
      }
    }
    class u0t extends O1t {
      constructor(t) {
        super(), this.descriptions = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new u0t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new u0t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new u0t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(u0t, t, r);
      }
      static $() {
        return ["InferenceImageDescriptionsInfo|1 descriptions #0*", c0t];
      }
    }
    class c0t extends O1t {
      constructor(t) {
        super(), this.messageIndex = 0, this.partIndex = 0, this.description = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new c0t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new c0t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new c0t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(c0t, t, r);
      }
      static $() {
        return ["InferenceImageDescription|1 message_index 5|2 part_index 5|3 exp_content_index 5?|4 description 9"];
      }
    }
    class l0t extends O1t {
      constructor(t) {
        super(), this.text = "", this.isFinal = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new l0t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new l0t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new l0t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(l0t, t, r);
      }
      static $() {
        return ["InferenceTextStreamPart|1 text 9|2 is_final 8"];
      }
    }
    class m0t extends O1t {
      constructor(t) {
        super(), this.text = "", this.isFinal = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new m0t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new m0t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new m0t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(m0t, t, r);
      }
      static $() {
        return ["InferenceThinkingStreamPart|1 text 9|2 signature 9?|3 is_final 8|4 is_already_summarized 8?|5 model_name 9?|6 redacted_data 9?"];
      }
    }
    class d0t extends O1t {
      constructor(t) {
        super(), this.toolCallId = "", this.toolName = "", this.args = "", this.isComplete = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new d0t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new d0t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new d0t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(d0t, t, r);
      }
      static $() {
        return ["InferenceToolCallStreamPart|1 tool_call_id 9|2 tool_name 9|3 args 9|4 is_complete 8|5 tool_index 5?|6 call_signature 9?"];
      }
    }
    class f0t extends O1t {
      constructor(t) {
        super(), this.promptTokens = 0, this.completionTokens = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new f0t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new f0t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new f0t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(f0t, t, r);
      }
      static $() {
        return ["InferenceUsageInfo|1 prompt_tokens 5|2 completion_tokens 5|3 total_tokens 5?"];
      }
    }
    class p0t extends O1t {
      constructor(t) {
        super(), this.inputTokens = 0, this.outputTokens = 0, this.cacheReadTokens = 0, this.cacheWriteTokens = 0, this.maxTokens = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new p0t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new p0t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new p0t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(p0t, t, r);
      }
      static $() {
        return ["InferenceExtendedUsageInfo|1 input_tokens 5|2 output_tokens 5|3 cache_read_tokens 5|4 cache_write_tokens 5|5 max_tokens 5|6 reasoning_tokens 5?"];
      }
    }
    class h0t extends O1t {
      constructor(t) {
        super(), this.id = "", this.model = "", this.createdAt = a.protoInt64.zero, this.messages = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new h0t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new h0t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new h0t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(h0t, t, r);
      }
      static $() {
        return ["InferenceResponseInfo|1 id 9|2 model 9|3 created_at 3|4 messages #0*|5 error_message 9?|6 inference_extra_data #1?|7 supports_self_summary 8?|8 early_compaction_context_token_threshold 5?|9 self_summary_flavor 9?", g0t, w0t];
      }
    }
    class g0t extends O1t {
      constructor(t) {
        super(), this.id = "", this.role = $1t.UNSPECIFIED, this.toolCalls = [], this.reasoningParts = [], this.assistantPartOrder = [], this.assistantTextParts = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new g0t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new g0t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new g0t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(g0t, t, r);
      }
      static $() {
        return ["InferenceResponseMessage|1 id 9|2 role #0|3 content 9?|4 tool_calls #1*|5 tool_result #2?|6 reasoning_parts #3*|7 model_provider_message_id 9?|8 openai_phase 9?|9 openai_phase_null 8?|10 assistant_part_order #4*|11 assistant_text_parts 9*|12 anthropic_native_content 9?|13 lineage_tag 9?", $1t, t0t, _0t, H1t, M1t];
      }
    }
    class _0t extends O1t {
      constructor(t) {
        super(), this.parts = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _0t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _0t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _0t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_0t, t, r);
      }
      static $() {
        return ["InferenceToolResultContent|1 parts #0*", y0t];
      }
    }
    class y0t extends O1t {
      constructor(t) {
        super(), this.toolCallId = "", this.toolName = "", this.isError = !1, this.experimentalContent = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new y0t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new y0t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new y0t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(y0t, t, r);
      }
      static $() {
        return ["InferenceToolResultPart|1 tool_call_id 9|2 tool_name 9|3 result #0|4 is_error 8|5 experimental_content #1*|6 provider_options #2?|7 cursor_tool_call_is_error 8?", a.Value, Q1t, k0t];
      }
    }
    class w0t extends O1t {
      constructor(t) {
        super(), this.tokenLogprobs = [], this.tokenIds = [], this.promptTokenIds = [], this.extraTokens = [], this.extraLogprobs = [], this.routingMatrix = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new w0t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new w0t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new w0t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(w0t, t, r);
      }
      static $() {
        return ["InferenceExtraData|1 token_logprobs #0*|2 token_ids #1*|3 prompt_token_ids #1*|4 extra_tokens #1*|5 extra_logprobs #0*|6 routing_matrix #2*", J0t, S0t, B0t];
      }
    }
    class J0t extends O1t {
      constructor(t) {
        super(), this.values = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new J0t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new J0t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new J0t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(J0t, t, r);
      }
      static $() {
        return ["InferenceTokenLogprobs|1 values 1*"];
      }
    }
    class S0t extends O1t {
      constructor(t) {
        super(), this.values = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new S0t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new S0t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new S0t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(S0t, t, r);
      }
      static $() {
        return ["InferenceTokenIds|1 values 3*"];
      }
    }
    class B0t extends O1t {
      constructor(t) {
        super(), this.values = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new B0t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new B0t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new B0t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(B0t, t, r);
      }
      static $() {
        return ["InferenceRoutingRow|1 values 9*"];
      }
    }
    class q0t extends O1t {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new q0t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new q0t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new q0t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(q0t, t, r);
      }
      static $() {
        return ["InferenceProviderMetadataInfo|1 metadata #0", a.Struct];
      }
    }
    class b0t extends O1t {
      constructor(t) {
        super(), this.invocationId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new b0t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new b0t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new b0t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(b0t, t, r);
      }
      static $() {
        return ["InferenceInvocationIdInfo|1 invocation_id 9"];
      }
    }
    class v0t extends O1t {
      constructor(t) {
        super(), this.message = "", this.code = "", this.isInputTokenLimitError = !1, this.isOutputTokenLimitError = !1, this.errorType = D1t.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new v0t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new v0t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new v0t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(v0t, t, r);
      }
      static $() {
        return ["InferenceStreamError|1 message 9|2 code 9|3 is_input_token_limit_error 8|4 is_output_token_limit_error 8|5 error_type #0", D1t];
      }
    }
    class k0t extends O1t {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new k0t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new k0t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new k0t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(k0t, t, r);
      }
      static $() {
        return ["InferenceProviderOptions|1 anthropic #0?|2 cursor #1?", I0t, P0t];
      }
    }
    class P0t extends O1t {
      constructor(t) {
        super(), this.imageDescriptions = {}, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new P0t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new P0t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new P0t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(P0t, t, r);
      }
      static $() {
        return ["InferenceCursorOptions|1 image_description 9?|2 image_descriptions 5,9|3 image_content_sha256 9?"];
      }
    }
    class I0t extends O1t {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new I0t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new I0t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new I0t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(I0t, t, r);
      }
      static $() {
        return ["InferenceAnthropicOptions|1 cache_control #0?", T0t];
      }
    }
    class T0t extends O1t {
      constructor(t) {
        super(), this.type = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new T0t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new T0t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new T0t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(T0t, t, r);
      }
      static $() {
        return ["InferenceCacheControl|1 type 9"];
      }
    }
    class x0t extends O1t {
      constructor(t) {
        super(), this.requestId = "", this.replyingToRequestId = "", this.messages = [], this.messageRequestIds = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new x0t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new x0t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new x0t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(x0t, t, r);
      }
      static $() {
        return ["AgentFollowupCategorizationRequest|1 request_id 9|2 replying_to_request_id 9|3 messages #0*|4 conversation_id 9?|5 agent_mode 9?|6 model_name 9?|7 served_model_name 9?|8 turn_agent_mode 9?|9 message_request_ids 9*", V1t];
      }
    }
    class E0t extends O1t {
      constructor(t) {
        super(), this.requestId = "", this.messages = [], this.externalSends = [], this.parentMessages = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new E0t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new E0t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new E0t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(E0t, t, r);
      }
      static $() {
        return ["AgentPostTurnLabelingRequest|1 request_id 9|2 messages #0*|3 conversation_id 9?|4 agent_mode 9?|5 model_name 9?|6 external_sends #1*|7 external_send_only 8?|8 request_source 9?|9 is_subagent 8?|10 parent_messages #0*|11 external_send_reported 8?|12 turn_agent_mode 9?", V1t, R0t];
      }
    }
    class R0t extends O1t {
      constructor(t) {
        super(), this.toolCallId = "", this.toolName = "", this.connector = "", this.humanApprovedCard = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new R0t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new R0t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new R0t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(R0t, t, r);
      }
      static $() {
        return ["AgentPostTurnExternalSend|1 tool_call_id 9|2 tool_name 9|3 connector 9|4 human_approved_card 8"];
      }
    }
    class C0t extends O1t {
      constructor(t) {
        super(), this.message = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new C0t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new C0t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new C0t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(C0t, t, r);
      }
      static $() {
        return ["RunInferenceClientMessage|1 run_request #0 message|2 invoke_model #1 message|3 cancel_invocation #2 message|4 finish_run #3 message|5 client_heartbeat #4 message|6 agent_event #5 message|7 run_request_log #6 message|9 resolve_subagent_models #7 message", M0t, G0t, j0t, V0t, U0t, N0t, A0t, O0t];
      }
    }
    class U0t extends O1t {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new U0t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new U0t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new U0t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(U0t, t, r);
      }
      static $() {
        return ["RunInferenceClientHeartbeat"];
      }
    }
    class A0t extends O1t {
      constructor(t) {
        super(), this.agentRunRequest = new Uint8Array(0), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new A0t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new A0t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new A0t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(A0t, t, r);
      }
      static $() {
        return ["RunInferenceRunRequestLog|1 agent_run_request 12"];
      }
    }
    class O0t extends O1t {
      constructor(t) {
        super(), this.resolutionId = "", this.requestedModels = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new O0t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new O0t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new O0t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(O0t, t, r);
      }
      static $() {
        return ["RunInferenceResolveSubagentModels|1 resolution_id 9|2 requested_models 9*"];
      }
    }
    class N0t extends O1t {
      constructor(t) {
        super(), this.methodName = "", this.optionsJson = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new N0t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new N0t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new N0t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(N0t, t, r);
      }
      static $() {
        return ["RunInferenceAgentEvent|1 method_name 9|2 options_json 9|3 client_reported_at_ms 3?"];
      }
    }