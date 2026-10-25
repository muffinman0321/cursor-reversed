DisconnectBitbucketForgeResponse = class _DisconnectBitbucketForgeResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DisconnectBitbucketForgeResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DisconnectBitbucketForgeResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DisconnectBitbucketForgeResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DisconnectBitbucketForgeResponse, a, b2);
      }
      static $() {
        return ["DisconnectBitbucketForgeResponse"];
      }
    };
    JiraProject = class _JiraProject extends __protoMessage3116 {
      constructor(data) {
        super();
        this.id = "";
        this.key = "";
        this.name = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _JiraProject().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _JiraProject().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _JiraProject().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_JiraProject, a, b2);
      }
      static $() {
        return ["JiraProject|1 id 9|2 key 9|3 name 9"];
      }
    };
    GetJiraProjectsRequest = class _GetJiraProjectsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetJiraProjectsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetJiraProjectsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetJiraProjectsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetJiraProjectsRequest, a, b2);
      }
      static $() {
        return ["GetJiraProjectsRequest|1 team_id 5|2 cloud_id 9?"];
      }
    };
    GetJiraProjectsResponse = class _GetJiraProjectsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.projects = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetJiraProjectsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetJiraProjectsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetJiraProjectsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetJiraProjectsResponse, a, b2);
      }
      static $() {
        return ["GetJiraProjectsResponse|1 projects #0*|2 error 9?", JiraProject];
      }
    };
    GetJiraTeamSettingsRequest = class _GetJiraTeamSettingsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetJiraTeamSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetJiraTeamSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetJiraTeamSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetJiraTeamSettingsRequest, a, b2);
      }
      static $() {
        return ["GetJiraTeamSettingsRequest|1 team_id 5|2 cloud_id 9?"];
      }
    };
    GetJiraTeamSettingsResponse = class _GetJiraTeamSettingsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.requireUserAuth = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetJiraTeamSettingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetJiraTeamSettingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetJiraTeamSettingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetJiraTeamSettingsResponse, a, b2);
      }
      static $() {
        return ["GetJiraTeamSettingsResponse|1 require_user_auth 8"];
      }
    };
    UpdateJiraTeamSettingsRequest = class _UpdateJiraTeamSettingsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateJiraTeamSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateJiraTeamSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateJiraTeamSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateJiraTeamSettingsRequest, a, b2);
      }
      static $() {
        return ["UpdateJiraTeamSettingsRequest|1 team_id 5|2 require_user_auth 8?|7 cloud_id 9?"];
      }
    };
    UpdateJiraTeamSettingsResponse = class _UpdateJiraTeamSettingsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateJiraTeamSettingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateJiraTeamSettingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateJiraTeamSettingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateJiraTeamSettingsResponse, a, b2);
      }
      static $() {
        return ["UpdateJiraTeamSettingsResponse"];
      }
    };
    JiraRoutingRule = class _JiraRoutingRule extends __protoMessage3116 {
      constructor(data) {
        super();
        this.id = protoInt64.zero;
        this.repo = "";
        this.ruleText = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _JiraRoutingRule().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _JiraRoutingRule().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _JiraRoutingRule().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_JiraRoutingRule, a, b2);
      }
      static $() {
        return ["JiraRoutingRule|1 id 3|2 repo 9|3 rule_text 9"];
      }
    };
    GetJiraRoutingRulesRequest = class _GetJiraRoutingRulesRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetJiraRoutingRulesRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetJiraRoutingRulesRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetJiraRoutingRulesRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetJiraRoutingRulesRequest, a, b2);
      }
      static $() {
        return ["GetJiraRoutingRulesRequest|1 team_id 5"];
      }
    };
    GetJiraRoutingRulesResponse = class _GetJiraRoutingRulesResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.rules = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetJiraRoutingRulesResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetJiraRoutingRulesResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetJiraRoutingRulesResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetJiraRoutingRulesResponse, a, b2);
      }
      static $() {
        return ["GetJiraRoutingRulesResponse|1 rules #0*", JiraRoutingRule];
      }
    };
    CreateJiraRoutingRuleRequest = class _CreateJiraRoutingRuleRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.repo = "";
        this.ruleText = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateJiraRoutingRuleRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateJiraRoutingRuleRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateJiraRoutingRuleRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateJiraRoutingRuleRequest, a, b2);
      }
      static $() {
        return ["CreateJiraRoutingRuleRequest|1 team_id 5|2 repo 9|3 rule_text 9"];
      }
    };
    CreateJiraRoutingRuleResponse = class _CreateJiraRoutingRuleResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateJiraRoutingRuleResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateJiraRoutingRuleResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateJiraRoutingRuleResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateJiraRoutingRuleResponse, a, b2);
      }
      static $() {
        return ["CreateJiraRoutingRuleResponse|1 rule #0", JiraRoutingRule];
      }
    };
    UpdateJiraRoutingRuleRequest = class _UpdateJiraRoutingRuleRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.ruleId = protoInt64.zero;
        this.repo = "";
        this.ruleText = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateJiraRoutingRuleRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateJiraRoutingRuleRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateJiraRoutingRuleRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateJiraRoutingRuleRequest, a, b2);
      }
      static $() {
        return ["UpdateJiraRoutingRuleRequest|1 team_id 5|2 rule_id 3|3 repo 9|4 rule_text 9"];
      }
    };
    UpdateJiraRoutingRuleResponse = class _UpdateJiraRoutingRuleResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateJiraRoutingRuleResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateJiraRoutingRuleResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateJiraRoutingRuleResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateJiraRoutingRuleResponse, a, b2);
      }
      static $() {
        return ["UpdateJiraRoutingRuleResponse|1 rule #0", JiraRoutingRule];
      }
    };
    DeleteJiraRoutingRuleRequest = class _DeleteJiraRoutingRuleRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.ruleId = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteJiraRoutingRuleRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteJiraRoutingRuleRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteJiraRoutingRuleRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteJiraRoutingRuleRequest, a, b2);
      }
      static $() {
        return ["DeleteJiraRoutingRuleRequest|1 team_id 5|2 rule_id 3"];
      }
    };
    DeleteJiraRoutingRuleResponse = class _DeleteJiraRoutingRuleResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteJiraRoutingRuleResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteJiraRoutingRuleResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteJiraRoutingRuleResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteJiraRoutingRuleResponse, a, b2);
      }
      static $() {
        return ["DeleteJiraRoutingRuleResponse"];
      }
    };
    LinkJiraUserRequest = class _LinkJiraUserRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.cloudId = "";
        this.jiraAccountId = "";
        this.linkToken = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _LinkJiraUserRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _LinkJiraUserRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _LinkJiraUserRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LinkJiraUserRequest, a, b2);
      }
      static $() {
        return ["LinkJiraUserRequest|1 cloud_id 9|2 jira_account_id 9|3 link_token 9"];
      }
    };
    LinkJiraUserResponse = class _LinkJiraUserResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.success = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _LinkJiraUserResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _LinkJiraUserResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _LinkJiraUserResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LinkJiraUserResponse, a, b2);
      }
      static $() {
        return ["LinkJiraUserResponse|1 success 8"];
      }
    };
    ListJiraUserLinksRequest = class _ListJiraUserLinksRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListJiraUserLinksRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListJiraUserLinksRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListJiraUserLinksRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListJiraUserLinksRequest, a, b2);
      }
      static $() {
        return ["ListJiraUserLinksRequest"];
      }
    };
    ListJiraUserLinksResponse = class _ListJiraUserLinksResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.links = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListJiraUserLinksResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListJiraUserLinksResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListJiraUserLinksResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListJiraUserLinksResponse, a, b2);
      }
      static $() {
        return ["ListJiraUserLinksResponse|1 links #0*", JiraUserLink];
      }
    };
    JiraUserLink = class _JiraUserLink extends __protoMessage3116 {
      constructor(data) {
        super();
        this.cloudId = "";
        this.jiraAccountId = "";
        this.siteName = "";
        this.baseUrl = "";
        this.linkedAtMs = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _JiraUserLink().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _JiraUserLink().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _JiraUserLink().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_JiraUserLink, a, b2);
      }
      static $() {
        return ["JiraUserLink|1 cloud_id 9|2 jira_account_id 9|3 site_name 9|4 base_url 9|5 linked_at_ms 3"];
      }
    };
    UnlinkJiraUserRequest = class _UnlinkJiraUserRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.cloudId = "";
        this.jiraAccountId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UnlinkJiraUserRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UnlinkJiraUserRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UnlinkJiraUserRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UnlinkJiraUserRequest, a, b2);
      }
      static $() {
        return ["UnlinkJiraUserRequest|1 cloud_id 9|2 jira_account_id 9"];
      }
    };
    UnlinkJiraUserResponse = class _UnlinkJiraUserResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.success = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UnlinkJiraUserResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UnlinkJiraUserResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UnlinkJiraUserResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UnlinkJiraUserResponse, a, b2);
      }
      static $() {
        return ["UnlinkJiraUserResponse|1 success 8"];
      }
    };
    ListFinancialConnectionsRequest = class _ListFinancialConnectionsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListFinancialConnectionsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListFinancialConnectionsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListFinancialConnectionsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListFinancialConnectionsRequest, a, b2);
      }
      static $() {
        return ["ListFinancialConnectionsRequest"];
      }
    };
    FinancialConnection = class _FinancialConnection extends __protoMessage3116 {
      constructor(data) {
        super();
        this.connectionId = "";
        this.provider = "";
        this.providerConnectionId = "";
        this.status = "";
        this.hasSynced = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FinancialConnection().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FinancialConnection().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FinancialConnection().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FinancialConnection, a, b2);
      }
      static $() {
        return ["FinancialConnection|1 connection_id 9|2 provider 9|3 provider_connection_id 9|4 status 9|5 created_at #0|6 updated_at #0|7 has_synced 8|8 institution_id 9?|9 institution_name 9?|10 institution_logo 9?|11 institution_primary_color 9?|12 institution_icon_url 9?", Timestamp];
      }
    };
    ListFinancialConnectionsResponse = class _ListFinancialConnectionsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.connections = [];
        this.pendingLinkSessions = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListFinancialConnectionsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListFinancialConnectionsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListFinancialConnectionsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListFinancialConnectionsResponse, a, b2);
      }
      static $() {
        return ["ListFinancialConnectionsResponse|1 connections #0*|2 pending_link_sessions 13|3 connect_url 9?", FinancialConnection];
      }
    };
    ListFinancialAccountsRequest = class _ListFinancialAccountsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListFinancialAccountsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListFinancialAccountsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListFinancialAccountsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListFinancialAccountsRequest, a, b2);
      }
      static $() {
        return ["ListFinancialAccountsRequest"];
      }
    };
    FinancialAccount = class _FinancialAccount extends __protoMessage3116 {
      constructor(data) {
        super();
        this.accountId = "";
        this.connectionId = "";
        this.accountClass = "";
        this.connectionStatus = "";
        this.hasSynced = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FinancialAccount().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FinancialAccount().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FinancialAccount().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FinancialAccount, a, b2);
      }
      static $() {
        return ["FinancialAccount|1 account_id 9|2 connection_id 9|3 account_class 9|4 name 9?|5 official_name 9?|6 mask 9?|7 type 9?|8 subtype 9?|9 current_balance 9?|10 available_balance 9?|11 currency 9?|12 institution_id 9?|13 institution_name 9?|14 connection_status 9|15 has_synced 8"];
      }
    };
    ListFinancialAccountsResponse = class _ListFinancialAccountsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.accounts = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListFinancialAccountsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListFinancialAccountsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListFinancialAccountsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListFinancialAccountsResponse, a, b2);
      }
      static $() {
        return ["ListFinancialAccountsResponse|1 accounts #0*", FinancialAccount];
      }
    };
    DeleteFinancialConnectionRequest = class _DeleteFinancialConnectionRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.connectionId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteFinancialConnectionRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteFinancialConnectionRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteFinancialConnectionRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteFinancialConnectionRequest, a, b2);
      }
      static $() {
        return ["DeleteFinancialConnectionRequest|1 connection_id 9"];
      }
    };
    DeleteFinancialConnectionResponse = class _DeleteFinancialConnectionResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteFinancialConnectionResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteFinancialConnectionResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteFinancialConnectionResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteFinancialConnectionResponse, a, b2);
      }
      static $() {
        return ["DeleteFinancialConnectionResponse"];
      }
    };
    StartFinancialLinkRequest = class _StartFinancialLinkRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.returnTo = "";
        this.repairLinkedBank = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StartFinancialLinkRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StartFinancialLinkRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StartFinancialLinkRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartFinancialLinkRequest, a, b2);
      }
      static $() {
        return ["StartFinancialLinkRequest|1 return_to 9|2 repair_linked_bank 8"];
      }
    };
    StartFinancialLinkResponse = class _StartFinancialLinkResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.hostedLinkUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StartFinancialLinkResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StartFinancialLinkResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StartFinancialLinkResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartFinancialLinkResponse, a, b2);
      }
      static $() {
        return ["StartFinancialLinkResponse|1 hosted_link_url 9|2 expires_at #0?", Timestamp];
      }
    };
    StartUnifiedCheckoutRequest = class _StartUnifiedCheckoutRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.tier = "";
        this.yearly = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StartUnifiedCheckoutRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StartUnifiedCheckoutRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StartUnifiedCheckoutRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartUnifiedCheckoutRequest, a, b2);
      }
      static $() {
        return ["StartUnifiedCheckoutRequest|1 tier 9|2 yearly 8"];
      }
    };
    StartUnifiedCheckoutResponse = class _StartUnifiedCheckoutResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.outcome = StartUnifiedCheckoutResponse_Outcome.UNSPECIFIED;
        this.checkoutUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StartUnifiedCheckoutResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StartUnifiedCheckoutResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StartUnifiedCheckoutResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartUnifiedCheckoutResponse, a, b2);
      }
      static $() {
        return ["StartUnifiedCheckoutResponse|1 outcome #0|2 checkout_url 9", StartUnifiedCheckoutResponse_Outcome];
      }
    };
    StartUnifiedCheckoutResponse_Outcome = enumType2(proto3, __protoPackage120, "StartUnifiedCheckoutResponse.Outcome", [[0, "UNSPECIFIED"], [1, "CHECKOUT"], [2, "UNIFY_REQUIRED"], [3, "ALREADY_SUBSCRIBED"], [4, "NOT_AVAILABLE"], [5, "UNAVAILABLE"]], 1);
    ParkUnifyGrokOAuthForAppSheetRequest = class _ParkUnifyGrokOAuthForAppSheetRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.code = "";
        this.state = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ParkUnifyGrokOAuthForAppSheetRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ParkUnifyGrokOAuthForAppSheetRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ParkUnifyGrokOAuthForAppSheetRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ParkUnifyGrokOAuthForAppSheetRequest, a, b2);
      }
      static $() {
        return ["ParkUnifyGrokOAuthForAppSheetRequest|1 code 9|2 state 9"];
      }
    };
    ParkUnifyGrokOAuthForAppSheetResponse = class _ParkUnifyGrokOAuthForAppSheetResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.handle = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ParkUnifyGrokOAuthForAppSheetResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ParkUnifyGrokOAuthForAppSheetResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ParkUnifyGrokOAuthForAppSheetResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ParkUnifyGrokOAuthForAppSheetResponse, a, b2);
      }
      static $() {
        return ["ParkUnifyGrokOAuthForAppSheetResponse|1 handle 9"];
      }
    };
    CompleteUnifyGrokOAuthFromAppSheetRequest = class _CompleteUnifyGrokOAuthFromAppSheetRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.handle = "";
        this.verifier = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CompleteUnifyGrokOAuthFromAppSheetRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CompleteUnifyGrokOAuthFromAppSheetRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CompleteUnifyGrokOAuthFromAppSheetRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CompleteUnifyGrokOAuthFromAppSheetRequest, a, b2);
      }
      static $() {
        return ["CompleteUnifyGrokOAuthFromAppSheetRequest|1 handle 9|2 verifier 9"];
      }
    };
    UnifiedTeamStartDraft = class _UnifiedTeamStartDraft extends __protoMessage3116 {
      constructor(data) {
        super();
        this.name = "";
        this.privacyModeForced = false;
        this.tier = "";
        this.yearly = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UnifiedTeamStartDraft().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UnifiedTeamStartDraft().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UnifiedTeamStartDraft().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UnifiedTeamStartDraft, a, b2);
      }
      static $() {
        return ["UnifiedTeamStartDraft|1 name 9|2 privacy_mode_forced 8|3 tier 9|4 yearly 8"];
      }
    };
    ResolveUnifiedTeamStartRequest = class _ResolveUnifiedTeamStartRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ResolveUnifiedTeamStartRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ResolveUnifiedTeamStartRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ResolveUnifiedTeamStartRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ResolveUnifiedTeamStartRequest, a, b2);
      }
      static $() {
        return ["ResolveUnifiedTeamStartRequest"];
      }
    };