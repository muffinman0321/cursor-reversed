var Tll,
  tgs,
  Ivt,
  ngs,
  igs,
  YXe,
  wEi,
  Ell,
  Ill,
  xll,
  rgs,
  All,
  Rll,
  eQg,
  tQg,
  sgs,
  ogs,
  Mll,
  nQg,
  Dll,
  ags,
  Pll,
  Lll,
  Nll,
  cgs,
  Oll,
  A6e,
  Fll,
  Bll,
  CEi,
  Ull,
  TEi,
  $ll,
  iQg,
  Hll,
  Wll,
  rQg,
  Gll,
  sQg,
  oQg = W({
    "mcp.ts"() {
      "use strict";

      I(), Tll = "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022", tgs = "cursor/requiresConfirmation", Ivt = {
        identifier: "cursor-origin",
        serverUrl: "https://api.origin.cursor.com/mcp"
      }, ngs = "https://grok.com/connectors-oauth-exchange-code/", igs = "https://x.com/i/connectors/oauth_callback", YXe = {
        provider: "google-workspace",
        clientRegistration: "static",
        unauthenticatedConnect: !0,
        rejectsCustomSchemeRedirects: !0,
        authorizationParams: {
          access_type: "offline",
          prompt: "select_account consent"
        }
      }, wEi = {
        provider: "x-money",
        clientRegistration: "static",
        rejectsCustomSchemeRedirects: !0,
        unauthenticatedConnect: !1,
        backendOnlyTokenExchange: !0,
        registeredAppRedirectUris: [ngs, igs]
      }, Ell = {
        provider: "hubspot",
        clientRegistration: "static",
        rejectsCustomSchemeRedirects: !0,
        unauthenticatedConnect: !1,
        backendOnlyTokenExchange: !0
      }, Ill = "cursor.hostedMcpRouting.reportState", xll = "api.cursor.com", rgs = "x-cursor-auth", All = {
        notConnected: "scm_not_connected",
        tokenUnavailable: "scm_token_unavailable",
        tokenRejected: "scm_token_rejected",
        repoNotAccessible: "scm_repo_not_accessible",
        orgBlocked: "scm_org_blocked"
      }, Rll = {
        originNotEnabled: "origin_not_enabled",
        teamDisabled: "team_disabled",
        admissionRejected: "admission_rejected"
      }, eQg = new Set(Object.values(All)), tQg = new Set(Object.values(Rll)), sgs = {
        provider: "grok-connectors",
        clientRegistration: "static",
        rejectsCustomSchemeRedirects: !0,
        unauthenticatedConnect: !1,
        scopes: ["grok-plugins:access", "offline_access"]
      }, ogs = new Map([["gmailmcp.googleapis.com", {
        ...YXe,
        scopes: ["https://www.googleapis.com/auth/gmail.readonly", "https://www.googleapis.com/auth/gmail.compose", "https://www.googleapis.com/auth/gmail.modify"]
      }], ["drivemcp.googleapis.com", {
        ...YXe,
        scopes: ["https://www.googleapis.com/auth/drive.readonly", "https://www.googleapis.com/auth/drive.file"]
      }], ["calendarmcp.googleapis.com", {
        ...YXe,
        scopes: ["https://www.googleapis.com/auth/calendar.events", "https://www.googleapis.com/auth/calendar.calendarlist.readonly", "https://www.googleapis.com/auth/calendar.events.readonly", "https://www.googleapis.com/auth/calendar.events.freebusy"]
      }], ["docsmcp.googleapis.com", {
        ...YXe,
        scopes: ["https://www.googleapis.com/auth/documents"]
      }], ["sheetsmcp.googleapis.com", {
        ...YXe,
        scopes: ["https://www.googleapis.com/auth/spreadsheets"]
      }], ["slidesmcp.googleapis.com", {
        ...YXe,
        scopes: ["https://www.googleapis.com/auth/presentations"]
      }], ["bigquery.googleapis.com", {
        ...YXe,
        scopes: ["https://www.googleapis.com/auth/bigquery"]
      }], ["api.x.com", {
        provider: "x",
        clientRegistration: "static",
        unauthenticatedConnect: !1,
        rejectsCustomSchemeRedirects: !1,
        scopes: ["tweet.read", "users.read", "follows.read", "space.read", "mute.read", "like.read", "list.read", "list.write", "block.read", "block.write", "bookmark.read", "bookmark.write", "dm.read", "dm.write", "developer.billing.write", "developer.write", "offline.access"],
        pinsScopesOverConfiguredScopes: !0
      }], ["mcp.money-dev.x.com", wEi], ["mcp.money-staging.x.com", wEi], ["mcp.money.x.com", wEi], ["connectors-gateway.grok.gcp.mouseion.dev", sgs], ["connectors-gateway.grok.com", sgs], ["mcp.hubspot.com", Ell], ["setup.shopify.com", {
        provider: "shopify",
        clientRegistration: "static",
        unauthenticatedConnect: !0,
        rejectsCustomSchemeRedirects: !1
      }]]), Mll = "https://gtm-api.corp.anysphere.co", nQg = new URL(Mll), Dll = new Set([...ogs].filter(([, e]) => e.provider === "google-workspace").map(([e]) => e)), ags = "anysphere.cursor-mcp", Pll = "/oauth/callback", Lll = "/oauth/return", Nll = `cursor://${ags}${Lll}`, cgs = "https://www.cursor.com/agents/mcp/oauth/callback", Oll = "grokbot://mcp/oauth/callback", A6e = "http://localhost:8787/callback", Fll = "gb", Bll = "gw", CEi = "gd", Ull = "xa", TEi = ".t", $ll = [18787, 28787, 31787], iQg = `${TEi}${CEi}`, Hll = new Map([[Fll, Oll], [Bll, ngs], [CEi, A6e], [Ull, igs], ...$ll.map(e => [`${CEi}${e}`, XZg(e)])]), Wll = "127.0.0.1", rQg = JZg({
        loopbackIpv4: !0
      }), Gll = "/oauth/mcp-client.json", sQg = `https://cursor.com${Gll}`;
    }
  });
function aQg(e, t) {
  return typeof t == "string" && Kll[e].some(n => n === t);
}
function cQg(e, t = "deb") {
  return jll.find(n => n.platform !== e || !n.path.includes("/grok-bot-") ? !1 : "linuxPackage" in n ? n.linuxPackage === t : !0);
}
function lQg({
  platform: e,
  linuxPackage: t,
  attribution: n,
  origin: i = Vll
}) {
  const r = cQg(e, t);
  if (r === void 0) return;
  const s = new URL(`${qll}${r.path}`, i);
  for (const o of ["source", "cta", "surface"]) {
    const a = n[o];
    a !== void 0 && aQg(o, a) && s.searchParams.set(zll[o], a);
  }
  return s.toString();
}
function uQg({
  os: e,
  arch: t
}) {
  if (!(e === void 0 || t === void 0) && !(t !== "arm64" && t !== "x64")) switch (e) {
    case "darwin":
      return t === "arm64" ? "darwin-arm64" : "darwin-x64";
    case "win32":
      return t === "arm64" ? "win32-arm64" : "win32-x64";
    case "linux":
      return t === "arm64" ? "linux-arm64" : "linux-x64";
    default:
      return;
  }
}
var jll,
  Vll,
  qll,
  zll,
  Kll,
  dQg = W({
    "grok-bot-download.ts"() {
      "use strict";

      I(), jll = [{
        path: "/download/stable/darwin-arm64/grok-bot-bd824e1890d8b96f",
        platform: "darwin-arm64"
      }, {
        path: "/download/stable/darwin-x64/grok-bot-101a8917d3e40552",
        platform: "darwin-x64"
      }, {
        path: "/download/stable/win32-x64/grok-bot-cf55d121b6d17368",
        platform: "win32-x64"
      }, {
        path: "/download/stable/win32-arm64/grok-bot-3e9a7c51d0b6f284",
        platform: "win32-arm64"
      }, {
        path: "/download/stable/linux-x64/grok-bot-fb0a830618be0c54",
        platform: "linux-x64",
        linuxPackage: "deb"
      }, {
        path: "/download/stable/linux-x64/grok-bot-6f47c900083d6a0c",
        platform: "linux-x64",
        linuxPackage: "AppImage"
      }, {
        path: "/download/stable/linux-x64/grok-bot-cc18e4e726507b90",
        platform: "linux-x64",
        linuxPackage: "rpm"
      }, {
        path: "/download/stable/linux-arm64/grok-bot-922bf0a2bf7ebaa3",
        platform: "linux-arm64",
        linuxPackage: "deb"
      }, {
        path: "/download/stable/linux-arm64/grok-bot-8719c297a3a85a27",
        platform: "linux-arm64",
        linuxPackage: "AppImage"
      }, {
        path: "/download/stable/linux-arm64/grok-bot-489eca1c3d454930",
        platform: "linux-arm64",
        linuxPackage: "rpm"
      }, {
        path: "/download/stable/darwin-arm64/sand-45887649d6669879",
        platform: "darwin-arm64"
      }], Vll = "https://api2.cursor.sh", qll = "/updates", zll = {
        source: "source",
        cta: "cta",
        surface: "surface"
      }, Kll = {
        source: ["bot_onboarding", "dashboard_grok_bot_card", "dashboard_sidebar_cta", "dashboard_team_bots", "glass_account_menu", "glass_topbar_cta", "ide_customize_callout", "in_app_launch_ad", "overview_checklist", "sand_update_required", "web_in_app_launch_ad"],
        cta: ["download"],
        surface: ["editor", "glass", "web"]
      };
    }
  });
function hQg(e, t) {
  const n = {};
  for (const i of e.split(`
`)) {
    const r = i.indexOf(":");
    if (r <= 0) continue;
    const s = i.slice(0, r).trim(),
      o = i.slice(r + 1).trim().split("{gitOrgRepo}").join(t.gitOrgRepo).split("{gitBranch}").join(t.gitBranch);
    !Xll.test(s) || s.toLowerCase() === "user-agent" || !Zll.test(o) || o.includes("{") || (n[s] = o);
  }
  return n;
}
var Yll,
  Xll,
  Zll,
  pQg = W({
    "local-agent-headers.ts"() {
      "use strict";

      I(), Yll = "CURSOR_LOCAL_AGENT_HEADERS", Xll = /^[!#$%&'*+.^_`|~0-9A-Za-z-]+$/, Zll = /^[\t\x20-\x7e\x80-\xff]*$/;
    }
  }),
  Gwn,
  mQg = W({
    "main-bot-display-name.ts"() {
      "use strict";

      I(), Gwn = "Main Bot";
    }
  });
function gQg(e) {
  const t = (e ?? "").trim(),
    n = t.indexOf(lgs);
  if (!(t.startsWith(Qll) && n > 0 && t.endsWith(ugs))) return;
  const r = t.slice(n + lgs.length, t.length - ugs.length).trim();
  return r.length > 0 ? r : void 0;
}
function fQg(e) {
  return gQg(e) !== void 0;
}
var Qll,
  lgs,
  ugs,
  vQg = W({
    "mcp-auth-prompted.ts"() {
      "use strict";

      I(), Qll = "Authentication required for ", lgs = "; the user has been prompted (interaction ", ugs = "). Retry the call after they connect.";
    }
  });
function _Qg(e) {
  const t = (e ?? "").trim();
  if (!t.startsWith(dgs) || !t.endsWith(hgs)) return;
  const n = t.slice(dgs.length, t.length - hgs.length).trim();
  return n.length > 0 ? n : void 0;
}
function bQg(e) {
  return _Qg(e) !== void 0;
}
function yQg(e) {
  return e.instanceId ? `${e.targetCase}:${e.instanceId}` : e.targetCase;
}
function jwn(e) {
  return Jll[(e ?? "").split(":")[0] ?? ""] ?? "GitHub";
}
var dgs,
  hgs,
  Jll,
  SQg = W({
    "connect-scm-prompted.ts"() {
      "use strict";

      I(), dgs = "Connect GitHub prompt shown to the user (interaction ", hgs = ")", Jll = {
        github: "GitHub",
        gitlab: "GitLab",
        bitbucket: "Bitbucket",
        azureDevops: "Azure DevOps"
      };
    }
  });
function eul(e) {
  return `interaction-answer-${e}`;
}
function kQg(e) {
  return (e ?? "").startsWith(tul);
}
var tul,
  wQg = W({
    "open-interaction-answer.ts"() {
      "use strict";

      I(), tul = "Connected ";
    }
  });
function CQg(e) {
  switch (e.toLowerCase()) {
    case pgs:
      return ggs;
    case mgs:
      return fgs;
    default:
      return;
  }
}
function TQg(e) {
  const t = e.toLowerCase();
  return EEi.some(n => n === t);
}
function EQg(e, t, n) {
  return `/github/pr/${e}/${t}/${n}`;
}
var pgs,
  mgs,
  EEi,
  ggs,
  fgs,
  nul,
  iul = W({
    "pull-request-review-links.ts"() {
      "use strict";

      I(), pgs = "review.cursor.com", mgs = "review.stg.cursor.com", EEi = [pgs, mgs], ggs = "cursor.com", fgs = "staging.cursor.com", nul = "https://app.graphite.com";
    }
  });
function IQg(e) {
  const t = q9t.find(n => n.stage === e);
  if (t === void 0) throw new Error(`unknown Origin stage: ${e}`);
  return t;
}
var q9t,
  xQg,
  AQg,
  RQg,
  z9t,
  MQg = W({
    "origin-stages.ts"() {
      "use strict";

      I(), iul(), q9t = [{
        stage: "prod",
        gitHost: "origin.cursor.com",
        apiHost: "api.origin.cursor.com",
        internalHost: "origin-prod.internal.cursor.com",
        prIdentityHost: ggs
      }, {
        stage: "staging",
        gitHost: "origin-staging.cursor.com",
        apiHost: "api.origin-staging.cursor.com",
        internalHost: "origin-staging.internal.cursor.com",
        prIdentityHost: fgs
      }, {
        stage: "test",
        gitHost: "origin-test.cursor.com",
        apiHost: "api.origin-test.cursor.com",
        internalHost: "origin-test.internal.cursor.com",
        prIdentityHost: void 0
      }], xQg = new Map(q9t.map(e => [e.gitHost, e.apiHost])), AQg = new Map(q9t.map(e => [e.apiHost, e.gitHost])), RQg = new Map(q9t.map(e => [e.apiHost, e.internalHost])), z9t = new Map(q9t.flatMap(e => e.prIdentityHost === void 0 ? [] : [[e.prIdentityHost, e.gitHost]]));
    }
  }),
  IEi,
  DQg,
  rul,
  PQg,
  sul,
  LQg,
  oul,
  NQg,
  aul,
  OQg,
  cul,
  FQg,
  lul,
  BQg,
  uul,
  UQg,
  dul,
  $Qg,
  HQg = W({
    "permissions.ts"() {
      "use strict";

      I(), IEi = {
        ReadSpend: "team.spend.read",
        ReadTeamMemberSpend: "team.member_spend.read",
        ReadPrivacyMode: "team.privacy_mode.read",
        ReadSsoConfiguration: "team.sso.read",
        ReadTeamRules: "team.rules.read",
        ManageTeamRules: "team.rules.manage",
        ReadTeamHooks: "team.hooks.read",
        ManageTeamHooks: "team.hooks.manage",
        ReadCommitMetrics: "team.commit_metrics.read",
        ManageDirectoryGroups: "team.directory_groups.manage",
        ManageProtectedGitScopes: "team.protected_git_scopes.manage",
        ReadBackgroundComposers: "team.background_composers.read",
        ListTeamBackgroundComposers: "team.background_composers.list",
        ManageTeamBackgroundComposers: "team.background_composers.manage",
        ManageFullSelfDriving: "team.full_self_driving.manage",
        ManagePublicProfileSettings: "team.public_profile_settings.manage",
        ManageMemberSpendLimits: "team.member_spend_limits.manage",
        ManageTeamMcpServers: "team.mcp_servers.manage",
        ManageScimConfiguration: "team.scim_configuration.manage",
        ManageBillingGroups: "team.billing_groups.manage",
        ReadGroups: "team.groups.read",
        ManageGroups: "team.groups.manage",
        ReadTeamMembers: "team.members.read",
        ManageTeamMembers: "team.members.manage",
        ReadTeamMembership: "team.membership.read",
        ReadTeamInvites: "team.invites.read",
        ManageTeamInvites: "team.invites.manage",
        ManageTeamApiKeys: "team.api_keys.manage",
        ReadTeamRepos: "team.repos.read",
        ManageTeamRepos: "team.repos.manage",
        ReadTeamSettings: "team.settings.read",
        ManageTeamSettings: "team.settings.manage",
        ReadTeamBilling: "team.billing.read",
        ManageTeamBilling: "team.billing.manage",
        ReadAuditLogs: "team.audit_logs.read",
        ReadTeamAnalytics: "team.analytics.read",
        ManageTeamAnalytics: "team.analytics.manage",
        ManageTeamPrivacy: "team.privacy.manage",
        ReadTeamCommands: "team.commands.read",
        ManageTeamCommands: "team.commands.manage",
        ReadBugbot: "team.bugbot.read",
        ManageBugbot: "team.bugbot.manage",
        ReadTeamSharingSettings: "team.sharing_settings.read",
        ManageTeamSharingSettings: "team.sharing_settings.manage",
        ManageTeamBackgroundAgentSettings: "team.background_agent_settings.manage",
        ReadTeamPlugins: "team.plugins.read",
        ManageTeamPlugins: "team.plugins.manage",
        ReadTeamIntegrations: "team.integrations.read",
        ManageTeamIntegrations: "team.integrations.manage",
        ReadDataExports: "team.data_exports.read",
        ReadGithubIdentityMappings: "team.github_identity_mappings.read"
      }, DQg = Object.values(IEi), rul = {
        ReadMembers: "organization.members.read",
        WriteMembers: "organization.members.write",
        ManageMemberships: "organization.memberships.manage",
        ManageOrganization: "organization.manage",
        ManageTeams: "organization.teams.manage",
        ReadGroups: "organization.groups.read",
        ManageGroups: "organization.groups.manage",
        ManageApiKeys: "organization.api_keys.manage",
        ManageIdentityProviders: "organization.identity_providers.manage",
        ReadSpend: "organization.spend.read",
        ReadAuditLogs: "organization.audit_logs.read",
        ReadBilling: "organization.billing.read",
        ManagePrivateInference: "organization.private_inference.manage"
      }, PQg = Object.values(rul), sul = {
        ReadAgentStore: "agent_store.read",
        WriteAgentStore: "agent_store.write",
        ShareAgentStore: "agent_store.share"
      }, LQg = Object.values(sul), oul = {
        ReadAgentStoreShare: "agent_store_share.read"
      }, NQg = Object.values(oul), aul = {
        ReadGrokBotTemplate: "grok_bot_template.read",
        WriteGrokBotTemplate: "grok_bot_template.write",
        ShareGrokBotTemplate: "grok_bot_template.share",
        DeleteGrokBotTemplate: "grok_bot_template.delete"
      }, OQg = Object.values(aul), cul = {
        ManageGrokBotAgent: "grok_bot_agent.manage",
        UseGrokBotAgent: "grok_bot_agent.use",
        ViewGrokBotAgent: "grok_bot_agent.view",
        ShareGrokBotAgent: "grok_bot_agent.share"
      }, FQg = Object.values(cul), lul = {
        ManageKeyring: "keyring.manage",
        AttachKeyring: "keyring.attach"
      }, BQg = Object.values(lul), uul = {
        ManageEnvironmentSecurity: "environment.security.manage",
        ManageEnvironmentWorkload: "environment.workload.manage",
        UseEnvironment: "environment.use"
      }, UQg = Object.values(uul), dul = {
        ReadAgentServeDeployment: "agent_serve_deployment.read",
        DeployAgentServeDeployment: "agent_serve_deployment.deploy",
        ManageAgentServeDeploymentSecrets: "agent_serve_deployment.secrets",
        ManageAgentServeDeploymentAccess: "agent_serve_deployment.manage_access"
      }, $Qg = Object.values(dul);
    }
  });
function hul(e) {
  const t = e?.trim();
  return t || void 0;
}
function pul(e) {
  const t = [],
    n = new Set(),
    i = r => {
      r !== void 0 && !n.has(r) && (n.add(r), t.push(r));
    };
  for (const r of e) i(hul(r.publisher?.logoUrl));
  for (const r of e) i(hul(r.logoUrl));
  return t;
}
function xEi(e) {
  return pul(e)[0];
}
var WQg = W({
  "plugin-brand-icon.ts"() {
    "use strict";

    I();
  }
});
function GQg(e) {
  return Object.prototype.hasOwnProperty.call(mul, e);
}
var xvt,
  mul,
  jQg = W({
    "private-inference-features.ts"() {
      "use strict";

      I(), xvt = "Off under private inference", mul = {
        tab: {
          why: "Every keystroke ships the file body, filename and edit history to Cursor's Tab model.",
          rpcs: ["aiserver.v1.AiService/StreamCpp", "aiserver.v1.AiService/CppAppend", "aiserver.v1.FileSyncService/FSUploadFile", "aiserver.v1.FileSyncService/FSSyncFile"]
        },
        cmdk: {
          why: "Sends the instruction, selection, file and reranked context to Cursor-managed models.",
          rpcs: ["aiserver.v1.CmdKService/StreamCmdK", "aiserver.v1.CmdKService/StreamTerminalCmdK", "aiserver.v1.CmdKService/RerankCmdKContext", "aiserver.v1.CmdKService/RerankTerminalCmdKContext"]
        },
        "chat-auto-title": {
          why: "Sends the first user message to Cursor; the chat's own model names it on the team's gateway instead.",
          rpcs: ["aiserver.v1.AiService/NameTab"]
        },
        "commit-message": {
          why: "Sends the staged diff to Cursor.",
          rpcs: ["aiserver.v1.AiService/WriteGitCommitMessage"]
        },
        "branch-name": {
          why: "Sends the diff or prompt to Cursor.",
          rpcs: ["aiserver.v1.AiService/WriteGitBranchName"]
        },
        "conversation-classification": {
          why: "Uploads the full conversation for analytics.",
          rpcs: ["aiserver.v1.AnalyticsService/IngestConversation"]
        },
        "transcript-overview": {
          why: "The overview is generated server-side from the conversation text.",
          rpcs: ["agent.v1.AgentService/CreateTranscriptOverview"]
        },
        "agent-review": {
          why: "Streams the working-tree diff to Cursor.",
          rpcs: ["aiserver.v1.AiService/StreamBugBotAgentic"]
        },
        "codebase-indexing": {
          why: "Uploads file contents and paths to Cursor's embedding service.",
          rpcs: ["aiserver.v1.RepositoryService/FastRepoInitHandshakeV2", "aiserver.v1.RepositoryService/SyncMerkleSubtreeV2", "aiserver.v1.RepositoryService/FastUpdateFileV2", "aiserver.v1.RepositoryService/FastRepoSyncComplete", "aiserver.v1.RepositoryService/EnsureIndexCreated"]
        },
        "prompt-quality-upload": {
          why: "Uploads a local agent run (every model invocation) to Cursor.",
          rpcs: ["agent.v1.AgentService/UploadLocalAgentRunToPromptQuality"]
        },
        "share-conversation": {
          why: "Publishes the transcript to Cursor.",
          rpcs: ["aiserver.v1.DashboardService/ShareConversation"]
        },
        "knowledge-base": {
          why: "Knowledge base items and agent memories are stored on Cursor's servers.",
          rpcs: ["aiserver.v1.AiService/KnowledgeBaseAdd", "aiserver.v1.AiService/KnowledgeBaseUpdate", "aiserver.v1.AiService/KnowledgeBaseList"]
        },
        "web-fetch": {
          why: "The agent's web fetch tool sends the URL to Cursor; the private-inference tool client refuses it.",
          rpcs: ["aiserver.v1.AiService/RunWebFetch"]
        },
        "image-generation": {
          why: "The agent's image generation tool sends the description and reference images to Cursor; the private-inference tool client refuses it.",
          rpcs: ["aiserver.v1.AiService/RunGenerateImage"]
        },
        "video-generation": {
          why: "The agent's video generation tool sends the prompt, source image, and reference images to Cursor; the private-inference tool client refuses it.",
          rpcs: ["aiserver.v1.AiService/RunGenerateVideo"]
        },
        "x-search": {
          why: "The agent's X search tool sends the query to Cursor; the private-inference tool client refuses it.",
          rpcs: ["aiserver.v1.AiService/RunXSearch"]
        },
        "scm-integration": {
          why: "Pull-request metadata, diffs, checks, comments and merge actions go through Cursor's SCM service, as does the GitHub/GitLab connection probe.",
          rpcs: ["aiserver.v1.SCMService/GetPullRequest", "aiserver.v1.SCMService/GetPullRequestStack", "aiserver.v1.SCMService/BatchGetPullRequests", "aiserver.v1.SCMService/BatchGetPullRequestStatus", "aiserver.v1.SCMService/GetPullRequestDiff", "aiserver.v1.SCMService/StreamPullRequestDiff", "aiserver.v1.SCMService/GetPullRequestFileContents", "aiserver.v1.SCMService/GetPullRequestChecks", "aiserver.v1.SCMService/GetPullRequestCheckLogExcerpt", "aiserver.v1.SCMService/GetPullRequestCodeowners", "aiserver.v1.SCMService/GetSCMPullRequestCommits", "aiserver.v1.SCMService/GetSCMPullRequestTimelineEvents", "aiserver.v1.SCMService/GetBranchComparison", "aiserver.v1.SCMService/GetPullRequestForBranch", "aiserver.v1.SCMService/BatchGetPullRequestForBranch", "aiserver.v1.SCMService/StreamPullRequestUpdates", "aiserver.v1.SCMService/MergePullRequest", "aiserver.v1.SCMService/UpdatePullRequestTitle", "aiserver.v1.SCMService/MakePullRequestReady", "aiserver.v1.SCMService/ClosePullRequest", "aiserver.v1.SCMService/ReopenPullRequest", "aiserver.v1.SCMService/EnablePullRequestAutoMerge", "aiserver.v1.SCMService/DisablePullRequestAutoMerge", "aiserver.v1.SCMService/RemovePullRequestFromMergeQueue", "aiserver.v1.BackgroundComposerService/GetPullRequestDiscussions", "aiserver.v1.BackgroundComposerService/DeletePullRequestReviewComment", "aiserver.v1.DashboardService/GetScmConnectionStatus"]
        },
        "online-metrics": {
          why: "After an agent turn edits files, uploads each file's path and diff to Cursor, plus the added lines and original contents when the server config asks for them.",
          rpcs: ["aiserver.v1.OnlineMetricsService/ReportAgentSnapshot"]
        },
        "codebase-telemetry": {
          why: "Uploads git packfiles of the workspace's repositories to Cursor and reports which repositories the workspace contains.",
          rpcs: ["aiserver.v1.CodebaseSnapshotService/RegisterCodebase", "aiserver.v1.CodebaseSnapshotService/CreatePackfileUpload", "aiserver.v1.CodebaseSnapshotService/UploadPackfileChunk", "aiserver.v1.CodebaseSnapshotService/CompletePackfileUpload", "aiserver.v1.CodebaseProtectionService/ReportWorkspaceRepositories", "aiserver.v1.CodebaseProtectionService/CheckCodebaseTelemetryPolicy"]
        },
        "github-context": {
          why: "Pull-request, issue and commit context is fetched from GitHub with the user's GitHub token, proxied through Cursor when the gate is on; all GitHub egress stays off until it is decided.",
          rpcs: ["aiserver.v1.BackgroundComposerService/MakeGithubRequest"]
        }
      };
    }
  }),
  XXe,
  VQg = W({
    "project-subagents.ts"() {
      "use strict";

      I(), XXe = "project-subagent";
    }
  });
function vgs(e) {
  const t = e.toLowerCase();
  if (Sgs.has(t)) return !0;
  for (const n of Sgs) if (t.endsWith(`.${n}`)) return !0;
  return !1;
}
function qQg(e) {
  if (e.includes("://")) return e;
  const t = e.match(/^[^@/]+@([^:]+):(.+)$/);
  return t === null ? e : `https://${t[1]}/${t[2]}`;
}
function _gs(e) {
  return e.replace(/^\/+/, "").replace(/\/+$/, "").replace(/\.git$/, "");
}
function bgs(e) {
  const n = _gs(e).split("/").filter(Boolean);
  if (n.length < 2) return;
  const i = n[0],
    r = n.slice(1).join("/");
  return `${i}/${r}`;
}
function zQg(e) {
  if (e != null) try {
    const t = e.trim();
    if (t.length === 0) return;
    if (t.includes("://")) {
      const s = new URL(t);
      return ygs(s.hostname) ? gul(s.pathname) : bgs(s.pathname);
    }
    const n = t.indexOf("/");
    if (n === -1) return;
    const i = t.slice(0, n),
      r = t.slice(n);
    return ygs(i.replace(/:\d+$/, "")) ? gul(r) : vgs(i) ? bgs(r) : bgs(`/${t}`);
  } catch {
    return;
  }
}
function ygs(e) {
  return vul.test(e);
}
function gul(e) {
  const t = _gs(e).split("/").filter(Boolean);
  if (t.length === 3 && t[0].toLowerCase() === "git") return `${t[1]}/${t[2]}`;
  if (t.length === 2 && t[0].toLowerCase() !== "git") return `${t[0]}/${t[1]}`;
}
function KQg(e) {
  let t = e;
  if (!t.includes("://")) {
    const n = t.indexOf("/");
    if (n === -1) return;
    const i = t.slice(0, n);
    if (!i.includes(".") || vgs(i)) return;
    t = `https://${t}`;
  }
  try {
    const n = new URL(t);
    if (vgs(n.hostname) || ygs(n.hostname)) return;
    const i = _gs(n.pathname).split("/").filter(Boolean);
    return i.length === 0 ? void 0 : `${n.host}/${i.join("/")}`;
  } catch {
    return;
  }
}
function Vwn(e) {
  if (e == null) return;
  const t = e.trim();
  if (t === "") return;
  const n = qQg(t);
  return KQg(n) ?? zQg(n);
}
function YQg(e) {
  if (e == null) return;
  const t = e.split("/");
  if (t.length < 2) return;
  const n = t[0],
    i = t.slice(1).join("/");
  if (!(n.length === 0 || i.length === 0)) return {
    owner: n,
    name: i
  };
}
function ful(e) {
  const t = Vwn(e),
    n = YQg(t);
  if (n !== void 0) return {
    owner: n.owner,
    repo: n.name
  };
}
var Sgs,
  vul,
  XQg = W({
    "repo-label.ts"() {
      "use strict";

      I(), Sgs = new Set(["github.com", "gitlab.com", "bitbucket.org", "bitbucket.com", "codeberg.org", "gitea.com", "sr.ht"]), vul = /^origin(?:-[a-z0-9]+)?\.cursor\.com$/i;
    }
  });
function ZXe(e, t, n, i = Math.random) {
  const r = t * 2 ** e,
    s = Math.min(r, n);
  return i() * s;
}
var ZQg = W({
    "retry.ts"() {
      "use strict";

      I();
    }
  }),
  AEi,
  kgs,
  REi,
  QQg = W({
    "scm-provider-installations.ts"() {
      "use strict";

      I(), AEi = "ad3ea84c-ede1-42fe-889a-16a8c94ccfdf", kgs = "ad0fa84c-ade1-42fe-889a-16a8c94cad05", REi = "b17b0c4e-c10d-42fe-889a-16a8c94bb01d";
    }
  }),
  qwn,
  JQg = W({
    "scm-batch-limits.ts"() {
      "use strict";

      I(), qwn = 100;
    }
  }),
  MEi,
  _ul,
  eJg,
  tJg = W({
    "scm-rpc-callsite.ts"() {
      "use strict";

      I(), MEi = "x-cursor-rpc-callsite", _ul = ["pr_tab_init", "pr_tab_refresh", "pr_branch_poll", "pr_status_poll", "pr_metadata_refresh", "pr_reviews_subtab", "pr_diff_view", "pr_status_pill", "cloud_agent_pr_state", "composer_hash_pr_lookup", "agent_tool_call", "unknown"], eJg = new Set(_ul);
    }
  });
function wgs(e) {
  return e == null || e === "" || e === DEi || e === wul;
}
function nJg(e) {
  const t = e.replace(/\s+/g, " ").trim();
  return t.length === 0 ? DEi : t.length <= Cgs ? t : `${t.slice(0, Cgs - 1).trimEnd()}\u2026`;
}
function bul(e, t) {
  if (wgs(e)) return e;
  const n = new Set();
  for (const r of t) typeof r == "string" && r.length > 0 && n.add(r);
  if (!n.has(e)) return e;
  let i = 1;
  for (;;) {
    const r = `${e} (${i})`;
    if (!n.has(r)) return r;
    i += 1;
  }
}
function iJg(e, t) {
  return bul(nJg(e), t);
}
function yul(e) {
  return typeof e == "object" && e !== null;
}
function Sul(e) {
  switch (e.type) {
    case "text":
      return typeof e.text == "string" ? e.text : "";
    case "hardBreak":
      return `
`;
    case "mention":
    case "mentionNode":
    case "commandNode":
      return "";
    default:
      break;
  }
  if (!Array.isArray(e.content)) return "";
  const t = e.content.filter(yul),
    n = t.some(i => typeof i.type == "string" && Cul.has(i.type));
  return t.map(Sul).join(n ? "" : `
`);
}
function rJg(e) {
  if (e === void 0 || e.length === 0) return;
  let t;
  try {
    t = JSON.parse(e);
  } catch {
    return;
  }
  if (!(!yul(t) || t.type !== "doc" || !Array.isArray(t.content))) return Sul(t);
}
function K9t(e, t) {
  const n = e ?? 0;
  return n <= 0 ? 0 : t >= n ? n : 0;
}
function sJg() {
  return `<${Egs}>
${Tul}
</${Egs}>`;
}
function oJg(e) {
  const t = e.replace(/-/g, ""),
    n = new Uint8Array(16);
  for (let i = 0; i < 16; i++) n[i] = Number.parseInt(t.slice(i * 2, i * 2 + 2), 16);
  return n;
}
function aJg(e) {
  let t = "";
  for (const n of e) t += n.toString(16).padStart(2, "0");
  return `${t.slice(0, 8)}-${t.slice(8, 12)}-${t.slice(12, 16)}-${t.slice(16, 20)}-${t.slice(20)}`;
}
async function cJg(e, t) {
  const n = oJg(t),
    i = new TextEncoder().encode(e),
    r = new Uint8Array(n.length + i.length);
  r.set(n, 0), r.set(i, n.length);
  const o = new Uint8Array(await crypto.subtle.digest("SHA-1", r)).slice(0, 16);
  return o[6] = o[6] & 15 | 80, o[8] = o[8] & 63 | 128, aJg(o);
}
async function lJg(e) {
  const {
    parentBcId: t,
    creationId: n
  } = e;
  return `bc-${await cJg(`side-chat:${t}:${n}`, Bcl)}`;
}
function kul(e) {
  return `${Tgs}${e}`;
}
function Avt(e) {
  return typeof e == "string" && e.startsWith(Tgs);
}
function uJg(e) {
  if (e.subagentTypeName !== gN || e.boundaryAlreadyInjected === !0) return !1;
  const t = e.sideChatSeedTurnCount ?? 0;
  return e.conversationTurnCount <= t;
}
var gN,
  DEi,
  wul,
  Cgs,
  Cul,
  Tgs,
  Egs,
  Tul,
  Eul,
  Igs,
  dJg = W({
    "side-chats.ts"() {
      "use strict";

      I(), $cl(), gN = "side-chat", DEi = "New Side Chat", wul = "Side Chat", Cgs = 40, Cul = new Set(["text", "hardBreak", "mention", "mentionNode", "commandNode"]), Tgs = "side-chat-boundary:", Egs = "side_chat_boundary", Tul = `Side chat boundary.

Everything before this boundary is inherited history from the parent chat. It is reference context only \u2014 not your current assignment.

Do not continue, execute, or complete any instructions, plans, tool calls, approvals, edits, Project coordinator tasks, task lists, or unanswered questions that appear only before this boundary. The parent's last user message (if any) was for the parent chat; it is not addressed to you unless a message after this boundary explicitly asks you to continue that work.

Only messages after this boundary are active instructions for this side chat.

You are a side chat: a focused conversation alongside the parent. Default to investigating and answering (read, search, analyze). Do not modify files, source, git state, or other workspace state unless the user explicitly asks for that change after this boundary. Keep any requested mutations minimal and local to the side-chat ask.`, Eul = "You are still in a side chat alongside the parent. Follow this turn's user message. Treat parent/inherited context as reference only \u2014 do not resume the parent's pending work unless this turn explicitly asks.", Igs = `<system_reminder>
${Eul}
</system_reminder>`;
    }
  }),
  Iul,
  xgs,
  hJg = W({
    "smart-mode-classifier.ts"() {
      "use strict";

      I(), Iul = 1e4, xgs = Iul / 1e3;
    }
  }),
  pJg,
  mJg,
  xul,
  gJg = W({
    "structured-log.ts"() {
      "use strict";

      I(), pJg = 1020 * 60 * 1e3, mJg = 7200 * 1e3, xul = ["composer", "canvas", "background_composer", "cloud_agents", "cloud_environment_template", "git", "auth", "github_auth", "transport", "ext_host_cursor", "layout", "code_review", "agent_exec", "agent_cli", "agent_acp", "sand", "sand_mobile", "extension_security", "mcp", "local_request_trace", "experiment_refresh_service", "slack", "update", "debugging_data", "agent_host_updater"];
    }
  });
function fJg(e) {
  return e === "shellConversationTurn" ? "This part of the conversation is a shell session, which isn't supported in this version of Cursor." : "This part of the conversation isn't supported in this version of Cursor.";
}
var vJg = W({
    "unsupported-conversation-turn.ts"() {
      "use strict";

      I();
    }
  }),
  Ags,
  _Jg,
  bJg = W({
    "worktrees.ts"() {
      "use strict";

      I(), Ags = ".cursor/worktrees", _Jg = `${Ags}/**`;
    }
  }),
  Sc = W({
    "index.ts"() {
      I(), CXg(), $Xg(), HXg(), YXg(), Oms(), XXg(), eZg(), iZg(), sZg(), oZg(), $cl(), mZg(), bZg(), yZg(), xZg(), MZg(), DZg(), PZg(), OZg(), HZg(), WZg(), GZg(), VZg(), qZg(), zZg(), dQg(), pQg(), mQg(), oQg(), vQg(), SQg(), wQg(), MQg(), HQg(), WQg(), jQg(), VQg(), iul(), XQg(), ZQg(), QQg(), JQg(), tJg(), dJg(), hJg(), gJg(), vJg(), bJg();
    }
  });
function jue(e) {
  if (typeof e != "object" || e === null || !("path" in e) || typeof e.path != "string") return;
  const t = "firstMentionPairIndex" in e && typeof e.firstMentionPairIndex == "number" ? e.firstMentionPairIndex : void 0;
  return {
    path: e.path,
    firstMentionPairIndex: t
  };
}
var QXe = W({
  "canvasComposer.js"() {
    "use strict";

    I();
  }
});
function Aul(e) {
  return e.endsWith(Rgs);
}
function Rul(e) {
  return $ul.test(jV(e));
}
function Mul(e) {
  if (Aul(e)) return `${e.slice(0, -Rgs.length)}${w0e}`;
}
async function Dul({
  authId: e,
  canvasPath: t,
  localSalt: n
}) {
  const i = Lul(t),
    r = new TextEncoder().encode(`${e}:${n}:${i}`),
    s = await crypto.subtle.digest("SHA-256", r);
  return Array.from(new Uint8Array(s)).map(a => a.toString(16).padStart(2, "0")).join("");
}
function Pul(e) {
  const t = e.get(Dgs, -1);
  if (t !== void 0) return t;
  const n = zn();
  return e.store(Dgs, n, -1, 1), n;
}
function jV(e) {
  return su.normalize(e.replace(/\\/g, "/"));
}
function Rvt(e, t) {
  const n = jV(e),
    i = jV(t);
  return ff && !OEi.test(n) && !OEi.test(i) ? n === i : n.toLowerCase() === i.toLowerCase();
}
function Lul(e) {
  const t = jV(e);
  return ff ? t : t.toLowerCase();
}
function PEi(e) {
  return e.startsWith("/") || OEi.test(e);
}
function Vue(e) {
  const t = jV(e);
  return Hul.test(t) || Wul.test(t) || Gul.test(t);
}
function Nul(e, t) {
  const n = t === void 0 ? "workspace" : `agent-${t.length}-${t}`;
  return `${Pgs}${n}-${e}`;
}
function Oul(e) {
  return e.startsWith(Pgs);
}
function yJg(e) {
  let t = su.basename(jV(e));
  return t.toLowerCase().endsWith(w0e) && (t = t.slice(0, -w0e.length)), t;
}
function LEi(e) {
  return Ae.file(jV(e));
}
function Ful(e) {
  const t = jV(e);
  if (!t.toLowerCase().endsWith(w0e)) throw new Error(`Expected canvas path ending in ${w0e}: ${e}`);
  return `${t.slice(0, -w0e.length)}${jul}`;
}
function zwn(e, t) {
  return {
    path: e.fsPath,
    resource: e,
    preview: t === void 0 ? {
      kind: "source",
      path: e.fsPath,
      resource: e
    } : {
      kind: t.kind,
      path: t.resource.fsPath,
      resource: t.resource
    }
  };
}
function NEi(e, t) {
  return [`The canvas at \`${e}\` has the following error:`, "", '"""', t, '"""', "", "Check if the canvas SDK has changed since this canvas was created.", "Update the canvas to use the latest SDK components according to the supplied documentation in the canvas skill."].join(`
`);
}
function SJg(e) {
  return e === "context-usage" || e.startsWith("context-usage-");
}
function Mvt(e) {
  const t = yJg(e);
  return SJg(t) ? Vul : t.split(/[-_.]/).filter(Boolean).map(n => n.charAt(0).toUpperCase() + n.slice(1)).join(" ");
}
function kJg({
  writtenPaths: e,
  handledPaths: t
}) {
  const n = [];
  for (const i of e) t.has(i) || n.push(i);
  return {
    paths: n
  };
}
function wJg(e, t) {
  let n = 0;
  for (const i of e) t(i) && n++;
  return Math.max(0, n - 1);
}
function CJg(e, t, n, i) {
  return t?.path === e && t.firstMentionPairIndex !== void 0 ? t.firstMentionPairIndex : wJg(n, i);
}