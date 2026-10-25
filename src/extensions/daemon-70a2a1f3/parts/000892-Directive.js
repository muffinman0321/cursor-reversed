"use strict";

    import_node_child_process12 = require("node:child_process");
    import_node_crypto21 = require("node:crypto");
    init_dist2();
    init_dist();
    init_dist4();
    init_dist25();
    init_mcp_pb();
    init_dist3();
    init_auth2();
    init_client2();
    init_sse();
    init_stdio2();
    init_streamableHttp();
    init_types13();
    init_server_signals();
    init_mcp_session_termination();
    init_mcp_sessionless_initialize();
    init_shared_json_schema_validator();
    init_stdio_stderr();
    __addDisposableResource34 = function (env, value, async) {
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
    __disposeResources34 = (function (SuppressedError2) {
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
    COMMAND_MCP_CONNECT_TIMEOUT_MS = 6e4;
    MAX_COMMAND_MCP_CONNECT_TIMEOUT_MS = 5 * 60 * 1e3;
    mcpToolAttemptCounter = createCounter(MCP_TOOL_ATTEMPT_METRIC, {
      description: "One MCP tools/call dial, split by payload, HTTP, and other dial failures",
      labelNames: ["error_class", "error_code", "transport"]
    });
    OAUTH_GRANT_TYPES = ["authorization_code", "refresh_token"];
    OAUTH_RESPONSE_TYPES = ["code"];
    InMemoryOAuthClientProvider = class {
      constructor(options2) {
        this._identifier = options2.identifier;
        this._redirectUrl = options2.redirectUrl;
        this._serverUrl = options2.serverUrl;
        this._restMcpProviderMetadata = options2.restMcpProviderMetadata;
        this.validateResourceURL = options2.restMcpProviderMetadata?.omitResourceIndicator === true ? async () => void 0 : mcpResourceUrlValidatorForUrl(options2.serverUrl);
        this._clientMetadata = options2.clientMetadata;
        this._scopes = options2.scopes;
        this._tokens = options2.tokens;
        this._clientInformation = options2.clientInformation;
        this._saveTokens = options2.saveTokens;
        this._prepareForRefresh = options2.prepareForRefresh;
        this._releaseRefreshLeaseOnError = options2.releaseRefreshLeaseOnError;
        this._invalidateCredentials = options2.invalidateCredentials;
        this._saveClientInformation = options2.saveClientInformation;
        this.addClientAuthentication = options2.addClientAuthentication;
      }
      get redirectUrl() {
        return this._redirectUrl;
      }
      get clientMetadata() {
        return this._clientMetadata;
      }
      state() {
        this._oauthAttemptId = (0, import_node_crypto21.randomUUID)();
        this._oauthState = encodeMcpOAuthState(this._identifier, getMcpOAuthCallbackOwner(this._redirectUrl), this._oauthAttemptId);
        return this._oauthState;
      }
      clientInformation() {
        return this._clientInformation;
      }
      hasClientInformation() {
        return this._clientInformation !== void 0;
      }
      async saveClientInformation(info2) {
        this._clientInformation = info2;
        await this._saveClientInformation(info2);
      }
      tokens() {
        return this._tokens;
      }
      async saveTokens(tokens) {
        this._tokens = tokens;
        await this._saveTokens(tokens);
      }
      async prepareForRefresh() {
        await this._prepareForRefresh?.();
      }
      async releaseRefreshLeaseOnError(underlyingError) {
        await this._releaseRefreshLeaseOnError?.(underlyingError);
      }
      async invalidateCredentials(scope) {
        switch (scope) {
          case "tokens":
            this._tokens = void 0;
            break;
          case "client":
            this._clientInformation = void 0;
            break;
          case "verifier":
            this._codeVerifier = void 0;
            this._oauthState = void 0;
            this._oauthAttemptId = void 0;
            break;
          case "all":
            this._tokens = void 0;
            this._clientInformation = void 0;
            this._codeVerifier = void 0;
            this._oauthState = void 0;
            this._oauthAttemptId = void 0;
            this._lastRedirectUrl = void 0;
            break;
          default:
            {
              const _exhaustiveCheck = scope;
              return _exhaustiveCheck;
            }
        }
        await this._invalidateCredentials?.(scope);
      }
      redirectToAuthorization(authorizationUrl) {
        applyConfiguredOAuthScopeOverride(authorizationUrl, this._scopes);
        if (this._serverUrl !== void 0) {
          applyMcpOAuthProviderAuthorizationParams(authorizationUrl, this._serverUrl);
        }
        for (const [key, value] of Object.entries(this._restMcpProviderMetadata?.authorizationParams ?? {})) {
          authorizationUrl.searchParams.set(key, value);
        }
        if (this._restMcpProviderMetadata?.omitConsentPrompt === true || isEntraAuthorizationUrl(authorizationUrl)) {
          stripConsentPrompt(authorizationUrl);
        }
        this._lastRedirectUrl = authorizationUrl;
      }
      get lastRedirectUrl() {
        return this._lastRedirectUrl;
      }
      async saveCodeVerifier(codeVerifier) {
        this._codeVerifier = codeVerifier;
      }
      codeVerifier() {
        if (!this._codeVerifier) {
          throw new Error("No code verifier saved");
        }
        return this._codeVerifier;
      }
    };
    liveStdioMcpChildPids = new Set();
    stdioMcpKillOnExitInstalled = false;