class mN extends R {
        constructor(e) {
          super(), this.name = "", this.environments = [], this.disabledEnvironments = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new mN().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new mN().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new mN().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(mN, e, t);
        }
        static $() {
          return ["SkillDescriptor|1 name 9|2 description 9?|3 source_path 9?|4 source_url 9?|5 environments 9*|6 disabled_environments 9*|7 custom_mode #0?|8 display_name 9?|9 icon 9?|10 color 9?|11 content 9?", C.o7L];
        }
      }
      class hN extends R {
        constructor(e) {
          super(), this.name = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new hN().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new hN().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new hN().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(hN, e, t);
        }
        static $() {
          return ["SubagentDescriptor|1 name 9|2 description 9?|3 source_path 9?|4 source_url 9?"];
        }
      }
      class fN extends R {
        constructor(e) {
          super(), this.name = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new fN().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new fN().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new fN().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(fN, e, t);
        }
        static $() {
          return ["HookDescriptor|1 name 9|2 description 9?|3 source_path 9?|4 source_url 9?"];
        }
      }
      class gN extends R {
        constructor(e) {
          super(), this.name = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new gN().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new gN().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new gN().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(gN, e, t);
        }
        static $() {
          return ["RuleDescriptor|1 name 9|2 description 9?|3 source_path 9?|4 source_url 9?"];
        }
      }
      class yN extends R {
        constructor(e) {
          super(), this.name = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new yN().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new yN().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new yN().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(yN, e, t);
        }
        static $() {
          return ["McpDescriptor|1 name 9|2 description 9?|3 source_path 9?|4 source_url 9?"];
        }
      }
      class wN extends R {
        constructor(e) {
          super(), this.name = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new wN().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new wN().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new wN().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(wN, e, t);
        }
        static $() {
          return ["CommandDescriptor|1 name 9|2 description 9?|3 source_path 9?|4 source_url 9?"];
        }
      }
      class vN extends R {
        constructor(e) {
          super(), this.id = n.protoInt64.zero, this.name = "", this.displayName = "", this.description = "", this.status = Or.UNSPECIFIED, this.tags = [], this.isPublished = !1, this.createdAt = n.protoInt64.zero, this.updatedAt = n.protoInt64.zero, this.isDeprecated = !1, this.gitUrl = "", this.fullRef = "", this.skills = [], this.subagents = [], this.hooks = [], this.rules = [], this.mcpServers = [], this.commands = [], this.curatedCategoryKeys = [], this.lifecycleState = Br.UNSPECIFIED, this.publishedByUser = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new vN().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new vN().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new vN().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(vN, e, t);
        }
        static $() {
          return ["Plugin|1 id 3|2 name 9|3 display_name 9|4 description 9|6 status #0|8 repository_url 9?|9 tags 9*|10 logo_url 9?|11 primary_color 9?|12 is_published 8|13 created_at 3|14 updated_at 3|16 publisher_id 3?|17 publisher #1?|18 is_deprecated 8|19 deprecation_message 9?|20 deprecated_at 3?|21 replaced_by_plugin_id 3?|22 marketplace_id 3?|23 marketplace #2?|24 git_url 9|25 git_ref 9?|26 git_path 9?|27 full_ref 9|28 skills #3*|29 subagents #4*|30 hooks #5*|31 rules #6*|32 mcp_servers #7*|33 commands #8*|34 release_repo 9?|35 release_asset 9?|36 release_tag 9?|37 curated_category_keys 9*|38 variables #9|39 team_marketplace_install_mode #10?|40 team_marketplace_configured_variables #9|41 lifecycle_state #11|42 min_client_versions #12?|43 published_by_user 8|44 popularity_rank 5?", Or, uN, pN, mN, hN, fN, gN, yN, wN, n.Struct, $r, Br, _N];
        }
      }
      class _N extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _N().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _N().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _N().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_N, e, t);
        }
        static $() {
          return ["PluginMinClientVersions|1 cursor 9?|2 sand 9?"];
        }
      }
      class bN extends R {
        constructor(e) {
          super(), this.userId = 0, this.pluginId = n.protoInt64.zero, this.isEnabled = !1, this.createdAt = n.protoInt64.zero, this.updatedAt = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new bN().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new bN().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new bN().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(bN, e, t);
        }
        static $() {
          return ["UserPluginInstall|1 user_id 5|2 plugin_id 3|4 is_enabled 8|6 created_at 3|7 updated_at 3|8 plugin #0|10 pinned_git_ref 9?", vN];
        }
      }
      class SN extends R {
        constructor(e) {
          super(), this.teamId = 0, this.pluginId = n.protoInt64.zero, this.isRequired = !1, this.createdAt = n.protoInt64.zero, this.updatedAt = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new SN().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new SN().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new SN().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(SN, e, t);
        }
        static $() {
          return ["TeamPluginInstall|1 team_id 5|2 plugin_id 3|3 added_by_user_id 5?|4 is_required 8|6 created_at 3|7 updated_at 3|8 plugin #0|10 pinned_git_ref 9?", vN];
        }
      }
      class kN extends R {
        constructor(e) {
          super(), this.tags = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new kN().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new kN().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new kN().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(kN, e, t);
        }
        static $() {
          return ["ListMarketplacePluginsRequest|1 search 9?|2 tags 9*|3 page_size 5?|4 page_token 9?|5 marketplace_id 3?|6 publisher_id 3?|7 skip_team_admin_filter 8?|8 exclude_cloud_agent_plugins 8?"];
        }
      }
      class xN extends R {
        constructor(e) {
          super(), this.plugins = [], this.hasMore = !1, this.supersededPluginPopularityRanks = {}, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xN().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xN().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xN().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xN, e, t);
        }
        static $() {
          return ["ListMarketplacePluginsResponse|1 plugins #0*|2 next_page_token 9?|3 has_more 8|4 superseded_plugin_popularity_ranks 9,5", vN];
        }
      }
      class EN extends R {
        constructor(e) {
          super(), this.publisherId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new EN().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new EN().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new EN().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(EN, e, t);
        }
        static $() {
          return ["ListPublisherPublicPluginsRequest|1 publisher_id 3|2 page_size 5?|3 page_token 9?"];
        }
      }
      class IN extends R {
        constructor(e) {
          super(), this.plugins = [], this.hasMore = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new IN().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new IN().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new IN().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(IN, e, t);
        }
        static $() {
          return ["ListPublisherPublicPluginsResponse|1 plugins #0*|2 next_page_token 9?|3 has_more 8", vN];
        }
      }
      class TN extends R {
        constructor(e) {
          super(), this.visibility = "", this.links = {}, this.createdAt = "", this.updatedAt = "", this.badges = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new TN().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new TN().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new TN().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(TN, e, t);
        }
        static $() {
          return ["UserProfile|1 handle 9?|2 visibility 9|3 links 9,9|4 created_at 9|5 updated_at 9|6 display_name 9?|7 avatar_url 9?|8 badges 9*|9 show_private_origin_contributions 8?"];
        }
      }
      class CN extends R {
        constructor(e) {
          super(), this.date = "", this.agentCount = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new CN().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new CN().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new CN().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(CN, e, t);
        }
        static $() {
          return ["PublicProfileDailyAgentCount|1 date 9|2 agent_count 5"];
        }
      }
      class PN extends R {
        constructor(e) {
          super(), this.date = "", this.count = 0, this.value = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new PN().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new PN().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new PN().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(PN, e, t);
        }
        static $() {
          return ["PublicProfileActivityCount|1 date 9|2 count 5|3 value 3"];
        }
      }
      class AN extends R {
        constructor(e) {
          super(), this.name = "", this.agentRequests = 0, this.vendor = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new AN().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new AN().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new AN().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(AN, e, t);
        }
        static $() {
          return ["PublicProfileModelUsage|1 name 9|2 agent_requests 5|3 vendor 9"];
        }
      }
      class RN extends R {
        constructor(e) {
          super(), this.date = "", this.tokens = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new RN().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new RN().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new RN().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(RN, e, t);
        }
        static $() {
          return ["PublicProfileTokensPerDay|1 date 9|2 tokens 3"];
        }
      }
      class MN extends R {
        constructor(e) {
          super(), this.date = "", this.localCount = 0, this.cloudCount = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new MN().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new MN().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new MN().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(MN, e, t);
        }
        static $() {
          return ["PublicProfileAgentsPerDay|1 date 9|2 local_count 5|3 cloud_count 5"];
        }
      }
      class JN extends R {
        constructor(e) {
          super(), this.date = "", this.pullRequests = 0, this.reviews = 0, this.commits = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new JN().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new JN().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new JN().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(JN, e, t);
        }
        static $() {
          return ["PublicProfileOriginContributionsPerDay|1 date 9|2 pull_requests 5|3 reviews 5|4 commits 5"];
        }
      }
      class ON extends R {
        constructor(e) {
          super(), this.days = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ON().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ON().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ON().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ON, e, t);
        }
        static $() {
          return ["PublicProfileOriginActivity|1 days #0*", JN];
        }
      }
      class BN extends R {
        constructor(e) {
          super(), this.mostActiveMonth = "", this.mostActiveDay = "", this.longestStreak = 0, this.currentStreak = 0, this.activeDates = [], this.dailyAgentCounts = [], this.activityCounts = [], this.topModels = [], this.agentsLocal = 0, this.agentsCloud = 0, this.longestAgentSeconds = n.protoInt64.zero, this.tokensOverTime = [], this.agentsOverTime = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new BN().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new BN().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new BN().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(BN, e, t);
        }
        static $() {
          return ["PublicProfileActivitySummary|1 most_active_month 9|2 most_active_day 9|3 longest_streak 5|4 current_streak 5|5 active_dates 9*|6 daily_agent_counts #0*|7 activity_counts #1*|8 top_models #2*|10 agents_local 5|11 agents_cloud 5|12 longest_agent_seconds 3|13 tokens_over_time #3*|14 agents_over_time #4*|16 origin_activity #5", CN, PN, AN, RN, MN, ON];
        }
      }
      class DN extends R {
        constructor(e) {
          super(), this.includeActivitySummary = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new DN().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new DN().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new DN().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(DN, e, t);
        }
        static $() {
          return ["GetUserProfileRequest|1 include_activity_summary 8"];
        }
      }
      class qN extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new qN().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new qN().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new qN().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(qN, e, t);
        }
        static $() {
          return ["GetUserProfileResponse|1 profile #0?|3 activity_summary #1|4 public_visibility_allowed 8?|5 max_visibility 9?", TN, BN];
        }
      }
      class NN extends R {
        constructor(e) {
          super(), this.links = {}, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new NN().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new NN().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new NN().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(NN, e, t);
        }
        static $() {
          return ["UpdateUserProfileRequest|1 visibility 9?|2 links 9,9|3 metadata #0?|4 show_private_origin_contributions 8?", n.Struct];
        }
      }
      class FN extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new FN().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new FN().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new FN().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(FN, e, t);
        }
        static $() {
          return ["UpdateUserProfileResponse|1 profile #0", TN];
        }
      }
      class UN extends R {
        constructor(e) {
          super(), this.handle = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new UN().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new UN().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new UN().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(UN, e, t);
        }
        static $() {
          return ["ClaimUserProfileHandleRequest|1 handle 9"];
        }
      }
      class LN extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new LN().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new LN().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new LN().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(LN, e, t);
        }
        static $() {
          return ["ClaimUserProfileHandleResponse|1 profile #0", TN];
        }
      }
      class $N extends R {
        constructor(e) {
          super(), this.handle = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $N().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $N().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $N().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($N, e, t);
        }
        static $() {
          return ["GetPublicProfileByHandleRequest|1 handle 9"];
        }
      }
      class jN extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new jN().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new jN().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new jN().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(jN, e, t);
        }
        static $() {
          return ["GetPublicProfileByHandleResponse|1 profile #0|2 activity_summary #1", TN, BN];
        }
      }
      class GN extends R {
        constructor(e) {
          super(), this.handle = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new GN().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new GN().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new GN().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(GN, e, t);
        }
        static $() {
          return ["GetViewableProfileByHandleRequest|1 handle 9"];
        }
      }
      class zN extends R {
        constructor(e) {
          super(), this.viewedAs = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new zN().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new zN().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new zN().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(zN, e, t);
        }
        static $() {
          return ["GetViewableProfileByHandleResponse|1 profile #0|2 activity_summary #1|3 viewed_as 9", TN, BN];
        }
      }
      class WN extends R {
        constructor(e) {
          super(), this.handle = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new WN().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new WN().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new WN().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(WN, e, t);
        }
        static $() {
          return ["GetTeamMemberProfileByHandleRequest|1 handle 9"];
        }
      }
      class HN extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new HN().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new HN().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new HN().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(HN, e, t);
        }
        static $() {
          return ["GetTeamMemberProfileByHandleResponse|1 profile #0|2 activity_summary #1", TN, BN];
        }
      }
      class KN extends R {
        constructor(e) {
          super(), this.pluginId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new KN().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new KN().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new KN().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(KN, e, t);
        }
        static $() {
          return ["GetPluginRequest|1 plugin_id 3"];
        }
      }
      class VN extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new VN().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new VN().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new VN().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(VN, e, t);
        }
        static $() {
          return ["GetPluginResponse|1 plugin #0", vN];
        }
      }
      class YN extends R {
        constructor(e) {
          super(), this.name = "", this.content = "", this.environments = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new YN().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new YN().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new YN().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(YN, e, t);
        }
        static $() {
          return ["TeamSkill|1 name 9|2 description 9?|3 content 9|4 source_path 9?|5 environments 9*"];
        }
      }
      class QN extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new QN().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new QN().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new QN().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(QN, e, t);
        }
        static $() {
          return ["TeamSubagent"];
        }
      }
      class XN extends R {
        constructor(e) {
          super(), this.name = "", this.displayName = "", this.description = "", this.tags = [], this.inlineRules = [], this.inlineHooks = [], this.inlineCommands = [], this.mcpConfigJson = "", this.inlineSkills = [], this.inlineSubagents = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new XN().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new XN().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new XN().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(XN, e, t);
        }
        static $() {
          return ["CreatePluginRequest|2 name 9|3 display_name 9|4 description 9|5 tags 9*|6 git_url 9?|7 git_ref 9?|8 repository_url 9?|9 logo_url 9?|16 inline_rules #0*|17 inline_hooks #1*|18 inline_commands #2*|19 mcp_config_json 9|20 variables #3|21 inline_skills #4*|22 inline_subagents #5*|23 marketplace_id 3?|24 team_id 5?", OO, QO, iB, n.Struct, YN, QN];
        }
      }
      class ZN extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ZN().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ZN().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ZN().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ZN, e, t);
        }
        static $() {
          return ["CreatePluginResponse|1 plugin #0", vN];
        }
      }
      class eF extends R {
        constructor(e) {
          super(), this.pluginId = n.protoInt64.zero, this.mcpConfigJson = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new eF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new eF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new eF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(eF, e, t);
        }
        static $() {
          return ["UpdatePluginMcpConfigRequest|1 plugin_id 3|2 mcp_config_json 9|3 team_id 5?"];
        }
      }
      class tF extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new tF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new tF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new tF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(tF, e, t);
        }
        static $() {
          return ["UpdatePluginMcpConfigResponse|1 plugin #0", vN];
        }
      }
      class rF extends R {
        constructor(e) {
          super(), this.teamId = 0, this.name = "", this.displayName = "", this.description = "", this.pluginTarGz = new Uint8Array(0), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new rF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new rF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new rF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(rF, e, t);
        }
        static $() {
          return ["PublishPluginRequest|1 team_id 5|2 name 9|3 display_name 9|4 description 9|5 plugin_tar_gz 12|6 commit_message 9?"];
        }
      }
      class nF extends R {
        constructor(e) {
          super(), this.pluginId = n.protoInt64.zero, this.marketplaceId = n.protoInt64.zero, this.commitSha = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new nF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new nF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new nF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(nF, e, t);
        }
        static $() {
          return ["PublishPluginResponse|1 plugin_id 3|2 marketplace_id 3|3 commit_sha 9"];
        }
      }
      class sF extends R {
        constructor(e) {
          super(), this.pluginId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new sF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new sF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new sF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(sF, e, t);
        }
        static $() {
          return ["UnpublishPluginRequest|1 plugin_id 3|2 team_id 5?|3 commit_message 9?"];
        }
      }
      class oF extends R {
        constructor(e) {
          super(), this.commitSha = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new oF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new oF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new oF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(oF, e, t);
        }
        static $() {
          return ["UnpublishPluginResponse|1 commit_sha 9"];
        }
      }
      class iF extends R {
        constructor(e) {
          super(), this.gitUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new iF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new iF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new iF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(iF, e, t);
        }
        static $() {
          return ["ParseGitHubRepoForPluginRequest|1 git_url 9|2 git_ref 9?|3 enforce_auth 8?"];
        }
      }
      class aF extends R {
        constructor(e) {
          super(), this.name = "", this.displayName = "", this.description = "", this.gitPath = "", this.skills = [], this.subagents = [], this.hooks = [], this.rules = [], this.mcpServers = [], this.commands = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new aF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new aF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new aF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(aF, e, t);
        }
        static $() {
          return ["ParsedPluginEntry|1 name 9|2 display_name 9|3 description 9|4 git_path 9|5 skills #0*|6 subagents #1*|7 hooks #2*|8 rules #3*|9 mcp_servers #4*|10 commands #5*|11 logo_url 9?|12 variables #6|13 source_git_url 9?|14 source_git_ref 9?|15 parse_error 9?|16 min_client_versions #7?", mN, hN, fN, gN, yN, wN, n.Struct, _N];
        }
      }
      class cF extends R {
        constructor(e) {
          super(), this.marketplaceName = "", this.marketplaceDescription = "", this.defaultBranch = "", this.repositoryUrl = "", this.plugins = [], this.commitSha = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new cF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new cF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new cF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(cF, e, t);
        }
        static $() {
          return ["ParseGitHubRepoForPluginsResponse|1 marketplace_name 9|2 marketplace_description 9|3 default_branch 9|4 repository_url 9|5 plugins #0*|6 commit_sha 9", aF];
        }
      }
      class lF extends R {
        constructor(e) {
          super(), this.gitUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new lF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new lF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new lF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(lF, e, t);
        }
        static $() {
          return ["ParsePluginPublisherRepoInternalRequest|1 git_url 9|2 git_ref 9?|3 release_tag 9?|4 release_asset 9?"];
        }
      }
      class uF extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new uF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new uF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new uF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(uF, e, t);
        }
        static $() {
          return ["ParsePluginPublisherRepoInternalResponse|1 parsed_repo #0|2 release_repo 9?|3 release_asset 9?|4 release_tag 9?", cF];
        }
      }