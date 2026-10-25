SetOrganizationMemberTeamsResponse = class _SetOrganizationMemberTeamsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.changed = false;
        this.addedTeamIds = [];
        this.removedTeamIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetOrganizationMemberTeamsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetOrganizationMemberTeamsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetOrganizationMemberTeamsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetOrganizationMemberTeamsResponse, a, b2);
      }
      static $() {
        return ["SetOrganizationMemberTeamsResponse|1 changed 8|2 added_team_ids 5*|3 removed_team_ids 5*"];
      }
    };
    RemoveOrganizationMemberRequest = class _RemoveOrganizationMemberRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        this.userId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RemoveOrganizationMemberRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RemoveOrganizationMemberRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RemoveOrganizationMemberRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RemoveOrganizationMemberRequest, a, b2);
      }
      static $() {
        return ["RemoveOrganizationMemberRequest|1 organization_id 9|2 user_id 5"];
      }
    };
    RemoveOrganizationMemberResponse = class _RemoveOrganizationMemberResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.removed = false;
        this.removedTeamIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RemoveOrganizationMemberResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RemoveOrganizationMemberResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RemoveOrganizationMemberResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RemoveOrganizationMemberResponse, a, b2);
      }
      static $() {
        return ["RemoveOrganizationMemberResponse|1 removed 8|2 removed_team_ids 5*"];
      }
    };
    OrganizationMemberTeamMove = class _OrganizationMemberTeamMove extends __protoMessage3116 {
      constructor(data) {
        super();
        this.email = "";
        this.destinationTeamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _OrganizationMemberTeamMove().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _OrganizationMemberTeamMove().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _OrganizationMemberTeamMove().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_OrganizationMemberTeamMove, a, b2);
      }
      static $() {
        return ["OrganizationMemberTeamMove|1 email 9|2 destination_team_id 5|3 destination_team_name 9?"];
      }
    };
    BulkMoveOrganizationMembersRequest = class _BulkMoveOrganizationMembersRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        this.moves = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BulkMoveOrganizationMembersRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BulkMoveOrganizationMembersRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BulkMoveOrganizationMembersRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BulkMoveOrganizationMembersRequest, a, b2);
      }
      static $() {
        return ["BulkMoveOrganizationMembersRequest|1 organization_id 9|2 moves #0*", OrganizationMemberTeamMove];
      }
    };
    BulkOrganizationMemberMoveResult = class _BulkOrganizationMemberMoveResult extends __protoMessage3116 {
      constructor(data) {
        super();
        this.addedCount = 0;
        this.removedCount = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BulkOrganizationMemberMoveResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BulkOrganizationMemberMoveResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BulkOrganizationMemberMoveResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BulkOrganizationMemberMoveResult, a, b2);
      }
      static $() {
        return ["BulkOrganizationMemberMoveResult|1 added_count 5|2 removed_count 5|3 error_message 9?"];
      }
    };
    BulkMoveOrganizationMembersResponse = class _BulkMoveOrganizationMembersResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.results = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BulkMoveOrganizationMembersResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BulkMoveOrganizationMembersResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BulkMoveOrganizationMembersResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BulkMoveOrganizationMembersResponse, a, b2);
      }
      static $() {
        return ["BulkMoveOrganizationMembersResponse|1 results #0*", BulkOrganizationMemberMoveResult];
      }
    };
    StartBulkMoveOrganizationMembersRequest = class _StartBulkMoveOrganizationMembersRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        this.moves = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StartBulkMoveOrganizationMembersRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StartBulkMoveOrganizationMembersRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StartBulkMoveOrganizationMembersRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartBulkMoveOrganizationMembersRequest, a, b2);
      }
      static $() {
        return ["StartBulkMoveOrganizationMembersRequest|1 organization_id 9|2 moves #0*", OrganizationMemberTeamMove];
      }
    };
    StartBulkMoveOrganizationMembersResponse = class _StartBulkMoveOrganizationMembersResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.jobHandle = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StartBulkMoveOrganizationMembersResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StartBulkMoveOrganizationMembersResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StartBulkMoveOrganizationMembersResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartBulkMoveOrganizationMembersResponse, a, b2);
      }
      static $() {
        return ["StartBulkMoveOrganizationMembersResponse|1 job_handle 9"];
      }
    };
    GetBackgroundJobRequest = class _GetBackgroundJobRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.jobHandle = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetBackgroundJobRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetBackgroundJobRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetBackgroundJobRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBackgroundJobRequest, a, b2);
      }
      static $() {
        return ["GetBackgroundJobRequest|1 job_handle 9"];
      }
    };
    BackgroundJobStatus = class _BackgroundJobStatus extends __protoMessage3116 {
      constructor(data) {
        super();
        this.phase = "";
        this.percentDone = 0;
        this.metadata = {};
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BackgroundJobStatus().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BackgroundJobStatus().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BackgroundJobStatus().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundJobStatus, a, b2);
      }
      static $() {
        return ["BackgroundJobStatus|1 phase 9|2 percent_done 2|3 message 9?|4 error 9?|5 metadata 9,9|6 result_json 9?"];
      }
    };
    GetBackgroundJobResponse = class _GetBackgroundJobResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetBackgroundJobResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetBackgroundJobResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetBackgroundJobResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBackgroundJobResponse, a, b2);
      }
      static $() {
        return ["GetBackgroundJobResponse|1 status #0?", BackgroundJobStatus];
      }
    };
    SetOrganizationMemberRoleRequest = class _SetOrganizationMemberRoleRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        this.userId = 0;
        this.role = UserOrganizationRole.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetOrganizationMemberRoleRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetOrganizationMemberRoleRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetOrganizationMemberRoleRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetOrganizationMemberRoleRequest, a, b2);
      }
      static $() {
        return ["SetOrganizationMemberRoleRequest|1 organization_id 9|2 user_id 5|3 role #0", UserOrganizationRole];
      }
    };
    SetOrganizationMemberRoleResponse = class _SetOrganizationMemberRoleResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.updated = false;
        this.role = UserOrganizationRole.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetOrganizationMemberRoleResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetOrganizationMemberRoleResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetOrganizationMemberRoleResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetOrganizationMemberRoleResponse, a, b2);
      }
      static $() {
        return ["SetOrganizationMemberRoleResponse|1 updated 8|2 role #0", UserOrganizationRole];
      }
    };
    UpdateOrganizationRequest = class _UpdateOrganizationRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        this.name = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateOrganizationRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateOrganizationRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateOrganizationRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateOrganizationRequest, a, b2);
      }
      static $() {
        return ["UpdateOrganizationRequest|1 organization_id 9|2 name 9"];
      }
    };
    UpdateOrganizationResponse = class _UpdateOrganizationResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.name = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateOrganizationResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateOrganizationResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateOrganizationResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateOrganizationResponse, a, b2);
      }
      static $() {
        return ["UpdateOrganizationResponse|1 name 9"];
      }
    };
    UpdateOrganizationTeamRequest = class _UpdateOrganizationTeamRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        this.teamId = 0;
        this.name = "";
        this.slug = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateOrganizationTeamRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateOrganizationTeamRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateOrganizationTeamRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateOrganizationTeamRequest, a, b2);
      }
      static $() {
        return ["UpdateOrganizationTeamRequest|1 organization_id 9|2 team_id 5|3 name 9|4 slug 9"];
      }
    };
    UpdateOrganizationTeamResponse = class _UpdateOrganizationTeamResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.name = "";
        this.slug = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateOrganizationTeamResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateOrganizationTeamResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateOrganizationTeamResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateOrganizationTeamResponse, a, b2);
      }
      static $() {
        return ["UpdateOrganizationTeamResponse|1 name 9|2 slug 9"];
      }
    };
    CreateOrganizationTeamRequest = class _CreateOrganizationTeamRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        this.name = "";
        this.slug = "";
        this.ownerUserId = 0;
        this.identityProviderMode = CreateOrganizationTeamIdentityProviderMode.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateOrganizationTeamRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateOrganizationTeamRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateOrganizationTeamRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateOrganizationTeamRequest, a, b2);
      }
      static $() {
        return ["CreateOrganizationTeamRequest|1 organization_id 9|2 name 9|3 slug 9|4 owner_user_id 5|5 scim_mapping #0?|6 identity_provider_mode #1|7 settings_copy #2?", CreateOrganizationTeamScimMapping, CreateOrganizationTeamIdentityProviderMode, OrganizationTeamSettingsCopy];
      }
    };
    OrganizationTeamSettingsCopy = class _OrganizationTeamSettingsCopy extends __protoMessage3116 {
      constructor(data) {
        super();
        this.sourceTeamId = 0;
        this.categories = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _OrganizationTeamSettingsCopy().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _OrganizationTeamSettingsCopy().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _OrganizationTeamSettingsCopy().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_OrganizationTeamSettingsCopy, a, b2);
      }
      static $() {
        return ["OrganizationTeamSettingsCopy|1 source_team_id 5|2 categories #0*", OrganizationTeamSettingsCopyCategory];
      }
    };
    OrganizationTeamSettingsCopyCategoryResult = class _OrganizationTeamSettingsCopyCategoryResult extends __protoMessage3116 {
      constructor(data) {
        super();
        this.category = OrganizationTeamSettingsCopyCategory.UNSPECIFIED;
        this.outcome = OrganizationTeamSettingsCopyOutcome.UNSPECIFIED;
        this.itemCount = 0;
        this.detail = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _OrganizationTeamSettingsCopyCategoryResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _OrganizationTeamSettingsCopyCategoryResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _OrganizationTeamSettingsCopyCategoryResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_OrganizationTeamSettingsCopyCategoryResult, a, b2);
      }
      static $() {
        return ["OrganizationTeamSettingsCopyCategoryResult|1 category #0|2 outcome #1|3 item_count 5|4 detail 9", OrganizationTeamSettingsCopyCategory, OrganizationTeamSettingsCopyOutcome];
      }
    };
    PreviewOrganizationTeamSettingsCopyRequest = class _PreviewOrganizationTeamSettingsCopyRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PreviewOrganizationTeamSettingsCopyRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PreviewOrganizationTeamSettingsCopyRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PreviewOrganizationTeamSettingsCopyRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PreviewOrganizationTeamSettingsCopyRequest, a, b2);
      }
      static $() {
        return ["PreviewOrganizationTeamSettingsCopyRequest|1 organization_id 9|2 settings_copy #0|3 target_team_id 5?", OrganizationTeamSettingsCopy];
      }
    };
    PreviewOrganizationTeamSettingsCopyResponse = class _PreviewOrganizationTeamSettingsCopyResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.results = [];
        this.reconnectTypes = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PreviewOrganizationTeamSettingsCopyResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PreviewOrganizationTeamSettingsCopyResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PreviewOrganizationTeamSettingsCopyResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PreviewOrganizationTeamSettingsCopyResponse, a, b2);
      }
      static $() {
        return ["PreviewOrganizationTeamSettingsCopyResponse|1 results #0*|2 reconnect_types 9*|3 existing_team #1", OrganizationTeamSettingsCopyCategoryResult, OrganizationTeamSettingsCopyExistingTeamPreview];
      }
    };
    OrganizationTeamSettingsCopyExistingTeamPreview = class _OrganizationTeamSettingsCopyExistingTeamPreview extends __protoMessage3116 {
      constructor(data) {
        super();
        this.changedAreas = [];
        this.setupScriptsRemovedCount = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _OrganizationTeamSettingsCopyExistingTeamPreview().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _OrganizationTeamSettingsCopyExistingTeamPreview().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _OrganizationTeamSettingsCopyExistingTeamPreview().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_OrganizationTeamSettingsCopyExistingTeamPreview, a, b2);
      }
      static $() {
        return ["OrganizationTeamSettingsCopyExistingTeamPreview|1 changed_areas 9*|2 setup_scripts_removed_count 5|3 team_rules #0|4 refused_reason 9?", OrganizationTeamSettingsCopyGrokBotTeamRules];
      }
    };
    OrganizationTeamSettingsCopyGrokBotTeamRules = class _OrganizationTeamSettingsCopyGrokBotTeamRules extends __protoMessage3116 {
      constructor(data) {
        super();
        this.addedCount = 0;
        this.skippedExistingNameCount = 0;
        this.notCopiedReason = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _OrganizationTeamSettingsCopyGrokBotTeamRules().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _OrganizationTeamSettingsCopyGrokBotTeamRules().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _OrganizationTeamSettingsCopyGrokBotTeamRules().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_OrganizationTeamSettingsCopyGrokBotTeamRules, a, b2);
      }
      static $() {
        return ["OrganizationTeamSettingsCopyGrokBotTeamRules|1 added_count 5|2 skipped_existing_name_count 5|3 not_copied_reason 9"];
      }
    };
    CopyOrganizationTeamSettingsToTeamRequest = class _CopyOrganizationTeamSettingsToTeamRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        this.targetTeamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CopyOrganizationTeamSettingsToTeamRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CopyOrganizationTeamSettingsToTeamRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CopyOrganizationTeamSettingsToTeamRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CopyOrganizationTeamSettingsToTeamRequest, a, b2);
      }
      static $() {
        return ["CopyOrganizationTeamSettingsToTeamRequest|1 organization_id 9|2 target_team_id 5|3 settings_copy #0", OrganizationTeamSettingsCopy];
      }
    };
    CopyOrganizationTeamSettingsToTeamResponse = class _CopyOrganizationTeamSettingsToTeamResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.results = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CopyOrganizationTeamSettingsToTeamResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CopyOrganizationTeamSettingsToTeamResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CopyOrganizationTeamSettingsToTeamResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CopyOrganizationTeamSettingsToTeamResponse, a, b2);
      }
      static $() {
        return ["CopyOrganizationTeamSettingsToTeamResponse|1 results #0*|2 team_rules #1", OrganizationTeamSettingsCopyCategoryResult, OrganizationTeamSettingsCopyGrokBotTeamRules];
      }
    };
    ListOrganizationTeamSettingsCopySourcesRequest = class _ListOrganizationTeamSettingsCopySourcesRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        this.targetTeamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListOrganizationTeamSettingsCopySourcesRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListOrganizationTeamSettingsCopySourcesRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListOrganizationTeamSettingsCopySourcesRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListOrganizationTeamSettingsCopySourcesRequest, a, b2);
      }
      static $() {
        return ["ListOrganizationTeamSettingsCopySourcesRequest|1 organization_id 9|2 target_team_id 5|3 category #0?", OrganizationTeamSettingsCopyCategory];
      }
    };
    ListOrganizationTeamSettingsCopySourcesResponse = class _ListOrganizationTeamSettingsCopySourcesResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.sourceTeams = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListOrganizationTeamSettingsCopySourcesResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListOrganizationTeamSettingsCopySourcesResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListOrganizationTeamSettingsCopySourcesResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListOrganizationTeamSettingsCopySourcesResponse, a, b2);
      }
      static $() {
        return ["ListOrganizationTeamSettingsCopySourcesResponse|1 source_teams #0*", OrganizationTeamSettingsCopySourceTeam];
      }
    };
    OrganizationTeamSettingsCopySourceTeam = class _OrganizationTeamSettingsCopySourceTeam extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.teamName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _OrganizationTeamSettingsCopySourceTeam().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _OrganizationTeamSettingsCopySourceTeam().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _OrganizationTeamSettingsCopySourceTeam().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_OrganizationTeamSettingsCopySourceTeam, a, b2);
      }
      static $() {
        return ["OrganizationTeamSettingsCopySourceTeam|1 team_id 5|2 team_name 9"];
      }
    };
    CreateOrganizationTeamScimMapping = class _CreateOrganizationTeamScimMapping extends __protoMessage3116 {
      constructor(data) {
        super();
        this.scimDirectoryId = protoInt64.zero;
        this.scimGroupExternalId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateOrganizationTeamScimMapping().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateOrganizationTeamScimMapping().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateOrganizationTeamScimMapping().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateOrganizationTeamScimMapping, a, b2);
      }
      static $() {
        return ["CreateOrganizationTeamScimMapping|1 scim_directory_id 3|2 scim_group_external_id 9"];
      }
    };
    CreateOrganizationTeamResponse = class _CreateOrganizationTeamResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.name = "";
        this.slug = "";
        this.settingsCopyResults = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateOrganizationTeamResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateOrganizationTeamResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateOrganizationTeamResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateOrganizationTeamResponse, a, b2);
      }
      static $() {
        return ["CreateOrganizationTeamResponse|1 team_id 5|2 name 9|3 slug 9|4 settings_copy_results #0*", OrganizationTeamSettingsCopyCategoryResult];
      }
    };
    EnterpriseGrokMigration = class _EnterpriseGrokMigration extends __protoMessage3116 {
      constructor(data) {
        super();
        this.id = "";
        this.status = EnterpriseGrokMigrationStatus.UNSPECIFIED;
        this.reason = "";
        this.reasonCode = "";
        this.issues = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EnterpriseGrokMigration().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EnterpriseGrokMigration().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EnterpriseGrokMigration().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EnterpriseGrokMigration, a, b2);
      }
      static $() {
        return ["EnterpriseGrokMigration|1 id 9|2 status #0|3 reason 9|4 reason_code 9|5 consented_at #1|6 completed_at #1?|7 issues #2*", EnterpriseGrokMigrationStatus, Timestamp, EnterpriseGrokMigrationIssue];
      }
    };
    EnterpriseGrokMigrationIssue = class _EnterpriseGrokMigrationIssue extends __protoMessage3116 {
      constructor(data) {
        super();
        this.code = "";
        this.message = "";
        this.members = [];
        this.memberCount = 0;
        this.teamNames = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EnterpriseGrokMigrationIssue().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EnterpriseGrokMigrationIssue().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EnterpriseGrokMigrationIssue().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EnterpriseGrokMigrationIssue, a, b2);
      }
      static $() {
        return ["EnterpriseGrokMigrationIssue|1 code 9|2 message 9|3 members 9*|4 member_count 5|5 team_names 9*"];
      }
    };
    EnterpriseGrokMigrationEligibility = class _EnterpriseGrokMigrationEligibility extends __protoMessage3116 {
      constructor(data) {
        super();
        this.status = EnterpriseGrokMigrationEligibilityStatus.UNSPECIFIED;
        this.issues = [];
        this.reason = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EnterpriseGrokMigrationEligibility().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EnterpriseGrokMigrationEligibility().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EnterpriseGrokMigrationEligibility().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EnterpriseGrokMigrationEligibility, a, b2);
      }
      static $() {
        return ["EnterpriseGrokMigrationEligibility|1 status #0|2 issues #1*|3 reason 9|4 started_at #2?|5 completed_at #2?", EnterpriseGrokMigrationEligibilityStatus, EnterpriseGrokMigrationIssue, Timestamp];
      }
    };
    CheckEnterpriseGrokMigrationEligibilityRequest = class _CheckEnterpriseGrokMigrationEligibilityRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CheckEnterpriseGrokMigrationEligibilityRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CheckEnterpriseGrokMigrationEligibilityRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CheckEnterpriseGrokMigrationEligibilityRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CheckEnterpriseGrokMigrationEligibilityRequest, a, b2);
      }
      static $() {
        return ["CheckEnterpriseGrokMigrationEligibilityRequest|1 organization_id 9"];
      }
    };
    CheckEnterpriseGrokMigrationEligibilityResponse = class _CheckEnterpriseGrokMigrationEligibilityResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CheckEnterpriseGrokMigrationEligibilityResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CheckEnterpriseGrokMigrationEligibilityResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CheckEnterpriseGrokMigrationEligibilityResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CheckEnterpriseGrokMigrationEligibilityResponse, a, b2);
      }
      static $() {
        return ["CheckEnterpriseGrokMigrationEligibilityResponse|1 eligibility #0", EnterpriseGrokMigrationEligibility];
      }
    };