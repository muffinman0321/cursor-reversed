ListTeamGrokBotDefaultAgentsResponse = class _ListTeamGrokBotDefaultAgentsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.agents = [];
        this.nextPageToken = "";
        this.enabled = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListTeamGrokBotDefaultAgentsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListTeamGrokBotDefaultAgentsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListTeamGrokBotDefaultAgentsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListTeamGrokBotDefaultAgentsResponse, a, b2);
      }
      static $() {
        return ["ListTeamGrokBotDefaultAgentsResponse|1 agents #0*|2 next_page_token 9|3 enabled 8", TeamGrokBotDefaultAgent];
      }
    };
    SetTeamGrokBotDefaultAudienceRequest = class _SetTeamGrokBotDefaultAudienceRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.agentId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetTeamGrokBotDefaultAudienceRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetTeamGrokBotDefaultAudienceRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetTeamGrokBotDefaultAudienceRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetTeamGrokBotDefaultAudienceRequest, a, b2);
      }
      static $() {
        return ["SetTeamGrokBotDefaultAudienceRequest|1 team_id 5|2 agent_id 9|3 audience #0", TeamGrokBotDefaultAudience];
      }
    };
    SetTeamGrokBotDefaultAudienceResponse = class _SetTeamGrokBotDefaultAudienceResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetTeamGrokBotDefaultAudienceResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetTeamGrokBotDefaultAudienceResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetTeamGrokBotDefaultAudienceResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetTeamGrokBotDefaultAudienceResponse, a, b2);
      }
      static $() {
        return ["SetTeamGrokBotDefaultAudienceResponse|1 audience #0", TeamGrokBotDefaultAudience];
      }
    };
    TeamGrokBotAgentAccess = class _TeamGrokBotAgentAccess extends __protoMessage3116 {
      constructor(data) {
        super();
        this.agentId = "";
        this.creatorUserId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TeamGrokBotAgentAccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TeamGrokBotAgentAccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TeamGrokBotAgentAccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TeamGrokBotAgentAccess, a, b2);
      }
      static $() {
        return ["TeamGrokBotAgentAccess|1 agent_id 9|2 state #0|3 creator_user_id 5", GrokBotAgentAccessState];
      }
    };
    ListTeamGrokBotAgentAccessRequest = class _ListTeamGrokBotAgentAccessRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.agentIds = [];
        this.listsCrossTierPrincipals = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListTeamGrokBotAgentAccessRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListTeamGrokBotAgentAccessRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListTeamGrokBotAgentAccessRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListTeamGrokBotAgentAccessRequest, a, b2);
      }
      static $() {
        return ["ListTeamGrokBotAgentAccessRequest|1 team_id 5|2 agent_ids 9*|3 lists_cross_tier_principals 8"];
      }
    };
    ListTeamGrokBotAgentAccessResponse = class _ListTeamGrokBotAgentAccessResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.agents = [];
        this.enabled = false;
        this.settingUpAgentIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListTeamGrokBotAgentAccessResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListTeamGrokBotAgentAccessResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListTeamGrokBotAgentAccessResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListTeamGrokBotAgentAccessResponse, a, b2);
      }
      static $() {
        return ["ListTeamGrokBotAgentAccessResponse|1 agents #0*|2 enabled 8|3 setting_up_agent_ids 9*", TeamGrokBotAgentAccess];
      }
    };
    SetTeamGrokBotAgentAccessRequest = class _SetTeamGrokBotAgentAccessRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.agentId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetTeamGrokBotAgentAccessRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetTeamGrokBotAgentAccessRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetTeamGrokBotAgentAccessRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetTeamGrokBotAgentAccessRequest, a, b2);
      }
      static $() {
        return ["SetTeamGrokBotAgentAccessRequest|1 team_id 5|2 agent_id 9|3 update #0", GrokBotAgentAccessUpdate];
      }
    };
    SetTeamGrokBotAgentAccessResponse = class _SetTeamGrokBotAgentAccessResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetTeamGrokBotAgentAccessResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetTeamGrokBotAgentAccessResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetTeamGrokBotAgentAccessResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetTeamGrokBotAgentAccessResponse, a, b2);
      }
      static $() {
        return ["SetTeamGrokBotAgentAccessResponse|1 access #0", TeamGrokBotAgentAccess];
      }
    };
    GlassSettings = class _GlassSettings extends __protoMessage3116 {
      constructor(data) {
        super();
        this.allowedUserIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GlassSettings().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GlassSettings().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GlassSettings().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GlassSettings, a, b2);
      }
      static $() {
        return ["GlassSettings|1 allowed_user_ids 5*|2 allow_all_team_members 8?"];
      }
    };
    ModelAllowlistParameterRestriction = class _ModelAllowlistParameterRestriction extends __protoMessage3116 {
      constructor(data) {
        super();
        this.allowedValues = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ModelAllowlistParameterRestriction().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ModelAllowlistParameterRestriction().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ModelAllowlistParameterRestriction().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ModelAllowlistParameterRestriction, a, b2);
      }
      static $() {
        return ["ModelAllowlistParameterRestriction|1 allowed_values 9*"];
      }
    };
    ModelAllowlistParameterGrant = class _ModelAllowlistParameterGrant extends __protoMessage3116 {
      constructor(data) {
        super();
        this.grantedValues = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ModelAllowlistParameterGrant().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ModelAllowlistParameterGrant().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ModelAllowlistParameterGrant().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ModelAllowlistParameterGrant, a, b2);
      }
      static $() {
        return ["ModelAllowlistParameterGrant|1 granted_values 9*"];
      }
    };
    ModelAllowlistModelEntry = class _ModelAllowlistModelEntry extends __protoMessage3116 {
      constructor(data) {
        super();
        this.enabled = false;
        this.parameterRestrictions = {};
        this.parameterGrants = {};
        this.defaultParameterValues = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ModelAllowlistModelEntry().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ModelAllowlistModelEntry().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ModelAllowlistModelEntry().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ModelAllowlistModelEntry, a, b2);
      }
      static $() {
        return ["ModelAllowlistModelEntry|1 enabled 8|2 parameter_restrictions 9,#0|3 parameter_grants 9,#1|4 default_parameter_values #2*", ModelAllowlistParameterRestriction, ModelAllowlistParameterGrant, TeamAdminModelRef_ModelParameterValue];
      }
    };
    ModelAllowlistProviderEntry = class _ModelAllowlistProviderEntry extends __protoMessage3116 {
      constructor(data) {
        super();
        this.enabled = false;
        this.models = {};
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ModelAllowlistProviderEntry().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ModelAllowlistProviderEntry().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ModelAllowlistProviderEntry().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ModelAllowlistProviderEntry, a, b2);
      }
      static $() {
        return ["ModelAllowlistProviderEntry|1 enabled 8|2 models 9,#0", ModelAllowlistModelEntry];
      }
    };
    ModelAllowlistByokEntry = class _ModelAllowlistByokEntry extends __protoMessage3116 {
      constructor(data) {
        super();
        this.enabled = false;
        this.models = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ModelAllowlistByokEntry().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ModelAllowlistByokEntry().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ModelAllowlistByokEntry().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ModelAllowlistByokEntry, a, b2);
      }
      static $() {
        return ["ModelAllowlistByokEntry|1 enabled 8|2 models 9*"];
      }
    };
    ModelAllowlistByok = class _ModelAllowlistByok extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ModelAllowlistByok().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ModelAllowlistByok().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ModelAllowlistByok().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ModelAllowlistByok, a, b2);
      }
      static $() {
        return ["ModelAllowlistByok|1 openai #0?|2 anthropic #0?|3 google #0?|4 azure #0?|5 bedrock #0?", ModelAllowlistByokEntry];
      }
    };
    ModelAllowlist = class _ModelAllowlist extends __protoMessage3116 {
      constructor(data) {
        super();
        this.newProviderDefault = ModelAllowlist_DefaultBehavior.UNSPECIFIED;
        this.newModelDefault = ModelAllowlist_DefaultBehavior.UNSPECIFIED;
        this.providers = {};
        this.firstPartyPendingModels = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ModelAllowlist().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ModelAllowlist().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ModelAllowlist().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ModelAllowlist, a, b2);
      }
      static $() {
        return ["ModelAllowlist|1 new_provider_default #0|2 new_model_default #0|3 providers 9,#1|4 byok #2?|5 new_model_default_enabled_at 3?|6 new_first_party_model_default #3?|7 can_set_first_party_default_manually 8?|8 new_first_party_model_default_enabled_at 3?|9 first_party_pending_models #4*", ModelAllowlist_DefaultBehavior, ModelAllowlistProviderEntry, ModelAllowlistByok, ModelAllowlist_FirstPartyModelDefault, FirstPartyPendingModel];
      }
    };
    ModelAllowlist_DefaultBehavior = enumType2(proto3, __protoPackage120, "ModelAllowlist.DefaultBehavior", [[0, "UNSPECIFIED"], [1, "ENABLED"], [2, "DISABLED"]], 1);
    ModelAllowlist_FirstPartyModelDefault = enumType2(proto3, __protoPackage120, "ModelAllowlist.FirstPartyModelDefault", [[0, "UNSPECIFIED"], [1, "IMMEDIATELY"], [2, "AFTER_7_DAYS"], [3, "MANUALLY"]], 1);
    FirstPartyPendingModel = class _FirstPartyPendingModel extends __protoMessage3116 {
      constructor(data) {
        super();
        this.mcid = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FirstPartyPendingModel().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FirstPartyPendingModel().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FirstPartyPendingModel().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FirstPartyPendingModel, a, b2);
      }
      static $() {
        return ["FirstPartyPendingModel|1 mcid 9|2 enables_at 3?"];
      }
    };
    LlmGatewayTeamCredentialStatus = class _LlmGatewayTeamCredentialStatus extends __protoMessage3116 {
      constructor(data) {
        super();
        this.configured = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _LlmGatewayTeamCredentialStatus().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _LlmGatewayTeamCredentialStatus().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _LlmGatewayTeamCredentialStatus().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LlmGatewayTeamCredentialStatus, a, b2);
      }
      static $() {
        return ["LlmGatewayTeamCredentialStatus|1 configured 8"];
      }
    };
    TeamLlmGatewayCredentialStatus = class _TeamLlmGatewayCredentialStatus extends __protoMessage3116 {
      constructor(data) {
        super();
        this.configured = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TeamLlmGatewayCredentialStatus().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TeamLlmGatewayCredentialStatus().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TeamLlmGatewayCredentialStatus().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TeamLlmGatewayCredentialStatus, a, b2);
      }
      static $() {
        return ["TeamLlmGatewayCredentialStatus|1 configured 8|2 credential_version 5?|3 updated_at_epoch_millis 3?"];
      }
    };
    GetTeamLlmGatewayCredentialStatusRequest = class _GetTeamLlmGatewayCredentialStatusRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamLlmGatewayCredentialStatusRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamLlmGatewayCredentialStatusRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamLlmGatewayCredentialStatusRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamLlmGatewayCredentialStatusRequest, a, b2);
      }
      static $() {
        return ["GetTeamLlmGatewayCredentialStatusRequest|1 team_id 5"];
      }
    };
    GetTeamLlmGatewayCredentialStatusResponse = class _GetTeamLlmGatewayCredentialStatusResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamLlmGatewayCredentialStatusResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamLlmGatewayCredentialStatusResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamLlmGatewayCredentialStatusResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamLlmGatewayCredentialStatusResponse, a, b2);
      }
      static $() {
        return ["GetTeamLlmGatewayCredentialStatusResponse|1 status #0", TeamLlmGatewayCredentialStatus];
      }
    };
    SetTeamLlmGatewayCredentialRequest = class _SetTeamLlmGatewayCredentialRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.credential = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetTeamLlmGatewayCredentialRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetTeamLlmGatewayCredentialRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetTeamLlmGatewayCredentialRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetTeamLlmGatewayCredentialRequest, a, b2);
      }
      static $() {
        return ["SetTeamLlmGatewayCredentialRequest|1 team_id 5|2 credential 9"];
      }
    };
    SetTeamLlmGatewayCredentialResponse = class _SetTeamLlmGatewayCredentialResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetTeamLlmGatewayCredentialResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetTeamLlmGatewayCredentialResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetTeamLlmGatewayCredentialResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetTeamLlmGatewayCredentialResponse, a, b2);
      }
      static $() {
        return ["SetTeamLlmGatewayCredentialResponse|1 status #0", TeamLlmGatewayCredentialStatus];
      }
    };
    ReplaceTeamLlmGatewayCredentialRequest = class _ReplaceTeamLlmGatewayCredentialRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.credential = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReplaceTeamLlmGatewayCredentialRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReplaceTeamLlmGatewayCredentialRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReplaceTeamLlmGatewayCredentialRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReplaceTeamLlmGatewayCredentialRequest, a, b2);
      }
      static $() {
        return ["ReplaceTeamLlmGatewayCredentialRequest|1 team_id 5|2 credential 9"];
      }
    };
    ReplaceTeamLlmGatewayCredentialResponse = class _ReplaceTeamLlmGatewayCredentialResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReplaceTeamLlmGatewayCredentialResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReplaceTeamLlmGatewayCredentialResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReplaceTeamLlmGatewayCredentialResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReplaceTeamLlmGatewayCredentialResponse, a, b2);
      }
      static $() {
        return ["ReplaceTeamLlmGatewayCredentialResponse|1 status #0", TeamLlmGatewayCredentialStatus];
      }
    };
    ClearTeamLlmGatewayCredentialRequest = class _ClearTeamLlmGatewayCredentialRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ClearTeamLlmGatewayCredentialRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ClearTeamLlmGatewayCredentialRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ClearTeamLlmGatewayCredentialRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ClearTeamLlmGatewayCredentialRequest, a, b2);
      }
      static $() {
        return ["ClearTeamLlmGatewayCredentialRequest|1 team_id 5"];
      }
    };
    ClearTeamLlmGatewayCredentialResponse = class _ClearTeamLlmGatewayCredentialResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ClearTeamLlmGatewayCredentialResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ClearTeamLlmGatewayCredentialResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ClearTeamLlmGatewayCredentialResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ClearTeamLlmGatewayCredentialResponse, a, b2);
      }
      static $() {
        return ["ClearTeamLlmGatewayCredentialResponse|1 status #0", TeamLlmGatewayCredentialStatus];
      }
    };
    LlmGatewayModelDiscoverySource = class _LlmGatewayModelDiscoverySource extends __protoMessage3116 {
      constructor(data) {
        super();
        this.family = "";
        this.discoveryUrl = "";
        this.adapter = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _LlmGatewayModelDiscoverySource().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _LlmGatewayModelDiscoverySource().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _LlmGatewayModelDiscoverySource().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LlmGatewayModelDiscoverySource, a, b2);
      }
      static $() {
        return ["LlmGatewayModelDiscoverySource|1 family 9|2 discovery_url 9|3 adapter 9"];
      }
    };
    LlmGatewayModelDiscovery = class _LlmGatewayModelDiscovery extends __protoMessage3116 {
      constructor(data) {
        super();
        this.enabled = false;
        this.sources = [];
        this.scope = LlmGatewayDiscoveryScope.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _LlmGatewayModelDiscovery().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _LlmGatewayModelDiscovery().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _LlmGatewayModelDiscovery().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LlmGatewayModelDiscovery, a, b2);
      }
      static $() {
        return ["LlmGatewayModelDiscovery|1 enabled 8|2 sources #0*|3 scope #1", LlmGatewayModelDiscoverySource, LlmGatewayDiscoveryScope];
      }
    };
    UpdateTeamLlmGatewayModelDiscoveryRequest = class _UpdateTeamLlmGatewayModelDiscoveryRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamLlmGatewayModelDiscoveryRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamLlmGatewayModelDiscoveryRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamLlmGatewayModelDiscoveryRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamLlmGatewayModelDiscoveryRequest, a, b2);
      }
      static $() {
        return ["UpdateTeamLlmGatewayModelDiscoveryRequest|1 team_id 5|2 model_discovery #0", LlmGatewayModelDiscovery];
      }
    };
    UpdateTeamLlmGatewayModelDiscoveryResponse = class _UpdateTeamLlmGatewayModelDiscoveryResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamLlmGatewayModelDiscoveryResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamLlmGatewayModelDiscoveryResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamLlmGatewayModelDiscoveryResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamLlmGatewayModelDiscoveryResponse, a, b2);
      }
      static $() {
        return ["UpdateTeamLlmGatewayModelDiscoveryResponse|1 model_discovery #0", LlmGatewayModelDiscovery];
      }
    };
    UpdateTeamLlmGatewayProviderEndpointsRequest = class _UpdateTeamLlmGatewayProviderEndpointsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.endpoints = {};
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamLlmGatewayProviderEndpointsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamLlmGatewayProviderEndpointsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamLlmGatewayProviderEndpointsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamLlmGatewayProviderEndpointsRequest, a, b2);
      }
      static $() {
        return ["UpdateTeamLlmGatewayProviderEndpointsRequest|1 team_id 5|2 endpoints 9,9"];
      }
    };
    UpdateTeamLlmGatewayProviderEndpointsResponse = class _UpdateTeamLlmGatewayProviderEndpointsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.endpoints = {};
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamLlmGatewayProviderEndpointsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamLlmGatewayProviderEndpointsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamLlmGatewayProviderEndpointsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamLlmGatewayProviderEndpointsResponse, a, b2);
      }
      static $() {
        return ["UpdateTeamLlmGatewayProviderEndpointsResponse|1 endpoints 9,9"];
      }
    };
    LlmGatewaySettings = class _LlmGatewaySettings extends __protoMessage3116 {
      constructor(data) {
        super();
        this.enabled = false;
        this.endpoints = {};
        this.outboundModelPrefixes = {};
        this.outboundModelRewrites = {};
        this.audience = "";
        this.canEnable = false;
        this.authMode = LlmGatewayAuthMode.UNSPECIFIED;
        this.credentialSourceStrategy = LlmGatewayCredentialSourceStrategy.UNSPECIFIED;
        this.routingMode = LlmGatewayRoutingMode.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _LlmGatewaySettings().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _LlmGatewaySettings().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _LlmGatewaySettings().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LlmGatewaySettings, a, b2);
      }
      static $() {
        return ["LlmGatewaySettings|1 enabled 8|2 endpoints 9,9|9 outbound_model_prefixes 9,9|10 outbound_model_rewrites 9,9|3 audience 9|4 routing #0|5 can_enable 8|6 auth_mode #1|7 team_credential_status #2|8 credential_source_strategy #3|11 model_discovery #4|12 routing_mode #5", LlmGatewayRouting, LlmGatewayAuthMode, LlmGatewayTeamCredentialStatus, LlmGatewayCredentialSourceStrategy, LlmGatewayModelDiscovery, LlmGatewayRoutingMode];
      }
    };
    LlmGatewayRouting = class _LlmGatewayRouting extends __protoMessage3116 {
      constructor(data) {
        super();
        this.providers = {};
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _LlmGatewayRouting().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _LlmGatewayRouting().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _LlmGatewayRouting().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LlmGatewayRouting, a, b2);
      }
      static $() {
        return ["LlmGatewayRouting|1 providers 9,#0", LlmGatewayRoutingProviderEntry];
      }
    };
    LlmGatewayRoutingProviderEntry = class _LlmGatewayRoutingProviderEntry extends __protoMessage3116 {
      constructor(data) {
        super();
        this.enabled = false;
        this.models = {};
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _LlmGatewayRoutingProviderEntry().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _LlmGatewayRoutingProviderEntry().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _LlmGatewayRoutingProviderEntry().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LlmGatewayRoutingProviderEntry, a, b2);
      }
      static $() {
        return ["LlmGatewayRoutingProviderEntry|1 enabled 8|2 models 9,#0", LlmGatewayRoutedModelEntry];
      }
    };
    LlmGatewayRoutedModelEntry = class _LlmGatewayRoutedModelEntry extends __protoMessage3116 {
      constructor(data) {
        super();
        this.enabled = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _LlmGatewayRoutedModelEntry().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _LlmGatewayRoutedModelEntry().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _LlmGatewayRoutedModelEntry().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LlmGatewayRoutedModelEntry, a, b2);
      }
      static $() {
        return ["LlmGatewayRoutedModelEntry|1 enabled 8"];
      }
    };
    AutoReviewRunModeReset = class _AutoReviewRunModeReset extends __protoMessage3116 {
      constructor(data) {
        super();
        this.issuedAtMs = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AutoReviewRunModeReset().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AutoReviewRunModeReset().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AutoReviewRunModeReset().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AutoReviewRunModeReset, a, b2);
      }
      static $() {
        return ["AutoReviewRunModeReset|1 issued_at_ms 3"];
      }
    };