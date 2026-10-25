class An extends H {
        constructor(e) {
          super(), this.relativeWorkspacePath = "", this.reason = "", this.failed = !1, this.score = 0, this.stepIndex = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new An().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new An().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new An().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(An, e, t);
        }
        static $() {
          return ["TaskStreamChatContextResponse.RerankingFile|1 relative_workspace_path 9|2 range #0|3 reason 9|4 failed 8|5 score 2|6 step_index 5", i._u];
        }
      }
      class Jn extends H {
        constructor(e) {
          super(), this.title = "", this.index = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Jn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Jn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Jn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Jn, e, t);
        }
        static $() {
          return ["TaskStreamChatContextResponse.ReasoningStep|1 title 9|2 index 5"];
        }
      }
      class Rn extends H {
        constructor(e) {
          super(), this.markdownExplanation = "", this.stepIndex = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Rn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Rn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Rn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Rn, e, t);
        }
        static $() {
          return ["TaskStreamChatContextResponse.ReasoningSubstep|1 markdown_explanation 9|2 step_index 5"];
        }
      }
      class Bn extends H {
        constructor(e) {
          super(), this.response = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Bn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Bn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Bn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Bn, e, t);
        }
        static $() {
          return ["TaskStreamChatContextResponseWrapped|1 real_response #0 response|2 background_task_uuid 9 response", xn];
        }
      }
      class Mn extends H {
        constructor(e) {
          super(), this.conversation = [], this.repositories = [], this.codeBlocks = [], this.documentationIdentifiers = [], this.query = "", this.rerankResults = !1, this.contextResults = {
            case: void 0
          }, this.rerankResultsV2 = !1, this.conversationId = "", this.canHandleFilenamesAfterLanguageIds = !1, this.longContextMode = !1, this.isEval = !1, this.requestId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Mn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Mn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Mn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Mn, e, t);
        }
        static $() {
          return ["StreamChatContextRequest|1 current_file #0|2 conversation #1*|3 repositories #2*|4 explicit_context #3|5 workspace_root_path 9?|6 code_blocks #4*|7 model_details #5|8 documentation_identifiers 9*|9 query 9|10 code_context #6|11 rerank_results 8|12 file_search_results #7 context_results|13 code_search_results #8 context_results|14 linter_errors #9|15 is_bash 8?|16 rerank_results_v2 8|17 conversation_id 9|18 can_handle_filenames_after_language_ids 8|19 long_context_mode 8|20 is_eval 8|21 request_id 9|22 desired_max_tokens 5?|23 runnable_code_blocks 8?", i.qW, s.hS, h.bn, i.Y1, i.NG, i.Gm, qn, yn, wn, i.wZ];
        }
      }
      class qn extends H {
        constructor(e) {
          super(), this.chunks = [], this.scoredChunks = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new qn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new qn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new qn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(qn, e, t);
        }
        static $() {
          return ["StreamChatContextRequest.CodeContext|1 chunks #0*|2 scored_chunks #1*", i.NG, h.PT];
        }
      }
      class On extends H {
        constructor(e) {
          super(), this.text = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new On().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new On().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new On().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(On, e, t);
        }
        static $() {
          return ["StreamChatContextResponse|1 text 9|2 debugging_only_chat_prompt 9?|3 debugging_only_token_count 5?|4 document_citation #0|5 filled_prompt 9?|6 used_code #1|7 code_link #2|8 chunk_identity #3?|9 docs_reference #4?|10 symbol_link #5?|11 file_link #6?", s.cf, Dn, Nn, Un, s.TS, s.Bo, s.Bh];
        }
      }
      class Dn extends H {
        constructor(e) {
          super(), this.codeResults = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Dn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Dn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Dn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Dn, e, t);
        }
        static $() {
          return ["StreamChatContextResponse.UsedCode|1 code_results #0*", h.PT];
        }
      }
      class Nn extends H {
        constructor(e) {
          super(), this.relativeWorkspacePath = "", this.startLineNumber = 0, this.endLineNumber = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Nn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Nn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Nn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Nn, e, t);
        }
        static $() {
          return ["StreamChatContextResponse.CodeLink|1 relative_workspace_path 9|2 start_line_number 5|3 end_line_number 5"];
        }
      }
      class Un extends H {
        constructor(e) {
          super(), this.fileName = "", this.startLine = 0, this.endLine = 0, this.text = "", this.chunkType = s.O9.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Un().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Un().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Un().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Un, e, t);
        }
        static $() {
          return ["StreamChatContextResponse.ChunkIdentity|1 file_name 9|2 start_line 5|3 end_line 5|4 text 9|5 chunk_type #0", s.O9];
        }
      }
      class Fn extends H {
        constructor(e) {
          super(), this.conversation = [], this.rerankResults = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Fn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Fn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Fn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Fn, e, t);
        }
        static $() {
          return ["StreamChatDeepContextRequest|1 conversation #0*|2 explicit_context #1|3 model_details #2|4 context_results #3|5 rerank_results 8", s.hS, i.Y1, i.Gm, h.bD];
        }
      }
      class $n extends H {
        constructor(e) {
          super(), this.text = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $n().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $n().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $n().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($n, e, t);
        }
        static $() {
          return ["StreamChatDeepContextResponse|1 text 9"];
        }
      }
      class Ln extends H {
        constructor(e) {
          super(), this.docIdentifier = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ln().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ln().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ln().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ln, e, t);
        }
        static $() {
          return ["DocumentationInfo|1 doc_identifier 9|2 metadata #0", f.KC];
        }
      }
      class jn extends H {
        constructor(e) {
          super(), this.partialDoc = {
            case: void 0
          }, this.additionalDocIdentifiers = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new jn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new jn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new jn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(jn, e, t);
        }
        static $() {
          return ["AvailableDocsRequest|1 partial_url 9 partial_doc|2 partial_doc_name 9 partial_doc|3 get_all 8 partial_doc|4 additional_doc_identifiers 9*"];
        }
      }
      class Gn extends H {
        constructor(e) {
          super(), this.docs = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Gn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Gn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Gn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Gn, e, t);
        }
        static $() {
          return ["AvailableDocsResponse|1 docs #0*", Ln];
        }
      }
      class zn extends H {
        constructor(e) {
          super(), this.searchTerm = "", this.modelId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new zn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new zn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new zn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(zn, e, t);
        }
        static $() {
          return ["RunWebSearchRequest|1 search_term 9|2 explanation 9?|3 model_id 9|4 snapshot_as_of 9?|5 call_signature 9?"];
        }
      }
      class Hn extends H {
        constructor(e) {
          super(), this.url = "", this.title = "", this.text = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Hn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Hn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Hn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Hn, e, t);
        }
        static $() {
          return ["WebSearchDocument|1 url 9|2 title 9|3 text 9"];
        }
      }
      class Wn extends H {
        constructor(e) {
          super(), this.documents = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Wn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Wn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Wn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Wn, e, t);
        }
        static $() {
          return ["RunWebSearchResponse|1 answer 9?|2 documents #0*", Hn];
        }
      }
      class Kn extends H {
        constructor(e) {
          super(), this.url = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Kn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Kn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Kn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Kn, e, t);
        }
        static $() {
          return ["RunWebFetchRequest|1 url 9|2 snapshot_as_of 9?|3 call_signature 9?"];
        }
      }
      class Vn extends H {
        constructor(e) {
          super(), this.content = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Vn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Vn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Vn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Vn, e, t);
        }
        static $() {
          return ["RunWebFetchSuccess|1 content 9"];
        }
      }
      class Yn extends H {
        constructor(e) {
          super(), this.error = "", this.isTimeout = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Yn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Yn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Yn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Yn, e, t);
        }
        static $() {
          return ["RunWebFetchError|1 error 9|2 is_timeout 8"];
        }
      }
      class Zn extends H {
        constructor(e) {
          super(), this.result = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Zn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Zn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Zn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Zn, e, t);
        }
        static $() {
          return ["RunWebFetchResponse|1 success #0 result|2 error #1 result", Vn, Yn];
        }
      }
      class Qn extends H {
        constructor(e) {
          super(), this.data = "", this.mimeType = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Qn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Qn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Qn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Qn, e, t);
        }
        static $() {
          return ["GenerateImageReferenceImage|1 data 9|2 mime_type 9"];
        }
      }
      class Xn extends H {
        constructor(e) {
          super(), this.description = "", this.referenceImages = [], this.modelId = "", this.maxMode = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Xn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Xn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Xn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Xn, e, t);
        }
        static $() {
          return ["RunGenerateImageRequest|1 description 9|2 reference_images #0*|3 model_id 9|4 max_mode 8|5 aspect_ratio 9?", Qn];
        }
      }
      class es extends H {
        constructor(e) {
          super(), this.imageData = "", this.mimeType = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new es().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new es().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new es().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(es, e, t);
        }
        static $() {
          return ["RunGenerateImageSuccess|1 image_data 9|2 mime_type 9"];
        }
      }
      class ts extends H {
        constructor(e) {
          super(), this.error = "", this.modelRestricted = !1, this.contentSafetyBlocked = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ts().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ts().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ts().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ts, e, t);
        }
        static $() {
          return ["RunGenerateImageError|1 error 9|2 model_restricted 8|3 provider_status_code 5?|4 content_safety_blocked 8"];
        }
      }
      class rs extends H {
        constructor(e) {
          super(), this.result = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new rs().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new rs().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new rs().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(rs, e, t);
        }
        static $() {
          return ["RunGenerateImageResponse|1 success #0 result|2 error #1 result", es, ts];
        }
      }
      class ns extends H {
        constructor(e) {
          super(), this.prompt = "", this.referenceImages = [], this.modelId = "", this.maxMode = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ns().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ns().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ns().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ns, e, t);
        }
        static $() {
          return ["RunGenerateVideoRequest|1 prompt 9|2 image #0|3 reference_images #0*|4 model_id 9|5 max_mode 8|6 duration_seconds 13?|7 aspect_ratio 9?|8 resolution 9?|9 last_frame #0", Qn];
        }
      }
      class ss extends H {
        constructor(e) {
          super(), this.videoData = "", this.mimeType = "", this.durationSeconds = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ss().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ss().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ss().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ss, e, t);
        }
        static $() {
          return ["RunGenerateVideoSuccess|1 video_data 9|2 mime_type 9|3 duration_seconds 13"];
        }
      }
      class os extends H {
        constructor(e) {
          super(), this.error = "", this.modelRestricted = !1, this.contentSafetyBlocked = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new os().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new os().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new os().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(os, e, t);
        }
        static $() {
          return ["RunGenerateVideoError|1 error 9|2 model_restricted 8|3 provider_status_code 5?|4 content_safety_blocked 8"];
        }
      }
      class is extends H {
        constructor(e) {
          super(), this.result = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new is().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new is().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new is().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(is, e, t);
        }
        static $() {
          return ["RunGenerateVideoResponse|1 success #0 result|2 error #1 result", ss, os];
        }
      }
      class as extends H {
        constructor(e) {
          super(), this.query = "", this.allowedXHandles = [], this.excludedXHandles = [], this.modelId = "", this.maxMode = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new as().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new as().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new as().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(as, e, t);
        }
        static $() {
          return ["RunXSearchRequest|1 query 9|2 from_date 9?|3 to_date 9?|4 allowed_x_handles 9*|5 excluded_x_handles 9*|6 model_id 9|7 max_mode 8"];
        }
      }
      class cs extends H {
        constructor(e) {
          super(), this.url = "", this.title = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new cs().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new cs().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new cs().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(cs, e, t);
        }
        static $() {
          return ["RunXSearchCitation|1 url 9|2 title 9"];
        }
      }
      class ls extends H {
        constructor(e) {
          super(), this.answer = "", this.citations = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ls().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ls().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ls().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ls, e, t);
        }
        static $() {
          return ["RunXSearchSuccess|1 answer 9|2 citations #0*", cs];
        }
      }
      class us extends H {
        constructor(e) {
          super(), this.error = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new us().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new us().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new us().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(us, e, t);
        }
        static $() {
          return ["RunXSearchError|1 error 9|2 provider_status_code 5?"];
        }
      }
      class ds extends H {
        constructor(e) {
          super(), this.result = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ds().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ds().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ds().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ds, e, t);
        }
        static $() {
          return ["RunXSearchResponse|1 success #0 result|2 error #1 result", ls, us];
        }
      }
      class ps extends H {
        constructor(e) {
          super(), this.workspacePaths = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ps().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ps().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ps().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ps, e, t);
        }
        static $() {
          return ["ClassifyAgentAutoReviewRequest|1 args #0|2 attempt_index 13?|3 mode 9?|4 workspace_paths 9*|5 caller_records_classifier_call 8?", g.Th];
        }
      }
      class ms extends H {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ms().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ms().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ms().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ms, e, t);
        }
        static $() {
          return ["ClassifyAgentAutoReviewResponse|1 result #0", g.bN];
        }
      }
      class hs extends H {
        constructor(e) {
          super(), this.imageData = "", this.mimeType = "", this.contextText = "", this.modelId = "", this.maxMode = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new hs().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new hs().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new hs().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(hs, e, t);
        }
        static $() {
          return ["RunDescribeImageRequest|1 image_data 9|2 mime_type 9|3 context_text 9|4 model_id 9|5 max_mode 8"];
        }
      }
      class fs extends H {
        constructor(e) {
          super(), this.applicable = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new fs().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new fs().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new fs().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(fs, e, t);
        }
        static $() {
          return ["RunDescribeImageResponse|1 applicable 8|2 description 9?"];
        }
      }
      class gs extends H {
        constructor(e) {
          super(), this.command = "", this.output = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new gs().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new gs().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new gs().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(gs, e, t);
        }
        static $() {
          return ["DetectShellHangRequest|1 command 9|2 output 9"];
        }
      }
      class ys extends H {
        constructor(e) {
          super(), this.hanging = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ys().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ys().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ys().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ys, e, t);
        }
        static $() {
          return ["DetectShellHangResponse|1 hanging 8"];
        }
      }
      class ws extends H {
        constructor(e) {
          super(), this.error = i.yM.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ws().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ws().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ws().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ws, e, t);
        }
        static $() {
          return ["ThrowErrorCheckRequest|1 error #0", i.yM];
        }
      }
      class vs extends H {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new vs().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new vs().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new vs().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(vs, e, t);
        }
        static $() {
          return ["ThrowErrorCheckResponse"];
        }
      }
      class _s extends H {
        constructor(e) {
          super(), this.isNightly = !1, this.includeLongContextModels = !1, this.excludeMaxNamedModels = !1, this.additionalModelNames = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _s().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _s().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _s().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_s, e, t);
        }
        static $() {
          return ["AvailableModelsRequest|1 is_nightly 8|2 include_long_context_models 8|3 exclude_max_named_models 8|4 additional_model_names 9*|5 use_model_parameters 8?|6 include_hidden_models 8?|7 do_not_use_markdown 8?|8 variants_will_be_shown_in_exploded_list 8?|9 for_automations 8?|10 scope #0?|14 byok_enabled 8?|11 use_react_model_picker 8?|12 use_cloud_agent_effort_modes 8?|15 use_parameterized_automations_models 8?|13 admin_settings_group_public_id 9?|16 expected_scope #1|17 client_llm_gateway_credential #2?|18 refresh_llm_gateway_models 8?", V, y.Y, w.Ibo];
        }
      }
      class bs extends H {
        constructor(e) {
          super(), this.models = [], this.modelNames = [], this.subagentModelConfigs = {}, this.useModelParameters = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new bs().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new bs().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new bs().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(bs, e, t);
        }
        static $() {
          return ["AvailableModelsResponse|2 models #0*|1 model_names 9*|4 composer_model_config #1?|5 cmd_k_model_config #1?|6 background_composer_model_config #1?|7 plan_execution_model_config #1?|8 spec_model_config #1?|9 deep_search_model_config #1?|10 quick_agent_model_config #1?|16 subagent_model_configs 9,#1|11 use_model_parameters 8|12 disable_unused_models_after_n_hours 5?|13 upgrade_unchanged_models_after_n_hours 5?|15 display_configuration #2|19 experimental_model_id 9?|20 experimental_model_display_name 9?|21 nudge_new_chats_to_auto_optimize_for 9?", Ts, Rs, Bs];
        }
      }
      var Ss = (0, v.QT)(n.proto3, z, "AvailableModelsResponse.DegradationStatus", [[0, "UNSPECIFIED"], [1, "DEGRADED"], [2, "DISABLED"]], 1),
        ks = (0, v.QT)(n.proto3, z, "AvailableModelsResponse.ModelVendorId", [[0, "UNSPECIFIED"], [1, "ANTHROPIC"], [2, "OPENAI"], [3, "GOOGLE"], [4, "XAI"], [5, "MOONSHOT"], [6, "CURSOR"], [7, "NVIDIA"], [8, "ZAI"], [9, "META"], [10, "DEEPSEEK"], [11, "ALIBABA"], [12, "MISTRAL"]], 1);
      class Is extends H {
        constructor(e) {
          super(), this.primaryText = "", this.secondaryText = "", this.secondaryWarningText = !1, this.icon = "", this.tertiaryText = "", this.tertiaryTextUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Is().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Is().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Is().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Is, e, t);
        }
        static $() {
          return ["AvailableModelsResponse.TooltipData|1 primary_text 9|2 secondary_text 9|3 secondary_warning_text 8|4 icon 9|5 tertiary_text 9|6 tertiary_text_url 9|7 markdown_content 9?"];
        }
      }
      class xs extends H {
        constructor(e) {
          super(), this.id = ks.UNSPECIFIED, this.displayName = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xs().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xs().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xs().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xs, e, t);
        }
        static $() {
          return ["AvailableModelsResponse.ModelVendor|1 id #0|2 display_name 9", ks];
        }
      }
      class Es extends H {
        constructor(e) {
          super(), this.label = "", this.variant = Cs.UNSPECIFIED, this.dismissOnSelection = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Es().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Es().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Es().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Es, e, t);
        }
        static $() {
          return ["AvailableModelsResponse.ModelPickerBadge|1 label 9|2 variant #0|3 dismiss_on_selection 8", Cs];
        }
      }
      var Cs = (0, v.QT)(n.proto3, z, "AvailableModelsResponse.ModelPickerBadge.Variant", [[0, "UNSPECIFIED"], [1, "ACCENT"], [2, "NEUTRAL"], [3, "SUCCESS"], [4, "WARN"], [5, "DANGER"]], 1);