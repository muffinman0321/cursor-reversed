WorkspaceTrustControls = class _WorkspaceTrustControls extends __protoMessage3116 {
      constructor(data) {
        super();
        this.enabled = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WorkspaceTrustControls().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WorkspaceTrustControls().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WorkspaceTrustControls().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WorkspaceTrustControls, a, b2);
      }
      static $() {
        return ["WorkspaceTrustControls|1 enabled 8"];
      }
    };
    SharedConversationSettings = class _SharedConversationSettings extends __protoMessage3116 {
      constructor(data) {
        super();
        this.enabled = false;
        this.allowedVisibilities = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SharedConversationSettings().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SharedConversationSettings().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SharedConversationSettings().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SharedConversationSettings, a, b2);
      }
      static $() {
        return ["SharedConversationSettings|1 enabled 8|2 allowed_visibilities #0*|3 allow_public_indexing 8?", SharedConversationVisibility];
      }
    };
    SharedCanvasSettings = class _SharedCanvasSettings extends __protoMessage3116 {
      constructor(data) {
        super();
        this.enabled = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SharedCanvasSettings().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SharedCanvasSettings().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SharedCanvasSettings().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SharedCanvasSettings, a, b2);
      }
      static $() {
        return ["SharedCanvasSettings|1 enabled 8"];
      }
    };
    PublicProfileSettings = class _PublicProfileSettings extends __protoMessage3116 {
      constructor(data) {
        super();
        this.publicVisibilityAllowed = false;
        this.policy = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PublicProfileSettings().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PublicProfileSettings().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PublicProfileSettings().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PublicProfileSettings, a, b2);
      }
      static $() {
        return ["PublicProfileSettings|1 public_visibility_allowed 8|2 policy 9"];
      }
    };
    CursorBlameSettings = class _CursorBlameSettings extends __protoMessage3116 {
      constructor(data) {
        super();
        this.enabled = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CursorBlameSettings().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CursorBlameSettings().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CursorBlameSettings().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CursorBlameSettings, a, b2);
      }
      static $() {
        return ["CursorBlameSettings|1 enabled 8"];
      }
    };
    ProjectsSettings = class _ProjectsSettings extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ProjectsSettings().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ProjectsSettings().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ProjectsSettings().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ProjectsSettings, a, b2);
      }
      static $() {
        return ["ProjectsSettings|1 enabled 8?"];
      }
    };
    UserAgentStoreSkillsSyncSettings = class _UserAgentStoreSkillsSyncSettings extends __protoMessage3116 {
      constructor(data) {
        super();
        this.allowed = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UserAgentStoreSkillsSyncSettings().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UserAgentStoreSkillsSyncSettings().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UserAgentStoreSkillsSyncSettings().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UserAgentStoreSkillsSyncSettings, a, b2);
      }
      static $() {
        return ["UserAgentStoreSkillsSyncSettings|1 allowed 8"];
      }
    };
    GetEffectiveUserAgentStoreSkillsSettingsRequest = class _GetEffectiveUserAgentStoreSkillsSettingsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetEffectiveUserAgentStoreSkillsSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetEffectiveUserAgentStoreSkillsSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetEffectiveUserAgentStoreSkillsSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetEffectiveUserAgentStoreSkillsSettingsRequest, a, b2);
      }
      static $() {
        return ["GetEffectiveUserAgentStoreSkillsSettingsRequest"];
      }
    };
    GetEffectiveUserAgentStoreSkillsSettingsResponse = class _GetEffectiveUserAgentStoreSkillsSettingsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.enabled = false;
        this.disabledByTeamAdmin = false;
        this.disabledByPrivacyMode = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetEffectiveUserAgentStoreSkillsSettingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetEffectiveUserAgentStoreSkillsSettingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetEffectiveUserAgentStoreSkillsSettingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetEffectiveUserAgentStoreSkillsSettingsResponse, a, b2);
      }
      static $() {
        return ["GetEffectiveUserAgentStoreSkillsSettingsResponse|1 enabled 8|2 disabled_by_team_admin 8|3 disabled_by_privacy_mode 8"];
      }
    };
    UpdateUserAgentStoreSkillsSettingsRequest = class _UpdateUserAgentStoreSkillsSettingsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.enabled = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateUserAgentStoreSkillsSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateUserAgentStoreSkillsSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateUserAgentStoreSkillsSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateUserAgentStoreSkillsSettingsRequest, a, b2);
      }
      static $() {
        return ["UpdateUserAgentStoreSkillsSettingsRequest|1 enabled 8"];
      }
    };
    UpdateUserAgentStoreSkillsSettingsResponse = class _UpdateUserAgentStoreSkillsSettingsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateUserAgentStoreSkillsSettingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateUserAgentStoreSkillsSettingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateUserAgentStoreSkillsSettingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateUserAgentStoreSkillsSettingsResponse, a, b2);
      }
      static $() {
        return ["UpdateUserAgentStoreSkillsSettingsResponse"];
      }
    };
    ExtensionSigningSettings = class _ExtensionSigningSettings extends __protoMessage3116 {
      constructor(data) {
        super();
        this.verificationEnabled = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ExtensionSigningSettings().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ExtensionSigningSettings().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ExtensionSigningSettings().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ExtensionSigningSettings, a, b2);
      }
      static $() {
        return ["ExtensionSigningSettings|1 verification_enabled 8"];
      }
    };
    ExtensionInstallCooldownSettings = class _ExtensionInstallCooldownSettings extends __protoMessage3116 {
      constructor(data) {
        super();
        this.cooldownHours = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ExtensionInstallCooldownSettings().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ExtensionInstallCooldownSettings().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ExtensionInstallCooldownSettings().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ExtensionInstallCooldownSettings, a, b2);
      }
      static $() {
        return ["ExtensionInstallCooldownSettings|1 cooldown_hours 5"];
      }
    };
    AttributionControls = class _AttributionControls extends __protoMessage3116 {
      constructor(data) {
        super();
        this.disableAttribution = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AttributionControls().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AttributionControls().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AttributionControls().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AttributionControls, a, b2);
      }
      static $() {
        return ["AttributionControls|1 disable_attribution 8"];
      }
    };
    TeamAdminModelRef = class _TeamAdminModelRef extends __protoMessage3116 {
      constructor(data) {
        super();
        this.modelId = "";
        this.parameters = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TeamAdminModelRef().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TeamAdminModelRef().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TeamAdminModelRef().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TeamAdminModelRef, a, b2);
      }
      static $() {
        return ["TeamAdminModelRef|1 model_id 9|2 parameters #0*", TeamAdminModelRef_ModelParameterValue];
      }
    };
    TeamAdminModelRef_ModelParameterValue = class _TeamAdminModelRef_ModelParameterValue extends __protoMessage3116 {
      constructor(data) {
        super();
        this.id = "";
        this.value = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TeamAdminModelRef_ModelParameterValue().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TeamAdminModelRef_ModelParameterValue().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TeamAdminModelRef_ModelParameterValue().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TeamAdminModelRef_ModelParameterValue, a, b2);
      }
      static $() {
        return ["TeamAdminModelRef.ModelParameterValue|1 id 9|2 value 9"];
      }
    };
    TeamAdminNewChatModelResetRule = class _TeamAdminNewChatModelResetRule extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TeamAdminNewChatModelResetRule().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TeamAdminNewChatModelResetRule().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TeamAdminNewChatModelResetRule().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TeamAdminNewChatModelResetRule, a, b2);
      }
      static $() {
        return ["TeamAdminNewChatModelResetRule|1 source_model #0|2 target_model #0", TeamAdminModelRef];
      }
    };
    TeamAdminNewChatModelResetSettings = class _TeamAdminNewChatModelResetSettings extends __protoMessage3116 {
      constructor(data) {
        super();
        this.enabled = false;
        this.rules = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TeamAdminNewChatModelResetSettings().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TeamAdminNewChatModelResetSettings().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TeamAdminNewChatModelResetSettings().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TeamAdminNewChatModelResetSettings, a, b2);
      }
      static $() {
        return ["TeamAdminNewChatModelResetSettings|1 enabled 8|2 rules #0*", TeamAdminNewChatModelResetRule];
      }
    };
    LocalToolControls = class _LocalToolControls extends __protoMessage3116 {
      constructor(data) {
        super();
        this.permissionCeiling = LocalToolPermissionCeiling.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _LocalToolControls().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _LocalToolControls().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _LocalToolControls().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LocalToolControls, a, b2);
      }
      static $() {
        return ["LocalToolControls|1 permission_ceiling #0", LocalToolPermissionCeiling];
      }
    };
    SandNetworkControls = class _SandNetworkControls extends __protoMessage3116 {
      constructor(data) {
        super();
        this.egressMode = SandEgressMode.UNSPECIFIED;
        this.allowlist = [];
        this.locked = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SandNetworkControls().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SandNetworkControls().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SandNetworkControls().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SandNetworkControls, a, b2);
      }
      static $() {
        return ["SandNetworkControls|1 egress_mode #0|2 allowlist 9*|3 locked 8", SandEgressMode];
      }
    };
    SandActionAuditSettings = class _SandActionAuditSettings extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SandActionAuditSettings().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SandActionAuditSettings().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SandActionAuditSettings().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SandActionAuditSettings, a, b2);
      }
      static $() {
        return ["SandActionAuditSettings|1 enabled 8?"];
      }
    };
    SandAutoReviewControls = class _SandAutoReviewControls extends __protoMessage3116 {
      constructor(data) {
        super();
        this.allowInstructions = [];
        this.blockInstructions = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SandAutoReviewControls().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SandAutoReviewControls().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SandAutoReviewControls().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SandAutoReviewControls, a, b2);
      }
      static $() {
        return ["SandAutoReviewControls|1 enforce_enabled 8?|2 allow_instructions 9*|3 block_instructions 9*|4 update_instructions 8?"];
      }
    };
    SandLocalEgressControls = class _SandLocalEgressControls extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SandLocalEgressControls().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SandLocalEgressControls().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SandLocalEgressControls().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SandLocalEgressControls, a, b2);
      }
      static $() {
        return ["SandLocalEgressControls|1 allowed 8?"];
      }
    };
    SandShareBotExportSettings = class _SandShareBotExportSettings extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SandShareBotExportSettings().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SandShareBotExportSettings().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SandShareBotExportSettings().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SandShareBotExportSettings, a, b2);
      }
      static $() {
        return ["SandShareBotExportSettings|1 policy 9?"];
      }
    };
    GetTeamSandShareBotExportSettingsRequest = class _GetTeamSandShareBotExportSettingsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamSandShareBotExportSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamSandShareBotExportSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamSandShareBotExportSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamSandShareBotExportSettingsRequest, a, b2);
      }
      static $() {
        return ["GetTeamSandShareBotExportSettingsRequest|1 team_id 5"];
      }
    };
    GetTeamSandShareBotExportSettingsResponse = class _GetTeamSandShareBotExportSettingsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.effectivePolicy = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamSandShareBotExportSettingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamSandShareBotExportSettingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamSandShareBotExportSettingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamSandShareBotExportSettingsResponse, a, b2);
      }
      static $() {
        return ["GetTeamSandShareBotExportSettingsResponse|1 settings #0|2 effective_policy 9", SandShareBotExportSettings];
      }
    };
    UpdateTeamSandShareBotExportSettingsRequest = class _UpdateTeamSandShareBotExportSettingsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.policy = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamSandShareBotExportSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamSandShareBotExportSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamSandShareBotExportSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamSandShareBotExportSettingsRequest, a, b2);
      }
      static $() {
        return ["UpdateTeamSandShareBotExportSettingsRequest|1 team_id 5|2 policy 9"];
      }
    };
    UpdateTeamSandShareBotExportSettingsResponse = class _UpdateTeamSandShareBotExportSettingsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamSandShareBotExportSettingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamSandShareBotExportSettingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamSandShareBotExportSettingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamSandShareBotExportSettingsResponse, a, b2);
      }
      static $() {
        return ["UpdateTeamSandShareBotExportSettingsResponse"];
      }
    };
    GrokBotAutoReviewRules = class _GrokBotAutoReviewRules extends __protoMessage3116 {
      constructor(data) {
        super();
        this.allowInstructions = [];
        this.blockInstructions = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GrokBotAutoReviewRules().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GrokBotAutoReviewRules().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GrokBotAutoReviewRules().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GrokBotAutoReviewRules, a, b2);
      }
      static $() {
        return ["GrokBotAutoReviewRules|1 allow_instructions 9*|2 block_instructions 9*"];
      }
    };
    UpdateTeamGrokBotCapabilitiesRequest = class _UpdateTeamGrokBotCapabilitiesRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamGrokBotCapabilitiesRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamGrokBotCapabilitiesRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamGrokBotCapabilitiesRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamGrokBotCapabilitiesRequest, a, b2);
      }
      static $() {
        return ["UpdateTeamGrokBotCapabilitiesRequest|1 team_id 5|2 action_recording 8?|3 enforce_auto_review 8?|4 auto_review_rules #0|5 local_execution_ceiling #1?|6 local_egress_allowed 8?|7 agent_email_allowed 8?|8 box_sudo_disallowed 8?|9 cloud_agent_secret_forwarding_allowed 8?|10 meetings_allowed 8?|11 pages_team_sharing_allowed 8?", GrokBotAutoReviewRules, LocalToolPermissionCeiling];
      }
    };
    UpdateTeamGrokBotCapabilitiesResponse = class _UpdateTeamGrokBotCapabilitiesResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamGrokBotCapabilitiesResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamGrokBotCapabilitiesResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamGrokBotCapabilitiesResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamGrokBotCapabilitiesResponse, a, b2);
      }
      static $() {
        return ["UpdateTeamGrokBotCapabilitiesResponse"];
      }
    };
    SandHibernatedOwnerVmTerminationSettings = class _SandHibernatedOwnerVmTerminationSettings extends __protoMessage3116 {
      constructor(data) {
        super();
        this.enabled = false;
        this.minimumHibernationDays = 0;
        this.deletesFiles = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SandHibernatedOwnerVmTerminationSettings().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SandHibernatedOwnerVmTerminationSettings().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SandHibernatedOwnerVmTerminationSettings().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SandHibernatedOwnerVmTerminationSettings, a, b2);
      }
      static $() {
        return ["SandHibernatedOwnerVmTerminationSettings|1 enabled 8|2 minimum_hibernation_days 5|3 deletes_files 8"];
      }
    };
    GetTeamSandHibernatedOwnerVmTerminationSettingsRequest = class _GetTeamSandHibernatedOwnerVmTerminationSettingsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamSandHibernatedOwnerVmTerminationSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamSandHibernatedOwnerVmTerminationSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamSandHibernatedOwnerVmTerminationSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamSandHibernatedOwnerVmTerminationSettingsRequest, a, b2);
      }
      static $() {
        return ["GetTeamSandHibernatedOwnerVmTerminationSettingsRequest|1 team_id 5"];
      }
    };
    GetTeamSandHibernatedOwnerVmTerminationSettingsResponse = class _GetTeamSandHibernatedOwnerVmTerminationSettingsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamSandHibernatedOwnerVmTerminationSettingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamSandHibernatedOwnerVmTerminationSettingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamSandHibernatedOwnerVmTerminationSettingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamSandHibernatedOwnerVmTerminationSettingsResponse, a, b2);
      }
      static $() {
        return ["GetTeamSandHibernatedOwnerVmTerminationSettingsResponse|1 settings #0", SandHibernatedOwnerVmTerminationSettings];
      }
    };
    UpdateTeamSandHibernatedOwnerVmTerminationSettingsRequest = class _UpdateTeamSandHibernatedOwnerVmTerminationSettingsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.enabled = false;
        this.acknowledged = false;
        this.acknowledgedFileDeletion = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamSandHibernatedOwnerVmTerminationSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamSandHibernatedOwnerVmTerminationSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamSandHibernatedOwnerVmTerminationSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamSandHibernatedOwnerVmTerminationSettingsRequest, a, b2);
      }
      static $() {
        return ["UpdateTeamSandHibernatedOwnerVmTerminationSettingsRequest|1 team_id 5|2 enabled 8|3 acknowledged 8|4 acknowledged_file_deletion 8"];
      }
    };
    UpdateTeamSandHibernatedOwnerVmTerminationSettingsResponse = class _UpdateTeamSandHibernatedOwnerVmTerminationSettingsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamSandHibernatedOwnerVmTerminationSettingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamSandHibernatedOwnerVmTerminationSettingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamSandHibernatedOwnerVmTerminationSettingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamSandHibernatedOwnerVmTerminationSettingsResponse, a, b2);
      }
      static $() {
        return ["UpdateTeamSandHibernatedOwnerVmTerminationSettingsResponse|1 settings #0", SandHibernatedOwnerVmTerminationSettings];
      }
    };
    TeamGrokBotDefaultAudience = class _TeamGrokBotDefaultAudience extends __protoMessage3116 {
      constructor(data) {
        super();
        this.allTeam = false;
        this.groupIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TeamGrokBotDefaultAudience().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TeamGrokBotDefaultAudience().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TeamGrokBotDefaultAudience().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TeamGrokBotDefaultAudience, a, b2);
      }
      static $() {
        return ["TeamGrokBotDefaultAudience|1 all_team 8|2 group_ids 3*"];
      }
    };
    TeamGrokBotDefaultAgent = class _TeamGrokBotDefaultAgent extends __protoMessage3116 {
      constructor(data) {
        super();
        this.agentId = "";
        this.name = "";
        this.description = "";
        this.avatarShape = "";
        this.avatarColor = "";
        this.ownerDisplayName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TeamGrokBotDefaultAgent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TeamGrokBotDefaultAgent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TeamGrokBotDefaultAgent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TeamGrokBotDefaultAgent, a, b2);
      }
      static $() {
        return ["TeamGrokBotDefaultAgent|1 agent_id 9|2 name 9|3 description 9|4 avatar_url 9?|5 avatar_shape 9|6 avatar_color 9|7 owner_display_name 9|8 audience #0", TeamGrokBotDefaultAudience];
      }
    };
    ListTeamGrokBotDefaultAgentsRequest = class _ListTeamGrokBotDefaultAgentsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.pageToken = "";
        this.query = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListTeamGrokBotDefaultAgentsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListTeamGrokBotDefaultAgentsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListTeamGrokBotDefaultAgentsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListTeamGrokBotDefaultAgentsRequest, a, b2);
      }
      static $() {
        return ["ListTeamGrokBotDefaultAgentsRequest|1 team_id 5|2 page_size 5?|3 page_token 9|4 query 9"];
      }
    };