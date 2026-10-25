GetEventCodeInfoResponse = class _GetEventCodeInfoResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.found = false;
        this.eventName = "";
        this.creditCents = protoInt64.zero;
        this.claimState = EventCodeClaimState.UNSPECIFIED;
        this.claimStartsAtMs = protoInt64.zero;
        this.claimEndsAtMs = protoInt64.zero;
        this.creditTtlDays = 0;
        this.creditDestination = EventCodeCreditDestination.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetEventCodeInfoResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetEventCodeInfoResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetEventCodeInfoResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetEventCodeInfoResponse, a, b2);
      }
      static $() {
        return ["GetEventCodeInfoResponse|1 found 8|2 event_name 9|3 credit_cents 3|4 claim_state #0|5 claim_starts_at_ms 3|6 claim_ends_at_ms 3|7 credit_ttl_days 5|8 credit_destination #1", EventCodeClaimState, EventCodeCreditDestination];
      }
    };
    RedeemEventCodeRequest = class _RedeemEventCodeRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.code = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RedeemEventCodeRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RedeemEventCodeRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RedeemEventCodeRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RedeemEventCodeRequest, a, b2);
      }
      static $() {
        return ["RedeemEventCodeRequest|1 code 9"];
      }
    };
    RedeemEventCodeResponse = class _RedeemEventCodeResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.success = false;
        this.claimState = EventCodeClaimState.UNSPECIFIED;
        this.alreadyClaimed = false;
        this.creditCents = protoInt64.zero;
        this.grantExpiresAtMs = protoInt64.zero;
        this.creditDestination = EventCodeCreditDestination.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RedeemEventCodeResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RedeemEventCodeResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RedeemEventCodeResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RedeemEventCodeResponse, a, b2);
      }
      static $() {
        return ["RedeemEventCodeResponse|1 success 8|2 claim_state #0|3 already_claimed 8|4 credit_cents 3|5 grant_expires_at_ms 3|6 credit_destination #1", EventCodeClaimState, EventCodeCreditDestination];
      }
    };
    GetActiveOffboardingBannerRequest = class _GetActiveOffboardingBannerRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetActiveOffboardingBannerRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetActiveOffboardingBannerRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetActiveOffboardingBannerRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetActiveOffboardingBannerRequest, a, b2);
      }
      static $() {
        return ["GetActiveOffboardingBannerRequest|1 team_id 5?"];
      }
    };
    GetActiveOffboardingBannerResponse = class _GetActiveOffboardingBannerResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.hasBanner = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetActiveOffboardingBannerResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetActiveOffboardingBannerResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetActiveOffboardingBannerResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetActiveOffboardingBannerResponse, a, b2);
      }
      static $() {
        return ["GetActiveOffboardingBannerResponse|1 has_banner 8|2 banner #0?", OffboardingBanner];
      }
    };
    OffboardingBanner = class _OffboardingBanner extends __protoMessage3116 {
      constructor(data) {
        super();
        this.id = "";
        this.severity = "";
        this.messageKey = "";
        this.dismissible = false;
        this.flowType = "";
        this.phaseId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _OffboardingBanner().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _OffboardingBanner().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _OffboardingBanner().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_OffboardingBanner, a, b2);
      }
      static $() {
        return ["OffboardingBanner|1 id 9|2 severity 9|3 message_key 9|4 countdown_date_epoch_millis 3?|5 dismissible 8|6 flow_type 9|7 phase_id 9|8 action_url 9?"];
      }
    };
    ClientActionRequest = class _ClientActionRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.action = "";
        this.args = {};
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ClientActionRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ClientActionRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ClientActionRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ClientActionRequest, a, b2);
      }
      static $() {
        return ["ClientActionRequest|1 action 9|2 args 9,9"];
      }
    };
    ClientActionResponse = class _ClientActionResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.success = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ClientActionResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ClientActionResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ClientActionResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ClientActionResponse, a, b2);
      }
      static $() {
        return ["ClientActionResponse|1 success 8|2 error_message 9?|3 info_message 9?|4 open_url 9?|5 confirmation #0?", ClientActionConfirmation];
      }
    };
    ClientActionConfirmation = class _ClientActionConfirmation extends __protoMessage3116 {
      constructor(data) {
        super();
        this.title = "";
        this.message = "";
        this.confirmLabel = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ClientActionConfirmation().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ClientActionConfirmation().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ClientActionConfirmation().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ClientActionConfirmation, a, b2);
      }
      static $() {
        return ["ClientActionConfirmation|1 title 9|2 message 9|3 confirm_label 9|4 action #0", DashboardAction];
      }
    };
    Rule = class _Rule extends __protoMessage3116 {
      constructor(data) {
        super();
        this.id = "";
        this.name = "";
        this.content = "";
        this.globs = [];
        this.isActive = false;
        this.isRequired = false;
        this.agentType = TeamRuleAgentType.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _Rule().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _Rule().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _Rule().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_Rule, a, b2);
      }
      static $() {
        return ["Rule|1 id 9|2 name 9|3 content 9|6 globs 9*|4 is_active 8|5 is_required 8|7 agent_type #0", TeamRuleAgentType];
      }
    };
    GetTeamRulesRequest = class _GetTeamRulesRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamRulesRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamRulesRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamRulesRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamRulesRequest, a, b2);
      }
      static $() {
        return ["GetTeamRulesRequest|1 active_only 8?|2 team_id 5?|3 include_member_group_rules 8?"];
      }
    };
    GetTeamRulesResponse = class _GetTeamRulesResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.rules = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamRulesResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamRulesResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamRulesResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamRulesResponse, a, b2);
      }
      static $() {
        return ["GetTeamRulesResponse|1 rules #0*", Rule];
      }
    };
    CreateTeamRuleRequest = class _CreateTeamRuleRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.name = "";
        this.content = "";
        this.globs = [];
        this.isActive = false;
        this.isRequired = false;
        this.agentType = TeamRuleAgentType.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateTeamRuleRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateTeamRuleRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateTeamRuleRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateTeamRuleRequest, a, b2);
      }
      static $() {
        return ["CreateTeamRuleRequest|1 name 9|2 content 9|5 globs 9*|3 is_active 8|4 is_required 8|6 team_id 5?|7 agent_type #0", TeamRuleAgentType];
      }
    };
    CreateTeamRuleResponse = class _CreateTeamRuleResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateTeamRuleResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateTeamRuleResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateTeamRuleResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateTeamRuleResponse, a, b2);
      }
      static $() {
        return ["CreateTeamRuleResponse|1 rule #0", Rule];
      }
    };
    UpdateTeamRuleRequest = class _UpdateTeamRuleRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.ruleId = "";
        this.globs = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamRuleRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamRuleRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamRuleRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamRuleRequest, a, b2);
      }
      static $() {
        return ["UpdateTeamRuleRequest|1 rule_id 9|2 name 9?|3 content 9?|6 globs 9*|4 is_active 8?|5 is_required 8?|7 team_id 5?|8 agent_type #0?", TeamRuleAgentType];
      }
    };
    UpdateTeamRuleResponse = class _UpdateTeamRuleResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamRuleResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamRuleResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamRuleResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamRuleResponse, a, b2);
      }
      static $() {
        return ["UpdateTeamRuleResponse|1 rule #0", Rule];
      }
    };
    DeleteTeamRuleRequest = class _DeleteTeamRuleRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.ruleId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteTeamRuleRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteTeamRuleRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteTeamRuleRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteTeamRuleRequest, a, b2);
      }
      static $() {
        return ["DeleteTeamRuleRequest|1 rule_id 9|2 team_id 5?"];
      }
    };
    DeleteTeamRuleResponse = class _DeleteTeamRuleResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteTeamRuleResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteTeamRuleResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteTeamRuleResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteTeamRuleResponse, a, b2);
      }
      static $() {
        return ["DeleteTeamRuleResponse"];
      }
    };
    GetTeamGroupRulesRequest = class _GetTeamGroupRulesRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.groupPublicId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamGroupRulesRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamGroupRulesRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamGroupRulesRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamGroupRulesRequest, a, b2);
      }
      static $() {
        return ["GetTeamGroupRulesRequest|1 team_id 5|2 group_public_id 9|3 active_only 8?"];
      }
    };
    GetTeamGroupRulesResponse = class _GetTeamGroupRulesResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.rules = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamGroupRulesResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamGroupRulesResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamGroupRulesResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamGroupRulesResponse, a, b2);
      }
      static $() {
        return ["GetTeamGroupRulesResponse|1 rules #0*", Rule];
      }
    };
    CreateTeamGroupRuleRequest = class _CreateTeamGroupRuleRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.groupId = protoInt64.zero;
        this.name = "";
        this.content = "";
        this.globs = [];
        this.isActive = false;
        this.isRequired = false;
        this.agentType = TeamRuleAgentType.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateTeamGroupRuleRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateTeamGroupRuleRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateTeamGroupRuleRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateTeamGroupRuleRequest, a, b2);
      }
      static $() {
        return ["CreateTeamGroupRuleRequest|1 team_id 5|2 group_id 3|3 name 9|4 content 9|5 globs 9*|6 is_active 8|7 is_required 8|8 agent_type #0", TeamRuleAgentType];
      }
    };
    CreateTeamGroupRuleResponse = class _CreateTeamGroupRuleResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateTeamGroupRuleResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateTeamGroupRuleResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateTeamGroupRuleResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateTeamGroupRuleResponse, a, b2);
      }
      static $() {
        return ["CreateTeamGroupRuleResponse|1 rule #0", Rule];
      }
    };
    UpdateTeamGroupRuleRequest = class _UpdateTeamGroupRuleRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.groupId = protoInt64.zero;
        this.ruleId = "";
        this.globs = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamGroupRuleRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamGroupRuleRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamGroupRuleRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamGroupRuleRequest, a, b2);
      }
      static $() {
        return ["UpdateTeamGroupRuleRequest|1 team_id 5|2 group_id 3|3 rule_id 9|4 name 9?|5 content 9?|6 globs 9*|7 is_active 8?|8 is_required 8?|9 agent_type #0?", TeamRuleAgentType];
      }
    };
    UpdateTeamGroupRuleResponse = class _UpdateTeamGroupRuleResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamGroupRuleResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamGroupRuleResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamGroupRuleResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamGroupRuleResponse, a, b2);
      }
      static $() {
        return ["UpdateTeamGroupRuleResponse|1 rule #0", Rule];
      }
    };
    DeleteTeamGroupRuleRequest = class _DeleteTeamGroupRuleRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.groupId = protoInt64.zero;
        this.ruleId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteTeamGroupRuleRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteTeamGroupRuleRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteTeamGroupRuleRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteTeamGroupRuleRequest, a, b2);
      }
      static $() {
        return ["DeleteTeamGroupRuleRequest|1 team_id 5|2 group_id 3|3 rule_id 9"];
      }
    };
    DeleteTeamGroupRuleResponse = class _DeleteTeamGroupRuleResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteTeamGroupRuleResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteTeamGroupRuleResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteTeamGroupRuleResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteTeamGroupRuleResponse, a, b2);
      }
      static $() {
        return ["DeleteTeamGroupRuleResponse"];
      }
    };
    TeamHook = class _TeamHook extends __protoMessage3116 {
      constructor(data) {
        super();
        this.id = 0;
        this.hookStep = "";
        this.scriptName = "";
        this.operatingSystems = [];
        this.isActive = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TeamHook().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TeamHook().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TeamHook().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TeamHook, a, b2);
      }
      static $() {
        return ["TeamHook|1 id 5|2 hook_step 9|3 script_name 9|4 operating_systems 9*|5 is_active 8|6 script_content 9?|7 hook_type 9?|8 prompt_content 9?|9 prompt_model 9?"];
      }
    };
    GetTeamHooksRequest = class _GetTeamHooksRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamHooksRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamHooksRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamHooksRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamHooksRequest, a, b2);
      }
      static $() {
        return ["GetTeamHooksRequest|1 active_only 8?|2 team_id 5?"];
      }
    };
    GetTeamHooksResponse = class _GetTeamHooksResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.hooks = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamHooksResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamHooksResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamHooksResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamHooksResponse, a, b2);
      }
      static $() {
        return ["GetTeamHooksResponse|1 hooks #0*", TeamHook];
      }
    };
    CreateTeamHookRequest = class _CreateTeamHookRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.hookStep = "";
        this.scriptName = "";
        this.operatingSystems = [];
        this.isActive = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateTeamHookRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateTeamHookRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateTeamHookRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateTeamHookRequest, a, b2);
      }
      static $() {
        return ["CreateTeamHookRequest|1 hook_step 9|2 script_name 9|3 operating_systems 9*|4 is_active 8|5 script_content 9?|6 hook_type 9?|7 prompt_content 9?|8 prompt_model 9?|9 team_id 5?"];
      }
    };
    CreateTeamHookResponse = class _CreateTeamHookResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateTeamHookResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateTeamHookResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateTeamHookResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateTeamHookResponse, a, b2);
      }
      static $() {
        return ["CreateTeamHookResponse|1 hook #0", TeamHook];
      }
    };
    UpdateTeamHookRequest = class _UpdateTeamHookRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.hookId = "";
        this.operatingSystems = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamHookRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamHookRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamHookRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamHookRequest, a, b2);
      }
      static $() {
        return ["UpdateTeamHookRequest|1 hook_id 9|2 script_name 9?|3 operating_systems 9*|4 is_active 8?|5 script_content 9?|6 hook_type 9?|7 prompt_content 9?|8 prompt_model 9?|9 team_id 5?"];
      }
    };
    UpdateTeamHookResponse = class _UpdateTeamHookResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamHookResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamHookResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamHookResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamHookResponse, a, b2);
      }
      static $() {
        return ["UpdateTeamHookResponse|1 hook #0", TeamHook];
      }
    };
    DeleteTeamHookRequest = class _DeleteTeamHookRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.hookId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteTeamHookRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteTeamHookRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteTeamHookRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteTeamHookRequest, a, b2);
      }
      static $() {
        return ["DeleteTeamHookRequest|1 hook_id 9|2 team_id 5?"];
      }
    };
    DeleteTeamHookResponse = class _DeleteTeamHookResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteTeamHookResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteTeamHookResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteTeamHookResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteTeamHookResponse, a, b2);
      }
      static $() {
        return ["DeleteTeamHookResponse"];
      }
    };
    TeamCommand = class _TeamCommand extends __protoMessage3116 {
      constructor(data) {
        super();
        this.id = "";
        this.name = "";
        this.content = "";
        this.isActive = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TeamCommand().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TeamCommand().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TeamCommand().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TeamCommand, a, b2);
      }
      static $() {
        return ["TeamCommand|1 id 9|2 name 9|3 content 9|4 description 9?|5 is_active 8"];
      }
    };
    GetTeamCommandsRequest = class _GetTeamCommandsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamCommandsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamCommandsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamCommandsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamCommandsRequest, a, b2);
      }
      static $() {
        return ["GetTeamCommandsRequest|1 active_only 8?|2 team_id 5?"];
      }
    };
    GetTeamCommandsResponse = class _GetTeamCommandsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.commands = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamCommandsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamCommandsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamCommandsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamCommandsResponse, a, b2);
      }
      static $() {
        return ["GetTeamCommandsResponse|1 commands #0*", TeamCommand];
      }
    };
    CreateTeamCommandRequest = class _CreateTeamCommandRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.name = "";
        this.content = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateTeamCommandRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateTeamCommandRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateTeamCommandRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateTeamCommandRequest, a, b2);
      }
      static $() {
        return ["CreateTeamCommandRequest|1 name 9|2 content 9|3 description 9?|4 is_active 8?|5 team_id 5?"];
      }
    };
    CreateTeamCommandResponse = class _CreateTeamCommandResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateTeamCommandResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateTeamCommandResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateTeamCommandResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateTeamCommandResponse, a, b2);
      }
      static $() {
        return ["CreateTeamCommandResponse|1 command #0", TeamCommand];
      }
    };
    UpdateTeamCommandRequest = class _UpdateTeamCommandRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.commandId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamCommandRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamCommandRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamCommandRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamCommandRequest, a, b2);
      }
      static $() {
        return ["UpdateTeamCommandRequest|1 command_id 9|2 name 9?|3 content 9?|4 description 9?|5 is_active 8?|6 team_id 5?"];
      }
    };