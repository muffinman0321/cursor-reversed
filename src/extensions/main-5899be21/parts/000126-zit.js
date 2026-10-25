class zit extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zit().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zit().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zit().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zit, t, r);
      }
      static $() {
        return ["GetAvailableMcpServersRequest|1 grok_bot_plugin_scope #0?|2 grok_bot_agent_id 9?", Git];
      }
    }
    class Kit extends $2 {
      constructor(t) {
        super(), this.servers = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Kit().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Kit().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Kit().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Kit, t, r);
      }
      static $() {
        return ["GetAvailableMcpServersResponse|1 servers #0*", jit];
      }
    }
    class jit extends $2 {
      constructor(t) {
        super(), this.id = 0, this.name = "", this.isTeamServer = !1, this.enabled = !1, this.type = "", this.args = [], this.isUnseen = !1, this.isRequired = !1, this.managedByTeamPluginPolicy = !1, this.disabledByTeamAdminPolicy = !1, this.accounts = [], this.hasStaticCredentialHeaders = !1, this.servedBy = I5.UNSPECIFIED, this.needsGrant = !1, this.credentialIsCursorAccount = !1, this.singleAccount = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jit().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jit().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jit().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jit, t, r);
      }
      static $() {
        return ["GetAvailableMcpServersResponse.McpServerInfo|1 id 5|2 name 9|3 is_team_server 8|4 enabled 8|5 type 9|6 command 9?|7 args 9*|8 url 9?|9 plugin_id 3?|10 is_unseen 8|11 user_has_access_token 8?|12 is_required 8|13 managed_by_team_plugin_policy 8|14 disabled_by_team_admin_policy 8|15 server_identifier 9?|16 owning_team_id 5?|17 accounts #0*|18 has_static_credential_headers 8|19 served_by #1|20 cursor_scm_provider 9?|21 logo_url 9?|22 needs_grant 8|23 credential_is_cursor_account 8|24 merge_connector_id 9?|25 grok_connector_id 9?|26 single_account 8", Vit, I5];
      }
    }
    class Vit extends $2 {
      constructor(t) {
        super(), this.accountKey = "", this.serverIdentifier = "", this.userHasAccessToken = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Vit().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Vit().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Vit().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Vit, t, r);
      }
      static $() {
        return ["GetAvailableMcpServersResponse.McpAccountInfo|1 account_key 9|2 server_identifier 9|3 user_has_access_token 8|4 account_email 9?"];
      }
    }
    class Hit extends $2 {
      constructor(t) {
        super(), this.teamScope = !1, this.teamId = 0, this.serverIds = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Hit().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Hit().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Hit().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Hit, t, r);
      }
      static $() {
        return ["GetMcpServerUsageSummaryRequest|1 team_scope 8|2 team_id 5|3 server_ids 3*"];
      }
    }
    class Wit extends $2 {
      constructor(t) {
        super(), this.serverId = a.protoInt64.zero, this.enabledUserCount = 0, this.automationCount = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Wit().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Wit().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Wit().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Wit, t, r);
      }
      static $() {
        return ["McpServerUsageSummary|1 server_id 3|2 enabled_user_count 5|3 automation_count 5"];
      }
    }
    class Qit extends $2 {
      constructor(t) {
        super(), this.summaries = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Qit().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Qit().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Qit().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Qit, t, r);
      }
      static $() {
        return ["GetMcpServerUsageSummaryResponse|1 summaries #0*", Wit];
      }
    }
    class Yit extends $2 {
      constructor(t) {
        super(), this.teamScope = !1, this.teamId = 0, this.configJson = "", this.serverRenames = {}, this.serverIdsByName = {}, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Yit().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Yit().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Yit().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Yit, t, r);
      }
      static $() {
        return ["SetMcpConfigRequest|1 team_scope 8|2 team_id 5|3 config_json 9|4 server_renames 9,9|5 server_ids_by_name 9,3"];
      }
    }
    class Xit extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Xit().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Xit().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Xit().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Xit, t, r);
      }
      static $() {
        return ["SetMcpConfigResponse"];
      }
    }
    class Zit extends $2 {
      constructor(t) {
        super(), this.serverName = "", this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Zit().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Zit().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Zit().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Zit, t, r);
      }
      static $() {
        return ["MoveUserMcpServerToTeamRequest|1 server_name 9|2 team_id 5"];
      }
    }
    class tot extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new tot().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new tot().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new tot().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(tot, t, r);
      }
      static $() {
        return ["MoveUserMcpServerToTeamResponse"];
      }
    }
    class rot extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rot().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rot().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rot().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rot, t, r);
      }
      static $() {
        return ["GetTeamMcpPlacementDefaultRequest|1 team_id 5"];
      }
    }
    class eot extends $2 {
      constructor(t) {
        super(), this.placementDefault = P5.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new eot().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new eot().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new eot().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(eot, t, r);
      }
      static $() {
        return ["GetTeamMcpPlacementDefaultResponse|1 placement_default #0", P5];
      }
    }
    class not extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.placementDefault = P5.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new not().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new not().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new not().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(not, t, r);
      }
      static $() {
        return ["UpdateTeamMcpPlacementDefaultRequest|1 team_id 5|2 placement_default #0", P5];
      }
    }
    class sot extends $2 {
      constructor(t) {
        super(), this.placementDefault = P5.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new sot().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new sot().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new sot().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(sot, t, r);
      }
      static $() {
        return ["UpdateTeamMcpPlacementDefaultResponse|1 placement_default #0", P5];
      }
    }
    class iot extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new iot().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new iot().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new iot().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(iot, t, r);
      }
      static $() {
        return ["MigrateTeamMcpServersToDefaultMarketplaceRequest|1 team_id 5"];
      }
    }
    class oot extends $2 {
      constructor(t) {
        super(), this.migratedCount = 0, this.skippedCount = 0, this.defaultMarketplaceId = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new oot().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new oot().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new oot().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(oot, t, r);
      }
      static $() {
        return ["MigrateTeamMcpServersToDefaultMarketplaceResponse|1 migrated_count 5|2 skipped_count 5|3 default_marketplace_id 3"];
      }
    }
    class aot extends $2 {
      constructor(t) {
        super(), this.enabledServerIds = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new aot().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new aot().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new aot().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(aot, t, r);
      }
      static $() {
        return ["UpdateUserDefaultMcpSettingsRequest|1 enabled_server_ids 5*"];
      }
    }
    class uot extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new uot().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new uot().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new uot().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(uot, t, r);
      }
      static $() {
        return ["UpdateUserDefaultMcpSettingsResponse"];
      }
    }
    class cot extends $2 {
      constructor(t) {
        super(), this.serverIds = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cot().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cot().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cot().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cot, t, r);
      }
      static $() {
        return ["MarkMcpServersSeenRequest|1 server_ids 5*"];
      }
    }
    class lot extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lot().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lot().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lot().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lot, t, r);
      }
      static $() {
        return ["MarkMcpServersSeenResponse"];
      }
    }
    class mot extends $2 {
      constructor(t) {
        super(), this.serverUrl = "", this.accountKey = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mot().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mot().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mot().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mot, t, r);
      }
      static $() {
        return ["StoreMcpOAuthTokenRequest|1 server_url 9|2 refresh_token 9?|3 client_id 9?|4 client_secret 9?|5 redirect_uri 9?|6 access_token 9?|7 service_account_id 9?|8 client_token_created_at_ms 3?|9 source 9?|10 account_key 9"];
      }
    }
    class dot extends $2 {
      constructor(t) {
        super(), this.applied = !1, this.skippedBecauseBackendNewer = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dot().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dot().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dot().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dot, t, r);
      }
      static $() {
        return ["StoreMcpOAuthTokenResponse|1 updated_at_ms 3?|2 applied 8|3 skipped_because_backend_newer 8"];
      }
    }
    class fot extends $2 {
      constructor(t) {
        super(), this.serverUrls = [], this.accountKey = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fot().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fot().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fot().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fot, t, r);
      }
      static $() {
        return ["GetMcpOAuthTokensRequest|1 server_urls 9*|2 service_account_id 9?|3 account_key 9"];
      }
    }
    class pot extends $2 {
      constructor(t) {
        super(), this.entries = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pot().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pot().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pot().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pot, t, r);
      }
      static $() {
        return ["GetMcpOAuthTokensResponse|1 entries #0*", hot];
      }
    }
    class hot extends $2 {
      constructor(t) {
        super(), this.serverUrl = "", this.updatedAtMs = a.protoInt64.zero, this.accountKey = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hot().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hot().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hot().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hot, t, r);
      }
      static $() {
        return ["GetMcpOAuthTokensResponse.Entry|1 server_url 9|2 token_data #0|3 updated_at_ms 3|4 account_key 9", B2];
      }
    }
    class got extends $2 {
      constructor(t) {
        super(), this.serverIdentifiers = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new got().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new got().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new got().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(got, t, r);
      }
      static $() {
        return ["ListSandMcpToolsRequest|1 server_identifiers 9*|2 mcp_config_json 9?|3 grok_bot_plugin_scope #0?", Git];
      }
    }
    class _ot extends $2 {
      constructor(t) {
        super(), this.servers = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _ot().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _ot().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _ot().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_ot, t, r);
      }
      static $() {
        return ["ListSandMcpToolsResponse|1 servers #0*", yot];
      }
    }
    class yot extends $2 {
      constructor(t) {
        super(), this.serverIdentifier = "", this.status = "", this.tools = [], this.accountLabel = "", this.rowServerIdentifier = "", this.servedBy = I5.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new yot().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new yot().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new yot().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(yot, t, r);
      }
      static $() {
        return ["ListSandMcpToolsResponse.Server|1 server_identifier 9|2 status 9|3 tools #0*|4 account_label 9|5 row_server_identifier 9|6 served_by #1|7 status_detail 9?|8 grok_connector_id 9?", To, I5];
      }
    }
    class wot extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.serverId = a.protoInt64.zero, this.oauthRedirectUri = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wot().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wot().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wot().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wot, t, r);
      }
      static $() {
        return ["PreviewTeamMcpToolsRequest|1 team_id 5|2 server_id 3|3 oauth_redirect_uri 9"];
      }
    }
    class Jot extends $2 {
      constructor(t) {
        super(), this.status = "", this.tools = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Jot().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Jot().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Jot().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Jot, t, r);
      }
      static $() {
        return ["PreviewTeamMcpToolsResponse|1 status 9|2 auth_url 9?|3 error 9?|4 tools #0*", To];
      }
    }
    class Sot extends $2 {
      constructor(t) {
        super(), this.serverIdentifier = "", this.toolName = "", this.toolCallId = "", this.agentId = "", this.turnId = "", this.eventSequence = a.protoInt64.zero, this.mcpAnalyticsReportedByCaller = !1, this.modelName = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Sot().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Sot().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Sot().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Sot, t, r);
      }
      static $() {
        return ["ExecuteSandMcpToolRequest|1 server_identifier 9|2 tool_name 9|3 args #0|4 tool_call_id 9|5 agent_id 9|6 turn_id 9|7 mcp_config_json 9?|8 grok_bot_plugin_scope #1?|9 event_sequence 3|10 mcp_analytics_reported_by_caller 8|11 model_name 9", a.Struct, Git];
      }
    }
    class Bot extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Bot().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Bot().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Bot().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Bot, t, r);
      }
      static $() {
        return ["ClassifySandAutoReviewRequest|1 args #0|2 attempt_index 13?|3 mode 9?", Bk];
      }
    }
    class qot extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qot().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qot().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qot().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qot, t, r);
      }
      static $() {
        return ["ClassifySandAutoReviewResponse|1 result #0", bk];
      }
    }
    class bot extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bot().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bot().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bot().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bot, t, r);
      }
      static $() {
        return ["ExecuteSandMcpToolResponse|1 result #0", Fo];
      }
    }
    class vot extends $2 {
      constructor(t) {
        super(), this.serverIdentifier = "", this.uri = "", this.agentId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vot().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vot().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vot().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vot, t, r);
      }
      static $() {
        return ["ReadSandMcpResourceRequest|1 server_identifier 9|2 uri 9|3 agent_id 9|4 mcp_config_json 9?|5 grok_bot_plugin_scope #0?", Git];
      }
    }
    class kot extends $2 {
      constructor(t) {
        super(), this.contents = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new kot().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new kot().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new kot().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(kot, t, r);
      }
      static $() {
        return ["ReadSandMcpResourceResponse|1 contents #0*|2 error 9?", Pot];
      }
    }
    class Pot extends $2 {
      constructor(t) {
        super(), this.uri = "", this.body = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Pot().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Pot().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Pot().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Pot, t, r);
      }
      static $() {
        return ["ReadSandMcpResourceResponse.Content|1 uri 9|2 mime_type 9?|3 text 9 body|4 blob 12 body|5 meta_json 9?"];
      }
    }
    class Iot extends $2 {
      constructor(t) {
        super(), this.eventId = "", this.occurredAtMs = a.protoInt64.zero, this.agentId = "", this.turnId = "", this.boxId = "", this.eventSequence = a.protoInt64.zero, this.toolCallId = "", this.initiatedBy = "", this.action = {
          case: void 0
        }, this.rootTurnId = "", this.subagentId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Iot().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Iot().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Iot().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Iot, t, r);
      }
      static $() {
        return ["SandAuditEvent|1 event_id 9|2 occurred_at_ms 3|3 agent_id 9|4 turn_id 9|5 box_id 9|10 event_sequence 3|11 tool_call_id 9|19 initiated_by 9|6 mcp_tool_call #0 action|7 shell_command #1 action|8 browser_navigation #2 action|9 computer_use_session #3 action|12 tool_result #4 action|15 message_delivery #5 action|21 file_transfer #6 action|22 guardrail #7 action|14 automation_run #8 action|23 skill_activated #9 action|13 tool_decision #10 action|20 delegation #11 action|16 root_turn_id 9|17 subagent_id 9", Tot, xot, Eot, Rot, Cot, Uot, Aot, Oot, Not, Mot, $ot, Dot];
      }
    }
    class Tot extends $2 {
      constructor(t) {
        super(), this.toolCallId = "", this.serverIdentifier = "", this.serverName = "", this.toolName = "", this.status = "", this.durationMs = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Tot().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Tot().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Tot().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Tot, t, r);
      }
      static $() {
        return ["SandAuditEvent.McpToolCall|1 tool_call_id 9|2 server_identifier 9|3 server_name 9|4 tool_name 9|5 status 9|6 duration_ms 3"];
      }
    }
    class xot extends $2 {
      constructor(t) {
        super(), this.command = "", this.kind = "", this.target = "", this.allowed = !1, this.blockedReason = "", this.classificationReasons = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xot().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xot().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xot().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xot, t, r);
      }
      static $() {
        return ["SandAuditEvent.ShellCommand|1 command 9|2 kind 9|3 target 9|4 allowed 8|5 blocked_reason 9|6 classification_reasons 9*|7 machine_id 9?|8 exit_code 5?|9 duration_ms 3?"];
      }
    }
    class Eot extends $2 {
      constructor(t) {
        super(), this.url = "", this.pageTitle = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Eot().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Eot().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Eot().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Eot, t, r);
      }
      static $() {
        return ["SandAuditEvent.BrowserNavigation|1 url 9|2 page_title 9"];
      }
    }
    class Rot extends $2 {
      constructor(t) {
        super(), this.toolCallId = "", this.actionCount = a.protoInt64.zero, this.actionCounts = {}, this.durationMs = a.protoInt64.zero, this.screenshotCount = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Rot().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Rot().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Rot().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Rot, t, r);
      }
      static $() {
        return ["SandAuditEvent.ComputerUseSession|1 tool_call_id 9|2 action_count 3|3 action_counts 9,3|4 duration_ms 3|5 screenshot_count 3"];
      }
    }
    class Cot extends $2 {
      constructor(t) {
        super(), this.toolName = "", this.outcome = "", this.durationMs = a.protoInt64.zero, this.errorCategory = "", this.targetHost = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Cot().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Cot().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Cot().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Cot, t, r);
      }
      static $() {
        return ["SandAuditEvent.ToolResult|1 tool_name 9|2 outcome 9|3 duration_ms 3|4 error_category 9|5 target_host 9"];
      }
    }
    class Uot extends $2 {
      constructor(t) {
        super(), this.destinationType = "", this.destinationId = "", this.result = "", this.failureCategory = "", this.messageId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Uot().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Uot().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Uot().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Uot, t, r);
      }
      static $() {
        return ["SandAuditEvent.MessageDelivery|1 destination_type 9|2 destination_id 9|3 result 9|4 failure_category 9|5 message_id 9"];
      }
    }
    class Aot extends $2 {
      constructor(t) {
        super(), this.direction = "", this.target = "", this.outcome = "", this.errorCategory = "", this.machineId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Aot().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Aot().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Aot().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Aot, t, r);
      }
      static $() {
        return ["SandAuditEvent.FileTransfer|1 direction 9|2 target 9|3 byte_count 3?|4 outcome 9|5 error_category 9|6 machine_id 9"];
      }
    }
    class Oot extends $2 {
      constructor(t) {
        super(), this.kind = "", this.detector = "", this.action = "", this.count = a.protoInt64.zero, this.targetHost = "", this.source = "", this.toolName = "", this.resolution = "", this.decisionId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Oot().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Oot().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Oot().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Oot, t, r);
      }
      static $() {
        return ["SandAuditEvent.Guardrail|1 kind 9|2 detector 9|3 action 9|4 count 3|5 target_host 9|6 source 9|7 tool_name 9|8 resolution 9|9 duration_ms 3?|10 decision_id 9"];
      }
    }
    class Not extends $2 {
      constructor(t) {
        super(), this.automationId = "", this.runId = "", this.trigger = "", this.outcome = "", this.durationMs = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Not().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Not().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Not().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Not, t, r);
      }
      static $() {
        return ["SandAuditEvent.AutomationRun|1 automation_id 9|2 run_id 9|3 trigger 9|4 outcome 9|5 duration_ms 3"];
      }
    }
    class Mot extends $2 {
      constructor(t) {
        super(), this.skillName = "", this.trigger = "", this.source = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Mot().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Mot().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Mot().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Mot, t, r);
      }
      static $() {
        return ["SandAuditEvent.SkillActivated|1 skill_name 9|2 trigger 9|3 source 9"];
      }
    }
    class $ot extends $2 {
      constructor(t) {
        super(), this.decisionId = "", this.toolName = "", this.source = "", this.approvalMode = "", this.outcome = "", this.ruleId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $ot().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $ot().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $ot().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($ot, t, r);
      }
      static $() {
        return ["SandAuditEvent.ToolDecision|1 decision_id 9|2 tool_name 9|3 source 9|4 approval_mode 9|5 outcome 9|6 rule_id 9"];
      }
    }
    class Dot extends $2 {
      constructor(t) {
        super(), this.direction = "", this.target = "", this.targetId = "", this.outcome = "", this.kind = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Dot().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Dot().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Dot().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Dot, t, r);
      }
      static $() {
        return ["SandAuditEvent.Delegation|1 direction 9|2 target 9|3 target_id 9|4 outcome 9|5 duration_ms 3?|6 kind 9"];
      }
    }
    class Fot extends $2 {
      constructor(t) {
        super(), this.events = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Fot().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Fot().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Fot().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Fot, t, r);
      }
      static $() {
        return ["RecordSandAuditEventsRequest|1 events #0*", Iot];
      }
    }
    class Lot extends $2 {
      constructor(t) {
        super(), this.recordedCount = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Lot().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Lot().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Lot().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Lot, t, r);
      }
      static $() {
        return ["RecordSandAuditEventsResponse|1 recorded_count 5"];
      }
    }
    class Got extends $2 {
      constructor(t) {
        super(), this.serverUrl = "", this.executorKind = T5.UNSPECIFIED, this.executorId = "", this.accountKey = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Got().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Got().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Got().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Got, t, r);
      }
      static $() {
        return ["McpOAuthRefreshLockBeginRequest|1 server_url 9|2 executor_kind #0|3 executor_id 9|4 observed_updated_at_ms 3?|5 service_account_id 9?|6 account_key 9", T5];
      }
    }