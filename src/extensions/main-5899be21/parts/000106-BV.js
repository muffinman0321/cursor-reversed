class BV extends Pz {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new BV().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new BV().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new BV().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(BV, t, r);
      }
      static $() {
        return ["GetEffectiveTokenLimitRequest|1 model_details #0", cu];
      }
    }
    class qV extends Pz {
      constructor(t) {
        super(), this.tokenLimit = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qV().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qV().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qV().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qV, t, r);
      }
      static $() {
        return ["GetEffectiveTokenLimitResponse|1 token_limit 5"];
      }
    }
    class bV extends Pz {
      constructor(t) {
        super(), this.enabled = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bV().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bV().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bV().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bV, t, r);
      }
      static $() {
        return ["CheckFeatureStatusResponse|1 enabled 8"];
      }
    }
    class vV extends Pz {
      constructor(t) {
        super(), this.key = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vV().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vV().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vV().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vV, t, r);
      }
      static $() {
        return ["CheckNumberConfigRequest|1 key 9"];
      }
    }
    class kV extends Pz {
      constructor(t) {
        super(), this.value = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new kV().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new kV().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new kV().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(kV, t, r);
      }
      static $() {
        return ["CheckNumberConfigResponse|1 value 5"];
      }
    }
    class PV extends Pz {
      constructor(t) {
        super(), this.configNames = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new PV().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new PV().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new PV().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(PV, t, r);
      }
      static $() {
        return ["CheckNumberConfigsRequest|1 config_names 9*"];
      }
    }
    class IV extends Pz {
      constructor(t) {
        super(), this.configs = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new IV().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new IV().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new IV().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(IV, t, r);
      }
      static $() {
        return ["CheckNumberConfigsResponse|1 configs #0*", TV];
      }
    }
    class TV extends Pz {
      constructor(t) {
        super(), this.configName = "", this.value = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new TV().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new TV().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new TV().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(TV, t, r);
      }
      static $() {
        return ["CheckNumberConfigsResponse.Config|1 config_name 9|2 value 5"];
      }
    }
    class xV extends Pz {
      constructor(t) {
        super(), this.messages = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xV().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xV().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xV().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xV, t, r);
      }
      static $() {
        return ["IntentPredictionRequest|1 messages #0*|2 context_options #1|3 model_details #2", iN, AV, cu];
      }
    }
    class EV extends Pz {
      constructor(t) {
        super(), this.useGlobalContext = !1, this.useWithFolderContext = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new EV().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new EV().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new EV().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(EV, t, r);
      }
      static $() {
        return ["IntentPredictionResponse|1 chosen_documentation #0|2 chosen_file_contents #1|3 chosen_linter_diagnostics #2|4 use_global_context 8|5 use_with_folder_context 8", RV, CV, UV];
      }
    }
    class RV extends Pz {
      constructor(t) {
        super(), this.docIndices = [], this.docIdentifiers = [], this.docNames = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new RV().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new RV().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new RV().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(RV, t, r);
      }
      static $() {
        return ["IntentPredictionResponse.ChosenDocumentation|1 doc_indices 5*|2 doc_identifiers 9*|3 doc_names 9*"];
      }
    }
    class CV extends Pz {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new CV().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new CV().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new CV().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(CV, t, r);
      }
      static $() {
        return ["IntentPredictionResponse.ChosenFileContents"];
      }
    }
    class UV extends Pz {
      constructor(t) {
        super(), this.diagnosticIndices = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new UV().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new UV().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new UV().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(UV, t, r);
      }
      static $() {
        return ["IntentPredictionResponse.ChosenLinterDiagnostics|1 diagnostic_indices 5*"];
      }
    }
    class AV extends Pz {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new AV().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new AV().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new AV().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(AV, t, r);
      }
      static $() {
        return ["ContextOptions|1 all_documentation #0|2 current_file_contents #1|3 linter_diagnostics #2|4 global_context #3", OV, MV, $V, FV];
      }
    }
    class OV extends Pz {
      constructor(t) {
        super(), this.availableDocs = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new OV().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new OV().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new OV().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(OV, t, r);
      }
      static $() {
        return ["ContextOptions.AllDocumentation|1 available_docs #0*", NV];
      }
    }
    class NV extends Pz {
      constructor(t) {
        super(), this.name = "", this.url = "", this.identifier = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new NV().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new NV().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new NV().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(NV, t, r);
      }
      static $() {
        return ["ContextOptions.AllDocumentation.Documentation|1 name 9|2 url 9|3 identifier 9"];
      }
    }
    class MV extends Pz {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.contents = "", this.dataframes = [], this.languageId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new MV().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new MV().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new MV().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(MV, t, r);
      }
      static $() {
        return ["ContextOptions.CurrentFileContents|1 relative_workspace_path 9|2 contents 9|3 cursor_position #0|4 dataframes #1*|5 language_id 9|6 selection #2", Ia, fu, Va];
      }
    }
    class $V extends Pz {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.contents = "", this.diagnostics = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $V().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $V().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $V().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($V, t, r);
      }
      static $() {
        return ["ContextOptions.LinterDiagnostics|1 relative_workspace_path 9|2 contents 9|3 diagnostics #0*", DV];
      }
    }
    class DV extends Pz {
      constructor(t) {
        super(), this.message = "", this.source = "", this.relativeWorkspacePath = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new DV().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new DV().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new DV().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(DV, t, r);
      }
      static $() {
        return ["ContextOptions.LinterDiagnostics.Diagnostic|1 message 9|2 source 9|3 range #0|4 relative_workspace_path 9", Va];
      }
    }
    class FV extends Pz {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new FV().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new FV().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new FV().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(FV, t, r);
      }
      static $() {
        return ["ContextOptions.GlobalContext"];
      }
    }
    class LV extends Pz {
      constructor(t) {
        super(), this.conversation = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new LV().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new LV().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new LV().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(LV, t, r);
      }
      static $() {
        return ["StreamCursorTutorRequest|1 conversation #0*|2 model_details #1", iN, cu];
      }
    }
    class GV extends Pz {
      constructor(t) {
        super(), this.text = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new GV().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new GV().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new GV().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(GV, t, r);
      }
      static $() {
        return ["StreamCursorTutorResponse|1 text 9"];
      }
    }
    class zV extends Pz {
      constructor(t) {
        super(), this.conversation = [], this.repositories = [], this.codeBlocks = [], this.queryType = KV.UNSPECIFIED, this.fasterAndStupider = !1, this.useGlobs = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zV().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zV().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zV().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zV, t, r);
      }
      static $() {
        return ["ModelQueryRequest|1 current_file #0|2 conversation #1*|3 repositories #2*|4 explicit_context #3|5 workspace_root_path 9?|6 code_blocks #4*|7 model_details #5|8 query_type #6|9 repository_info #2|10 faster_and_stupider 8|11 use_globs 8", iu, iN, mm, wu, Wa, cu, KV];
      }
    }
    var KV = (0, u.QT)(a.proto3, kz, "ModelQueryRequest.QueryType", [[0, "UNSPECIFIED"], [1, "KEYWORDS"], [2, "EMBEDDINGS"]], 1);
    class jV extends Pz {
      constructor(t) {
        super(), this.queries = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jV().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jV().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jV().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jV, t, r);
      }
      static $() {
        return ["ModelQueryResponse|1 queries #0*", VV];
      }
    }
    class VV extends Pz {
      constructor(t) {
        super(), this.query = "", this.successfulParse = !1, this.goodFileExtensions = [], this.badFileExtensions = [], this.goodPaths = [], this.badPaths = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new VV().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new VV().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new VV().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(VV, t, r);
      }
      static $() {
        return ["ModelQueryResponse.Query|1 query 9|2 successful_parse 8|3 good_file_extensions 9*|4 bad_file_extensions 9*|5 good_paths 9*|6 bad_paths 9*"];
      }
    }
    class HV extends Pz {
      constructor(t) {
        super(), this.queryOrReasoning = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new HV().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new HV().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new HV().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(HV, t, r);
      }
      static $() {
        return ["ModelQueryResponseV2|1 query #0 query_or_reasoning|2 reasoning 9 query_or_reasoning", WV];
      }
    }
    class WV extends Pz {
      constructor(t) {
        super(), this.partialQuery = {
          case: void 0
        }, this.index = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new WV().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new WV().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new WV().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(WV, t, r);
      }
      static $() {
        return ["ModelQueryResponseV2.QueryItem|1 text 9 partial_query|2 glob 9 partial_query|3 index 5"];
      }
    }
    class QV extends Pz {
      constructor(t) {
        super(), this.apiKey = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new QV().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new QV().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new QV().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(QV, t, r);
      }
      static $() {
        return ["ApiDetails|1 api_key 9|2 enable_ghost_mode 8?"];
      }
    }
    class YV extends Pz {
      constructor(t) {
        super(), this.results = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new YV().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new YV().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new YV().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(YV, t, r);
      }
      static $() {
        return ["FullFileSearchResult|1 results #0*", sm];
      }
    }
    class XV extends Pz {
      constructor(t) {
        super(), this.results = [], this.allFiles = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new XV().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new XV().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new XV().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(XV, t, r);
      }
      static $() {
        return ["CodeSearchResult|1 results #0*|2 all_files #1*", nm, Za];
      }
    }
    class ZV extends Pz {
      constructor(t) {
        super(), this.codeResults = [], this.query = "", this.numBlocks = 0, this.conversation = [], this.contextResults = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ZV().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ZV().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ZV().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ZV, t, r);
      }
      static $() {
        return ["RerankerRequest|1 code_results #0*|2 query 9|3 num_blocks 5|4 current_file #1|5 conversation #2*|6 api_details #3|7 file_search_results #4 context_results|8 code_search_results #5 context_results", nm, iu, iN, QV, YV, XV];
      }
    }
    class tH extends Pz {
      constructor(t) {
        super(), this.results = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new tH().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new tH().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new tH().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(tH, t, r);
      }
      static $() {
        return ["RerankerResponse|1 results #0*", nm];
      }
    }
    class rH extends Pz {
      constructor(t) {
        super(), this.text = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rH().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rH().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rH().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rH, t, r);
      }
      static $() {
        return ["GenerateTldrRequest|1 text 9"];
      }
    }
    class eH extends Pz {
      constructor(t) {
        super(), this.summary = "", this.all = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new eH().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new eH().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new eH().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(eH, t, r);
      }
      static $() {
        return ["GenerateTldrResponse|1 summary 9|2 all 9"];
      }
    }
    class nH extends Pz {
      constructor(t) {
        super(), this.conversation = [], this.repositories = [], this.codeBlocks = [], this.documentationIdentifiers = [], this.requestId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new nH().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new nH().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new nH().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(nH, t, r);
      }
      static $() {
        return ["TaskStreamChatContextRequest|1 current_file #0|2 conversation #1*|3 repositories #2*|4 explicit_context #3|5 workspace_root_path 9?|6 code_blocks #4*|7 model_details #5|8 documentation_identifiers 9*|14 linter_errors #6|15 advanced_codebase_context #7|16 is_eval 8?|17 request_id 9|18 desired_token_limit 5?", iu, iN, mm, wu, Wa, cu, gu, sH];
      }
    }
    class sH extends Pz {
      constructor(t) {
        super(), this.numResultsPerSearch = 0, this.reranker = rl.UNSPECIFIED, this.reasoningStep = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new sH().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new sH().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new sH().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(sH, t, r);
      }
      static $() {
        return ["AdvancedCodebaseContextOptions|1 num_results_per_search 5|2 include_pattern 9?|3 exclude_pattern 9?|4 reranker #0|5 index_id 9?|6 reasoning_step 8|7 rechunker #1?", rl, nl];
      }
    }
    class iH extends Pz {
      constructor(t) {
        super(), this.response = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new iH().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new iH().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new iH().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(iH, t, r);
      }
      static $() {
        return ["TaskStreamChatContextResponse|1 output #0 response|2 gathering_step #1 response|3 gathering_file #2 response|4 reranking_step #3 response|5 reranking_file #4 response|6 reasoning_step #5 response|7 reasoning_substep #6 response", oH, uH, aH, cH, lH, mH, dH];
      }
    }
    class oH extends Pz {
      constructor(t) {
        super(), this.text = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new oH().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new oH().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new oH().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(oH, t, r);
      }
      static $() {
        return ["TaskStreamChatContextResponse.Output|1 text 9"];
      }
    }
    class aH extends Pz {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.stepIndex = 0, this.score = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new aH().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new aH().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new aH().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(aH, t, r);
      }
      static $() {
        return ["TaskStreamChatContextResponse.GatheringFile|1 relative_workspace_path 9|2 range #0|3 step_index 5|4 score 2", Da];
      }
    }
    class uH extends Pz {
      constructor(t) {
        super(), this.title = "", this.index = 0, this.query = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new uH().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new uH().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new uH().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(uH, t, r);
      }
      static $() {
        return ["TaskStreamChatContextResponse.GatheringStep|1 title 9|2 index 5|3 query 9"];
      }
    }
    class cH extends Pz {
      constructor(t) {
        super(), this.title = "", this.index = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cH().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cH().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cH().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cH, t, r);
      }
      static $() {
        return ["TaskStreamChatContextResponse.RerankingStep|1 title 9|2 index 5"];
      }
    }
    class lH extends Pz {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.reason = "", this.failed = !1, this.score = 0, this.stepIndex = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lH().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lH().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lH().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lH, t, r);
      }
      static $() {
        return ["TaskStreamChatContextResponse.RerankingFile|1 relative_workspace_path 9|2 range #0|3 reason 9|4 failed 8|5 score 2|6 step_index 5", Da];
      }
    }
    class mH extends Pz {
      constructor(t) {
        super(), this.title = "", this.index = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mH().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mH().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mH().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mH, t, r);
      }
      static $() {
        return ["TaskStreamChatContextResponse.ReasoningStep|1 title 9|2 index 5"];
      }
    }
    class dH extends Pz {
      constructor(t) {
        super(), this.markdownExplanation = "", this.stepIndex = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dH().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dH().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dH().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dH, t, r);
      }
      static $() {
        return ["TaskStreamChatContextResponse.ReasoningSubstep|1 markdown_explanation 9|2 step_index 5"];
      }
    }
    class fH extends Pz {
      constructor(t) {
        super(), this.response = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fH().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fH().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fH().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fH, t, r);
      }
      static $() {
        return ["TaskStreamChatContextResponseWrapped|1 real_response #0 response|2 background_task_uuid 9 response", iH];
      }
    }
    class pH extends Pz {
      constructor(t) {
        super(), this.conversation = [], this.repositories = [], this.codeBlocks = [], this.documentationIdentifiers = [], this.query = "", this.rerankResults = !1, this.contextResults = {
          case: void 0
        }, this.rerankResultsV2 = !1, this.conversationId = "", this.canHandleFilenamesAfterLanguageIds = !1, this.longContextMode = !1, this.isEval = !1, this.requestId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pH().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pH().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pH().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pH, t, r);
      }
      static $() {
        return ["StreamChatContextRequest|1 current_file #0|2 conversation #1*|3 repositories #2*|4 explicit_context #3|5 workspace_root_path 9?|6 code_blocks #4*|7 model_details #5|8 documentation_identifiers 9*|9 query 9|10 code_context #6|11 rerank_results 8|12 file_search_results #7 context_results|13 code_search_results #8 context_results|14 linter_errors #9|15 is_bash 8?|16 rerank_results_v2 8|17 conversation_id 9|18 can_handle_filenames_after_language_ids 8|19 long_context_mode 8|20 is_eval 8|21 request_id 9|22 desired_max_tokens 5?|23 runnable_code_blocks 8?", iu, iN, mm, wu, Wa, cu, hH, YV, XV, gu];
      }
    }
    class hH extends Pz {
      constructor(t) {
        super(), this.chunks = [], this.scoredChunks = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hH().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hH().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hH().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hH, t, r);
      }
      static $() {
        return ["StreamChatContextRequest.CodeContext|1 chunks #0*|2 scored_chunks #1*", Wa, nm];
      }
    }
    class gH extends Pz {
      constructor(t) {
        super(), this.text = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gH().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gH().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gH().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gH, t, r);
      }
      static $() {
        return ["StreamChatContextResponse|1 text 9|2 debugging_only_chat_prompt 9?|3 debugging_only_token_count 5?|4 document_citation #0|5 filled_prompt 9?|6 used_code #1|7 code_link #2|8 chunk_identity #3?|9 docs_reference #4?|10 symbol_link #5?|11 file_link #6?", hO, _H, yH, wH, yO, QO, YO];
      }
    }
    class _H extends Pz {
      constructor(t) {
        super(), this.codeResults = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _H().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _H().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _H().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_H, t, r);
      }
      static $() {
        return ["StreamChatContextResponse.UsedCode|1 code_results #0*", nm];
      }
    }
    class yH extends Pz {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.startLineNumber = 0, this.endLineNumber = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new yH().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new yH().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new yH().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(yH, t, r);
      }
      static $() {
        return ["StreamChatContextResponse.CodeLink|1 relative_workspace_path 9|2 start_line_number 5|3 end_line_number 5"];
      }
    }
    class wH extends Pz {
      constructor(t) {
        super(), this.fileName = "", this.startLine = 0, this.endLine = 0, this.text = "", this.chunkType = rO.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wH().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wH().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wH().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wH, t, r);
      }
      static $() {
        return ["StreamChatContextResponse.ChunkIdentity|1 file_name 9|2 start_line 5|3 end_line 5|4 text 9|5 chunk_type #0", rO];
      }
    }
    class JH extends Pz {
      constructor(t) {
        super(), this.conversation = [], this.rerankResults = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new JH().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new JH().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new JH().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(JH, t, r);
      }
      static $() {
        return ["StreamChatDeepContextRequest|1 conversation #0*|2 explicit_context #1|3 model_details #2|4 context_results #3|5 rerank_results 8", iN, wu, cu, pm];
      }
    }
    class SH extends Pz {
      constructor(t) {
        super(), this.text = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new SH().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new SH().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new SH().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(SH, t, r);
      }
      static $() {
        return ["StreamChatDeepContextResponse|1 text 9"];
      }
    }
    class BH extends Pz {
      constructor(t) {
        super(), this.docIdentifier = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new BH().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new BH().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new BH().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(BH, t, r);
      }
      static $() {
        return ["DocumentationInfo|1 doc_identifier 9|2 metadata #0", fA];
      }
    }
    class qH extends Pz {
      constructor(t) {
        super(), this.partialDoc = {
          case: void 0
        }, this.additionalDocIdentifiers = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qH().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qH().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qH().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qH, t, r);
      }
      static $() {
        return ["AvailableDocsRequest|1 partial_url 9 partial_doc|2 partial_doc_name 9 partial_doc|3 get_all 8 partial_doc|4 additional_doc_identifiers 9*"];
      }
    }
    class bH extends Pz {
      constructor(t) {
        super(), this.docs = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bH().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bH().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bH().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bH, t, r);
      }
      static $() {
        return ["AvailableDocsResponse|1 docs #0*", BH];
      }
    }