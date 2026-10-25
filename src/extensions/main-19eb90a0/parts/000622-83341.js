83341(e, t, r) {
      "use strict";

      r.d(t, {
        i9: () => l
      });
      var n = r(13342),
        s = r(8592);
      class o extends s.HL {
        static get runtime() {
          return (0, s.kU)(this, "runtime", n.proto3);
        }
        static $p() {
          return "aiserver.v1.";
        }
      }
      class i extends o {
        constructor(e) {
          super(), this.line = 0, this.character = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new i().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new i().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new i().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(i, e, t);
        }
        static $() {
          return ["LspSubgraphPosition|1 line 5|2 character 5"];
        }
      }
      class a extends o {
        constructor(e) {
          super(), this.startLine = 0, this.startCharacter = 0, this.endLine = 0, this.endCharacter = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new a().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new a().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new a().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(a, e, t);
        }
        static $() {
          return ["LspSubgraphRange|1 start_line 5|2 start_character 5|3 end_line 5|4 end_character 5"];
        }
      }
      class c extends o {
        constructor(e) {
          super(), this.type = "", this.content = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new c().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new c().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new c().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(c, e, t);
        }
        static $() {
          return ["LspSubgraphContextItem|1 uri 9?|2 type 9|3 content 9|4 range #0?", a];
        }
      }
      class l extends o {
        constructor(e) {
          super(), this.uri = "", this.symbolName = "", this.positions = [], this.contextItems = [], this.score = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new l().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new l().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new l().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(l, e, t);
        }
        static $() {
          return ["LspSubgraphFullContext|1 uri 9|2 symbol_name 9|3 positions #0*|4 context_items #1*|5 score 2", i, c];
        }
      }
    },
    24513(e, t, r) {
      "use strict";

      r.d(t, {
        Im: () => a,
        rD: () => i
      });
      var n = r(13342),
        s = r(8592);
      class o extends s.HL {
        static get runtime() {
          return (0, s.kU)(this, "runtime", n.proto3);
        }
        static $p() {
          return "aiserver.v1.";
        }
      }
      class i extends o {
        constructor(e) {
          super(), this.clientId = "", this.redirectUris = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new i().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new i().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new i().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(i, e, t);
        }
        static $() {
          return ["McpOAuthStoredData|1 refresh_token 9?|2 client_id 9|3 client_secret 9?|4 redirect_uris 9*|5 access_token 9?"];
        }
      }
      class a extends o {
        constructor(e) {
          super(), this.clientId = "", this.redirectUris = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new a().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new a().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new a().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(a, e, t);
        }
        static $() {
          return ["McpOAuthStoredClientInfo|1 client_id 9|2 client_secret 9?|3 redirect_uris 9*"];
        }
      }
    },
    5289(e, t, r) {
      "use strict";

      r.d(t, {
        Y: () => s
      });
      var n = r(13342);
      var s = (0, r(8592).QT)(n.proto3, "aiserver.v1.", "PrivacyMode", [[0, "UNSPECIFIED"], [1, "NO_STORAGE"], [2, "NO_TRAINING"], [3, "USAGE_DATA_TRAINING_ALLOWED"], [4, "USAGE_CODEBASE_TRAINING_ALLOWED"]], 1);
    },
    5326(e, t, r) {
      "use strict";

      var n = r(45904),
        s = r(13342);
      const o = {
        typeName: "aiserver.v1.PrivateInferenceService",
        methods: {
          admitRun: {
            name: "AdmitRun",
            I: n.u,
            O: n.a4,
            kind: s.MethodKind.Unary
          },
          reportUsage: {
            name: "ReportUsage",
            I: n.Ln,
            O: n.L0,
            kind: s.MethodKind.Unary
          }
        }
      };
      r.d(t, ["q", 0, o]);
    },
    45904(e, t, r) {
      "use strict";

      r.d(t, {
        L0: () => m,
        Ln: () => d,
        Ts: () => c,
        YN: () => p,
        a4: () => u,
        ah: () => b,
        f$: () => f,
        kF: () => v,
        pH: () => _,
        u: () => l,
        u0: () => h
      });
      var n = r(13342),
        s = r(8844),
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
      var c = (0, o.QT)(n.proto3, i, "PrivateInferenceInvocationStatus", [[0, "UNSPECIFIED"], [1, "SUCCESS"], [2, "ABORTED"], [3, "ERRORED"]], 1);
      class l extends a {
        constructor(e) {
          super(), this.modelName = "", this.conversationId = "", this.clientTurnId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new l().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new l().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new l().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(l, e, t);
        }
        static $() {
          return ["AdmitRunRequest|1 model_name 9|2 conversation_id 9|3 client_turn_id 9|4 prompt_model_name 9?|5 prompt_model #0?", s.RK];
        }
      }
      class u extends a {
        constructor(e) {
          super(), this.usageUuid = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new u().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new u().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new u().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(u, e, t);
        }
        static $() {
          return ["AdmitRunResponse|1 usage_uuid 9|2 prompt_model_metadata #0", s.Fw];
        }
      }
      class d extends a {
        constructor(e) {
          super(), this.invocations = [], this.turns = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new d().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new d().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new d().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(d, e, t);
        }
        static $() {
          return ["ReportPrivateInferenceUsageRequest|1 invocations #0*|2 turns #1*", h, p];
        }
      }
      class p extends a {
        constructor(e) {
          super(), this.usageUuid = "", this.invocationCount = 0, this.modelOutputDelivered = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new p().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new p().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new p().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(p, e, t);
        }
        static $() {
          return ["PrivateInferenceTurnOutcome|1 usage_uuid 9|2 finished_at #0|3 invocation_count 5|4 model_output_delivered 8", n.Timestamp];
        }
      }
      class m extends a {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new m().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new m().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new m().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(m, e, t);
        }
        static $() {
          return ["ReportPrivateInferenceUsageResponse"];
        }
      }
      class h extends a {
        constructor(e) {
          super(), this.usageUuid = "", this.invocationId = "", this.modelId = "", this.status = c.UNSPECIFIED, this.usage = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new h().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new h().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new h().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(h, e, t);
        }
        static $() {
          return ["PrivateInferenceInvocationUsage|1 usage_uuid 9|2 invocation_id 9|3 model_id 9|4 observed_at #0|5 status #1|6 inference_reason 9?|7 header_usage #2|10 openai_chat_completions #3 usage|11 openai_responses #4 usage|12 anthropic_messages #5 usage|13 bedrock_converse #6 usage", n.Timestamp, c, f, g, v, S, E];
        }
      }
      class f extends a {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["PrivateInferenceHeaderUsage|1 prompt_tokens 5?|2 cached_prompt_tokens 5?"];
        }
      }
      class g extends a {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["OpenAIChatCompletionsUsage|1 prompt_tokens 5?|2 completion_tokens 5?|3 prompt_tokens_details #0|4 completion_tokens_details #1|5 input_tokens 5?|6 output_tokens 5?|7 cache_read_input_tokens 5?|8 cache_creation_input_tokens 5?", y, w];
        }
      }
      class y extends a {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["OpenAIPromptTokensDetails|1 cached_tokens 5?|2 cache_write_tokens 5?"];
        }
      }
      class w extends a {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["OpenAICompletionTokensDetails|1 reasoning_tokens 5?"];
        }
      }
      class v extends a {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["OpenAIResponsesUsage|1 input_tokens 5?|2 output_tokens 5?|3 input_tokens_details #0|4 output_tokens_details #1", _, b];
        }
      }
      class _ extends a {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["OpenAIInputTokensDetails|1 cached_tokens 5?|2 cache_write_tokens 5?"];
        }
      }
      class b extends a {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["OpenAIOutputTokensDetails|1 reasoning_tokens 5?"];
        }
      }
      class S extends a {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["AnthropicMessagesUsage|1 initial #0|2 final #0", k];
        }
      }
      class k extends a {
        constructor(e) {
          super(), this.iterations = [], n.proto3.util.initPartial(e, this);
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
          return ["AnthropicUsage|1 input_tokens 5?|2 output_tokens 5?|3 cache_creation_input_tokens 5?|4 cache_read_input_tokens 5?|5 iterations #0*|6 cache_creation #1", I, x];
        }
      }
      class I extends a {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["AnthropicUsageIteration|1 type 9?|2 model 9?|3 input_tokens 5?|4 output_tokens 5?|5 cache_creation_input_tokens 5?|6 cache_read_input_tokens 5?|7 cache_creation #0", x];
        }
      }
      class x extends a {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["AnthropicCacheCreationUsage|1 ephemeral_5m_input_tokens 5?|2 ephemeral_1h_input_tokens 5?"];
        }
      }
      class E extends a {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["BedrockConverseUsage|1 input_tokens 5?|2 output_tokens 5?|3 cache_read_input_tokens 5?|4 cache_write_input_tokens 5?"];
        }
      }
    },
    60829(e, t, r) {
      "use strict";

      r.d(t, {
        WH: () => c,
        WJ: () => a,
        WN: () => i
      });
      var n = r(13342),
        s = r(8592);
      class o extends s.HL {
        static get runtime() {
          return (0, s.kU)(this, "runtime", n.proto3);
        }
        static $p() {
          return "aiserver.v1.";
        }
      }
      class i extends o {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new i().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new i().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new i().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(i, e, t);
        }
        static $() {
          return ["RemoteControlV2AdminSettings|1 enabled 8?|2 automatic_registration_enabled 8?"];
        }
      }
      class a extends o {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new a().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new a().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new a().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(a, e, t);
        }
        static $() {
          return ["RemoteControlV2Policy|1 enabled 8?|2 automatic_registration_enabled 8?|3 available 8?|4 automatic_registration_released 8?|5 remote_control_denying_org_name 9?|6 automatic_registration_denying_org_name 9?"];
        }
      }
      class c extends o {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new c().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new c().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new c().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(c, e, t);
        }
        static $() {
          return ["RemoteControlV2UserSettings|2 automatic_registration_enabled 8?"];
        }
      }
    },
    76263(e, t, r) {
      "use strict";

      var n = r(81563),
        s = r(13342);
      const o = {
          typeName: "aiserver.v1.RepositoryService",
          methods: {
            fastRepoInitHandshake: {
              name: "FastRepoInitHandshake",
              I: n.v0,
              O: n.rL,
              kind: s.MethodKind.Unary
            },
            syncMerkleSubtree: {
              name: "SyncMerkleSubtree",
              I: n.jw,
              O: n.fh,
              kind: s.MethodKind.Unary
            },
            fastUpdateFile: {
              name: "FastUpdateFile",
              I: n.Ri,
              O: n.DS,
              kind: s.MethodKind.Unary
            },
            searchRepositoryV2: {
              name: "SearchRepositoryV2",
              I: n.W$,
              O: n.AY,
              kind: s.MethodKind.Unary
            },
            removeRepositoryV2: {
              name: "RemoveRepositoryV2",
              I: n.A_,
              O: n.A8,
              kind: s.MethodKind.Unary
            },
            fastRepoInitHandshakeV2: {
              name: "FastRepoInitHandshakeV2",
              I: n.lp,
              O: n.do,
              kind: s.MethodKind.Unary
            },
            syncMerkleSubtreeV2: {
              name: "SyncMerkleSubtreeV2",
              I: n.p5,
              O: n.B6,
              kind: s.MethodKind.Unary
            },
            fastUpdateFileV2: {
              name: "FastUpdateFileV2",
              I: n.fP,
              O: n.XM,
              kind: s.MethodKind.Unary
            },
            fastRepoSyncComplete: {
              name: "FastRepoSyncComplete",
              I: n.Ss,
              O: n.qA,
              kind: s.MethodKind.Unary
            },
            semSearchFast: {
              name: "SemSearchFast",
              I: n.j1,
              O: n.jq,
              kind: s.MethodKind.ServerStreaming
            },
            semSearch: {
              name: "SemSearch",
              I: n.j1,
              O: n.jq,
              kind: s.MethodKind.ServerStreaming
            },
            ensureIndexCreated: {
              name: "EnsureIndexCreated",
              I: n.MD,
              O: n.qO,
              kind: s.MethodKind.Unary
            },
            getHighLevelFolderDescription: {
              name: "GetHighLevelFolderDescription",
              I: n.ic,
              O: n.eI,
              kind: s.MethodKind.Unary
            },
            getEmbeddings: {
              name: "GetEmbeddings",
              I: n.eh,
              O: n.i$,
              kind: s.MethodKind.Unary
            },
            getUploadLimits: {
              name: "GetUploadLimits",
              I: n.hZ,
              O: n.lm,
              kind: s.MethodKind.Unary
            },
            getNumFilesToSend: {
              name: "GetNumFilesToSend",
              I: n.Ad,
              O: n.iq,
              kind: s.MethodKind.Unary
            },
            getAvailableChunkingStrategies: {
              name: "GetAvailableChunkingStrategies",
              I: n.Lf,
              O: n.pD,
              kind: s.MethodKind.Unary
            },
            getLineNumberClassifications: {
              name: "GetLineNumberClassifications",
              I: n.GB,
              O: n.CR,
              kind: s.MethodKind.ServerStreaming
            },
            getCopyStatus: {
              name: "GetCopyStatus",
              I: n.BO,
              O: n.LO,
              kind: s.MethodKind.Unary
            }
          }
        },
        i = {
          typeName: "aiserver.v1.GitIndexService",
          methods: {
            repoHistoryInitHandshake: {
              name: "RepoHistoryInitHandshake",
              I: n.$C,
              O: n.P5,
              kind: s.MethodKind.Unary
            },
            repoHistorySyncOne: {
              name: "RepoHistorySyncOne",
              I: n.L7,
              O: n.Fp,
              kind: s.MethodKind.Unary
            },
            repoHistorySyncComplete: {
              name: "RepoHistorySyncComplete",
              I: n.YH,
              O: n.wj,
              kind: s.MethodKind.Unary
            },
            removeRepoHistory: {
              name: "RemoveRepoHistory",
              I: n.g$,
              O: n.yk,
              kind: s.MethodKind.Unary
            },
            searchPRHistory: {
              name: "SearchPRHistory",
              I: n.GX,
              O: n.m1,
              kind: s.MethodKind.Unary
            },
            getPRIndexingStatus: {
              name: "GetPRIndexingStatus",
              I: n.WS,
              O: n.em,
              kind: s.MethodKind.Unary
            }
          }
        };
      r.d(t, ["B", 0, o, "U", 0, i]);
    }