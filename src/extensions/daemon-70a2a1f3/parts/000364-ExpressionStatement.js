UpdateTeamGroupGrokBotCapabilitiesResponse = class _UpdateTeamGroupGrokBotCapabilitiesResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamGroupGrokBotCapabilitiesResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamGroupGrokBotCapabilitiesResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamGroupGrokBotCapabilitiesResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamGroupGrokBotCapabilitiesResponse, a, b2);
      }
      static $() {
        return ["UpdateTeamGroupGrokBotCapabilitiesResponse"];
      }
    };
    GetTeamGroupSmartAutoSettingsRequest = class _GetTeamGroupSmartAutoSettingsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.groupPublicId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamGroupSmartAutoSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamGroupSmartAutoSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamGroupSmartAutoSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamGroupSmartAutoSettingsRequest, a, b2);
      }
      static $() {
        return ["GetTeamGroupSmartAutoSettingsRequest|1 team_id 5|2 group_public_id 9"];
      }
    };
    GetTeamGroupSmartAutoSettingsResponse = class _GetTeamGroupSmartAutoSettingsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.canEnable = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamGroupSmartAutoSettingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamGroupSmartAutoSettingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamGroupSmartAutoSettingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamGroupSmartAutoSettingsResponse, a, b2);
      }
      static $() {
        return ["GetTeamGroupSmartAutoSettingsResponse|1 settings #0|2 can_enable 8|3 new_chat_nudge_all_to_smart_auto 8?|4 models_auto_only 8?|5 new_chat_nudge_all_to_smart_auto_optimize_for 9?", SmartAutoSettings];
      }
    };
    UpdateTeamGroupSmartAutoSettingsRequest = class _UpdateTeamGroupSmartAutoSettingsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.groupId = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamGroupSmartAutoSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamGroupSmartAutoSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamGroupSmartAutoSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamGroupSmartAutoSettingsRequest, a, b2);
      }
      static $() {
        return ["UpdateTeamGroupSmartAutoSettingsRequest|1 team_id 5|2 group_id 3|3 settings #0|4 new_chat_nudge_all_to_smart_auto 8?|5 models_auto_only 8?|6 new_chat_nudge_all_to_smart_auto_optimize_for 9?", SmartAutoSettings];
      }
    };
    UpdateTeamGroupSmartAutoSettingsResponse = class _UpdateTeamGroupSmartAutoSettingsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamGroupSmartAutoSettingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamGroupSmartAutoSettingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamGroupSmartAutoSettingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamGroupSmartAutoSettingsResponse, a, b2);
      }
      static $() {
        return ["UpdateTeamGroupSmartAutoSettingsResponse"];
      }
    };
    CreateTeamGroupAnthropicCyberEnrollmentUrlRequest = class _CreateTeamGroupAnthropicCyberEnrollmentUrlRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.groupId = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateTeamGroupAnthropicCyberEnrollmentUrlRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateTeamGroupAnthropicCyberEnrollmentUrlRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateTeamGroupAnthropicCyberEnrollmentUrlRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateTeamGroupAnthropicCyberEnrollmentUrlRequest, a, b2);
      }
      static $() {
        return ["CreateTeamGroupAnthropicCyberEnrollmentUrlRequest|1 team_id 5|2 group_id 3"];
      }
    };
    CreateTeamGroupAnthropicCyberEnrollmentUrlResponse = class _CreateTeamGroupAnthropicCyberEnrollmentUrlResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.enrollmentUrl = "";
        this.userProfileId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateTeamGroupAnthropicCyberEnrollmentUrlResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateTeamGroupAnthropicCyberEnrollmentUrlResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateTeamGroupAnthropicCyberEnrollmentUrlResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateTeamGroupAnthropicCyberEnrollmentUrlResponse, a, b2);
      }
      static $() {
        return ["CreateTeamGroupAnthropicCyberEnrollmentUrlResponse|1 enrollment_url 9|2 user_profile_id 9"];
      }
    };
    RequestTeamGroupAnthropicEfsRequest = class _RequestTeamGroupAnthropicEfsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.groupId = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RequestTeamGroupAnthropicEfsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RequestTeamGroupAnthropicEfsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RequestTeamGroupAnthropicEfsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RequestTeamGroupAnthropicEfsRequest, a, b2);
      }
      static $() {
        return ["RequestTeamGroupAnthropicEfsRequest|1 team_id 5|2 group_id 3"];
      }
    };
    RequestTeamGroupAnthropicEfsResponse = class _RequestTeamGroupAnthropicEfsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.anthropicEfsStatus = AnthropicEfsStatus.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RequestTeamGroupAnthropicEfsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RequestTeamGroupAnthropicEfsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RequestTeamGroupAnthropicEfsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RequestTeamGroupAnthropicEfsResponse, a, b2);
      }
      static $() {
        return ["RequestTeamGroupAnthropicEfsResponse|1 anthropic_efs_status #0", AnthropicEfsStatus];
      }
    };
    GetTeamAnthropicEfsStatusRequest = class _GetTeamAnthropicEfsStatusRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamAnthropicEfsStatusRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamAnthropicEfsStatusRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamAnthropicEfsStatusRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamAnthropicEfsStatusRequest, a, b2);
      }
      static $() {
        return ["GetTeamAnthropicEfsStatusRequest|1 team_id 5"];
      }
    };
    GetTeamAnthropicEfsStatusResponse = class _GetTeamAnthropicEfsStatusResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationAnthropicEfsStatus = AnthropicEfsStatus.UNSPECIFIED;
        this.canRequestAnthropicEfs = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamAnthropicEfsStatusResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamAnthropicEfsStatusResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamAnthropicEfsStatusResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamAnthropicEfsStatusResponse, a, b2);
      }
      static $() {
        return ["GetTeamAnthropicEfsStatusResponse|1 organization_anthropic_efs_status #0|2 can_request_anthropic_efs 8", AnthropicEfsStatus];
      }
    };
    ListTeamGroupScimDirectoriesRequest = class _ListTeamGroupScimDirectoriesRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListTeamGroupScimDirectoriesRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListTeamGroupScimDirectoriesRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListTeamGroupScimDirectoriesRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListTeamGroupScimDirectoriesRequest, a, b2);
      }
      static $() {
        return ["ListTeamGroupScimDirectoriesRequest|1 team_id 5"];
      }
    };
    ListTeamGroupScimDirectoriesResponse = class _ListTeamGroupScimDirectoriesResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.directories = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListTeamGroupScimDirectoriesResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListTeamGroupScimDirectoriesResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListTeamGroupScimDirectoriesResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListTeamGroupScimDirectoriesResponse, a, b2);
      }
      static $() {
        return ["ListTeamGroupScimDirectoriesResponse|1 directories #0*", ScimDirectory];
      }
    };
    ListTeamGroupScimGroupsFromUpstreamRequest = class _ListTeamGroupScimGroupsFromUpstreamRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.scimDirectoryId = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListTeamGroupScimGroupsFromUpstreamRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListTeamGroupScimGroupsFromUpstreamRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListTeamGroupScimGroupsFromUpstreamRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListTeamGroupScimGroupsFromUpstreamRequest, a, b2);
      }
      static $() {
        return ["ListTeamGroupScimGroupsFromUpstreamRequest|1 team_id 5|2 scim_directory_id 3"];
      }
    };
    ListTeamGroupScimGroupsFromUpstreamResponse = class _ListTeamGroupScimGroupsFromUpstreamResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.groups = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListTeamGroupScimGroupsFromUpstreamResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListTeamGroupScimGroupsFromUpstreamResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListTeamGroupScimGroupsFromUpstreamResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListTeamGroupScimGroupsFromUpstreamResponse, a, b2);
      }
      static $() {
        return ["ListTeamGroupScimGroupsFromUpstreamResponse|1 groups #0*", ScimUpstreamGroup];
      }
    };
    ListTeamGroupScimTargetMappingsRequest = class _ListTeamGroupScimTargetMappingsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.groupPublicId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListTeamGroupScimTargetMappingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListTeamGroupScimTargetMappingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListTeamGroupScimTargetMappingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListTeamGroupScimTargetMappingsRequest, a, b2);
      }
      static $() {
        return ["ListTeamGroupScimTargetMappingsRequest|1 team_id 5|2 group_public_id 9"];
      }
    };
    ListTeamGroupScimTargetMappingsResponse = class _ListTeamGroupScimTargetMappingsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.mappings = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListTeamGroupScimTargetMappingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListTeamGroupScimTargetMappingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListTeamGroupScimTargetMappingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListTeamGroupScimTargetMappingsResponse, a, b2);
      }
      static $() {
        return ["ListTeamGroupScimTargetMappingsResponse|1 mappings #0*", ScimTargetMapping];
      }
    };
    CreateTeamGroupScimTargetMappingRequest = class _CreateTeamGroupScimTargetMappingRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.groupId = protoInt64.zero;
        this.scimDirectoryId = protoInt64.zero;
        this.scimGroupExternalId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateTeamGroupScimTargetMappingRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateTeamGroupScimTargetMappingRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateTeamGroupScimTargetMappingRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateTeamGroupScimTargetMappingRequest, a, b2);
      }
      static $() {
        return ["CreateTeamGroupScimTargetMappingRequest|1 team_id 5|2 group_id 3|3 scim_directory_id 3|4 scim_group_external_id 9"];
      }
    };
    CreateTeamGroupScimTargetMappingResponse = class _CreateTeamGroupScimTargetMappingResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateTeamGroupScimTargetMappingResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateTeamGroupScimTargetMappingResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateTeamGroupScimTargetMappingResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateTeamGroupScimTargetMappingResponse, a, b2);
      }
      static $() {
        return ["CreateTeamGroupScimTargetMappingResponse|1 mapping #0", ScimTargetMapping];
      }
    };
    DeleteTeamGroupScimTargetMappingRequest = class _DeleteTeamGroupScimTargetMappingRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.groupId = protoInt64.zero;
        this.scimTargetMappingId = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteTeamGroupScimTargetMappingRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteTeamGroupScimTargetMappingRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteTeamGroupScimTargetMappingRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteTeamGroupScimTargetMappingRequest, a, b2);
      }
      static $() {
        return ["DeleteTeamGroupScimTargetMappingRequest|1 team_id 5|2 group_id 3|3 scim_target_mapping_id 3"];
      }
    };
    DeleteTeamGroupScimTargetMappingResponse = class _DeleteTeamGroupScimTargetMappingResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteTeamGroupScimTargetMappingResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteTeamGroupScimTargetMappingResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteTeamGroupScimTargetMappingResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteTeamGroupScimTargetMappingResponse, a, b2);
      }
      static $() {
        return ["DeleteTeamGroupScimTargetMappingResponse"];
      }
    };
    SwitchTeamPrivacyModeRequest = class _SwitchTeamPrivacyModeRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.privacyModeForced = false;
        this.privacyMode = PrivacyMode.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SwitchTeamPrivacyModeRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SwitchTeamPrivacyModeRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SwitchTeamPrivacyModeRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SwitchTeamPrivacyModeRequest, a, b2);
      }
      static $() {
        return ["SwitchTeamPrivacyModeRequest|1 team_id 5|2 privacy_mode_forced 8|3 privacy_mode #0", PrivacyMode];
      }
    };
    SwitchTeamPrivacyModeResponse = class _SwitchTeamPrivacyModeResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SwitchTeamPrivacyModeResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SwitchTeamPrivacyModeResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SwitchTeamPrivacyModeResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SwitchTeamPrivacyModeResponse, a, b2);
      }
      static $() {
        return ["SwitchTeamPrivacyModeResponse"];
      }
    };
    GetTeamPrivacyModeForcedRequest = class _GetTeamPrivacyModeForcedRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamPrivacyModeForcedRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamPrivacyModeForcedRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamPrivacyModeForcedRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamPrivacyModeForcedRequest, a, b2);
      }
      static $() {
        return ["GetTeamPrivacyModeForcedRequest|1 team_id 5"];
      }
    };
    GetTeamPrivacyModeForcedResponse = class _GetTeamPrivacyModeForcedResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.privacyModeForced = false;
        this.privacyMode = PrivacyMode.UNSPECIFIED;
        this.privacyModeMigrationOptedOut = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamPrivacyModeForcedResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamPrivacyModeForcedResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamPrivacyModeForcedResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamPrivacyModeForcedResponse, a, b2);
      }
      static $() {
        return ["GetTeamPrivacyModeForcedResponse|1 privacy_mode_forced 8|2 privacy_mode #0|3 privacy_mode_migration_opted_out 8", PrivacyMode];
      }
    };
    BackgroundComposerSecretOwner = class _BackgroundComposerSecretOwner extends __protoMessage3116 {
      constructor(data) {
        super();
        this.kind = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BackgroundComposerSecretOwner().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BackgroundComposerSecretOwner().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BackgroundComposerSecretOwner().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundComposerSecretOwner, a, b2);
      }
      static $() {
        return ["BackgroundComposerSecretOwner|1 user 8 kind|2 team 8 kind|3 environment_id 9 kind"];
      }
    };
    ListBackgroundComposerSecretsRequest = class _ListBackgroundComposerSecretsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamScope = false;
        this.surface = BackgroundComposerSecretSurface.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListBackgroundComposerSecretsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListBackgroundComposerSecretsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListBackgroundComposerSecretsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListBackgroundComposerSecretsRequest, a, b2);
      }
      static $() {
        return ["ListBackgroundComposerSecretsRequest|1 team_scope 8|2 owner #0|3 surface #1", BackgroundComposerSecretOwner, BackgroundComposerSecretSurface];
      }
    };
    ListBackgroundComposerSecretsResponse = class _ListBackgroundComposerSecretsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.secrets = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListBackgroundComposerSecretsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListBackgroundComposerSecretsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListBackgroundComposerSecretsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListBackgroundComposerSecretsResponse, a, b2);
      }
      static $() {
        return ["ListBackgroundComposerSecretsResponse|1 secrets #0*", ListBackgroundComposerSecretsResponse_Secret];
      }
    };
    ListBackgroundComposerSecretsResponse_Secret = class _ListBackgroundComposerSecretsResponse_Secret extends __protoMessage3116 {
      constructor(data) {
        super();
        this.name = "";
        this.createdAt = 0;
        this.scopedToRepos = [];
        this.level = BackgroundComposerSecretLevel.UNSPECIFIED;
        this.id = 0;
        this.surface = BackgroundComposerSecretSurface.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListBackgroundComposerSecretsResponse_Secret().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListBackgroundComposerSecretsResponse_Secret().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListBackgroundComposerSecretsResponse_Secret().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListBackgroundComposerSecretsResponse_Secret, a, b2);
      }
      static $() {
        return ["ListBackgroundComposerSecretsResponse.Secret|1 name 9|2 created_at 1|3 scoped_to_repos 9*|4 level #0|5 id 5|6 owner #1|7 surface #2", BackgroundComposerSecretLevel, BackgroundComposerSecretOwner, BackgroundComposerSecretSurface];
      }
    };
    CreateBackgroundComposerSecretRequest = class _CreateBackgroundComposerSecretRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.name = "";
        this.value = "";
        this.teamScope = false;
        this.scopedToRepos = [];
        this.level = BackgroundComposerSecretLevel.UNSPECIFIED;
        this.surface = BackgroundComposerSecretSurface.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateBackgroundComposerSecretRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateBackgroundComposerSecretRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateBackgroundComposerSecretRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateBackgroundComposerSecretRequest, a, b2);
      }
      static $() {
        return ["CreateBackgroundComposerSecretRequest|1 name 9|2 value 9|3 team_scope 8|4 scoped_to_repos 9*|5 level #0|6 owner #1|7 surface #2", BackgroundComposerSecretLevel, BackgroundComposerSecretOwner, BackgroundComposerSecretSurface];
      }
    };
    CreateBackgroundComposerSecretResponse = class _CreateBackgroundComposerSecretResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateBackgroundComposerSecretResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateBackgroundComposerSecretResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateBackgroundComposerSecretResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateBackgroundComposerSecretResponse, a, b2);
      }
      static $() {
        return ["CreateBackgroundComposerSecretResponse"];
      }
    };
    CreateBackgroundComposerSecretBatchRequest = class _CreateBackgroundComposerSecretBatchRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.secrets = [];
        this.teamScope = false;
        this.scopedToRepos = [];
        this.surface = BackgroundComposerSecretSurface.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateBackgroundComposerSecretBatchRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateBackgroundComposerSecretBatchRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateBackgroundComposerSecretBatchRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateBackgroundComposerSecretBatchRequest, a, b2);
      }
      static $() {
        return ["CreateBackgroundComposerSecretBatchRequest|1 secrets #0*|2 team_scope 8|3 scoped_to_repos 9*|4 owner #1|5 surface #2", CreateBackgroundComposerSecretBatchRequest_Secret, BackgroundComposerSecretOwner, BackgroundComposerSecretSurface];
      }
    };
    CreateBackgroundComposerSecretBatchRequest_Secret = class _CreateBackgroundComposerSecretBatchRequest_Secret extends __protoMessage3116 {
      constructor(data) {
        super();
        this.name = "";
        this.value = "";
        this.level = BackgroundComposerSecretLevel.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateBackgroundComposerSecretBatchRequest_Secret().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateBackgroundComposerSecretBatchRequest_Secret().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateBackgroundComposerSecretBatchRequest_Secret().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateBackgroundComposerSecretBatchRequest_Secret, a, b2);
      }
      static $() {
        return ["CreateBackgroundComposerSecretBatchRequest.Secret|1 name 9|2 value 9|3 level #0", BackgroundComposerSecretLevel];
      }
    };
    CreateBackgroundComposerSecretBatchResponse = class _CreateBackgroundComposerSecretBatchResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.results = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateBackgroundComposerSecretBatchResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateBackgroundComposerSecretBatchResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateBackgroundComposerSecretBatchResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateBackgroundComposerSecretBatchResponse, a, b2);
      }
      static $() {
        return ["CreateBackgroundComposerSecretBatchResponse|1 results #0*", CreateBackgroundComposerSecretBatchResponse_Result];
      }
    };
    CreateBackgroundComposerSecretBatchResponse_Status = enumType2(proto3, __protoPackage120, "CreateBackgroundComposerSecretBatchResponse.Status", [[0, "UNSPECIFIED"], [1, "CREATED"], [2, "UPDATED"], [3, "ERROR"]], 1);
    CreateBackgroundComposerSecretBatchResponse_ErrorType = enumType2(proto3, __protoPackage120, "CreateBackgroundComposerSecretBatchResponse.ErrorType", [[0, "UNSPECIFIED"], [1, "BAD_REQUEST"], [2, "UNAUTHORIZED"], [3, "INTERNAL"]], 1);
    CreateBackgroundComposerSecretBatchResponse_Result = class _CreateBackgroundComposerSecretBatchResponse_Result extends __protoMessage3116 {
      constructor(data) {
        super();
        this.name = "";
        this.status = CreateBackgroundComposerSecretBatchResponse_Status.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateBackgroundComposerSecretBatchResponse_Result().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateBackgroundComposerSecretBatchResponse_Result().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateBackgroundComposerSecretBatchResponse_Result().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateBackgroundComposerSecretBatchResponse_Result, a, b2);
      }
      static $() {
        return ["CreateBackgroundComposerSecretBatchResponse.Result|1 name 9|2 status #0|3 error_message 9?|4 error_type #1?", CreateBackgroundComposerSecretBatchResponse_Status, CreateBackgroundComposerSecretBatchResponse_ErrorType];
      }
    };