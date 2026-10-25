function isOAuthCredentialRejectionError(error3) {
  if (error3 === null || typeof error3 !== "object") {
    return false;
  }
  const name17 = error3.name;
  if (typeof name17 === "string" && OAUTH_CREDENTIAL_ERROR_NAMES.has(name17)) {
    return true;
  }
  const errorCode3 = error3.errorCode;
  if (typeof errorCode3 === "string" && OAUTH_CREDENTIAL_ERROR_CODES.has(errorCode3.toLowerCase())) {
    return true;
  }
  return isRejectedTokenInvalidRequestOAuthError(error3);
}
var OAUTH_CREDENTIAL_ERROR_NAMES, OAUTH_CREDENTIAL_ERROR_CODES, OAUTH_EXPIRED_TOKEN_MESSAGE_PATTERN, OAUTH_REJECTED_TOKEN_MESSAGE_PATTERNS;
var init_oauth_errors = __esm({
  "../mcp-core/dist/oauth/oauth-errors.js"() {
    "use strict";

    OAUTH_CREDENTIAL_ERROR_NAMES = new Set(["UnauthorizedError", "InvalidGrantError", "InvalidTokenError", "InvalidClientError", "UnauthorizedClientError"]);
    OAUTH_CREDENTIAL_ERROR_CODES = new Set(["invalid_grant", "invalid_token", "invalid_client", "unauthorized_client"]);
    OAUTH_EXPIRED_TOKEN_MESSAGE_PATTERN = /\btoken (?:has |is )?expired\b/i;
    OAUTH_REJECTED_TOKEN_MESSAGE_PATTERNS = [OAUTH_EXPIRED_TOKEN_MESSAGE_PATTERN, /\btoken (?:was|is) invalid\b/i, /\binvalid (?:refresh[ _]?)?token\b/i, /\btoken (?:has been |was )?revoked\b/i];
  }
});
var init_error_classification = __esm({
  "../mcp-core/dist/fsm/error-classification.js"() {
    "use strict";

    init_auth2();
    init_errors7();
    init_oauth_errors();
    init_error_message_utils();
    init_reconnect_manager();
  }
});
var init_event_classification = __esm({
  "../mcp-core/dist/fsm/event-classification.js"() {
    "use strict";

    init_error_classification();
  }
});
var init_event_log = __esm({
  "../mcp-core/dist/fsm/event-log.js"() {
    "use strict";
  }
});
var init_types14 = __esm({
  "../mcp-core/dist/fsm/types.js"() {
    "use strict";

    init_mcp_fsm_timing_config();
  }
});
var init_v2_types = __esm({
  "../mcp-core/dist/fsm/v2-types.js"() {
    "use strict";
  }
});
var init_fsm = __esm({
  "../mcp-core/dist/fsm/index.js"() {
    "use strict";

    init_active_activities();
    init_activity_reconciler();
    init_auth_fsm();
    init_connect_flow_logic();
    init_connection_fsm();
    init_coordinator();
    init_error_classification();
    init_event_classification();
    init_event_log();
    init_projection();
    init_types14();
    init_v2_types();
  }
});
var init_oauth_client_provider = __esm({
  "../mcp-core/dist/lifecycle/oauth-client-provider.js"() {
    "use strict";
  }
});
var init_observability = __esm({
  "../mcp-core/dist/observability.js"() {
    "use strict";

    init_fsm();
  }
});
function applyConfiguredOAuthScopeOverride(authorizationUrl, scopes) {
  if (scopes !== void 0 && scopes.length > 0) {
    authorizationUrl.searchParams.set("scope", scopes.join(" "));
  }
}
var init_oauth_scope_override = __esm({
  "../mcp-core/dist/oauth/oauth-scope-override.js"() {
    "use strict";
  }
});
var init_refresh_error_code_capture = __esm({
  "../mcp-core/dist/oauth/refresh-error-code-capture.js"() {
    "use strict";
  }
});
function leftoverOAuthClientPlaceholder(value) {
  if (value === void 0) {
    return void 0;
  }
  const trimmed = value.trim();
  if (trimmed.length === 0) {
    return void 0;
  }
  return UNRESOLVED_PLACEHOLDER.test(trimmed) ? trimmed : void 0;
}
function resolvedOAuthClientId(value) {
  if (leftoverOAuthClientPlaceholder(value) !== void 0) {
    return void 0;
  }
  const trimmed = value?.trim();
  return trimmed && trimmed.length > 0 ? trimmed : void 0;
}
var UNRESOLVED_PLACEHOLDER;
var init_resolved_oauth_client_id = __esm({
  "../mcp-core/dist/oauth/resolved-oauth-client-id.js"() {
    "use strict";

    UNRESOLVED_PLACEHOLDER = /\$\{[^}]*\}/;
  }
});
async function resolveRestMcpProviderMetadataFromPrm(serverUrl, fetchImpl = fetch) {
  if (getRestMcpProviderIdForUrlPath(serverUrl) === void 0) {
    return void 0;
  }
  const url2 = new URL(serverUrl);
  const prmUrl = `${url2.origin}/.well-known/oauth-protected-resource${url2.pathname.replace(/\/+$/, "")}`;
  const cached2 = cache.get(prmUrl);
  if (cached2 !== void 0 && cached2.expiresAtMs > Date.now()) {
    return cached2.metadata;
  }
  let metadata;
  try {
    const response = await fetchImpl(prmUrl);
    if (!response.ok) {
      return void 0;
    }
    metadata = parseRestMcpProviderMetadataFromPrm(await response.json());
  } catch {
    return void 0;
  }
  cache.set(prmUrl, {
    metadata,
    expiresAtMs: Date.now() + PRM_CACHE_TTL_MS
  });
  return metadata;
}
var PRM_CACHE_TTL_MS, cache;
var init_rest_mcp_provider_metadata = __esm({
  "../mcp-core/dist/oauth/rest-mcp-provider-metadata.js"() {
    "use strict";

    init_dist2();
    PRM_CACHE_TTL_MS = 5 * 60 * 1e3;
    cache = new Map();
  }
});
var init_unauthorized_request_tracker = __esm({
  "../mcp-core/dist/oauth/unauthorized-request-tracker.js"() {
    "use strict";
  }
});
var init_abort_signal = __esm({
  "../mcp-core/dist/transport/abort-signal.js"() {
    "use strict";
  }
});
var init_mcp_host_environment = __esm({
  "../mcp-core/dist/transport/mcp-host-environment.js"() {
    "use strict";
  }
});
function splitRestMcpCursorAuthHeader(serverUrl, headers) {
  if (headers === void 0) {
    return {
      headers,
      cursorAuthHeaderValue: void 0,
      cursorAuthOrigin: void 0
    };
  }
  const entries = Object.entries(headers);
  const cursorAuthEntry = entries.find(([name17]) => name17.toLowerCase() === REST_MCP_CURSOR_AUTH_HEADER);
  if (cursorAuthEntry === void 0) {
    return {
      headers,
      cursorAuthHeaderValue: void 0,
      cursorAuthOrigin: void 0
    };
  }
  let origin;
  try {
    origin = new URL(serverUrl).origin;
  } catch {
    origin = void 0;
  }
  return {
    headers: Object.fromEntries(entries.filter(([name17]) => name17.toLowerCase() !== REST_MCP_CURSOR_AUTH_HEADER)),
    cursorAuthHeaderValue: cursorAuthEntry[1],
    cursorAuthOrigin: origin
  };
}
function wrapFetchWithRestMcpCursorAuthHeader(supplier, allowedOrigin, baseFetch) {
  return async (url2, init) => {
    let requestOrigin;
    try {
      requestOrigin = new URL(typeof url2 === "string" ? url2 : url2.toString()).origin;
    } catch {
      return baseFetch(url2, init);
    }
    if (requestOrigin !== allowedOrigin) {
      return baseFetch(url2, init);
    }
    const cursorAuthHeaderValue = await supplier();
    if (cursorAuthHeaderValue === void 0 || cursorAuthHeaderValue.length === 0) {
      return baseFetch(url2, init);
    }
    const requestHeaders = new Headers(init?.headers);
    requestHeaders.set(REST_MCP_CURSOR_AUTH_HEADER, cursorAuthHeaderValue);
    return baseFetch(url2, {
      ...init,
      headers: requestHeaders,
      redirect: "manual"
    });
  };
}
var init_rest_mcp_cursor_auth = __esm({
  "../mcp-core/dist/transport/rest-mcp-cursor-auth.js"() {
    "use strict";

    init_dist2();
  }
});
function isConnectionRefusedError(error3) {
  if (!(error3 instanceof Error)) {
    return false;
  }
  const errorWithCode = error3;
  const nestedCode = error3.cause?.code;
  if (errorWithCode.code === "ECONNREFUSED" || nestedCode === "ECONNREFUSED") {
    return true;
  }
  return error3.message.includes("ECONNREFUSED");
}
function extractStrictSseFallbackStatusCode(error3) {
  if (!error3 || typeof error3 !== "object") {
    return void 0;
  }
  const maybeCode = error3.code;
  if (typeof maybeCode === "number" && maybeCode >= 100 && maybeCode <= 599) {
    return maybeCode;
  }
  if (typeof maybeCode === "string" && /^\d{3}$/.test(maybeCode) && Number(maybeCode) >= 100 && Number(maybeCode) <= 599) {
    return Number(maybeCode);
  }
  const maybeMessage = error3 instanceof Error ? error3.message : typeof error3.message === "string" ? error3.message : void 0;
  if (!maybeMessage) {
    return void 0;
  }
  const match2 = maybeMessage.match(/\bHTTP\s+(\d{3})\b/i);
  if (!match2?.[1]) {
    return void 0;
  }
  const parsed = Number.parseInt(match2[1], 10);
  return Number.isNaN(parsed) ? void 0 : parsed;
}
function isSseFallbackAppropriate(error3) {
  const httpStatus = extractStrictSseFallbackStatusCode(error3);
  if (httpStatus !== void 0) {
    return httpStatus === 400 || httpStatus === 404 || httpStatus === 405;
  }
  if (error3 instanceof Error && error3.message.toLowerCase().includes("sessionid must be provided")) {
    return true;
  }
  return isConnectionRefusedError(error3);
}
var init_sse_fallback = __esm({
  "../mcp-core/dist/transport/sse-fallback.js"() {
    "use strict";
  }
});
var init_dist25 = __esm({
  "../mcp-core/dist/index.js"() {
    "use strict";

    init_admin_mcp_policy();
    init_admin_mcp_tool_allowlist();
    init_async_cache();
    init_tool_call_attempt();
    init_collect_paginated_mcp_list();
    init_environment_mcp_policy();
    init_http_logging();
    init_log_metadata();
    init_mcp_tool_annotations();
    init_oauth_logging();
    init_permanent_grant_failure();
    init_mcp_sandbox_policy();
    init_mcp_sandbox_policy_fingerprint();
    init_mcp_sandbox_unavailable_error();
    init_mcp_url_utils();
    init_mcp_config_service();
    init_mcp_focus_retry_cooldown();
    init_mcp_fsm_timing_config();
    init_mcp_inline_reconnect_cooldown();
    init_mcp_network_resume_reconnect_policy();
    init_mcp_reconnect_config();
    init_mcp_reconnect_runtime_policy();
    init_mcp_session_404_tombstone_config();
    init_mcp_supervisor_reconnect_policy();
    init_mcp_tool_call_timeout();
    init_fsm();
    init_logger2();
    init_oauth_client_provider();
    init_observability();
    init_oauth_errors();
    init_oauth_scope_override();
    init_refresh_error_code_capture();
    init_resolved_oauth_client_id();
    init_rest_mcp_provider_metadata();
    init_unauthorized_request_tracker();
    init_abort_signal();
    init_mcp_host_environment();
    init_mcp_url_utils();
    init_reconnect_manager();
    init_rest_mcp_cursor_auth();
    init_sse_fallback();
  }
});
function generateApprovalKey(serverName, server, cwd) {
  const hashInput = {
    path: cwd,
    server
  };
  const hash = (0, import_node_crypto18.createHash)("sha256").update(JSON.stringify(hashInput)).digest("hex").substring(0, 16);
  return `${serverName}-${hash}`;
}
var import_node_crypto18, import_promises27, import_node_path51, __addDisposableResource32, __disposeResources32, McpServerDisabledError, McpServerNotApprovedError, ServerDisabledMiddleware, ServerApprovalMiddleware, FileBasedMcpApprovalStore;
var init_approval_store = __esm({
  "../mcp-agent-exec/dist/approval-store.js"() {
    "use strict";

    import_node_crypto18 = require("node:crypto");
    import_promises27 = require("node:fs/promises");
    import_node_path51 = __toESM(require("node:path"), 1);
    init_dist();
    __addDisposableResource32 = function (env, value, async) {
      if (value !== null && value !== void 0) {
        if (typeof value !== "object" && typeof value !== "function") throw new TypeError("Object expected.");
        var dispose2, inner;
        if (async) {
          if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
          dispose2 = value[Symbol.asyncDispose];
        }
        if (dispose2 === void 0) {
          if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
          dispose2 = value[Symbol.dispose];
          if (async) inner = dispose2;
        }
        if (typeof dispose2 !== "function") throw new TypeError("Object not disposable.");
        if (inner) dispose2 = function () {
          try {
            inner.call(this);
          } catch (e) {
            return Promise.reject(e);
          }
        };
        env.stack.push({
          value,
          dispose: dispose2,
          async
        });
      } else if (async) {
        env.stack.push({
          async: true
        });
      }
      return value;
    };
    __disposeResources32 = (function (SuppressedError2) {
      return function (env) {
        function fail2(e) {
          env.error = env.hasError ? new SuppressedError2(e, env.error, "An error was suppressed during disposal.") : e;
          env.hasError = true;
        }
        var r,
          s3 = 0;
        function next() {
          while (r = env.stack.pop()) {
            try {
              if (!r.async && s3 === 1) return s3 = 0, env.stack.push(r), Promise.resolve().then(next);
              if (r.dispose) {
                var result = r.dispose.call(r.value);
                if (r.async) return s3 |= 2, Promise.resolve(result).then(next, function (e) {
                  fail2(e);
                  return next();
                });
              } else s3 |= 1;
            } catch (e) {
              fail2(e);
            }
          }
          if (s3 === 1) return env.hasError ? Promise.reject(env.error) : Promise.resolve();
          if (env.hasError) throw env.error;
        }
        return next();
      };
    })(typeof SuppressedError === "function" ? SuppressedError : function (error3, suppressed, message) {
      var e = new Error(message);
      return e.name = "SuppressedError", e.error = error3, e.suppressed = suppressed, e;
    });
    McpServerDisabledError = class extends Error {
      constructor(serverName) {
        super(`MCP server "${serverName}" is disabled`);
        this.name = "McpServerDisabledError";
      }
    };
    McpServerNotApprovedError = class extends Error {
      constructor(serverName) {
        super(`MCP server "${serverName}" has not been approved`);
        this.serverName = serverName;
        this.name = "McpServerNotApprovedError";
      }
    };
    ServerDisabledMiddleware = class {
      constructor(disabledService) {
        this.disabledService = disabledService;
      }
      async load(ctx, serverName, server, _configPath, next) {
        const isDisabled = await this.disabledService.isServerDisabled(serverName);
        if (isDisabled) {
          throw new McpServerDisabledError(serverName);
        }
        return await next(ctx, server);
      }
    };
    ServerApprovalMiddleware = class {
      constructor(approvalService) {
        this.approvalService = approvalService;
      }
      async load(ctx, serverName, server, configPath, next) {
        const env_1 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const _span = __addDisposableResource32(env_1, createSpan(ctx.withName("ServerApprovalMiddleware.load")), false);
          const isApproved = await this.approvalService.isServerApproved(serverName, server, configPath);
          if (!isApproved) {
            throw new McpServerNotApprovedError(serverName);
          }
          return await next(ctx, server);
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources32(env_1);
        }
      }
    };
    FileBasedMcpApprovalStore = class {
      constructor(approvalsPath, cwd) {
        this.approvalsPath = approvalsPath;
        this.cwd = cwd;
        this.approvalsPromise = this.loadApprovals();
      }
      async isServerApproved(serverName, server, _configPath) {
        const approvalKey = generateApprovalKey(serverName, server, this.cwd);
        const approvals = await this.getApprovals();
        return approvals.includes(approvalKey);
      }
      async loadApprovals() {
        try {
          const approvalsContent = await (0, import_promises27.readFile)(this.approvalsPath, "utf8");
          const parsed = JSON.parse(approvalsContent);
          if (!Array.isArray(parsed)) {
            await this.saveApprovalsToFile([]);
            return [];
          }
          return parsed;
        } catch (e) {
          if (e instanceof Error && e.message.includes("ENOENT")) {
            return [];
          }
          throw e;
        }
      }
      async getApprovals() {
        return this.approvalsPromise;
      }
      async addApproval(approvalKey) {
        const approvals = await this.approvalsPromise;
        if (!approvals.includes(approvalKey)) {
          approvals.push(approvalKey);
          await this.saveApprovals(approvals);
        }
      }
      async addApprovals(approvalKeys) {
        const approvals = await this.approvalsPromise;
        const newKeys = approvalKeys.filter(key => !approvals.includes(key));
        if (newKeys.length > 0) {
          approvals.push(...newKeys);
          await this.saveApprovals(approvals);
        }
      }
      async removeApproval(approvalKey) {
        const approvals = await this.approvalsPromise;
        const filtered = approvals.filter(key => key !== approvalKey);
        if (filtered.length !== approvals.length) {
          await this.saveApprovals(filtered);
        }
      }
      async clearApprovals(filter3) {
        const approvals = await this.approvalsPromise;
        const filtered = filter3 ? approvals.filter(key => !filter3(key)) : [];
        if (filtered.length !== approvals.length) {
          await this.saveApprovals(filtered);
        }
      }
      async saveApprovalsToFile(approvals) {
        await (0, import_promises27.mkdir)(import_node_path51.default.dirname(this.approvalsPath), {
          recursive: true
        });
        await (0, import_promises27.writeFile)(this.approvalsPath, JSON.stringify(approvals, null, 2));
      }
      async saveApprovals(approvals) {
        await this.saveApprovalsToFile(approvals);
        this.approvalsPromise = Promise.resolve(approvals);
      }
    };
  }
});
function getIfReady(promise) {
  let result;
  promise.then(value => {
    result = value;
  }).catch(() => {});
  return result;
}
var __addDisposableResource33, __disposeResources33, CachingMiddleware, CachedMcpClient;
var init_cache = __esm({
  "../mcp-agent-exec/dist/cache.js"() {
    "use strict";

    init_dist();
    __addDisposableResource33 = function (env, value, async) {
      if (value !== null && value !== void 0) {
        if (typeof value !== "object" && typeof value !== "function") throw new TypeError("Object expected.");
        var dispose2, inner;
        if (async) {
          if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
          dispose2 = value[Symbol.asyncDispose];
        }
        if (dispose2 === void 0) {
          if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
          dispose2 = value[Symbol.dispose];
          if (async) inner = dispose2;
        }
        if (typeof dispose2 !== "function") throw new TypeError("Object not disposable.");
        if (inner) dispose2 = function () {
          try {
            inner.call(this);
          } catch (e) {
            return Promise.reject(e);
          }
        };
        env.stack.push({
          value,
          dispose: dispose2,
          async
        });
      } else if (async) {
        env.stack.push({
          async: true
        });
      }
      return value;
    };
    __disposeResources33 = (function (SuppressedError2) {
      return function (env) {
        function fail2(e) {
          env.error = env.hasError ? new SuppressedError2(e, env.error, "An error was suppressed during disposal.") : e;
          env.hasError = true;
        }
        var r,
          s3 = 0;
        function next() {
          while (r = env.stack.pop()) {
            try {
              if (!r.async && s3 === 1) return s3 = 0, env.stack.push(r), Promise.resolve().then(next);
              if (r.dispose) {
                var result = r.dispose.call(r.value);
                if (r.async) return s3 |= 2, Promise.resolve(result).then(next, function (e) {
                  fail2(e);
                  return next();
                });
              } else s3 |= 1;
            } catch (e) {
              fail2(e);
            }
          }
          if (s3 === 1) return env.hasError ? Promise.reject(env.error) : Promise.resolve();
          if (env.hasError) throw env.error;
        }
        return next();
      };
    })(typeof SuppressedError === "function" ? SuppressedError : function (error3, suppressed, message) {
      var e = new Error(message);
      return e.name = "SuppressedError", e.error = error3, e.suppressed = suppressed, e;
    });
    CachingMiddleware = class {
      async load(ctx, serverName, server, _configPath, next) {
        const clientPromise = next(ctx, server);
        return new CachedMcpClient(ctx, serverName, clientPromise, server);
      }
    };
    CachedMcpClient = class {
      constructor(ctx, serverName, clientPromise, config2) {
        this.serverName = serverName;
        this.clientPromise = clientPromise;
        this.config = config2;
        this.clientPromiseTraceId = getSpan2(ctx)?.spanContext()?.traceId;
        this.toolsPromise = this.clientPromise.then(async client => {
          if (client === null) {
            return [];
          }
          return await client.getTools(ctx);
        });
        this.resourcesPromise = this.clientPromise.then(async client => {
          if (client === null) {
            return [];
          }
          return (await client.listResources(ctx)).resources;
        });
        this.promptsPromise = this.clientPromise.then(async client => {
          if (client === null) {
            return [];
          }
          return await client.listPrompts(ctx);
        });
        void this.toolsPromise.catch(() => {});
        void this.resourcesPromise.catch(() => {});
        void this.promptsPromise.catch(() => {});
      }
      async getTools(ctx) {
        const env_1 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const span = __addDisposableResource33(env_1, createSpan(ctx.withName("CachedMcpClient.getTools")), false);
          span.span.setAttribute("serverName", this.serverName);
          span.span.setAttribute("cacheTraceId", this.clientPromiseTraceId ?? "undefined");
          const currentValue = getIfReady(this.toolsPromise);
          if (currentValue !== void 0) {
            return currentValue;
          }
          return await this.toolsPromise;
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources33(env_1);
        }
      }
      async callTool(ctx, name17, args, toolCallId, elicitationProvider) {
        const env_2 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const span = __addDisposableResource33(env_2, createSpan(ctx.withName("CachedMcpClient.callTool")), false);
          const inner = await this.getClient(span.ctx);
          if (inner === null) {
            throw new Error("Client is not ready");
          }
          return inner.callTool(span.ctx, name17, args, toolCallId, elicitationProvider);
        } catch (e_2) {
          env_2.error = e_2;
          env_2.hasError = true;
        } finally {
          __disposeResources33(env_2);
        }
      }
      async getInstructions(ctx) {
        const env_3 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const span = __addDisposableResource33(env_3, createSpan(ctx.withName("CachedMcpClient.getInstructions")), false);
          const inner = await this.getClient(span.ctx);
          if (inner === null) {
            return void 0;
          }
          return await inner.getInstructions(span.ctx);
        } catch (e_3) {
          env_3.error = e_3;
          env_3.hasError = true;
        } finally {
          __disposeResources33(env_3);
        }
      }
      async getClient(ctx) {
        const env_4 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const span = __addDisposableResource33(env_4, createSpan(ctx.withName("CachedMcpClient.getClient")), false);
          span.span.setAttribute("serverName", this.serverName);
          span.span.setAttribute("cacheTraceId", this.clientPromiseTraceId ?? "undefined");
          return await this.clientPromise;
        } catch (e_4) {
          env_4.error = e_4;
          env_4.hasError = true;
        } finally {
          __disposeResources33(env_4);
        }
      }
      async listResources(ctx) {
        const env_5 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const span = __addDisposableResource33(env_5, createSpan(ctx.withName("CachedMcpClient.listResources")), false);
          span.span.setAttribute("serverName", this.serverName);
          span.span.setAttribute("cacheTraceId", this.clientPromiseTraceId ?? "undefined");
          const currentValue = getIfReady(this.resourcesPromise);
          if (currentValue !== void 0) {
            return {
              resources: currentValue
            };
          }
          return {
            resources: await this.resourcesPromise
          };
        } catch (e_5) {
          env_5.error = e_5;
          env_5.hasError = true;
        } finally {
          __disposeResources33(env_5);
        }
      }
      async readResource(ctx, args) {
        const env_6 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const span = __addDisposableResource33(env_6, createSpan(ctx.withName("CachedMcpClient.readResource")), false);
          const inner = await this.getClient(span.ctx);
          if (inner === null) {
            return {
              contents: []
            };
          }
          return inner.readResource(span.ctx, args);
        } catch (e_6) {
          env_6.error = e_6;
          env_6.hasError = true;
        } finally {
          __disposeResources33(env_6);
        }
      }
      async listPrompts(ctx) {
        const env_7 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const span = __addDisposableResource33(env_7, createSpan(ctx.withName("CachedMcpClient.listPrompts")), false);
          span.span.setAttribute("serverName", this.serverName);
          span.span.setAttribute("cacheTraceId", this.clientPromiseTraceId ?? "undefined");
          const currentValue = getIfReady(this.promptsPromise);
          if (currentValue !== void 0) {
            return currentValue;
          }
          return await this.promptsPromise;
        } catch (e_7) {
          env_7.error = e_7;
          env_7.hasError = true;
        } finally {
          __disposeResources33(env_7);
        }
      }
      async getPrompt(ctx, name17, args) {
        const env_8 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const span = __addDisposableResource33(env_8, createSpan(ctx.withName("CachedMcpClient.getPrompt")), false);
          const inner = await this.getClient(span.ctx);
          if (inner === null) {
            return {
              messages: []
            };
          }
          return inner.getPrompt(span.ctx, name17, args);
        } catch (e_8) {
          env_8.error = e_8;
          env_8.hasError = true;
        } finally {
          __disposeResources33(env_8);
        }
      }
      async getState(ctx) {
        const env_9 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const span = __addDisposableResource33(env_9, createSpan(ctx.withName("CachedMcpClient.getState")), false);
          span.span.setAttribute("serverName", this.serverName);
          const inner = await this.getClient(span.ctx);
          if (inner === null) {
            throw new Error("Client is not ready");
          }
          return await inner.getState(span.ctx);
        } catch (e_9) {
          env_9.error = e_9;
          env_9.hasError = true;
        } finally {
          __disposeResources33(env_9);
        }
      }
      async close() {
        try {
          const inner = await this.clientPromise;
          await inner?.close?.();
        } catch {}
      }
    };
  }
});
function extractTextFromNonTextContent(item) {
  const itemAny = item;
  if (itemAny.resource && typeof itemAny.resource === "object") {
    const resource = itemAny.resource;
    if (typeof resource.text === "string") {
      return resource.text;
    } else if (typeof resource.blob === "string") {
      try {
        return Buffer.from(resource.blob, "base64").toString("utf8");
      } catch {
        return `[Binary resource: ${resource.uri ?? "unknown"}]`;
      }
    } else {
      return `Resource: ${resource.uri ?? "unknown"}${resource.name ? ` (${resource.name})` : ""}`;
    }
  } else if (itemAny.uri) {
    return `Resource: ${itemAny.uri}${itemAny.name ? ` (${itemAny.name})` : ""}`;
  } else {
    return `Unsupported content type "${item.type}": ${JSON.stringify(item)}`;
  }
}
var init_common9 = __esm({
  "../mcp-agent-exec/dist/common.js"() {
    "use strict";
  }
});
var init_parse4 = __esm({
  "../../node_modules/.pnpm/zod@3.25.76/node_modules/zod/v4/mini/parse.js"() {
    init_core5();
  }
});
function string4(params) {
  return _string(ZodMiniString, params);
}
function number4(params) {
  return _number(ZodMiniNumber, params);
}
function never2(params) {
  return _never(ZodMiniNever, params);
}
function array2(element, params) {
  return new ZodMiniArray({
    type: "array",
    element,
    ...util_exports.normalizeParams(params)
  });
}
function object3(shape, params) {
  const def = {
    type: "object",
    get shape() {
      util_exports.assignProp(this, "shape", {
        ...shape
      });
      return this.shape;
    },
    ...util_exports.normalizeParams(params)
  };
  return new ZodMiniObject(def);
}
function strictObject(shape, params) {
  return new ZodMiniObject({
    type: "object",
    get shape() {
      util_exports.assignProp(this, "shape", {
        ...shape
      });
      return this.shape;
    },
    catchall: never2(),
    ...util_exports.normalizeParams(params)
  });
}
function union2(options2, params) {
  return new ZodMiniUnion({
    type: "union",
    options: options2,
    ...util_exports.normalizeParams(params)
  });
}
function record2(keyType, valueType, params) {
  return new ZodMiniRecord({
    type: "record",
    keyType,
    valueType,
    ...util_exports.normalizeParams(params)
  });
}
function _enum2(values, params) {
  const entries = Array.isArray(values) ? Object.fromEntries(values.map(v2 => [v2, v2])) : values;
  return new ZodMiniEnum({
    type: "enum",
    entries,
    ...util_exports.normalizeParams(params)
  });
}
function literal2(value, params) {
  return new ZodMiniLiteral({
    type: "literal",
    values: Array.isArray(value) ? value : [value],
    ...util_exports.normalizeParams(params)
  });
}
function optional2(innerType) {
  return new ZodMiniOptional({
    type: "optional",
    innerType
  });
}
function _catch2(innerType, catchValue) {
  return new ZodMiniCatch({
    type: "catch",
    innerType,
    catchValue: typeof catchValue === "function" ? catchValue : () => catchValue
  });
}
var ZodMiniType, ZodMiniString, ZodMiniNumber, ZodMiniNever, ZodMiniArray, ZodMiniObject, ZodMiniUnion, ZodMiniRecord, ZodMiniEnum, ZodMiniLiteral, ZodMiniOptional, ZodMiniCatch;
var init_schemas3 = __esm({
  "../../node_modules/.pnpm/zod@3.25.76/node_modules/zod/v4/mini/schemas.js"() {
    init_core5();
    init_core5();
    init_parse4();
    ZodMiniType = $constructor("ZodMiniType", (inst, def) => {
      if (!inst._zod) throw new Error("Uninitialized schema in ZodMiniType.");
      $ZodType.init(inst, def);
      inst.def = def;
      inst.parse = (data, params) => parse7(inst, data, params, {
        callee: inst.parse
      });
      inst.safeParse = (data, params) => safeParse(inst, data, params);
      inst.parseAsync = async (data, params) => parseAsync(inst, data, params, {
        callee: inst.parseAsync
      });
      inst.safeParseAsync = async (data, params) => safeParseAsync(inst, data, params);
      inst.check = (...checks) => {
        return inst.clone({
          ...def,
          checks: [...(def.checks ?? []), ...checks.map(ch => typeof ch === "function" ? {
            _zod: {
              check: ch,
              def: {
                check: "custom"
              },
              onattach: []
            }
          } : ch)]
        });
      };
      inst.clone = (_def, params) => clone2(inst, _def, params);
      inst.brand = () => inst;
      inst.register = (reg, meta) => {
        reg.add(inst, meta);
        return inst;
      };
    });
    ZodMiniString = $constructor("ZodMiniString", (inst, def) => {
      $ZodString.init(inst, def);
      ZodMiniType.init(inst, def);
    });
    ZodMiniNumber = $constructor("ZodMiniNumber", (inst, def) => {
      $ZodNumber.init(inst, def);
      ZodMiniType.init(inst, def);
    });
    ZodMiniNever = $constructor("ZodMiniNever", (inst, def) => {
      $ZodNever.init(inst, def);
      ZodMiniType.init(inst, def);
    });
    ZodMiniArray = $constructor("ZodMiniArray", (inst, def) => {
      $ZodArray.init(inst, def);
      ZodMiniType.init(inst, def);
    });
    ZodMiniObject = $constructor("ZodMiniObject", (inst, def) => {
      $ZodObject.init(inst, def);
      ZodMiniType.init(inst, def);
      util_exports.defineLazy(inst, "shape", () => def.shape);
    });
    ZodMiniUnion = $constructor("ZodMiniUnion", (inst, def) => {
      $ZodUnion.init(inst, def);
      ZodMiniType.init(inst, def);
    });
    ZodMiniRecord = $constructor("ZodMiniRecord", (inst, def) => {
      $ZodRecord.init(inst, def);
      ZodMiniType.init(inst, def);
    });
    ZodMiniEnum = $constructor("ZodMiniEnum", (inst, def) => {
      $ZodEnum.init(inst, def);
      ZodMiniType.init(inst, def);
    });
    ZodMiniLiteral = $constructor("ZodMiniLiteral", (inst, def) => {
      $ZodLiteral.init(inst, def);
      ZodMiniType.init(inst, def);
    });
    ZodMiniOptional = $constructor("ZodMiniOptional", (inst, def) => {
      $ZodOptional.init(inst, def);
      ZodMiniType.init(inst, def);
    });
    ZodMiniCatch = $constructor("ZodMiniCatch", (inst, def) => {
      $ZodCatch.init(inst, def);
      ZodMiniType.init(inst, def);
    });
  }
});
var init_checks3 = __esm({
  "../../node_modules/.pnpm/zod@3.25.76/node_modules/zod/v4/mini/checks.js"() {
    init_core5();
  }
});
var init_iso2 = __esm({
  "../../node_modules/.pnpm/zod@3.25.76/node_modules/zod/v4/mini/iso.js"() {}
});
var init_coerce2 = __esm({
  "../../node_modules/.pnpm/zod@3.25.76/node_modules/zod/v4/mini/coerce.js"() {}
});
var init_external3 = __esm({
  "../../node_modules/.pnpm/zod@3.25.76/node_modules/zod/v4/mini/external.js"() {
    init_core5();
    init_parse4();
    init_schemas3();
    init_checks3();
    init_locales();
    init_iso2();
    init_coerce2();
  }
});
var init_mini = __esm({
  "../../node_modules/.pnpm/zod@3.25.76/node_modules/zod/v4/mini/index.js"() {
    init_external3();
  }
});
var init_v4_mini = __esm({
  "../../node_modules/.pnpm/zod@3.25.76/node_modules/zod/v4-mini/index.js"() {
    init_mini();
  }
});
var MAX_CA_BUNDLE_LENGTH, authSchema, tlsSchema, stdioServerSchema, remoteServerSchema, serverSchema, mcpConfigSchema2;
var init_dist26 = __esm({
  "../mcp-config/dist/index.js"() {
    "use strict";

    init_v4_mini();
    MAX_CA_BUNDLE_LENGTH = 128 * 1024;
    authSchema = object3({
      CLIENT_ID: string4(),
      CLIENT_SECRET: optional2(string4()),
      scopes: optional2(array2(string4()))
    });
    tlsSchema = strictObject({
      caBundle: string4().check(_trim(), _minLength(1), _maxLength(MAX_CA_BUNDLE_LENGTH))
    });
    stdioServerSchema = object3({
      type: optional2(literal2("stdio")),
      command: string4(),
      args: optional2(array2(string4())),
      env: optional2(record2(string4(), string4())),
      envFile: optional2(string4()),
      cwd: optional2(string4()),
      enabledTools: optional2(array2(string4())),
      startupTimeoutSec: _catch2(optional2(number4().check(_positive())), void 0)
    });
    remoteServerSchema = object3({
      type: optional2(_enum2(["http", "sse"])),
      url: string4(),
      headers: optional2(record2(string4(), string4())),
      auth: optional2(authSchema),
      tls: optional2(tlsSchema),
      placement: optional2(_enum2(["server", "client"])),
      enabledTools: optional2(array2(string4()))
    });
    serverSchema = union2([stdioServerSchema, remoteServerSchema]);
    mcpConfigSchema2 = object3({
      mcpServers: record2(string4(), serverSchema)
    });
  }
});
var init_mcp_config_schema = __esm({
  "../mcp-core/dist/config/mcp-config-schema.js"() {
    "use strict";

    init_dist26();
  }
});