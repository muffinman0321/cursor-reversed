function authorizationSchemeForLog(authorizationHeader) {
  if (!authorizationHeader) {
    return null;
  }
  const firstWord = authorizationHeader.trim().split(/\s+/, 1)[0] ?? "";
  return AUTHORIZATION_SCHEME_FOR_LOG_BY_LOWERCASE.get(firstWord.toLowerCase()) ?? "unrecognized";
}
function buildMcpHttpRequestSnapshotForLog(args) {
  const {
    input,
    init
  } = args;
  const requestUrl = resolveRequestUrl(input);
  const urlSnapshot = snapshotUrlForLog(requestUrl);
  const headers = buildMergedHeaders(input, init);
  const headerNames = getHeaderNames(headers);
  const contentType = headers.get("content-type");
  const sessionIdHash = hashMcpOAuthValueForLog(headers.get("mcp-session-id") ?? void 0);
  const authorizationScheme = authorizationSchemeForLog(headers.get("authorization"));
  return {
    method: (init?.method ?? (isMcpHttpRequestLike(input) ? input.method : void 0) ?? "GET").toUpperCase(),
    url: urlSnapshot,
    headers: {
      names: headerNames,
      count: headerNames.length
    },
    contentType,
    body: summarizeBody(init?.body, headers),
    sessionIdHash: sessionIdHash ?? null,
    authorizationScheme
  };
}
function buildMcpHttpResponseSnapshotForLog(response, errorSummary) {
  const headerNames = getHeaderNames(response.headers);
  const contentLength = parseContentLength(response.headers.get("content-length"));
  return {
    status: response.status,
    ok: response.ok,
    headers: {
      names: headerNames,
      count: headerNames.length
    },
    contentType: response.headers.get("content-type"),
    body: {
      kind: response.body === null ? "none" : "stream",
      bytes: response.body === null ? 0 : contentLength,
      contentLength,
      ...(errorSummary !== void 0 ? {
        errorSummary
      } : {})
    },
    sessionIdHash: hashMcpOAuthValueForLog(response.headers.get("mcp-session-id") ?? void 0) ?? null,
    wwwAuthenticateHash: hashMcpOAuthValueForLog(response.headers.get("www-authenticate") ?? void 0) ?? null,
    mcpProtocolVersion: response.headers.get("mcp-protocol-version") ?? null,
    requestId: response.headers.get("x-request-id") ?? null,
    retryAfter: boundedHeaderValue(response.headers, "retry-after"),
    slackRateLimitType: boundedHeaderValue(response.headers, "x-slack-ratelimit-type")
  };
}
function boundedHeaderValue(headers, name17) {
  return headers.get(name17)?.slice(0, MAX_LOGGED_HEADER_VALUE_LENGTH) ?? null;
}
function buildErrorSnapshotForLog(errorMeta) {
  const result = {};
  if (errorMeta.errorName !== void 0) result.name = errorMeta.errorName;
  if (errorMeta.errorMessage !== void 0) result.message = errorMeta.errorMessage;
  if (errorMeta.errorType !== void 0) result.type = errorMeta.errorType;
  if (errorMeta.oauthErrorCode !== void 0) result.oauthErrorCode = errorMeta.oauthErrorCode;
  if (errorMeta.errorResponseSummary !== void 0) result.responseSummary = errorMeta.errorResponseSummary;
  if (errorMeta.networkClassification !== void 0) result.networkClassification = errorMeta.networkClassification;
  if (errorMeta.sdkErrorKind !== void 0) result.sdkErrorKind = errorMeta.sdkErrorKind;
  return result;
}
function buildMcpHttpExchangeSuccessMetadata(args) {
  const {
    input,
    init,
    response,
    durationMs: durationMs2,
    metadata,
    responseErrorSummary,
    oauthTokenErrorBodySummary
  } = args;
  const request3 = buildMcpHttpRequestSnapshotForLog({
    input,
    init
  });
  const oauthGrantType = extractOAuthGrantTypeForLog(request3.contentType, init?.body);
  return {
    event: "mcp_http_exchange",
    outcome: response.ok ? "success" : "http_error",
    durationMs: durationMs2,
    cursorMcp: {
      transport: {
        ...metadata,
        request: request3,
        response: buildMcpHttpResponseSnapshotForLog(response, responseErrorSummary),
        ...(oauthGrantType !== void 0 ? {
          oauth: {
            grantType: oauthGrantType
          }
        } : {}),
        ...(oauthTokenErrorBodySummary !== void 0 ? {
          oauthTokenErrorBodySummary
        } : {})
      }
    }
  };
}
function isOAuthTokenEndpointRequest(input, init) {
  const request3 = buildMcpHttpRequestSnapshotForLog({
    input,
    init
  });
  if (extractOAuthGrantTypeForLog(request3.contentType, init?.body) !== void 0) {
    return true;
  }
  const path57 = request3.url.path?.toLowerCase() ?? "";
  return path57.endsWith("/token") || path57.includes("/oauth/token") || path57.includes("/connect/token");
}
async function readClonedResponseTextUpToMax(response, maxBytes) {
  try {
    const text4 = await response.clone().text();
    return text4.length > maxBytes ? text4.slice(0, maxBytes) : text4;
  } catch {
    return void 0;
  }
}
function summarizeResponseBodyForLog(args) {
  const path57 = snapshotUrlForLog(resolveRequestUrl(args.input)).path;
  if (!isMcpEndpointPath(path57)) {
    return sanitizeErrorMessageForLog(args.rawText, {
      maxLength: MAX_RESPONSE_ERROR_SUMMARY_LOG_BYTES
    });
  }
  try {
    const parsed = JSON.parse(args.rawText);
    return typeof parsed === "object" && parsed !== null ? summarizeMcpErrorBody(parsed) : void 0;
  } catch {
    return void 0;
  }
}
async function buildOAuthTokenEndpointErrorBodySummaryForLog(args) {
  if (!isOAuthTokenEndpointRequest(args.input, args.init)) {
    return void 0;
  }
  const rawText = await readClonedResponseTextUpToMax(args.response, MAX_RESPONSE_ERROR_SUMMARY_LOG_BYTES);
  if (rawText === void 0) {
    return void 0;
  }
  try {
    return sanitizeStructuredValueForLog(JSON.parse(rawText));
  } catch {
    return sanitizeErrorMessageForLog(rawText, {
      maxLength: MAX_RESPONSE_ERROR_SUMMARY_LOG_BYTES
    });
  }
}
async function readHttpExchangeErrorSummariesForLog(args) {
  const responseErrorSummary = await readErrorResponseSummaryForLog(args.input, args.response);
  const oauthTokenErrorBodySummary = responseErrorSummary === void 0 ? await buildOAuthTokenEndpointErrorBodySummaryForLog({
    input: args.input,
    response: args.response,
    init: args.init
  }) : void 0;
  return {
    responseErrorSummary,
    oauthTokenErrorBodySummary
  };
}
function buildMcpHttpExchangeFailureMetadata(args) {
  const {
    input,
    init,
    error: error3,
    durationMs: durationMs2,
    metadata,
    responseFromError,
    responseErrorSummary,
    oauthTokenErrorBodySummary
  } = args;
  const errorMetadata = getMcpOAuthErrorLogMetadata(error3);
  const request3 = buildMcpHttpRequestSnapshotForLog({
    input,
    init
  });
  const oauthGrantType = extractOAuthGrantTypeForLog(request3.contentType, init?.body);
  const response = responseFromError !== void 0 ? buildMcpHttpResponseSnapshotForLog(responseFromError, responseErrorSummary) : {
    status: errorMetadata.httpStatus ?? null,
    ok: null,
    headers: {
      names: [],
      count: 0
    },
    contentType: null,
    body: {
      kind: "none",
      bytes: null,
      contentLength: null,
      ...(responseErrorSummary !== void 0 ? {
        errorSummary: responseErrorSummary
      } : {})
    },
    requestId: null,
    sessionIdHash: null,
    wwwAuthenticateHash: null,
    mcpProtocolVersion: null,
    retryAfter: null,
    slackRateLimitType: null
  };
  return {
    event: "mcp_http_exchange",
    outcome: "error",
    durationMs: durationMs2,
    cursorMcp: {
      transport: {
        ...metadata,
        request: request3,
        response,
        ...(oauthGrantType !== void 0 ? {
          oauth: {
            grantType: oauthGrantType
          }
        } : {}),
        ...(oauthTokenErrorBodySummary !== void 0 ? {
          oauthTokenErrorBodySummary
        } : {}),
        error: buildErrorSnapshotForLog(errorMetadata)
      }
    }
  };
}
function logMcpHttpExchangeSuccess(args) {
  const {
    logger: logger157,
    response
  } = args;
  const logMetadata = buildMcpHttpExchangeSuccessMetadata(args);
  if (response.ok) {
    logger157.info?.("MCP HTTP exchange completed", logMetadata);
  } else if (isUnauthenticatedAuthChallenge({
    response,
    request: logMetadata.cursorMcp.transport.request,
    input: args.input,
    init: args.init
  })) {
    logger157.debug?.("MCP HTTP exchange completed", logMetadata);
  } else {
    logger157.warn?.("MCP HTTP exchange completed", logMetadata);
  }
}
function isUnauthenticatedAuthChallenge(args) {
  return args.response.status === 401 && args.request.authorizationScheme === null && args.response.headers.has("www-authenticate") && !isOAuthTokenEndpointRequest(args.input, args.init);
}
function logMcpHttpExchangeFailure(args) {
  const {
    logger: logger157
  } = args;
  logger157.warn?.("MCP HTTP exchange failed", buildMcpHttpExchangeFailureMetadata(args));
}
function isMcpEndpointPath(path57) {
  return path57 === "/mcp" || path57?.endsWith("/mcp") === true;
}
function summarizeMcpErrorBody(parsed) {
  const error3 = parsed.error;
  if (typeof error3 === "string") {
    return JSON.stringify({
      error: error3
    });
  }
  if (typeof error3 !== "object" || error3 === null) {
    return void 0;
  }
  const errorRecord = error3;
  const code = typeof errorRecord.code === "number" || typeof errorRecord.code === "string" ? errorRecord.code : void 0;
  const message = typeof errorRecord.message === "string" ? sanitizeErrorMessageForLog(errorRecord.message, {
    maxLength: MAX_RESPONSE_ERROR_SUMMARY_LOG_BYTES
  }) : void 0;
  if (code === void 0 && message === void 0) {
    return void 0;
  }
  return JSON.stringify({
    ...(code !== void 0 ? {
      code
    } : {}),
    ...(message !== void 0 ? {
      message
    } : {})
  });
}
async function readErrorResponseSummaryForLog(input, response) {
  try {
    if (response.ok) {
      return void 0;
    }
    const contentType = response.headers.get("content-type")?.toLowerCase() ?? "";
    if (!contentType.includes("json") && !contentType.includes("text")) {
      return void 0;
    }
    const rawText = await readClonedResponseTextUpToMax(response, MAX_RESPONSE_ERROR_SUMMARY_LOG_BYTES);
    if (rawText === void 0) {
      return void 0;
    }
    return summarizeResponseBodyForLog({
      input,
      rawText
    });
  } catch {
    return void 0;
  }
}
function safelyLogExchange(action, logger157, phase) {
  try {
    action();
  } catch {
    logger157.warn?.("MCP HTTP exchange logging failed", {
      event: "mcp_http_exchange_logging_failure",
      phase
    });
  }
}
function createLoggedMcpHttpFetch(options2) {
  const {
    fetch: fetch2,
    logger: logger157,
    metadata,
    logSuccessfulExchanges = true
  } = options2;
  return async (input, init) => {
    const startedAtMs = Date.now();
    try {
      const response = await fetch2(input, init);
      const {
        responseErrorSummary,
        oauthTokenErrorBodySummary
      } = response.ok ? {} : await readHttpExchangeErrorSummariesForLog({
        input,
        init,
        response
      });
      if (logSuccessfulExchanges || !response.ok) {
        safelyLogExchange(() => {
          logMcpHttpExchangeSuccess({
            logger: logger157,
            input,
            init,
            response,
            durationMs: Date.now() - startedAtMs,
            metadata,
            responseErrorSummary,
            oauthTokenErrorBodySummary
          });
        }, logger157, "success");
      }
      return response;
    } catch (error3) {
      const responseFromError = extractResponseFromFetchError(error3);
      const {
        responseErrorSummary,
        oauthTokenErrorBodySummary
      } = responseFromError ? await readHttpExchangeErrorSummariesForLog({
        input,
        init,
        response: responseFromError
      }) : {};
      safelyLogExchange(() => {
        logMcpHttpExchangeFailure({
          logger: logger157,
          input,
          init,
          error: error3,
          durationMs: Date.now() - startedAtMs,
          metadata,
          responseFromError,
          responseErrorSummary,
          oauthTokenErrorBodySummary
        });
      }, logger157, "failure");
      throw error3;
    }
  };
}
var AUTHORIZATION_SCHEMES_FOR_LOG, AUTHORIZATION_SCHEME_FOR_LOG_BY_LOWERCASE, MAX_RESPONSE_ERROR_SUMMARY_LOG_BYTES, MAX_LOGGED_HEADER_VALUE_LENGTH;
var init_http_logging = __esm({
  "../mcp-core/dist/http-logging.js"() {
    "use strict";

    init_log_metadata();
    init_oauth_logging();
    AUTHORIZATION_SCHEMES_FOR_LOG = ["AWS4-HMAC-SHA256", "Api-Key", "ApiKey", "Basic", "Bearer", "Bot", "DPoP", "Digest", "GNAP", "HOBA", "Key", "Mutual", "NTLM", "Negotiate", "OAuth", "PrivateToken", "SCRAM-SHA-1", "SCRAM-SHA-256", "Token", "vapid"];
    AUTHORIZATION_SCHEME_FOR_LOG_BY_LOWERCASE = new Map(AUTHORIZATION_SCHEMES_FOR_LOG.map(scheme => [scheme.toLowerCase(), scheme]));
    MAX_RESPONSE_ERROR_SUMMARY_LOG_BYTES = 4096;
    MAX_LOGGED_HEADER_VALUE_LENGTH = 64;
  }
});
var init_permanent_grant_failure = __esm({
  "../mcp-core/dist/permanent-grant-failure.js"() {
    "use strict";
  }
});
function normalizeNetworkList(entries) {
  const configuredEntries = (entries ?? []).filter(entry => entry.trim().length > 0);
  const normalizedEntries = configuredEntries.flatMap(entry => {
    const normalized = normalizeMcpNetworkAllowlistPattern(entry);
    return normalized === void 0 ? [] : [normalized];
  });
  return {
    hasConfiguredEntries: configuredEntries.length > 0,
    hasInvalidEntries: normalizedEntries.length !== configuredEntries.length,
    entries: normalizedEntries
  };
}
function getSandboxAllowlistEntries(allowlist) {
  return allowlist.entries.includes("*") ? [...PROXY_MEDIATED_ALLOW_ALL] : allowlist.entries;
}
function buildMcpNetworkPolicy(config2) {
  const allowlist = normalizeNetworkList(config2.mcpNetworkAllowlist);
  const denylist = normalizeNetworkList(config2.mcpNetworkDenylist);
  const mode = config2.mcpNetworkMode;
  if (mode === "deny_all" || denylist.entries.includes("*") || denylist.hasInvalidEntries) {
    return {
      version: 1,
      default: "deny"
    };
  }
  if (mode === "allow_all") {
    return {
      version: 1,
      default: "deny",
      allow: [...PROXY_MEDIATED_ALLOW_ALL],
      ...(denylist.entries.length > 0 ? {
        deny: denylist.entries
      } : {})
    };
  }
  if (mode === "allowlist" || allowlist.hasConfiguredEntries) {
    const sandboxAllowlist = getSandboxAllowlistEntries(allowlist);
    return sandboxAllowlist.length > 0 ? {
      version: 1,
      default: "deny",
      allow: sandboxAllowlist,
      ...(denylist.entries.length > 0 ? {
        deny: denylist.entries
      } : {})
    } : {
      version: 1,
      default: "deny"
    };
  }
  return {
    version: 1,
    default: "deny",
    allow: [...PROXY_MEDIATED_ALLOW_ALL],
    ...(denylist.entries.length > 0 ? {
      deny: denylist.entries
    } : {})
  };
}
async function buildMcpSandboxPolicy(config2, workspaceDir) {
  const {
    resolveSandboxPolicyForWorkspace: resolveSandboxPolicyForWorkspace2
  } = await Promise.resolve().then(() => (init_api(), api_exports));
  const mcpNetworkPolicy = {
    type: "workspace_readwrite",
    sandboxWorkspaceRoot: workspaceDir,
    networkPolicy: buildMcpNetworkPolicy(config2),
    networkPolicyStrict: true
  };
  const {
    policy
  } = await resolveSandboxPolicyForWorkspace2(workspaceDir, {
    perUser: mcpNetworkPolicy
  });
  return policy;
}
var PROXY_MEDIATED_ALLOW_ALL;
var init_mcp_sandbox_policy = __esm({
  "../mcp-core/dist/transport/mcp-sandbox-policy.js"() {
    "use strict";

    init_mcp_url_utils();
    PROXY_MEDIATED_ALLOW_ALL = ["0.0.0.0/0", "::/0"];
  }
});
function hasConfiguredNetworkAllowlist(config2) {
  return (config2.mcpNetworkAllowlist ?? []).some(entry => entry.trim().length > 0);
}
function normalizeNetworkListForFingerprint(entries) {
  const configuredEntries = (entries ?? []).filter(entry => entry.trim().length > 0);
  const normalizedEntries = configuredEntries.flatMap(entry => {
    const normalized = normalizeMcpNetworkAllowlistPattern(entry);
    return normalized === void 0 ? [] : [normalized];
  });
  return {
    hasInvalidEntries: normalizedEntries.length !== configuredEntries.length,
    entries: normalizedEntries
  };
}
function getSandboxAllowlistFingerprintEntries(config2) {
  if (config2.mcpNetworkMode === "allow_all") {
    return [...PROXY_MEDIATED_ALLOW_ALL2];
  }
  const allowlist = normalizeNetworkListForFingerprint(config2.mcpNetworkAllowlist);
  if (config2.mcpNetworkMode === "allowlist") {
    return allowlist.entries.includes("*") ? [...PROXY_MEDIATED_ALLOW_ALL2] : allowlist.entries;
  }
  if (!hasConfiguredNetworkAllowlist(config2)) {
    return [...PROXY_MEDIATED_ALLOW_ALL2];
  }
  const effectiveAllowlist = getEffectiveMcpNetworkAllowlist(config2);
  return effectiveAllowlist.includes("*") ? [...PROXY_MEDIATED_ALLOW_ALL2] : effectiveAllowlist;
}
function computeMcpSandboxPolicyFingerprint(config2) {
  const enabled = config2.enabled === true;
  const denylist = normalizeNetworkListForFingerprint(config2.mcpNetworkDenylist);
  const denyAll = config2.mcpNetworkMode === "deny_all" || denylist.entries.includes("*") || denylist.hasInvalidEntries;
  const allow = enabled ? getSandboxAllowlistFingerprintEntries(config2) : [];
  const deny = enabled ? denyAll ? ["*"] : denylist.entries : [];
  return JSON.stringify({
    enabled,
    mode: config2.mcpNetworkMode,
    allow: denyAll ? [] : allow,
    deny
  });
}
var PROXY_MEDIATED_ALLOW_ALL2;
var init_mcp_sandbox_policy_fingerprint = __esm({
  "../mcp-core/dist/transport/mcp-sandbox-policy-fingerprint.js"() {
    "use strict";

    init_mcp_url_utils();
    PROXY_MEDIATED_ALLOW_ALL2 = ["0.0.0.0/0", "::/0"];
  }
});
var McpSandboxUnavailableError;
var init_mcp_sandbox_unavailable_error = __esm({
  "../mcp-core/dist/transport/mcp-sandbox-unavailable-error.js"() {
    "use strict";

    McpSandboxUnavailableError = class extends Error {
      constructor(serverName, cause) {
        super(`MCP server "${serverName}" requires sandboxing because MCP Network Controls are enabled, but the sandbox is not supported on this platform or system. The server was not started.`);
        this.serverName = serverName;
        this.name = "McpSandboxUnavailableError";
        if (cause !== void 0) {
          this.cause = cause;
        }
      }
    };
  }
});
var init_account_mcp_identifier = __esm({
  "../mcp-core/dist/config/account-mcp-identifier.js"() {
    "use strict";
  }
});
var init_mcp_config_service = __esm({
  "../mcp-core/dist/config/mcp-config-service.js"() {
    "use strict";

    init_mcp_url_utils();
    init_account_mcp_identifier();
  }
});
var init_mcp_reconnect_config = __esm({
  "../mcp-core/dist/config/mcp-reconnect-config.js"() {
    "use strict";

    init_mcp_url_utils();
  }
});
var FOCUS_RETRY_MINIMUM_COOLDOWN_MS;
var init_mcp_focus_retry_cooldown = __esm({
  "../mcp-core/dist/config/mcp-focus-retry-cooldown.js"() {
    "use strict";

    init_mcp_reconnect_config();
    FOCUS_RETRY_MINIMUM_COOLDOWN_MS = 5 * 6e4;
  }
});
var DEFAULT_KEEPALIVE_PROBE_DELAY_MS;
var init_mcp_fsm_timing_config = __esm({
  "../mcp-core/dist/config/mcp-fsm-timing-config.js"() {
    "use strict";

    init_mcp_reconnect_config();
    DEFAULT_KEEPALIVE_PROBE_DELAY_MS = 5 * 6e4;
  }
});
var DEFAULT_INLINE_RECONNECT_COOLDOWN_MS;
var init_mcp_inline_reconnect_cooldown = __esm({
  "../mcp-core/dist/config/mcp-inline-reconnect-cooldown.js"() {
    "use strict";

    init_mcp_reconnect_config();
    DEFAULT_INLINE_RECONNECT_COOLDOWN_MS = 5 * 6e4;
  }
});
var init_mcp_network_resume_reconnect_policy = __esm({
  "../mcp-core/dist/config/mcp-network-resume-reconnect-policy.js"() {
    "use strict";

    init_mcp_focus_retry_cooldown();
    init_mcp_reconnect_config();
  }
});
var init_mcp_reconnect_runtime_policy = __esm({
  "../mcp-core/dist/config/mcp-reconnect-runtime-policy.js"() {
    "use strict";

    init_mcp_reconnect_config();
  }
});
var init_mcp_session_404_tombstone_config = __esm({
  "../mcp-core/dist/config/mcp-session-404-tombstone-config.js"() {
    "use strict";

    init_mcp_reconnect_config();
  }
});
var init_mcp_supervisor_reconnect_policy = __esm({
  "../mcp-core/dist/config/mcp-supervisor-reconnect-policy.js"() {
    "use strict";
  }
});
var DEFAULT_MCP_TOOL_CALL_MAX_TOTAL_TIMEOUT_MS, LEGACY_MCP_TOOL_CALL_TIMEOUT_MS;
var init_mcp_tool_call_timeout = __esm({
  "../mcp-core/dist/config/mcp-tool-call-timeout.js"() {
    "use strict";

    init_error_message_utils();
    init_mcp_reconnect_config();
    DEFAULT_MCP_TOOL_CALL_MAX_TOTAL_TIMEOUT_MS = 60 * 6e4;
    LEGACY_MCP_TOOL_CALL_TIMEOUT_MS = 60 * 6e4;
  }
});
var init_active_activities = __esm({
  "../mcp-core/dist/fsm/active-activities.js"() {
    "use strict";

    init_mcp_fsm_timing_config();
  }
});
var init_activity_reconciler = __esm({
  "../mcp-core/dist/fsm/activity-reconciler.js"() {
    "use strict";

    init_active_activities();
  }
});
var init_auth_fsm = __esm({
  "../mcp-core/dist/fsm/auth-fsm.js"() {
    "use strict";
  }
});
var init_connect_flow_logic = __esm({
  "../mcp-core/dist/fsm/connect-flow-logic.js"() {
    "use strict";
  }
});
var init_connection_fsm = __esm({
  "../mcp-core/dist/fsm/connection-fsm.js"() {
    "use strict";

    init_mcp_fsm_timing_config();
    init_mcp_reconnect_runtime_policy();
  }
});
var init_projection = __esm({
  "../mcp-core/dist/fsm/projection.js"() {
    "use strict";
  }
});
var init_coordinator = __esm({
  "../mcp-core/dist/fsm/coordinator.js"() {
    "use strict";

    init_auth_fsm();
    init_connection_fsm();
    init_projection();
  }
});
async function getRandomValues(size) {
  return (await crypto3).getRandomValues(new Uint8Array(size));
}
async function random(size) {
  const mask = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789-._~";
  let result = "";
  const randomUints = await getRandomValues(size);
  for (let i = 0; i < size; i++) {
    const randomIndex = randomUints[i] % mask.length;
    result += mask[randomIndex];
  }
  return result;
}
async function generateVerifier(length) {
  return await random(length);
}
async function generateChallenge(code_verifier) {
  const buffer = await (await crypto3).subtle.digest("SHA-256", new TextEncoder().encode(code_verifier));
  return btoa(String.fromCharCode(...new Uint8Array(buffer))).replace(/\//g, "_").replace(/\+/g, "-").replace(/=/g, "");
}
async function pkceChallenge(length) {
  if (!length) length = 43;
  if (length < 43 || length > 128) {
    throw `Expected a length between 43 and 128. Received ${length}.`;
  }
  const verifier = await generateVerifier(length);
  const challenge = await generateChallenge(verifier);
  return {
    code_verifier: verifier,
    code_challenge: challenge
  };
}
var crypto3;
var init_index_node = __esm({
  "../../node_modules/.pnpm/pkce-challenge@5.0.0/node_modules/pkce-challenge/dist/index.node.js"() {
    crypto3 = globalThis.crypto?.webcrypto ?? globalThis.crypto ?? import("node:crypto").then(m2 => m2.webcrypto);
  }
});
function $constructor(name17, initializer3, params) {
  function init(inst, def) {
    var _a18;
    Object.defineProperty(inst, "_zod", {
      value: inst._zod ?? {},
      enumerable: false
    });
    (_a18 = inst._zod).traits ?? (_a18.traits = new Set());
    inst._zod.traits.add(name17);
    initializer3(inst, def);
    for (const k2 in _2.prototype) {
      if (!(k2 in inst)) Object.defineProperty(inst, k2, {
        value: _2.prototype[k2].bind(inst)
      });
    }
    inst._zod.constr = _2;
    inst._zod.def = def;
  }
  const Parent = params?.Parent ?? Object;
  class Definition extends Parent {}
  Object.defineProperty(Definition, "name", {
    value: name17
  });
  function _2(def) {
    var _a18;
    const inst = params?.Parent ? new Definition() : this;
    init(inst, def);
    (_a18 = inst._zod).deferred ?? (_a18.deferred = []);
    for (const fn of inst._zod.deferred) {
      fn();
    }
    return inst;
  }
  Object.defineProperty(_2, "init", {
    value: init
  });
  Object.defineProperty(_2, Symbol.hasInstance, {
    value: inst => {
      if (params?.Parent && inst instanceof params.Parent) return true;
      return inst?._zod?.traits?.has(name17);
    }
  });
  Object.defineProperty(_2, "name", {
    value: name17
  });
  return _2;
}
function config(newConfig) {
  if (newConfig) Object.assign(globalConfig, newConfig);
  return globalConfig;
}
var NEVER2, $ZodAsyncError, globalConfig;
var init_core4 = __esm({
  "../../node_modules/.pnpm/zod@3.25.76/node_modules/zod/v4/core/core.js"() {
    NEVER2 = Object.freeze({
      status: "aborted"
    });
    $ZodAsyncError = class extends Error {
      constructor() {
        super(`Encountered Promise during synchronous parse. Use .parseAsync() instead.`);
      }
    };
    globalConfig = {};
  }
});
var util_exports = {};
__export(util_exports, {
  BIGINT_FORMAT_RANGES: () => BIGINT_FORMAT_RANGES,
  Class: () => Class,
  NUMBER_FORMAT_RANGES: () => NUMBER_FORMAT_RANGES,
  aborted: () => aborted,
  allowsEval: () => allowsEval,
  assert: () => assert2,
  assertEqual: () => assertEqual,
  assertIs: () => assertIs,
  assertNever: () => assertNever,
  assertNotEqual: () => assertNotEqual,
  assignProp: () => assignProp,
  cached: () => cached,
  captureStackTrace: () => captureStackTrace,
  cleanEnum: () => cleanEnum,
  cleanRegex: () => cleanRegex,
  clone: () => clone2,
  createTransparentProxy: () => createTransparentProxy,
  defineLazy: () => defineLazy,
  esc: () => esc,
  escapeRegex: () => escapeRegex,
  extend: () => extend,
  finalizeIssue: () => finalizeIssue,
  floatSafeRemainder: () => floatSafeRemainder2,
  getElementAtPath: () => getElementAtPath,
  getEnumValues: () => getEnumValues,
  getLengthableOrigin: () => getLengthableOrigin,
  getParsedType: () => getParsedType2,
  getSizableOrigin: () => getSizableOrigin,
  isObject: () => isObject4,
  isPlainObject: () => isPlainObject,
  issue: () => issue,
  joinValues: () => joinValues,
  jsonStringifyReplacer: () => jsonStringifyReplacer,
  merge: () => merge3,
  normalizeParams: () => normalizeParams,
  nullish: () => nullish,
  numKeys: () => numKeys,
  omit: () => omit,
  optionalKeys: () => optionalKeys,
  partial: () => partial,
  pick: () => pick,
  prefixIssues: () => prefixIssues,
  primitiveTypes: () => primitiveTypes,
  promiseAllObject: () => promiseAllObject,
  propertyKeyTypes: () => propertyKeyTypes,
  randomString: () => randomString,
  required: () => required,
  stringifyPrimitive: () => stringifyPrimitive,
  unwrapMessage: () => unwrapMessage
});
function assertEqual(val) {
  return val;
}
function assertNotEqual(val) {
  return val;
}
function assertIs(_arg) {}
function assertNever(_x) {
  throw new Error();
}
function assert2(_2) {}
function getEnumValues(entries) {
  const numericValues = Object.values(entries).filter(v2 => typeof v2 === "number");
  const values = Object.entries(entries).filter(([k2, _2]) => numericValues.indexOf(+k2) === -1).map(([_2, v2]) => v2);
  return values;
}
function joinValues(array3, separator = "|") {
  return array3.map(val => stringifyPrimitive(val)).join(separator);
}
function jsonStringifyReplacer(_2, value) {
  if (typeof value === "bigint") return value.toString();
  return value;
}
function cached(getter) {
  const set2 = false;
  return {
    get value() {
      if (!set2) {
        const value = getter();
        Object.defineProperty(this, "value", {
          value
        });
        return value;
      }
      throw new Error("cached value already set");
    }
  };
}
function nullish(input) {
  return input === null || input === void 0;
}
function cleanRegex(source) {
  const start = source.startsWith("^") ? 1 : 0;
  const end = source.endsWith("$") ? source.length - 1 : source.length;
  return source.slice(start, end);
}
function floatSafeRemainder2(val, step) {
  const valDecCount = (val.toString().split(".")[1] || "").length;
  const stepDecCount = (step.toString().split(".")[1] || "").length;
  const decCount = valDecCount > stepDecCount ? valDecCount : stepDecCount;
  const valInt = Number.parseInt(val.toFixed(decCount).replace(".", ""));
  const stepInt = Number.parseInt(step.toFixed(decCount).replace(".", ""));
  return valInt % stepInt / 10 ** decCount;
}
function defineLazy(object4, key, getter) {
  const set2 = false;
  Object.defineProperty(object4, key, {
    get() {
      if (!set2) {
        const value = getter();
        object4[key] = value;
        return value;
      }
      throw new Error("cached value already set");
    },
    set(v2) {
      Object.defineProperty(object4, key, {
        value: v2
      });
    },
    configurable: true
  });
}
function assignProp(target, prop, value) {
  Object.defineProperty(target, prop, {
    value,
    writable: true,
    enumerable: true,
    configurable: true
  });
}
function getElementAtPath(obj, path57) {
  if (!path57) return obj;
  return path57.reduce((acc, key) => acc?.[key], obj);
}
function promiseAllObject(promisesObj) {
  const keys = Object.keys(promisesObj);
  const promises2 = keys.map(key => promisesObj[key]);
  return Promise.all(promises2).then(results => {
    const resolvedObj = {};
    for (let i = 0; i < keys.length; i++) {
      resolvedObj[keys[i]] = results[i];
    }
    return resolvedObj;
  });
}
function randomString(length = 10) {
  const chars = "abcdefghijklmnopqrstuvwxyz";
  let str3 = "";
  for (let i = 0; i < length; i++) {
    str3 += chars[Math.floor(Math.random() * chars.length)];
  }
  return str3;
}
function esc(str3) {
  return JSON.stringify(str3);
}
function isObject4(data) {
  return typeof data === "object" && data !== null && !Array.isArray(data);
}
function isPlainObject(o) {
  if (isObject4(o) === false) return false;
  const ctor = o.constructor;
  if (ctor === void 0) return true;
  const prot = ctor.prototype;
  if (isObject4(prot) === false) return false;
  if (Object.prototype.hasOwnProperty.call(prot, "isPrototypeOf") === false) {
    return false;
  }
  return true;
}
function numKeys(data) {
  let keyCount = 0;
  for (const key in data) {
    if (Object.prototype.hasOwnProperty.call(data, key)) {
      keyCount++;
    }
  }
  return keyCount;
}
function escapeRegex(str3) {
  return str3.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function clone2(inst, def, params) {
  const cl = new inst._zod.constr(def ?? inst._zod.def);
  if (!def || params?.parent) cl._zod.parent = inst;
  return cl;
}
function normalizeParams(_params) {
  const params = _params;
  if (!params) return {};
  if (typeof params === "string") return {
    error: () => params
  };
  if (params?.message !== void 0) {
    if (params?.error !== void 0) throw new Error("Cannot specify both `message` and `error` params");
    params.error = params.message;
  }
  delete params.message;
  if (typeof params.error === "string") return {
    ...params,
    error: () => params.error
  };
  return params;
}
function createTransparentProxy(getter) {
  let target;
  return new Proxy({}, {
    get(_2, prop, receiver) {
      target ?? (target = getter());
      return Reflect.get(target, prop, receiver);
    },
    set(_2, prop, value, receiver) {
      target ?? (target = getter());
      return Reflect.set(target, prop, value, receiver);
    },
    has(_2, prop) {
      target ?? (target = getter());
      return Reflect.has(target, prop);
    },
    deleteProperty(_2, prop) {
      target ?? (target = getter());
      return Reflect.deleteProperty(target, prop);
    },
    ownKeys(_2) {
      target ?? (target = getter());
      return Reflect.ownKeys(target);
    },
    getOwnPropertyDescriptor(_2, prop) {
      target ?? (target = getter());
      return Reflect.getOwnPropertyDescriptor(target, prop);
    },
    defineProperty(_2, prop, descriptor) {
      target ?? (target = getter());
      return Reflect.defineProperty(target, prop, descriptor);
    }
  });
}
function stringifyPrimitive(value) {
  if (typeof value === "bigint") return value.toString() + "n";
  if (typeof value === "string") return `"${value}"`;
  return `${value}`;
}
function optionalKeys(shape) {
  return Object.keys(shape).filter(k2 => {
    return shape[k2]._zod.optin === "optional" && shape[k2]._zod.optout === "optional";
  });
}
function pick(schema2, mask) {
  const newShape = {};
  const currDef = schema2._zod.def;
  for (const key in mask) {
    if (!(key in currDef.shape)) {
      throw new Error(`Unrecognized key: "${key}"`);
    }
    if (!mask[key]) continue;
    newShape[key] = currDef.shape[key];
  }
  return clone2(schema2, {
    ...schema2._zod.def,
    shape: newShape,
    checks: []
  });
}
function omit(schema2, mask) {
  const newShape = {
    ...schema2._zod.def.shape
  };
  const currDef = schema2._zod.def;
  for (const key in mask) {
    if (!(key in currDef.shape)) {
      throw new Error(`Unrecognized key: "${key}"`);
    }
    if (!mask[key]) continue;
    delete newShape[key];
  }
  return clone2(schema2, {
    ...schema2._zod.def,
    shape: newShape,
    checks: []
  });
}
function extend(schema2, shape) {
  if (!isPlainObject(shape)) {
    throw new Error("Invalid input to extend: expected a plain object");
  }
  const def = {
    ...schema2._zod.def,
    get shape() {
      const _shape = {
        ...schema2._zod.def.shape,
        ...shape
      };
      assignProp(this, "shape", _shape);
      return _shape;
    },
    checks: []
  };
  return clone2(schema2, def);
}
function merge3(a, b2) {
  return clone2(a, {
    ...a._zod.def,
    get shape() {
      const _shape = {
        ...a._zod.def.shape,
        ...b2._zod.def.shape
      };
      assignProp(this, "shape", _shape);
      return _shape;
    },
    catchall: b2._zod.def.catchall,
    checks: []
  });
}
function partial(Class2, schema2, mask) {
  const oldShape = schema2._zod.def.shape;
  const shape = {
    ...oldShape
  };
  if (mask) {
    for (const key in mask) {
      if (!(key in oldShape)) {
        throw new Error(`Unrecognized key: "${key}"`);
      }
      if (!mask[key]) continue;
      shape[key] = Class2 ? new Class2({
        type: "optional",
        innerType: oldShape[key]
      }) : oldShape[key];
    }
  } else {
    for (const key in oldShape) {
      shape[key] = Class2 ? new Class2({
        type: "optional",
        innerType: oldShape[key]
      }) : oldShape[key];
    }
  }
  return clone2(schema2, {
    ...schema2._zod.def,
    shape,
    checks: []
  });
}
function required(Class2, schema2, mask) {
  const oldShape = schema2._zod.def.shape;
  const shape = {
    ...oldShape
  };
  if (mask) {
    for (const key in mask) {
      if (!(key in shape)) {
        throw new Error(`Unrecognized key: "${key}"`);
      }
      if (!mask[key]) continue;
      shape[key] = new Class2({
        type: "nonoptional",
        innerType: oldShape[key]
      });
    }
  } else {
    for (const key in oldShape) {
      shape[key] = new Class2({
        type: "nonoptional",
        innerType: oldShape[key]
      });
    }
  }
  return clone2(schema2, {
    ...schema2._zod.def,
    shape,
    checks: []
  });
}
function aborted(x, startIndex = 0) {
  for (let i = startIndex; i < x.issues.length; i++) {
    if (x.issues[i]?.continue !== true) return true;
  }
  return false;
}
function prefixIssues(path57, issues) {
  return issues.map(iss => {
    var _a18;
    (_a18 = iss).path ?? (_a18.path = []);
    iss.path.unshift(path57);
    return iss;
  });
}
function unwrapMessage(message) {
  return typeof message === "string" ? message : message?.message;
}
function finalizeIssue(iss, ctx, config2) {
  const full = {
    ...iss,
    path: iss.path ?? []
  };
  if (!iss.message) {
    const message = unwrapMessage(iss.inst?._zod.def?.error?.(iss)) ?? unwrapMessage(ctx?.error?.(iss)) ?? unwrapMessage(config2.customError?.(iss)) ?? unwrapMessage(config2.localeError?.(iss)) ?? "Invalid input";
    full.message = message;
  }
  delete full.inst;
  delete full.continue;
  if (!ctx?.reportInput) {
    delete full.input;
  }
  return full;
}
function getSizableOrigin(input) {
  if (input instanceof Set) return "set";
  if (input instanceof Map) return "map";
  if (input instanceof File) return "file";
  return "unknown";
}
function getLengthableOrigin(input) {
  if (Array.isArray(input)) return "array";
  if (typeof input === "string") return "string";
  return "unknown";
}
function issue(...args) {
  const [iss, input, inst] = args;
  if (typeof iss === "string") {
    return {
      message: iss,
      code: "custom",
      input,
      inst
    };
  }
  return {
    ...iss
  };
}
function cleanEnum(obj) {
  return Object.entries(obj).filter(([k2, _2]) => {
    return Number.isNaN(Number.parseInt(k2, 10));
  }).map(el => el[1]);
}
var captureStackTrace, allowsEval, getParsedType2, propertyKeyTypes, primitiveTypes, NUMBER_FORMAT_RANGES, BIGINT_FORMAT_RANGES, Class;