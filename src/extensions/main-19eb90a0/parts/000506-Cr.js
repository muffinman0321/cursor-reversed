class Cr extends H {
        constructor(e) {
          super(), this.requestId = "", this.rating = "", this.source = "", this.displayedModelLabel = "", n.proto3.util.initPartial(e, this);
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
          return ["ReportAutoRoutingResultFeedbackRequest|1 request_id 9|2 rating 9|3 source 9|4 displayed_model_label 9"];
        }
      }
      class Tr extends H {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["ReportAutoRoutingResultFeedbackResponse"];
        }
      }
      class Pr extends H {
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
          return ["ShowWelcomeScreenRequest"];
        }
      }
      class Ar extends H {
        constructor(e) {
          super(), this.enableCards = [], n.proto3.util.initPartial(e, this);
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
          return ["ShowWelcomeScreenResponse|1 enable_cards 9*"];
        }
      }
      class Jr extends H {
        constructor(e) {
          super(), this.description = "", n.proto3.util.initPartial(e, this);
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
          return ["AiProjectRequest|1 description 9|2 model_details #0", i.Gm];
        }
      }
      class Rr extends H {
        constructor(e) {
          super(), this.text = "", n.proto3.util.initPartial(e, this);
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
          return ["AiProjectResponse|1 text 9"];
        }
      }
      class Br extends H {
        constructor(e) {
          super(), this.text = "", n.proto3.util.initPartial(e, this);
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
          return ["ToCamelCaseRequest|1 text 9"];
        }
      }
      class Mr extends H {
        constructor(e) {
          super(), this.text = "", n.proto3.util.initPartial(e, this);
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
          return ["ToCamelCaseResponse|1 text 9"];
        }
      }
      class qr extends H {
        constructor(e) {
          super(), this.promptProps = "", this.promptPropsTypeName = "", this.skipLoginCheck = !1, n.proto3.util.initPartial(e, this);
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
          return ["StreamPriomptPromptRequest|2 prompt_props 9|3 prompt_props_type_name 9|5 skip_login_check 8|4 model_details #0", i.Gm];
        }
      }
      class Or extends H {
        constructor(e) {
          super(), this.text = "", n.proto3.util.initPartial(e, this);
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
          return ["StreamPriomptPromptResponse|1 text 9"];
        }
      }
      class Dr extends H {
        constructor(e) {
          super(), this.featureName = "", n.proto3.util.initPartial(e, this);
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
          return ["CheckFeatureStatusRequest|1 feature_name 9"];
        }
      }
      class Nr extends H {
        constructor(e) {
          super(), this.featureNames = [], n.proto3.util.initPartial(e, this);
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
          return ["CheckFeaturesStatusRequest|1 feature_names 9*"];
        }
      }
      class Ur extends H {
        constructor(e) {
          super(), this.featureStatuses = [], n.proto3.util.initPartial(e, this);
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
          return ["CheckFeaturesStatusResponse|1 feature_statuses #0*", Fr];
        }
      }
      class Fr extends H {
        constructor(e) {
          super(), this.featureName = "", this.enabled = !1, n.proto3.util.initPartial(e, this);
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
          return ["CheckFeaturesStatusResponse.FeatureStatus|1 feature_name 9|2 enabled 8"];
        }
      }
      class $r extends H {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["GetEffectiveTokenLimitRequest|1 model_details #0", i.Gm];
        }
      }
      class Lr extends H {
        constructor(e) {
          super(), this.tokenLimit = 0, n.proto3.util.initPartial(e, this);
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
          return ["GetEffectiveTokenLimitResponse|1 token_limit 5"];
        }
      }
      class jr extends H {
        constructor(e) {
          super(), this.enabled = !1, n.proto3.util.initPartial(e, this);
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
          return ["CheckFeatureStatusResponse|1 enabled 8"];
        }
      }
      class Gr extends H {
        constructor(e) {
          super(), this.key = "", n.proto3.util.initPartial(e, this);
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
          return ["CheckNumberConfigRequest|1 key 9"];
        }
      }
      class zr extends H {
        constructor(e) {
          super(), this.value = 0, n.proto3.util.initPartial(e, this);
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
          return ["CheckNumberConfigResponse|1 value 5"];
        }
      }
      class Hr extends H {
        constructor(e) {
          super(), this.configNames = [], n.proto3.util.initPartial(e, this);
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
          return ["CheckNumberConfigsRequest|1 config_names 9*"];
        }
      }
      class Wr extends H {
        constructor(e) {
          super(), this.configs = [], n.proto3.util.initPartial(e, this);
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
          return ["CheckNumberConfigsResponse|1 configs #0*", Kr];
        }
      }
      class Kr extends H {
        constructor(e) {
          super(), this.configName = "", this.value = 0, n.proto3.util.initPartial(e, this);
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
          return ["CheckNumberConfigsResponse.Config|1 config_name 9|2 value 5"];
        }
      }
      class Vr extends H {
        constructor(e) {
          super(), this.messages = [], n.proto3.util.initPartial(e, this);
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
          return ["IntentPredictionRequest|1 messages #0*|2 context_options #1|3 model_details #2", s.hS, en, i.Gm];
        }
      }
      class Yr extends H {
        constructor(e) {
          super(), this.useGlobalContext = !1, this.useWithFolderContext = !1, n.proto3.util.initPartial(e, this);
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
          return ["IntentPredictionResponse|1 chosen_documentation #0|2 chosen_file_contents #1|3 chosen_linter_diagnostics #2|4 use_global_context 8|5 use_with_folder_context 8", Zr, Qr, Xr];
        }
      }
      class Zr extends H {
        constructor(e) {
          super(), this.docIndices = [], this.docIdentifiers = [], this.docNames = [], n.proto3.util.initPartial(e, this);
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
          return ["IntentPredictionResponse.ChosenDocumentation|1 doc_indices 5*|2 doc_identifiers 9*|3 doc_names 9*"];
        }
      }
      class Qr extends H {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["IntentPredictionResponse.ChosenFileContents"];
        }
      }
      class Xr extends H {
        constructor(e) {
          super(), this.diagnosticIndices = [], n.proto3.util.initPartial(e, this);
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
          return ["IntentPredictionResponse.ChosenLinterDiagnostics|1 diagnostic_indices 5*"];
        }
      }
      class en extends H {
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
          return ["ContextOptions|1 all_documentation #0|2 current_file_contents #1|3 linter_diagnostics #2|4 global_context #3", tn, nn, sn, an];
        }
      }
      class tn extends H {
        constructor(e) {
          super(), this.availableDocs = [], n.proto3.util.initPartial(e, this);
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
          return ["ContextOptions.AllDocumentation|1 available_docs #0*", rn];
        }
      }
      class rn extends H {
        constructor(e) {
          super(), this.name = "", this.url = "", this.identifier = "", n.proto3.util.initPartial(e, this);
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
          return ["ContextOptions.AllDocumentation.Documentation|1 name 9|2 url 9|3 identifier 9"];
        }
      }
      class nn extends H {
        constructor(e) {
          super(), this.relativeWorkspacePath = "", this.contents = "", this.dataframes = [], this.languageId = "", n.proto3.util.initPartial(e, this);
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
          return ["ContextOptions.CurrentFileContents|1 relative_workspace_path 9|2 contents 9|3 cursor_position #0|4 dataframes #1*|5 language_id 9|6 selection #2", i.Yd, i.CX, i.Uf];
        }
      }
      class sn extends H {
        constructor(e) {
          super(), this.relativeWorkspacePath = "", this.contents = "", this.diagnostics = [], n.proto3.util.initPartial(e, this);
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
          return ["ContextOptions.LinterDiagnostics|1 relative_workspace_path 9|2 contents 9|3 diagnostics #0*", on];
        }
      }
      class on extends H {
        constructor(e) {
          super(), this.message = "", this.source = "", this.relativeWorkspacePath = "", n.proto3.util.initPartial(e, this);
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
          return ["ContextOptions.LinterDiagnostics.Diagnostic|1 message 9|2 source 9|3 range #0|4 relative_workspace_path 9", i.Uf];
        }
      }
      class an extends H {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["ContextOptions.GlobalContext"];
        }
      }
      class cn extends H {
        constructor(e) {
          super(), this.conversation = [], n.proto3.util.initPartial(e, this);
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
          return ["StreamCursorTutorRequest|1 conversation #0*|2 model_details #1", s.hS, i.Gm];
        }
      }
      class ln extends H {
        constructor(e) {
          super(), this.text = "", n.proto3.util.initPartial(e, this);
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
          return ["StreamCursorTutorResponse|1 text 9"];
        }
      }
      class un extends H {
        constructor(e) {
          super(), this.conversation = [], this.repositories = [], this.codeBlocks = [], this.queryType = dn.UNSPECIFIED, this.fasterAndStupider = !1, this.useGlobs = !1, n.proto3.util.initPartial(e, this);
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
          return ["ModelQueryRequest|1 current_file #0|2 conversation #1*|3 repositories #2*|4 explicit_context #3|5 workspace_root_path 9?|6 code_blocks #4*|7 model_details #5|8 query_type #6|9 repository_info #2|10 faster_and_stupider 8|11 use_globs 8", i.qW, s.hS, h.bn, i.Y1, i.NG, i.Gm, dn];
        }
      }
      var dn = (0, v.QT)(n.proto3, z, "ModelQueryRequest.QueryType", [[0, "UNSPECIFIED"], [1, "KEYWORDS"], [2, "EMBEDDINGS"]], 1);
      class pn extends H {
        constructor(e) {
          super(), this.queries = [], n.proto3.util.initPartial(e, this);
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
          return ["ModelQueryResponse|1 queries #0*", mn];
        }
      }
      class mn extends H {
        constructor(e) {
          super(), this.query = "", this.successfulParse = !1, this.goodFileExtensions = [], this.badFileExtensions = [], this.goodPaths = [], this.badPaths = [], n.proto3.util.initPartial(e, this);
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
          return ["ModelQueryResponse.Query|1 query 9|2 successful_parse 8|3 good_file_extensions 9*|4 bad_file_extensions 9*|5 good_paths 9*|6 bad_paths 9*"];
        }
      }
      class hn extends H {
        constructor(e) {
          super(), this.queryOrReasoning = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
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
          return ["ModelQueryResponseV2|1 query #0 query_or_reasoning|2 reasoning 9 query_or_reasoning", fn];
        }
      }
      class fn extends H {
        constructor(e) {
          super(), this.partialQuery = {
            case: void 0
          }, this.index = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new fn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new fn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new fn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(fn, e, t);
        }
        static $() {
          return ["ModelQueryResponseV2.QueryItem|1 text 9 partial_query|2 glob 9 partial_query|3 index 5"];
        }
      }
      class gn extends H {
        constructor(e) {
          super(), this.apiKey = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new gn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new gn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new gn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(gn, e, t);
        }
        static $() {
          return ["ApiDetails|1 api_key 9|2 enable_ghost_mode 8?"];
        }
      }
      class yn extends H {
        constructor(e) {
          super(), this.results = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new yn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new yn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new yn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(yn, e, t);
        }
        static $() {
          return ["FullFileSearchResult|1 results #0*", h.yX];
        }
      }
      class wn extends H {
        constructor(e) {
          super(), this.results = [], this.allFiles = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new wn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new wn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new wn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(wn, e, t);
        }
        static $() {
          return ["CodeSearchResult|1 results #0*|2 all_files #1*", h.PT, i.ZH];
        }
      }
      class vn extends H {
        constructor(e) {
          super(), this.codeResults = [], this.query = "", this.numBlocks = 0, this.conversation = [], this.contextResults = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new vn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new vn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new vn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(vn, e, t);
        }
        static $() {
          return ["RerankerRequest|1 code_results #0*|2 query 9|3 num_blocks 5|4 current_file #1|5 conversation #2*|6 api_details #3|7 file_search_results #4 context_results|8 code_search_results #5 context_results", h.PT, i.qW, s.hS, gn, yn, wn];
        }
      }
      class _n extends H {
        constructor(e) {
          super(), this.results = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _n().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _n().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _n().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_n, e, t);
        }
        static $() {
          return ["RerankerResponse|1 results #0*", h.PT];
        }
      }
      class bn extends H {
        constructor(e) {
          super(), this.text = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new bn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new bn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new bn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(bn, e, t);
        }
        static $() {
          return ["GenerateTldrRequest|1 text 9"];
        }
      }
      class Sn extends H {
        constructor(e) {
          super(), this.summary = "", this.all = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Sn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Sn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Sn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Sn, e, t);
        }
        static $() {
          return ["GenerateTldrResponse|1 summary 9|2 all 9"];
        }
      }
      class kn extends H {
        constructor(e) {
          super(), this.conversation = [], this.repositories = [], this.codeBlocks = [], this.documentationIdentifiers = [], this.requestId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new kn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new kn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new kn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(kn, e, t);
        }
        static $() {
          return ["TaskStreamChatContextRequest|1 current_file #0|2 conversation #1*|3 repositories #2*|4 explicit_context #3|5 workspace_root_path 9?|6 code_blocks #4*|7 model_details #5|8 documentation_identifiers 9*|14 linter_errors #6|15 advanced_codebase_context #7|16 is_eval 8?|17 request_id 9|18 desired_token_limit 5?", i.qW, s.hS, h.bn, i.Y1, i.NG, i.Gm, i.wZ, In];
        }
      }
      class In extends H {
        constructor(e) {
          super(), this.numResultsPerSearch = 0, this.reranker = h.se.UNSPECIFIED, this.reasoningStep = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new In().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new In().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new In().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(In, e, t);
        }
        static $() {
          return ["AdvancedCodebaseContextOptions|1 num_results_per_search 5|2 include_pattern 9?|3 exclude_pattern 9?|4 reranker #0|5 index_id 9?|6 reasoning_step 8|7 rechunker #1?", h.se, h.xq];
        }
      }
      class xn extends H {
        constructor(e) {
          super(), this.response = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xn, e, t);
        }
        static $() {
          return ["TaskStreamChatContextResponse|1 output #0 response|2 gathering_step #1 response|3 gathering_file #2 response|4 reranking_step #3 response|5 reranking_file #4 response|6 reasoning_step #5 response|7 reasoning_substep #6 response", En, Tn, Cn, Pn, An, Jn, Rn];
        }
      }
      class En extends H {
        constructor(e) {
          super(), this.text = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new En().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new En().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new En().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(En, e, t);
        }
        static $() {
          return ["TaskStreamChatContextResponse.Output|1 text 9"];
        }
      }
      class Cn extends H {
        constructor(e) {
          super(), this.relativeWorkspacePath = "", this.stepIndex = 0, this.score = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Cn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Cn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Cn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Cn, e, t);
        }
        static $() {
          return ["TaskStreamChatContextResponse.GatheringFile|1 relative_workspace_path 9|2 range #0|3 step_index 5|4 score 2", i._u];
        }
      }
      class Tn extends H {
        constructor(e) {
          super(), this.title = "", this.index = 0, this.query = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Tn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Tn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Tn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Tn, e, t);
        }
        static $() {
          return ["TaskStreamChatContextResponse.GatheringStep|1 title 9|2 index 5|3 query 9"];
        }
      }
      class Pn extends H {
        constructor(e) {
          super(), this.title = "", this.index = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Pn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Pn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Pn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Pn, e, t);
        }
        static $() {
          return ["TaskStreamChatContextResponse.RerankingStep|1 title 9|2 index 5"];
        }
      }