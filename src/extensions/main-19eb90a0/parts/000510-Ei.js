class Ei extends H {
        constructor(e) {
          super(), this.promptType = Ci.UNSPECIFIED, this.query = "", this.bucketId = "", this.queryStrategy = "", this.tokenLimit = 0, this.rerankingStrategy = Ti.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ei().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ei().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ei().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ei, e, t);
        }
        static $() {
          return ["GetEvaluationPromptRequest|1 prompt_type #0|2 current_file #1|3 query 9|4 bucket_id 9|5 query_strategy 9|6 token_limit 5|7 reranking_strategy #2", Ci, i.qW, Ti];
        }
      }
      var Ci = (0, v.QT)(n.proto3, z, "GetEvaluationPromptRequest.EvaluationPromptType", [[0, "UNSPECIFIED"], [1, "GENERATE"], [2, "CHAT"]], 1),
        Ti = (0, v.QT)(n.proto3, z, "GetEvaluationPromptRequest.RerankingStrategy", [[0, "UNSPECIFIED"], [1, "DISTANCE_ONLY"], [2, "GPT4_RELEVANCE"]], 1);
      class Pi extends H {
        constructor(e) {
          super(), this.prompt = "", this.tokenCount = 0, this.estimatedTokenCount = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Pi().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Pi().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Pi().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Pi, e, t);
        }
        static $() {
          return ["GetEvaluationPromptResponse|1 prompt 9|2 token_count 5|3 estimated_token_count 5"];
        }
      }
      class Ai extends H {
        constructor(e) {
          super(), this.conversation = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ai().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ai().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ai().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ai, e, t);
        }
        static $() {
          return ["GetChatTitleRequest|2 conversation #0*", s.hS];
        }
      }
      class Ji extends H {
        constructor(e) {
          super(), this.title = "", n.proto3.util.initPartial(e, this);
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
          return ["GetChatTitleResponse|1 title 9"];
        }
      }
      class Ri extends H {
        constructor(e) {
          super(), this.serverStartTime = 0, this.serverFirstTokenTime = 0, this.serverRequestSentTime = 0, this.serverEndTime = 0, n.proto3.util.initPartial(e, this);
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
          return ["ServerTimingInfo|1 server_start_time 1|2 server_first_token_time 1|3 server_request_sent_time 1|4 server_end_time 1"];
        }
      }
      class Bi extends H {
        constructor(e) {
          super(), this.text = "", n.proto3.util.initPartial(e, this);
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
          return ["StreamChatResponse|1 text 9|22 server_bubble_id 9?|2 debugging_only_chat_prompt 9?|3 debugging_only_token_count 5?|4 document_citation #0|5 filled_prompt 9?|6 is_big_file 8?|7 intermediate_text 9?|10 is_using_slow_request 8?|8 chunk_identity #1?|9 docs_reference #2?|11 web_citation #3?|12 status_updates #4?|13 timing_info #5?|14 symbol_link #6?|15 file_link #7?|16 conversation_summary #8?|17 service_status_update #9?|18 used_code #10?|26 stop_using_dsv3_agentic_model 8?|27 usage_uuid 9?", s.cf, qi, s.TS, s.O0, s.XE, Ri, s.Bo, s.Bh, s.KR, s.D8, Mi];
        }
      }
      class Mi extends H {
        constructor(e) {
          super(), this.codeResults = [], n.proto3.util.initPartial(e, this);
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
          return ["StreamChatResponse.UsedCode|1 code_results #0*", h.PT];
        }
      }
      class qi extends H {
        constructor(e) {
          super(), this.fileName = "", this.startLine = 0, this.endLine = 0, this.text = "", this.chunkType = s.O9.UNSPECIFIED, n.proto3.util.initPartial(e, this);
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
          return ["StreamChatResponse.ChunkIdentity|1 file_name 9|2 start_line 5|3 end_line 5|4 text 9|5 chunk_type #0", s.O9];
        }
      }
      class Oi extends H {
        constructor(e) {
          super(), this.didWarmCache = !1, n.proto3.util.initPartial(e, this);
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
          return ["WarmComposerCacheResponse|1 did_warm_cache 8"];
        }
      }
      class Di extends H {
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
          return ["WarmChatCacheRequest|1 request #0", Vo];
        }
      }
      class Ni extends H {
        constructor(e) {
          super(), this.didWarmCache = !1, n.proto3.util.initPartial(e, this);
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
          return ["WarmChatCacheResponse|1 did_warm_cache 8"];
        }
      }
      class Ui extends H {
        constructor(e) {
          super(), this.startLine = 0, this.lines = [], n.proto3.util.initPartial(e, this);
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
          return ["SurroundingLines|1 start_line 5|2 lines 9*"];
        }
      }
      class Fi extends H {
        constructor(e) {
          super(), this.suggestionsFromEditor = [], n.proto3.util.initPartial(e, this);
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
          return ["GetCompletionRequest|1 file_identifier #0|2 cursor_position #1|3 surrounding_lines #2|4 explicit_context #3|5 suggestions_from_editor 9*", Li, i.Yd, Ui, i.Y1];
        }
      }
      class $i extends H {
        constructor(e) {
          super(), this.completion = "", this.score = 0, n.proto3.util.initPartial(e, this);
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
          return ["GetCompletionResponse|1 completion 9|2 score 2|3 debugging_only_completion_prompt 9?"];
        }
      }
      class Li extends H {
        constructor(e) {
          super(), this.projectUuid = "", this.relativePath = "", n.proto3.util.initPartial(e, this);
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
          return ["UniqueFileIdentifier|1 project_uuid 9|2 relative_path 9|3 language_id 9?"];
        }
      }
      class ji extends H {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["GetUserInfoRequest"];
        }
      }
      class Gi extends H {
        constructor(e) {
          super(), this.gpt4Requests = 0, this.gpt4MaxRequests = 0, n.proto3.util.initPartial(e, this);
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
          return ["UsageData|2 gpt4_requests 5|3 gpt4_max_requests 5"];
        }
      }
      class zi extends H {
        constructor(e) {
          super(), this.userId = "", this.jupyterToken = "", n.proto3.util.initPartial(e, this);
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
          return ["GetUserInfoResponse|1 user_id 9|2 jupyter_token 9|3 usage #0", Gi];
        }
      }
      class Hi extends H {
        constructor(e) {
          super(), this.generationUuid = "", this.completion = "", n.proto3.util.initPartial(e, this);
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
          return ["DoThisForMeCheckRequest|1 generation_uuid 9|2 completion 9"];
        }
      }
      class Wi extends H {
        constructor(e) {
          super(), this.action = {
            case: void 0
          }, this.reasoning = "", n.proto3.util.initPartial(e, this);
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
          return ["DoThisForMeCheckResponse|1 skip_action #0 action|2 edit_action #1 action|3 create_action #2 action|4 run_action #3 action|5 reasoning 9", Ki, Vi, Yi, Zi];
        }
      }
      class Ki extends H {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["DoThisForMeCheckResponse.SkipAction"];
        }
      }
      class Vi extends H {
        constructor(e) {
          super(), this.relativeWorkspacePath = "", n.proto3.util.initPartial(e, this);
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
          return ["DoThisForMeCheckResponse.EditAction|1 relative_workspace_path 9"];
        }
      }
      class Yi extends H {
        constructor(e) {
          super(), this.relativeWorkspacePath = "", n.proto3.util.initPartial(e, this);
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
          return ["DoThisForMeCheckResponse.CreateAction|1 relative_workspace_path 9"];
        }
      }
      class Zi extends H {
        constructor(e) {
          super(), this.command = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Zi().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Zi().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Zi().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Zi, e, t);
        }
        static $() {
          return ["DoThisForMeCheckResponse.RunAction|1 command 9"];
        }
      }
      class Qi extends H {
        constructor(e) {
          super(), this.generationUuid = "", this.completion = "", n.proto3.util.initPartial(e, this);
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
          return ["DoThisForMeRequest|1 generation_uuid 9|2 completion 9|3 action #0", Wi];
        }
      }
      class Xi extends H {
        constructor(e) {
          super(), this.event = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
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
          return ["DoThisForMeResponse|1 update_status #0 event", ea];
        }
      }
      class ea extends H {
        constructor(e) {
          super(), this.status = "", n.proto3.util.initPartial(e, this);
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
          return ["DoThisForMeResponse.UpdateStatus|1 status 9"];
        }
      }
      class ta extends H {
        constructor(e) {
          super(), this.response = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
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
          return ["DoThisForMeResponseWrapped|1 real_response #0 response|2 background_task_uuid 9 response", Xi];
        }
      }
      class ra extends H {
        constructor(e) {
          super(), this.toolformerSessionId = "", n.proto3.util.initPartial(e, this);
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
          return ["StreamChatToolformerContinueRequest|1 toolformer_session_id 9|2 tool_result #0", o.I8K];
        }
      }
      class na extends H {
        constructor(e) {
          super(), this.responseType = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new na().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new na().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new na().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(na, e, t);
        }
        static $() {
          return ["StreamChatToolformerResponse|1 toolformer_session_id 9?|2 output #0 response_type|3 tool_action #1 response_type|4 thought #2 response_type", sa, ia, oa];
        }
      }
      class sa extends H {
        constructor(e) {
          super(), this.text = "", n.proto3.util.initPartial(e, this);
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
          return ["StreamChatToolformerResponse.Output|1 text 9"];
        }
      }
      class oa extends H {
        constructor(e) {
          super(), this.text = "", n.proto3.util.initPartial(e, this);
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
          return ["StreamChatToolformerResponse.Thought|1 text 9"];
        }
      }
      class ia extends H {
        constructor(e) {
          super(), this.userFacingText = "", this.rawModelOutput = "", this.moreToCome = !1, n.proto3.util.initPartial(e, this);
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
          return ["StreamChatToolformerResponse.ToolAction|1 user_facing_text 9|3 raw_model_output 9|2 tool_call #0|4 more_to_come 8", o.Dm_];
        }
      }
      class aa extends H {
        constructor(e) {
          super(), this.text = "", this.attachedCodeChunks = [], this.repositories = [], n.proto3.util.initPartial(e, this);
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
          return ["TaskInstruction|1 text 9|2 attached_code_chunks #0*|3 current_file #1|4 repositories #2*|5 explicit_context #3", ca, i.qW, h.bn, i.Y1];
        }
      }
      class ca extends H {
        constructor(e) {
          super(), this.relativeWorkspacePath = "", this.startLineNumber = 0, this.lines = [], n.proto3.util.initPartial(e, this);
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
          return ["TaskInstruction.CodeChunk|1 relative_workspace_path 9|2 start_line_number 5|3 lines 9*"];
        }
      }
      class la extends H {
        constructor(e) {
          super(), this.text = "", this.attachedCodeChunks = [], n.proto3.util.initPartial(e, this);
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
          return ["TaskUserMessage|1 text 9|2 attached_code_chunks #0*", ua];
        }
      }
      class ua extends H {
        constructor(e) {
          super(), this.relativeWorkspacePath = "", this.startLineNumber = 0, this.lines = [], n.proto3.util.initPartial(e, this);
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
          return ["TaskUserMessage.CodeChunk|1 relative_workspace_path 9|2 start_line_number 5|3 lines 9*"];
        }
      }
      class da extends H {
        constructor(e) {
          super(), this.thought = "", this.automated = !1, n.proto3.util.initPartial(e, this);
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
          return ["PushAiThoughtRequest|1 thought 9|2 cmd_k_debug_info #0|3 automated 8|4 metadata #1?", i.n6, pa];
        }
      }
      class pa extends H {
        constructor(e) {
          super(), this.event = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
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
          return ["PushAiThoughtRequest.Metadata|1 accepted_hallucinated_function_event #0 event", ma];
        }
      }
      class ma extends H {
        constructor(e) {
          super(), this.implementationUuid = "", this.hallucinatedFunctionUuid = "", this.implementation = "", this.source = "", this.implementationReqid = "", this.planReqid = "", this.reflectionReqid = "", n.proto3.util.initPartial(e, this);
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
          return ["PushAiThoughtRequest.Metadata.AcceptedHallucinatedFunctionEvent|1 implementation_uuid 9|2 hallucinated_function_uuid 9|3 implementation 9|4 source 9|5 implementation_reqid 9|6 plan_reqid 9|7 reflection_reqid 9"];
        }
      }
      class ha extends H {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["PushAiThoughtResponse"];
        }
      }
      class fa extends H {
        constructor(e) {
          super(), this.modelOutput = "", n.proto3.util.initPartial(e, this);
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
          return ["CheckDoableAsTaskRequest|1 model_output 9|2 model_details #0", i.Gm];
        }
      }
      class ga extends H {
        constructor(e) {
          super(), this.doableAsTask = !1, n.proto3.util.initPartial(e, this);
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
          return ["CheckDoableAsTaskResponse|1 doable_as_task 8"];
        }
      }
      class ya extends H {
        constructor(e) {
          super(), this.debuggingOnlyLiveMode = !1, n.proto3.util.initPartial(e, this);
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
          return ["InterfaceAgentInitRequest|1 model_details #0|2 debugging_only_live_mode 8|3 interface_agent_client_state #1", i.Gm, $];
        }
      }
      class wa extends H {
        constructor(e) {
          super(), this.taskUuid = "", this.humanReadableTitle = "", n.proto3.util.initPartial(e, this);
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
          return ["InterfaceAgentInitResponse|1 task_uuid 9|2 human_readable_title 9"];
        }
      }
      class va extends H {
        constructor(e) {
          super(), this.taskUuid = "", n.proto3.util.initPartial(e, this);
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
          return ["StreamInterfaceAgentStatusRequest|1 task_uuid 9"];
        }
      }
      class _a extends H {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["StreamInterfaceAgentStatusResponse|1 status #0", L];
        }
      }
      class ba extends H {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["TaskGetInterfaceAgentStatusRequest|1 interface_agent_client_state #0", $];
        }
      }
      class Sa extends H {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["TaskGetInterfaceAgentStatusResponse|1 status #0", L];
        }
      }
      class ka extends H {
        constructor(e) {
          super(), this.response = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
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
          return ["TaskGetInterfaceAgentStatusResponseWrapped|1 real_response #0 response|2 background_task_uuid 9 response", Sa];
        }
      }
      class Ia extends H {
        constructor(e) {
          super(), this.debuggingOnlyLiveMode = !1, n.proto3.util.initPartial(e, this);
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
          return ["TaskInitRequest|1 instruction #0|2 model_details #1|3 debugging_only_live_mode 8|4 engine_id 9?", aa, i.Gm];
        }
      }
      class xa extends H {
        constructor(e) {
          super(), this.taskUuid = "", this.humanReadableTitle = "", n.proto3.util.initPartial(e, this);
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
          return ["TaskInitResponse|1 task_uuid 9|2 human_readable_title 9"];
        }
      }
      class Ea extends H {
        constructor(e) {
          super(), this.taskUuid = "", this.startSequenceNumber = 0, n.proto3.util.initPartial(e, this);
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
          return ["TaskStreamLogRequest|1 task_uuid 9|2 start_sequence_number 5"];
        }
      }
      class Ca extends H {
        constructor(e) {
          super(), this.text = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ca().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ca().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ca().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ca, e, t);
        }
        static $() {
          return ["TaskLogOutput|1 text 9"];
        }
      }
      class Ta extends H {
        constructor(e) {
          super(), this.userFacingText = "", this.rawModelOutput = "", n.proto3.util.initPartial(e, this);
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
          return ["TaskLogToolAction|1 user_facing_text 9|3 raw_model_output 9|2 tool_call #0", o.Dm_];
        }
      }