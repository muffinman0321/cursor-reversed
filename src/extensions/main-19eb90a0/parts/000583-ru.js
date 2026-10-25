class ru extends T {
        constructor(e) {
          super(), this.mappings = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ru().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ru().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ru().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ru, e, t);
        }
        static $() {
          return ["ListTeamGroupScimTargetMappingsResponse|1 mappings #0*", LR];
        }
      }
      class nu extends T {
        constructor(e) {
          super(), this.teamId = 0, this.groupId = n.protoInt64.zero, this.scimDirectoryId = n.protoInt64.zero, this.scimGroupExternalId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new nu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new nu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new nu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(nu, e, t);
        }
        static $() {
          return ["CreateTeamGroupScimTargetMappingRequest|1 team_id 5|2 group_id 3|3 scim_directory_id 3|4 scim_group_external_id 9"];
        }
      }
      class su extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new su().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new su().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new su().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(su, e, t);
        }
        static $() {
          return ["CreateTeamGroupScimTargetMappingResponse|1 mapping #0", LR];
        }
      }
      class ou extends T {
        constructor(e) {
          super(), this.teamId = 0, this.groupId = n.protoInt64.zero, this.scimTargetMappingId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ou().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ou().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ou().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ou, e, t);
        }
        static $() {
          return ["DeleteTeamGroupScimTargetMappingRequest|1 team_id 5|2 group_id 3|3 scim_target_mapping_id 3"];
        }
      }
      class iu extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new iu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new iu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new iu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(iu, e, t);
        }
        static $() {
          return ["DeleteTeamGroupScimTargetMappingResponse"];
        }
      }
      class au extends T {
        constructor(e) {
          super(), this.teamId = 0, this.privacyModeForced = !1, this.privacyMode = o.Y.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new au().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new au().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new au().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(au, e, t);
        }
        static $() {
          return ["SwitchTeamPrivacyModeRequest|1 team_id 5|2 privacy_mode_forced 8|3 privacy_mode #0", o.Y];
        }
      }
      class cu extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new cu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new cu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new cu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(cu, e, t);
        }
        static $() {
          return ["SwitchTeamPrivacyModeResponse"];
        }
      }
      class lu extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new lu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new lu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new lu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(lu, e, t);
        }
        static $() {
          return ["GetTeamPrivacyModeForcedRequest|1 team_id 5"];
        }
      }
      class uu extends T {
        constructor(e) {
          super(), this.privacyModeForced = !1, this.privacyMode = o.Y.UNSPECIFIED, this.privacyModeMigrationOptedOut = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new uu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new uu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new uu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(uu, e, t);
        }
        static $() {
          return ["GetTeamPrivacyModeForcedResponse|1 privacy_mode_forced 8|2 privacy_mode #0|3 privacy_mode_migration_opted_out 8", o.Y];
        }
      }
      class du extends T {
        constructor(e) {
          super(), this.kind = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new du().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new du().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new du().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(du, e, t);
        }
        static $() {
          return ["BackgroundComposerSecretOwner|1 user 8 kind|2 team 8 kind|3 environment_id 9 kind"];
        }
      }
      class pu extends T {
        constructor(e) {
          super(), this.teamScope = !1, this.surface = fe.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new pu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new pu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new pu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(pu, e, t);
        }
        static $() {
          return ["ListBackgroundComposerSecretsRequest|1 team_scope 8|2 owner #0|3 surface #1", du, fe];
        }
      }
      class mu extends T {
        constructor(e) {
          super(), this.secrets = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new mu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new mu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new mu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(mu, e, t);
        }
        static $() {
          return ["ListBackgroundComposerSecretsResponse|1 secrets #0*", hu];
        }
      }
      class hu extends T {
        constructor(e) {
          super(), this.name = "", this.createdAt = 0, this.scopedToRepos = [], this.level = he.UNSPECIFIED, this.id = 0, this.surface = fe.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new hu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new hu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new hu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(hu, e, t);
        }
        static $() {
          return ["ListBackgroundComposerSecretsResponse.Secret|1 name 9|2 created_at 1|3 scoped_to_repos 9*|4 level #0|5 id 5|6 owner #1|7 surface #2", he, du, fe];
        }
      }
      class fu extends T {
        constructor(e) {
          super(), this.name = "", this.value = "", this.teamScope = !1, this.scopedToRepos = [], this.level = he.UNSPECIFIED, this.surface = fe.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new fu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new fu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new fu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(fu, e, t);
        }
        static $() {
          return ["CreateBackgroundComposerSecretRequest|1 name 9|2 value 9|3 team_scope 8|4 scoped_to_repos 9*|5 level #0|6 owner #1|7 surface #2", he, du, fe];
        }
      }
      class gu extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new gu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new gu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new gu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(gu, e, t);
        }
        static $() {
          return ["CreateBackgroundComposerSecretResponse"];
        }
      }
      class yu extends T {
        constructor(e) {
          super(), this.secrets = [], this.teamScope = !1, this.scopedToRepos = [], this.surface = fe.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new yu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new yu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new yu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(yu, e, t);
        }
        static $() {
          return ["CreateBackgroundComposerSecretBatchRequest|1 secrets #0*|2 team_scope 8|3 scoped_to_repos 9*|4 owner #1|5 surface #2", wu, du, fe];
        }
      }
      class wu extends T {
        constructor(e) {
          super(), this.name = "", this.value = "", this.level = he.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new wu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new wu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new wu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(wu, e, t);
        }
        static $() {
          return ["CreateBackgroundComposerSecretBatchRequest.Secret|1 name 9|2 value 9|3 level #0", he];
        }
      }
      class vu extends T {
        constructor(e) {
          super(), this.results = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new vu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new vu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new vu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(vu, e, t);
        }
        static $() {
          return ["CreateBackgroundComposerSecretBatchResponse|1 results #0*", Su];
        }
      }
      var _u = (0, d.QT)(n.proto3, C, "CreateBackgroundComposerSecretBatchResponse.Status", [[0, "UNSPECIFIED"], [1, "CREATED"], [2, "UPDATED"], [3, "ERROR"]], 1),
        bu = (0, d.QT)(n.proto3, C, "CreateBackgroundComposerSecretBatchResponse.ErrorType", [[0, "UNSPECIFIED"], [1, "BAD_REQUEST"], [2, "UNAUTHORIZED"], [3, "INTERNAL"]], 1);
      class Su extends T {
        constructor(e) {
          super(), this.name = "", this.status = _u.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Su().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Su().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Su().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Su, e, t);
        }
        static $() {
          return ["CreateBackgroundComposerSecretBatchResponse.Result|1 name 9|2 status #0|3 error_message 9?|4 error_type #1?", _u, bu];
        }
      }
      class ku extends T {
        constructor(e) {
          super(), this.name = "", this.teamScope = !1, this.id = 0, this.surface = fe.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ku().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ku().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ku().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ku, e, t);
        }
        static $() {
          return ["RevokeBackgroundComposerSecretRequest|1 name 9|2 team_scope 8|3 id 5|4 owner #0|5 surface #1", du, fe];
        }
      }
      class Iu extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Iu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Iu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Iu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Iu, e, t);
        }
        static $() {
          return ["RevokeBackgroundComposerSecretResponse"];
        }
      }
      class xu extends T {
        constructor(e) {
          super(), this.name = "", this.teamScope = !1, this.scopedToRepos = [], this.level = he.UNSPECIFIED, this.id = 0, this.surface = fe.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xu, e, t);
        }
        static $() {
          return ["UpdateBackgroundComposerSecretRequest|1 name 9|2 team_scope 8|3 scoped_to_repos 9*|4 level #0|5 value 9?|6 id 5|7 owner #1|8 surface #2", he, du, fe];
        }
      }
      class Eu extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Eu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Eu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Eu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Eu, e, t);
        }
        static $() {
          return ["UpdateBackgroundComposerSecretResponse"];
        }
      }
      class Cu extends T {
        constructor(e) {
          super(), this.teamScope = !1, this.teamId = 0, this.redactSecrets = !1, this.expandPluginVariables = !1, this.localOverrideRowsOnly = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Cu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Cu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Cu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Cu, e, t);
        }
        static $() {
          return ["GetMcpConfigRequest|1 team_scope 8|2 team_id 5|3 redact_secrets 8|4 expand_plugin_variables 8|5 local_override_rows_only 8"];
        }
      }
      class Tu extends T {
        constructor(e) {
          super(), this.serverId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Tu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Tu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Tu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Tu, e, t);
        }
        static $() {
          return ["McpServerMetadata|1 plugin_id 3?|2 server_id 3|3 team_list_client_skip_reason 9?"];
        }
      }
      class Pu extends T {
        constructor(e) {
          super(), this.configJson = "", this.serverMetadataByName = {}, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Pu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Pu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Pu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Pu, e, t);
        }
        static $() {
          return ["GetMcpConfigResponse|1 config_json 9|2 server_metadata_by_name 9,#0", Tu];
        }
      }
      class Au extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Au().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Au().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Au().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Au, e, t);
        }
        static $() {
          return ["GetEffectiveMcpConfigForUserRequest"];
        }
      }
      class Ju extends T {
        constructor(e) {
          super(), this.configJson = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ju().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ju().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ju().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ju, e, t);
        }
        static $() {
          return ["GetEffectiveMcpConfigForUserResponse|1 config_json 9"];
        }
      }
      class Ru extends T {
        constructor(e) {
          super(), this.agentId = "", this.sessionKind = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ru().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ru().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ru().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ru, e, t);
        }
        static $() {
          return ["GrokBotPluginScope|1 agent_id 9|2 session_kind 9"];
        }
      }
      class Bu extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Bu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Bu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Bu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Bu, e, t);
        }
        static $() {
          return ["GetAvailableMcpServersRequest|1 grok_bot_plugin_scope #0?|2 grok_bot_agent_id 9?", Ru];
        }
      }
      class Mu extends T {
        constructor(e) {
          super(), this.servers = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Mu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Mu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Mu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Mu, e, t);
        }
        static $() {
          return ["GetAvailableMcpServersResponse|1 servers #0*", qu];
        }
      }
      class qu extends T {
        constructor(e) {
          super(), this.id = 0, this.name = "", this.isTeamServer = !1, this.enabled = !1, this.type = "", this.args = [], this.isUnseen = !1, this.isRequired = !1, this.managedByTeamPluginPolicy = !1, this.disabledByTeamAdminPolicy = !1, this.accounts = [], this.hasStaticCredentialHeaders = !1, this.servedBy = ye.UNSPECIFIED, this.needsGrant = !1, this.credentialIsCursorAccount = !1, this.singleAccount = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new qu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new qu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new qu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(qu, e, t);
        }
        static $() {
          return ["GetAvailableMcpServersResponse.McpServerInfo|1 id 5|2 name 9|3 is_team_server 8|4 enabled 8|5 type 9|6 command 9?|7 args 9*|8 url 9?|9 plugin_id 3?|10 is_unseen 8|11 user_has_access_token 8?|12 is_required 8|13 managed_by_team_plugin_policy 8|14 disabled_by_team_admin_policy 8|15 server_identifier 9?|16 owning_team_id 5?|17 accounts #0*|18 has_static_credential_headers 8|19 served_by #1|20 cursor_scm_provider 9?|21 logo_url 9?|22 needs_grant 8|23 credential_is_cursor_account 8|24 merge_connector_id 9?|25 grok_connector_id 9?|26 single_account 8", Ou, ye];
        }
      }
      class Ou extends T {
        constructor(e) {
          super(), this.accountKey = "", this.serverIdentifier = "", this.userHasAccessToken = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ou().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ou().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ou().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ou, e, t);
        }
        static $() {
          return ["GetAvailableMcpServersResponse.McpAccountInfo|1 account_key 9|2 server_identifier 9|3 user_has_access_token 8|4 account_email 9?"];
        }
      }
      class Du extends T {
        constructor(e) {
          super(), this.teamScope = !1, this.teamId = 0, this.serverIds = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Du().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Du().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Du().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Du, e, t);
        }
        static $() {
          return ["GetMcpServerUsageSummaryRequest|1 team_scope 8|2 team_id 5|3 server_ids 3*"];
        }
      }
      class Nu extends T {
        constructor(e) {
          super(), this.serverId = n.protoInt64.zero, this.enabledUserCount = 0, this.automationCount = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Nu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Nu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Nu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Nu, e, t);
        }
        static $() {
          return ["McpServerUsageSummary|1 server_id 3|2 enabled_user_count 5|3 automation_count 5"];
        }
      }
      class Uu extends T {
        constructor(e) {
          super(), this.summaries = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Uu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Uu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Uu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Uu, e, t);
        }
        static $() {
          return ["GetMcpServerUsageSummaryResponse|1 summaries #0*", Nu];
        }
      }
      class Fu extends T {
        constructor(e) {
          super(), this.teamScope = !1, this.teamId = 0, this.configJson = "", this.serverRenames = {}, this.serverIdsByName = {}, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Fu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Fu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Fu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Fu, e, t);
        }
        static $() {
          return ["SetMcpConfigRequest|1 team_scope 8|2 team_id 5|3 config_json 9|4 server_renames 9,9|5 server_ids_by_name 9,3"];
        }
      }
      class $u extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $u().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $u().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $u().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($u, e, t);
        }
        static $() {
          return ["SetMcpConfigResponse"];
        }
      }
      class Lu extends T {
        constructor(e) {
          super(), this.serverName = "", this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Lu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Lu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Lu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Lu, e, t);
        }
        static $() {
          return ["MoveUserMcpServerToTeamRequest|1 server_name 9|2 team_id 5"];
        }
      }
      class ju extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ju().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ju().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ju().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ju, e, t);
        }
        static $() {
          return ["MoveUserMcpServerToTeamResponse"];
        }
      }
      class Gu extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Gu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Gu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Gu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Gu, e, t);
        }
        static $() {
          return ["GetTeamMcpPlacementDefaultRequest|1 team_id 5"];
        }
      }
      class zu extends T {
        constructor(e) {
          super(), this.placementDefault = ge.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new zu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new zu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new zu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(zu, e, t);
        }
        static $() {
          return ["GetTeamMcpPlacementDefaultResponse|1 placement_default #0", ge];
        }
      }
      class Hu extends T {
        constructor(e) {
          super(), this.teamId = 0, this.placementDefault = ge.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Hu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Hu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Hu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Hu, e, t);
        }
        static $() {
          return ["UpdateTeamMcpPlacementDefaultRequest|1 team_id 5|2 placement_default #0", ge];
        }
      }
      class Wu extends T {
        constructor(e) {
          super(), this.placementDefault = ge.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Wu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Wu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Wu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Wu, e, t);
        }
        static $() {
          return ["UpdateTeamMcpPlacementDefaultResponse|1 placement_default #0", ge];
        }
      }
      class Ku extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ku().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ku().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ku().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ku, e, t);
        }
        static $() {
          return ["MigrateTeamMcpServersToDefaultMarketplaceRequest|1 team_id 5"];
        }
      }
      class Vu extends T {
        constructor(e) {
          super(), this.migratedCount = 0, this.skippedCount = 0, this.defaultMarketplaceId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Vu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Vu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Vu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Vu, e, t);
        }
        static $() {
          return ["MigrateTeamMcpServersToDefaultMarketplaceResponse|1 migrated_count 5|2 skipped_count 5|3 default_marketplace_id 3"];
        }
      }
      class Yu extends T {
        constructor(e) {
          super(), this.enabledServerIds = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Yu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Yu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Yu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Yu, e, t);
        }
        static $() {
          return ["UpdateUserDefaultMcpSettingsRequest|1 enabled_server_ids 5*"];
        }
      }
      class Zu extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Zu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Zu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Zu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Zu, e, t);
        }
        static $() {
          return ["UpdateUserDefaultMcpSettingsResponse"];
        }
      }
      class Qu extends T {
        constructor(e) {
          super(), this.serverIds = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Qu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Qu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Qu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Qu, e, t);
        }
        static $() {
          return ["MarkMcpServersSeenRequest|1 server_ids 5*"];
        }
      }
      class Xu extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Xu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Xu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Xu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Xu, e, t);
        }
        static $() {
          return ["MarkMcpServersSeenResponse"];
        }
      }
      class ed extends T {
        constructor(e) {
          super(), this.serverUrl = "", this.accountKey = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ed().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ed().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ed().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ed, e, t);
        }
        static $() {
          return ["StoreMcpOAuthTokenRequest|1 server_url 9|2 refresh_token 9?|3 client_id 9?|4 client_secret 9?|5 redirect_uri 9?|6 access_token 9?|7 service_account_id 9?|8 client_token_created_at_ms 3?|9 source 9?|10 account_key 9"];
        }
      }
      class td extends T {
        constructor(e) {
          super(), this.applied = !1, this.skippedBecauseBackendNewer = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new td().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new td().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new td().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(td, e, t);
        }
        static $() {
          return ["StoreMcpOAuthTokenResponse|1 updated_at_ms 3?|2 applied 8|3 skipped_because_backend_newer 8"];
        }
      }
      class rd extends T {
        constructor(e) {
          super(), this.serverUrls = [], this.accountKey = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new rd().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new rd().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new rd().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(rd, e, t);
        }
        static $() {
          return ["GetMcpOAuthTokensRequest|1 server_urls 9*|2 service_account_id 9?|3 account_key 9"];
        }
      }
      class nd extends T {
        constructor(e) {
          super(), this.entries = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new nd().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new nd().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new nd().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(nd, e, t);
        }
        static $() {
          return ["GetMcpOAuthTokensResponse|1 entries #0*", sd];
        }
      }