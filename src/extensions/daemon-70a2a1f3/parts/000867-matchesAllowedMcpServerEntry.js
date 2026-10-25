function matchesAllowedMcpServerEntry(serverEntry, server) {
  const builtinRule = normalizeBuiltinServerIdentifier(serverEntry.builtinServer);
  const builtinServer = normalizeBuiltinServerIdentifier(server.builtinServer);
  if (builtinRule !== void 0 || builtinServer !== void 0) {
    return builtinRule !== void 0 && builtinRule === builtinServer;
  }
  const commandPattern = getConfiguredMcpAllowlistField(serverEntry.command);
  const serverUrlPattern = getConfiguredMcpAllowlistField(serverEntry.serverUrl);
  if (commandPattern === void 0 && serverUrlPattern === void 0) {
    return false;
  }
  const passesCommandPolicy = commandPattern === void 0 || server.command !== void 0 && matchesWildcardPattern(commandPattern, server.command);
  const passesServerUrlPolicy = serverUrlPattern === void 0 || server.url !== void 0 && matchesAdminServerUrlPattern(serverUrlPattern, server.url);
  return passesCommandPolicy && passesServerUrlPolicy;
}
function getMatchedAllowedMcpServer(allowedMcpServers, server) {
  return allowedMcpServers?.find(serverEntry => matchesAllowedMcpServerEntry(serverEntry, server));
}
function isAllowedUserExtensionCommandServer(allowedMcpConfiguration, matchedServer, server) {
  return server?.command !== void 0 && server.url === void 0 && matchedServer === void 0 && allowedMcpConfiguration?.allowUserOverrideMcpServers === true;
}
function shouldEnableMcpNetworkControlsConfigForServer({
  allowedMcpConfiguration,
  matchedServer,
  server
}) {
  if (server === void 0) {
    return (allowedMcpConfiguration?.allowedMcpServers?.length ?? 0) > 0;
  }
  if (matchedServer !== void 0) {
    return true;
  }
  return isAllowedUserExtensionCommandServer(allowedMcpConfiguration, matchedServer, server);
}
function resolveMcpNetworkAllowlistForMatchedServer(matchedServer, server, unmatchedServerAllowlist) {
  if (matchedServer === void 0) {
    return unmatchedServerAllowlist;
  }
  return [...(matchedServer.networkAllowlist ?? []), ...(getConfiguredMcpAllowlistField(matchedServer.serverUrl) !== void 0 && server.url !== void 0 ? [server.url] : [])];
}
function resolveMcpNetworkModeForMatchedCommandServer(matchedServer, server) {
  if (getConfiguredMcpAllowlistField(matchedServer?.command) === void 0 || server.command === void 0 || server.url !== void 0) {
    return void 0;
  }
  return parseMcpNetworkMode(matchedServer?.networkMode) ?? "no_sandbox";
}
function resolveMcpNetworkControlsConfigFromAdminPolicy({
  allowedMcpConfiguration,
  server,
  localAgentNetworkAllowlist,
  blockMessage,
  unmatchedServerAllowlist,
  aggregateManagedServerNetworkAllowlists = true,
  stdioPlatform,
  unsandboxUserExtensionStdio
}) {
  const allowedMcpServers = allowedMcpConfiguration?.allowedMcpServers;
  const userExtensionMcpNetworkDenylist = resolveMcpNetworkDenylistForUserExtensionServers(allowedMcpConfiguration);
  const matchedServer = server === void 0 ? void 0 : getMatchedAllowedMcpServer(allowedMcpServers, server);
  const allowedUserExtensionCommandServer = isAllowedUserExtensionCommandServer(allowedMcpConfiguration, matchedServer, server);
  const enabled = shouldEnableMcpNetworkControlsConfigForServer({
    allowedMcpConfiguration,
    matchedServer,
    server
  }) || (server === void 0 ? userExtensionMcpNetworkDenylist !== void 0 : false);
  const mcpNetworkAllowlist = server === void 0 ? aggregateManagedServerNetworkAllowlists ? allowedMcpServers?.flatMap(serverEntry => serverEntry.networkAllowlist ?? []) : void 0 : allowedUserExtensionCommandServer ? [] : resolveMcpNetworkAllowlistForMatchedServer(matchedServer, server, unmatchedServerAllowlist);
  const isWindowsStdio = stdioPlatform === "win32";
  const gateAllowsUnsandbox = unsandboxUserExtensionStdio === true;
  const shouldUnsandboxUserExtensionStdio = allowedUserExtensionCommandServer && isWindowsStdio && gateAllowsUnsandbox;
  let mcpNetworkMode;
  if (server === void 0) {
    mcpNetworkMode = void 0;
  } else if (shouldUnsandboxUserExtensionStdio) {
    mcpNetworkMode = "no_sandbox";
  } else if (allowedUserExtensionCommandServer) {
    mcpNetworkMode = "allow_all";
  } else {
    mcpNetworkMode = resolveMcpNetworkModeForMatchedCommandServer(matchedServer, server);
  }
  const mcpNetworkDenylist = server === void 0 || allowedUserExtensionCommandServer ? userExtensionMcpNetworkDenylist : void 0;
  return {
    enabled,
    mcpNetworkAllowlist,
    ...(mcpNetworkMode !== void 0 ? {
      mcpNetworkMode
    } : {}),
    ...(mcpNetworkDenylist !== void 0 ? {
      mcpNetworkDenylist
    } : {}),
    ...(localAgentNetworkAllowlist !== void 0 ? {
      localAgentNetworkAllowlist
    } : {}),
    ...(blockMessage !== void 0 ? {
      blockMessage
    } : {}),
    ...(shouldUnsandboxUserExtensionStdio ? {
      win32UserExtensionUnsandbox: true
    } : {})
  };
}
function getStdioMcpSandboxConfig(networkControlsConfig) {
  if (networkControlsConfig?.enabled !== true) {
    return void 0;
  }
  if (networkControlsConfig.mcpNetworkMode === "no_sandbox") {
    return void 0;
  }
  return networkControlsConfig;
}
var BIGINT_ZERO2, BIGINT_EIGHT2, BIGINT_SIXTEEN2, IPV4_LOW_HEXTET_MASK2, parsedDomainPatternMemo, hostIpAddressMemo, CLIENT_METRIC_PROVIDER_HOSTS, MCP_NETWORK_CONTROLS_BLOCK_MESSAGE, DNS_LABEL_PATTERN, HOSTNAME_ALLOWLIST_PATTERN_REGEX, WILDCARD_HOST_ALLOWLIST_PATTERN_REGEX, IPV4_SEGMENT_PATTERN, IPV4_LITERAL_REGEX, IPV6_LITERAL_REGEX, CIDR_ALLOWLIST_PATTERN_REGEX, VALUE_MEMO_LIMIT, normalizedAllowlistPatternMemo, adminServerUrlParseMemo;
var init_mcp_url_utils = __esm({
  "../mcp-core/dist/transport/mcp-url-utils.js"() {
    "use strict";

    BIGINT_ZERO2 = BigInt(0);
    BIGINT_EIGHT2 = BigInt(8);
    BIGINT_SIXTEEN2 = BigInt(16);
    IPV4_LOW_HEXTET_MASK2 = BigInt(65535);
    parsedDomainPatternMemo = new Map();
    hostIpAddressMemo = new Map();
    CLIENT_METRIC_PROVIDER_HOSTS = new Set(["airtable.com", "anysphere.co", "api.aws", "apify.com", "asana.com", "ashbyhq.com", "atlassian.com", "atlassian.net", "azuredatabricks.net", "box.com", "buildkite.com", "calendly.com", "canva.com", "clickhouse.cloud", "clickup.com", "cloudflare.com", "composio.dev", "context7.com", "cursor.com", "cursor.sh", "cursorapi.com", "databricks.com", "datadoghq.com", "datadoghq.eu", "ddog-gov.com", "dropbox.com", "elevenlabs.io", "exa.ai", "figma.com", "firecrawl.dev", "github.com", "githubcopilot.com", "gitlab.com", "google.com", "googleapis.com", "granola.ai", "hex.tech", "hubspot.com", "huggingface.co", "intercom.com", "linear.app", "monday.com", "neon.tech", "notion.com", "plain.com", "posthog.com", "prisma.io", "railway.com", "ramp.com", "render.com", "salesforce.com", "sentry.dev", "sentry.io", "slack.com", "snowflakecomputing.com", "spacelift.io", "statsig.com", "stripe.com", "supabase.com", "todoist.net", "vercel.com", "workos.com", "x.ai", "x.com", "zapier.com"]);
    MCP_NETWORK_CONTROLS_BLOCK_MESSAGE = "Blocked by MCP Network Admin Server Controls";
    DNS_LABEL_PATTERN = "[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?";
    HOSTNAME_ALLOWLIST_PATTERN_REGEX = new RegExp(`^(?:${DNS_LABEL_PATTERN}\\.)*${DNS_LABEL_PATTERN}$`);
    WILDCARD_HOST_ALLOWLIST_PATTERN_REGEX = new RegExp(`^\\*\\.(?:${DNS_LABEL_PATTERN}\\.)*${DNS_LABEL_PATTERN}$`);
    IPV4_SEGMENT_PATTERN = "(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)";
    IPV4_LITERAL_REGEX = new RegExp(`^${IPV4_SEGMENT_PATTERN}(?:\\.${IPV4_SEGMENT_PATTERN}){3}$`);
    IPV6_LITERAL_REGEX = /^[0-9a-f:]+$/;
    CIDR_ALLOWLIST_PATTERN_REGEX = new RegExp(`^(?:${IPV4_SEGMENT_PATTERN}(?:\\.${IPV4_SEGMENT_PATTERN}){3}|[0-9a-f:]+)\\/\\d{1,3}$`);
    VALUE_MEMO_LIMIT = 2048;
    normalizedAllowlistPatternMemo = new Map();
    adminServerUrlParseMemo = new Map();
  }
});
function isCursorInProcessMcpProviderServer(server) {
  return server.url?.startsWith(CURSOR_MCP_PROVIDER_URL_PREFIX) === true;
}
function normalizeCommandPattern(pattern) {
  const normalized = pattern?.trim();
  return normalized === void 0 || normalized.length === 0 ? void 0 : normalized;
}
function normalizeServerUrlPattern(pattern) {
  const normalized = pattern?.trim();
  return normalized === void 0 || normalized.length === 0 ? void 0 : normalized;
}
function matchesDeniedMcpServerEntry(server, deniedMcpServers, options2) {
  const matchesServerUrl = options2?.matchesServerUrlPattern ?? matchesAdminServerUrlPattern;
  return (deniedMcpServers ?? []).some(serverEntry => {
    const commandPattern = normalizeCommandPattern(serverEntry.command);
    const serverUrlPattern = normalizeServerUrlPattern(serverEntry.serverUrl);
    const hasCommandPattern = commandPattern !== void 0;
    const hasServerUrlPattern = serverUrlPattern !== void 0;
    if (!hasCommandPattern && !hasServerUrlPattern) {
      return false;
    }
    const passesCommandPolicy = commandPattern === void 0 || server.command !== void 0 && matchesWildcardPattern(commandPattern, server.command);
    const passesServerUrlPolicy = serverUrlPattern === void 0 || server.url !== void 0 && matchesServerUrl(serverUrlPattern, server.url);
    return passesCommandPolicy && passesServerUrlPolicy;
  });
}
function matchesExplicitAdminAllowlistEntry(server, allowedMcpServers, options2) {
  return allowedMcpServers.length > 0 && matchesConfiguredAllowedMcpServerEntry(server, allowedMcpServers, options2);
}
function matchesConfiguredAllowedMcpServerEntry(server, allowedMcpServers, options2) {
  const matchesServerUrl = options2?.matchesServerUrlPattern ?? matchesAdminServerUrlPattern;
  return allowedMcpServers.some(serverEntry => {
    const commandPattern = normalizeCommandPattern(serverEntry.command);
    const serverUrlPattern = normalizeServerUrlPattern(serverEntry.serverUrl);
    const hasCommandPattern = commandPattern !== void 0;
    const hasServerUrlPattern = serverUrlPattern !== void 0;
    if (!hasCommandPattern && !hasServerUrlPattern) {
      return false;
    }
    const passesCommandPolicy = commandPattern === void 0 || server.command !== void 0 && matchesWildcardPattern(commandPattern, server.command);
    const passesServerUrlPolicy = serverUrlPattern === void 0 || server.url !== void 0 && matchesServerUrl(serverUrlPattern, server.url);
    return passesCommandPolicy && passesServerUrlPolicy;
  });
}
function isMcpServerAllowedByAdminPolicy(server, config2, options2) {
  if (config2 === void 0) {
    return true;
  }
  if (config2.disableAll === true) {
    return false;
  }
  if (isCursorInProcessMcpProviderServer(server)) {
    return true;
  }
  const allowedMcpServers = config2.allowedMcpServers ?? [];
  if (allowedMcpServers.length === 0 && config2.allowUserOverrideMcpServers !== true) {
    return true;
  }
  if (matchesExplicitAdminAllowlistEntry(server, allowedMcpServers, options2)) {
    return true;
  }
  if (config2.allowUserOverrideMcpServers === true) {
    return !matchesDeniedMcpServerEntry(server, config2.deniedMcpServers, options2);
  }
  return false;
}
var CURSOR_MCP_PROVIDER_URL_PREFIX;
var init_admin_mcp_policy = __esm({
  "../mcp-core/dist/admin-mcp-policy.js"() {
    "use strict";

    init_mcp_url_utils();
    CURSOR_MCP_PROVIDER_URL_PREFIX = "mcp-provider://";
  }
});
function deduplicateStrings(values) {
  return [...new Set(values)];
}
function normalizeName(name17) {
  return name17.trim().toLowerCase();
}
function normalizeNames(names3) {
  return (names3 ?? []).map(normalizeName).filter(name17 => name17.length > 0);
}
function isToolNameInAllowlist(name17, tools) {
  const normalized = normalizeName(name17);
  if (normalized.length === 0) {
    return false;
  }
  return tools.some(tool => normalizeName(tool) === normalized);
}
function inferAdminToolPolicyFromAllowlist({
  mode,
  tools
}) {
  const normalizedTools = normalizeNames(tools);
  const normalizedMode = mode === void 0 ? void 0 : normalizeName(mode);
  if (normalizedMode === "all") {
    return {
      mode: "all"
    };
  }
  if (normalizedMode === "reads") {
    return {
      mode: "reads"
    };
  }
  if (normalizedMode === "custom") {
    return normalizedTools.length > 0 ? {
      mode: "custom",
      tools: normalizedTools
    } : {
      mode: "all"
    };
  }
  return normalizedTools.length > 0 ? {
    mode: "custom",
    tools: normalizedTools
  } : {
    mode: "all"
  };
}
function isMcpToolAllowedByAdminToolPolicy(policy, tool) {
  switch (policy.mode) {
    case "all":
      return true;
    case "custom":
      return isToolNameInAllowlist(tool.name, policy.tools);
    case "reads":
      return isDeclaredReadOnlyMcpTool(tool.annotations);
    default:
      {
        const _exhaustive = policy;
        return _exhaustive;
      }
  }
}
function flattenAdminToolPolicy(serverName, policy) {
  switch (policy.mode) {
    case "all":
      return [`${serverName}:*`];
    case "custom":
      return policy.tools.map(tool => `${serverName}:${tool}`);
    case "reads":
      return [];
    default:
      {
        const _exhaustive = policy;
        return _exhaustive;
      }
  }
}
function resolvePerMcpToolAllowlist(allowedMcpServers) {
  return (allowedMcpServers ?? []).flatMap(serverEntry => {
    const serverName = serverEntry.name === void 0 ? "" : normalizeName(serverEntry.name);
    if (serverName.length === 0) {
      return [];
    }
    const policy = inferAdminToolPolicyFromAllowlist({
      mode: serverEntry.toolAllowlistMode,
      tools: serverEntry.toolAllowlist
    });
    return [{
      name: serverName,
      policy,
      flattened: flattenAdminToolPolicy(serverName, policy)
    }];
  });
}
function resolveAdminMcpToolAllowlistConfig({
  autoRunControls,
  allowedMcpServers
}) {
  const legacyAutoRunMcpToolAllowlist = autoRunControls?.enabled === true ? autoRunControls.mcpToolAllowlist ?? [] : [];
  const perServer = resolvePerMcpToolAllowlist(allowedMcpServers);
  return {
    tools: deduplicateStrings([...perServer.flatMap(entry => [...entry.flattened]), ...legacyAutoRunMcpToolAllowlist]),
    policies: perServer.map(entry => ({
      name: entry.name,
      policy: entry.policy
    }))
  };
}
var init_admin_mcp_tool_allowlist = __esm({
  "../mcp-core/dist/admin-mcp-tool-allowlist.js"() {
    "use strict";

    init_mcp_tool_annotations();
    init_mcp_url_utils();
  }
});
var AsyncCache;
var init_async_cache = __esm({
  "../mcp-core/dist/async-cache.js"() {
    "use strict";

    AsyncCache = class {
      constructor(ttl = 1e3 * 60 * 60 * 24) {
        this.ttl = ttl;
        this.staleDirty = false;
        this.refreshGeneration = 0;
      }
      async get(fetcher) {
        const now2 = performance.now();
        if (this.state && this.state.expiresAt > now2 && !this.staleDirty) {
          return this.state.value;
        }
        if (this.staleDirty && this.state) {
          const staleValue = this.state.value;
          if (!this.refreshInFlight) {
            const gen = this.refreshGeneration;
            let refreshPromise;
            refreshPromise = (async () => {
              try {
                const value2 = await fetcher();
                if (gen !== this.refreshGeneration) {
                  return;
                }
                this.state = {
                  expiresAt: performance.now() + this.ttl,
                  value: value2
                };
                this.staleDirty = false;
              } catch {} finally {
                if (refreshPromise && this.refreshInFlight === refreshPromise) {
                  this.refreshInFlight = void 0;
                }
              }
            })();
            this.refreshInFlight = refreshPromise;
          }
          return staleValue;
        }
        const value = await fetcher();
        this.state = {
          expiresAt: performance.now() + this.ttl,
          value
        };
        this.staleDirty = false;
        return value;
      }
      invalidate() {
        this.refreshGeneration++;
        this.state = void 0;
        this.staleDirty = false;
        this.refreshInFlight = void 0;
      }
      invalidateKeepingStale() {
        if (!this.state) {
          return;
        }
        this.staleDirty = true;
      }
    };
  }
});
function isTimeoutErrorMessage(message) {
  return /\b(timeout|timed out|deadline exceeded)\b/i.test(message);
}
var init_error_message_utils = __esm({
  "../mcp-core/dist/transport/error-message-utils.js"() {
    "use strict";
  }
});
function extractHttpStatusCodeFromObject(error3) {
  const httpCode = error3.code;
  const message = error3 instanceof Error ? error3.message : typeof error3.message === "string" ? error3.message : "";
  const match2 = message.match(/\(HTTP (\d+)\)|Non-200 status code \((\d+)\)|\bHTTP\s+(\d{3})\b/i);
  const matchedStatus = match2?.[1] ?? match2?.[2] ?? match2?.[3];
  const messageHttpCode = matchedStatus !== void 0 ? parseInt(matchedStatus, 10) : void 0;
  if (typeof httpCode === "number" && httpCode >= 100) {
    if (messageHttpCode !== void 0 && RETRYABLE_HTTP_STATUS_CODES.has(messageHttpCode) && !RETRYABLE_HTTP_STATUS_CODES.has(httpCode)) {
      return messageHttpCode;
    }
    return httpCode;
  }
  if (typeof httpCode === "string" && /^\d{3}$/.test(httpCode)) {
    const parsed = Number.parseInt(httpCode, 10);
    return parsed >= 100 && parsed <= 599 ? parsed : messageHttpCode;
  }
  return messageHttpCode;
}
function extractHttpStatusCode(error3) {
  if (!error3 || typeof error3 !== "object") {
    return void 0;
  }
  const direct = extractHttpStatusCodeFromObject(error3);
  if (direct !== void 0) {
    return direct;
  }
  const cause = error3.cause;
  if (cause && typeof cause === "object") {
    return extractHttpStatusCodeFromObject(cause);
  }
  return void 0;
}
var RETRYABLE_HTTP_STATUS_CODES, STDIO_CONNECT_STDERR_CAPTURE_MAX_BYTES;
var init_reconnect_manager = __esm({
  "../mcp-core/dist/transport/reconnect-manager.js"() {
    "use strict";

    init_error_message_utils();
    RETRYABLE_HTTP_STATUS_CODES = new Set([429, 502, 503, 504]);
    STDIO_CONNECT_STDERR_CAPTURE_MAX_BYTES = 8192;
  }
});
function mcpToolDialTransport(config2) {
  if (config2 === void 0) {
    return "unknown";
  }
  if ("url" in config2 && config2.url.length > 0) {
    return getRestMcpProviderIdForUrlPath(config2.url) !== void 0 ? "rest_mcp" : "streamable_http";
  }
  if ("command" in config2) {
    return "stdio";
  }
  return "unknown";
}
function mcpToolDialAttemptLabels(args) {
  const httpStatus = args.httpStatus ?? (args.error !== void 0 ? extractHttpStatusCode(args.error) : void 0);
  if (httpStatus !== void 0 && Number.isInteger(httpStatus) && httpStatus >= 100 && httpStatus <= 599) {
    return {
      error_class: "http",
      error_code: String(httpStatus),
      transport: args.transport
    };
  }
  if (args.error !== void 0 || args.failed === true) {
    return {
      error_class: "other",
      error_code: "exception",
      transport: args.transport
    };
  }
  if (args.isError === true) {
    return {
      error_class: "payload",
      error_code: "is_error",
      transport: args.transport
    };
  }
  return {
    error_class: "none",
    error_code: "none",
    transport: args.transport
  };
}
function mcpToolGrpcAttemptLabels(args) {
  if (args.notSent) {
    return {
      error_class: "not_sent",
      error_code: "not_sent",
      transport: args.transport
    };
  }
  return {
    error_class: "grpc",
    error_code: args.code,
    transport: args.transport
  };
}
var MCP_TOOL_ATTEMPT_METRIC;
var init_tool_call_attempt = __esm({
  "../mcp-core/dist/tool-call-attempt.js"() {
    "use strict";

    init_dist2();
    init_reconnect_manager();
    MCP_TOOL_ATTEMPT_METRIC = "mcp_tool.attempt";
  }
});
async function collectPaginatedMcpList(args) {
  const items = [];
  const seenCursors = new Set();
  let cursor;
  for (let pageCount = 1;; pageCount++) {
    const page = await args.fetchPage(cursor);
    const pageItems = args.itemsOf(page);
    items.push(...pageItems);
    const nextCursor = args.nextCursorOf(page);
    if (!nextCursor || seenCursors.has(nextCursor)) {
      return items;
    }
    if (pageCount >= MAX_MCP_LIST_PAGES) {
      throw new Error(`MCP list did not end after ${MAX_MCP_LIST_PAGES} pages; refusing to keep paging`);
    }
    seenCursors.add(nextCursor);
    cursor = nextCursor;
  }
}
var MAX_MCP_LIST_PAGES;
var init_collect_paginated_mcp_list = __esm({
  "../mcp-core/dist/collect-paginated-mcp-list.js"() {
    "use strict";

    MAX_MCP_LIST_PAGES = 1e3;
  }
});
var init_environment_mcp_policy = __esm({
  "../mcp-core/dist/environment-mcp-policy.js"() {
    "use strict";

    init_mcp_url_utils();
  }
});
var init_logger2 = __esm({
  "../mcp-core/dist/logger.js"() {
    "use strict";
  }
});
function compactLogMetadata(value) {
  return Object.fromEntries(Object.entries(value).filter(([, entry]) => entry !== void 0));
}
function snapshotUrlPartsForLog(url2) {
  try {
    const parsed = new URL(url2);
    return {
      host: parsed.host,
      origin: parsed.origin,
      pathname: parsed.pathname
    };
  } catch {
    return {
      host: null,
      origin: null,
      pathname: null
    };
  }
}
function snapshotUrlForLog(url2, options2) {
  const parts = snapshotUrlPartsForLog(url2);
  const includePath = options2?.includePath !== false;
  return {
    host: parts.host,
    origin: parts.origin,
    path: includePath ? parts.pathname : null
  };
}
function snapshotServerUrlForLog(url2, options2) {
  return snapshotUrlForLog(url2, options2);
}
var init_log_metadata = __esm({
  "../mcp-core/dist/log-metadata.js"() {
    "use strict";

    init_logger2();
  }
});
var init_base64url = __esm({
  "../mcp-core/dist/oauth/base64url.js"() {
    "use strict";
  }
});
var init_mcp_oauth_keys = __esm({
  "../mcp-core/dist/oauth/mcp-oauth-keys.js"() {
    "use strict";

    init_mcp_url_utils();
    init_base64url();
    init_base64url();
  }
});
function buildOAuthTokensSnapshotForLog(tokens, options2) {
  const accessToken = tokens?.access_token;
  const accessTokenLen = typeof accessToken === "string" ? accessToken.length : 0;
  const refreshTokenPresent = Boolean(tokens?.refresh_token);
  const expiresInSec = typeof tokens?.expires_in === "number" && Number.isFinite(tokens.expires_in) ? tokens.expires_in : null;
  const expiresAtTimestamp = options2?.expiresInIsFresh && expiresInSec !== null ? Date.now() + Math.round(expiresInSec * 1e3) : null;
  const grantedScope = typeof tokens?.scope === "string" && tokens.scope.length > 0 ? tokens.scope : null;
  return {
    accessTokenLen,
    refreshTokenPresent,
    expiresAtTimestamp,
    grantedScope
  };
}
var init_oauth_log_events = __esm({
  "../mcp-core/dist/oauth-log-events.js"() {
    "use strict";

    init_log_metadata();
    init_mcp_oauth_keys();
  }
});
function hashMcpOAuthValueForLog(value) {
  if (!value) {
    return void 0;
  }
  return (0, import_crypto.createHash)("sha256").update(value).digest("hex").slice(0, 12);
}
function hashMcpOAuthStringArrayForLog(values) {
  if (!values || values.length === 0) {
    return void 0;
  }
  return hashMcpOAuthValueForLog(JSON.stringify([...values].sort()));
}
function buildOAuthClientInformationSnapshotForLog(clientInformation) {
  return {
    clientIdHash: hashMcpOAuthValueForLog(clientInformation?.client_id),
    hasClientSecret: (clientInformation?.client_secret ?? "").length > 0,
    redirectUrisHash: hashMcpOAuthStringArrayForLog(clientInformation?.redirect_uris),
    redirectUriCount: clientInformation?.redirect_uris?.length ?? 0
  };
}
function classifyNetworkError(args) {
  const normalized = args.message?.toLowerCase();
  const normalizedCode = args.code?.toLowerCase();
  if (normalized?.includes("timed out") || normalized?.includes("timeout") || normalized?.includes("etimedout") || normalizedCode === "etimedout") {
    return "timeout";
  }
  if (normalized?.includes("enotfound") || normalized?.includes("eai_again") || normalized?.includes("dns") || normalizedCode === "enotfound" || normalizedCode === "eai_again") {
    return "dns";
  }
  if (normalized?.includes("certificate") || normalized?.includes("tls") || normalized?.includes("ssl")) {
    return "tls";
  }
  if (normalized?.includes("econnreset") || normalized?.includes("connection reset") || normalizedCode === "econnreset") {
    return "connection_reset";
  }
  if (normalized?.includes("econnrefused") || normalized?.includes("connection refused") || normalizedCode === "econnrefused") {
    return "connection_refused";
  }
  return void 0;
}
function readNestedRecordValue(value, path57) {
  let current = value;
  for (const key of path57) {
    if (typeof current !== "object" || current === null || !(key in current)) {
      return void 0;
    }
    current = current[key];
  }
  return current;
}
function firstString(value, keys) {
  for (const key of keys) {
    if (typeof readNestedRecordValue(value, key.split(".")) === "string") {
      return readNestedRecordValue(value, key.split("."));
    }
  }
  return void 0;
}
function readSdkOAuthErrorCode(error3) {
  if (!error3 || typeof error3 !== "object") {
    return void 0;
  }
  const errorCode3 = error3.errorCode;
  return typeof errorCode3 === "string" ? errorCode3 : void 0;
}
function firstNumber(value, keys) {
  for (const key of keys) {
    const candidate = readNestedRecordValue(value, key.split("."));
    if (typeof candidate === "number" && Number.isFinite(candidate)) {
      return candidate;
    }
  }
  return void 0;
}
function parseHttpStatusFromErrorMessage(message) {
  if (!message) {
    return void 0;
  }
  const match2 = message.match(/\(HTTP (\d+)\)|Non-200 status code \((\d+)\)|\bHTTP\s+(\d{3})\b/i);
  const matchedStatus = match2?.[1] ?? match2?.[2] ?? match2?.[3];
  if (!matchedStatus) {
    return void 0;
  }
  const parsed = Number.parseInt(matchedStatus, 10);
  return Number.isNaN(parsed) ? void 0 : parsed;
}
function usefulErrorMessage(error3) {
  if (error3 instanceof Error) {
    const raw = error3.message;
    if (raw && raw !== error3.name) {
      return sanitizeErrorMessageForLog(raw);
    }
    return void 0;
  }
  if (error3 != null) {
    const raw = String(error3);
    return raw ? sanitizeErrorMessageForLog(raw) : void 0;
  }
  return void 0;
}
function readCause(error3) {
  if (!error3 || typeof error3 !== "object") {
    return void 0;
  }
  return error3.cause;
}
function buildCauseChainForLog(error3, maxDepth = 4) {
  const parts = [];
  let current = error3;
  for (let depth = 0; depth < maxDepth && current != null; depth++) {
    if (current instanceof Error) {
      const message = usefulErrorMessage(current);
      parts.push(message ? `${current.name}: ${message}` : current.name);
      current = readCause(current);
      continue;
    }
    parts.push(sanitizeErrorMessageForLog(String(current)));
    break;
  }
  return parts.length > 1 ? parts.join(" > ") : void 0;
}
function isSensitiveErrorSummaryKey(key) {
  const normalized = key.toLowerCase();
  return normalized === "code" || normalized === "authorization" || normalized.includes("token") || normalized.includes("secret") || normalized.includes("password") || normalized.includes("assertion") || normalized.includes("verifier") || normalized.includes("challenge") || SENSITIVE_ERROR_SUMMARY_KEY_PATTERN.test(normalized);
}
function redactSensitiveText(value) {
  return value.replace(/(authorization[^:=\r\n]{0,32}[:=]\s*["']?)(?:[A-Za-z][\w.~+/-]*[ \t]+)?[^"',\s&}]+/gi, `$1${REDACTED_LOG_VALUE}`).replace(/((?:access_token|refresh_token|id_token|client_secret|code|password|assertion|token|secret)[^:=\r\n]{0,32}[:=]\s*["']?)([^"',\s&}]+)/gi, `$1${REDACTED_LOG_VALUE}`).replace(/(\bBearer\s+)([A-Za-z0-9\-._~+/]+=*)/gi, `$1${REDACTED_LOG_VALUE}`);
}
function truncateLogValue(value, maxLength = 256) {
  return value.length > maxLength ? `${value.slice(0, Math.max(0, maxLength - 3))}...` : value;
}
function sanitizeErrorMessageForLog(value, options2) {
  return truncateLogValue(redactSensitiveText(value), options2?.maxLength);
}
function sanitizeStructuredValueForLog(value) {
  return sanitizeStructuredValue(value);
}
function sanitizeStructuredValue(value) {
  if (typeof value === "string") {
    return truncateLogValue(redactSensitiveText(value));
  }
  if (value === void 0) {
    return void 0;
  }
  try {
    const serialized = JSON.stringify(value, (key, nestedValue) => {
      if (key && isSensitiveErrorSummaryKey(key)) {
        return REDACTED_LOG_VALUE;
      }
      if (typeof nestedValue === "string") {
        return redactSensitiveText(nestedValue);
      }
      return nestedValue;
    });
    if (!serialized) {
      return void 0;
    }
    return truncateLogValue(serialized);
  } catch {
    return void 0;
  }
}
function extractResponseFromFetchError(error3) {
  if (!error3 || typeof error3 !== "object") {
    return void 0;
  }
  const candidates = [error3.response, error3.cause?.response];
  for (const candidate of candidates) {
    if (candidate && typeof candidate === "object" && "status" in candidate && typeof candidate.status === "number" && "headers" in candidate && typeof candidate.headers?.get === "function") {
      return candidate;
    }
  }
  return void 0;
}
function getMcpOAuthErrorLogMetadata(error3) {
  const cause = readCause(error3);
  const errorName = error3 instanceof Error ? error3.name : error3 != null ? typeof error3 : void 0;
  const causeName = cause instanceof Error ? cause.name : void 0;
  const causeMessage = usefulErrorMessage(cause);
  const errorMessage4 = usefulErrorMessage(error3) ?? causeMessage;
  const systemErrorCode = firstString(error3, ["code", "cause.code"]);
  const oauthErrorCode = readSdkOAuthErrorCode(error3) ?? readSdkOAuthErrorCode(cause) ?? firstString(error3, ["errorCode", "error", "cause.errorCode", "cause.error", "body.error", "response.body.error"]);
  const httpStatus = firstNumber(error3, ["status", "statusCode", "response.status", "response.statusCode", "cause.status", "cause.statusCode", "cause.response.status", "cause.response.statusCode"]) ?? parseHttpStatusFromErrorMessage(errorMessage4) ?? parseHttpStatusFromErrorMessage(causeMessage);
  const errorResponseSummary = sanitizeStructuredValue(readNestedRecordValue(error3, ["response", "body"]) ?? readNestedRecordValue(error3, ["body"]) ?? readNestedRecordValue(error3, ["data"]) ?? readNestedRecordValue(error3, ["cause", "body"]) ?? readNestedRecordValue(error3, ["cause", "response", "body"]));
  const networkClassification = classifyNetworkError({
    message: errorMessage4,
    code: systemErrorCode
  });
  const sdkErrorKind = oauthErrorCode ? "oauth_error" : networkClassification ? "auth_transport_error" : errorMessage4 ? "generic_error" : void 0;
  return compactLogMetadata({
    errorName,
    errorMessage: errorMessage4,
    errorType: error3 != null ? typeof error3 : void 0,
    httpStatus,
    oauthErrorCode,
    errorResponseSummary,
    networkClassification,
    causeName,
    causeMessage,
    causeChain: buildCauseChainForLog(error3),
    sdkErrorKind
  });
}
function emitMcpOAuthLifecycleLog(args) {
  const message = args.message ?? EVENT_MESSAGES[args.event];
  const metadata = {
    event: args.event,
    cursorMcp: {
      oauth: compactLogMetadata({
        ...args.metadata
      })
    }
  };
  const level = args.level ?? "info";
  if (level === "error") {
    args.logger.error?.(message, args.error, metadata);
    return;
  }
  if (level === "warn") {
    args.logger.warn?.(message, metadata);
    return;
  }
  if (level === "debug") {
    args.logger.debug?.(message, metadata);
    return;
  }
  args.logger.info?.(message, metadata);
}
var import_crypto, REDACTED_LOG_VALUE, SENSITIVE_ERROR_SUMMARY_KEY_PATTERN, EVENT_MESSAGES;
var init_oauth_logging = __esm({
  "../mcp-core/dist/oauth-logging.js"() {
    "use strict";

    import_crypto = require("crypto");
    init_log_metadata();
    init_log_metadata();
    init_oauth_log_events();
    REDACTED_LOG_VALUE = "[REDACTED]";
    SENSITIVE_ERROR_SUMMARY_KEY_PATTERN = /(^|_|-)(token|secret|password|assertion|authorization|verifier|challenge|code)(_|-|$)/i;
    EVENT_MESSAGES = {
      mcp_oauth_provider_initialized: "MCP OAuth provider initialized",
      mcp_oauth_tokens_loaded: "MCP OAuth tokens loaded",
      mcp_oauth_tokens_saved: "MCP OAuth tokens saved",
      mcp_oauth_callback_completion: "MCP OAuth callback exchange completed",
      mcp_oauth_client_info_loaded: "MCP OAuth client information loaded",
      mcp_oauth_client_info_saved: "MCP OAuth client information saved",
      mcp_oauth_refresh_prepare: "MCP OAuth refresh prepared",
      mcp_oauth_refresh_error_release: "MCP OAuth refresh error released",
      mcp_oauth_state_transition: "MCP OAuth state transition",
      mcp_oauth_credentials_invalidated: "MCP OAuth credentials invalidated"
    };
  }
});
function isMcpHttpRequestLike(value) {
  return typeof value === "object" && value !== null && "url" in value && typeof value.url === "string";
}
function resolveRequestUrl(input) {
  if (typeof input === "string") {
    return input;
  }
  if (input instanceof URL) {
    return input.toString();
  }
  return input.url;
}
function buildMergedHeaders(input, init) {
  const merged = new Headers(isMcpHttpRequestLike(input) ? input.headers : void 0);
  const extra = new Headers(init?.headers);
  extra.forEach((value, key) => {
    merged.set(key, value);
  });
  return merged;
}
function getHeaderNames(headers) {
  const names3 = [];
  headers.forEach((_value, key) => {
    names3.push(key);
  });
  return names3.sort();
}
function parseContentLength(value) {
  if (value === null) {
    return null;
  }
  const parsed = Number.parseInt(value, 10);
  return Number.isNaN(parsed) ? null : parsed;
}
function summarizeBody(body, headers) {
  if (body === void 0 || body === null) {
    return {
      kind: "none",
      bytes: 0,
      contentLength: parseContentLength(headers.get("content-length"))
    };
  }
  if (typeof body === "string") {
    const bodyBytes = new TextEncoder().encode(body).length;
    return {
      kind: "text",
      bytes: bodyBytes,
      contentLength: parseContentLength(headers.get("content-length")) ?? bodyBytes
    };
  }
  if (body instanceof URLSearchParams) {
    const serialized = body.toString();
    const bodyBytes = new TextEncoder().encode(serialized).length;
    return {
      kind: "text",
      bytes: bodyBytes,
      contentLength: parseContentLength(headers.get("content-length")) ?? bodyBytes
    };
  }
  if (body instanceof Blob) {
    return {
      kind: "blob",
      bytes: body.size,
      contentLength: parseContentLength(headers.get("content-length")) ?? body.size
    };
  }
  if (body instanceof ArrayBuffer) {
    return {
      kind: "binary",
      bytes: body.byteLength,
      contentLength: parseContentLength(headers.get("content-length")) ?? body.byteLength
    };
  }
  if (ArrayBuffer.isView(body)) {
    return {
      kind: "binary",
      bytes: body.byteLength,
      contentLength: parseContentLength(headers.get("content-length")) ?? body.byteLength
    };
  }
  if (typeof body === "object" && body !== null) {
    if ("getReader" in body || Symbol.asyncIterator in body) {
      return {
        kind: "stream",
        bytes: null,
        contentLength: parseContentLength(headers.get("content-length"))
      };
    }
  }
  return {
    kind: "unknown",
    bytes: null,
    contentLength: parseContentLength(headers.get("content-length"))
  };
}
function extractFormValue(body, fieldName) {
  for (const pair of body.split("&")) {
    const separatorIndex = pair.indexOf("=");
    const rawKey = separatorIndex >= 0 ? pair.slice(0, separatorIndex) : pair;
    let key;
    try {
      key = decodeURIComponent(rawKey.replaceAll("+", " "));
    } catch {
      return void 0;
    }
    if (key !== fieldName) {
      continue;
    }
    const rawValue = separatorIndex >= 0 ? pair.slice(separatorIndex + 1) : "";
    try {
      return decodeURIComponent(rawValue.replaceAll("+", " "));
    } catch {
      return void 0;
    }
  }
  return void 0;
}
function sanitizeOAuthGrantTypeForLog(grantType) {
  switch (grantType) {
    case "authorization_code":
    case "refresh_token":
    case "client_credentials":
    case "urn:ietf:params:oauth:grant-type:jwt-bearer":
    case "urn:ietf:params:oauth:grant-type:token-exchange":
      return grantType;
    default:
      return "other";
  }
}
function extractOAuthGrantTypeForLog(contentType, body) {
  if (contentType === null || !contentType.toLowerCase().startsWith("application/x-www-form-urlencoded")) {
    return void 0;
  }
  const grantType = typeof body === "string" ? extractFormValue(body, "grant_type") : body instanceof URLSearchParams ? body.get("grant_type") ?? void 0 : void 0;
  return grantType ? sanitizeOAuthGrantTypeForLog(grantType) : void 0;
}