class lw extends R {
        constructor(e) {
          super(), this.id = 0, this.pattern = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new lw().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new lw().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new lw().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(lw, e, t);
        }
        static $() {
          return ["GetTeamReposResponse.Pattern|1 id 5|2 pattern 9"];
        }
      }
      class uw extends R {
        constructor(e) {
          super(), this.teamId = 0, this.repoUrl = "", this.repoType = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new uw().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new uw().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new uw().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(uw, e, t);
        }
        static $() {
          return ["CreateTeamRepoRequest|1 team_id 5|2 repo_url 9|3 repo_type 9"];
        }
      }
      class dw extends R {
        constructor(e) {
          super(), this.repoId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new dw().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new dw().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new dw().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(dw, e, t);
        }
        static $() {
          return ["CreateTeamRepoResponse|1 repo_id 5"];
        }
      }
      class pw extends R {
        constructor(e) {
          super(), this.teamId = 0, this.repoId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new pw().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new pw().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new pw().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(pw, e, t);
        }
        static $() {
          return ["DeleteTeamRepoRequest|1 team_id 5|2 repo_id 5"];
        }
      }
      class mw extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new mw().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new mw().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new mw().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(mw, e, t);
        }
        static $() {
          return ["DeleteTeamRepoResponse"];
        }
      }
      class hw extends R {
        constructor(e) {
          super(), this.teamId = 0, this.repoId = 0, this.pattern = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new hw().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new hw().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new hw().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(hw, e, t);
        }
        static $() {
          return ["AddRepoPatternRequest|1 team_id 5|2 repo_id 5|3 pattern 9"];
        }
      }
      class fw extends R {
        constructor(e) {
          super(), this.patternId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new fw().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new fw().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new fw().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(fw, e, t);
        }
        static $() {
          return ["AddRepoPatternResponse|1 pattern_id 5"];
        }
      }
      class gw extends R {
        constructor(e) {
          super(), this.teamId = 0, this.repoId = 0, this.patternId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new gw().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new gw().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new gw().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(gw, e, t);
        }
        static $() {
          return ["RemoveRepoPatternRequest|1 team_id 5|2 repo_id 5|3 pattern_id 5"];
        }
      }
      class yw extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new yw().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new yw().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new yw().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(yw, e, t);
        }
        static $() {
          return ["RemoveRepoPatternResponse"];
        }
      }
      class ww extends R {
        constructor(e) {
          super(), this.id = n.protoInt64.zero, this.teamId = 0, this.teamName = "", this.gitOrgOwner = "", this.gitProvider = Ke.UNSPECIFIED, this.createdAt = n.protoInt64.zero, this.updatedAt = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ww().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ww().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ww().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ww, e, t);
        }
        static $() {
          return ["ProtectedGitScope|1 id 3|2 team_id 5|3 team_name 9|4 git_org_owner 9|5 git_provider #0|6 git_enterprise_uuid 9?|7 created_at 3|8 updated_at 3", Ke];
        }
      }
      class vw extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new vw().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new vw().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new vw().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(vw, e, t);
        }
        static $() {
          return ["GetProtectedGitScopesRequest|1 team_id 5"];
        }
      }
      class _w extends R {
        constructor(e) {
          super(), this.scopes = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _w().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _w().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _w().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_w, e, t);
        }
        static $() {
          return ["GetProtectedGitScopesResponse|1 scopes #0*", ww];
        }
      }
      class bw extends R {
        constructor(e) {
          super(), this.teamId = 0, this.repoUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new bw().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new bw().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new bw().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(bw, e, t);
        }
        static $() {
          return ["CreateProtectedGitScopeRequest|1 team_id 5|2 repo_url 9"];
        }
      }
      class Sw extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Sw().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Sw().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Sw().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Sw, e, t);
        }
        static $() {
          return ["CreateProtectedGitScopeResponse|1 scope #0", ww];
        }
      }
      class kw extends R {
        constructor(e) {
          super(), this.teamId = 0, this.scopeId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new kw().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new kw().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new kw().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(kw, e, t);
        }
        static $() {
          return ["DeleteProtectedGitScopeRequest|1 team_id 5|2 scope_id 3"];
        }
      }
      class xw extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xw().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xw().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xw().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xw, e, t);
        }
        static $() {
          return ["DeleteProtectedGitScopeResponse"];
        }
      }
      class Ew extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ew().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ew().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ew().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ew, e, t);
        }
        static $() {
          return ["GetTeamAdminSettingsRequest|1 team_id 5?"];
        }
      }
      class Iw extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Iw().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Iw().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Iw().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Iw, e, t);
        }
        static $() {
          return ["GetTeamOriginDisabledRequest|1 team_id 5?"];
        }
      }
      class Tw extends R {
        constructor(e) {
          super(), this.originDisabled = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Tw().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Tw().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Tw().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Tw, e, t);
        }
        static $() {
          return ["GetTeamOriginDisabledResponse|1 origin_disabled 8"];
        }
      }
      class Cw extends R {
        constructor(e) {
          super(), this.rules = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Cw().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Cw().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Cw().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Cw, e, t);
        }
        static $() {
          return ["AdminCommandDenylist|1 rules 9*"];
        }
      }
      class Pw extends R {
        constructor(e) {
          super(), this.enabled = !1, this.allowed = [], this.blocked = [], this.disableMcpAutoRun = !1, this.deleteFileProtection = !1, this.enableRunEverything = !1, this.mcpToolAllowlist = [], this.browserProtection = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Pw().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Pw().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Pw().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Pw, e, t);
        }
        static $() {
          return ["AutoRunControls|1 enabled 8|2 allowed 9*|3 blocked 9*|4 disable_mcp_auto_run 8|5 delete_file_protection 8|6 enable_run_everything 8|7 mcp_tool_allowlist 9*|8 sandboxing_controls #0|9 browser_protection 8|10 enable_smart_auto 8?|11 enable_allowlist_mode 8?|12 admin_command_denylist #1|13 admin_command_denylist_replaces_team 8?", Zw, Cw];
        }
      }
      class Aw extends R {
        constructor(e) {
          super(), this.allowInstructions = [], this.blockInstructions = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Aw().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Aw().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Aw().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Aw, e, t);
        }
        static $() {
          return ["AutoReviewInstructions|1 allow_instructions 9*|2 block_instructions 9*"];
        }
      }
      class Rw extends R {
        constructor(e) {
          super(), this.hierarchicalEnabled = !1, this.ignoreSymlinks = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Rw().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Rw().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Rw().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Rw, e, t);
        }
        static $() {
          return ["CursorIgnoreControls|1 hierarchical_enabled 8|2 ignore_symlinks 8"];
        }
      }
      class Mw extends R {
        constructor(e) {
          super(), this.networkAllowlist = [], this.toolAllowlist = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Mw().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Mw().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Mw().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Mw, e, t);
        }
        static $() {
          return ["AllowedMCPServer|1 command 9?|2 server_url 9?|3 name 9?|4 network_allowlist 9*|5 tool_allowlist 9*|6 network_mode 9?|7 tool_allowlist_mode 9?|8 builtin_server 9?|9 is_derived 8?"];
        }
      }
      class Jw extends R {
        constructor(e) {
          super(), this.allowedMcpServers = [], this.deniedMcpServers = [], this.builtinMcpServers = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Jw().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Jw().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Jw().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Jw, e, t);
        }
        static $() {
          return ["AllowedMCPConfiguration|1 disable_all 8?|2 allowed_mcp_servers #0*|3 require_mcp_servers_in_team_network_allowlist 8?|4 allow_user_override_mcp_servers 8?|10 denied_mcp_servers #0*|11 enable_cursor_cloud_mcp 8?|12 builtin_mcp_servers #0*", Mw];
        }
      }
      class Ow extends R {
        constructor(e) {
          super(), this.mode = Ve.UNSPECIFIED, this.allowedPluginIds = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ow().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ow().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ow().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ow, e, t);
        }
        static $() {
          return ["FirstPartyPluginConfiguration|1 mode #0|2 allowed_plugin_ids 9*", Ve];
        }
      }
      class Bw extends R {
        constructor(e) {
          super(), this.prReviewOpenDestination = Qe.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Bw().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Bw().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Bw().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Bw, e, t);
        }
        static $() {
          return ["PullRequestPreferences|1 pr_review_open_destination #0", Qe];
        }
      }
      class Dw extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Dw().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Dw().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Dw().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Dw, e, t);
        }
        static $() {
          return ["GetRepoSourcePreferenceRequest|1 team_id 5?"];
        }
      }
      class qw extends R {
        constructor(e) {
          super(), this.userPreference = nt.UNSPECIFIED, this.teamPreference = nt.UNSPECIFIED, this.effectivePreference = nt.UNSPECIFIED, this.canConfigure = !1, this.originReposEnabled = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new qw().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new qw().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new qw().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(qw, e, t);
        }
        static $() {
          return ["GetRepoSourcePreferenceResponse|1 user_preference #0|2 team_preference #0|3 effective_preference #0|4 can_configure 8|5 origin_repos_enabled 8", nt];
        }
      }
      class Nw extends R {
        constructor(e) {
          super(), this.preference = nt.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Nw().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Nw().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Nw().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Nw, e, t);
        }
        static $() {
          return ["UpdateUserRepoSourcePreferenceRequest|1 preference #0", nt];
        }
      }
      class Fw extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Fw().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Fw().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Fw().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Fw, e, t);
        }
        static $() {
          return ["UpdateUserRepoSourcePreferenceResponse"];
        }
      }
      class Uw extends R {
        constructor(e) {
          super(), this.teamId = 0, this.preference = nt.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Uw().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Uw().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Uw().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Uw, e, t);
        }
        static $() {
          return ["UpdateTeamRepoSourcePreferenceRequest|1 team_id 5|2 preference #0", nt];
        }
      }
      class Lw extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Lw().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Lw().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Lw().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Lw, e, t);
        }
        static $() {
          return ["UpdateTeamRepoSourcePreferenceResponse"];
        }
      }
      class $w extends R {
        constructor(e) {
          super(), this.repoUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $w().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $w().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $w().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($w, e, t);
        }
        static $() {
          return ["ResolvePrCreationForgeRequest|1 repo_url 9|2 team_id 5?"];
        }
      }
      class jw extends R {
        constructor(e) {
          super(), this.forge = Gw.UNSPECIFIED, this.repoUrl = "", this.switched = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new jw().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new jw().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new jw().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(jw, e, t);
        }
        static $() {
          return ["ResolvePrCreationForgeResponse|1 forge #0|2 repo_url 9|3 switched 8", Gw];
        }
      }
      var Gw = (0, i.QT)(n.proto3, A, "ResolvePrCreationForgeResponse.PrCreationForge", [[0, "UNSPECIFIED"], [1, "GITHUB"], [2, "ORIGIN"]], 1);
      class zw extends R {
        constructor(e) {
          super(), this.allowlist = [], this.allowlistConfig = Jt.UNSPECIFIED, this.teamFollowupEnabled = !1, this.autoCreatePr = Ye.UNSPECIFIED, this.prReviewOpenDestination = Qe.UNSPECIFIED, this.githubArtifactPosting = Ze.UNSPECIFIED, this.egressProtectionMode = tt.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new zw().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new zw().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new zw().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(zw, e, t);
        }
        static $() {
          return ["BackgroundAgentSettings|1 allowlist 9*|2 allowlist_config #0|3 team_followup_enabled 8|4 auto_create_pr #1|5 pr_review_open_destination #2|6 require_private_workers 8?|7 github_artifact_posting #3|8 team_followup_enabled_v2 #4?|9 enable_long_running_agent_mode 8?|10 egress_protection_mode #5|11 lock_egress_protection_mode 8?|12 enable_cloud_agent_testing 8?|13 restrict_team_secrets_to_admins 8?|14 enable_automations 8?|15 allow_vm_sharing 8?|16 allow_private_workers 8?|17 public_artifact_sharing #6?|18 ci_failure_followup_enabled 8?|19 data_retention #7|20 restrict_team_environment_writes_to_admins 8?|21 allow_remote_control 8?|22 allow_private_worker_github_token_mint 8?|23 allow_private_worker_secret_sync 8?|24 disable_cloud_agents_in_sand 8?|25 automation_default_visibility #8?|26 auto_allow_project_placements 8?", Jt, Ye, Qe, Ze, rt, tt, et, Ww, st];
        }
      }
      class Ww extends R {
        constructor(e) {
          super(), this.kind = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ww().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ww().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ww().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ww, e, t);
        }
        static $() {
          return ["DataRetentionPolicy|1 indefinite #0 kind|2 limited #1 kind", Hw, Kw];
        }
      }
      class Hw extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Hw().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Hw().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Hw().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Hw, e, t);
        }
        static $() {
          return ["DataRetentionPolicy.Indefinite"];
        }
      }
      class Kw extends R {
        constructor(e) {
          super(), this.hours = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Kw().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Kw().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Kw().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Kw, e, t);
        }
        static $() {
          return ["DataRetentionPolicy.Limited|1 hours 13"];
        }
      }
      class Vw extends R {
        constructor(e) {
          super(), this.allowlist = [], this.allowlistConfig = Jt.UNSPECIFIED, this.disableHeadless = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Vw().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Vw().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Vw().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Vw, e, t);
        }
        static $() {
          return ["CliSettings|1 allowlist 9*|2 allowlist_config #0|3 disable_headless 8", Jt];
        }
      }
      class Yw extends R {
        constructor(e) {
          super(), this.allowlist = [], this.allowlistConfig = Jt.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Yw().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Yw().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Yw().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Yw, e, t);
        }
        static $() {
          return ["BrowserAccessControl|1 allowlist 9*|2 allowlist_config #0", Jt];
        }
      }
      class Qw extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Qw().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Qw().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Qw().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Qw, e, t);
        }
        static $() {
          return ["BrowserSettings|1 access_control #0", Yw];
        }
      }
      class Xw extends R {
        constructor(e) {
          super(), this.enabled = !1, this.allowedTools = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Xw().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Xw().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Xw().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Xw, e, t);
        }
        static $() {
          return ["MCPControls|1 enabled 8|2 allowed_tools 9*"];
        }
      }
      class Zw extends R {
        constructor(e) {
          super(), this.sandboxing = ot.UNSPECIFIED, this.sandboxNetworking = it.UNSPECIFIED, this.sandboxGit = at.UNSPECIFIED, this.sandboxReadBoundary = ct.UNSPECIFIED, this.sandboxReadAllowlistPaths = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Zw().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Zw().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Zw().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Zw, e, t);
        }
        static $() {
          return ["AutoRunSandboxingControls|1 sandboxing #0|2 sandbox_networking #1|3 sandbox_git #2|4 sandbox_read_boundary #3|5 sandbox_read_allowlist_paths 9*|6 allow_user_override_sandbox_read_allowlist 8?", ot, it, at, ct];
        }
      }
      class ev extends R {
        constructor(e) {
          super(), this.enabled = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ev().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ev().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ev().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ev, e, t);
        }
        static $() {
          return ["PromptDeeplinkControls|1 enabled 8"];
        }
      }
      class tv extends R {
        constructor(e) {
          super(), this.enabled = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new tv().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new tv().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new tv().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(tv, e, t);
        }
        static $() {
          return ["CommandDeeplinkControls|1 enabled 8"];
        }
      }
      class rv extends R {
        constructor(e) {
          super(), this.enabled = !1, this.allowPublicDeeplinks = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new rv().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new rv().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new rv().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(rv, e, t);
        }
        static $() {
          return ["DeeplinkControls|1 enabled 8|2 allow_public_deeplinks 8"];
        }
      }
      class nv extends R {
        constructor(e) {
          super(), this.hidden = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new nv().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new nv().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new nv().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(nv, e, t);
        }
        static $() {
          return ["GithubIntegrationSettings|1 hidden 8"];
        }
      }
      class sv extends R {
        constructor(e) {
          super(), this.hidden = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new sv().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new sv().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new sv().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(sv, e, t);
        }
        static $() {
          return ["GitlabIntegrationSettings|1 hidden 8"];
        }
      }
      class ov extends R {
        constructor(e) {
          super(), this.hidden = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ov().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ov().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ov().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ov, e, t);
        }
        static $() {
          return ["BitbucketIntegrationSettings|1 hidden 8"];
        }
      }
      class iv extends R {
        constructor(e) {
          super(), this.hidden = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new iv().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new iv().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new iv().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(iv, e, t);
        }
        static $() {
          return ["SlackIntegrationSettings|1 hidden 8"];
        }
      }
      class av extends R {
        constructor(e) {
          super(), this.hidden = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new av().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new av().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new av().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(av, e, t);
        }
        static $() {
          return ["LinearIntegrationSettings|1 hidden 8"];
        }
      }
      class cv extends R {
        constructor(e) {
          super(), this.hidden = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new cv().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new cv().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new cv().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(cv, e, t);
        }
        static $() {
          return ["JiraIntegrationSettings|1 hidden 8"];
        }
      }
      class lv extends R {
        constructor(e) {
          super(), this.enabled = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new lv().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new lv().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new lv().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(lv, e, t);
        }
        static $() {
          return ["WorkspaceTrustControls|1 enabled 8"];
        }
      }
      class uv extends R {
        constructor(e) {
          super(), this.enabled = !1, this.allowedVisibilities = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new uv().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new uv().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new uv().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(uv, e, t);
        }
        static $() {
          return ["SharedConversationSettings|1 enabled 8|2 allowed_visibilities #0*|3 allow_public_indexing 8?", xr];
        }
      }