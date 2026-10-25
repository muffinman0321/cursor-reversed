class Pc extends H {
        constructor(e) {
          super(), this.description = "", this.lineNumber = 0, this.confidence = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Pc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Pc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Pc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Pc, e, t);
        }
        static $() {
          return ["FindBugsResponse.Bug|1 description 9|2 line_number 5|3 confidence 2"];
        }
      }
      class Ac extends H {
        constructor(e) {
          super(), this.diffs = [], this.previousCommitMessages = [], this.credentials = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ac().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ac().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ac().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ac, e, t);
        }
        static $() {
          return ["WriteGitCommitMessageRequest|1 diffs 9*|2 previous_commit_messages 9*|3 explicit_context #0|4 api_key_credentials #1 credentials|5 azure_credentials #2 credentials|6 bedrock_credentials #3 credentials", i.Y1, u.G0, u.ih, u.R4];
        }
      }
      class Jc extends H {
        constructor(e) {
          super(), this.commitMessage = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Jc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Jc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Jc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Jc, e, t);
        }
        static $() {
          return ["WriteGitCommitMessageResponse|1 commit_message 9"];
        }
      }
      class Rc extends H {
        constructor(e) {
          super(), this.diffs = "", this.credentials = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Rc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Rc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Rc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Rc, e, t);
        }
        static $() {
          return ["WriteGitBranchNameRequest|1 diffs 9|2 context 9?|3 conversation_id 9?|4 api_key_credentials #0 credentials|5 azure_credentials #1 credentials|6 bedrock_credentials #2 credentials", u.G0, u.ih, u.R4];
        }
      }
      class Bc extends H {
        constructor(e) {
          super(), this.branchName = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Bc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Bc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Bc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Bc, e, t);
        }
        static $() {
          return ["WriteGitBranchNameResponse|1 branch_name 9"];
        }
      }
      class Mc extends H {
        constructor(e) {
          super(), this.requestId = "", this.isComposerVisible = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Mc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Mc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Mc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Mc, e, t);
        }
        static $() {
          return ["KeepComposerCacheWarmRequest|1 request #0|2 request_id 9|3 is_composer_visible 8", ri];
        }
      }
      class qc extends H {
        constructor(e) {
          super(), this.didKeepWarm = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new qc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new qc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new qc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(qc, e, t);
        }
        static $() {
          return ["KeepComposerCacheWarmResponse|1 did_keep_warm 8"];
        }
      }
      class Oc extends H {
        constructor(e) {
          super(), this.diffs = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Oc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Oc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Oc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Oc, e, t);
        }
        static $() {
          return ["GetDiffReviewRequest|1 diffs #0*|2 model 9?", Dc];
        }
      }
      class Dc extends H {
        constructor(e) {
          super(), this.relativeWorkspacePath = "", this.chunks = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Dc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Dc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Dc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Dc, e, t);
        }
        static $() {
          return ["GetDiffReviewRequest.SimpleFileDiff|1 relative_workspace_path 9|2 chunks #0*", Nc];
        }
      }
      class Nc extends H {
        constructor(e) {
          super(), this.oldLines = [], this.newLines = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Nc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Nc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Nc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Nc, e, t);
        }
        static $() {
          return ["GetDiffReviewRequest.SimpleFileDiff.Chunk|1 old_lines 9*|2 new_lines 9*|3 old_range #0|4 new_range #0", i.MT];
        }
      }
      class Uc extends H {
        constructor(e) {
          super(), this.response = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Uc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Uc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Uc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Uc, e, t);
        }
        static $() {
          return ["StreamDiffReviewResponse|1 text 9 response|2 groups #0 response", Fc];
        }
      }
      class Fc extends H {
        constructor(e) {
          super(), this.groups = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Fc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Fc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Fc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Fc, e, t);
        }
        static $() {
          return ["SemanticDiffGroups|1 groups #0*|2 summary 9?", $c];
        }
      }
      class $c extends H {
        constructor(e) {
          super(), this.description = "", this.diffs = [], this.title = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $c().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $c().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $c().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($c, e, t);
        }
        static $() {
          return ["SemanticDiffGroup|1 description 9|2 diffs #0*|3 title 9", Lc];
        }
      }
      class Lc extends H {
        constructor(e) {
          super(), this.relativeWorkspacePath = "", this.chunkIndex = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Lc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Lc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Lc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Lc, e, t);
        }
        static $() {
          return ["SemanticDiffReference|1 relative_workspace_path 9|2 chunk_index 5"];
        }
      }
      class jc extends H {
        constructor(e) {
          super(), this.response = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new jc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new jc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new jc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(jc, e, t);
        }
        static $() {
          return ["StreamDiffReviewByFileResponse|1 text 9 response|2 groups #0 response", Gc];
        }
      }
      class Gc extends H {
        constructor(e) {
          super(), this.groups = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Gc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Gc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Gc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Gc, e, t);
        }
        static $() {
          return ["SemanticFileGroups|1 groups #0*|2 summary 9?", zc];
        }
      }
      class zc extends H {
        constructor(e) {
          super(), this.title = "", this.description = "", this.files = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new zc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new zc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new zc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(zc, e, t);
        }
        static $() {
          return ["SemanticFileGroup|1 title 9|2 description 9|3 files 9*"];
        }
      }
      class Hc extends H {
        constructor(e) {
          super(), this.contextItems = [], this.modelName = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Hc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Hc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Hc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Hc, e, t);
        }
        static $() {
          return ["CountTokensRequest|1 context_items #0*|2 model_name 9", G.xJ];
        }
      }
      class Wc extends H {
        constructor(e) {
          super(), this.relativeWorkspacePath = "", this.count = 0, this.lineCount = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Wc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Wc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Wc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Wc, e, t);
        }
        static $() {
          return ["ContextItemTokenDetail|1 relative_workspace_path 9|2 count 5|3 line_count 5"];
        }
      }
      class Kc extends H {
        constructor(e) {
          super(), this.count = 0, this.tokenDetails = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Kc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Kc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Kc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Kc, e, t);
        }
        static $() {
          return ["CountTokensResponse|1 count 5|2 token_details #0*", Wc];
        }
      }
      class Vc extends H {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Vc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Vc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Vc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Vc, e, t);
        }
        static $() {
          return ["GetModelLabelsRequest"];
        }
      }
      class Yc extends H {
        constructor(e) {
          super(), this.modelLabels = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Yc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Yc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Yc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Yc, e, t);
        }
        static $() {
          return ["GetModelLabelsResponse|1 model_labels #0*", Zc];
        }
      }
      class Zc extends H {
        constructor(e) {
          super(), this.name = "", this.label = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Zc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Zc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Zc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Zc, e, t);
        }
        static $() {
          return ["GetModelLabelsResponse.ModelLabel|1 name 9|2 label 9|3 short_label 9?|4 supports_agent 8?"];
        }
      }
      class Qc extends H {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Qc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Qc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Qc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Qc, e, t);
        }
        static $() {
          return ["GetLastDefaultModelNudgeRequest"];
        }
      }
      class Xc extends H {
        constructor(e) {
          super(), this.nudgeDate = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Xc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Xc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Xc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Xc, e, t);
        }
        static $() {
          return ["GetLastDefaultModelNudgeResponse|1 nudge_date 9"];
        }
      }
      class el extends H {
        constructor(e) {
          super(), this.startupOpportunity = tl.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new el().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new el().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new el().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(el, e, t);
        }
        static $() {
          return ["GetDefaultModelNudgeDataRequest|1 startup_opportunity #0|2 current_model #1", tl, u.G4];
        }
      }
      var tl = (0, v.QT)(n.proto3, z, "GetDefaultModelNudgeDataRequest.StartupOpportunity", [[0, "UNSPECIFIED"], [1, "FIRST_OPEN"], [2, "REOPEN"]], 1);
      class rl extends H {
        constructor(e) {
          super(), this.nudgeDate = "", this.shouldDefaultSwitchOnNewChat = !1, this.modelsWithNoDefaultSwitch = [], this.conversionModelOverride = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new rl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new rl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new rl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(rl, e, t);
        }
        static $() {
          return ["GetDefaultModelNudgeDataResponse|1 nudge_date 9|2 should_default_switch_on_new_chat 8|3 models_with_no_default_switch 9*|4 conversion_model_override 9|5 initial_model #0|6 application_open_model_switch #1", nl, sl];
        }
      }
      class nl extends H {
        constructor(e) {
          super(), this.modelId = "", this.parameters = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new nl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new nl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new nl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(nl, e, t);
        }
        static $() {
          return ["GetDefaultModelNudgeDataResponse.InitialModel|1 model_id 9|2 parameters #0*", u.SR];
        }
      }
      class sl extends H {
        constructor(e) {
          super(), this.nudgeId = "", this.experimentName = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new sl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new sl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new sl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(sl, e, t);
        }
        static $() {
          return ["GetDefaultModelNudgeDataResponse.ApplicationOpenModelSwitch|1 nudge_id 9|2 experiment_name 9|3 target_model #0", nl];
        }
      }
      class ol extends H {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ol().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ol().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ol().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ol, e, t);
        }
        static $() {
          return ["GetDefaultModelRequest"];
        }
      }
      class il extends H {
        constructor(e) {
          super(), this.model = "", this.thinkingModel = "", this.maxMode = !1, this.nextDefaultSetDate = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new il().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new il().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new il().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(il, e, t);
        }
        static $() {
          return ["GetDefaultModelResponse|1 model 9|2 thinking_model 9|3 max_mode 8|4 next_default_set_date 9"];
        }
      }
      class al extends H {
        constructor(e) {
          super(), this.action = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new al().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new al().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new al().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(al, e, t);
        }
        static $() {
          return ["CloudSetupBlockerAction|1 url 9 action|2 open_privacy_settings #0 action|3 open_github_connect #0 action|4 open_repo_picker #0 action", n.Empty];
        }
      }
      class cl extends H {
        constructor(e) {
          super(), this.id = "", this.icon = "", this.ctaLabel = "", this.checklistTitle = "", this.checklistDescription = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new cl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new cl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new cl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(cl, e, t);
        }
        static $() {
          return ["CloudSetupBlocker|1 id 9|2 icon 9|3 action #0|4 cta_label 9|7 checklist_title 9|8 checklist_description 9", al];
        }
      }
      class ll extends H {
        constructor(e) {
          super(), this.selectedTargetRepoUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ll().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ll().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ll().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ll, e, t);
        }
        static $() {
          return ["GetCloudSetupBlockersRequest|1 selected_target_repo_url 9"];
        }
      }
      class ul extends H {
        constructor(e) {
          super(), this.pending = [], this.completed = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ul().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ul().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ul().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ul, e, t);
        }
        static $() {
          return ["GetCloudSetupBlockersResponse|1 pending #0*|2 completed #0*", cl];
        }
      }
      class dl extends H {
        constructor(e) {
          super(), this.accessKey = "", this.secretKey = "", this.region = "", this.modelName = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new dl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new dl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new dl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(dl, e, t);
        }
        static $() {
          return ["TestBedrockCredentialsRequest|1 access_key 9|2 secret_key 9|3 region 9|4 model_name 9"];
        }
      }
      class pl extends H {
        constructor(e) {
          super(), this.success = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new pl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new pl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new pl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(pl, e, t);
        }
        static $() {
          return ["TestBedrockCredentialsResponse|1 success 8|2 error 9?"];
        }
      }
      class ml extends H {
        constructor(e) {
          super(), this.start = 0, this.end = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ml().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ml().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ml().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ml, e, t);
        }
        static $() {
          return ["CommitLineRange|1 start 5|2 end 5|3 absolute_start 5?|4 absolute_end 5?"];
        }
      }
      class hl extends H {
        constructor(e) {
          super(), this.operationType = "", this.ranges = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new hl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new hl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new hl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(hl, e, t);
        }
        static $() {
          return ["RangeGroup|1 conversation_id 9?|2 model 9?|3 operation_type 9|4 ranges #0*|5 request_id 9?", ml];
        }
      }
      class fl extends H {
        constructor(e) {
          super(), this.filePath = "", this.groups = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new fl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new fl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new fl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(fl, e, t);
        }
        static $() {
          return ["FileRangeAnnotations|1 file_path 9|2 groups #0*", hl];
        }
      }
      class gl extends H {
        constructor(e) {
          super(), this.commitHash = "", this.totalLinesAdded = 0, this.totalLinesDeleted = 0, this.tabLinesAdded = 0, this.tabLinesDeleted = 0, this.composerLinesAdded = 0, this.composerLinesDeleted = 0, this.nonAiLinesAdded = 0, this.nonAiLinesDeleted = 0, this.changeIds = [], this.rangeAnnotations = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new gl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new gl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new gl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(gl, e, t);
        }
        static $() {
          return ["ReportCommitAiAnalyticsRequest|1 commit_hash 9|2 total_lines_added 5|3 total_lines_deleted 5|4 tab_lines_added 5|5 tab_lines_deleted 5|6 composer_lines_added 5|7 composer_lines_deleted 5|8 branch_name 9?|9 is_primary_branch 8?|10 repo_name 9?|11 non_ai_lines_added 5|12 non_ai_lines_deleted 5|13 change_ids 9*|14 message 9?|15 commit_ts 3?|16 range_annotations #0*|17 commit_source 9?", fl];
        }
      }
      class yl extends H {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new yl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new yl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new yl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(yl, e, t);
        }
        static $() {
          return ["ReportCommitAiAnalyticsResponse"];
        }
      }
      class wl extends H {
        constructor(e) {
          super(), this.changes = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new wl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new wl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new wl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(wl, e, t);
        }
        static $() {
          return ["ReportAiCodeChangeMetricsRequest|1 changes #0*", vl];
        }
      }
      class vl extends H {
        constructor(e) {
          super(), this.changeId = "", this.source = "", this.metadata = [], this.totalLinesAdded = 0, this.totalLinesDeleted = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new vl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new vl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new vl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(vl, e, t);
        }
        static $() {
          return ["AiCodeChange|1 change_id 9|2 source 9|3 metadata #0*|4 model 9?|5 total_lines_added 5|6 total_lines_deleted 5", Ql];
        }
      }
      class _l extends H {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _l().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _l().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _l().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_l, e, t);
        }
        static $() {
          return ["ReportAiCodeChangeMetricsResponse"];
        }
      }
      class bl extends H {
        constructor(e) {
          super(), this.sampleStart = n.protoInt64.zero, this.sampleEnd = n.protoInt64.zero, this.numSubsamples = 0, this.windowSeq = n.protoInt64.zero, this.sessionId = "", this.rows = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new bl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new bl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new bl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(bl, e, t);
        }
        static $() {
          return ["ReportProcessMetricsRequest|1 sample_start 3|2 sample_end 3|3 num_subsamples 5|4 window_seq 3|5 session_id 9|6 rows #0*|7 os 9?|8 os_version 9?|9 arch 9?|10 client_version 9?|11 client_id 9?", Sl];
        }
      }
      class Sl extends H {
        constructor(e) {
          super(), this.pid = 0, this.ppid = 0, this.name = "", this.extensionId = "", this.cpuTimeMsSample = n.protoInt64.zero, this.sampleAvgMemMb = 0, this.samplePeakMemMb = 0, this.sessionPeakMemMb = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Sl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Sl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Sl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Sl, e, t);
        }
        static $() {
          return ["ProcessMetricsRowRequest|1 pid 5|2 ppid 5|3 name 9|4 extension_id 9|5 cpu_time_ms_sample 3|6 sample_avg_mem_mb 1|7 sample_peak_mem_mb 1|8 session_peak_mem_mb 1|9 process_name_hash 9?"];
        }
      }
      class kl extends H {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new kl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new kl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new kl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(kl, e, t);
        }
        static $() {
          return ["ReportProcessMetricsResponse"];
        }
      }
      class Il extends H {
        constructor(e) {
          super(), this.sampleStart = n.protoInt64.zero, this.sampleEnd = n.protoInt64.zero, this.numSubsamples = 0, this.sessionId = "", this.rows = [], this.os = "", this.arch = "", this.clientVersion = "", this.origin = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Il().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Il().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Il().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Il, e, t);
        }
        static $() {
          return ["ReportProcessMetricsV2Request|1 sample_start 3|2 sample_end 3|3 num_subsamples 5|4 session_id 9|5 rows #0*|6 os 9|7 arch 9|8 client_version 9|9 origin 9", xl];
        }
      }
      class xl extends H {
        constructor(e) {
          super(), this.pid = 0, this.ppid = 0, this.processName = "", this.extensionId = "", this.processNameHash = "", this.sampleCpuTimeMs = n.protoInt64.zero, this.sampleAvgMemMb = 0, this.samplePeakMemMb = 0, this.sessionPeakMemMb = 0, this.memoryDuringSamplePeakMb = 0, this.cpuDuringSamplePeakPct = 0, this.argv = [], this.ownerAgentId = "", this.requestId = "", this.rendererRole = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xl, e, t);
        }
        static $() {
          return ["ProcessMetricsV2RowRequest|1 pid 5|2 ppid 5|3 process_name 9|4 extension_id 9|5 process_name_hash 9|6 sample_cpu_time_ms 3|7 sample_avg_mem_mb 1|8 sample_peak_mem_mb 1|9 session_peak_mem_mb 1|10 memory_during_sample_peak_mb 1|11 cpu_during_sample_peak_pct 1|12 argv 9*|13 owner_agent_id 9|14 request_id 9|15 renderer_role 9"];
        }
      }
      class El extends H {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new El().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new El().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new El().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(El, e, t);
        }
        static $() {
          return ["ReportProcessMetricsV2Response"];
        }
      }
      class Cl extends H {
        constructor(e) {
          super(), this.sampleStart = n.protoInt64.zero, this.sampleEnd = n.protoInt64.zero, this.numSubsamples = 0, this.sampleSeqno = n.protoInt64.zero, this.sessionId = "", this.rows = [], this.os = "", this.osVersion = "", this.arch = "", this.clientVersion = "", this.clientId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Cl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Cl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Cl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Cl, e, t);
        }
        static $() {
          return ["ReportSandProcessMetricsRequest|1 sample_start 3|2 sample_end 3|3 num_subsamples 5|4 sample_seqno 3|5 session_id 9|6 rows #0*|7 os 9|8 os_version 9|9 arch 9|10 client_version 9|11 client_id 9", Tl];
        }
      }