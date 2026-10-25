class uU extends R {
        constructor(e) {
          super(), this.isTeamRequired = !1, this.isEnabled = !1, this.hasTeamConfiguredVariables = !1, this.installMode = Ur.UNSPECIFIED, this.configuredVariableKeys = [], this.servedBy = _e.UNSPECIFIED, this.viewerCanUnpublish = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new uU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new uU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new uU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(uU, e, t);
        }
        static $() {
          return ["EffectivePlugin|1 plugin #0|3 is_team_required 8|4 is_enabled 8|6 pinned_git_ref 9?|7 configured_variables #1|8 has_team_configured_variables 8|9 inline_content_json 9?|10 install_mode #2|11 configured_variable_keys 9*|12 served_by #3|13 viewer_can_unpublish 8", vN, n.Struct, Ur, _e];
        }
      }
      class dU extends R {
        constructor(e) {
          super(), this.plugins = [], this.marketplaces = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new dU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new dU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new dU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(dU, e, t);
        }
        static $() {
          return ["GetEffectiveUserPluginsResponse|1 plugins #0*|2 marketplaces #1*", uU, pN];
        }
      }
      class pU extends R {
        constructor(e) {
          super(), this.name = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new pU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new pU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new pU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(pU, e, t);
        }
        static $() {
          return ["PluginRef|1 name 9|2 marketplace_name 9?"];
        }
      }
      class mU extends R {
        constructor(e) {
          super(), this.refs = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new mU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new mU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new mU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(mU, e, t);
        }
        static $() {
          return ["ResolvePluginsByRefRequest|1 refs #0*", pU];
        }
      }
      class hU extends R {
        constructor(e) {
          super(), this.plugins = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new hU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new hU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new hU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(hU, e, t);
        }
        static $() {
          return ["ResolvePluginsByRefResponse|1 plugins #0*", vN];
        }
      }
      class fU extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new fU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new fU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new fU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(fU, e, t);
        }
        static $() {
          return ["ListMarketplacesRequest"];
        }
      }
      class gU extends R {
        constructor(e) {
          super(), this.marketplaces = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new gU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new gU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new gU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(gU, e, t);
        }
        static $() {
          return ["ListMarketplacesResponse|1 marketplaces #0*", pN];
        }
      }
      class yU extends R {
        constructor(e) {
          super(), this.name = "", this.gitUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new yU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new yU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new yU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(yU, e, t);
        }
        static $() {
          return ["AddMarketplaceRequest|1 name 9|2 git_url 9|3 git_ref 9?|4 display_name 9?|5 description 9?|6 team_id 5?|7 auto_reindex 8?"];
        }
      }
      class wU extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new wU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new wU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new wU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(wU, e, t);
        }
        static $() {
          return ["AddMarketplaceResponse|1 marketplace #0", pN];
        }
      }
      class vU extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new vU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new vU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new vU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(vU, e, t);
        }
        static $() {
          return ["GetOrCreateDefaultTeamMarketplaceRequest|1 team_id 5"];
        }
      }
      class _U extends R {
        constructor(e) {
          super(), this.marketplaceId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _U().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _U().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _U().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_U, e, t);
        }
        static $() {
          return ["GetOrCreateDefaultTeamMarketplaceResponse|1 marketplace_id 3"];
        }
      }
      class bU extends R {
        constructor(e) {
          super(), this.marketplaceId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new bU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new bU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new bU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(bU, e, t);
        }
        static $() {
          return ["UpdateMarketplaceRequest|1 marketplace_id 3|2 name 9?|3 description 9?|4 auto_reindex 8?|5 team_id 5?|6 display_name 9?|7 allow_user_publish 8?"];
        }
      }
      class SU extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new SU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new SU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new SU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(SU, e, t);
        }
        static $() {
          return ["UpdateMarketplaceResponse|1 marketplace #0", pN];
        }
      }
      class kU extends R {
        constructor(e) {
          super(), this.marketplaceId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new kU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new kU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new kU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(kU, e, t);
        }
        static $() {
          return ["RemoveMarketplaceRequest|1 marketplace_id 3|2 team_id 5?"];
        }
      }
      class xU extends R {
        constructor(e) {
          super(), this.success = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xU, e, t);
        }
        static $() {
          return ["RemoveMarketplaceResponse|1 success 8"];
        }
      }
      class EU extends R {
        constructor(e) {
          super(), this.marketplaceId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new EU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new EU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new EU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(EU, e, t);
        }
        static $() {
          return ["RefreshMarketplaceRequest|1 marketplace_id 3|2 team_id 5?"];
        }
      }
      class IU extends R {
        constructor(e) {
          super(), this.pluginsIndexed = 0, this.pluginsUpdated = 0, this.pluginsDeprecated = 0, this.deprecatedPluginNames = [], this.errors = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new IU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new IU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new IU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(IU, e, t);
        }
        static $() {
          return ["RefreshMarketplaceResponse|1 marketplace #0|2 plugins_indexed 5|3 plugins_updated 5|4 plugins_deprecated 5|5 deprecated_plugin_names 9*|6 errors 9*", pN];
        }
      }
      class TU extends R {
        constructor(e) {
          super(), this.marketplaceId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new TU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new TU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new TU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(TU, e, t);
        }
        static $() {
          return ["ReindexAndApplyTeamMarketplaceChangesRequest|1 marketplace_id 3|2 git_ref 9?|3 commit_sha 9?|4 team_id 5?"];
        }
      }
      class CU extends R {
        constructor(e) {
          super(), this.marketplaceId = n.protoInt64.zero, this.plugins = [], this.removedPluginNames = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new CU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new CU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new CU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(CU, e, t);
        }
        static $() {
          return ["ReindexAndApplyTeamMarketplaceChangesResponse|1 marketplace_id 3|2 plugins #0*|3 removed_plugin_names 9*", MU];
        }
      }
      class PU extends R {
        constructor(e) {
          super(), this.gitUrl = "", this.gitRef = "", this.marketplaceName = "", this.plugins = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new PU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new PU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new PU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(PU, e, t);
        }
        static $() {
          return ["RegisterMarketplaceAndPluginsRequest|1 git_url 9|2 git_ref 9|3 marketplace_name 9|4 plugins #0*|5 team_id 5?|6 commit_sha 9?", AU];
        }
      }
      class AU extends R {
        constructor(e) {
          super(), this.name = "", this.description = "", this.version = "", this.gitPath = "", this.gitUrl = "", this.gitRef = "", this.displayName = "", this.skills = [], this.subagents = [], this.hooks = [], this.rules = [], this.mcpServers = [], this.commands = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new AU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new AU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new AU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(AU, e, t);
        }
        static $() {
          return ["RegisterPluginEntry|1 name 9|2 description 9|3 version 9|4 git_path 9|5 git_url 9|6 git_ref 9|7 display_name 9|8 skills #0*|9 subagents #1*|10 hooks #2*|11 rules #3*|12 mcp_servers #4*|13 commands #5*|14 logo_url 9?|15 variables #6|16 min_client_versions #7?", mN, hN, fN, gN, yN, wN, n.Struct, _N];
        }
      }
      class RU extends R {
        constructor(e) {
          super(), this.marketplaceId = n.protoInt64.zero, this.plugins = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new RU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new RU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new RU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(RU, e, t);
        }
        static $() {
          return ["RegisterMarketplaceAndPluginsResponse|1 marketplace_id 3|2 plugins #0*", MU];
        }
      }
      class MU extends R {
        constructor(e) {
          super(), this.pluginId = n.protoInt64.zero, this.name = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new MU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new MU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new MU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(MU, e, t);
        }
        static $() {
          return ["RegisteredPlugin|1 plugin_id 3|2 name 9"];
        }
      }
      class JU extends R {
        constructor(e) {
          super(), this.principalKind = Lr.UNSPECIFIED, this.principalId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new JU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new JU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new JU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(JU, e, t);
        }
        static $() {
          return ["MarketplaceAccessGrant|1 principal_kind #0|2 principal_id 9", Lr];
        }
      }
      class OU extends R {
        constructor(e) {
          super(), this.directoryGroupIds = [], this.createdAt = n.protoInt64.zero, this.updatedAt = n.protoInt64.zero, this.accessGrants = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new OU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new OU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new OU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(OU, e, t);
        }
        static $() {
          return ["TeamMarketplaceConfig|1 directory_group_ids 3*|2 configured_by 5?|3 created_at 3|4 updated_at 3|5 access_grants #0*", JU];
        }
      }
      class BU extends R {
        constructor(e) {
          super(), this.marketplaceId = n.protoInt64.zero, this.directoryGroupIds = [], this.accessGrants = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new BU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new BU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new BU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(BU, e, t);
        }
        static $() {
          return ["UpdateTeamMarketplaceConfigRequest|1 marketplace_id 3|2 directory_group_ids 3*|3 team_id 5?|4 access_grants #0*|5 sync_access_grants 8?", JU];
        }
      }
      class DU extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new DU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new DU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new DU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(DU, e, t);
        }
        static $() {
          return ["UpdateTeamMarketplaceConfigResponse|1 marketplace #0", pN];
        }
      }
      class qU extends R {
        constructor(e) {
          super(), this.marketplaceId = n.protoInt64.zero, this.gitUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new qU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new qU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new qU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(qU, e, t);
        }
        static $() {
          return ["SetTeamMarketplaceRepositoryRequest|1 marketplace_id 3|2 git_url 9|3 git_ref 9?"];
        }
      }
      class NU extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new NU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new NU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new NU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(NU, e, t);
        }
        static $() {
          return ["SetTeamMarketplaceRepositoryResponse|1 marketplace #0", pN];
        }
      }
      class FU extends R {
        constructor(e) {
          super(), this.marketplaceId = n.protoInt64.zero, this.enabled = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new FU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new FU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new FU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(FU, e, t);
        }
        static $() {
          return ["SetMarketplaceOriginDistributionRequest|1 marketplace_id 3|2 team_id 5?|3 enabled 8"];
        }
      }
      class UU extends R {
        constructor(e) {
          super(), this.enabled = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new UU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new UU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new UU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(UU, e, t);
        }
        static $() {
          return ["SetMarketplaceOriginDistributionResponse|1 enabled 8"];
        }
      }
      class LU extends R {
        constructor(e) {
          super(), this.marketplaceId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new LU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new LU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new LU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(LU, e, t);
        }
        static $() {
          return ["GetMarketplaceOriginDistributionStatusRequest|1 marketplace_id 3|2 team_id 5?"];
        }
      }
      class $U extends R {
        constructor(e) {
          super(), this.enabled = !1, this.initialSyncComplete = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $U().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $U().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $U().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($U, e, t);
        }
        static $() {
          return ["GetMarketplaceOriginDistributionStatusResponse|1 enabled 8|2 initial_sync_complete 8"];
        }
      }
      class jU extends R {
        constructor(e) {
          super(), this.pluginId = n.protoInt64.zero, this.installMode = $r.OPTIONAL, this.createdAt = n.protoInt64.zero, this.updatedAt = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new jU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new jU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new jU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(jU, e, t);
        }
        static $() {
          return ["TeamMarketplacePluginPolicy|1 plugin_id 3|2 install_mode #0|3 configured_by 5?|4 created_at 3|5 updated_at 3", $r];
        }
      }
      class GU extends R {
        constructor(e) {
          super(), this.marketplaceId = n.protoInt64.zero, this.policies = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new GU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new GU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new GU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(GU, e, t);
        }
        static $() {
          return ["SetTeamMarketplacePluginPoliciesRequest|1 marketplace_id 3|2 policies #0*|3 team_id 5?|4 mcp_server_plugin_id 3?", zU];
        }
      }
      class zU extends R {
        constructor(e) {
          super(), this.pluginId = n.protoInt64.zero, this.installMode = $r.OPTIONAL, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new zU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new zU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new zU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(zU, e, t);
        }
        static $() {
          return ["SetTeamMarketplacePluginPoliciesRequest.Policy|1 plugin_id 3|2 install_mode #0", $r];
        }
      }
      class WU extends R {
        constructor(e) {
          super(), this.policies = [], this.mcpServers = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new WU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new WU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new WU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(WU, e, t);
        }
        static $() {
          return ["SetTeamMarketplacePluginPoliciesResponse|1 policies #0*|2 mcp_servers #1*", jU, nU];
        }
      }
      class HU extends R {
        constructor(e) {
          super(), this.marketplaceId = n.protoInt64.zero, this.pluginId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new HU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new HU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new HU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(HU, e, t);
        }
        static $() {
          return ["SetTeamMarketplacePluginPolicyVariablesRequest|1 marketplace_id 3|2 plugin_id 3|3 variables #0|4 team_id 5?", n.Struct];
        }
      }
      class KU extends R {
        constructor(e) {
          super(), this.code = "", this.state = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new KU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new KU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new KU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(KU, e, t);
        }
        static $() {
          return ["CompleteSharepointOauthRequest|1 code 9|2 state 9"];
        }
      }
      class VU extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new VU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new VU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new VU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(VU, e, t);
        }
        static $() {
          return ["CompleteSharepointOauthResponse"];
        }
      }
      class YU extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new YU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new YU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new YU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(YU, e, t);
        }
        static $() {
          return ["GetTeamSharepointConnectorRequest|1 team_id 5?"];
        }
      }
      class QU extends R {
        constructor(e) {
          super(), this.connected = !1, this.signedIn = !1, this.applicationPermissions = !1, this.connectorId = "", this.writeExists = !1, this.writeConnectorId = "", this.writeNeedsSignIn = !1, this.writeConnected = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new QU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new QU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new QU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(QU, e, t);
        }
        static $() {
          return ["GetTeamSharepointConnectorResponse|1 connected 8|2 signed_in 8|3 application_permissions 8|4 connector_id 9|5 write_exists 8|6 write_connector_id 9|7 write_needs_sign_in 8|8 write_connected 8"];
        }
      }
      class XU extends R {
        constructor(e) {
          super(), this.connectorId = "", this.allowedSiteIds = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new XU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new XU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new XU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(XU, e, t);
        }
        static $() {
          return ["SetTeamSharepointAllowedSitesRequest|1 team_id 5?|2 connector_id 9|3 allowed_site_ids 9*"];
        }
      }
      class ZU extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ZU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ZU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ZU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ZU, e, t);
        }
        static $() {
          return ["SetTeamSharepointAllowedSitesResponse"];
        }
      }
      class eL extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new eL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new eL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new eL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(eL, e, t);
        }
        static $() {
          return ["DisconnectTeamSharepointRequest|1 team_id 5?"];
        }
      }
      class tL extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new tL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new tL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new tL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(tL, e, t);
        }
        static $() {
          return ["DisconnectTeamSharepointResponse"];
        }
      }
      class rL extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new rL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new rL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new rL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(rL, e, t);
        }
        static $() {
          return ["SetTeamMarketplacePluginPolicyVariablesResponse|1 auth_url 9?|2 admin_consent_url 9?|3 connector_id 9?"];
        }
      }
      class nL extends R {
        constructor(e) {
          super(), this.pluginIds = [], this.marketplaceId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new nL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new nL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new nL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(nL, e, t);
        }
        static $() {
          return ["LinkPluginsToTeamMarketplaceRequest|1 plugin_ids 9*|2 marketplace_id 3"];
        }
      }
      class sL extends R {
        constructor(e) {
          super(), this.success = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new sL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new sL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new sL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(sL, e, t);
        }
        static $() {
          return ["LinkPluginsToTeamMarketplaceResponse|1 success 8"];
        }
      }
      class oL extends R {
        constructor(e) {
          super(), this.pluginIds = [], this.marketplaceId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new oL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new oL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new oL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(oL, e, t);
        }
        static $() {
          return ["UnlinkPluginsFromTeamMarketplaceRequest|1 plugin_ids 9*|2 marketplace_id 3"];
        }
      }
      class iL extends R {
        constructor(e) {
          super(), this.success = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new iL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new iL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new iL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(iL, e, t);
        }
        static $() {
          return ["UnlinkPluginsFromTeamMarketplaceResponse|1 success 8"];
        }
      }
      class aL extends R {
        constructor(e) {
          super(), this.marketplaceId = n.protoInt64.zero, this.action = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new aL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new aL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new aL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(aL, e, t);
        }
        static $() {
          return ["PreviewTeamMarketplaceMcpImpactRequest|1 marketplace_id 3|2 team_id 5?|3 set_policies #0 action|4 remove_marketplace #1 action", cL, lL];
        }
      }
      class cL extends R {
        constructor(e) {
          super(), this.policies = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new cL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new cL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new cL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(cL, e, t);
        }
        static $() {
          return ["PreviewTeamMarketplaceMcpImpactRequest.SetPoliciesPreview|1 policies #0*", zU];
        }
      }
      class lL extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new lL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new lL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new lL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(lL, e, t);
        }
        static $() {
          return ["PreviewTeamMarketplaceMcpImpactRequest.RemoveMarketplacePreview"];
        }
      }
      class uL extends R {
        constructor(e) {
          super(), this.impactedPlugins = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new uL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new uL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new uL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(uL, e, t);
        }
        static $() {
          return ["PreviewTeamMarketplaceMcpImpactResponse|1 impacted_plugins #0*", dL];
        }
      }