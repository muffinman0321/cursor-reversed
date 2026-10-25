WriteGitBranchNameRequest = class _WriteGitBranchNameRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.diffs = "";
        this.credentials = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WriteGitBranchNameRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WriteGitBranchNameRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WriteGitBranchNameRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WriteGitBranchNameRequest, a, b2);
      }
      static $() {
        return ["WriteGitBranchNameRequest|1 diffs 9|2 context 9?|3 conversation_id 9?|4 api_key_credentials #0 credentials|5 azure_credentials #1 credentials|6 bedrock_credentials #2 credentials", ApiKeyCredentials, AzureCredentials, BedrockCredentials];
      }
    };
    WriteGitBranchNameResponse = class _WriteGitBranchNameResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.branchName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WriteGitBranchNameResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WriteGitBranchNameResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WriteGitBranchNameResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WriteGitBranchNameResponse, a, b2);
      }
      static $() {
        return ["WriteGitBranchNameResponse|1 branch_name 9"];
      }
    };
    KeepComposerCacheWarmRequest = class _KeepComposerCacheWarmRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.requestId = "";
        this.isComposerVisible = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _KeepComposerCacheWarmRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _KeepComposerCacheWarmRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _KeepComposerCacheWarmRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_KeepComposerCacheWarmRequest, a, b2);
      }
      static $() {
        return ["KeepComposerCacheWarmRequest|1 request #0|2 request_id 9|3 is_composer_visible 8", GetComposerChatRequest];
      }
    };
    KeepComposerCacheWarmResponse = class _KeepComposerCacheWarmResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.didKeepWarm = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _KeepComposerCacheWarmResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _KeepComposerCacheWarmResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _KeepComposerCacheWarmResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_KeepComposerCacheWarmResponse, a, b2);
      }
      static $() {
        return ["KeepComposerCacheWarmResponse|1 did_keep_warm 8"];
      }
    };
    GetDiffReviewRequest = class _GetDiffReviewRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.diffs = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetDiffReviewRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetDiffReviewRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetDiffReviewRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetDiffReviewRequest, a, b2);
      }
      static $() {
        return ["GetDiffReviewRequest|1 diffs #0*|2 model 9?", GetDiffReviewRequest_SimpleFileDiff];
      }
    };
    GetDiffReviewRequest_SimpleFileDiff = class _GetDiffReviewRequest_SimpleFileDiff extends __protoMessage3140 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.chunks = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetDiffReviewRequest_SimpleFileDiff().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetDiffReviewRequest_SimpleFileDiff().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetDiffReviewRequest_SimpleFileDiff().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetDiffReviewRequest_SimpleFileDiff, a, b2);
      }
      static $() {
        return ["GetDiffReviewRequest.SimpleFileDiff|1 relative_workspace_path 9|2 chunks #0*", GetDiffReviewRequest_SimpleFileDiff_Chunk];
      }
    };
    GetDiffReviewRequest_SimpleFileDiff_Chunk = class _GetDiffReviewRequest_SimpleFileDiff_Chunk extends __protoMessage3140 {
      constructor(data) {
        super();
        this.oldLines = [];
        this.newLines = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetDiffReviewRequest_SimpleFileDiff_Chunk().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetDiffReviewRequest_SimpleFileDiff_Chunk().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetDiffReviewRequest_SimpleFileDiff_Chunk().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetDiffReviewRequest_SimpleFileDiff_Chunk, a, b2);
      }
      static $() {
        return ["GetDiffReviewRequest.SimpleFileDiff.Chunk|1 old_lines 9*|2 new_lines 9*|3 old_range #0|4 new_range #0", LineRange];
      }
    };
    StreamDiffReviewResponse = class _StreamDiffReviewResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.response = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamDiffReviewResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamDiffReviewResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamDiffReviewResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamDiffReviewResponse, a, b2);
      }
      static $() {
        return ["StreamDiffReviewResponse|1 text 9 response|2 groups #0 response", SemanticDiffGroups];
      }
    };
    SemanticDiffGroups = class _SemanticDiffGroups extends __protoMessage3140 {
      constructor(data) {
        super();
        this.groups = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SemanticDiffGroups().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SemanticDiffGroups().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SemanticDiffGroups().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SemanticDiffGroups, a, b2);
      }
      static $() {
        return ["SemanticDiffGroups|1 groups #0*|2 summary 9?", SemanticDiffGroup];
      }
    };
    SemanticDiffGroup = class _SemanticDiffGroup extends __protoMessage3140 {
      constructor(data) {
        super();
        this.description = "";
        this.diffs = [];
        this.title = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SemanticDiffGroup().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SemanticDiffGroup().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SemanticDiffGroup().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SemanticDiffGroup, a, b2);
      }
      static $() {
        return ["SemanticDiffGroup|1 description 9|2 diffs #0*|3 title 9", SemanticDiffReference];
      }
    };
    SemanticDiffReference = class _SemanticDiffReference extends __protoMessage3140 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.chunkIndex = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SemanticDiffReference().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SemanticDiffReference().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SemanticDiffReference().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SemanticDiffReference, a, b2);
      }
      static $() {
        return ["SemanticDiffReference|1 relative_workspace_path 9|2 chunk_index 5"];
      }
    };
    StreamDiffReviewByFileResponse = class _StreamDiffReviewByFileResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.response = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamDiffReviewByFileResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamDiffReviewByFileResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamDiffReviewByFileResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamDiffReviewByFileResponse, a, b2);
      }
      static $() {
        return ["StreamDiffReviewByFileResponse|1 text 9 response|2 groups #0 response", SemanticFileGroups];
      }
    };
    SemanticFileGroups = class _SemanticFileGroups extends __protoMessage3140 {
      constructor(data) {
        super();
        this.groups = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SemanticFileGroups().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SemanticFileGroups().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SemanticFileGroups().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SemanticFileGroups, a, b2);
      }
      static $() {
        return ["SemanticFileGroups|1 groups #0*|2 summary 9?", SemanticFileGroup];
      }
    };
    SemanticFileGroup = class _SemanticFileGroup extends __protoMessage3140 {
      constructor(data) {
        super();
        this.title = "";
        this.description = "";
        this.files = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SemanticFileGroup().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SemanticFileGroup().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SemanticFileGroup().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SemanticFileGroup, a, b2);
      }
      static $() {
        return ["SemanticFileGroup|1 title 9|2 description 9|3 files 9*"];
      }
    };
    CountTokensRequest = class _CountTokensRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.contextItems = [];
        this.modelName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CountTokensRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CountTokensRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CountTokensRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CountTokensRequest, a, b2);
      }
      static $() {
        return ["CountTokensRequest|1 context_items #0*|2 model_name 9", ContextItem];
      }
    };
    ContextItemTokenDetail = class _ContextItemTokenDetail extends __protoMessage3140 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.count = 0;
        this.lineCount = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ContextItemTokenDetail().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ContextItemTokenDetail().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ContextItemTokenDetail().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextItemTokenDetail, a, b2);
      }
      static $() {
        return ["ContextItemTokenDetail|1 relative_workspace_path 9|2 count 5|3 line_count 5"];
      }
    };
    CountTokensResponse = class _CountTokensResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.count = 0;
        this.tokenDetails = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CountTokensResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CountTokensResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CountTokensResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CountTokensResponse, a, b2);
      }
      static $() {
        return ["CountTokensResponse|1 count 5|2 token_details #0*", ContextItemTokenDetail];
      }
    };
    GetModelLabelsRequest = class _GetModelLabelsRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetModelLabelsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetModelLabelsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetModelLabelsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetModelLabelsRequest, a, b2);
      }
      static $() {
        return ["GetModelLabelsRequest"];
      }
    };
    GetModelLabelsResponse = class _GetModelLabelsResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.modelLabels = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetModelLabelsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetModelLabelsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetModelLabelsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetModelLabelsResponse, a, b2);
      }
      static $() {
        return ["GetModelLabelsResponse|1 model_labels #0*", GetModelLabelsResponse_ModelLabel];
      }
    };
    GetModelLabelsResponse_ModelLabel = class _GetModelLabelsResponse_ModelLabel extends __protoMessage3140 {
      constructor(data) {
        super();
        this.name = "";
        this.label = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetModelLabelsResponse_ModelLabel().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetModelLabelsResponse_ModelLabel().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetModelLabelsResponse_ModelLabel().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetModelLabelsResponse_ModelLabel, a, b2);
      }
      static $() {
        return ["GetModelLabelsResponse.ModelLabel|1 name 9|2 label 9|3 short_label 9?|4 supports_agent 8?"];
      }
    };
    GetLastDefaultModelNudgeRequest = class _GetLastDefaultModelNudgeRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetLastDefaultModelNudgeRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetLastDefaultModelNudgeRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetLastDefaultModelNudgeRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetLastDefaultModelNudgeRequest, a, b2);
      }
      static $() {
        return ["GetLastDefaultModelNudgeRequest"];
      }
    };
    GetLastDefaultModelNudgeResponse = class _GetLastDefaultModelNudgeResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.nudgeDate = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetLastDefaultModelNudgeResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetLastDefaultModelNudgeResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetLastDefaultModelNudgeResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetLastDefaultModelNudgeResponse, a, b2);
      }
      static $() {
        return ["GetLastDefaultModelNudgeResponse|1 nudge_date 9"];
      }
    };
    GetDefaultModelNudgeDataRequest = class _GetDefaultModelNudgeDataRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.startupOpportunity = GetDefaultModelNudgeDataRequest_StartupOpportunity.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetDefaultModelNudgeDataRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetDefaultModelNudgeDataRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetDefaultModelNudgeDataRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetDefaultModelNudgeDataRequest, a, b2);
      }
      static $() {
        return ["GetDefaultModelNudgeDataRequest|1 startup_opportunity #0|2 current_model #1", GetDefaultModelNudgeDataRequest_StartupOpportunity, RequestedModel];
      }
    };
    GetDefaultModelNudgeDataRequest_StartupOpportunity = enumType2(proto3, __protoPackage149, "GetDefaultModelNudgeDataRequest.StartupOpportunity", [[0, "UNSPECIFIED"], [1, "FIRST_OPEN"], [2, "REOPEN"]], 1);
    GetDefaultModelNudgeDataResponse = class _GetDefaultModelNudgeDataResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.nudgeDate = "";
        this.shouldDefaultSwitchOnNewChat = false;
        this.modelsWithNoDefaultSwitch = [];
        this.conversionModelOverride = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetDefaultModelNudgeDataResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetDefaultModelNudgeDataResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetDefaultModelNudgeDataResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetDefaultModelNudgeDataResponse, a, b2);
      }
      static $() {
        return ["GetDefaultModelNudgeDataResponse|1 nudge_date 9|2 should_default_switch_on_new_chat 8|3 models_with_no_default_switch 9*|4 conversion_model_override 9|5 initial_model #0|6 application_open_model_switch #1", GetDefaultModelNudgeDataResponse_InitialModel, GetDefaultModelNudgeDataResponse_ApplicationOpenModelSwitch];
      }
    };
    GetDefaultModelNudgeDataResponse_InitialModel = class _GetDefaultModelNudgeDataResponse_InitialModel extends __protoMessage3140 {
      constructor(data) {
        super();
        this.modelId = "";
        this.parameters = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetDefaultModelNudgeDataResponse_InitialModel().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetDefaultModelNudgeDataResponse_InitialModel().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetDefaultModelNudgeDataResponse_InitialModel().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetDefaultModelNudgeDataResponse_InitialModel, a, b2);
      }
      static $() {
        return ["GetDefaultModelNudgeDataResponse.InitialModel|1 model_id 9|2 parameters #0*", RequestedModel_ModelParameterValue];
      }
    };
    GetDefaultModelNudgeDataResponse_ApplicationOpenModelSwitch = class _GetDefaultModelNudgeDataResponse_ApplicationOpenModelSwitch extends __protoMessage3140 {
      constructor(data) {
        super();
        this.nudgeId = "";
        this.experimentName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetDefaultModelNudgeDataResponse_ApplicationOpenModelSwitch().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetDefaultModelNudgeDataResponse_ApplicationOpenModelSwitch().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetDefaultModelNudgeDataResponse_ApplicationOpenModelSwitch().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetDefaultModelNudgeDataResponse_ApplicationOpenModelSwitch, a, b2);
      }
      static $() {
        return ["GetDefaultModelNudgeDataResponse.ApplicationOpenModelSwitch|1 nudge_id 9|2 experiment_name 9|3 target_model #0", GetDefaultModelNudgeDataResponse_InitialModel];
      }
    };
    GetDefaultModelRequest = class _GetDefaultModelRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetDefaultModelRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetDefaultModelRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetDefaultModelRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetDefaultModelRequest, a, b2);
      }
      static $() {
        return ["GetDefaultModelRequest"];
      }
    };
    GetDefaultModelResponse = class _GetDefaultModelResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.model = "";
        this.thinkingModel = "";
        this.maxMode = false;
        this.nextDefaultSetDate = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetDefaultModelResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetDefaultModelResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetDefaultModelResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetDefaultModelResponse, a, b2);
      }
      static $() {
        return ["GetDefaultModelResponse|1 model 9|2 thinking_model 9|3 max_mode 8|4 next_default_set_date 9"];
      }
    };
    CloudSetupBlockerAction = class _CloudSetupBlockerAction extends __protoMessage3140 {
      constructor(data) {
        super();
        this.action = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CloudSetupBlockerAction().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CloudSetupBlockerAction().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CloudSetupBlockerAction().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CloudSetupBlockerAction, a, b2);
      }
      static $() {
        return ["CloudSetupBlockerAction|1 url 9 action|2 open_privacy_settings #0 action|3 open_github_connect #0 action|4 open_repo_picker #0 action", Empty];
      }
    };
    CloudSetupBlocker = class _CloudSetupBlocker extends __protoMessage3140 {
      constructor(data) {
        super();
        this.id = "";
        this.icon = "";
        this.ctaLabel = "";
        this.checklistTitle = "";
        this.checklistDescription = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CloudSetupBlocker().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CloudSetupBlocker().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CloudSetupBlocker().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CloudSetupBlocker, a, b2);
      }
      static $() {
        return ["CloudSetupBlocker|1 id 9|2 icon 9|3 action #0|4 cta_label 9|7 checklist_title 9|8 checklist_description 9", CloudSetupBlockerAction];
      }
    };
    GetCloudSetupBlockersRequest = class _GetCloudSetupBlockersRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.selectedTargetRepoUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetCloudSetupBlockersRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetCloudSetupBlockersRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetCloudSetupBlockersRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetCloudSetupBlockersRequest, a, b2);
      }
      static $() {
        return ["GetCloudSetupBlockersRequest|1 selected_target_repo_url 9"];
      }
    };
    GetCloudSetupBlockersResponse = class _GetCloudSetupBlockersResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.pending = [];
        this.completed = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetCloudSetupBlockersResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetCloudSetupBlockersResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetCloudSetupBlockersResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetCloudSetupBlockersResponse, a, b2);
      }
      static $() {
        return ["GetCloudSetupBlockersResponse|1 pending #0*|2 completed #0*", CloudSetupBlocker];
      }
    };
    TestBedrockCredentialsRequest = class _TestBedrockCredentialsRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.accessKey = "";
        this.secretKey = "";
        this.region = "";
        this.modelName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TestBedrockCredentialsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TestBedrockCredentialsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TestBedrockCredentialsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TestBedrockCredentialsRequest, a, b2);
      }
      static $() {
        return ["TestBedrockCredentialsRequest|1 access_key 9|2 secret_key 9|3 region 9|4 model_name 9"];
      }
    };
    TestBedrockCredentialsResponse = class _TestBedrockCredentialsResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.success = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TestBedrockCredentialsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TestBedrockCredentialsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TestBedrockCredentialsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TestBedrockCredentialsResponse, a, b2);
      }
      static $() {
        return ["TestBedrockCredentialsResponse|1 success 8|2 error 9?"];
      }
    };
    CommitLineRange = class _CommitLineRange extends __protoMessage3140 {
      constructor(data) {
        super();
        this.start = 0;
        this.end = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CommitLineRange().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CommitLineRange().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CommitLineRange().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CommitLineRange, a, b2);
      }
      static $() {
        return ["CommitLineRange|1 start 5|2 end 5|3 absolute_start 5?|4 absolute_end 5?"];
      }
    };
    RangeGroup = class _RangeGroup extends __protoMessage3140 {
      constructor(data) {
        super();
        this.operationType = "";
        this.ranges = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RangeGroup().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RangeGroup().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RangeGroup().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RangeGroup, a, b2);
      }
      static $() {
        return ["RangeGroup|1 conversation_id 9?|2 model 9?|3 operation_type 9|4 ranges #0*|5 request_id 9?", CommitLineRange];
      }
    };
    FileRangeAnnotations = class _FileRangeAnnotations extends __protoMessage3140 {
      constructor(data) {
        super();
        this.filePath = "";
        this.groups = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FileRangeAnnotations().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FileRangeAnnotations().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FileRangeAnnotations().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FileRangeAnnotations, a, b2);
      }
      static $() {
        return ["FileRangeAnnotations|1 file_path 9|2 groups #0*", RangeGroup];
      }
    };
    ReportCommitAiAnalyticsRequest = class _ReportCommitAiAnalyticsRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.commitHash = "";
        this.totalLinesAdded = 0;
        this.totalLinesDeleted = 0;
        this.tabLinesAdded = 0;
        this.tabLinesDeleted = 0;
        this.composerLinesAdded = 0;
        this.composerLinesDeleted = 0;
        this.nonAiLinesAdded = 0;
        this.nonAiLinesDeleted = 0;
        this.changeIds = [];
        this.rangeAnnotations = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReportCommitAiAnalyticsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReportCommitAiAnalyticsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReportCommitAiAnalyticsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportCommitAiAnalyticsRequest, a, b2);
      }
      static $() {
        return ["ReportCommitAiAnalyticsRequest|1 commit_hash 9|2 total_lines_added 5|3 total_lines_deleted 5|4 tab_lines_added 5|5 tab_lines_deleted 5|6 composer_lines_added 5|7 composer_lines_deleted 5|8 branch_name 9?|9 is_primary_branch 8?|10 repo_name 9?|11 non_ai_lines_added 5|12 non_ai_lines_deleted 5|13 change_ids 9*|14 message 9?|15 commit_ts 3?|16 range_annotations #0*|17 commit_source 9?", FileRangeAnnotations];
      }
    };
    ReportCommitAiAnalyticsResponse = class _ReportCommitAiAnalyticsResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReportCommitAiAnalyticsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReportCommitAiAnalyticsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReportCommitAiAnalyticsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportCommitAiAnalyticsResponse, a, b2);
      }
      static $() {
        return ["ReportCommitAiAnalyticsResponse"];
      }
    };