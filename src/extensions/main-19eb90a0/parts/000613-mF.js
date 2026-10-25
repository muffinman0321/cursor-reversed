class mF extends T {
        constructor(e) {
          super(), this.marketplaces = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new mF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new mF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new mF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(mF, e, t);
        }
        static $() {
          return ["ListMarketplacesResponse|1 marketplaces #0*", lN];
        }
      }
      class hF extends T {
        constructor(e) {
          super(), this.name = "", this.gitUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new hF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new hF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new hF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(hF, e, t);
        }
        static $() {
          return ["AddMarketplaceRequest|1 name 9|2 git_url 9|3 git_ref 9?|4 display_name 9?|5 description 9?|6 team_id 5?|7 auto_reindex 8?"];
        }
      }
      class fF extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new fF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new fF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new fF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(fF, e, t);
        }
        static $() {
          return ["AddMarketplaceResponse|1 marketplace #0", lN];
        }
      }
      class gF extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new gF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new gF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new gF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(gF, e, t);
        }
        static $() {
          return ["GetOrCreateDefaultTeamMarketplaceRequest|1 team_id 5"];
        }
      }
      class yF extends T {
        constructor(e) {
          super(), this.marketplaceId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new yF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new yF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new yF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(yF, e, t);
        }
        static $() {
          return ["GetOrCreateDefaultTeamMarketplaceResponse|1 marketplace_id 3"];
        }
      }
      class wF extends T {
        constructor(e) {
          super(), this.marketplaceId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new wF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new wF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new wF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(wF, e, t);
        }
        static $() {
          return ["UpdateMarketplaceRequest|1 marketplace_id 3|2 name 9?|3 description 9?|4 auto_reindex 8?|5 team_id 5?|6 display_name 9?|7 allow_user_publish 8?"];
        }
      }
      class vF extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new vF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new vF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new vF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(vF, e, t);
        }
        static $() {
          return ["UpdateMarketplaceResponse|1 marketplace #0", lN];
        }
      }
      class _F extends T {
        constructor(e) {
          super(), this.marketplaceId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _F().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _F().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _F().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_F, e, t);
        }
        static $() {
          return ["RemoveMarketplaceRequest|1 marketplace_id 3|2 team_id 5?"];
        }
      }
      class bF extends T {
        constructor(e) {
          super(), this.success = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new bF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new bF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new bF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(bF, e, t);
        }
        static $() {
          return ["RemoveMarketplaceResponse|1 success 8"];
        }
      }
      class SF extends T {
        constructor(e) {
          super(), this.marketplaceId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new SF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new SF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new SF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(SF, e, t);
        }
        static $() {
          return ["RefreshMarketplaceRequest|1 marketplace_id 3|2 team_id 5?"];
        }
      }
      class kF extends T {
        constructor(e) {
          super(), this.pluginsIndexed = 0, this.pluginsUpdated = 0, this.pluginsDeprecated = 0, this.deprecatedPluginNames = [], this.errors = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new kF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new kF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new kF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(kF, e, t);
        }
        static $() {
          return ["RefreshMarketplaceResponse|1 marketplace #0|2 plugins_indexed 5|3 plugins_updated 5|4 plugins_deprecated 5|5 deprecated_plugin_names 9*|6 errors 9*", lN];
        }
      }
      class IF extends T {
        constructor(e) {
          super(), this.marketplaceId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new IF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new IF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new IF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(IF, e, t);
        }
        static $() {
          return ["ReindexAndApplyTeamMarketplaceChangesRequest|1 marketplace_id 3|2 git_ref 9?|3 commit_sha 9?|4 team_id 5?"];
        }
      }
      class xF extends T {
        constructor(e) {
          super(), this.marketplaceId = n.protoInt64.zero, this.plugins = [], this.removedPluginNames = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xF, e, t);
        }
        static $() {
          return ["ReindexAndApplyTeamMarketplaceChangesResponse|1 marketplace_id 3|2 plugins #0*|3 removed_plugin_names 9*", PF];
        }
      }
      class EF extends T {
        constructor(e) {
          super(), this.gitUrl = "", this.gitRef = "", this.marketplaceName = "", this.plugins = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new EF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new EF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new EF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(EF, e, t);
        }
        static $() {
          return ["RegisterMarketplaceAndPluginsRequest|1 git_url 9|2 git_ref 9|3 marketplace_name 9|4 plugins #0*|5 team_id 5?|6 commit_sha 9?", CF];
        }
      }
      class CF extends T {
        constructor(e) {
          super(), this.name = "", this.description = "", this.version = "", this.gitPath = "", this.gitUrl = "", this.gitRef = "", this.displayName = "", this.skills = [], this.subagents = [], this.hooks = [], this.rules = [], this.mcpServers = [], this.commands = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new CF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new CF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new CF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(CF, e, t);
        }
        static $() {
          return ["RegisterPluginEntry|1 name 9|2 description 9|3 version 9|4 git_path 9|5 git_url 9|6 git_ref 9|7 display_name 9|8 skills #0*|9 subagents #1*|10 hooks #2*|11 rules #3*|12 mcp_servers #4*|13 commands #5*|14 logo_url 9?|15 variables #6|16 min_client_versions #7?", uN, dN, pN, mN, hN, fN, n.Struct, yN];
        }
      }
      class TF extends T {
        constructor(e) {
          super(), this.marketplaceId = n.protoInt64.zero, this.plugins = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new TF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new TF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new TF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(TF, e, t);
        }
        static $() {
          return ["RegisterMarketplaceAndPluginsResponse|1 marketplace_id 3|2 plugins #0*", PF];
        }
      }
      class PF extends T {
        constructor(e) {
          super(), this.pluginId = n.protoInt64.zero, this.name = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new PF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new PF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new PF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(PF, e, t);
        }
        static $() {
          return ["RegisteredPlugin|1 plugin_id 3|2 name 9"];
        }
      }
      class AF extends T {
        constructor(e) {
          super(), this.principalKind = Nr.UNSPECIFIED, this.principalId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new AF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new AF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new AF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(AF, e, t);
        }
        static $() {
          return ["MarketplaceAccessGrant|1 principal_kind #0|2 principal_id 9", Nr];
        }
      }
      class JF extends T {
        constructor(e) {
          super(), this.directoryGroupIds = [], this.createdAt = n.protoInt64.zero, this.updatedAt = n.protoInt64.zero, this.accessGrants = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new JF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new JF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new JF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(JF, e, t);
        }
        static $() {
          return ["TeamMarketplaceConfig|1 directory_group_ids 3*|2 configured_by 5?|3 created_at 3|4 updated_at 3|5 access_grants #0*", AF];
        }
      }
      class RF extends T {
        constructor(e) {
          super(), this.marketplaceId = n.protoInt64.zero, this.directoryGroupIds = [], this.accessGrants = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new RF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new RF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new RF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(RF, e, t);
        }
        static $() {
          return ["UpdateTeamMarketplaceConfigRequest|1 marketplace_id 3|2 directory_group_ids 3*|3 team_id 5?|4 access_grants #0*|5 sync_access_grants 8?", AF];
        }
      }
      class BF extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new BF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new BF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new BF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(BF, e, t);
        }
        static $() {
          return ["UpdateTeamMarketplaceConfigResponse|1 marketplace #0", lN];
        }
      }
      class MF extends T {
        constructor(e) {
          super(), this.marketplaceId = n.protoInt64.zero, this.gitUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new MF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new MF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new MF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(MF, e, t);
        }
        static $() {
          return ["SetTeamMarketplaceRepositoryRequest|1 marketplace_id 3|2 git_url 9|3 git_ref 9?"];
        }
      }
      class qF extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new qF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new qF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new qF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(qF, e, t);
        }
        static $() {
          return ["SetTeamMarketplaceRepositoryResponse|1 marketplace #0", lN];
        }
      }
      class OF extends T {
        constructor(e) {
          super(), this.marketplaceId = n.protoInt64.zero, this.enabled = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new OF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new OF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new OF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(OF, e, t);
        }
        static $() {
          return ["SetMarketplaceOriginDistributionRequest|1 marketplace_id 3|2 team_id 5?|3 enabled 8"];
        }
      }
      class DF extends T {
        constructor(e) {
          super(), this.enabled = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new DF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new DF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new DF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(DF, e, t);
        }
        static $() {
          return ["SetMarketplaceOriginDistributionResponse|1 enabled 8"];
        }
      }
      class NF extends T {
        constructor(e) {
          super(), this.marketplaceId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new NF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new NF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new NF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(NF, e, t);
        }
        static $() {
          return ["GetMarketplaceOriginDistributionStatusRequest|1 marketplace_id 3|2 team_id 5?"];
        }
      }
      class UF extends T {
        constructor(e) {
          super(), this.enabled = !1, this.initialSyncComplete = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new UF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new UF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new UF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(UF, e, t);
        }
        static $() {
          return ["GetMarketplaceOriginDistributionStatusResponse|1 enabled 8|2 initial_sync_complete 8"];
        }
      }
      class FF extends T {
        constructor(e) {
          super(), this.pluginId = n.protoInt64.zero, this.installMode = Ur.OPTIONAL, this.createdAt = n.protoInt64.zero, this.updatedAt = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new FF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new FF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new FF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(FF, e, t);
        }
        static $() {
          return ["TeamMarketplacePluginPolicy|1 plugin_id 3|2 install_mode #0|3 configured_by 5?|4 created_at 3|5 updated_at 3", Ur];
        }
      }
      class $F extends T {
        constructor(e) {
          super(), this.marketplaceId = n.protoInt64.zero, this.policies = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $F().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $F().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $F().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($F, e, t);
        }
        static $() {
          return ["SetTeamMarketplacePluginPoliciesRequest|1 marketplace_id 3|2 policies #0*|3 team_id 5?|4 mcp_server_plugin_id 3?", LF];
        }
      }
      class LF extends T {
        constructor(e) {
          super(), this.pluginId = n.protoInt64.zero, this.installMode = Ur.OPTIONAL, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new LF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new LF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new LF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(LF, e, t);
        }
        static $() {
          return ["SetTeamMarketplacePluginPoliciesRequest.Policy|1 plugin_id 3|2 install_mode #0", Ur];
        }
      }
      class jF extends T {
        constructor(e) {
          super(), this.policies = [], this.mcpServers = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new jF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new jF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new jF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(jF, e, t);
        }
        static $() {
          return ["SetTeamMarketplacePluginPoliciesResponse|1 policies #0*|2 mcp_servers #1*", FF, eF];
        }
      }
      class GF extends T {
        constructor(e) {
          super(), this.marketplaceId = n.protoInt64.zero, this.pluginId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new GF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new GF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new GF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(GF, e, t);
        }
        static $() {
          return ["SetTeamMarketplacePluginPolicyVariablesRequest|1 marketplace_id 3|2 plugin_id 3|3 variables #0|4 team_id 5?", n.Struct];
        }
      }
      class zF extends T {
        constructor(e) {
          super(), this.code = "", this.state = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new zF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new zF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new zF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(zF, e, t);
        }
        static $() {
          return ["CompleteSharepointOauthRequest|1 code 9|2 state 9"];
        }
      }
      class HF extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new HF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new HF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new HF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(HF, e, t);
        }
        static $() {
          return ["CompleteSharepointOauthResponse"];
        }
      }
      class WF extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new WF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new WF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new WF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(WF, e, t);
        }
        static $() {
          return ["GetTeamSharepointConnectorRequest|1 team_id 5?"];
        }
      }
      class KF extends T {
        constructor(e) {
          super(), this.connected = !1, this.signedIn = !1, this.applicationPermissions = !1, this.connectorId = "", this.writeExists = !1, this.writeConnectorId = "", this.writeNeedsSignIn = !1, this.writeConnected = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new KF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new KF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new KF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(KF, e, t);
        }
        static $() {
          return ["GetTeamSharepointConnectorResponse|1 connected 8|2 signed_in 8|3 application_permissions 8|4 connector_id 9|5 write_exists 8|6 write_connector_id 9|7 write_needs_sign_in 8|8 write_connected 8"];
        }
      }
      class VF extends T {
        constructor(e) {
          super(), this.connectorId = "", this.allowedSiteIds = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new VF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new VF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new VF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(VF, e, t);
        }
        static $() {
          return ["SetTeamSharepointAllowedSitesRequest|1 team_id 5?|2 connector_id 9|3 allowed_site_ids 9*"];
        }
      }
      class YF extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new YF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new YF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new YF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(YF, e, t);
        }
        static $() {
          return ["SetTeamSharepointAllowedSitesResponse"];
        }
      }
      class ZF extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ZF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ZF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ZF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ZF, e, t);
        }
        static $() {
          return ["DisconnectTeamSharepointRequest|1 team_id 5?"];
        }
      }
      class QF extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new QF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new QF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new QF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(QF, e, t);
        }
        static $() {
          return ["DisconnectTeamSharepointResponse"];
        }
      }
      class XF extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new XF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new XF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new XF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(XF, e, t);
        }
        static $() {
          return ["SetTeamMarketplacePluginPolicyVariablesResponse|1 auth_url 9?|2 admin_consent_url 9?|3 connector_id 9?"];
        }
      }
      class e$ extends T {
        constructor(e) {
          super(), this.pluginIds = [], this.marketplaceId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new e$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new e$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new e$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(e$, e, t);
        }
        static $() {
          return ["LinkPluginsToTeamMarketplaceRequest|1 plugin_ids 9*|2 marketplace_id 3"];
        }
      }
      class t$ extends T {
        constructor(e) {
          super(), this.success = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new t$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new t$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new t$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(t$, e, t);
        }
        static $() {
          return ["LinkPluginsToTeamMarketplaceResponse|1 success 8"];
        }
      }
      class r$ extends T {
        constructor(e) {
          super(), this.pluginIds = [], this.marketplaceId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new r$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new r$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new r$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(r$, e, t);
        }
        static $() {
          return ["UnlinkPluginsFromTeamMarketplaceRequest|1 plugin_ids 9*|2 marketplace_id 3"];
        }
      }
      class n$ extends T {
        constructor(e) {
          super(), this.success = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new n$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new n$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new n$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(n$, e, t);
        }
        static $() {
          return ["UnlinkPluginsFromTeamMarketplaceResponse|1 success 8"];
        }
      }
      class s$ extends T {
        constructor(e) {
          super(), this.marketplaceId = n.protoInt64.zero, this.action = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new s$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new s$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new s$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(s$, e, t);
        }
        static $() {
          return ["PreviewTeamMarketplaceMcpImpactRequest|1 marketplace_id 3|2 team_id 5?|3 set_policies #0 action|4 remove_marketplace #1 action", o$, i$];
        }
      }
      class o$ extends T {
        constructor(e) {
          super(), this.policies = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new o$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new o$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new o$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(o$, e, t);
        }
        static $() {
          return ["PreviewTeamMarketplaceMcpImpactRequest.SetPoliciesPreview|1 policies #0*", LF];
        }
      }
      class i$ extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new i$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new i$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new i$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(i$, e, t);
        }
        static $() {
          return ["PreviewTeamMarketplaceMcpImpactRequest.RemoveMarketplacePreview"];
        }
      }
      class a$ extends T {
        constructor(e) {
          super(), this.impactedPlugins = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new a$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new a$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new a$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(a$, e, t);
        }
        static $() {
          return ["PreviewTeamMarketplaceMcpImpactResponse|1 impacted_plugins #0*", c$];
        }
      }
      class c$ extends T {
        constructor(e) {
          super(), this.pluginId = n.protoInt64.zero, this.pluginName = "", this.mcpServerNames = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new c$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new c$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new c$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(c$, e, t);
        }
        static $() {
          return ["PreviewTeamMarketplaceMcpImpactResponse.ImpactedPlugin|1 plugin_id 3|2 plugin_name 9|3 mcp_server_names 9*"];
        }
      }
      class l$ extends T {
        constructor(e) {
          super(), this.repoUrl = "", this.branchName = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new l$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new l$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new l$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(l$, e, t);
        }
        static $() {
          return ["GetPullRequestForBranchRequest|1 repo_url 9|2 branch_name 9|3 skip_cache 8?"];
        }
      }
      class u$ extends T {
        constructor(e) {
          super(), this.prUrl = "", this.prUrls = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new u$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new u$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new u$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(u$, e, t);
        }
        static $() {
          return ["GetPullRequestForBranchResponse|1 pr_url 9|2 pr_urls 9*"];
        }
      }
      class d$ extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new d$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new d$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new d$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(d$, e, t);
        }
        static $() {
          return ["GetManagedSkillsRequest"];
        }
      }
      class p$ extends T {
        constructor(e) {
          super(), this.id = "", this.description = "", this.content = "", this.disableModelInvocation = !1, this.environments = [], this.disabledEnvironments = [], this.resources = {}, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new p$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new p$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new p$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(p$, e, t);
        }
        static $() {
          return ["ManagedSkill|1 id 9|2 description 9|3 content 9|4 disable_model_invocation 8|5 environments 9*|6 disabled_environments 9*|7 enabled 8?|8 custom_mode #0?|9 resources 9,9", x.o7L];
        }
      }
      class m$ extends T {
        constructor(e) {
          super(), this.skills = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new m$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new m$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new m$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(m$, e, t);
        }
        static $() {
          return ["GetManagedSkillsResponse|1 skills #0*", p$];
        }
      }