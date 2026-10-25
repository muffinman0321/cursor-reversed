PQe = g({
    "unify_waitlist_pb.js"() {
      "use strict";

      p(), U();
    }
  }),
  Hw,
  cf,
  uO,
  mO,
  pO,
  qw,
  jpe,
  Hpe,
  qpe,
  Kpe,
  zpe,
  Ype,
  Jpe,
  Xpe,
  hO,
  Qpe,
  Zpe,
  ehe,
  the,
  nhe,
  Kw = g({
    "dashboard_pb.js"() {
      "use strict";

      p(), U(), Vg(), tz(), JP(), XP(), Hg(), bz(), lr(), CXe(), IXe(), Eu(), AXe(), of(), Gw(), PQe(), Hw = c.makeEnum("aiserver.v1.BackgroundComposerSecretLevel", [{
        no: 0,
        name: "BACKGROUND_COMPOSER_SECRET_LEVEL_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "BACKGROUND_COMPOSER_SECRET_LEVEL_ENVIRONMENT_VARIABLE",
        localName: "ENVIRONMENT_VARIABLE"
      }, {
        no: 2,
        name: "BACKGROUND_COMPOSER_SECRET_LEVEL_INJECTED_SECRET",
        localName: "INJECTED_SECRET"
      }, {
        no: 3,
        name: "BACKGROUND_COMPOSER_SECRET_LEVEL_BUILD_SECRET",
        localName: "BUILD_SECRET"
      }]), cf = c.makeEnum("aiserver.v1.McpServedBy", [{
        no: 0,
        name: "MCP_SERVED_BY_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "MCP_SERVED_BY_CURSOR",
        localName: "CURSOR"
      }, {
        no: 2,
        name: "MCP_SERVED_BY_GROK",
        localName: "GROK"
      }]), uO = c.makeEnum("aiserver.v1.PrReviewOpenDestinationMode", [{
        no: 0,
        name: "PR_REVIEW_OPEN_DESTINATION_MODE_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "PR_REVIEW_OPEN_DESTINATION_MODE_GITHUB",
        localName: "GITHUB"
      }, {
        no: 2,
        name: "PR_REVIEW_OPEN_DESTINATION_MODE_GRAPHITE",
        localName: "GRAPHITE"
      }, {
        no: 3,
        name: "PR_REVIEW_OPEN_DESTINATION_MODE_REVIEW_CURSOR",
        localName: "REVIEW_CURSOR"
      }]), mO = c.makeEnum("aiserver.v1.PrReviewOpenSurfaceMode", [{
        no: 0,
        name: "PR_REVIEW_OPEN_SURFACE_MODE_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "PR_REVIEW_OPEN_SURFACE_MODE_IN_APP",
        localName: "IN_APP"
      }, {
        no: 2,
        name: "PR_REVIEW_OPEN_SURFACE_MODE_EXTERNAL_BROWSER",
        localName: "EXTERNAL_BROWSER"
      }]), pO = c.makeEnum("aiserver.v1.GithubArtifactPostingMode", [{
        no: 0,
        name: "GITHUB_ARTIFACT_POSTING_MODE_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "GITHUB_ARTIFACT_POSTING_MODE_POST_ARTIFACT",
        localName: "POST_ARTIFACT"
      }, {
        no: 2,
        name: "GITHUB_ARTIFACT_POSTING_MODE_LINK_ONLY",
        localName: "LINK_ONLY"
      }]), qw = c.makeEnum("aiserver.v1.CloudAgentEgressProtectionMode", [{
        no: 0,
        name: "CLOUD_AGENT_EGRESS_PROTECTION_MODE_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "CLOUD_AGENT_EGRESS_PROTECTION_MODE_ALLOW_ALL",
        localName: "ALLOW_ALL"
      }, {
        no: 2,
        name: "CLOUD_AGENT_EGRESS_PROTECTION_MODE_DEFAULT_WITH_NETWORK_SETTINGS",
        localName: "DEFAULT_WITH_NETWORK_SETTINGS"
      }, {
        no: 3,
        name: "CLOUD_AGENT_EGRESS_PROTECTION_MODE_NETWORK_SETTINGS_ONLY",
        localName: "NETWORK_SETTINGS_ONLY"
      }, {
        no: 4,
        name: "CLOUD_AGENT_EGRESS_PROTECTION_MODE_PARENT_PLUS_NETWORK_SETTINGS",
        localName: "PARENT_PLUS_NETWORK_SETTINGS"
      }]), jpe = c.makeEnum("aiserver.v1.AllowlistConfig", [{
        no: 0,
        name: "ALLOWLIST_CONFIG_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "ALLOWLIST_CONFIG_ALLOWLIST",
        localName: "ALLOWLIST"
      }, {
        no: 2,
        name: "ALLOWLIST_CONFIG_BLOCKLIST",
        localName: "BLOCKLIST"
      }]), Hpe = c.makeEnum("aiserver.v1.BugbotAutofixMode", [{
        no: 0,
        name: "BUGBOT_AUTOFIX_MODE_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "BUGBOT_AUTOFIX_MODE_OFF",
        localName: "OFF"
      }, {
        no: 2,
        name: "BUGBOT_AUTOFIX_MODE_MANUAL",
        localName: "MANUAL"
      }, {
        no: 3,
        name: "BUGBOT_AUTOFIX_MODE_AUTO_PR",
        localName: "AUTO_PR"
      }, {
        no: 4,
        name: "BUGBOT_AUTOFIX_MODE_AUTO_MERGE",
        localName: "AUTO_MERGE"
      }]), qpe = c.makeMessageType("aiserver.v1.GetGithubInstallationsRequest", () => [{
        no: 2,
        name: "include_team_owned_repos",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 3,
        name: "ghe_application",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "search",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 5,
        name: "team_id",
        kind: "scalar",
        T: 5,
        opt: !0
      }]), Kpe = c.makeMessageType("aiserver.v1.BugbotAutofixCapabilities", () => [{
        no: 1,
        name: "direct_push",
        kind: "scalar",
        T: 8
      }, {
        no: 2,
        name: "side_branch_delivery",
        kind: "scalar",
        T: 8
      }]), zpe = c.makeMessageType("aiserver.v1.BugbotSettingsCapabilities", () => [{
        no: 1,
        name: "auto_enable_new_repos",
        kind: "scalar",
        T: 8
      }, {
        no: 2,
        name: "learned_rules",
        kind: "scalar",
        T: 8
      }]), Ype = c.makeMessageType("aiserver.v1.BugbotSetupAction", () => [{
        no: 1,
        name: "label",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "url",
        kind: "scalar",
        T: 9
      }]), Jpe = c.makeMessageType("aiserver.v1.BugbotSetupActionRequired", () => [{
        no: 1,
        name: "title",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "description",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "action",
        kind: "message",
        T: Ype,
        opt: !0
      }, {
        no: 4,
        name: "reason",
        kind: "scalar",
        T: 9
      }]), Xpe = c.makeMessageType("aiserver.v1.GetGithubInstallationsResponse", () => [{
        no: 1,
        name: "installations",
        kind: "message",
        T: Qpe,
        repeated: !0
      }, {
        no: 2,
        name: "github_connected",
        kind: "scalar",
        T: 8
      }, {
        no: 3,
        name: "team_has_bugbot_repos",
        kind: "scalar",
        T: 8
      }, {
        no: 4,
        name: "github_usernames",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 5,
        name: "ghe_hostname",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 6,
        name: "ghe_app_slug",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 7,
        name: "sso_required_orgs",
        kind: "scalar",
        T: 3,
        repeated: !0
      }, {
        no: 8,
        name: "sso_required_org_display_names",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 9,
        name: "github_app_slug",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 10,
        name: "repo_picker_search_debounce_ms",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 11,
        name: "reconnect_reason",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 12,
        name: "ghe_app_html_url",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), hO = c.makeMessageType("aiserver.v1.GetGithubInstallationsResponse.Repository", () => [{
        no: 1,
        name: "installation_id",
        kind: "scalar",
        T: 3
      }, {
        no: 2,
        name: "repo_node_id",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "owner",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "name",
        kind: "scalar",
        T: 9
      }, {
        no: 5,
        name: "html_url",
        kind: "scalar",
        T: 9
      }, {
        no: 6,
        name: "settings",
        kind: "message",
        T: ehe
      }, {
        no: 7,
        name: "archived",
        kind: "scalar",
        T: 8
      }, {
        no: 8,
        name: "bugbot_enabled_by_team_name",
        kind: "scalar",
        T: 9,
        opt: !0
      }], {
        localName: "GetGithubInstallationsResponse_Repository"
      }), Qpe = c.makeMessageType("aiserver.v1.GetGithubInstallationsResponse.Installation", () => [{
        no: 1,
        name: "installation_id",
        kind: "scalar",
        T: 3
      }, {
        no: 2,
        name: "repos",
        kind: "message",
        T: hO,
        repeated: !0
      }, {
        no: 3,
        name: "settings",
        kind: "message",
        T: Zpe
      }, {
        no: 4,
        name: "can_modify",
        kind: "scalar",
        T: 8
      }, {
        no: 5,
        name: "has_more_repos",
        kind: "scalar",
        T: 8
      }, {
        no: 6,
        name: "total_pages",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 7,
        name: "access_error",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 9,
        name: "needs_team_scope",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 10,
        name: "can_modify_installation_settings",
        kind: "scalar",
        T: 8
      }, {
        no: 11,
        name: "account_login",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 12,
        name: "autofix_capabilities",
        kind: "message",
        T: Kpe,
        opt: !0
      }, {
        no: 13,
        name: "team_owned",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 14,
        name: "settings_capabilities",
        kind: "message",
        T: zpe,
        opt: !0
      }, {
        no: 15,
        name: "azure_devops_managed",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 16,
        name: "setup_action_required",
        kind: "message",
        T: Jpe,
        opt: !0
      }, {
        no: 17,
        name: "can_share_with_other_teams",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 18,
        name: "owner_team_id",
        kind: "scalar",
        T: 3,
        opt: !0
      }, {
        no: 19,
        name: "owner_team_name",
        kind: "scalar",
        T: 9,
        opt: !0
      }], {
        localName: "GetGithubInstallationsResponse_Installation"
      }), Zpe = c.makeMessageType("aiserver.v1.InstallationSettings", () => [{
        no: 1,
        name: "allowlist",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 2,
        name: "allowlist_config",
        kind: "enum",
        T: c.getEnumType(jpe)
      }, {
        no: 3,
        name: "run_only_once",
        kind: "scalar",
        T: 8
      }, {
        no: 4,
        name: "suppress_no_bugs_comments",
        kind: "scalar",
        T: 8
      }, {
        no: 5,
        name: "disable_inline_reviews",
        kind: "scalar",
        T: 8
      }, {
        no: 6,
        name: "auto_enable_new_repos",
        kind: "scalar",
        T: 8
      }, {
        no: 7,
        name: "is_pr_summary_enabled",
        kind: "scalar",
        T: 8
      }, {
        no: 8,
        name: "pr_summary_use_comment",
        kind: "scalar",
        T: 8
      }, {
        no: 9,
        name: "is_learning_enabled",
        kind: "scalar",
        T: 8
      }, {
        no: 10,
        name: "bugbot_autofix_mode",
        kind: "enum",
        T: c.getEnumType(Hpe)
      }, {
        no: 11,
        name: "enable_draft",
        kind: "scalar",
        T: 8
      }, {
        no: 12,
        name: "fail_github_action_on_bugbot_findings",
        kind: "scalar",
        T: 8
      }, {
        no: 13,
        name: "bugbot_autofix_severity_filter",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 14,
        name: "is_pr_risk_score_enabled",
        kind: "scalar",
        T: 8,
        opt: !0
      }]), ehe = c.makeMessageType("aiserver.v1.RepoSettings", () => [{
        no: 1,
        name: "bug_bot_enabled",
        kind: "scalar",
        T: 8
      }, {
        no: 2,
        name: "bug_bot_manual_only",
        kind: "scalar",
        T: 8
      }, {
        no: 3,
        name: "bug_bot_learning_enabled",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 4,
        name: "bug_bot_learning_inherit_installation_default",
        kind: "scalar",
        T: 8,
        opt: !0
      }]), the = c.makeMessageType("aiserver.v1.FetchAllInstallationReposRequest", () => [{
        no: 1,
        name: "installation_id",
        kind: "scalar",
        T: 3
      }, {
        no: 2,
        name: "total_pages",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 4,
        name: "include_all_team_owned_repos",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 5,
        name: "ghe_application",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 6,
        name: "skip_cache",
        kind: "scalar",
        T: 8,
        opt: !0
      }]), nhe = c.makeMessageType("aiserver.v1.FetchAllInstallationReposResponse", () => [{
        no: 1,
        name: "repos",
        kind: "message",
        T: hO,
        repeated: !0
      }, {
        no: 2,
        name: "access_error",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 3,
        name: "has_more_repos",
        kind: "scalar",
        T: 8
      }]);
    }
  }),
  rhe,
  al,
  she,
  ihe,
  ahe,
  ohe,
  che,
  lhe,
  lf,
  dhe,
  zw,
  uhe,
  mhe,
  phe,
  hhe,
  ghe,
  fhe,
  _he,
  vhe,
  The,
  khe,
  She,
  yhe,
  whe,
  Ehe,
  bhe,
  Rhe,
  Che,
  Ihe,
  gO,
  fO,
  Ahe,
  Mhe,
  Phe,
  Nhe,
  Dhe,
  Ohe,
  Lhe,
  Uhe,
  xhe,
  Fhe,
  Whe,
  Bhe,
  Ghe,
  Vhe,
  $he,
  jhe,
  _O,
  Hhe,
  qhe,
  Khe,
  zhe,
  Yhe,
  Jhe,
  Xhe,
  Qhe,
  Zhe