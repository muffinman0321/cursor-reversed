GetPagerDutyAuthUrlRequest = class _GetPagerDutyAuthUrlRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetPagerDutyAuthUrlRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetPagerDutyAuthUrlRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetPagerDutyAuthUrlRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPagerDutyAuthUrlRequest, a, b2);
      }
      static $() {
        return ["GetPagerDutyAuthUrlRequest"];
      }
    };
    GetPagerDutyAuthUrlResponse = class _GetPagerDutyAuthUrlResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.authUrl = "";
        this.csrfToken = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetPagerDutyAuthUrlResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetPagerDutyAuthUrlResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetPagerDutyAuthUrlResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPagerDutyAuthUrlResponse, a, b2);
      }
      static $() {
        return ["GetPagerDutyAuthUrlResponse|1 auth_url 9|2 csrf_token 9"];
      }
    };
    ConnectPagerDutyCallbackRequest = class _ConnectPagerDutyCallbackRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.code = "";
        this.state = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConnectPagerDutyCallbackRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConnectPagerDutyCallbackRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConnectPagerDutyCallbackRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConnectPagerDutyCallbackRequest, a, b2);
      }
      static $() {
        return ["ConnectPagerDutyCallbackRequest|1 code 9|2 state 9"];
      }
    };
    ConnectPagerDutyCallbackResponse = class _ConnectPagerDutyCallbackResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.success = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConnectPagerDutyCallbackResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConnectPagerDutyCallbackResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConnectPagerDutyCallbackResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConnectPagerDutyCallbackResponse, a, b2);
      }
      static $() {
        return ["ConnectPagerDutyCallbackResponse|1 success 8"];
      }
    };
    GetPagerDutyStatusRequest = class _GetPagerDutyStatusRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetPagerDutyStatusRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetPagerDutyStatusRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetPagerDutyStatusRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPagerDutyStatusRequest, a, b2);
      }
      static $() {
        return ["GetPagerDutyStatusRequest"];
      }
    };
    GetPagerDutyStatusResponse = class _GetPagerDutyStatusResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.isConnected = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetPagerDutyStatusResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetPagerDutyStatusResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetPagerDutyStatusResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPagerDutyStatusResponse, a, b2);
      }
      static $() {
        return ["GetPagerDutyStatusResponse|1 is_connected 8|2 account_name 9?|3 subdomain 9?"];
      }
    };
    GetPagerDutyServicesRequest = class _GetPagerDutyServicesRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetPagerDutyServicesRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetPagerDutyServicesRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetPagerDutyServicesRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPagerDutyServicesRequest, a, b2);
      }
      static $() {
        return ["GetPagerDutyServicesRequest"];
      }
    };
    GetPagerDutyServicesResponse = class _GetPagerDutyServicesResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.services = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetPagerDutyServicesResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetPagerDutyServicesResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetPagerDutyServicesResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPagerDutyServicesResponse, a, b2);
      }
      static $() {
        return ["GetPagerDutyServicesResponse|1 services #0*", PagerDutyServiceInfo];
      }
    };
    PagerDutyServiceInfo = class _PagerDutyServiceInfo extends __protoMessage3116 {
      constructor(data) {
        super();
        this.id = "";
        this.name = "";
        this.description = "";
        this.status = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PagerDutyServiceInfo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PagerDutyServiceInfo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PagerDutyServiceInfo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PagerDutyServiceInfo, a, b2);
      }
      static $() {
        return ["PagerDutyServiceInfo|1 id 9|2 name 9|3 description 9|4 status 9"];
      }
    };
    DisconnectPagerDutyRequest = class _DisconnectPagerDutyRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DisconnectPagerDutyRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DisconnectPagerDutyRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DisconnectPagerDutyRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DisconnectPagerDutyRequest, a, b2);
      }
      static $() {
        return ["DisconnectPagerDutyRequest"];
      }
    };
    DisconnectPagerDutyResponse = class _DisconnectPagerDutyResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.success = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DisconnectPagerDutyResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DisconnectPagerDutyResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DisconnectPagerDutyResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DisconnectPagerDutyResponse, a, b2);
      }
      static $() {
        return ["DisconnectPagerDutyResponse|1 success 8"];
      }
    };
    GetSlackUserSettingsRequest = class _GetSlackUserSettingsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetSlackUserSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetSlackUserSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetSlackUserSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetSlackUserSettingsRequest, a, b2);
      }
      static $() {
        return ["GetSlackUserSettingsRequest|1 team_id 5"];
      }
    };
    GetSlackUserSettingsResponse = class _GetSlackUserSettingsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.hasSlackAuth = false;
        this.defaultRepo = "";
        this.defaultBranch = "";
        this.defaultModel = "";
        this.canShow = false;
        this.openPrByDefault = false;
        this.ciFailureFollowupEnabled = false;
        this.branchPrefix = "";
        this.slackCursorTeamLocked = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetSlackUserSettingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetSlackUserSettingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetSlackUserSettingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetSlackUserSettingsResponse, a, b2);
      }
      static $() {
        return ["GetSlackUserSettingsResponse|1 has_slack_auth 8|2 default_repo 9|3 default_branch 9|4 default_model 9|5 can_show 8|6 open_pr_by_default 8|7 use_github_app_for_auto_draft_prs 8?|8 ci_failure_followup_enabled 8|9 branch_prefix 9|10 default_model_selection #0?|11 slack_cursor_team_id 5?|12 slack_effective_cursor_team_id 5?|13 slack_cursor_team_locked 8|14 default_environment_public_id 9?", CloudAgentModelSelection];
      }
    };
    UnlinkSlackAccessRequest = class _UnlinkSlackAccessRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UnlinkSlackAccessRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UnlinkSlackAccessRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UnlinkSlackAccessRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UnlinkSlackAccessRequest, a, b2);
      }
      static $() {
        return ["UnlinkSlackAccessRequest"];
      }
    };
    UnlinkSlackAccessResponse = class _UnlinkSlackAccessResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.success = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UnlinkSlackAccessResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UnlinkSlackAccessResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UnlinkSlackAccessResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UnlinkSlackAccessResponse, a, b2);
      }
      static $() {
        return ["UnlinkSlackAccessResponse|1 success 8"];
      }
    };
    UpdateSlackUserSettingsRequest = class _UpdateSlackUserSettingsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.defaultRepo = "";
        this.defaultBranch = "";
        this.defaultModel = "";
        this.openPrByDefault = false;
        this.ciFailureFollowupEnabled = false;
        this.branchPrefix = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateSlackUserSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateSlackUserSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateSlackUserSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateSlackUserSettingsRequest, a, b2);
      }
      static $() {
        return ["UpdateSlackUserSettingsRequest|1 team_id 5|2 default_repo 9|3 default_branch 9|4 default_model 9|5 open_pr_by_default 8|6 use_github_app_for_auto_draft_prs 8?|7 ci_failure_followup_enabled 8|8 branch_prefix 9|9 default_model_selection #0?|10 default_environment_public_id 9?", CloudAgentModelSelection];
      }
    };
    UpdateSlackUserSettingsResponse = class _UpdateSlackUserSettingsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateSlackUserSettingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateSlackUserSettingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateSlackUserSettingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateSlackUserSettingsResponse, a, b2);
      }
      static $() {
        return ["UpdateSlackUserSettingsResponse"];
      }
    };
    SlackRepoRoutingRule = class _SlackRepoRoutingRule extends __protoMessage3116 {
      constructor(data) {
        super();
        this.id = 0;
        this.pattern = "";
        this.repo = "";
        this.isTeamRule = false;
        this.targetType = SlackRoutingRuleTargetType.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SlackRepoRoutingRule().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SlackRepoRoutingRule().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SlackRepoRoutingRule().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SlackRepoRoutingRule, a, b2);
      }
      static $() {
        return ["SlackRepoRoutingRule|1 id 5|2 pattern 9|3 repo 9|4 is_team_rule 8|5 target_type #0|6 environment_public_id 9?", SlackRoutingRuleTargetType];
      }
    };
    GetSlackRepoRoutingRulesRequest = class _GetSlackRepoRoutingRulesRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetSlackRepoRoutingRulesRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetSlackRepoRoutingRulesRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetSlackRepoRoutingRulesRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetSlackRepoRoutingRulesRequest, a, b2);
      }
      static $() {
        return ["GetSlackRepoRoutingRulesRequest|1 team_id 5"];
      }
    };
    GetSlackRepoRoutingRulesResponse = class _GetSlackRepoRoutingRulesResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.rules = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetSlackRepoRoutingRulesResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetSlackRepoRoutingRulesResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetSlackRepoRoutingRulesResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetSlackRepoRoutingRulesResponse, a, b2);
      }
      static $() {
        return ["GetSlackRepoRoutingRulesResponse|1 rules #0*", SlackRepoRoutingRule];
      }
    };
    CreateSlackRepoRoutingRuleRequest = class _CreateSlackRepoRoutingRuleRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.pattern = "";
        this.repo = "";
        this.targetType = SlackRoutingRuleTargetType.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateSlackRepoRoutingRuleRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateSlackRepoRoutingRuleRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateSlackRepoRoutingRuleRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateSlackRepoRoutingRuleRequest, a, b2);
      }
      static $() {
        return ["CreateSlackRepoRoutingRuleRequest|1 team_id 5|2 pattern 9|3 repo 9|4 target_type #0|5 environment_public_id 9?", SlackRoutingRuleTargetType];
      }
    };
    CreateSlackRepoRoutingRuleResponse = class _CreateSlackRepoRoutingRuleResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateSlackRepoRoutingRuleResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateSlackRepoRoutingRuleResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateSlackRepoRoutingRuleResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateSlackRepoRoutingRuleResponse, a, b2);
      }
      static $() {
        return ["CreateSlackRepoRoutingRuleResponse|1 rule #0", SlackRepoRoutingRule];
      }
    };
    DeleteSlackRepoRoutingRuleRequest = class _DeleteSlackRepoRoutingRuleRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.ruleId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteSlackRepoRoutingRuleRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteSlackRepoRoutingRuleRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteSlackRepoRoutingRuleRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteSlackRepoRoutingRuleRequest, a, b2);
      }
      static $() {
        return ["DeleteSlackRepoRoutingRuleRequest|1 team_id 5|2 rule_id 9"];
      }
    };
    DeleteSlackRepoRoutingRuleResponse = class _DeleteSlackRepoRoutingRuleResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteSlackRepoRoutingRuleResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteSlackRepoRoutingRuleResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteSlackRepoRoutingRuleResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteSlackRepoRoutingRuleResponse, a, b2);
      }
      static $() {
        return ["DeleteSlackRepoRoutingRuleResponse"];
      }
    };
    UpdateSlackRepoRoutingRuleRequest = class _UpdateSlackRepoRoutingRuleRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.ruleId = "";
        this.pattern = "";
        this.repo = "";
        this.targetType = SlackRoutingRuleTargetType.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateSlackRepoRoutingRuleRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateSlackRepoRoutingRuleRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateSlackRepoRoutingRuleRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateSlackRepoRoutingRuleRequest, a, b2);
      }
      static $() {
        return ["UpdateSlackRepoRoutingRuleRequest|1 team_id 5|2 rule_id 9|3 pattern 9|4 repo 9|5 target_type #0|6 environment_public_id 9?", SlackRoutingRuleTargetType];
      }
    };
    UpdateSlackRepoRoutingRuleResponse = class _UpdateSlackRepoRoutingRuleResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateSlackRepoRoutingRuleResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateSlackRepoRoutingRuleResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateSlackRepoRoutingRuleResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateSlackRepoRoutingRuleResponse, a, b2);
      }
      static $() {
        return ["UpdateSlackRepoRoutingRuleResponse|1 rule #0", SlackRepoRoutingRule];
      }
    };
    SlackDefaultWorkerRule = class _SlackDefaultWorkerRule extends __protoMessage3116 {
      constructor(data) {
        super();
        this.id = 0;
        this.repo = "";
        this.workerName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SlackDefaultWorkerRule().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SlackDefaultWorkerRule().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SlackDefaultWorkerRule().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SlackDefaultWorkerRule, a, b2);
      }
      static $() {
        return ["SlackDefaultWorkerRule|1 id 5|2 repo 9|3 worker_name 9"];
      }
    };
    GetSlackDefaultWorkerRulesRequest = class _GetSlackDefaultWorkerRulesRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetSlackDefaultWorkerRulesRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetSlackDefaultWorkerRulesRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetSlackDefaultWorkerRulesRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetSlackDefaultWorkerRulesRequest, a, b2);
      }
      static $() {
        return ["GetSlackDefaultWorkerRulesRequest"];
      }
    };
    GetSlackDefaultWorkerRulesResponse = class _GetSlackDefaultWorkerRulesResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.rules = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetSlackDefaultWorkerRulesResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetSlackDefaultWorkerRulesResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetSlackDefaultWorkerRulesResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetSlackDefaultWorkerRulesResponse, a, b2);
      }
      static $() {
        return ["GetSlackDefaultWorkerRulesResponse|1 rules #0*", SlackDefaultWorkerRule];
      }
    };
    SetSlackDefaultWorkerRuleRequest = class _SetSlackDefaultWorkerRuleRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.repo = "";
        this.workerName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetSlackDefaultWorkerRuleRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetSlackDefaultWorkerRuleRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetSlackDefaultWorkerRuleRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetSlackDefaultWorkerRuleRequest, a, b2);
      }
      static $() {
        return ["SetSlackDefaultWorkerRuleRequest|1 repo 9|2 worker_name 9"];
      }
    };
    SetSlackDefaultWorkerRuleResponse = class _SetSlackDefaultWorkerRuleResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetSlackDefaultWorkerRuleResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetSlackDefaultWorkerRuleResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetSlackDefaultWorkerRuleResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetSlackDefaultWorkerRuleResponse, a, b2);
      }
      static $() {
        return ["SetSlackDefaultWorkerRuleResponse|1 rule #0", SlackDefaultWorkerRule];
      }
    };
    DeleteSlackDefaultWorkerRuleRequest = class _DeleteSlackDefaultWorkerRuleRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.repo = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteSlackDefaultWorkerRuleRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteSlackDefaultWorkerRuleRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteSlackDefaultWorkerRuleRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteSlackDefaultWorkerRuleRequest, a, b2);
      }
      static $() {
        return ["DeleteSlackDefaultWorkerRuleRequest|1 repo 9"];
      }
    };
    DeleteSlackDefaultWorkerRuleResponse = class _DeleteSlackDefaultWorkerRuleResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteSlackDefaultWorkerRuleResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteSlackDefaultWorkerRuleResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteSlackDefaultWorkerRuleResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteSlackDefaultWorkerRuleResponse, a, b2);
      }
      static $() {
        return ["DeleteSlackDefaultWorkerRuleResponse"];
      }
    };
    IsOnNewPricingRequest = class _IsOnNewPricingRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _IsOnNewPricingRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _IsOnNewPricingRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _IsOnNewPricingRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_IsOnNewPricingRequest, a, b2);
      }
      static $() {
        return ["IsOnNewPricingRequest"];
      }
    };
    IsOnNewPricingResponse = class _IsOnNewPricingResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.isOnNewPricing = false;
        this.isOptedOut = false;
        this.hasAutoSpillover = false;
        this.hasTieredSelfServeTeamSpillover = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _IsOnNewPricingResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _IsOnNewPricingResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _IsOnNewPricingResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_IsOnNewPricingResponse, a, b2);
      }
      static $() {
        return ["IsOnNewPricingResponse|1 is_on_new_pricing 8|2 is_opted_out 8|3 has_auto_spillover 8|4 dashboard_user_id 5?|5 has_tiered_self_serve_team_spillover 8"];
      }
    };
    LogSlackbotAuthConversionFunnelRequest = class _LogSlackbotAuthConversionFunnelRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.checkpoints = {};
        this.isTeamAdmin = false;
        this.isLoading = false;
        this.isPrivacyModeLoading = false;
        this.isGithubLoading = false;
        this.isUsagePricingLoading = false;
        this.triggeredByGithubConnect = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _LogSlackbotAuthConversionFunnelRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _LogSlackbotAuthConversionFunnelRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _LogSlackbotAuthConversionFunnelRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LogSlackbotAuthConversionFunnelRequest, a, b2);
      }
      static $() {
        return ["LogSlackbotAuthConversionFunnelRequest|1 checkpoints 9,8|2 privacy_mode #0?|3 is_team_admin 8|4 is_loading 8|5 is_privacy_mode_loading 8|6 is_github_loading 8|7 is_usage_pricing_loading 8|8 triggered_by_github_connect 8|9 scm_provider 9?", PrivacyMode];
      }
    };
    LogSlackbotAuthConversionFunnelResponse = class _LogSlackbotAuthConversionFunnelResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _LogSlackbotAuthConversionFunnelResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _LogSlackbotAuthConversionFunnelResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _LogSlackbotAuthConversionFunnelResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LogSlackbotAuthConversionFunnelResponse, a, b2);
      }
      static $() {
        return ["LogSlackbotAuthConversionFunnelResponse"];
      }
    };
    LogClickedConnectSlackRequest = class _LogClickedConnectSlackRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.origin = LogClickedConnectSlackRequest_Origin.UNSPECIFIED;
        this.skipSetupFlow = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _LogClickedConnectSlackRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _LogClickedConnectSlackRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _LogClickedConnectSlackRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LogClickedConnectSlackRequest, a, b2);
      }
      static $() {
        return ["LogClickedConnectSlackRequest|1 origin #0|2 skip_setup_flow 8", LogClickedConnectSlackRequest_Origin];
      }
    };
    LogClickedConnectSlackRequest_Origin = enumType2(proto3, __protoPackage120, "LogClickedConnectSlackRequest.Origin", [[0, "UNSPECIFIED"], [1, "APP"], [2, "WEBSITE"], [3, "SLACK"], [4, "PUBLIC_URL"]], 1);
    LogClickedConnectSlackResponse = class _LogClickedConnectSlackResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _LogClickedConnectSlackResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _LogClickedConnectSlackResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _LogClickedConnectSlackResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LogClickedConnectSlackResponse, a, b2);
      }
      static $() {
        return ["LogClickedConnectSlackResponse"];
      }
    };