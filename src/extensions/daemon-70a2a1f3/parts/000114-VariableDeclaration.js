var init_mcp = __esm({
  "../constants/dist/mcp.js"() {
    "use strict";

    MCP_TOOL_REQUIRES_CONFIRMATION_META_KEY = "cursor/requiresConfirmation";
    MCP_OAUTH_GROK_WEB_CALLBACK_URL = "https://grok.com/connectors-oauth-exchange-code/";
    MCP_OAUTH_X_APP_CALLBACK_URL = "https://x.com/i/connectors/oauth_callback";
    GOOGLE_WORKSPACE_POLICY_BASE = {
      provider: "google-workspace",
      clientRegistration: "static",
      unauthenticatedConnect: true,
      rejectsCustomSchemeRedirects: true,
      authorizationParams: {
        access_type: "offline",
        prompt: "select_account consent"
      }
    };
    X_MONEY_POLICY_BASE = {
      provider: "x-money",
      clientRegistration: "static",
      rejectsCustomSchemeRedirects: true,
      unauthenticatedConnect: false,
      backendOnlyTokenExchange: true,
      registeredAppRedirectUris: [MCP_OAUTH_GROK_WEB_CALLBACK_URL, MCP_OAUTH_X_APP_CALLBACK_URL]
    };
    HUBSPOT_POLICY_BASE = {
      provider: "hubspot",
      clientRegistration: "static",
      rejectsCustomSchemeRedirects: true,
      unauthenticatedConnect: false,
      backendOnlyTokenExchange: true
    };
    REST_MCP_CURSOR_AUTH_HEADER = "x-cursor-auth";
    REST_MCP_SCM_ERROR_CODES = {
      notConnected: "scm_not_connected",
      tokenUnavailable: "scm_token_unavailable",
      tokenRejected: "scm_token_rejected",
      repoNotAccessible: "scm_repo_not_accessible",
      orgBlocked: "scm_org_blocked"
    };
    REST_MCP_SCM_NOT_CONNECTED_REASONS = {
      originNotEnabled: "origin_not_enabled",
      teamDisabled: "team_disabled",
      admissionRejected: "admission_rejected"
    };
    REST_MCP_SCM_ERROR_CODE_SET = new Set(Object.values(REST_MCP_SCM_ERROR_CODES));
    REST_MCP_SCM_NOT_CONNECTED_REASON_SET = new Set(Object.values(REST_MCP_SCM_NOT_CONNECTED_REASONS));
    GROK_CONNECTORS_POLICY_BASE = {
      provider: "grok-connectors",
      clientRegistration: "static",
      rejectsCustomSchemeRedirects: true,
      unauthenticatedConnect: false,
      scopes: ["grok-plugins:access", "offline_access"]
    };
    MCP_OAUTH_PROVIDER_POLICIES = new Map([["gmailmcp.googleapis.com", {
      ...GOOGLE_WORKSPACE_POLICY_BASE,
      scopes: ["https://www.googleapis.com/auth/gmail.readonly", "https://www.googleapis.com/auth/gmail.compose", "https://www.googleapis.com/auth/gmail.modify"]
    }], ["drivemcp.googleapis.com", {
      ...GOOGLE_WORKSPACE_POLICY_BASE,
      scopes: ["https://www.googleapis.com/auth/drive.readonly", "https://www.googleapis.com/auth/drive.file"]
    }], ["calendarmcp.googleapis.com", {
      ...GOOGLE_WORKSPACE_POLICY_BASE,
      scopes: ["https://www.googleapis.com/auth/calendar.events", "https://www.googleapis.com/auth/calendar.calendarlist.readonly", "https://www.googleapis.com/auth/calendar.events.readonly", "https://www.googleapis.com/auth/calendar.events.freebusy"]
    }], ["docsmcp.googleapis.com", {
      ...GOOGLE_WORKSPACE_POLICY_BASE,
      scopes: ["https://www.googleapis.com/auth/documents"]
    }], ["sheetsmcp.googleapis.com", {
      ...GOOGLE_WORKSPACE_POLICY_BASE,
      scopes: ["https://www.googleapis.com/auth/spreadsheets"]
    }], ["slidesmcp.googleapis.com", {
      ...GOOGLE_WORKSPACE_POLICY_BASE,
      scopes: ["https://www.googleapis.com/auth/presentations"]
    }], ["bigquery.googleapis.com", {
      ...GOOGLE_WORKSPACE_POLICY_BASE,
      scopes: ["https://www.googleapis.com/auth/bigquery"]
    }], ["api.x.com", {
      provider: "x",
      clientRegistration: "static",
      unauthenticatedConnect: false,
      rejectsCustomSchemeRedirects: false,
      scopes: ["tweet.read", "users.read", "follows.read", "space.read", "mute.read", "like.read", "list.read", "list.write", "block.read", "block.write", "bookmark.read", "bookmark.write", "dm.read", "dm.write", "developer.billing.write", "developer.write", "offline.access"],
      pinsScopesOverConfiguredScopes: true
    }], ["mcp.money-dev.x.com", X_MONEY_POLICY_BASE], ["mcp.money-staging.x.com", X_MONEY_POLICY_BASE], ["mcp.money.x.com", X_MONEY_POLICY_BASE], ["connectors-gateway.grok.gcp.mouseion.dev", GROK_CONNECTORS_POLICY_BASE], ["connectors-gateway.grok.com", GROK_CONNECTORS_POLICY_BASE], ["mcp.hubspot.com", HUBSPOT_POLICY_BASE], ["setup.shopify.com", {
      provider: "shopify",
      clientRegistration: "static",
      unauthenticatedConnect: true,
      rejectsCustomSchemeRedirects: false
    }]]);
    GTM_API_PRODUCTION_ORIGIN = "https://gtm-api.corp.anysphere.co";
    gtmApiProductionUrl = new URL(GTM_API_PRODUCTION_ORIGIN);
    SHOPIFY_MERCHANT_MCP_SHOP_RESOURCE_PATH = /^\/shops\/[A-Za-z0-9-]+\/mcp$/;
    GOOGLE_WORKSPACE_MCP_HOSTS = new Set([...MCP_OAUTH_PROVIDER_POLICIES].filter(([, policy]) => policy.provider === "google-workspace").map(([hostname2]) => hostname2));
    MCP_OAUTH_CLIENT_LOGO_URI = "https://ptht05hbb1ssoooe.public.blob.vercel-storage.com/assets/uploads/cursorlogomcpv3.svg";
    MCP_OAUTH_EXTENSION_ID = "anysphere.cursor-mcp";
    MCP_OAUTH_RETURN_PATH = "/oauth/return";
    MCP_OAUTH_DESKTOP_RETURN_URL = `cursor://${MCP_OAUTH_EXTENSION_ID}${MCP_OAUTH_RETURN_PATH}`;
    MCP_OAUTH_PORTAL_CALLBACK_URL = "https://www.cursor.com/agents/mcp/oauth/callback";
    MCP_OAUTH_GROK_BOT_BOUNCE_CALLBACK_URL = "https://www.cursor.com/bot/mcp/oauth/callback";
    MCP_OAUTH_HOSTED_CALLBACK_URLS = {
      portal: MCP_OAUTH_PORTAL_CALLBACK_URL,
      grokBotBounce: MCP_OAUTH_GROK_BOT_BOUNCE_CALLBACK_URL
    };
    MCP_OAUTH_GROK_BOT_MOBILE_CALLBACK_URL = "grokbot://mcp/oauth/callback";
    MCP_OAUTH_LOOPBACK_CALLBACK_URL = "http://localhost:8787/callback";
    MCP_OAUTH_STATE_TARGET_GROK_BOT_MOBILE = "gb";
    MCP_OAUTH_STATE_TARGET_GROK_WEB = "gw";
    MCP_OAUTH_STATE_TARGET_DESKTOP_LOOPBACK = "gd";
    MCP_OAUTH_STATE_TARGET_X_APP = "xa";
    MCP_OAUTH_STATE_TARGET_MARKER = ".t";
    MCP_OAUTH_LOOPBACK_FALLBACK_PORTS = [18787, 28787, 31787];
    MCP_OAUTH_STATE_DESKTOP_LOOPBACK_SUFFIX = `${MCP_OAUTH_STATE_TARGET_MARKER}${MCP_OAUTH_STATE_TARGET_DESKTOP_LOOPBACK}`;
    MCP_OAUTH_STATE_TARGET_URLS = new Map([[MCP_OAUTH_STATE_TARGET_GROK_BOT_MOBILE, MCP_OAUTH_GROK_BOT_MOBILE_CALLBACK_URL], [MCP_OAUTH_STATE_TARGET_GROK_WEB, MCP_OAUTH_GROK_WEB_CALLBACK_URL], [MCP_OAUTH_STATE_TARGET_DESKTOP_LOOPBACK, MCP_OAUTH_LOOPBACK_CALLBACK_URL], [MCP_OAUTH_STATE_TARGET_X_APP, MCP_OAUTH_X_APP_CALLBACK_URL], ...MCP_OAUTH_LOOPBACK_FALLBACK_PORTS.map(port => [`${MCP_OAUTH_STATE_TARGET_DESKTOP_LOOPBACK}${port}`, mcpOAuthLoopbackCallbackUrlForPort(port)])]);
    MCP_OAUTH_LOOPBACK_IPV4_HOSTNAME = "127.0.0.1";
    MCP_OAUTH_LOOPBACK_IPV4_CALLBACK_URL = mcpOAuthLoopbackRedirectUrl({
      loopbackIpv4: true
    });
    MCP_OAUTH_CLIENT_METADATA_DOCUMENT_PATH = "/oauth/mcp-client.json";
    MCP_OAUTH_CLIENT_METADATA_DOCUMENT_URL = `https://cursor.com${MCP_OAUTH_CLIENT_METADATA_DOCUMENT_PATH}`;
  }
});
var MAIN_BOT_AGENT_TOKEN, MAIN_BOT_PROGRESS_DELIVERY;
var init_main_bot_agent_token = __esm({
  "../constants/dist/main-bot-agent-token.js"() {
    "use strict";

    MAIN_BOT_AGENT_TOKEN = "mainBot";
    MAIN_BOT_PROGRESS_DELIVERY = "progress";
  }
});
function parseConnectScmPromptedInteractionId(reason) {
  const trimmed = (reason ?? "").trim();
  if (!trimmed.startsWith(PROMPTED_PREFIX) || !trimmed.endsWith(PROMPTED_SUFFIX)) {
    return void 0;
  }
  const interactionId = trimmed.slice(PROMPTED_PREFIX.length, trimmed.length - PROMPTED_SUFFIX.length).trim();
  return interactionId.length > 0 ? interactionId : void 0;
}
function isConnectScmPromptedReason(reason) {
  return parseConnectScmPromptedInteractionId(reason) !== void 0;
}
function formatConnectScmTarget(target) {
  return target.instanceId ? `${target.targetCase}:${target.instanceId}` : target.targetCase;
}
function connectScmTargetLabel(target) {
  return CONNECT_SCM_TARGET_LABELS[(target ?? "").split(":")[0] ?? ""] ?? "GitHub";
}
var PROMPTED_PREFIX, PROMPTED_SUFFIX, CONNECT_SCM_TARGET_LABELS;
var init_connect_scm_prompted = __esm({
  "../constants/dist/connect-scm-prompted.js"() {
    "use strict";

    PROMPTED_PREFIX = "Connect GitHub prompt shown to the user (interaction ";
    PROMPTED_SUFFIX = ")";
    CONNECT_SCM_TARGET_LABELS = {
      github: "GitHub",
      gitlab: "GitLab",
      bitbucket: "Bitbucket",
      azureDevops: "Azure DevOps"
    };
  }
});
var ORIGIN_PR_IDENTITY_HOST, ORIGIN_PR_IDENTITY_HOST_STAGING;
var init_pull_request_review_links = __esm({
  "../constants/dist/pull-request-review-links.js"() {
    "use strict";

    ORIGIN_PR_IDENTITY_HOST = "cursor.com";
    ORIGIN_PR_IDENTITY_HOST_STAGING = "staging.cursor.com";
  }
});
function originStageHosts(stage) {
  const hosts = ORIGIN_STAGE_HOSTS.find(entry => entry.stage === stage);
  if (hosts === void 0) {
    throw new Error(`unknown Origin stage: ${stage}`);
  }
  return hosts;
}
var ORIGIN_STAGE_HOSTS, ORIGIN_API_HOST_BY_GIT_HOST, ORIGIN_GIT_HOST_BY_API_HOST, ORIGIN_INTERNAL_HOST_BY_API_HOST, ORIGIN_GIT_HOST_BY_PR_IDENTITY_HOST;
var init_origin_stages = __esm({
  "../constants/dist/origin-stages.js"() {
    "use strict";

    init_pull_request_review_links();
    ORIGIN_STAGE_HOSTS = [{
      stage: "prod",
      gitHost: "origin.cursor.com",
      apiHost: "api.origin.cursor.com",
      internalHost: "origin-prod.internal.cursor.com",
      prIdentityHost: ORIGIN_PR_IDENTITY_HOST
    }, {
      stage: "staging",
      gitHost: "origin-staging.cursor.com",
      apiHost: "api.origin-staging.cursor.com",
      internalHost: "origin-staging.internal.cursor.com",
      prIdentityHost: ORIGIN_PR_IDENTITY_HOST_STAGING
    }, {
      stage: "test",
      gitHost: "origin-test.cursor.com",
      apiHost: "api.origin-test.cursor.com",
      internalHost: "origin-test.internal.cursor.com",
      prIdentityHost: void 0
    }];
    ORIGIN_API_HOST_BY_GIT_HOST = new Map(ORIGIN_STAGE_HOSTS.map(entry => [entry.gitHost, entry.apiHost]));
    ORIGIN_GIT_HOST_BY_API_HOST = new Map(ORIGIN_STAGE_HOSTS.map(entry => [entry.apiHost, entry.gitHost]));
    ORIGIN_INTERNAL_HOST_BY_API_HOST = new Map(ORIGIN_STAGE_HOSTS.map(entry => [entry.apiHost, entry.internalHost]));
    ORIGIN_GIT_HOST_BY_PR_IDENTITY_HOST = new Map(ORIGIN_STAGE_HOSTS.flatMap(entry => entry.prIdentityHost === void 0 ? [] : [[entry.prIdentityHost, entry.gitHost]]));
  }
});
var TeamPermission, TEAM_PERMISSIONS, OrganizationPermission, ORGANIZATION_PERMISSIONS, AgentStorePermission, AGENT_STORE_PERMISSIONS, AgentStoreSharePermission, AGENT_STORE_SHARE_PERMISSIONS, GrokBotTemplatePermission, GROK_BOT_TEMPLATE_PERMISSIONS, GrokBotAgentPermission, GROK_BOT_AGENT_PERMISSIONS, KeyringPermission, KEYRING_PERMISSIONS, EnvironmentPermission, ENVIRONMENT_PERMISSIONS, AgentServeDeploymentPermission, AGENT_SERVE_DEPLOYMENT_PERMISSIONS;
var init_permissions = __esm({
  "../constants/dist/permissions.js"() {
    "use strict";

    TeamPermission = {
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
    };
    TEAM_PERMISSIONS = Object.values(TeamPermission);
    OrganizationPermission = {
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
    };
    ORGANIZATION_PERMISSIONS = Object.values(OrganizationPermission);
    AgentStorePermission = {
      ReadAgentStore: "agent_store.read",
      WriteAgentStore: "agent_store.write",
      ShareAgentStore: "agent_store.share"
    };
    AGENT_STORE_PERMISSIONS = Object.values(AgentStorePermission);
    AgentStoreSharePermission = {
      ReadAgentStoreShare: "agent_store_share.read"
    };
    AGENT_STORE_SHARE_PERMISSIONS = Object.values(AgentStoreSharePermission);
    GrokBotTemplatePermission = {
      ReadGrokBotTemplate: "grok_bot_template.read",
      WriteGrokBotTemplate: "grok_bot_template.write",
      ShareGrokBotTemplate: "grok_bot_template.share",
      DeleteGrokBotTemplate: "grok_bot_template.delete"
    };
    GROK_BOT_TEMPLATE_PERMISSIONS = Object.values(GrokBotTemplatePermission);
    GrokBotAgentPermission = {
      ManageGrokBotAgent: "grok_bot_agent.manage",
      UseGrokBotAgent: "grok_bot_agent.use",
      ViewGrokBotAgent: "grok_bot_agent.view",
      ShareGrokBotAgent: "grok_bot_agent.share"
    };
    GROK_BOT_AGENT_PERMISSIONS = Object.values(GrokBotAgentPermission);
    KeyringPermission = {
      ManageKeyring: "keyring.manage",
      AttachKeyring: "keyring.attach"
    };
    KEYRING_PERMISSIONS = Object.values(KeyringPermission);
    EnvironmentPermission = {
      ManageEnvironmentSecurity: "environment.security.manage",
      ManageEnvironmentWorkload: "environment.workload.manage",
      UseEnvironment: "environment.use"
    };
    ENVIRONMENT_PERMISSIONS = Object.values(EnvironmentPermission);
    AgentServeDeploymentPermission = {
      ReadAgentServeDeployment: "agent_serve_deployment.read",
      DeployAgentServeDeployment: "agent_serve_deployment.deploy",
      ManageAgentServeDeploymentSecrets: "agent_serve_deployment.secrets",
      ManageAgentServeDeploymentAccess: "agent_serve_deployment.manage_access"
    };
    AGENT_SERVE_DEPLOYMENT_PERMISSIONS = Object.values(AgentServeDeploymentPermission);
  }
});
function inferTourArtifactKind(path57) {
  let mediaPath = path57;
  try {
    const url2 = new URL(path57);
    mediaPath = url2.searchParams.get("absolutePath") ?? url2.searchParams.get("path") ?? url2.pathname;
  } catch {}
  return isPlayableCodeTourRecordingPath(mediaPath) ? "recording" : "image";
}
function stripInlineMarkdown(input) {
  return input.replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/`+([^`]+)`+/g, "$1").replace(/\*\*([^*]+)\*\*/g, "$1").replace(/__([^_]+)__/g, "$1").replace(/\*([^*]+)\*/g, "$1").replace(/_([^_]+)_/g, "$1").replace(/~~([^~]+)~~/g, "$1").replace(/<[^>]+>/g, "").trim();
}
function slugifyHeading(text4) {
  return text4.toLowerCase().replace(/[^a-z0-9\s-]+/g, "").trim().replace(/\s+/g, "-").replace(/-{2,}/g, "-").replace(/^-+|-+$/g, "");
}
function headingMatches(text4, heading) {
  const normalizedHeading = stripInlineMarkdown(heading).toLowerCase();
  if (normalizedHeading.length === 0) {
    return false;
  }
  const normalizedText = stripInlineMarkdown(text4).toLowerCase();
  const headingSlug = slugifyHeading(normalizedHeading);
  const textSlug = slugifyHeading(normalizedText);
  return normalizedText === normalizedHeading || textSlug === normalizedHeading || headingSlug.length > 0 && textSlug === headingSlug;
}
function prPageHeadingSlug(text4) {
  return text4.trim().toLowerCase().replace(/[^\w\s-]/g, "").replace(/\s+/g, "-").replace(/-+/g, "-").replace(/^-+|-+$/g, "");
}
function assignPrPageHeadingIds(texts) {
  const usedIds = new Set();
  const slugCounts = new Map();
  return texts.map(text4 => {
    const baseSlug = prPageHeadingSlug(text4);
    const count2 = slugCounts.get(baseSlug) ?? 0;
    slugCounts.set(baseSlug, count2 + 1);
    const baseId = count2 === 0 ? baseSlug : `${baseSlug}-${count2}`;
    let id = baseId;
    let suffix = 1;
    while (usedIds.has(id)) {
      id = `${baseId}-${suffix}`;
      suffix += 1;
    }
    usedIds.add(id);
    return id;
  });
}
function collectTourHeadingLines(lines2) {
  const found = [];
  let inFence = false;
  let fenceChar = "";
  let fenceLength = 0;
  for (const [index, line] of lines2.entries()) {
    const fenceMatch = line.match(FENCE_PATTERN);
    if (fenceMatch !== null) {
      const marker17 = fenceMatch[1];
      if (marker17 === void 0) {
        continue;
      }
      const markerChar = marker17.charAt(0);
      if (!inFence) {
        inFence = true;
        fenceChar = markerChar;
        fenceLength = marker17.length;
      } else if (markerChar === fenceChar && marker17.length >= fenceLength && line.trim() === marker17) {
        inFence = false;
        fenceChar = "";
        fenceLength = 0;
      }
      continue;
    }
    if (inFence) {
      continue;
    }
    const headingMatch = line.match(ATX_HEADING_PATTERN);
    if (headingMatch === null) {
      continue;
    }
    const headingMarker = headingMatch[1];
    const headingText = headingMatch[2];
    if (headingMarker === void 0 || headingText === void 0) {
      continue;
    }
    found.push({
      index,
      depth: headingMarker.length,
      text: headingText
    });
  }
  const idsByLine = prPageHeadingIdsByLine(lines2);
  return found.map(heading => ({
    index: heading.index,
    depth: heading.depth,
    text: heading.text,
    id: idsByLine.get(heading.index) ?? ""
  }));
}
function prPageHeadingIdsByLine(lines2) {
  const headings = [];
  let fenceMarker = null;
  for (const [index, line] of lines2.entries()) {
    const trimmed = line.trimStart();
    const fence = trimmed.match(PR_PAGE_FENCE_PATTERN)?.[1];
    if (fence !== void 0) {
      if (fenceMarker === null) {
        fenceMarker = fence;
      } else if (fence.charAt(0) === fenceMarker.charAt(0) && fence.length >= fenceMarker.length && trimmed.trimEnd() === fence) {
        fenceMarker = null;
      }
      continue;
    }
    if (fenceMarker !== null) {
      continue;
    }
    const text4 = line.match(PR_PAGE_HEADING_PATTERN)?.[2];
    if (text4 !== void 0) {
      headings.push({
        index,
        text: text4.trim()
      });
    }
  }
  const ids = assignPrPageHeadingIds(headings.map(heading => heading.text));
  return new Map(headings.map((heading, position) => [heading.index, ids[position] ?? ""]));
}
function selectTourHeadingLine(headings, selector) {
  const normalizedId = selector.trim().toLowerCase();
  if (normalizedId.length > 0) {
    const byId = headings.find(heading => heading.id === normalizedId);
    if (byId !== void 0) {
      return byId;
    }
  }
  return headings.find(heading => headingMatches(heading.text, selector));
}
function resolveTourSectionReadHeading(args) {
  const headings = collectTourHeadingLines(args.source.split("\n"));
  const matched = selectTourHeadingLine(headings, args.selector);
  if (matched === void 0) {
    return void 0;
  }
  const firstWithSameText = headings.find(candidate => headingMatches(candidate.text, matched.text));
  if (firstWithSameText?.index === matched.index || matched.id.length === 0) {
    return matched.text;
  }
  return matched.id;
}
function findTourSectionLines(lines2, heading) {
  const headings = collectTourHeadingLines(lines2);
  const matched = selectTourHeadingLine(headings, heading);
  if (matched === void 0) {
    return void 0;
  }
  const end = headings.find(candidate => candidate.index > matched.index && candidate.depth <= matched.depth);
  return {
    headingIndex: matched.index,
    endIndex: end?.index ?? lines2.length
  };
}
function readTourSection(args) {
  const lines2 = args.source.split("\n");
  const section = findTourSectionLines(lines2, args.heading);
  return section === void 0 ? void 0 : lines2.slice(section.headingIndex, section.endIndex).join("\n");
}
var TOUR_ARTIFACT_BLOCK_PREFIX, FENCE_PATTERN, ATX_HEADING_PATTERN, PR_PAGE_FENCE_PATTERN, PR_PAGE_HEADING_PATTERN;
var init_pr_code_tour_edit = __esm({
  "../constants/dist/pr-code-tour-edit.js"() {
    "use strict";

    init_artifacts();
    TOUR_ARTIFACT_BLOCK_PREFIX = "<!-- cursor:tour-artifact";
    FENCE_PATTERN = /^\s{0,3}(`{3,}|~{3,})/;
    ATX_HEADING_PATTERN = /^\s{0,3}(#{1,6})\s+(.+?)\s*#*\s*$/;
    PR_PAGE_FENCE_PATTERN = /^(`{3,}|~{3,})/;
    PR_PAGE_HEADING_PATTERN = /^(#{1,6})\s+(.+)$/;
  }
});
function isFileDiffTagName(tagName) {
  const normalized = tagName.replace(/[-_]/g, "").toLowerCase();
  return normalized === "filediff" || normalized === "xmlfilediff" || normalized === "xmldiff";
}
function parseFileDiffAttr(attrs, name17) {
  const match2 = attrs.match(new RegExp(`\\b${name17}=("([^"]+)"|'([^']+)')`));
  return match2?.[2] ?? match2?.[3];
}
function parsePositiveLineNumber(value) {
  const lineNumber = Number(value);
  return Number.isInteger(lineNumber) && lineNumber > 0 ? lineNumber : void 0;
}
function parseFileDiffRangeAttr(value) {
  const match2 = value?.trim().match(/^(\d+)(?:\s*(?:-|\u2013|\u2014|\.\.)\s*(\d+))?$/);
  const startLine = parsePositiveLineNumber(match2?.[1]);
  const endLine = parsePositiveLineNumber(match2?.[2]);
  return {
    ...(startLine === void 0 ? {} : {
      startLine
    }),
    ...(endLine === void 0 ? {} : {
      endLine
    })
  };
}
function parseFileDiffSideAttr(value) {
  const {
    startLine,
    endLine
  } = parseFileDiffRangeAttr(value);
  return startLine === void 0 ? void 0 : {
    startLine,
    endLine: endLine ?? startLine
  };
}
function parseFileDiffAnchorsInLine(line) {
  const anchors = [];
  for (const tagMatch of line.matchAll(FILE_DIFF_TAG_PATTERN)) {
    const tagName = tagMatch[1] ?? "";
    if (!isFileDiffTagName(tagName)) {
      continue;
    }
    const attrs = tagMatch[2] ?? "";
    const path57 = parseFileDiffAttr(attrs, "path") ?? parseFileDiffAttr(attrs, "file");
    if (path57 === void 0 || path57.trim().length === 0) {
      continue;
    }
    const original = parseFileDiffSideAttr(parseFileDiffAttr(attrs, "original"));
    const modified = parseFileDiffSideAttr(parseFileDiffAttr(attrs, "modified"));
    const attrRange = parseFileDiffRangeAttr(parseFileDiffAttr(attrs, "modified") ?? parseFileDiffAttr(attrs, "original"));
    const startLine = parsePositiveLineNumber(parseFileDiffAttr(attrs, "startLine")) ?? attrRange.startLine;
    const endLine = parsePositiveLineNumber(parseFileDiffAttr(attrs, "endLine")) ?? attrRange.endLine;
    anchors.push({
      path: path57.trim(),
      ...(startLine === void 0 ? {} : {
        startLine
      }),
      ...(endLine === void 0 ? {} : {
        endLine
      }),
      ...(original === void 0 ? {} : {
        original
      }),
      ...(modified === void 0 ? {} : {
        modified
      })
    });
  }
  return anchors;
}
function isDiffRefFenceOpening(args) {
  const infoString = args.trimmedLine.slice(args.fenceSequence.length).trim();
  const language = infoString.split(/\s+/)[0];
  return language?.toLowerCase() === "diff-ref";
}
function findClosingFenceLine(args) {
  for (let lineIndex = args.startLineIndex; lineIndex < args.lines.length; lineIndex++) {
    const trimmed = (args.lines[lineIndex] ?? "").trimStart();
    const fenceMatch = trimmed.match(FENCE_PATTERN2);
    if (fenceMatch?.[1] && fenceMatch[1].charAt(0) === args.openingFenceChar && fenceMatch[1].length >= args.openingFenceLength && trimmed.trimEnd() === fenceMatch[1]) {
      return lineIndex;
    }
  }
  return void 0;
}
function parseDiffRefFenceBody(raw) {
  const anchors = [];
  for (const rawLine of raw.trim().split(/\r?\n/)) {
    const line = rawLine.trim();
    if (line.length === 0 || line.startsWith("#")) {
      continue;
    }
    const match2 = line.match(DIFF_REF_LINE_PATTERN);
    if (match2 === null || match2[1] === void 0 || match2[1].length === 0) {
      continue;
    }
    const startLine = Number(match2[2]);
    const endLine = Number(match2[3]);
    anchors.push({
      path: match2[1],
      ...(Number.isInteger(startLine) && startLine > 0 ? {
        startLine
      } : {}),
      ...(Number.isInteger(endLine) && endLine > 0 ? {
        endLine
      } : {})
    });
  }
  return anchors;
}
function parseMediaInLine(line) {
  const media = [];
  const withoutThumbnails = line.replace(LINKED_THUMBNAIL_PATTERN, (_match, alt, _thumbnailUrl, viewerUrl) => {
    media.push({
      kind: "recording",
      alt: alt.trim(),
      url: viewerUrl
    });
    return "";
  });
  const textWithoutMedia = withoutThumbnails.replace(MARKDOWN_IMAGE_PATTERN, (_match, alt, url2) => {
    media.push({
      kind: "image",
      alt: alt.trim(),
      url: url2
    });
    return "";
  });
  return {
    media,
    textWithoutMedia
  };
}
function parsePendingArtifactBlock(lines2, startLineIndex) {
  let payloadEndIndex = startLineIndex + 1;
  while (payloadEndIndex < lines2.length && (lines2[payloadEndIndex] ?? "").trim() !== "-->") {
    payloadEndIndex++;
  }
  const nextLineIndex = Math.min(payloadEndIndex + 1, lines2.length);
  try {
    const payload = JSON.parse(lines2.slice(startLineIndex + 1, payloadEndIndex).join("\n"));
    if (typeof payload === "object" && payload !== null && "path" in payload && typeof payload.path === "string") {
      const alt = "alt" in payload && typeof payload.alt === "string" ? payload.alt : "";
      return {
        media: {
          kind: "pendingArtifact",
          alt,
          path: payload.path
        },
        nextLineIndex
      };
    }
  } catch {}
  return {
    nextLineIndex
  };
}
function breakDownPrCodeTourSections(markdown) {
  const sections = [];
  let current;
  let descriptionDone = false;
  let inFencedBlock = false;
  let openingFenceChar = null;
  let openingFenceLength = 0;
  const appendDescription = text4 => {
    if (current === void 0 || descriptionDone) {
      return;
    }
    const cleaned = stripInlineMarkdown(text4).replace(/\s+/g, " ").trim();
    if (cleaned.length === 0) {
      descriptionDone = current.description.length > 0;
      return;
    }
    const combined = current.description.length === 0 ? cleaned : `${current.description} ${cleaned}`;
    if (combined.length >= MAX_SECTION_DESCRIPTION_CHARS) {
      current.description = `${combined.slice(0, MAX_SECTION_DESCRIPTION_CHARS)}\u2026`;
      descriptionDone = true;
      return;
    }
    current.description = combined;
  };
  const lines2 = markdown.split("\n");
  for (let lineIndex = 0; lineIndex < lines2.length; lineIndex++) {
    const line = lines2[lineIndex] ?? "";
    const trimmed = line.trimStart();
    const fenceMatch = trimmed.match(FENCE_PATTERN2);
    if (fenceMatch?.[1]) {
      const fenceChar = fenceMatch[1].charAt(0);
      if (!inFencedBlock) {
        if (isDiffRefFenceOpening({
          fenceSequence: fenceMatch[1],
          trimmedLine: trimmed
        })) {
          const closeIndex = findClosingFenceLine({
            lines: lines2,
            openingFenceChar: fenceChar,
            openingFenceLength: fenceMatch[1].length,
            startLineIndex: lineIndex + 1
          });
          if (closeIndex !== void 0) {
            current?.anchors.push(...parseDiffRefFenceBody(lines2.slice(lineIndex + 1, closeIndex).join("\n")));
            lineIndex = closeIndex;
            continue;
          }
        }
        inFencedBlock = true;
        openingFenceChar = fenceChar;
        openingFenceLength = fenceMatch[1].length;
      } else if (fenceChar === openingFenceChar && fenceMatch[1].length >= openingFenceLength && trimmed.trimEnd() === fenceMatch[1]) {
        inFencedBlock = false;
        openingFenceChar = null;
        openingFenceLength = 0;
      }
      continue;
    }
    if (inFencedBlock) {
      continue;
    }
    const headingMatch = line.match(CODE_TOUR_BREAKDOWN_HEADING_PATTERN);
    if (headingMatch?.[1] && headingMatch[2]) {
      current = {
        heading: headingMatch[2],
        level: headingMatch[1].length,
        description: "",
        anchors: [],
        media: []
      };
      descriptionDone = false;
      sections.push(current);
      continue;
    }
    if (trimmed.trimEnd() === TOUR_ARTIFACT_BLOCK_PREFIX) {
      const {
        media: media2,
        nextLineIndex
      } = parsePendingArtifactBlock(lines2, lineIndex);
      if (media2 !== void 0) {
        current?.media.push(media2);
      }
      lineIndex = nextLineIndex - 1;
      continue;
    }
    const anchors = parseFileDiffAnchorsInLine(line);
    if (anchors.length > 0) {
      current?.anchors.push(...anchors);
      continue;
    }
    const {
      media,
      textWithoutMedia
    } = parseMediaInLine(line);
    if (media.length > 0) {
      current?.media.push(...media);
    }
    appendDescription(textWithoutMedia);
  }
  return sections;
}
function formatAnchor(anchor) {
  if (anchor.startLine === void 0) {
    return anchor.path;
  }
  return anchor.endLine === void 0 || anchor.endLine === anchor.startLine ? `${anchor.path}:${anchor.startLine}` : `${anchor.path}:${anchor.startLine}-${anchor.endLine}`;
}
function formatCappedList(items, cap) {
  return items.length <= cap ? items.join(",") : `${items.slice(0, cap).join(",")} +${items.length - cap} more`;
}
function formatPrCodeTourSectionSummary(section) {
  const parts = [`${JSON.stringify(section.heading)} [h${section.level}]`];
  if (section.anchors.length > 0) {
    parts.push(`files=${formatCappedList(section.anchors.map(formatAnchor), MAX_SECTION_SUMMARY_ANCHORS)}`);
  }
  if (section.media.length > 0) {
    parts.push(`media=${formatCappedList(section.media.map(item => `${item.kind === "pendingArtifact" ? "pending_artifact" : item.kind}:${JSON.stringify(item.alt)}`), MAX_SECTION_SUMMARY_MEDIA)}`);
  }
  if (section.description.length > 0) {
    parts.push(`\u2014 ${section.description}`);
  }
  return parts.join(" ");
}
var FILE_DIFF_TAG_PATTERN, DIFF_REF_LINE_PATTERN, FENCE_PATTERN2, CODE_TOUR_BREAKDOWN_HEADING_PATTERN, LINKED_THUMBNAIL_PATTERN, MARKDOWN_IMAGE_PATTERN, MAX_SECTION_DESCRIPTION_CHARS, MAX_SECTION_SUMMARY_ANCHORS, MAX_SECTION_SUMMARY_MEDIA;
var init_pr_code_tour_markdown = __esm({
  "../constants/dist/pr-code-tour-markdown.js"() {
    "use strict";

    init_pr_code_tour_edit();
    FILE_DIFF_TAG_PATTERN = /<([A-Za-z][A-Za-z0-9_-]*)\s+([^>]*?)\s*\/?\s*>(?:\s*<\/\1\s*>)?/gi;
    DIFF_REF_LINE_PATTERN = /^\s*([^\s:]+?)(?::(\d+)\s*(?:-|\u2013|\u2014|\.\.)\s*(\d+))?(?:\s+(.+))?\s*$/;
    FENCE_PATTERN2 = /^(`{3,}|~{3,})/;
    CODE_TOUR_BREAKDOWN_HEADING_PATTERN = /^\s{0,3}(#{1,6})\s+(.+?)\s*#*\s*$/;
    LINKED_THUMBNAIL_PATTERN = /\[!\[([^\]]*)\]\(([^)\s]+)[^)]*\)\]\(([^)\s]+)[^)]*\)/g;
    MARKDOWN_IMAGE_PATTERN = /!\[([^\]]*)\]\(([^)\s]+)[^)]*\)/g;
    MAX_SECTION_DESCRIPTION_CHARS = 160;
    MAX_SECTION_SUMMARY_ANCHORS = 6;
    MAX_SECTION_SUMMARY_MEDIA = 4;
  }
});
function isRootProjectDetails(projectDetails) {
  return projectDetails !== void 0 && projectDetails !== null && projectDetails.subagent === void 0 && projectDetails.sideChat === void 0;
}
var STAGED_PROJECT_INIT_DESCRIPTION_MAX_CHARS;
var init_project_conversation = __esm({
  "../constants/dist/project-conversation.js"() {
    "use strict";

    STAGED_PROJECT_INIT_DESCRIPTION_MAX_CHARS = 600;
  }
});
function isProjectSendMessageEnabled(state) {
  return state.isRootProjectConversation === true;
}
var init_project_send_message = __esm({
  "../constants/dist/project-send-message.js"() {
    "use strict";
  }
});
function rewriteScpGitUrl(raw) {
  if (raw.includes("://")) {
    return raw;
  }
  const scpMatch = raw.match(/^[^@/]+@([^:]+):(.+)$/);
  if (scpMatch === null) {
    return raw;
  }
  return `https://${scpMatch[1]}/${scpMatch[2]}`;
}
var init_repo_label = __esm({
  "../constants/dist/repo-label.js"() {
    "use strict";
  }
});
function calculateBackoffDelay(attemptNumber, baseDelayMs, maxDelayMs, randomFn = Math.random) {
  const exponentialDelay = baseDelayMs * 2 ** attemptNumber;
  const cappedDelay = Math.min(exponentialDelay, maxDelayMs);
  return randomFn() * cappedDelay;
}
var init_retry = __esm({
  "../constants/dist/retry.js"() {
    "use strict";
  }
});
var DEV_SMART_MODE_CLASSIFIER_DELAY_MS, DEV_SMART_MODE_CLASSIFIER_DELAY_SECONDS;
var init_smart_mode_classifier = __esm({
  "../constants/dist/smart-mode-classifier.js"() {
    "use strict";

    DEV_SMART_MODE_CLASSIFIER_DELAY_MS = 1e4;
    DEV_SMART_MODE_CLASSIFIER_DELAY_SECONDS = DEV_SMART_MODE_CLASSIFIER_DELAY_MS / 1e3;
  }
});
var SYSTEM_NOTIFICATION_TAG, SYSTEM_NOTIFICATION_OPEN_TAG, SYSTEM_NOTIFICATION_CLOSE_TAG;
var init_system_notification = __esm({
  "../constants/dist/system-notification.js"() {
    "use strict";

    SYSTEM_NOTIFICATION_TAG = "system_notification";
    SYSTEM_NOTIFICATION_OPEN_TAG = `<${SYSTEM_NOTIFICATION_TAG}>`;
    SYSTEM_NOTIFICATION_CLOSE_TAG = `</${SYSTEM_NOTIFICATION_TAG}>`;
  }
});
var init_dist2 = __esm({
  "../constants/dist/index.js"() {
    "use strict";

    init_agent_host_module();
    init_agent_store_display_path();
    init_agent_store_ids();
    init_agent_transport();
    init_cloud_agent();
    init_commit_identity();
    init_composer();
    init_environment_filter();
    init_git_diff();
    init_main_bot_agent_token();
    init_mcp();
    init_connect_scm_prompted();
    init_origin_stages();
    init_permissions();
    init_pr_code_tour_markdown();
    init_project_conversation();
    init_project_send_message();
    init_repo_label();
    init_retry();
    init_smart_mode_classifier();
    init_system_notification();
  }
});
var APP_SECRETS_REQUEST_MCP_SERVER_ID, APP_SECRETS_REQUEST_MCP_TOOL_NAME, APP_SECRETS_PROJECT_DIR_PUNCTUATION, APP_SECRETS_PROJECT_DIR_ALLOWED_CHARACTERS, APP_SECRETS_PROJECT_DIR_FORBIDDEN;
var init_app_secrets_request = __esm({
  "../utils/dist/app-secrets-request.js"() {
    "use strict";

    APP_SECRETS_REQUEST_MCP_SERVER_ID = "cursor-cloud";
    APP_SECRETS_REQUEST_MCP_TOOL_NAME = "request-app-secrets";
    APP_SECRETS_PROJECT_DIR_PUNCTUATION = "._-/()@+~,=&#'!";
    APP_SECRETS_PROJECT_DIR_ALLOWED_CHARACTERS = [...APP_SECRETS_PROJECT_DIR_PUNCTUATION].join(" ");
    APP_SECRETS_PROJECT_DIR_FORBIDDEN = new RegExp(`[^\\p{L}\\p{N}\\p{M} ${APP_SECRETS_PROJECT_DIR_PUNCTUATION.replace(/[\\\]^-]/g, "\\$&")}]`, "u");
  }
});
function isGatewayRequestId(value) {
  return GATEWAY_REQUEST_ID_PATTERN.test(value);
}
var GATEWAY_REQUEST_ID_PATTERN;
var init_gateway_request_id = __esm({
  "../utils/dist/gateway-request-id.js"() {
    "use strict";

    GATEWAY_REQUEST_ID_PATTERN = /^[0-9A-Za-z_-]{1,128}$/;
  }
});