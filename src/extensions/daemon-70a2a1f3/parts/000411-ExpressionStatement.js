GetPostPurchaseMergeOfferResponse = class _GetPostPurchaseMergeOfferResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.offered = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetPostPurchaseMergeOfferResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetPostPurchaseMergeOfferResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetPostPurchaseMergeOfferResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPostPurchaseMergeOfferResponse, a, b2);
      }
      static $() {
        return ["GetPostPurchaseMergeOfferResponse|1 offered 8"];
      }
    };
    PrivateInferenceAssignment = class _PrivateInferenceAssignment extends __protoMessage3116 {
      constructor(data) {
        super();
        this.allTeams = false;
        this.teamIds = [];
        this.groupIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PrivateInferenceAssignment().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PrivateInferenceAssignment().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PrivateInferenceAssignment().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PrivateInferenceAssignment, a, b2);
      }
      static $() {
        return ["PrivateInferenceAssignment|1 all_teams 8|2 team_ids 5*|3 group_ids 3*"];
      }
    };
    PrivateInferencePolicy = class _PrivateInferencePolicy extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PrivateInferencePolicy().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PrivateInferencePolicy().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PrivateInferencePolicy().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PrivateInferencePolicy, a, b2);
      }
      static $() {
        return ["PrivateInferencePolicy|1 enrolled #0|2 can_switch #0", PrivateInferenceAssignment];
      }
    };
    GetOrganizationPrivateInferencePolicyRequest = class _GetOrganizationPrivateInferencePolicyRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetOrganizationPrivateInferencePolicyRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetOrganizationPrivateInferencePolicyRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetOrganizationPrivateInferencePolicyRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetOrganizationPrivateInferencePolicyRequest, a, b2);
      }
      static $() {
        return ["GetOrganizationPrivateInferencePolicyRequest|1 organization_id 9"];
      }
    };
    GetOrganizationPrivateInferencePolicyResponse = class _GetOrganizationPrivateInferencePolicyResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.enabled = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetOrganizationPrivateInferencePolicyResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetOrganizationPrivateInferencePolicyResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetOrganizationPrivateInferencePolicyResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetOrganizationPrivateInferencePolicyResponse, a, b2);
      }
      static $() {
        return ["GetOrganizationPrivateInferencePolicyResponse|4 enabled 8|3 policy #0", PrivateInferencePolicy];
      }
    };
    UpdateOrganizationPrivateInferencePolicyRequest = class _UpdateOrganizationPrivateInferencePolicyRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateOrganizationPrivateInferencePolicyRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateOrganizationPrivateInferencePolicyRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateOrganizationPrivateInferencePolicyRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateOrganizationPrivateInferencePolicyRequest, a, b2);
      }
      static $() {
        return ["UpdateOrganizationPrivateInferencePolicyRequest|1 organization_id 9|2 policy #0", PrivateInferencePolicy];
      }
    };
    UpdateOrganizationPrivateInferencePolicyResponse = class _UpdateOrganizationPrivateInferencePolicyResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateOrganizationPrivateInferencePolicyResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateOrganizationPrivateInferencePolicyResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateOrganizationPrivateInferencePolicyResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateOrganizationPrivateInferencePolicyResponse, a, b2);
      }
      static $() {
        return ["UpdateOrganizationPrivateInferencePolicyResponse|1 policy #0", PrivateInferencePolicy];
      }
    };
    GetTeamPrivateInferencePolicyRequest = class _GetTeamPrivateInferencePolicyRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamPrivateInferencePolicyRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamPrivateInferencePolicyRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamPrivateInferencePolicyRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamPrivateInferencePolicyRequest, a, b2);
      }
      static $() {
        return ["GetTeamPrivateInferencePolicyRequest|1 team_id 5"];
      }
    };
    GetTeamPrivateInferencePolicyResponse = class _GetTeamPrivateInferencePolicyResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.enabled = false;
        this.managedByOrganization = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamPrivateInferencePolicyResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamPrivateInferencePolicyResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamPrivateInferencePolicyResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamPrivateInferencePolicyResponse, a, b2);
      }
      static $() {
        return ["GetTeamPrivateInferencePolicyResponse|5 enabled 8|3 managed_by_organization 8|4 policy #0?", PrivateInferencePolicy];
      }
    };
    UpdateTeamPrivateInferencePolicyRequest = class _UpdateTeamPrivateInferencePolicyRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamPrivateInferencePolicyRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamPrivateInferencePolicyRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamPrivateInferencePolicyRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamPrivateInferencePolicyRequest, a, b2);
      }
      static $() {
        return ["UpdateTeamPrivateInferencePolicyRequest|1 team_id 5|2 policy #0", PrivateInferencePolicy];
      }
    };
    UpdateTeamPrivateInferencePolicyResponse = class _UpdateTeamPrivateInferencePolicyResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamPrivateInferencePolicyResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamPrivateInferencePolicyResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamPrivateInferencePolicyResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamPrivateInferencePolicyResponse, a, b2);
      }
      static $() {
        return ["UpdateTeamPrivateInferencePolicyResponse|1 policy #0", PrivateInferencePolicy];
      }
    };
    SetPageAddressRequest = class _SetPageAddressRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.storeId = "";
        this.canvasId = "";
        this.slug = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetPageAddressRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetPageAddressRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetPageAddressRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetPageAddressRequest, a, b2);
      }
      static $() {
        return ["SetPageAddressRequest|1 store_id 9|2 canvas_id 9|3 slug 9"];
      }
    };
    SetPageAddressResponse = class _SetPageAddressResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.slug = "";
        this.pageUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetPageAddressResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetPageAddressResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetPageAddressResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetPageAddressResponse, a, b2);
      }
      static $() {
        return ["SetPageAddressResponse|1 slug 9|2 page_url 9"];
      }
    };
    SetSlackCursorTeamRequest = class _SetSlackCursorTeamRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetSlackCursorTeamRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetSlackCursorTeamRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetSlackCursorTeamRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetSlackCursorTeamRequest, a, b2);
      }
      static $() {
        return ["SetSlackCursorTeamRequest|1 cursor_team_id 5?"];
      }
    };
    SetSlackCursorTeamResponse = class _SetSlackCursorTeamResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetSlackCursorTeamResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetSlackCursorTeamResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetSlackCursorTeamResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetSlackCursorTeamResponse, a, b2);
      }
      static $() {
        return ["SetSlackCursorTeamResponse"];
      }
    };