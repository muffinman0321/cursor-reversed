CheckHttpMcpStatusRequest = class _CheckHttpMcpStatusRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.serverIds = [];
        this.oauthRedirectUri = "";
        this.forceReauth = false;
        this.accountKey = "";
        this.serverIdentifiers = [];
        this.statusOnly = false;
        this.showMcpAccessDisabledStatus = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CheckHttpMcpStatusRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CheckHttpMcpStatusRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CheckHttpMcpStatusRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CheckHttpMcpStatusRequest, a, b2);
      }
      static $() {
        return ["CheckHttpMcpStatusRequest|1 server_ids 5*|2 oauth_redirect_uri 9|3 team_id 5?|4 service_account_id 9?|5 force_reauth 8|6 service_account_type 9?|7 post_auth_return_url 9?|8 account_key 9|9 server_identifiers 9*|10 grok_bot_plugin_scope #0?|11 grok_bot_agent_id 9?|12 status_only 8|13 show_mcp_access_disabled_status 8", GrokBotPluginScope];
      }
    };
    CheckHttpMcpStatusResponse = class _CheckHttpMcpStatusResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.statuses = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CheckHttpMcpStatusResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CheckHttpMcpStatusResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CheckHttpMcpStatusResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CheckHttpMcpStatusResponse, a, b2);
      }
      static $() {
        return ["CheckHttpMcpStatusResponse|1 statuses #0*", CheckHttpMcpStatusResponse_ServerStatus];
      }
    };
    CheckHttpMcpStatusResponse_ServerStatus = class _CheckHttpMcpStatusResponse_ServerStatus extends __protoMessage3116 {
      constructor(data) {
        super();
        this.id = 0;
        this.isAvailable = false;
        this.requiresAuth = false;
        this.hasValidToken = false;
        this.servedBy = McpServedBy.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CheckHttpMcpStatusResponse_ServerStatus().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CheckHttpMcpStatusResponse_ServerStatus().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CheckHttpMcpStatusResponse_ServerStatus().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CheckHttpMcpStatusResponse_ServerStatus, a, b2);
      }
      static $() {
        return ["CheckHttpMcpStatusResponse.ServerStatus|1 id 5|2 is_available 8|3 requires_auth 8|4 auth_url 9?|5 error 9?|6 has_valid_token 8|7 server_identifier 9?|8 served_by #0", McpServedBy];
      }
    };
    StoreMcpOAuthPendingStateRequest = class _StoreMcpOAuthPendingStateRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.serverUrl = "";
        this.codeVerifier = "";
        this.accountKey = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StoreMcpOAuthPendingStateRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StoreMcpOAuthPendingStateRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StoreMcpOAuthPendingStateRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StoreMcpOAuthPendingStateRequest, a, b2);
      }
      static $() {
        return ["StoreMcpOAuthPendingStateRequest|1 server_url 9|2 code_verifier 9|3 client_id 9?|4 client_secret 9?|5 redirect_uri 9?|6 service_account_id 9?|7 account_key 9"];
      }
    };
    StoreMcpOAuthPendingStateResponse = class _StoreMcpOAuthPendingStateResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.stateId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StoreMcpOAuthPendingStateResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StoreMcpOAuthPendingStateResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StoreMcpOAuthPendingStateResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StoreMcpOAuthPendingStateResponse, a, b2);
      }
      static $() {
        return ["StoreMcpOAuthPendingStateResponse|1 state_id 9"];
      }
    };
    GetMcpOAuthPendingStateRequest = class _GetMcpOAuthPendingStateRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.stateId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetMcpOAuthPendingStateRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetMcpOAuthPendingStateRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetMcpOAuthPendingStateRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetMcpOAuthPendingStateRequest, a, b2);
      }
      static $() {
        return ["GetMcpOAuthPendingStateRequest|1 state_id 9"];
      }
    };
    GetMcpOAuthPendingStateResponse = class _GetMcpOAuthPendingStateResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.serverUrl = "";
        this.codeVerifier = "";
        this.accountKey = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetMcpOAuthPendingStateResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetMcpOAuthPendingStateResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetMcpOAuthPendingStateResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetMcpOAuthPendingStateResponse, a, b2);
      }
      static $() {
        return ["GetMcpOAuthPendingStateResponse|1 server_url 9|2 code_verifier 9|3 client_id 9?|4 client_secret 9?|5 redirect_uri 9?|6 service_account_id 9?|7 post_auth_return_url 9?|8 account_key 9"];
      }
    };
    CompleteMcpOAuthRequest = class _CompleteMcpOAuthRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.stateId = "";
        this.authorizationCode = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CompleteMcpOAuthRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CompleteMcpOAuthRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CompleteMcpOAuthRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CompleteMcpOAuthRequest, a, b2);
      }
      static $() {
        return ["CompleteMcpOAuthRequest|1 state_id 9|2 authorization_code 9"];
      }
    };
    CompleteMcpOAuthResponse = class _CompleteMcpOAuthResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.postAuthReturnUrl = "";
        this.accountKey = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CompleteMcpOAuthResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CompleteMcpOAuthResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CompleteMcpOAuthResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CompleteMcpOAuthResponse, a, b2);
      }
      static $() {
        return ["CompleteMcpOAuthResponse|1 post_auth_return_url 9|2 account_key 9"];
      }
    };
    RenameMcpOAuthAccountRequest = class _RenameMcpOAuthAccountRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.serverId = 0;
        this.accountKey = "";
        this.newAccountKey = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RenameMcpOAuthAccountRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RenameMcpOAuthAccountRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RenameMcpOAuthAccountRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RenameMcpOAuthAccountRequest, a, b2);
      }
      static $() {
        return ["RenameMcpOAuthAccountRequest|1 server_id 5|2 account_key 9|3 new_account_key 9"];
      }
    };
    RenameMcpOAuthAccountResponse = class _RenameMcpOAuthAccountResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RenameMcpOAuthAccountResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RenameMcpOAuthAccountResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RenameMcpOAuthAccountResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RenameMcpOAuthAccountResponse, a, b2);
      }
      static $() {
        return ["RenameMcpOAuthAccountResponse"];
      }
    };
    DeleteMcpOAuthAccountRequest = class _DeleteMcpOAuthAccountRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.serverId = 0;
        this.accountKey = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteMcpOAuthAccountRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteMcpOAuthAccountRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteMcpOAuthAccountRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteMcpOAuthAccountRequest, a, b2);
      }
      static $() {
        return ["DeleteMcpOAuthAccountRequest|1 server_id 5|2 account_key 9"];
      }
    };
    DeleteMcpOAuthAccountResponse = class _DeleteMcpOAuthAccountResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteMcpOAuthAccountResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteMcpOAuthAccountResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteMcpOAuthAccountResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteMcpOAuthAccountResponse, a, b2);
      }
      static $() {
        return ["DeleteMcpOAuthAccountResponse"];
      }
    };
    GetPluginMcpConfigRequest = class _GetPluginMcpConfigRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.pluginId = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetPluginMcpConfigRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetPluginMcpConfigRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetPluginMcpConfigRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPluginMcpConfigRequest, a, b2);
      }
      static $() {
        return ["GetPluginMcpConfigRequest|1 plugin_id 3"];
      }
    };
    GetPluginMcpConfigResponse = class _GetPluginMcpConfigResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.configJson = "";
        this.commitSha = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetPluginMcpConfigResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetPluginMcpConfigResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetPluginMcpConfigResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPluginMcpConfigResponse, a, b2);
      }
      static $() {
        return ["GetPluginMcpConfigResponse|1 config_json 9|2 commit_sha 9"];
      }
    };
    BatchGetPluginMcpConfigRequest = class _BatchGetPluginMcpConfigRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.pluginIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BatchGetPluginMcpConfigRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BatchGetPluginMcpConfigRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BatchGetPluginMcpConfigRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BatchGetPluginMcpConfigRequest, a, b2);
      }
      static $() {
        return ["BatchGetPluginMcpConfigRequest|1 plugin_ids 3*"];
      }
    };
    PluginMcpConfigEntry = class _PluginMcpConfigEntry extends __protoMessage3116 {
      constructor(data) {
        super();
        this.configJson = "";
        this.commitSha = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PluginMcpConfigEntry().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PluginMcpConfigEntry().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PluginMcpConfigEntry().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PluginMcpConfigEntry, a, b2);
      }
      static $() {
        return ["PluginMcpConfigEntry|1 config_json 9|2 commit_sha 9"];
      }
    };
    BatchGetPluginMcpConfigResponse = class _BatchGetPluginMcpConfigResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.configs = {};
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BatchGetPluginMcpConfigResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BatchGetPluginMcpConfigResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BatchGetPluginMcpConfigResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BatchGetPluginMcpConfigResponse, a, b2);
      }
      static $() {
        return ["BatchGetPluginMcpConfigResponse|1 configs 3,#0", PluginMcpConfigEntry];
      }
    };
    AddMcpServersFromPluginRequest = class _AddMcpServersFromPluginRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.pluginId = protoInt64.zero;
        this.scope = "";
        this.substitutions = {};
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AddMcpServersFromPluginRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AddMcpServersFromPluginRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AddMcpServersFromPluginRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AddMcpServersFromPluginRequest, a, b2);
      }
      static $() {
        return ["AddMcpServersFromPluginRequest|1 plugin_id 3|2 scope 9|3 team_id 5?|4 commit_sha 9?|5 server_name 9?|6 substitutions 9,9|7 oauth_redirect_uri 9?"];
      }
    };
    AddMcpServersFromPluginResponse = class _AddMcpServersFromPluginResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.addedServerIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AddMcpServersFromPluginResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AddMcpServersFromPluginResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AddMcpServersFromPluginResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AddMcpServersFromPluginResponse, a, b2);
      }
      static $() {
        return ["AddMcpServersFromPluginResponse|1 added_server_ids 3*"];
      }
    };
    ProbeMcpUrlRequest = class _ProbeMcpUrlRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.url = "";
        this.headers = {};
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ProbeMcpUrlRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ProbeMcpUrlRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ProbeMcpUrlRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ProbeMcpUrlRequest, a, b2);
      }
      static $() {
        return ["ProbeMcpUrlRequest|1 url 9|2 headers 9,9|3 oauth_redirect_uri 9?|4 auth_client_id 9?|5 auth_client_secret 9?"];
      }
    };
    ProbeMcpUrlResponse = class _ProbeMcpUrlResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.isAvailable = false;
        this.requiresAuth = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ProbeMcpUrlResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ProbeMcpUrlResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ProbeMcpUrlResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ProbeMcpUrlResponse, a, b2);
      }
      static $() {
        return ["ProbeMcpUrlResponse|1 is_available 8|2 requires_auth 8|3 auth_url 9?|4 error 9?"];
      }
    };
    GetTeamHasValidPaymentMethodRequest = class _GetTeamHasValidPaymentMethodRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamHasValidPaymentMethodRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamHasValidPaymentMethodRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamHasValidPaymentMethodRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamHasValidPaymentMethodRequest, a, b2);
      }
      static $() {
        return ["GetTeamHasValidPaymentMethodRequest|1 team_id 5"];
      }
    };
    GetTeamHasValidPaymentMethodResponse = class _GetTeamHasValidPaymentMethodResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.hasValidPaymentMethod = false;
        this.trialDaysRemaining = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamHasValidPaymentMethodResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamHasValidPaymentMethodResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamHasValidPaymentMethodResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamHasValidPaymentMethodResponse, a, b2);
      }
      static $() {
        return ["GetTeamHasValidPaymentMethodResponse|1 has_valid_payment_method 8|2 trial_days_remaining 5"];
      }
    };
    CreateTeamWithFreeTrialRequest = class _CreateTeamWithFreeTrialRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.name = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateTeamWithFreeTrialRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateTeamWithFreeTrialRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateTeamWithFreeTrialRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateTeamWithFreeTrialRequest, a, b2);
      }
      static $() {
        return ["CreateTeamWithFreeTrialRequest|1 name 9|2 privacy_mode_forced 8?|3 free_trial_code 9?"];
      }
    };
    CreateTeamWithFreeTrialResponse = class _CreateTeamWithFreeTrialResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateTeamWithFreeTrialResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateTeamWithFreeTrialResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateTeamWithFreeTrialResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateTeamWithFreeTrialResponse, a, b2);
      }
      static $() {
        return ["CreateTeamWithFreeTrialResponse|1 team_id 5"];
      }
    };
    CreateTeamWithOrgRequest = class _CreateTeamWithOrgRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.name = "";
        this.inviteCode = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateTeamWithOrgRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateTeamWithOrgRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateTeamWithOrgRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateTeamWithOrgRequest, a, b2);
      }
      static $() {
        return ["CreateTeamWithOrgRequest|1 name 9|2 invite_code 9|3 privacy_mode_forced 8?"];
      }
    };
    CreateTeamWithOrgResponse = class _CreateTeamWithOrgResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.orgId = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateTeamWithOrgResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateTeamWithOrgResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateTeamWithOrgResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateTeamWithOrgResponse, a, b2);
      }
      static $() {
        return ["CreateTeamWithOrgResponse|1 team_id 5|2 org_id 3"];
      }
    };
    GetPricingHistoryRequest = class _GetPricingHistoryRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetPricingHistoryRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetPricingHistoryRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetPricingHistoryRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPricingHistoryRequest, a, b2);
      }
      static $() {
        return ["GetPricingHistoryRequest"];
      }
    };
    GetPricingHistoryResponse = class _GetPricingHistoryResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.pricingHistory = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetPricingHistoryResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetPricingHistoryResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetPricingHistoryResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPricingHistoryResponse, a, b2);
      }
      static $() {
        return ["GetPricingHistoryResponse|1 pricing_history #0*", GetPricingHistoryResponse_PricingDescription];
      }
    };
    GetPricingHistoryResponse_PricingDescription = class _GetPricingHistoryResponse_PricingDescription extends __protoMessage3116 {
      constructor(data) {
        super();
        this.description = "";
        this.id = "";
        this.changelog = "";
        this.createdAt = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetPricingHistoryResponse_PricingDescription().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetPricingHistoryResponse_PricingDescription().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetPricingHistoryResponse_PricingDescription().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPricingHistoryResponse_PricingDescription, a, b2);
      }
      static $() {
        return ["GetPricingHistoryResponse.PricingDescription|1 description 9|2 id 9|3 changelog 9|4 created_at 3"];
      }
    };
    ListInvoiceCyclesRequest = class _ListInvoiceCyclesRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListInvoiceCyclesRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListInvoiceCyclesRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListInvoiceCyclesRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListInvoiceCyclesRequest, a, b2);
      }
      static $() {
        return ["ListInvoiceCyclesRequest|1 team_id 5?"];
      }
    };
    InvoiceCycle = class _InvoiceCycle extends __protoMessage3116 {
      constructor(data) {
        super();
        this.startMs = protoInt64.zero;
        this.type = CycleType.UNSPECIFIED;
        this.endMs = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InvoiceCycle().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InvoiceCycle().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InvoiceCycle().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InvoiceCycle, a, b2);
      }
      static $() {
        return ["InvoiceCycle|1 start_ms 3|2 type #0|3 end_ms 3", CycleType];
      }
    };
    ListInvoiceCyclesResponse = class _ListInvoiceCyclesResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.cycles = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListInvoiceCyclesResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListInvoiceCyclesResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListInvoiceCyclesResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListInvoiceCyclesResponse, a, b2);
      }
      static $() {
        return ["ListInvoiceCyclesResponse|1 cycles #0*", InvoiceCycle];
      }
    };
    GetMonthlyInvoiceRequest = class _GetMonthlyInvoiceRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.month = 0;
        this.year = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetMonthlyInvoiceRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetMonthlyInvoiceRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetMonthlyInvoiceRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetMonthlyInvoiceRequest, a, b2);
      }
      static $() {
        return ["GetMonthlyInvoiceRequest|1 team_id 5?|2 month 5|3 year 5|4 include_usage_events 8?|5 cycle_filter_type #0?|6 start_time_ms 3?|7 use_current_cycle 8?", CycleType];
      }
    };
    GetMonthlyInvoiceResponse = class _GetMonthlyInvoiceResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.items = [];
        this.usageEvents = [];
        this.isUsageEventsMaybeCutoff = false;
        this.hasUnpaidMidMonthInvoice = false;
        this.lastHardLimitCents = 0;
        this.periodStartMs = protoInt64.zero;
        this.periodEndMs = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetMonthlyInvoiceResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetMonthlyInvoiceResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetMonthlyInvoiceResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetMonthlyInvoiceResponse, a, b2);
      }
      static $() {
        return ["GetMonthlyInvoiceResponse|1 items #0*|2 pricing_description #1|3 usage_events #2*|4 is_usage_events_maybe_cutoff 8|5 has_unpaid_mid_month_invoice 8|6 last_hard_limit_cents 5|7 period_start_ms 3|8 period_end_ms 3|9 not_applicable #3?", GetMonthlyInvoiceResponse_InvoiceItem, GetMonthlyInvoiceResponse_PricingDescription, UsageEvent, GetMonthlyInvoiceResponse_NotApplicable];
      }
    };
    GetMonthlyInvoiceResponse_InvoiceItem = class _GetMonthlyInvoiceResponse_InvoiceItem extends __protoMessage3116 {
      constructor(data) {
        super();
        this.description = "";
        this.cents = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetMonthlyInvoiceResponse_InvoiceItem().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetMonthlyInvoiceResponse_InvoiceItem().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetMonthlyInvoiceResponse_InvoiceItem().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetMonthlyInvoiceResponse_InvoiceItem, a, b2);
      }
      static $() {
        return ["GetMonthlyInvoiceResponse.InvoiceItem|1 description 9|2 cents 5"];
      }
    };
    GetMonthlyInvoiceResponse_PricingDescription = class _GetMonthlyInvoiceResponse_PricingDescription extends __protoMessage3116 {
      constructor(data) {
        super();
        this.description = "";
        this.id = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetMonthlyInvoiceResponse_PricingDescription().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetMonthlyInvoiceResponse_PricingDescription().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetMonthlyInvoiceResponse_PricingDescription().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetMonthlyInvoiceResponse_PricingDescription, a, b2);
      }
      static $() {
        return ["GetMonthlyInvoiceResponse.PricingDescription|1 description 9|2 id 9"];
      }
    };
    GetMonthlyInvoiceResponse_NotApplicable = class _GetMonthlyInvoiceResponse_NotApplicable extends __protoMessage3116 {
      constructor(data) {
        super();
        this.reason = GetMonthlyInvoiceResponse_NotApplicable_Reason.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetMonthlyInvoiceResponse_NotApplicable().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetMonthlyInvoiceResponse_NotApplicable().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetMonthlyInvoiceResponse_NotApplicable().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetMonthlyInvoiceResponse_NotApplicable, a, b2);
      }
      static $() {
        return ["GetMonthlyInvoiceResponse.NotApplicable|1 reason #0", GetMonthlyInvoiceResponse_NotApplicable_Reason];
      }
    };
    GetMonthlyInvoiceResponse_NotApplicable_Reason = enumType2(proto3, __protoPackage120, "GetMonthlyInvoiceResponse.NotApplicable.Reason", [[0, "UNSPECIFIED"], [1, "BILLED_BY_XAI"]], 1);