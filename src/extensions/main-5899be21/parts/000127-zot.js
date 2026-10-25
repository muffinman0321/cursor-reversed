class zot extends $2 {
      constructor(t) {
        super(), this.outcome = x5.UNSPECIFIED, this.shouldEnforce = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zot().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zot().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zot().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zot, t, r);
      }
      static $() {
        return ["McpOAuthRefreshLockBeginResponse|1 outcome #0|2 lease_handle 9?|3 should_enforce 8", x5];
      }
    }
    class Kot extends $2 {
      constructor(t) {
        super(), this.leaseHandle = "", this.reason = E5.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Kot().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Kot().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Kot().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Kot, t, r);
      }
      static $() {
        return ["McpOAuthRefreshLockReleaseRequest|1 lease_handle 9|2 reason #0", E5];
      }
    }
    class jot extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jot().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jot().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jot().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jot, t, r);
      }
      static $() {
        return ["McpOAuthRefreshLockReleaseResponse"];
      }
    }
    class Vot extends $2 {
      constructor(t) {
        super(), this.serverUrl = "", this.accountKey = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Vot().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Vot().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Vot().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Vot, t, r);
      }
      static $() {
        return ["DeleteMcpOAuthTokenRequest|1 server_url 9|2 service_account_id 9?|3 source 9?|4 account_key 9|5 server_identifier 9?"];
      }
    }
    class Hot extends $2 {
      constructor(t) {
        super(), this.outcome = Wot.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Hot().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Hot().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Hot().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Hot, t, r);
      }
      static $() {
        return ["DeleteMcpOAuthTokenResponse|1 outcome #0", Wot];
      }
    }
    var Wot = (0, u.QT)(a.proto3, M2, "DeleteMcpOAuthTokenResponse.Outcome", [[0, "UNSPECIFIED"], [1, "DELETED"], [2, "NOT_FOUND"]], 1);
    class Qot extends $2 {
      constructor(t) {
        super(), this.serverUrls = [], this.targets = [], this.serverIdentifiers = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Qot().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Qot().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Qot().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Qot, t, r);
      }
      static $() {
        return ["ValidateMcpOAuthTokensRequest|1 server_urls 9*|2 service_account_id 9?|3 targets #0*|4 server_identifiers 9*", Yot];
      }
    }
    class Yot extends $2 {
      constructor(t) {
        super(), this.serverUrl = "", this.accountKey = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Yot().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Yot().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Yot().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Yot, t, r);
      }
      static $() {
        return ["ValidateMcpOAuthTokensRequest.Target|1 server_url 9|2 account_key 9"];
      }
    }
    class Xot extends $2 {
      constructor(t) {
        super(), this.results = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Xot().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Xot().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Xot().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Xot, t, r);
      }
      static $() {
        return ["ValidateMcpOAuthTokensResponse|1 results #0*", Zot];
      }
    }
    class Zot extends $2 {
      constructor(t) {
        super(), this.serverUrl = "", this.hasValidToken = !1, this.accountKey = "", this.servedBy = I5.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Zot().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Zot().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Zot().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Zot, t, r);
      }
      static $() {
        return ["ValidateMcpOAuthTokensResponse.Result|1 server_url 9|2 has_valid_token 8|3 account_key 9|4 server_identifier 9?|5 served_by #0|6 auth_state #1?", I5, R5];
      }
    }
    class tat extends $2 {
      constructor(t) {
        super(), this.serverIds = [], this.oauthRedirectUri = "", this.forceReauth = !1, this.accountKey = "", this.serverIdentifiers = [], this.statusOnly = !1, this.showMcpAccessDisabledStatus = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new tat().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new tat().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new tat().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(tat, t, r);
      }
      static $() {
        return ["CheckHttpMcpStatusRequest|1 server_ids 5*|2 oauth_redirect_uri 9|3 team_id 5?|4 service_account_id 9?|5 force_reauth 8|6 service_account_type 9?|7 post_auth_return_url 9?|8 account_key 9|9 server_identifiers 9*|10 grok_bot_plugin_scope #0?|11 grok_bot_agent_id 9?|12 status_only 8|13 show_mcp_access_disabled_status 8", Git];
      }
    }
    class rat extends $2 {
      constructor(t) {
        super(), this.statuses = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rat().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rat().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rat().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rat, t, r);
      }
      static $() {
        return ["CheckHttpMcpStatusResponse|1 statuses #0*", eat];
      }
    }
    class eat extends $2 {
      constructor(t) {
        super(), this.id = 0, this.isAvailable = !1, this.requiresAuth = !1, this.hasValidToken = !1, this.servedBy = I5.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new eat().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new eat().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new eat().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(eat, t, r);
      }
      static $() {
        return ["CheckHttpMcpStatusResponse.ServerStatus|1 id 5|2 is_available 8|3 requires_auth 8|4 auth_url 9?|5 error 9?|6 has_valid_token 8|7 server_identifier 9?|8 served_by #0", I5];
      }
    }
    class nat extends $2 {
      constructor(t) {
        super(), this.serverUrl = "", this.codeVerifier = "", this.accountKey = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new nat().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new nat().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new nat().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(nat, t, r);
      }
      static $() {
        return ["StoreMcpOAuthPendingStateRequest|1 server_url 9|2 code_verifier 9|3 client_id 9?|4 client_secret 9?|5 redirect_uri 9?|6 service_account_id 9?|7 account_key 9"];
      }
    }
    class sat extends $2 {
      constructor(t) {
        super(), this.stateId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new sat().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new sat().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new sat().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(sat, t, r);
      }
      static $() {
        return ["StoreMcpOAuthPendingStateResponse|1 state_id 9"];
      }
    }
    class iat extends $2 {
      constructor(t) {
        super(), this.stateId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new iat().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new iat().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new iat().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(iat, t, r);
      }
      static $() {
        return ["GetMcpOAuthPendingStateRequest|1 state_id 9"];
      }
    }
    class oat extends $2 {
      constructor(t) {
        super(), this.serverUrl = "", this.codeVerifier = "", this.accountKey = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new oat().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new oat().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new oat().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(oat, t, r);
      }
      static $() {
        return ["GetMcpOAuthPendingStateResponse|1 server_url 9|2 code_verifier 9|3 client_id 9?|4 client_secret 9?|5 redirect_uri 9?|6 service_account_id 9?|7 post_auth_return_url 9?|8 account_key 9"];
      }
    }
    class aat extends $2 {
      constructor(t) {
        super(), this.stateId = "", this.authorizationCode = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new aat().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new aat().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new aat().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(aat, t, r);
      }
      static $() {
        return ["CompleteMcpOAuthRequest|1 state_id 9|2 authorization_code 9"];
      }
    }
    class uat extends $2 {
      constructor(t) {
        super(), this.postAuthReturnUrl = "", this.accountKey = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new uat().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new uat().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new uat().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(uat, t, r);
      }
      static $() {
        return ["CompleteMcpOAuthResponse|1 post_auth_return_url 9|2 account_key 9"];
      }
    }
    class cat extends $2 {
      constructor(t) {
        super(), this.serverId = 0, this.accountKey = "", this.newAccountKey = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cat().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cat().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cat().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cat, t, r);
      }
      static $() {
        return ["RenameMcpOAuthAccountRequest|1 server_id 5|2 account_key 9|3 new_account_key 9"];
      }
    }
    class lat extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lat().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lat().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lat().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lat, t, r);
      }
      static $() {
        return ["RenameMcpOAuthAccountResponse"];
      }
    }
    class mat extends $2 {
      constructor(t) {
        super(), this.serverId = 0, this.accountKey = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mat().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mat().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mat().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mat, t, r);
      }
      static $() {
        return ["DeleteMcpOAuthAccountRequest|1 server_id 5|2 account_key 9"];
      }
    }
    class dat extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dat().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dat().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dat().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dat, t, r);
      }
      static $() {
        return ["DeleteMcpOAuthAccountResponse"];
      }
    }
    class fat extends $2 {
      constructor(t) {
        super(), this.pluginId = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fat().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fat().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fat().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fat, t, r);
      }
      static $() {
        return ["GetPluginMcpConfigRequest|1 plugin_id 3"];
      }
    }
    class pat extends $2 {
      constructor(t) {
        super(), this.configJson = "", this.commitSha = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pat().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pat().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pat().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pat, t, r);
      }
      static $() {
        return ["GetPluginMcpConfigResponse|1 config_json 9|2 commit_sha 9"];
      }
    }
    class hat extends $2 {
      constructor(t) {
        super(), this.pluginIds = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hat().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hat().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hat().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hat, t, r);
      }
      static $() {
        return ["BatchGetPluginMcpConfigRequest|1 plugin_ids 3*"];
      }
    }
    class gat extends $2 {
      constructor(t) {
        super(), this.configJson = "", this.commitSha = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gat().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gat().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gat().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gat, t, r);
      }
      static $() {
        return ["PluginMcpConfigEntry|1 config_json 9|2 commit_sha 9"];
      }
    }
    class _at extends $2 {
      constructor(t) {
        super(), this.configs = {}, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _at().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _at().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _at().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_at, t, r);
      }
      static $() {
        return ["BatchGetPluginMcpConfigResponse|1 configs 3,#0", gat];
      }
    }
    class yat extends $2 {
      constructor(t) {
        super(), this.pluginId = a.protoInt64.zero, this.scope = "", this.substitutions = {}, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new yat().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new yat().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new yat().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(yat, t, r);
      }
      static $() {
        return ["AddMcpServersFromPluginRequest|1 plugin_id 3|2 scope 9|3 team_id 5?|4 commit_sha 9?|5 server_name 9?|6 substitutions 9,9|7 oauth_redirect_uri 9?"];
      }
    }
    class wat extends $2 {
      constructor(t) {
        super(), this.addedServerIds = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wat().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wat().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wat().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wat, t, r);
      }
      static $() {
        return ["AddMcpServersFromPluginResponse|1 added_server_ids 3*"];
      }
    }
    class Jat extends $2 {
      constructor(t) {
        super(), this.url = "", this.headers = {}, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Jat().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Jat().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Jat().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Jat, t, r);
      }
      static $() {
        return ["ProbeMcpUrlRequest|1 url 9|2 headers 9,9|3 oauth_redirect_uri 9?|4 auth_client_id 9?|5 auth_client_secret 9?"];
      }
    }
    class Sat extends $2 {
      constructor(t) {
        super(), this.isAvailable = !1, this.requiresAuth = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Sat().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Sat().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Sat().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Sat, t, r);
      }
      static $() {
        return ["ProbeMcpUrlResponse|1 is_available 8|2 requires_auth 8|3 auth_url 9?|4 error 9?"];
      }
    }
    class Bat extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Bat().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Bat().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Bat().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Bat, t, r);
      }
      static $() {
        return ["GetTeamHasValidPaymentMethodRequest|1 team_id 5"];
      }
    }
    class qat extends $2 {
      constructor(t) {
        super(), this.hasValidPaymentMethod = !1, this.trialDaysRemaining = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qat().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qat().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qat().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qat, t, r);
      }
      static $() {
        return ["GetTeamHasValidPaymentMethodResponse|1 has_valid_payment_method 8|2 trial_days_remaining 5"];
      }
    }
    class bat extends $2 {
      constructor(t) {
        super(), this.name = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bat().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bat().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bat().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bat, t, r);
      }
      static $() {
        return ["CreateTeamWithFreeTrialRequest|1 name 9|2 privacy_mode_forced 8?|3 free_trial_code 9?"];
      }
    }
    class vat extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vat().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vat().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vat().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vat, t, r);
      }
      static $() {
        return ["CreateTeamWithFreeTrialResponse|1 team_id 5"];
      }
    }
    class kat extends $2 {
      constructor(t) {
        super(), this.name = "", this.inviteCode = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new kat().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new kat().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new kat().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(kat, t, r);
      }
      static $() {
        return ["CreateTeamWithOrgRequest|1 name 9|2 invite_code 9|3 privacy_mode_forced 8?"];
      }
    }
    class Pat extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.orgId = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Pat().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Pat().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Pat().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Pat, t, r);
      }
      static $() {
        return ["CreateTeamWithOrgResponse|1 team_id 5|2 org_id 3"];
      }
    }
    class Iat extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Iat().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Iat().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Iat().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Iat, t, r);
      }
      static $() {
        return ["GetPricingHistoryRequest"];
      }
    }
    class Tat extends $2 {
      constructor(t) {
        super(), this.pricingHistory = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Tat().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Tat().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Tat().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Tat, t, r);
      }
      static $() {
        return ["GetPricingHistoryResponse|1 pricing_history #0*", xat];
      }
    }
    class xat extends $2 {
      constructor(t) {
        super(), this.description = "", this.id = "", this.changelog = "", this.createdAt = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xat().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xat().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xat().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xat, t, r);
      }
      static $() {
        return ["GetPricingHistoryResponse.PricingDescription|1 description 9|2 id 9|3 changelog 9|4 created_at 3"];
      }
    }
    class Eat extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Eat().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Eat().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Eat().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Eat, t, r);
      }
      static $() {
        return ["ListInvoiceCyclesRequest|1 team_id 5?"];
      }
    }
    class Rat extends $2 {
      constructor(t) {
        super(), this.startMs = a.protoInt64.zero, this.type = C5.UNSPECIFIED, this.endMs = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Rat().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Rat().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Rat().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Rat, t, r);
      }
      static $() {
        return ["InvoiceCycle|1 start_ms 3|2 type #0|3 end_ms 3", C5];
      }
    }
    class Cat extends $2 {
      constructor(t) {
        super(), this.cycles = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Cat().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Cat().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Cat().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Cat, t, r);
      }
      static $() {
        return ["ListInvoiceCyclesResponse|1 cycles #0*", Rat];
      }
    }
    class Uat extends $2 {
      constructor(t) {
        super(), this.month = 0, this.year = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Uat().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Uat().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Uat().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Uat, t, r);
      }
      static $() {
        return ["GetMonthlyInvoiceRequest|1 team_id 5?|2 month 5|3 year 5|4 include_usage_events 8?|5 cycle_filter_type #0?|6 start_time_ms 3?|7 use_current_cycle 8?", C5];
      }
    }
    class Aat extends $2 {
      constructor(t) {
        super(), this.items = [], this.usageEvents = [], this.isUsageEventsMaybeCutoff = !1, this.hasUnpaidMidMonthInvoice = !1, this.lastHardLimitCents = 0, this.periodStartMs = a.protoInt64.zero, this.periodEndMs = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Aat().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Aat().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Aat().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Aat, t, r);
      }
      static $() {
        return ["GetMonthlyInvoiceResponse|1 items #0*|2 pricing_description #1|3 usage_events #2*|4 is_usage_events_maybe_cutoff 8|5 has_unpaid_mid_month_invoice 8|6 last_hard_limit_cents 5|7 period_start_ms 3|8 period_end_ms 3|9 not_applicable #3?", Oat, Nat, yz, Mat];
      }
    }
    class Oat extends $2 {
      constructor(t) {
        super(), this.description = "", this.cents = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Oat().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Oat().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Oat().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Oat, t, r);
      }
      static $() {
        return ["GetMonthlyInvoiceResponse.InvoiceItem|1 description 9|2 cents 5"];
      }
    }
    class Nat extends $2 {
      constructor(t) {
        super(), this.description = "", this.id = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Nat().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Nat().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Nat().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Nat, t, r);
      }
      static $() {
        return ["GetMonthlyInvoiceResponse.PricingDescription|1 description 9|2 id 9"];
      }
    }
    class Mat extends $2 {
      constructor(t) {
        super(), this.reason = $at.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Mat().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Mat().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Mat().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Mat, t, r);
      }
      static $() {
        return ["GetMonthlyInvoiceResponse.NotApplicable|1 reason #0", $at];
      }
    }
    var $at = (0, u.QT)(a.proto3, M2, "GetMonthlyInvoiceResponse.NotApplicable.Reason", [[0, "UNSPECIFIED"], [1, "BILLED_BY_XAI"]], 1);
    class Dat extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Dat().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Dat().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Dat().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Dat, t, r);
      }
      static $() {
        return ["GetHardLimitRequest|1 team_id 5?|2 personal_scope 8?"];
      }
    }
    class Fat extends $2 {
      constructor(t) {
        super(), this.hardLimit = 0, this.noUsageBasedAllowed = !1, this.perUserMonthlyLimitDollars = 0, this.isDynamicTeamLimit = !1, this.hasPendingSetupOnboardingCreditClaim = !1, this.isSetupPromoActive = !1, this.onDemandSpendDisabledByOrganization = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Fat().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Fat().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Fat().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Fat, t, r);
      }
      static $() {
        return ["GetHardLimitResponse|1 hard_limit 5|2 no_usage_based_allowed 8|3 hard_limit_per_user 5?|4 per_user_monthly_limit_dollars 5|5 is_dynamic_team_limit 8|6 has_pending_setup_onboarding_credit_claim 8|7 is_setup_promo_active 8|8 setup_promo_amount_cents 5?|9 setup_promo_credit_validity_days 5?|10 on_demand_spend_disabled_by_organization 8|11 per_user_first_party_models_additional_budget_dollars 5?|12 per_user_first_party_models_additional_budget_unlimited 8?"];
      }
    }
    class Lat extends $2 {
      constructor(t) {
        super(), this.hardLimit = 0, this.noUsageBasedAllowed = !1, this.preserveHardLimitPerUser = !1, this.perUserMonthlyLimitDollars = 0, this.clearPerUserMonthlyLimitDollars = !1, this.isDynamicTeamLimit = !1, this.clearConflictingPolicy = !1, this.clearPerUserFirstPartyModelsAdditionalBudgetDollars = !1, this.clearPerUserFirstPartyModelsAdditionalBudgetUnlimited = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Lat().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Lat().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Lat().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Lat, t, r);
      }
      static $() {
        return ["SetHardLimitRequest|1 team_id 5?|2 hard_limit 5|3 no_usage_based_allowed 8|4 hard_limit_per_user 5?|5 preserve_hard_limit_per_user 8|6 per_user_monthly_limit_dollars 5|7 clear_per_user_monthly_limit_dollars 8|8 is_dynamic_team_limit 8|9 clear_conflicting_policy 8|10 auto_alerts_enabled 8?|11 per_user_first_party_models_additional_budget_dollars 5?|12 clear_per_user_first_party_models_additional_budget_dollars 8|13 per_user_first_party_models_additional_budget_unlimited 8?|14 clear_per_user_first_party_models_additional_budget_unlimited 8|15 personal_scope 8?"];
      }
    }
    class Gat extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Gat().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Gat().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Gat().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Gat, t, r);
      }
      static $() {
        return ["SetHardLimitResponse"];
      }
    }
    class zat extends $2 {
      constructor(t) {
        super(), this.notifyAdminUserIds = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zat().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zat().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zat().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zat, t, r);
      }
      static $() {
        return ["LinkedUsageAlertPolicy|1 alert_id 9?|2 threshold_bps 5?|3 notification_mode 9?|4 notify_all_admins 8?|5 notify_admin_user_ids 5*|6 notify_member 8?"];
      }
    }
    class Kat extends $2 {
      constructor(t) {
        super(), this.scope = U5.UNSPECIFIED, this.type = A5.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Kat().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Kat().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Kat().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Kat, t, r);
      }
      static $() {
        return ["SpendLimitPolicy|1 scope #0|2 type #1|3 amount_dollars 5?|4 is_dynamic_team_limit 8?|5 resource_threshold_id 9?|6 linked_alert #2?|7 auto_alerts_enabled 8?", U5, A5, zat];
      }
    }
    class jat extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.scope = U5.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jat().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jat().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jat().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jat, t, r);
      }
      static $() {
        return ["GetSpendLimitPolicyRequest|1 team_id 5|2 scope #0|3 group_id 3?", U5];
      }
    }
    class Vat extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Vat().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Vat().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Vat().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Vat, t, r);
      }
      static $() {
        return ["GetSpendLimitPolicyResponse|1 policy #0", Kat];
      }
    }