UpdateCanvasShareAccessRequest = class _UpdateCanvasShareAccessRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.storeId = "";
        this.canvasId = "";
        this.principals = [];
        this.expectedStateToken = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateCanvasShareAccessRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateCanvasShareAccessRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateCanvasShareAccessRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateCanvasShareAccessRequest, a, b2);
      }
      static $() {
        return ["UpdateCanvasShareAccessRequest|1 store_id 9|2 canvas_id 9|3 principals #0*|4 expected_state_token 9", CanvasAccessPrincipal];
      }
    };
    UpdateCanvasShareAccessResponse = class _UpdateCanvasShareAccessResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateCanvasShareAccessResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateCanvasShareAccessResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateCanvasShareAccessResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateCanvasShareAccessResponse, a, b2);
      }
      static $() {
        return ["UpdateCanvasShareAccessResponse|1 state #0", CanvasShareAccessState];
      }
    };
    DeleteCanvasRequest = class _DeleteCanvasRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.storeId = "";
        this.canvasId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteCanvasRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteCanvasRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteCanvasRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteCanvasRequest, a, b2);
      }
      static $() {
        return ["DeleteCanvasRequest|1 store_id 9|2 canvas_id 9"];
      }
    };
    DeleteCanvasResponse = class _DeleteCanvasResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteCanvasResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteCanvasResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteCanvasResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteCanvasResponse, a, b2);
      }
      static $() {
        return ["DeleteCanvasResponse"];
      }
    };
    RenameCanvasRequest = class _RenameCanvasRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.storeId = "";
        this.canvasId = "";
        this.title = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RenameCanvasRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RenameCanvasRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RenameCanvasRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RenameCanvasRequest, a, b2);
      }
      static $() {
        return ["RenameCanvasRequest|1 store_id 9|2 canvas_id 9|3 title 9"];
      }
    };
    RenameCanvasResponse = class _RenameCanvasResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.title = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RenameCanvasResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RenameCanvasResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RenameCanvasResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RenameCanvasResponse, a, b2);
      }
      static $() {
        return ["RenameCanvasResponse|1 title 9"];
      }
    };
    ShareConversationRequest = class _ShareConversationRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.conversationId = "";
        this.title = "";
        this.visibility = SharedConversationVisibility.UNSPECIFIED;
        this.messages = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ShareConversationRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ShareConversationRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ShareConversationRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ShareConversationRequest, a, b2);
      }
      static $() {
        return ["ShareConversationRequest|1 conversation_id 9|2 title 9|3 visibility #0|4 messages #1*|5 latest_plan #2?", SharedConversationVisibility, ConversationMessage, SharedConversationLatestPlan];
      }
    };
    ShareConversationResponse = class _ShareConversationResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.shareId = "";
        this.shareUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ShareConversationResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ShareConversationResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ShareConversationResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ShareConversationResponse, a, b2);
      }
      static $() {
        return ["ShareConversationResponse|1 share_id 9|2 share_url 9|3 redactions 5?"];
      }
    };
    GetSharedConversationRequest = class _GetSharedConversationRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.shareId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetSharedConversationRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetSharedConversationRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetSharedConversationRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetSharedConversationRequest, a, b2);
      }
      static $() {
        return ["GetSharedConversationRequest|1 share_id 9"];
      }
    };
    GetSharedConversationResponse = class _GetSharedConversationResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.messages = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetSharedConversationResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetSharedConversationResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetSharedConversationResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetSharedConversationResponse, a, b2);
      }
      static $() {
        return ["GetSharedConversationResponse|1 metadata #0|2 messages #1*|3 latest_plan #2?", SharedConversationMetadata, ConversationMessage, SharedConversationLatestPlan];
      }
    };
    ListSharedConversationsRequest = class _ListSharedConversationsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.visibilities = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListSharedConversationsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListSharedConversationsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListSharedConversationsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListSharedConversationsRequest, a, b2);
      }
      static $() {
        return ["ListSharedConversationsRequest|1 visibility #0?|2 creator_id 5?|3 created_before 9?|4 visibilities #0*|5 team_id 5?|6 conversation_id 9?", SharedConversationVisibility];
      }
    };
    ListSharedConversationsResponse = class _ListSharedConversationsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.shares = [];
        this.hasMore = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListSharedConversationsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListSharedConversationsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListSharedConversationsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListSharedConversationsResponse, a, b2);
      }
      static $() {
        return ["ListSharedConversationsResponse|1 shares #0*|2 has_more 8", SharedConversationMetadata];
      }
    };
    DeleteSharedConversationRequest = class _DeleteSharedConversationRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.shareId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteSharedConversationRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteSharedConversationRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteSharedConversationRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteSharedConversationRequest, a, b2);
      }
      static $() {
        return ["DeleteSharedConversationRequest|1 share_id 9"];
      }
    };
    DeleteSharedConversationResponse = class _DeleteSharedConversationResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.success = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteSharedConversationResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteSharedConversationResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteSharedConversationResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteSharedConversationResponse, a, b2);
      }
      static $() {
        return ["DeleteSharedConversationResponse|1 success 8"];
      }
    };
    UpdateSharedConversationVisibilityRequest = class _UpdateSharedConversationVisibilityRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.shareId = "";
        this.visibility = SharedConversationVisibility.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateSharedConversationVisibilityRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateSharedConversationVisibilityRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateSharedConversationVisibilityRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateSharedConversationVisibilityRequest, a, b2);
      }
      static $() {
        return ["UpdateSharedConversationVisibilityRequest|1 share_id 9|2 visibility #0", SharedConversationVisibility];
      }
    };
    UpdateSharedConversationVisibilityResponse = class _UpdateSharedConversationVisibilityResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.success = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateSharedConversationVisibilityResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateSharedConversationVisibilityResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateSharedConversationVisibilityResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateSharedConversationVisibilityResponse, a, b2);
      }
      static $() {
        return ["UpdateSharedConversationVisibilityResponse|1 success 8"];
      }
    };
    GetPublicSharedConversationRequest = class _GetPublicSharedConversationRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.shareId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetPublicSharedConversationRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetPublicSharedConversationRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetPublicSharedConversationRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPublicSharedConversationRequest, a, b2);
      }
      static $() {
        return ["GetPublicSharedConversationRequest|1 share_id 9"];
      }
    };
    GetPublicSharedConversationResponse = class _GetPublicSharedConversationResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.messages = [];
        this.allowIndexing = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetPublicSharedConversationResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetPublicSharedConversationResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetPublicSharedConversationResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPublicSharedConversationResponse, a, b2);
      }
      static $() {
        return ["GetPublicSharedConversationResponse|1 metadata #0|2 messages #1*|3 allow_indexing 8|4 latest_plan #2?", SharedConversationMetadata, ConversationMessage, SharedConversationLatestPlan];
      }
    };
    GetTeamSharedConversationSettingsRequest = class _GetTeamSharedConversationSettingsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamSharedConversationSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamSharedConversationSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamSharedConversationSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamSharedConversationSettingsRequest, a, b2);
      }
      static $() {
        return ["GetTeamSharedConversationSettingsRequest|1 team_id 5"];
      }
    };
    GetTeamSharedConversationSettingsResponse = class _GetTeamSharedConversationSettingsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamSharedConversationSettingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamSharedConversationSettingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamSharedConversationSettingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamSharedConversationSettingsResponse, a, b2);
      }
      static $() {
        return ["GetTeamSharedConversationSettingsResponse|1 settings #0", SharedConversationSettings];
      }
    };
    UpdateTeamSharedConversationSettingsRequest = class _UpdateTeamSharedConversationSettingsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamSharedConversationSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamSharedConversationSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamSharedConversationSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamSharedConversationSettingsRequest, a, b2);
      }
      static $() {
        return ["UpdateTeamSharedConversationSettingsRequest|1 team_id 5|2 settings #0", SharedConversationSettings];
      }
    };
    UpdateTeamSharedConversationSettingsResponse = class _UpdateTeamSharedConversationSettingsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamSharedConversationSettingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamSharedConversationSettingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamSharedConversationSettingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamSharedConversationSettingsResponse, a, b2);
      }
      static $() {
        return ["UpdateTeamSharedConversationSettingsResponse"];
      }
    };
    SmartAutoSettings = class _SmartAutoSettings extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SmartAutoSettings().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SmartAutoSettings().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SmartAutoSettings().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SmartAutoSettings, a, b2);
      }
      static $() {
        return ["SmartAutoSettings|1 enabled 8?|2 optimize_for #0?|3 show_routed_model 8?|4 router_model_grants #1?|5 router_model_pool #2?", SmartAutoOptimizeForSettings, RouterModelGrants, RouterModelPool];
      }
    };
    RouterModelGrants = class _RouterModelGrants extends __protoMessage3116 {
      constructor(data) {
        super();
        this.mcids = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RouterModelGrants().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RouterModelGrants().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RouterModelGrants().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RouterModelGrants, a, b2);
      }
      static $() {
        return ["RouterModelGrants|1 mcids 9*"];
      }
    };
    RouterModelPool = class _RouterModelPool extends __protoMessage3116 {
      constructor(data) {
        super();
        this.type = "";
        this.list = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RouterModelPool().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RouterModelPool().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RouterModelPool().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RouterModelPool, a, b2);
      }
      static $() {
        return ["RouterModelPool|1 type 9|2 list 9*"];
      }
    };
    SmartAutoOptimizeForSettings = class _SmartAutoOptimizeForSettings extends __protoMessage3116 {
      constructor(data) {
        super();
        this.allowedValues = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SmartAutoOptimizeForSettings().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SmartAutoOptimizeForSettings().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SmartAutoOptimizeForSettings().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SmartAutoOptimizeForSettings, a, b2);
      }
      static $() {
        return ["SmartAutoOptimizeForSettings|1 allowed_values 9*"];
      }
    };
    ImposedModelPolicy = class _ImposedModelPolicy extends __protoMessage3116 {
      constructor(data) {
        super();
        this.model = ImposedModel.UNSPECIFIED;
        this.mode = ImposedModelMode.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ImposedModelPolicy().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ImposedModelPolicy().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ImposedModelPolicy().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ImposedModelPolicy, a, b2);
      }
      static $() {
        return ["ImposedModelPolicy|1 model #0|2 mode #1", ImposedModel, ImposedModelMode];
      }
    };
    SmartAutoRequiredModel = class _SmartAutoRequiredModel extends __protoMessage3116 {
      constructor(data) {
        super();
        this.modelId = "";
        this.displayName = "";
        this.severity = SmartAutoModelSeverity.UNSPECIFIED;
        this.blocked = false;
        this.mcid = "";
        this.routerGranted = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SmartAutoRequiredModel().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SmartAutoRequiredModel().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SmartAutoRequiredModel().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SmartAutoRequiredModel, a, b2);
      }
      static $() {
        return ["SmartAutoRequiredModel|1 model_id 9|2 display_name 9|3 severity #0|4 blocked 8|5 mcid 9|6 router_granted 8", SmartAutoModelSeverity];
      }
    };
    SmartAutoMemberTeamConflict = class _SmartAutoMemberTeamConflict extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamNames = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SmartAutoMemberTeamConflict().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SmartAutoMemberTeamConflict().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SmartAutoMemberTeamConflict().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SmartAutoMemberTeamConflict, a, b2);
      }
      static $() {
        return ["SmartAutoMemberTeamConflict|1 model #0|2 team_names 9*", SmartAutoRequiredModel];
      }
    };
    GetTeamSmartAutoSettingsRequest = class _GetTeamSmartAutoSettingsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamSmartAutoSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamSmartAutoSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamSmartAutoSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamSmartAutoSettingsRequest, a, b2);
      }
      static $() {
        return ["GetTeamSmartAutoSettingsRequest|1 team_id 5"];
      }
    };
    GetTeamSmartAutoSettingsResponse = class _GetTeamSmartAutoSettingsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.canEnable = false;
        this.requiredModels = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamSmartAutoSettingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamSmartAutoSettingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamSmartAutoSettingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamSmartAutoSettingsResponse, a, b2);
      }
      static $() {
        return ["GetTeamSmartAutoSettingsResponse|1 settings #0|2 can_enable 8|3 required_models #1*|4 new_chat_nudge_all_to_smart_auto 8?|5 models_auto_only 8?|6 new_chat_nudge_all_to_smart_auto_optimize_for 9?|7 imposed_model_policy #2", SmartAutoSettings, SmartAutoRequiredModel, ImposedModelPolicy];
      }
    };
    UpdateTeamSmartAutoSettingsRequest = class _UpdateTeamSmartAutoSettingsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamSmartAutoSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamSmartAutoSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamSmartAutoSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamSmartAutoSettingsRequest, a, b2);
      }
      static $() {
        return ["UpdateTeamSmartAutoSettingsRequest|1 team_id 5|2 settings #0|3 new_chat_nudge_all_to_smart_auto 8?|4 models_auto_only 8?|5 new_chat_nudge_all_to_smart_auto_optimize_for 9?|6 imposed_model_policy #1", SmartAutoSettings, ImposedModelPolicy];
      }
    };
    UpdateTeamSmartAutoSettingsResponse = class _UpdateTeamSmartAutoSettingsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamSmartAutoSettingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamSmartAutoSettingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamSmartAutoSettingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamSmartAutoSettingsResponse, a, b2);
      }
      static $() {
        return ["UpdateTeamSmartAutoSettingsResponse"];
      }
    };
    GetTeamPromptCachingSettingsRequest = class _GetTeamPromptCachingSettingsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamPromptCachingSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamPromptCachingSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamPromptCachingSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamPromptCachingSettingsRequest, a, b2);
      }
      static $() {
        return ["GetTeamPromptCachingSettingsRequest|1 team_id 5"];
      }
    };
    GetTeamPromptCachingSettingsResponse = class _GetTeamPromptCachingSettingsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.claudeCacheTtl = ClaudeCacheTtlPolicy.UNSPECIFIED;
        this.canConfigure = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamPromptCachingSettingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamPromptCachingSettingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamPromptCachingSettingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamPromptCachingSettingsResponse, a, b2);
      }
      static $() {
        return ["GetTeamPromptCachingSettingsResponse|1 claude_cache_ttl #0|2 can_configure 8", ClaudeCacheTtlPolicy];
      }
    };
    UpdateTeamPromptCachingSettingsRequest = class _UpdateTeamPromptCachingSettingsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.claudeCacheTtl = ClaudeCacheTtlPolicy.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamPromptCachingSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamPromptCachingSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamPromptCachingSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamPromptCachingSettingsRequest, a, b2);
      }
      static $() {
        return ["UpdateTeamPromptCachingSettingsRequest|1 team_id 5|2 claude_cache_ttl #0", ClaudeCacheTtlPolicy];
      }
    };
    UpdateTeamPromptCachingSettingsResponse = class _UpdateTeamPromptCachingSettingsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamPromptCachingSettingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamPromptCachingSettingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamPromptCachingSettingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamPromptCachingSettingsResponse, a, b2);
      }
      static $() {
        return ["UpdateTeamPromptCachingSettingsResponse"];
      }
    };
    ResetTeamAgentRunModeToAutoReviewRequest = class _ResetTeamAgentRunModeToAutoReviewRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ResetTeamAgentRunModeToAutoReviewRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ResetTeamAgentRunModeToAutoReviewRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ResetTeamAgentRunModeToAutoReviewRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ResetTeamAgentRunModeToAutoReviewRequest, a, b2);
      }
      static $() {
        return ["ResetTeamAgentRunModeToAutoReviewRequest|1 team_id 5"];
      }
    };
    ResetTeamAgentRunModeToAutoReviewResponse = class _ResetTeamAgentRunModeToAutoReviewResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.issuedAtMs = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ResetTeamAgentRunModeToAutoReviewResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ResetTeamAgentRunModeToAutoReviewResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ResetTeamAgentRunModeToAutoReviewResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ResetTeamAgentRunModeToAutoReviewResponse, a, b2);
      }
      static $() {
        return ["ResetTeamAgentRunModeToAutoReviewResponse|1 issued_at_ms 3"];
      }
    };
    GetUserSmartAutoSettingsRequest = class _GetUserSmartAutoSettingsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetUserSmartAutoSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetUserSmartAutoSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetUserSmartAutoSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetUserSmartAutoSettingsRequest, a, b2);
      }
      static $() {
        return ["GetUserSmartAutoSettingsRequest"];
      }
    };