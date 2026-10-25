class qAt extends $2 {
      constructor(t) {
        super(), this.marketplaces = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qAt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qAt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qAt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qAt, t, r);
      }
      static $() {
        return ["ListMarketplacesResponse|1 marketplaces #0*", wCt];
      }
    }
    class bAt extends $2 {
      constructor(t) {
        super(), this.name = "", this.gitUrl = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bAt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bAt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bAt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bAt, t, r);
      }
      static $() {
        return ["AddMarketplaceRequest|1 name 9|2 git_url 9|3 git_ref 9?|4 display_name 9?|5 description 9?|6 team_id 5?|7 auto_reindex 8?"];
      }
    }
    class vAt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vAt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vAt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vAt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vAt, t, r);
      }
      static $() {
        return ["AddMarketplaceResponse|1 marketplace #0", wCt];
      }
    }
    class kAt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new kAt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new kAt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new kAt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(kAt, t, r);
      }
      static $() {
        return ["GetOrCreateDefaultTeamMarketplaceRequest|1 team_id 5"];
      }
    }
    class PAt extends $2 {
      constructor(t) {
        super(), this.marketplaceId = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new PAt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new PAt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new PAt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(PAt, t, r);
      }
      static $() {
        return ["GetOrCreateDefaultTeamMarketplaceResponse|1 marketplace_id 3"];
      }
    }
    class IAt extends $2 {
      constructor(t) {
        super(), this.marketplaceId = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new IAt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new IAt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new IAt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(IAt, t, r);
      }
      static $() {
        return ["UpdateMarketplaceRequest|1 marketplace_id 3|2 name 9?|3 description 9?|4 auto_reindex 8?|5 team_id 5?|6 display_name 9?|7 allow_user_publish 8?"];
      }
    }
    class TAt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new TAt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new TAt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new TAt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(TAt, t, r);
      }
      static $() {
        return ["UpdateMarketplaceResponse|1 marketplace #0", wCt];
      }
    }
    class xAt extends $2 {
      constructor(t) {
        super(), this.marketplaceId = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xAt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xAt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xAt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xAt, t, r);
      }
      static $() {
        return ["RemoveMarketplaceRequest|1 marketplace_id 3|2 team_id 5?"];
      }
    }
    class EAt extends $2 {
      constructor(t) {
        super(), this.success = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new EAt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new EAt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new EAt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(EAt, t, r);
      }
      static $() {
        return ["RemoveMarketplaceResponse|1 success 8"];
      }
    }
    class RAt extends $2 {
      constructor(t) {
        super(), this.marketplaceId = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new RAt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new RAt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new RAt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(RAt, t, r);
      }
      static $() {
        return ["RefreshMarketplaceRequest|1 marketplace_id 3|2 team_id 5?"];
      }
    }
    class CAt extends $2 {
      constructor(t) {
        super(), this.pluginsIndexed = 0, this.pluginsUpdated = 0, this.pluginsDeprecated = 0, this.deprecatedPluginNames = [], this.errors = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new CAt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new CAt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new CAt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(CAt, t, r);
      }
      static $() {
        return ["RefreshMarketplaceResponse|1 marketplace #0|2 plugins_indexed 5|3 plugins_updated 5|4 plugins_deprecated 5|5 deprecated_plugin_names 9*|6 errors 9*", wCt];
      }
    }
    class UAt extends $2 {
      constructor(t) {
        super(), this.marketplaceId = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new UAt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new UAt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new UAt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(UAt, t, r);
      }
      static $() {
        return ["ReindexAndApplyTeamMarketplaceChangesRequest|1 marketplace_id 3|2 git_ref 9?|3 commit_sha 9?|4 team_id 5?"];
      }
    }
    class AAt extends $2 {
      constructor(t) {
        super(), this.marketplaceId = a.protoInt64.zero, this.plugins = [], this.removedPluginNames = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new AAt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new AAt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new AAt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(AAt, t, r);
      }
      static $() {
        return ["ReindexAndApplyTeamMarketplaceChangesResponse|1 marketplace_id 3|2 plugins #0*|3 removed_plugin_names 9*", $At];
      }
    }
    class OAt extends $2 {
      constructor(t) {
        super(), this.gitUrl = "", this.gitRef = "", this.marketplaceName = "", this.plugins = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new OAt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new OAt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new OAt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(OAt, t, r);
      }
      static $() {
        return ["RegisterMarketplaceAndPluginsRequest|1 git_url 9|2 git_ref 9|3 marketplace_name 9|4 plugins #0*|5 team_id 5?|6 commit_sha 9?", NAt];
      }
    }
    class NAt extends $2 {
      constructor(t) {
        super(), this.name = "", this.description = "", this.version = "", this.gitPath = "", this.gitUrl = "", this.gitRef = "", this.displayName = "", this.skills = [], this.subagents = [], this.hooks = [], this.rules = [], this.mcpServers = [], this.commands = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new NAt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new NAt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new NAt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(NAt, t, r);
      }
      static $() {
        return ["RegisterPluginEntry|1 name 9|2 description 9|3 version 9|4 git_path 9|5 git_url 9|6 git_ref 9|7 display_name 9|8 skills #0*|9 subagents #1*|10 hooks #2*|11 rules #3*|12 mcp_servers #4*|13 commands #5*|14 logo_url 9?|15 variables #6|16 min_client_versions #7?", JCt, SCt, BCt, qCt, bCt, vCt, a.Struct, PCt];
      }
    }
    class MAt extends $2 {
      constructor(t) {
        super(), this.marketplaceId = a.protoInt64.zero, this.plugins = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new MAt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new MAt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new MAt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(MAt, t, r);
      }
      static $() {
        return ["RegisterMarketplaceAndPluginsResponse|1 marketplace_id 3|2 plugins #0*", $At];
      }
    }
    class $At extends $2 {
      constructor(t) {
        super(), this.pluginId = a.protoInt64.zero, this.name = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $At().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $At().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $At().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($At, t, r);
      }
      static $() {
        return ["RegisteredPlugin|1 plugin_id 3|2 name 9"];
      }
    }
    class DAt extends $2 {
      constructor(t) {
        super(), this.principalKind = W8.UNSPECIFIED, this.principalId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new DAt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new DAt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new DAt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(DAt, t, r);
      }
      static $() {
        return ["MarketplaceAccessGrant|1 principal_kind #0|2 principal_id 9", W8];
      }
    }
    class FAt extends $2 {
      constructor(t) {
        super(), this.directoryGroupIds = [], this.createdAt = a.protoInt64.zero, this.updatedAt = a.protoInt64.zero, this.accessGrants = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new FAt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new FAt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new FAt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(FAt, t, r);
      }
      static $() {
        return ["TeamMarketplaceConfig|1 directory_group_ids 3*|2 configured_by 5?|3 created_at 3|4 updated_at 3|5 access_grants #0*", DAt];
      }
    }
    class LAt extends $2 {
      constructor(t) {
        super(), this.marketplaceId = a.protoInt64.zero, this.directoryGroupIds = [], this.accessGrants = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new LAt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new LAt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new LAt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(LAt, t, r);
      }
      static $() {
        return ["UpdateTeamMarketplaceConfigRequest|1 marketplace_id 3|2 directory_group_ids 3*|3 team_id 5?|4 access_grants #0*|5 sync_access_grants 8?", DAt];
      }
    }
    class GAt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new GAt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new GAt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new GAt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(GAt, t, r);
      }
      static $() {
        return ["UpdateTeamMarketplaceConfigResponse|1 marketplace #0", wCt];
      }
    }
    class zAt extends $2 {
      constructor(t) {
        super(), this.marketplaceId = a.protoInt64.zero, this.gitUrl = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zAt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zAt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zAt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zAt, t, r);
      }
      static $() {
        return ["SetTeamMarketplaceRepositoryRequest|1 marketplace_id 3|2 git_url 9|3 git_ref 9?"];
      }
    }
    class KAt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new KAt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new KAt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new KAt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(KAt, t, r);
      }
      static $() {
        return ["SetTeamMarketplaceRepositoryResponse|1 marketplace #0", wCt];
      }
    }
    class jAt extends $2 {
      constructor(t) {
        super(), this.marketplaceId = a.protoInt64.zero, this.enabled = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jAt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jAt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jAt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jAt, t, r);
      }
      static $() {
        return ["SetMarketplaceOriginDistributionRequest|1 marketplace_id 3|2 team_id 5?|3 enabled 8"];
      }
    }
    class VAt extends $2 {
      constructor(t) {
        super(), this.enabled = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new VAt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new VAt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new VAt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(VAt, t, r);
      }
      static $() {
        return ["SetMarketplaceOriginDistributionResponse|1 enabled 8"];
      }
    }
    class HAt extends $2 {
      constructor(t) {
        super(), this.marketplaceId = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new HAt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new HAt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new HAt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(HAt, t, r);
      }
      static $() {
        return ["GetMarketplaceOriginDistributionStatusRequest|1 marketplace_id 3|2 team_id 5?"];
      }
    }
    class WAt extends $2 {
      constructor(t) {
        super(), this.enabled = !1, this.initialSyncComplete = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new WAt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new WAt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new WAt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(WAt, t, r);
      }
      static $() {
        return ["GetMarketplaceOriginDistributionStatusResponse|1 enabled 8|2 initial_sync_complete 8"];
      }
    }
    class QAt extends $2 {
      constructor(t) {
        super(), this.pluginId = a.protoInt64.zero, this.installMode = Q8.OPTIONAL, this.createdAt = a.protoInt64.zero, this.updatedAt = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new QAt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new QAt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new QAt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(QAt, t, r);
      }
      static $() {
        return ["TeamMarketplacePluginPolicy|1 plugin_id 3|2 install_mode #0|3 configured_by 5?|4 created_at 3|5 updated_at 3", Q8];
      }
    }
    class YAt extends $2 {
      constructor(t) {
        super(), this.marketplaceId = a.protoInt64.zero, this.policies = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new YAt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new YAt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new YAt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(YAt, t, r);
      }
      static $() {
        return ["SetTeamMarketplacePluginPoliciesRequest|1 marketplace_id 3|2 policies #0*|3 team_id 5?|4 mcp_server_plugin_id 3?", XAt];
      }
    }
    class XAt extends $2 {
      constructor(t) {
        super(), this.pluginId = a.protoInt64.zero, this.installMode = Q8.OPTIONAL, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new XAt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new XAt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new XAt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(XAt, t, r);
      }
      static $() {
        return ["SetTeamMarketplacePluginPoliciesRequest.Policy|1 plugin_id 3|2 install_mode #0", Q8];
      }
    }
    class ZAt extends $2 {
      constructor(t) {
        super(), this.policies = [], this.mcpServers = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ZAt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ZAt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ZAt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ZAt, t, r);
      }
      static $() {
        return ["SetTeamMarketplacePluginPoliciesResponse|1 policies #0*|2 mcp_servers #1*", QAt, lAt];
      }
    }
    class tOt extends $2 {
      constructor(t) {
        super(), this.marketplaceId = a.protoInt64.zero, this.pluginId = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new tOt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new tOt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new tOt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(tOt, t, r);
      }
      static $() {
        return ["SetTeamMarketplacePluginPolicyVariablesRequest|1 marketplace_id 3|2 plugin_id 3|3 variables #0|4 team_id 5?", a.Struct];
      }
    }
    class rOt extends $2 {
      constructor(t) {
        super(), this.code = "", this.state = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rOt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rOt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rOt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rOt, t, r);
      }
      static $() {
        return ["CompleteSharepointOauthRequest|1 code 9|2 state 9"];
      }
    }
    class eOt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new eOt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new eOt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new eOt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(eOt, t, r);
      }
      static $() {
        return ["CompleteSharepointOauthResponse"];
      }
    }
    class nOt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new nOt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new nOt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new nOt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(nOt, t, r);
      }
      static $() {
        return ["GetTeamSharepointConnectorRequest|1 team_id 5?"];
      }
    }
    class sOt extends $2 {
      constructor(t) {
        super(), this.connected = !1, this.signedIn = !1, this.applicationPermissions = !1, this.connectorId = "", this.writeExists = !1, this.writeConnectorId = "", this.writeNeedsSignIn = !1, this.writeConnected = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new sOt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new sOt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new sOt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(sOt, t, r);
      }
      static $() {
        return ["GetTeamSharepointConnectorResponse|1 connected 8|2 signed_in 8|3 application_permissions 8|4 connector_id 9|5 write_exists 8|6 write_connector_id 9|7 write_needs_sign_in 8|8 write_connected 8"];
      }
    }
    class iOt extends $2 {
      constructor(t) {
        super(), this.connectorId = "", this.allowedSiteIds = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new iOt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new iOt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new iOt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(iOt, t, r);
      }
      static $() {
        return ["SetTeamSharepointAllowedSitesRequest|1 team_id 5?|2 connector_id 9|3 allowed_site_ids 9*"];
      }
    }
    class oOt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new oOt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new oOt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new oOt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(oOt, t, r);
      }
      static $() {
        return ["SetTeamSharepointAllowedSitesResponse"];
      }
    }
    class aOt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new aOt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new aOt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new aOt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(aOt, t, r);
      }
      static $() {
        return ["DisconnectTeamSharepointRequest|1 team_id 5?"];
      }
    }
    class uOt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new uOt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new uOt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new uOt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(uOt, t, r);
      }
      static $() {
        return ["DisconnectTeamSharepointResponse"];
      }
    }
    class cOt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cOt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cOt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cOt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cOt, t, r);
      }
      static $() {
        return ["SetTeamMarketplacePluginPolicyVariablesResponse|1 auth_url 9?|2 admin_consent_url 9?|3 connector_id 9?"];
      }
    }
    class lOt extends $2 {
      constructor(t) {
        super(), this.pluginIds = [], this.marketplaceId = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lOt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lOt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lOt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lOt, t, r);
      }
      static $() {
        return ["LinkPluginsToTeamMarketplaceRequest|1 plugin_ids 9*|2 marketplace_id 3"];
      }
    }
    class mOt extends $2 {
      constructor(t) {
        super(), this.success = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mOt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mOt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mOt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mOt, t, r);
      }
      static $() {
        return ["LinkPluginsToTeamMarketplaceResponse|1 success 8"];
      }
    }
    class dOt extends $2 {
      constructor(t) {
        super(), this.pluginIds = [], this.marketplaceId = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dOt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dOt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dOt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dOt, t, r);
      }
      static $() {
        return ["UnlinkPluginsFromTeamMarketplaceRequest|1 plugin_ids 9*|2 marketplace_id 3"];
      }
    }
    class fOt extends $2 {
      constructor(t) {
        super(), this.success = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fOt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fOt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fOt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fOt, t, r);
      }
      static $() {
        return ["UnlinkPluginsFromTeamMarketplaceResponse|1 success 8"];
      }
    }
    class pOt extends $2 {
      constructor(t) {
        super(), this.marketplaceId = a.protoInt64.zero, this.action = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pOt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pOt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pOt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pOt, t, r);
      }
      static $() {
        return ["PreviewTeamMarketplaceMcpImpactRequest|1 marketplace_id 3|2 team_id 5?|3 set_policies #0 action|4 remove_marketplace #1 action", hOt, gOt];
      }
    }
    class hOt extends $2 {
      constructor(t) {
        super(), this.policies = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hOt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hOt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hOt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hOt, t, r);
      }
      static $() {
        return ["PreviewTeamMarketplaceMcpImpactRequest.SetPoliciesPreview|1 policies #0*", XAt];
      }
    }
    class gOt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gOt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gOt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gOt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gOt, t, r);
      }
      static $() {
        return ["PreviewTeamMarketplaceMcpImpactRequest.RemoveMarketplacePreview"];
      }
    }
    class _Ot extends $2 {
      constructor(t) {
        super(), this.impactedPlugins = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _Ot().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _Ot().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _Ot().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_Ot, t, r);
      }
      static $() {
        return ["PreviewTeamMarketplaceMcpImpactResponse|1 impacted_plugins #0*", yOt];
      }
    }
    class yOt extends $2 {
      constructor(t) {
        super(), this.pluginId = a.protoInt64.zero, this.pluginName = "", this.mcpServerNames = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new yOt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new yOt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new yOt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(yOt, t, r);
      }
      static $() {
        return ["PreviewTeamMarketplaceMcpImpactResponse.ImpactedPlugin|1 plugin_id 3|2 plugin_name 9|3 mcp_server_names 9*"];
      }
    }
    class wOt extends $2 {
      constructor(t) {
        super(), this.repoUrl = "", this.branchName = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wOt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wOt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wOt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wOt, t, r);
      }
      static $() {
        return ["GetPullRequestForBranchRequest|1 repo_url 9|2 branch_name 9|3 skip_cache 8?"];
      }
    }
    class JOt extends $2 {
      constructor(t) {
        super(), this.prUrl = "", this.prUrls = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new JOt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new JOt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new JOt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(JOt, t, r);
      }
      static $() {
        return ["GetPullRequestForBranchResponse|1 pr_url 9|2 pr_urls 9*"];
      }
    }
    class SOt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new SOt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new SOt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new SOt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(SOt, t, r);
      }
      static $() {
        return ["GetManagedSkillsRequest"];
      }
    }
    class BOt extends $2 {
      constructor(t) {
        super(), this.id = "", this.description = "", this.content = "", this.disableModelInvocation = !1, this.environments = [], this.disabledEnvironments = [], this.resources = {}, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new BOt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new BOt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new BOt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(BOt, t, r);
      }
      static $() {
        return ["ManagedSkill|1 id 9|2 description 9|3 content 9|4 disable_model_invocation 8|5 environments 9*|6 disabled_environments 9*|7 enabled 8?|8 custom_mode #0?|9 resources 9,9", ib];
      }
    }
    class qOt extends $2 {
      constructor(t) {
        super(), this.skills = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qOt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qOt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qOt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qOt, t, r);
      }
      static $() {
        return ["GetManagedSkillsResponse|1 skills #0*", BOt];
      }
    }
    class bOt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bOt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bOt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bOt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bOt, t, r);
      }
      static $() {
        return ["GetCursorUserStateRequest"];
      }
    }
    class vOt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vOt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vOt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vOt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vOt, t, r);
      }
      static $() {
        return ["GetCursorUserStateResponse|1 state #0", a.Struct];
      }
    }
    class kOt extends $2 {
      constructor(t) {
        super(), this.jobRole = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new kOt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new kOt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new kOt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(kOt, t, r);
      }
      static $() {
        return ["SetJobDataRequest|1 job_role 9|2 use_case 9?"];
      }
    }