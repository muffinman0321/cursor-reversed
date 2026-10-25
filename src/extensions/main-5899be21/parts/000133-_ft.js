class _ft extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.repoUrl = "", this.repoType = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _ft().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _ft().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _ft().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_ft, t, r);
      }
      static $() {
        return ["CreateTeamRepoRequest|1 team_id 5|2 repo_url 9|3 repo_type 9"];
      }
    }
    class yft extends $2 {
      constructor(t) {
        super(), this.repoId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new yft().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new yft().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new yft().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(yft, t, r);
      }
      static $() {
        return ["CreateTeamRepoResponse|1 repo_id 5"];
      }
    }
    class wft extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.repoId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wft().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wft().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wft().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wft, t, r);
      }
      static $() {
        return ["DeleteTeamRepoRequest|1 team_id 5|2 repo_id 5"];
      }
    }
    class Jft extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Jft().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Jft().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Jft().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Jft, t, r);
      }
      static $() {
        return ["DeleteTeamRepoResponse"];
      }
    }
    class Sft extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.repoId = 0, this.pattern = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Sft().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Sft().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Sft().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Sft, t, r);
      }
      static $() {
        return ["AddRepoPatternRequest|1 team_id 5|2 repo_id 5|3 pattern 9"];
      }
    }
    class Bft extends $2 {
      constructor(t) {
        super(), this.patternId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Bft().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Bft().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Bft().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Bft, t, r);
      }
      static $() {
        return ["AddRepoPatternResponse|1 pattern_id 5"];
      }
    }
    class qft extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.repoId = 0, this.patternId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qft().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qft().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qft().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qft, t, r);
      }
      static $() {
        return ["RemoveRepoPatternRequest|1 team_id 5|2 repo_id 5|3 pattern_id 5"];
      }
    }
    class bft extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bft().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bft().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bft().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bft, t, r);
      }
      static $() {
        return ["RemoveRepoPatternResponse"];
      }
    }
    class vft extends $2 {
      constructor(t) {
        super(), this.id = a.protoInt64.zero, this.teamId = 0, this.teamName = "", this.gitOrgOwner = "", this.gitProvider = e4.UNSPECIFIED, this.createdAt = a.protoInt64.zero, this.updatedAt = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vft().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vft().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vft().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vft, t, r);
      }
      static $() {
        return ["ProtectedGitScope|1 id 3|2 team_id 5|3 team_name 9|4 git_org_owner 9|5 git_provider #0|6 git_enterprise_uuid 9?|7 created_at 3|8 updated_at 3", e4];
      }
    }
    class kft extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new kft().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new kft().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new kft().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(kft, t, r);
      }
      static $() {
        return ["GetProtectedGitScopesRequest|1 team_id 5"];
      }
    }
    class Pft extends $2 {
      constructor(t) {
        super(), this.scopes = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Pft().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Pft().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Pft().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Pft, t, r);
      }
      static $() {
        return ["GetProtectedGitScopesResponse|1 scopes #0*", vft];
      }
    }
    class Ift extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.repoUrl = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ift().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ift().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ift().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ift, t, r);
      }
      static $() {
        return ["CreateProtectedGitScopeRequest|1 team_id 5|2 repo_url 9"];
      }
    }
    class Tft extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Tft().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Tft().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Tft().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Tft, t, r);
      }
      static $() {
        return ["CreateProtectedGitScopeResponse|1 scope #0", vft];
      }
    }
    class xft extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.scopeId = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xft().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xft().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xft().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xft, t, r);
      }
      static $() {
        return ["DeleteProtectedGitScopeRequest|1 team_id 5|2 scope_id 3"];
      }
    }
    class Eft extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Eft().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Eft().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Eft().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Eft, t, r);
      }
      static $() {
        return ["DeleteProtectedGitScopeResponse"];
      }
    }
    class Rft extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Rft().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Rft().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Rft().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Rft, t, r);
      }
      static $() {
        return ["GetTeamAdminSettingsRequest|1 team_id 5?"];
      }
    }
    class Cft extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Cft().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Cft().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Cft().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Cft, t, r);
      }
      static $() {
        return ["GetTeamOriginDisabledRequest|1 team_id 5?"];
      }
    }
    class Uft extends $2 {
      constructor(t) {
        super(), this.originDisabled = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Uft().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Uft().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Uft().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Uft, t, r);
      }
      static $() {
        return ["GetTeamOriginDisabledResponse|1 origin_disabled 8"];
      }
    }
    class Aft extends $2 {
      constructor(t) {
        super(), this.rules = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Aft().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Aft().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Aft().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Aft, t, r);
      }
      static $() {
        return ["AdminCommandDenylist|1 rules 9*"];
      }
    }
    class Oft extends $2 {
      constructor(t) {
        super(), this.enabled = !1, this.allowed = [], this.blocked = [], this.disableMcpAutoRun = !1, this.deleteFileProtection = !1, this.enableRunEverything = !1, this.mcpToolAllowlist = [], this.browserProtection = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Oft().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Oft().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Oft().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Oft, t, r);
      }
      static $() {
        return ["AutoRunControls|1 enabled 8|2 allowed 9*|3 blocked 9*|4 disable_mcp_auto_run 8|5 delete_file_protection 8|6 enable_run_everything 8|7 mcp_tool_allowlist 9*|8 sandboxing_controls #0|9 browser_protection 8|10 enable_smart_auto 8?|11 enable_allowlist_mode 8?|12 admin_command_denylist #1|13 admin_command_denylist_replaces_team 8?", opt, Aft];
      }
    }
    class Nft extends $2 {
      constructor(t) {
        super(), this.allowInstructions = [], this.blockInstructions = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Nft().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Nft().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Nft().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Nft, t, r);
      }
      static $() {
        return ["AutoReviewInstructions|1 allow_instructions 9*|2 block_instructions 9*"];
      }
    }
    class Mft extends $2 {
      constructor(t) {
        super(), this.hierarchicalEnabled = !1, this.ignoreSymlinks = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Mft().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Mft().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Mft().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Mft, t, r);
      }
      static $() {
        return ["CursorIgnoreControls|1 hierarchical_enabled 8|2 ignore_symlinks 8"];
      }
    }
    class $ft extends $2 {
      constructor(t) {
        super(), this.networkAllowlist = [], this.toolAllowlist = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $ft().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $ft().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $ft().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($ft, t, r);
      }
      static $() {
        return ["AllowedMCPServer|1 command 9?|2 server_url 9?|3 name 9?|4 network_allowlist 9*|5 tool_allowlist 9*|6 network_mode 9?|7 tool_allowlist_mode 9?|8 builtin_server 9?|9 is_derived 8?"];
      }
    }
    class Dft extends $2 {
      constructor(t) {
        super(), this.allowedMcpServers = [], this.deniedMcpServers = [], this.builtinMcpServers = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Dft().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Dft().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Dft().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Dft, t, r);
      }
      static $() {
        return ["AllowedMCPConfiguration|1 disable_all 8?|2 allowed_mcp_servers #0*|3 require_mcp_servers_in_team_network_allowlist 8?|4 allow_user_override_mcp_servers 8?|10 denied_mcp_servers #0*|11 enable_cursor_cloud_mcp 8?|12 builtin_mcp_servers #0*", $ft];
      }
    }
    class Fft extends $2 {
      constructor(t) {
        super(), this.mode = n4.UNSPECIFIED, this.allowedPluginIds = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Fft().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Fft().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Fft().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Fft, t, r);
      }
      static $() {
        return ["FirstPartyPluginConfiguration|1 mode #0|2 allowed_plugin_ids 9*", n4];
      }
    }
    class Lft extends $2 {
      constructor(t) {
        super(), this.prReviewOpenDestination = i4.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Lft().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Lft().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Lft().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Lft, t, r);
      }
      static $() {
        return ["PullRequestPreferences|1 pr_review_open_destination #0", i4];
      }
    }
    class Gft extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Gft().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Gft().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Gft().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Gft, t, r);
      }
      static $() {
        return ["GetRepoSourcePreferenceRequest|1 team_id 5?"];
      }
    }
    class zft extends $2 {
      constructor(t) {
        super(), this.userPreference = m4.UNSPECIFIED, this.teamPreference = m4.UNSPECIFIED, this.effectivePreference = m4.UNSPECIFIED, this.canConfigure = !1, this.originReposEnabled = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zft().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zft().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zft().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zft, t, r);
      }
      static $() {
        return ["GetRepoSourcePreferenceResponse|1 user_preference #0|2 team_preference #0|3 effective_preference #0|4 can_configure 8|5 origin_repos_enabled 8", m4];
      }
    }
    class Kft extends $2 {
      constructor(t) {
        super(), this.preference = m4.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Kft().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Kft().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Kft().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Kft, t, r);
      }
      static $() {
        return ["UpdateUserRepoSourcePreferenceRequest|1 preference #0", m4];
      }
    }
    class jft extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jft().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jft().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jft().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jft, t, r);
      }
      static $() {
        return ["UpdateUserRepoSourcePreferenceResponse"];
      }
    }
    class Vft extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.preference = m4.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Vft().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Vft().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Vft().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Vft, t, r);
      }
      static $() {
        return ["UpdateTeamRepoSourcePreferenceRequest|1 team_id 5|2 preference #0", m4];
      }
    }
    class Hft extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Hft().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Hft().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Hft().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Hft, t, r);
      }
      static $() {
        return ["UpdateTeamRepoSourcePreferenceResponse"];
      }
    }
    class Wft extends $2 {
      constructor(t) {
        super(), this.repoUrl = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Wft().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Wft().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Wft().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Wft, t, r);
      }
      static $() {
        return ["ResolvePrCreationForgeRequest|1 repo_url 9|2 team_id 5?"];
      }
    }
    class Qft extends $2 {
      constructor(t) {
        super(), this.forge = Yft.UNSPECIFIED, this.repoUrl = "", this.switched = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Qft().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Qft().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Qft().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Qft, t, r);
      }
      static $() {
        return ["ResolvePrCreationForgeResponse|1 forge #0|2 repo_url 9|3 switched 8", Yft];
      }
    }
    var Yft = (0, u.QT)(a.proto3, M2, "ResolvePrCreationForgeResponse.PrCreationForge", [[0, "UNSPECIFIED"], [1, "GITHUB"], [2, "ORIGIN"]], 1);
    class Xft extends $2 {
      constructor(t) {
        super(), this.allowlist = [], this.allowlistConfig = F4.UNSPECIFIED, this.teamFollowupEnabled = !1, this.autoCreatePr = s4.UNSPECIFIED, this.prReviewOpenDestination = i4.UNSPECIFIED, this.githubArtifactPosting = a4.UNSPECIFIED, this.egressProtectionMode = c4.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Xft().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Xft().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Xft().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Xft, t, r);
      }
      static $() {
        return ["BackgroundAgentSettings|1 allowlist 9*|2 allowlist_config #0|3 team_followup_enabled 8|4 auto_create_pr #1|5 pr_review_open_destination #2|6 require_private_workers 8?|7 github_artifact_posting #3|8 team_followup_enabled_v2 #4?|9 enable_long_running_agent_mode 8?|10 egress_protection_mode #5|11 lock_egress_protection_mode 8?|12 enable_cloud_agent_testing 8?|13 restrict_team_secrets_to_admins 8?|14 enable_automations 8?|15 allow_vm_sharing 8?|16 allow_private_workers 8?|17 public_artifact_sharing #6?|18 ci_failure_followup_enabled 8?|19 data_retention #7|20 restrict_team_environment_writes_to_admins 8?|21 allow_remote_control 8?|22 allow_private_worker_github_token_mint 8?|23 allow_private_worker_secret_sync 8?|24 disable_cloud_agents_in_sand 8?|25 automation_default_visibility #8?|26 auto_allow_project_placements 8?", F4, s4, i4, a4, l4, c4, u4, Zft, d4];
      }
    }
    class Zft extends $2 {
      constructor(t) {
        super(), this.kind = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Zft().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Zft().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Zft().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Zft, t, r);
      }
      static $() {
        return ["DataRetentionPolicy|1 indefinite #0 kind|2 limited #1 kind", tpt, rpt];
      }
    }
    class tpt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new tpt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new tpt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new tpt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(tpt, t, r);
      }
      static $() {
        return ["DataRetentionPolicy.Indefinite"];
      }
    }
    class rpt extends $2 {
      constructor(t) {
        super(), this.hours = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rpt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rpt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rpt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rpt, t, r);
      }
      static $() {
        return ["DataRetentionPolicy.Limited|1 hours 13"];
      }
    }
    class ept extends $2 {
      constructor(t) {
        super(), this.allowlist = [], this.allowlistConfig = F4.UNSPECIFIED, this.disableHeadless = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ept().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ept().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ept().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ept, t, r);
      }
      static $() {
        return ["CliSettings|1 allowlist 9*|2 allowlist_config #0|3 disable_headless 8", F4];
      }
    }
    class npt extends $2 {
      constructor(t) {
        super(), this.allowlist = [], this.allowlistConfig = F4.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new npt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new npt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new npt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(npt, t, r);
      }
      static $() {
        return ["BrowserAccessControl|1 allowlist 9*|2 allowlist_config #0", F4];
      }
    }
    class spt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new spt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new spt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new spt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(spt, t, r);
      }
      static $() {
        return ["BrowserSettings|1 access_control #0", npt];
      }
    }
    class ipt extends $2 {
      constructor(t) {
        super(), this.enabled = !1, this.allowedTools = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ipt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ipt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ipt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ipt, t, r);
      }
      static $() {
        return ["MCPControls|1 enabled 8|2 allowed_tools 9*"];
      }
    }
    class opt extends $2 {
      constructor(t) {
        super(), this.sandboxing = f4.UNSPECIFIED, this.sandboxNetworking = p4.UNSPECIFIED, this.sandboxGit = h4.UNSPECIFIED, this.sandboxReadBoundary = g4.UNSPECIFIED, this.sandboxReadAllowlistPaths = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new opt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new opt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new opt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(opt, t, r);
      }
      static $() {
        return ["AutoRunSandboxingControls|1 sandboxing #0|2 sandbox_networking #1|3 sandbox_git #2|4 sandbox_read_boundary #3|5 sandbox_read_allowlist_paths 9*|6 allow_user_override_sandbox_read_allowlist 8?", f4, p4, h4, g4];
      }
    }
    class apt extends $2 {
      constructor(t) {
        super(), this.enabled = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new apt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new apt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new apt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(apt, t, r);
      }
      static $() {
        return ["PromptDeeplinkControls|1 enabled 8"];
      }
    }
    class upt extends $2 {
      constructor(t) {
        super(), this.enabled = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new upt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new upt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new upt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(upt, t, r);
      }
      static $() {
        return ["CommandDeeplinkControls|1 enabled 8"];
      }
    }
    class cpt extends $2 {
      constructor(t) {
        super(), this.enabled = !1, this.allowPublicDeeplinks = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cpt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cpt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cpt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cpt, t, r);
      }
      static $() {
        return ["DeeplinkControls|1 enabled 8|2 allow_public_deeplinks 8"];
      }
    }
    class lpt extends $2 {
      constructor(t) {
        super(), this.hidden = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lpt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lpt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lpt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lpt, t, r);
      }
      static $() {
        return ["GithubIntegrationSettings|1 hidden 8"];
      }
    }
    class mpt extends $2 {
      constructor(t) {
        super(), this.hidden = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mpt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mpt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mpt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mpt, t, r);
      }
      static $() {
        return ["GitlabIntegrationSettings|1 hidden 8"];
      }
    }
    class dpt extends $2 {
      constructor(t) {
        super(), this.hidden = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dpt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dpt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dpt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dpt, t, r);
      }
      static $() {
        return ["BitbucketIntegrationSettings|1 hidden 8"];
      }
    }
    class fpt extends $2 {
      constructor(t) {
        super(), this.hidden = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fpt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fpt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fpt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fpt, t, r);
      }
      static $() {
        return ["SlackIntegrationSettings|1 hidden 8"];
      }
    }
    class ppt extends $2 {
      constructor(t) {
        super(), this.hidden = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ppt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ppt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ppt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ppt, t, r);
      }
      static $() {
        return ["LinearIntegrationSettings|1 hidden 8"];
      }
    }
    class hpt extends $2 {
      constructor(t) {
        super(), this.hidden = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hpt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hpt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hpt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hpt, t, r);
      }
      static $() {
        return ["JiraIntegrationSettings|1 hidden 8"];
      }
    }
    class gpt extends $2 {
      constructor(t) {
        super(), this.enabled = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gpt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gpt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gpt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gpt, t, r);
      }
      static $() {
        return ["WorkspaceTrustControls|1 enabled 8"];
      }
    }
    class _pt extends $2 {
      constructor(t) {
        super(), this.enabled = !1, this.allowedVisibilities = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _pt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _pt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _pt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_pt, t, r);
      }
      static $() {
        return ["SharedConversationSettings|1 enabled 8|2 allowed_visibilities #0*|3 allow_public_indexing 8?", R8];
      }
    }
    class ypt extends $2 {
      constructor(t) {
        super(), this.enabled = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ypt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ypt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ypt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ypt, t, r);
      }
      static $() {
        return ["SharedCanvasSettings|1 enabled 8"];
      }
    }
    class wpt extends $2 {
      constructor(t) {
        super(), this.publicVisibilityAllowed = !1, this.policy = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wpt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wpt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wpt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wpt, t, r);
      }
      static $() {
        return ["PublicProfileSettings|1 public_visibility_allowed 8|2 policy 9"];
      }
    }
    class Jpt extends $2 {
      constructor(t) {
        super(), this.enabled = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Jpt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Jpt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Jpt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Jpt, t, r);
      }
      static $() {
        return ["CursorBlameSettings|1 enabled 8"];
      }
    }
    class Spt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Spt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Spt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Spt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Spt, t, r);
      }
      static $() {
        return ["ProjectsSettings|1 enabled 8?"];
      }
    }