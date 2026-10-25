DeleteGrokApiKeyResponse = class _DeleteGrokApiKeyResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteGrokApiKeyResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteGrokApiKeyResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteGrokApiKeyResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteGrokApiKeyResponse, a, b2);
      }
      static $() {
        return ["DeleteGrokApiKeyResponse"];
      }
    };
    UpdateGrokApiKeyRequest = class _UpdateGrokApiKeyRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.apiKeyId = "";
        this.name = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateGrokApiKeyRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateGrokApiKeyRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateGrokApiKeyRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateGrokApiKeyRequest, a, b2);
      }
      static $() {
        return ["UpdateGrokApiKeyRequest|1 team_id 5|2 api_key_id 9|3 name 9"];
      }
    };
    UpdateGrokApiKeyResponse = class _UpdateGrokApiKeyResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateGrokApiKeyResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateGrokApiKeyResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateGrokApiKeyResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateGrokApiKeyResponse, a, b2);
      }
      static $() {
        return ["UpdateGrokApiKeyResponse"];
      }
    };
    SetGrokApiKeyAclsRequest = class _SetGrokApiKeyAclsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.apiKeyId = "";
        this.acls = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetGrokApiKeyAclsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetGrokApiKeyAclsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetGrokApiKeyAclsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetGrokApiKeyAclsRequest, a, b2);
      }
      static $() {
        return ["SetGrokApiKeyAclsRequest|1 team_id 5|2 api_key_id 9|3 acls 9*"];
      }
    };
    SetGrokApiKeyAclsResponse = class _SetGrokApiKeyAclsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetGrokApiKeyAclsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetGrokApiKeyAclsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetGrokApiKeyAclsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetGrokApiKeyAclsResponse, a, b2);
      }
      static $() {
        return ["SetGrokApiKeyAclsResponse"];
      }
    };
    RotateGrokApiKeyRequest = class _RotateGrokApiKeyRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.apiKeyId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RotateGrokApiKeyRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RotateGrokApiKeyRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RotateGrokApiKeyRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RotateGrokApiKeyRequest, a, b2);
      }
      static $() {
        return ["RotateGrokApiKeyRequest|1 team_id 5|2 api_key_id 9"];
      }
    };
    RotateGrokApiKeyResponse = class _RotateGrokApiKeyResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.apiKey = "";
        this.apiKeyId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RotateGrokApiKeyResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RotateGrokApiKeyResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RotateGrokApiKeyResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RotateGrokApiKeyResponse, a, b2);
      }
      static $() {
        return ["RotateGrokApiKeyResponse|1 api_key 9|2 api_key_id 9"];
      }
    };
    GrokAdminCallStatus = class _GrokAdminCallStatus extends __protoMessage3116 {
      constructor(data) {
        super();
        this.outcome = GrokAdminOutcome.UNSPECIFIED;
        this.reason = "";
        this.cursorOnlyEnterprise = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GrokAdminCallStatus().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GrokAdminCallStatus().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GrokAdminCallStatus().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GrokAdminCallStatus, a, b2);
      }
      static $() {
        return ["GrokAdminCallStatus|1 outcome #0|2 reason 9|3 cursor_only_enterprise 8", GrokAdminOutcome];
      }
    };
    GrokAdminFeatureControls = class _GrokAdminFeatureControls extends __protoMessage3116 {
      constructor(data) {
        super();
        this.enableFileUploads = false;
        this.enableImageUploads = false;
        this.enableWebSearch = false;
        this.enableXSearch = false;
        this.enableVoiceMode = false;
        this.enableImagine = false;
        this.enableImagineChat = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GrokAdminFeatureControls().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GrokAdminFeatureControls().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GrokAdminFeatureControls().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GrokAdminFeatureControls, a, b2);
      }
      static $() {
        return ["GrokAdminFeatureControls|1 enable_file_uploads 8|2 enable_image_uploads 8|3 enable_web_search 8|4 enable_x_search 8|5 enable_voice_mode 8|6 enable_imagine 8|7 enable_imagine_chat 8|8 enable_grok_chat 8?|9 enable_dictation 8?|10 enable_bots 8?"];
      }
    };
    GetGrokAdminFeatureControlsRequest = class _GetGrokAdminFeatureControlsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetGrokAdminFeatureControlsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetGrokAdminFeatureControlsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetGrokAdminFeatureControlsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetGrokAdminFeatureControlsRequest, a, b2);
      }
      static $() {
        return ["GetGrokAdminFeatureControlsRequest|1 team_id 5"];
      }
    };
    GetGrokAdminFeatureControlsResponse = class _GetGrokAdminFeatureControlsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetGrokAdminFeatureControlsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetGrokAdminFeatureControlsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetGrokAdminFeatureControlsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetGrokAdminFeatureControlsResponse, a, b2);
      }
      static $() {
        return ["GetGrokAdminFeatureControlsResponse|1 status #0|2 controls #1", GrokAdminCallStatus, GrokAdminFeatureControls];
      }
    };
    UpdateGrokAdminFeatureControlsRequest = class _UpdateGrokAdminFeatureControlsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.field = GrokAdminFeatureControlField.UNSPECIFIED;
        this.enabled = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateGrokAdminFeatureControlsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateGrokAdminFeatureControlsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateGrokAdminFeatureControlsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateGrokAdminFeatureControlsRequest, a, b2);
      }
      static $() {
        return ["UpdateGrokAdminFeatureControlsRequest|1 team_id 5|2 field #0|3 enabled 8", GrokAdminFeatureControlField];
      }
    };
    UpdateGrokAdminFeatureControlsResponse = class _UpdateGrokAdminFeatureControlsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateGrokAdminFeatureControlsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateGrokAdminFeatureControlsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateGrokAdminFeatureControlsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateGrokAdminFeatureControlsResponse, a, b2);
      }
      static $() {
        return ["UpdateGrokAdminFeatureControlsResponse|1 status #0|2 controls #1", GrokAdminCallStatus, GrokAdminFeatureControls];
      }
    };
    GetGrokUserDataControlsRequest = class _GetGrokUserDataControlsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetGrokUserDataControlsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetGrokUserDataControlsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetGrokUserDataControlsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetGrokUserDataControlsRequest, a, b2);
      }
      static $() {
        return ["GetGrokUserDataControlsRequest"];
      }
    };
    UpdateGrokUserDataControlsRequest = class _UpdateGrokUserDataControlsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateGrokUserDataControlsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateGrokUserDataControlsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateGrokUserDataControlsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateGrokUserDataControlsRequest, a, b2);
      }
      static $() {
        return ["UpdateGrokUserDataControlsRequest|1 exclude_from_training 8?|2 enable_memory 8?"];
      }
    };
    GetGrokUserDataControlsResponse = class _GetGrokUserDataControlsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.status = GrokUserDataControlsStatus.UNSPECIFIED;
        this.excludeFromTrainingLocked = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetGrokUserDataControlsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetGrokUserDataControlsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetGrokUserDataControlsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetGrokUserDataControlsResponse, a, b2);
      }
      static $() {
        return ["GetGrokUserDataControlsResponse|1 status #0|2 exclude_from_training 8?|3 enable_memory 8?|4 exclude_from_training_locked 8", GrokUserDataControlsStatus];
      }
    };
    UpdateGrokUserDataControlsResponse = class _UpdateGrokUserDataControlsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateGrokUserDataControlsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateGrokUserDataControlsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateGrokUserDataControlsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateGrokUserDataControlsResponse, a, b2);
      }
      static $() {
        return ["UpdateGrokUserDataControlsResponse|1 exclude_from_training 8?|2 enable_memory 8?"];
      }
    };
    GrokAdminSharingCeiling = class _GrokAdminSharingCeiling extends __protoMessage3116 {
      constructor(data) {
        super();
        this.conversations = GrokAdminConversationSharingScope.UNSPECIFIED;
        this.projects = GrokAdminProjectSharingScope.UNSPECIFIED;
        this.skills = GrokAdminSkillSharingScope.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GrokAdminSharingCeiling().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GrokAdminSharingCeiling().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GrokAdminSharingCeiling().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GrokAdminSharingCeiling, a, b2);
      }
      static $() {
        return ["GrokAdminSharingCeiling|1 conversations #0|2 projects #1|3 skills #2", GrokAdminConversationSharingScope, GrokAdminProjectSharingScope, GrokAdminSkillSharingScope];
      }
    };
    GetGrokAdminTeamSettingsRequest = class _GetGrokAdminTeamSettingsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetGrokAdminTeamSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetGrokAdminTeamSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetGrokAdminTeamSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetGrokAdminTeamSettingsRequest, a, b2);
      }
      static $() {
        return ["GetGrokAdminTeamSettingsRequest|1 team_id 5"];
      }
    };
    GetGrokAdminTeamSettingsResponse = class _GetGrokAdminTeamSettingsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.conversationsRetentionPeriodDisabled = false;
        this.conversationSharing = GrokAdminConversationSharingScope.UNSPECIFIED;
        this.projectSharing = GrokAdminProjectSharingScope.UNSPECIFIED;
        this.skillSharing = GrokAdminSkillSharingScope.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetGrokAdminTeamSettingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetGrokAdminTeamSettingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetGrokAdminTeamSettingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetGrokAdminTeamSettingsResponse, a, b2);
      }
      static $() {
        return ["GetGrokAdminTeamSettingsResponse|1 status #0|2 conversations_retention_period_days 5?|3 conversations_retention_period_disabled 8|4 conversation_sharing #1|5 project_sharing #2|6 skill_sharing #3|7 organization_ceiling #4", GrokAdminCallStatus, GrokAdminConversationSharingScope, GrokAdminProjectSharingScope, GrokAdminSkillSharingScope, GrokAdminSharingCeiling];
      }
    };
    UpdateGrokAdminTeamSettingsRequest = class _UpdateGrokAdminTeamSettingsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateGrokAdminTeamSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateGrokAdminTeamSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateGrokAdminTeamSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateGrokAdminTeamSettingsRequest, a, b2);
      }
      static $() {
        return ["UpdateGrokAdminTeamSettingsRequest|1 team_id 5|2 conversations_retention_period_days 5?|3 conversations_retention_period_disabled 8?|4 conversation_sharing #0?|5 project_sharing #1?|6 skill_sharing #2?", GrokAdminConversationSharingScope, GrokAdminProjectSharingScope, GrokAdminSkillSharingScope];
      }
    };
    UpdateGrokAdminTeamSettingsResponse = class _UpdateGrokAdminTeamSettingsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.conversationsRetentionPeriodDisabled = false;
        this.conversationSharing = GrokAdminConversationSharingScope.UNSPECIFIED;
        this.projectSharing = GrokAdminProjectSharingScope.UNSPECIFIED;
        this.skillSharing = GrokAdminSkillSharingScope.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateGrokAdminTeamSettingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateGrokAdminTeamSettingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateGrokAdminTeamSettingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateGrokAdminTeamSettingsResponse, a, b2);
      }
      static $() {
        return ["UpdateGrokAdminTeamSettingsResponse|1 status #0|2 conversations_retention_period_days 5?|3 conversations_retention_period_disabled 8|4 conversation_sharing #1|5 project_sharing #2|6 skill_sharing #3|7 organization_ceiling #4", GrokAdminCallStatus, GrokAdminConversationSharingScope, GrokAdminProjectSharingScope, GrokAdminSkillSharingScope, GrokAdminSharingCeiling];
      }
    };
    GetGrokAdminOrganizationControlsRequest = class _GetGrokAdminOrganizationControlsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetGrokAdminOrganizationControlsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetGrokAdminOrganizationControlsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetGrokAdminOrganizationControlsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetGrokAdminOrganizationControlsRequest, a, b2);
      }
      static $() {
        return ["GetGrokAdminOrganizationControlsRequest|1 team_id 5"];
      }
    };
    GetGrokAdminOrganizationControlsResponse = class _GetGrokAdminOrganizationControlsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.conversationsRetentionPeriodDisabled = false;
        this.conversationSharing = GrokAdminConversationSharingScope.UNSPECIFIED;
        this.projectSharing = GrokAdminProjectSharingScope.UNSPECIFIED;
        this.skillSharing = GrokAdminSkillSharingScope.UNSPECIFIED;
        this.disableDictation = false;
        this.disableBots = false;
        this.disablePrivateChats = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetGrokAdminOrganizationControlsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetGrokAdminOrganizationControlsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetGrokAdminOrganizationControlsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetGrokAdminOrganizationControlsResponse, a, b2);
      }
      static $() {
        return ["GetGrokAdminOrganizationControlsResponse|1 status #0|2 conversations_retention_period_days 5?|3 conversations_retention_period_disabled 8|4 conversation_sharing #1|5 project_sharing #2|6 skill_sharing #3|7 disable_dictation 8|8 disable_bots 8|9 disable_private_chats 8", GrokAdminCallStatus, GrokAdminConversationSharingScope, GrokAdminProjectSharingScope, GrokAdminSkillSharingScope];
      }
    };
    UpdateGrokAdminOrganizationControlsRequest = class _UpdateGrokAdminOrganizationControlsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.retention = GrokAdminOrganizationRetentionUpdate.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateGrokAdminOrganizationControlsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateGrokAdminOrganizationControlsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateGrokAdminOrganizationControlsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateGrokAdminOrganizationControlsRequest, a, b2);
      }
      static $() {
        return ["UpdateGrokAdminOrganizationControlsRequest|1 team_id 5|2 retention #0|3 conversations_retention_period_days 5?|4 conversation_sharing #1?|5 project_sharing #2?|6 skill_sharing #3?|7 disable_dictation 8?|8 disable_bots 8?|9 disable_private_chats 8?", GrokAdminOrganizationRetentionUpdate, GrokAdminConversationSharingScope, GrokAdminProjectSharingScope, GrokAdminSkillSharingScope];
      }
    };
    UpdateGrokAdminOrganizationControlsResponse = class _UpdateGrokAdminOrganizationControlsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.conversationsRetentionPeriodDisabled = false;
        this.conversationSharing = GrokAdminConversationSharingScope.UNSPECIFIED;
        this.projectSharing = GrokAdminProjectSharingScope.UNSPECIFIED;
        this.skillSharing = GrokAdminSkillSharingScope.UNSPECIFIED;
        this.disableDictation = false;
        this.disableBots = false;
        this.disablePrivateChats = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateGrokAdminOrganizationControlsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateGrokAdminOrganizationControlsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateGrokAdminOrganizationControlsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateGrokAdminOrganizationControlsResponse, a, b2);
      }
      static $() {
        return ["UpdateGrokAdminOrganizationControlsResponse|1 status #0|2 conversations_retention_period_days 5?|3 conversations_retention_period_disabled 8|4 conversation_sharing #1|5 project_sharing #2|6 skill_sharing #3|7 disable_dictation 8|8 disable_bots 8|9 disable_private_chats 8", GrokAdminCallStatus, GrokAdminConversationSharingScope, GrokAdminProjectSharingScope, GrokAdminSkillSharingScope];
      }
    };
    GrokAdminGuardrail = class _GrokAdminGuardrail extends __protoMessage3116 {
      constructor(data) {
        super();
        this.guardrailId = "";
        this.guardrailName = "";
        this.guardrailContent = "";
        this.isActive = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GrokAdminGuardrail().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GrokAdminGuardrail().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GrokAdminGuardrail().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GrokAdminGuardrail, a, b2);
      }
      static $() {
        return ["GrokAdminGuardrail|1 guardrail_id 9|2 guardrail_name 9|3 guardrail_description 9?|4 guardrail_content 9|5 is_active 8"];
      }
    };
    ListGrokAdminGuardrailsRequest = class _ListGrokAdminGuardrailsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListGrokAdminGuardrailsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListGrokAdminGuardrailsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListGrokAdminGuardrailsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListGrokAdminGuardrailsRequest, a, b2);
      }
      static $() {
        return ["ListGrokAdminGuardrailsRequest|1 team_id 5"];
      }
    };
    ListGrokAdminGuardrailsResponse = class _ListGrokAdminGuardrailsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.guardrails = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListGrokAdminGuardrailsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListGrokAdminGuardrailsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListGrokAdminGuardrailsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListGrokAdminGuardrailsResponse, a, b2);
      }
      static $() {
        return ["ListGrokAdminGuardrailsResponse|1 status #0|2 guardrails #1*", GrokAdminCallStatus, GrokAdminGuardrail];
      }
    };
    GetGrokAdminGuardrailRequest = class _GetGrokAdminGuardrailRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.guardrailId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetGrokAdminGuardrailRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetGrokAdminGuardrailRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetGrokAdminGuardrailRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetGrokAdminGuardrailRequest, a, b2);
      }
      static $() {
        return ["GetGrokAdminGuardrailRequest|1 team_id 5|2 guardrail_id 9"];
      }
    };
    GetGrokAdminGuardrailResponse = class _GetGrokAdminGuardrailResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetGrokAdminGuardrailResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetGrokAdminGuardrailResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetGrokAdminGuardrailResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetGrokAdminGuardrailResponse, a, b2);
      }
      static $() {
        return ["GetGrokAdminGuardrailResponse|1 status #0|2 guardrail #1", GrokAdminCallStatus, GrokAdminGuardrail];
      }
    };
    CreateGrokAdminGuardrailRequest = class _CreateGrokAdminGuardrailRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.guardrailName = "";
        this.guardrailDescription = "";
        this.guardrailContent = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateGrokAdminGuardrailRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateGrokAdminGuardrailRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateGrokAdminGuardrailRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateGrokAdminGuardrailRequest, a, b2);
      }
      static $() {
        return ["CreateGrokAdminGuardrailRequest|1 team_id 5|2 guardrail_name 9|3 guardrail_description 9|4 guardrail_content 9"];
      }
    };
    CreateGrokAdminGuardrailResponse = class _CreateGrokAdminGuardrailResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateGrokAdminGuardrailResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateGrokAdminGuardrailResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateGrokAdminGuardrailResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateGrokAdminGuardrailResponse, a, b2);
      }
      static $() {
        return ["CreateGrokAdminGuardrailResponse|1 status #0|2 guardrail #1", GrokAdminCallStatus, GrokAdminGuardrail];
      }
    };
    UpdateGrokAdminGuardrailRequest = class _UpdateGrokAdminGuardrailRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.guardrailId = "";
        this.guardrailName = "";
        this.guardrailDescription = "";
        this.guardrailContent = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateGrokAdminGuardrailRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateGrokAdminGuardrailRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateGrokAdminGuardrailRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateGrokAdminGuardrailRequest, a, b2);
      }
      static $() {
        return ["UpdateGrokAdminGuardrailRequest|1 team_id 5|2 guardrail_id 9|3 guardrail_name 9|4 guardrail_description 9|5 guardrail_content 9"];
      }
    };
    UpdateGrokAdminGuardrailResponse = class _UpdateGrokAdminGuardrailResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateGrokAdminGuardrailResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateGrokAdminGuardrailResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateGrokAdminGuardrailResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateGrokAdminGuardrailResponse, a, b2);
      }
      static $() {
        return ["UpdateGrokAdminGuardrailResponse|1 status #0|2 guardrail #1", GrokAdminCallStatus, GrokAdminGuardrail];
      }
    };
    RemoveGrokAdminGuardrailRequest = class _RemoveGrokAdminGuardrailRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.guardrailId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RemoveGrokAdminGuardrailRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RemoveGrokAdminGuardrailRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RemoveGrokAdminGuardrailRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RemoveGrokAdminGuardrailRequest, a, b2);
      }
      static $() {
        return ["RemoveGrokAdminGuardrailRequest|1 team_id 5|2 guardrail_id 9"];
      }
    };