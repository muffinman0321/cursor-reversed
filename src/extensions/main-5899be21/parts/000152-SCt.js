class SCt extends $2 {
      constructor(t) {
        super(), this.name = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new SCt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new SCt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new SCt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(SCt, t, r);
      }
      static $() {
        return ["SubagentDescriptor|1 name 9|2 description 9?|3 source_path 9?|4 source_url 9?"];
      }
    }
    class BCt extends $2 {
      constructor(t) {
        super(), this.name = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new BCt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new BCt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new BCt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(BCt, t, r);
      }
      static $() {
        return ["HookDescriptor|1 name 9|2 description 9?|3 source_path 9?|4 source_url 9?"];
      }
    }
    class qCt extends $2 {
      constructor(t) {
        super(), this.name = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qCt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qCt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qCt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qCt, t, r);
      }
      static $() {
        return ["RuleDescriptor|1 name 9|2 description 9?|3 source_path 9?|4 source_url 9?"];
      }
    }
    class bCt extends $2 {
      constructor(t) {
        super(), this.name = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bCt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bCt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bCt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bCt, t, r);
      }
      static $() {
        return ["McpDescriptor|1 name 9|2 description 9?|3 source_path 9?|4 source_url 9?"];
      }
    }
    class vCt extends $2 {
      constructor(t) {
        super(), this.name = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vCt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vCt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vCt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vCt, t, r);
      }
      static $() {
        return ["CommandDescriptor|1 name 9|2 description 9?|3 source_path 9?|4 source_url 9?"];
      }
    }
    class kCt extends $2 {
      constructor(t) {
        super(), this.id = a.protoInt64.zero, this.name = "", this.displayName = "", this.description = "", this.status = L8.UNSPECIFIED, this.tags = [], this.isPublished = !1, this.createdAt = a.protoInt64.zero, this.updatedAt = a.protoInt64.zero, this.isDeprecated = !1, this.gitUrl = "", this.fullRef = "", this.skills = [], this.subagents = [], this.hooks = [], this.rules = [], this.mcpServers = [], this.commands = [], this.curatedCategoryKeys = [], this.lifecycleState = G8.UNSPECIFIED, this.publishedByUser = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new kCt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new kCt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new kCt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(kCt, t, r);
      }
      static $() {
        return ["Plugin|1 id 3|2 name 9|3 display_name 9|4 description 9|6 status #0|8 repository_url 9?|9 tags 9*|10 logo_url 9?|11 primary_color 9?|12 is_published 8|13 created_at 3|14 updated_at 3|16 publisher_id 3?|17 publisher #1?|18 is_deprecated 8|19 deprecation_message 9?|20 deprecated_at 3?|21 replaced_by_plugin_id 3?|22 marketplace_id 3?|23 marketplace #2?|24 git_url 9|25 git_ref 9?|26 git_path 9?|27 full_ref 9|28 skills #3*|29 subagents #4*|30 hooks #5*|31 rules #6*|32 mcp_servers #7*|33 commands #8*|34 release_repo 9?|35 release_asset 9?|36 release_tag 9?|37 curated_category_keys 9*|38 variables #9|39 team_marketplace_install_mode #10?|40 team_marketplace_configured_variables #9|41 lifecycle_state #11|42 min_client_versions #12?|43 published_by_user 8|44 popularity_rank 5?", L8, _Ct, wCt, JCt, SCt, BCt, qCt, bCt, vCt, a.Struct, Q8, G8, PCt];
      }
    }
    class PCt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new PCt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new PCt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new PCt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(PCt, t, r);
      }
      static $() {
        return ["PluginMinClientVersions|1 cursor 9?|2 sand 9?"];
      }
    }
    class ICt extends $2 {
      constructor(t) {
        super(), this.userId = 0, this.pluginId = a.protoInt64.zero, this.isEnabled = !1, this.createdAt = a.protoInt64.zero, this.updatedAt = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ICt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ICt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ICt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ICt, t, r);
      }
      static $() {
        return ["UserPluginInstall|1 user_id 5|2 plugin_id 3|4 is_enabled 8|6 created_at 3|7 updated_at 3|8 plugin #0|10 pinned_git_ref 9?", kCt];
      }
    }
    class TCt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.pluginId = a.protoInt64.zero, this.isRequired = !1, this.createdAt = a.protoInt64.zero, this.updatedAt = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new TCt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new TCt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new TCt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(TCt, t, r);
      }
      static $() {
        return ["TeamPluginInstall|1 team_id 5|2 plugin_id 3|3 added_by_user_id 5?|4 is_required 8|6 created_at 3|7 updated_at 3|8 plugin #0|10 pinned_git_ref 9?", kCt];
      }
    }
    class xCt extends $2 {
      constructor(t) {
        super(), this.tags = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xCt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xCt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xCt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xCt, t, r);
      }
      static $() {
        return ["ListMarketplacePluginsRequest|1 search 9?|2 tags 9*|3 page_size 5?|4 page_token 9?|5 marketplace_id 3?|6 publisher_id 3?|7 skip_team_admin_filter 8?|8 exclude_cloud_agent_plugins 8?"];
      }
    }
    class ECt extends $2 {
      constructor(t) {
        super(), this.plugins = [], this.hasMore = !1, this.supersededPluginPopularityRanks = {}, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ECt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ECt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ECt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ECt, t, r);
      }
      static $() {
        return ["ListMarketplacePluginsResponse|1 plugins #0*|2 next_page_token 9?|3 has_more 8|4 superseded_plugin_popularity_ranks 9,5", kCt];
      }
    }
    class RCt extends $2 {
      constructor(t) {
        super(), this.publisherId = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new RCt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new RCt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new RCt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(RCt, t, r);
      }
      static $() {
        return ["ListPublisherPublicPluginsRequest|1 publisher_id 3|2 page_size 5?|3 page_token 9?"];
      }
    }
    class CCt extends $2 {
      constructor(t) {
        super(), this.plugins = [], this.hasMore = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new CCt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new CCt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new CCt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(CCt, t, r);
      }
      static $() {
        return ["ListPublisherPublicPluginsResponse|1 plugins #0*|2 next_page_token 9?|3 has_more 8", kCt];
      }
    }
    class UCt extends $2 {
      constructor(t) {
        super(), this.visibility = "", this.links = {}, this.createdAt = "", this.updatedAt = "", this.badges = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new UCt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new UCt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new UCt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(UCt, t, r);
      }
      static $() {
        return ["UserProfile|1 handle 9?|2 visibility 9|3 links 9,9|4 created_at 9|5 updated_at 9|6 display_name 9?|7 avatar_url 9?|8 badges 9*|9 show_private_origin_contributions 8?"];
      }
    }
    class ACt extends $2 {
      constructor(t) {
        super(), this.date = "", this.agentCount = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ACt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ACt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ACt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ACt, t, r);
      }
      static $() {
        return ["PublicProfileDailyAgentCount|1 date 9|2 agent_count 5"];
      }
    }
    class OCt extends $2 {
      constructor(t) {
        super(), this.date = "", this.count = 0, this.value = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new OCt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new OCt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new OCt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(OCt, t, r);
      }
      static $() {
        return ["PublicProfileActivityCount|1 date 9|2 count 5|3 value 3"];
      }
    }
    class NCt extends $2 {
      constructor(t) {
        super(), this.name = "", this.agentRequests = 0, this.vendor = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new NCt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new NCt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new NCt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(NCt, t, r);
      }
      static $() {
        return ["PublicProfileModelUsage|1 name 9|2 agent_requests 5|3 vendor 9"];
      }
    }
    class MCt extends $2 {
      constructor(t) {
        super(), this.date = "", this.tokens = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new MCt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new MCt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new MCt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(MCt, t, r);
      }
      static $() {
        return ["PublicProfileTokensPerDay|1 date 9|2 tokens 3"];
      }
    }
    class $Ct extends $2 {
      constructor(t) {
        super(), this.date = "", this.localCount = 0, this.cloudCount = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $Ct().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $Ct().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $Ct().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($Ct, t, r);
      }
      static $() {
        return ["PublicProfileAgentsPerDay|1 date 9|2 local_count 5|3 cloud_count 5"];
      }
    }
    class DCt extends $2 {
      constructor(t) {
        super(), this.date = "", this.pullRequests = 0, this.reviews = 0, this.commits = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new DCt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new DCt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new DCt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(DCt, t, r);
      }
      static $() {
        return ["PublicProfileOriginContributionsPerDay|1 date 9|2 pull_requests 5|3 reviews 5|4 commits 5"];
      }
    }
    class FCt extends $2 {
      constructor(t) {
        super(), this.days = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new FCt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new FCt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new FCt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(FCt, t, r);
      }
      static $() {
        return ["PublicProfileOriginActivity|1 days #0*", DCt];
      }
    }
    class LCt extends $2 {
      constructor(t) {
        super(), this.mostActiveMonth = "", this.mostActiveDay = "", this.longestStreak = 0, this.currentStreak = 0, this.activeDates = [], this.dailyAgentCounts = [], this.activityCounts = [], this.topModels = [], this.agentsLocal = 0, this.agentsCloud = 0, this.longestAgentSeconds = a.protoInt64.zero, this.tokensOverTime = [], this.agentsOverTime = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new LCt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new LCt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new LCt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(LCt, t, r);
      }
      static $() {
        return ["PublicProfileActivitySummary|1 most_active_month 9|2 most_active_day 9|3 longest_streak 5|4 current_streak 5|5 active_dates 9*|6 daily_agent_counts #0*|7 activity_counts #1*|8 top_models #2*|10 agents_local 5|11 agents_cloud 5|12 longest_agent_seconds 3|13 tokens_over_time #3*|14 agents_over_time #4*|16 origin_activity #5", ACt, OCt, NCt, MCt, $Ct, FCt];
      }
    }
    class GCt extends $2 {
      constructor(t) {
        super(), this.includeActivitySummary = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new GCt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new GCt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new GCt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(GCt, t, r);
      }
      static $() {
        return ["GetUserProfileRequest|1 include_activity_summary 8"];
      }
    }
    class zCt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zCt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zCt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zCt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zCt, t, r);
      }
      static $() {
        return ["GetUserProfileResponse|1 profile #0?|3 activity_summary #1|4 public_visibility_allowed 8?|5 max_visibility 9?", UCt, LCt];
      }
    }
    class KCt extends $2 {
      constructor(t) {
        super(), this.links = {}, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new KCt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new KCt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new KCt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(KCt, t, r);
      }
      static $() {
        return ["UpdateUserProfileRequest|1 visibility 9?|2 links 9,9|3 metadata #0?|4 show_private_origin_contributions 8?", a.Struct];
      }
    }
    class jCt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jCt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jCt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jCt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jCt, t, r);
      }
      static $() {
        return ["UpdateUserProfileResponse|1 profile #0", UCt];
      }
    }
    class VCt extends $2 {
      constructor(t) {
        super(), this.handle = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new VCt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new VCt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new VCt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(VCt, t, r);
      }
      static $() {
        return ["ClaimUserProfileHandleRequest|1 handle 9"];
      }
    }
    class HCt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new HCt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new HCt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new HCt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(HCt, t, r);
      }
      static $() {
        return ["ClaimUserProfileHandleResponse|1 profile #0", UCt];
      }
    }
    class WCt extends $2 {
      constructor(t) {
        super(), this.handle = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new WCt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new WCt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new WCt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(WCt, t, r);
      }
      static $() {
        return ["GetPublicProfileByHandleRequest|1 handle 9"];
      }
    }
    class QCt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new QCt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new QCt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new QCt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(QCt, t, r);
      }
      static $() {
        return ["GetPublicProfileByHandleResponse|1 profile #0|2 activity_summary #1", UCt, LCt];
      }
    }
    class YCt extends $2 {
      constructor(t) {
        super(), this.handle = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new YCt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new YCt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new YCt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(YCt, t, r);
      }
      static $() {
        return ["GetViewableProfileByHandleRequest|1 handle 9"];
      }
    }
    class XCt extends $2 {
      constructor(t) {
        super(), this.viewedAs = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new XCt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new XCt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new XCt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(XCt, t, r);
      }
      static $() {
        return ["GetViewableProfileByHandleResponse|1 profile #0|2 activity_summary #1|3 viewed_as 9", UCt, LCt];
      }
    }
    class ZCt extends $2 {
      constructor(t) {
        super(), this.handle = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ZCt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ZCt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ZCt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ZCt, t, r);
      }
      static $() {
        return ["GetTeamMemberProfileByHandleRequest|1 handle 9"];
      }
    }
    class tUt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new tUt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new tUt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new tUt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(tUt, t, r);
      }
      static $() {
        return ["GetTeamMemberProfileByHandleResponse|1 profile #0|2 activity_summary #1", UCt, LCt];
      }
    }
    class rUt extends $2 {
      constructor(t) {
        super(), this.pluginId = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rUt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rUt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rUt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rUt, t, r);
      }
      static $() {
        return ["GetPluginRequest|1 plugin_id 3"];
      }
    }
    class eUt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new eUt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new eUt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new eUt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(eUt, t, r);
      }
      static $() {
        return ["GetPluginResponse|1 plugin #0", kCt];
      }
    }
    class nUt extends $2 {
      constructor(t) {
        super(), this.name = "", this.content = "", this.environments = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new nUt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new nUt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new nUt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(nUt, t, r);
      }
      static $() {
        return ["TeamSkill|1 name 9|2 description 9?|3 content 9|4 source_path 9?|5 environments 9*"];
      }
    }
    class sUt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new sUt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new sUt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new sUt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(sUt, t, r);
      }
      static $() {
        return ["TeamSubagent"];
      }
    }
    class iUt extends $2 {
      constructor(t) {
        super(), this.name = "", this.displayName = "", this.description = "", this.tags = [], this.inlineRules = [], this.inlineHooks = [], this.inlineCommands = [], this.mcpConfigJson = "", this.inlineSkills = [], this.inlineSubagents = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new iUt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new iUt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new iUt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(iUt, t, r);
      }
      static $() {
        return ["CreatePluginRequest|2 name 9|3 display_name 9|4 description 9|5 tags 9*|6 git_url 9?|7 git_ref 9?|8 repository_url 9?|9 logo_url 9?|16 inline_rules #0*|17 inline_hooks #1*|18 inline_commands #2*|19 mcp_config_json 9|20 variables #3|21 inline_skills #4*|22 inline_subagents #5*|23 marketplace_id 3?|24 team_id 5?", FTt, sxt, fxt, a.Struct, nUt, sUt];
      }
    }
    class oUt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new oUt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new oUt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new oUt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(oUt, t, r);
      }
      static $() {
        return ["CreatePluginResponse|1 plugin #0", kCt];
      }
    }
    class aUt extends $2 {
      constructor(t) {
        super(), this.pluginId = a.protoInt64.zero, this.mcpConfigJson = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new aUt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new aUt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new aUt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(aUt, t, r);
      }
      static $() {
        return ["UpdatePluginMcpConfigRequest|1 plugin_id 3|2 mcp_config_json 9|3 team_id 5?"];
      }
    }
    class uUt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new uUt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new uUt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new uUt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(uUt, t, r);
      }
      static $() {
        return ["UpdatePluginMcpConfigResponse|1 plugin #0", kCt];
      }
    }
    class cUt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.name = "", this.displayName = "", this.description = "", this.pluginTarGz = new Uint8Array(0), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cUt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cUt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cUt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cUt, t, r);
      }
      static $() {
        return ["PublishPluginRequest|1 team_id 5|2 name 9|3 display_name 9|4 description 9|5 plugin_tar_gz 12|6 commit_message 9?"];
      }
    }
    class lUt extends $2 {
      constructor(t) {
        super(), this.pluginId = a.protoInt64.zero, this.marketplaceId = a.protoInt64.zero, this.commitSha = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lUt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lUt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lUt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lUt, t, r);
      }
      static $() {
        return ["PublishPluginResponse|1 plugin_id 3|2 marketplace_id 3|3 commit_sha 9"];
      }
    }
    class mUt extends $2 {
      constructor(t) {
        super(), this.pluginId = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mUt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mUt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mUt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mUt, t, r);
      }
      static $() {
        return ["UnpublishPluginRequest|1 plugin_id 3|2 team_id 5?|3 commit_message 9?"];
      }
    }
    class dUt extends $2 {
      constructor(t) {
        super(), this.commitSha = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dUt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dUt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dUt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dUt, t, r);
      }
      static $() {
        return ["UnpublishPluginResponse|1 commit_sha 9"];
      }
    }
    class fUt extends $2 {
      constructor(t) {
        super(), this.gitUrl = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fUt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fUt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fUt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fUt, t, r);
      }
      static $() {
        return ["ParseGitHubRepoForPluginRequest|1 git_url 9|2 git_ref 9?|3 enforce_auth 8?"];
      }
    }
    class pUt extends $2 {
      constructor(t) {
        super(), this.name = "", this.displayName = "", this.description = "", this.gitPath = "", this.skills = [], this.subagents = [], this.hooks = [], this.rules = [], this.mcpServers = [], this.commands = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pUt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pUt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pUt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pUt, t, r);
      }
      static $() {
        return ["ParsedPluginEntry|1 name 9|2 display_name 9|3 description 9|4 git_path 9|5 skills #0*|6 subagents #1*|7 hooks #2*|8 rules #3*|9 mcp_servers #4*|10 commands #5*|11 logo_url 9?|12 variables #6|13 source_git_url 9?|14 source_git_ref 9?|15 parse_error 9?|16 min_client_versions #7?", JCt, SCt, BCt, qCt, bCt, vCt, a.Struct, PCt];
      }
    }
    class hUt extends $2 {
      constructor(t) {
        super(), this.marketplaceName = "", this.marketplaceDescription = "", this.defaultBranch = "", this.repositoryUrl = "", this.plugins = [], this.commitSha = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hUt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hUt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hUt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hUt, t, r);
      }
      static $() {
        return ["ParseGitHubRepoForPluginsResponse|1 marketplace_name 9|2 marketplace_description 9|3 default_branch 9|4 repository_url 9|5 plugins #0*|6 commit_sha 9", pUt];
      }
    }
    class gUt extends $2 {
      constructor(t) {
        super(), this.gitUrl = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gUt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gUt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gUt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gUt, t, r);
      }
      static $() {
        return ["ParsePluginPublisherRepoInternalRequest|1 git_url 9|2 git_ref 9?|3 release_tag 9?|4 release_asset 9?"];
      }
    }
    class _Ut extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _Ut().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _Ut().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _Ut().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_Ut, t, r);
      }
      static $() {
        return ["ParsePluginPublisherRepoInternalResponse|1 parsed_repo #0|2 release_repo 9?|3 release_asset 9?|4 release_tag 9?", hUt];
      }
    }
    class yUt extends $2 {
      constructor(t) {
        super(), this.type = "", this.added = [], this.removed = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new yUt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new yUt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new yUt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(yUt, t, r);
      }
      static $() {
        return ["ReindexComponentDiff|1 type 9|2 added 9*|3 removed 9*"];
      }
    }
    class wUt extends $2 {
      constructor(t) {
        super(), this.name = "", this.displayName = "", this.status = "", this.componentChanges = [], this.metadataChanges = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wUt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wUt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wUt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wUt, t, r);
      }
      static $() {
        return ["ReindexPluginDiff|1 name 9|2 display_name 9|3 status 9|4 component_changes #0*|5 metadata_changes 9*", yUt];
      }
    }
    class JUt extends $2 {
      constructor(t) {
        super(), this.newPlugins = 0, this.removedPlugins = 0, this.updatedPlugins = 0, this.unchangedPlugins = 0, this.totalNewComponents = 0, this.totalRemovedComponents = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new JUt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new JUt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new JUt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(JUt, t, r);
      }
      static $() {
        return ["ReindexSummary|1 new_plugins 5|2 removed_plugins 5|3 updated_plugins 5|4 unchanged_plugins 5|5 total_new_components 5|6 total_removed_components 5"];
      }
    }