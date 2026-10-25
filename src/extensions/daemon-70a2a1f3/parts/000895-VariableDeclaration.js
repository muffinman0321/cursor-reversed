var init_network_controls = __esm({
  "../mcp-agent-exec/dist/network-controls.js"() {
    "use strict";

    init_dist25();
    init_dist25();
  }
});
function structuredLoggerToMcpOAuthLifecycleLogger(args) {
  const {
    logger: logger157,
    ctx
  } = args;
  return {
    debug: (message, metadata) => logger157.debug(ctx, message, metadata),
    info: (message, metadata) => logger157.info(ctx, message, metadata),
    warn: (message, metadata) => logger157.warn(ctx, message, metadata),
    error: (message, error3, metadata) => logger157.error(ctx, message, error3, metadata)
  };
}
function createContextStructuredLifecycleLogger(ctx, logger157) {
  return structuredLoggerToMcpOAuthLifecycleLogger({
    ctx,
    logger: logger157
  });
}
var LoggedScopedMcpTokenStorage, IdentifierScopedTokenStorage, NoOpScopedTokenStorage;
var init_oauth_logging2 = __esm({
  "../mcp-agent-exec/dist/oauth-logging.js"() {
    "use strict";

    init_dist25();
    LoggedScopedMcpTokenStorage = class {
      constructor(options2) {
        this.options = options2;
        emitMcpOAuthLifecycleLog({
          logger: options2.logger,
          event: "mcp_oauth_provider_initialized",
          metadata: this.baseMetadata
        });
      }
      get baseMetadata() {
        return {
          identifier: this.options.identifier,
          ...(this.options.serverUrl ? {
            serverUrl: snapshotServerUrlForLog(this.options.serverUrl)
          } : {})
        };
      }
      async loadTokens() {
        const tokens = await this.options.inner.loadTokens();
        emitMcpOAuthLifecycleLog({
          logger: this.options.logger,
          event: "mcp_oauth_tokens_loaded",
          level: "debug",
          metadata: {
            ...this.baseMetadata,
            ...buildOAuthTokensSnapshotForLog(tokens)
          }
        });
        return tokens;
      }
      async saveTokens(tokens) {
        await this.options.inner.saveTokens(tokens);
        emitMcpOAuthLifecycleLog({
          logger: this.options.logger,
          event: "mcp_oauth_tokens_saved",
          metadata: {
            ...this.baseMetadata,
            ...buildOAuthTokensSnapshotForLog(tokens, {
              expiresInIsFresh: true
            })
          }
        });
      }
      async prepareForRefresh() {
        emitMcpOAuthLifecycleLog({
          logger: this.options.logger,
          event: "mcp_oauth_refresh_prepare",
          metadata: this.baseMetadata
        });
        await this.options.inner.prepareForRefresh?.();
      }
      async releaseRefreshLeaseOnError(underlyingError) {
        emitMcpOAuthLifecycleLog({
          logger: this.options.logger,
          event: "mcp_oauth_refresh_error_release",
          level: "warn",
          error: underlyingError,
          metadata: {
            ...this.baseMetadata,
            ...getMcpOAuthErrorLogMetadata(underlyingError)
          }
        });
        await this.options.inner.releaseRefreshLeaseOnError?.(underlyingError);
      }
      async loadClientInformation() {
        const clientInformation = await this.options.inner.loadClientInformation();
        emitMcpOAuthLifecycleLog({
          logger: this.options.logger,
          event: "mcp_oauth_client_info_loaded",
          level: "debug",
          metadata: {
            ...this.baseMetadata,
            ...buildOAuthClientInformationSnapshotForLog(clientInformation)
          }
        });
        return clientInformation;
      }
      async saveClientInformation(clientInfo) {
        await this.options.inner.saveClientInformation(clientInfo);
        emitMcpOAuthLifecycleLog({
          logger: this.options.logger,
          event: "mcp_oauth_client_info_saved",
          metadata: {
            ...this.baseMetadata,
            ...buildOAuthClientInformationSnapshotForLog(clientInfo)
          }
        });
      }
      async invalidateCredentials(scope) {
        if (this.options.inner.invalidateCredentials === void 0) {
          return;
        }
        emitMcpOAuthLifecycleLog({
          logger: this.options.logger,
          event: "mcp_oauth_credentials_invalidated",
          level: "warn",
          metadata: {
            ...this.baseMetadata,
            scope
          }
        });
        await this.options.inner.invalidateCredentials(scope);
      }
      tokenEndpointAuth(args) {
        return this.options.inner.tokenEndpointAuth?.(args);
      }
    };
    IdentifierScopedTokenStorage = class {
      constructor(storage, identifier2) {
        this.storage = storage;
        this.identifier = identifier2;
      }
      async loadTokens() {
        return this.storage.loadTokens(this.identifier);
      }
      async saveTokens(tokens) {
        return this.storage.saveTokens(this.identifier, tokens);
      }
      async loadClientInformation() {
        return this.storage.loadClientInformation(this.identifier);
      }
      async saveClientInformation(clientInfo) {
        return this.storage.saveClientInformation(this.identifier, clientInfo);
      }
    };
    NoOpScopedTokenStorage = class {
      constructor(inner) {
        this.inner = inner;
      }
      async loadTokens() {
        return void 0;
      }
      async loadClientInformation() {
        return void 0;
      }
      async saveTokens(tokens) {
        return this.inner.saveTokens(tokens);
      }
      async saveClientInformation(clientInfo) {
        return this.inner.saveClientInformation(clientInfo);
      }
      async invalidateCredentials(scope) {
        await this.inner.invalidateCredentials?.(scope);
      }
    };
  }
});
var mcp_sandbox_policy_exports = {};
__export(mcp_sandbox_policy_exports, {
  buildMcpSandboxPolicy: () => buildMcpSandboxPolicy
});
var init_mcp_sandbox_policy2 = __esm({
  "../mcp-agent-exec/dist/mcp-sandbox-policy.js"() {
    "use strict";

    init_dist25();
  }
});
function expandPath(args) {
  const {
    filePath,
    baseDir
  } = args;
  if (filePath === "~" || filePath.startsWith("~/")) {
    return import_node_path52.default.join(import_node_os15.default.homedir(), filePath.slice(1));
  }
  if (filePath.startsWith("./") || filePath === ".") {
    return import_node_path52.default.resolve(baseDir ?? process.cwd(), filePath);
  }
  return filePath;
}
function isMcpNetworkControlsConfigService(middleware) {
  return typeof middleware.getMcpNetworkControlsConfig === "function";
}
function getMcpNetworkControlsServerIdentity(server) {
  if ("url" in server) {
    return {
      url: server.url
    };
  }
  return {
    command: [server.command, ...(server.args ?? [])].join(" ")
  };
}
function countMcpSandboxLogList(values) {
  return values?.length ?? 0;
}
function computeMcpSandboxPolicyHash(config2) {
  if (config2 === void 0) {
    return void 0;
  }
  return (0, import_node_crypto22.createHash)("sha256").update(computeMcpSandboxPolicyFingerprint(config2)).digest("hex");
}
function getMcpSandboxLogMessage(args) {
  return `Sandboxing local MCP server "${args.serverName}" with network controls: networkControlsEnabled=${String(args.networkControlsConfig?.enabled === true)}, mcpNetworkMode=${args.networkControlsConfig?.mcpNetworkMode ?? "unset"}, mcpNetworkAllowlistCount=${countMcpSandboxLogList(args.networkControlsConfig?.mcpNetworkAllowlist)}, mcpNetworkDenylistCount=${countMcpSandboxLogList(args.networkControlsConfig?.mcpNetworkDenylist)}, localAgentNetworkAllowlistCount=${countMcpSandboxLogList(args.networkControlsConfig?.localAgentNetworkAllowlist)}, sandboxPolicyHash=${computeMcpSandboxPolicyHash(args.sandboxNetworkControlsConfig) ?? "none"}`;
}
function getMcpSandboxLogMetadata(args) {
  return {
    event: "mcp_stdio_sandbox_policy",
    serverName: args.serverName,
    networkControlsEnabled: args.networkControlsConfig?.enabled === true,
    mcpNetworkMode: args.networkControlsConfig?.mcpNetworkMode,
    mcpNetworkAllowlistCount: countMcpSandboxLogList(args.networkControlsConfig?.mcpNetworkAllowlist),
    mcpNetworkDenylistCount: countMcpSandboxLogList(args.networkControlsConfig?.mcpNetworkDenylist),
    localAgentNetworkAllowlistCount: countMcpSandboxLogList(args.networkControlsConfig?.localAgentNetworkAllowlist),
    sandboxPolicyHash: computeMcpSandboxPolicyHash(args.sandboxNetworkControlsConfig)
  };
}
async function loadCommandBasedServerWithElicitation(ctx, serverName, commandBasedServer, networkControlsService) {
  const expandedCwd = commandBasedServer.cwd ? expandPath({
    filePath: commandBasedServer.cwd
  }) : void 0;
  let command;
  let args;
  if (commandBasedServer.args && commandBasedServer.args.length > 0) {
    command = expandPath({
      filePath: commandBasedServer.command,
      baseDir: expandedCwd
    });
    args = commandBasedServer.args.map(arg => expandPath({
      filePath: arg,
      baseDir: expandedCwd
    }));
  } else {
    const parts = parseArgsStringToArgv(commandBasedServer.command);
    command = expandPath({
      filePath: parts[0],
      baseDir: expandedCwd
    });
    args = parts.slice(1).map(arg => expandPath({
      filePath: arg,
      baseDir: expandedCwd
    }));
  }
  const env = commandBasedServer.env ?? {};
  const {
    startupTimeoutSec
  } = commandBasedServer;
  const networkControlsConfig = await networkControlsService?.getMcpNetworkControlsConfig?.({
    command: [commandBasedServer.command, ...(commandBasedServer.args ?? [])].join(" ")
  });
  const sandboxNetworkControlsConfig = getStdioMcpSandboxConfig(networkControlsConfig);
  if (sandboxNetworkControlsConfig !== void 0) {
    const {
      buildMcpSandboxPolicy: buildMcpSandboxPolicy2
    } = await Promise.resolve().then(() => (init_mcp_sandbox_policy2(), mcp_sandbox_policy_exports));
    const {
      SandboxUnsupportedError: SandboxUnsupportedError2,
      spawnInSandbox: spawnInSandbox2
    } = await Promise.resolve().then(() => (init_api(), api_exports));
    const effectiveCwd = expandedCwd ?? process.cwd();
    const sandboxPolicy = await buildMcpSandboxPolicy2(sandboxNetworkControlsConfig, effectiveCwd);
    logger45.info(ctx, getMcpSandboxLogMessage({
      serverName,
      networkControlsConfig,
      sandboxNetworkControlsConfig
    }), getMcpSandboxLogMetadata({
      serverName,
      networkControlsConfig,
      sandboxNetworkControlsConfig
    }));
    try {
      return await McpSdkClient.fromCommand(ctx, serverName, {
        command,
        args,
        cwd: expandedCwd,
        startupTimeoutSec
      }, env, {
        spawn: (cmd, spawnArgs, opts) => spawnInSandbox2(cmd, spawnArgs, opts, sandboxPolicy)
      });
    } catch (error3) {
      if (error3 instanceof SandboxUnsupportedError2) {
        throw new McpSandboxUnavailableError(serverName, error3);
      }
      throw error3;
    }
  }
  if (networkControlsConfig?.enabled === true && networkControlsConfig.mcpNetworkMode === "no_sandbox") {
    if (networkControlsConfig.win32UserExtensionUnsandbox === true) {
      logger45.info(ctx, `Starting local MCP server "${serverName}" without MCP sandboxing`, {
        event: "mcp_stdio_win32_user_extension_unsandbox",
        serverName
      });
    } else {
      logger45.info(ctx, `Starting local MCP server "${serverName}" without MCP sandboxing`);
    }
  }
  return McpSdkClient.fromCommand(ctx, serverName, {
    command,
    args,
    cwd: expandedCwd,
    startupTimeoutSec
  }, env);
}
function createHttpExchangeLogging(ctx, serverName) {
  return {
    logger: {
      debug: (message, metadata) => logger45.debug(ctx, message, metadata),
      info: (message, metadata) => logger45.info(ctx, message, metadata),
      warn: (message, metadata) => logger45.warn(ctx, message, metadata),
      error: (message, error3, metadata) => logger45.error(ctx, message, error3, metadata)
    },
    metadata: {
      identifier: serverName,
      source: "mcp-agent-exec"
    }
  };
}
async function loadLegacyHttpServer(ctx, serverName, remoteServer, tokenStorage, authRedirectUrl) {
  const lifecycleLogger = createContextStructuredLifecycleLogger(ctx, logger45);
  const httpExchangeLogging = createHttpExchangeLogging(ctx, serverName);
  return McpSdkClient.fromStreamableHttp(serverName, remoteServer, tokenStorage, remoteServer.headers, authRedirectUrl, void 0, httpExchangeLogging, lifecycleLogger);
}
async function loadServer(ctx, serverName, server, tokenStorage, middlewareSettings = {
  middlewares: [],
  configPath: ""
}, authRedirectUrlGenerator) {
  const env_1 = {
    stack: [],
    error: void 0,
    hasError: false
  };
  try {
    const {
      middlewares,
      configPath
    } = middlewareSettings;
    const span = __addDisposableResource35(env_1, createSpan(ctx.withName("mcp-agent-exec.loadServer")), false);
    span.span.setAttribute("serverName", serverName);
    let next = async (previousCtx, currentServer) => {
      const env_2 = {
        stack: [],
        error: void 0,
        hasError: false
      };
      try {
        const nextSpan = __addDisposableResource35(env_2, createSpan(previousCtx.withName("loadServer.next")), false);
        nextSpan.span.setAttribute("serverName", serverName);
        const middlewareCtx = nextSpan.ctx;
        if ("command" in currentServer) {
          nextSpan.span.setAttribute("kind", "command");
          const networkService = middlewares.find(isMcpNetworkControlsConfigService);
          return await loadCommandBasedServerWithElicitation(middlewareCtx, serverName, currentServer, networkService);
        }
        if ("url" in currentServer) {
          nextSpan.span.setAttribute("kind", "url");
          const authRedirectUrl = authRedirectUrlGenerator?.(serverName);
          return await loadLegacyHttpServer(middlewareCtx, serverName, currentServer, tokenStorage, authRedirectUrl);
        }
        throw new Error(`Invalid server: ${JSON.stringify(currentServer)}`);
      } catch (e_2) {
        env_2.error = e_2;
        env_2.hasError = true;
      } finally {
        __disposeResources35(env_2);
      }
    };
    for (const middleware of middlewares) {
      const previousNext = next;
      next = async (middlewareCtx, middlewareServer) => {
        return await middleware.load(middlewareCtx, serverName, middlewareServer, configPath, previousNext);
      };
    }
    return await next(span.ctx, server);
  } catch (e_1) {
    env_1.error = e_1;
    env_1.hasError = true;
  } finally {
    __disposeResources35(env_1);
  }
}
function isExpectedSkippedMcpLoadError(error3) {
  return error3 instanceof McpServerDisabledError || error3 instanceof McpServerNotApprovedError || error3 instanceof McpServerBlockedError;
}
function logMcpDefinitionLoadFailure(ctx, definition, error3) {
  logger45.warn(ctx, "Failed to load MCP server", {
    identifier: definition.identifier,
    source: definition.source,
    configPath: definition.configPath,
    metadata: definition.metadata,
    errorMessage: error3 instanceof Error ? error3.message : String(error3),
    stderrTail: getMcpStdioStderrTail(error3)
  });
}
var import_node_crypto22, import_node_os15, import_node_path52, __addDisposableResource35, __disposeResources35, logger45, FileConfigMcpDefinitionSource, DefinitionMcpLoader, McpServerBlockedError, ServerBlockingMiddleware;
var init_loader2 = __esm({
  "../mcp-agent-exec/dist/loader.js"() {
    "use strict";

    import_node_crypto22 = require("node:crypto");
    import_node_os15 = __toESM(require("node:os"), 1);
    import_node_path52 = __toESM(require("node:path"), 1);
    init_dist();
    init_dist25();
    init_dist3();
    init_string_argv();
    init_approval_store();
    init_config();
    init_mcp6();
    init_network_controls();
    init_oauth_logging2();
    init_stdio_stderr();
    init_dist25();
    __addDisposableResource35 = function (env, value, async) {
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
    __disposeResources35 = (function (SuppressedError2) {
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
    logger45 = createLogger("DefinitionMcpLoader");
    FileConfigMcpDefinitionSource = class {
      constructor(configPath) {
        this.configPath = configPath;
        this.configPromise = getMcpConfig(configPath);
      }
      clearCache() {
        this.configPromise = getMcpConfig(this.configPath);
      }
      async getDefinitions(_ctx, _cache = true) {
        const config2 = await this.configPromise;
        return Object.entries(config2.mcpServers).map(([identifier2, serverConfig]) => ({
          identifier: identifier2,
          serverConfig,
          configPath: this.configPath
        }));
      }
    };
    DefinitionMcpLoader = class {
      constructor(source, tokenStorage, middlewares = [], options2 = {}) {
        this.source = source;
        this.tokenStorage = tokenStorage;
        this.middlewares = middlewares;
        this.options = options2;
        this.clientCache = new Map();
      }
      async load(ctx, cache2 = true) {
        const env_3 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const _span = __addDisposableResource35(env_3, createSpan(ctx.withName("DefinitionMcpLoader.load")), false);
          if (!cache2) {
            await this.closeAllCachedClients();
            this.source.clearCache?.();
          }
          const definitions = await this.source.getDefinitions(ctx, cache2);
          await this.evictClientsOnSandboxPolicyChange(ctx, definitions);
          const clients = {};
          await asyncMapValues([...definitions], async definition => {
            try {
              const cachedClient = cache2 ? this.clientCache.get(definition.identifier) : void 0;
              const client = cachedClient ?? (await this.loadDefinitionClient(ctx, definition));
              if (!cachedClient) {
                this.clientCache.set(definition.identifier, client);
              }
              clients[definition.identifier] = client;
            } catch (error3) {
              if (this.handleDefinitionLoadError(ctx, definition, error3)) {
                return;
              }
              logMcpDefinitionLoadFailure(ctx, definition, error3);
            }
          }, {
            max: this.options.maxConcurrency ?? Math.max(definitions.length, 1)
          });
          return new McpManager(clients, this.options.elicitationFactory);
        } catch (e_3) {
          env_3.error = e_3;
          env_3.hasError = true;
        } finally {
          __disposeResources35(env_3);
        }
      }
      clearClient(identifier2) {
        this.clientCache.delete(identifier2);
      }
      clearAllMcpCaches() {
        this.clientCache.clear();
      }
      async evictClientsOnSandboxPolicyChange(ctx, definitions) {
        const service = this.middlewares.find(isMcpNetworkControlsConfigService);
        if (!service) {
          return;
        }
        let fingerprint;
        try {
          fingerprint = JSON.stringify(await Promise.all([...definitions].sort((a, b2) => a.identifier.localeCompare(b2.identifier)).map(async definition => {
            const config2 = (await service.getMcpNetworkControlsConfig?.(getMcpNetworkControlsServerIdentity(definition.serverConfig))) ?? {};
            return [definition.identifier, computeMcpSandboxPolicyFingerprint(config2)];
          })));
        } catch {
          return;
        }
        const previous = this.sandboxPolicyFingerprint;
        this.sandboxPolicyFingerprint = fingerprint;
        if (previous !== void 0 && previous !== fingerprint) {
          logger45.info(ctx, "MCP network-controls policy changed; reloading MCP clients to apply the new egress policy");
          await this.closeAllCachedClients();
        }
      }
      async closeAllCachedClients() {
        const cachedClients = [...this.clientCache.values()];
        this.clientCache.clear();
        await asyncMapValues(cachedClients, async client => {
          try {
            await client.close?.();
          } catch {}
        }, {
          max: Math.max(cachedClients.length, 1)
        });
      }
      async loadClient(ctx, identifier2, ignoreTokens) {
        const env_4 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const _span = __addDisposableResource35(env_4, createSpan(ctx.withName("DefinitionMcpLoader.loadClient")), false);
          const definitions = await this.source.getDefinitions(ctx);
          await this.evictClientsOnSandboxPolicyChange(ctx, definitions);
          if (!ignoreTokens) {
            const cached2 = this.clientCache.get(identifier2);
            if (cached2) {
              return cached2;
            }
          }
          const definition = definitions.find(candidate => candidate.identifier === identifier2);
          if (!definition) {
            throw new Error(`MCP server "${identifier2}" not found in config`);
          }
          let client;
          try {
            client = await this.loadDefinitionClient(ctx, definition, ignoreTokens);
          } catch (error3) {
            this.handleDefinitionLoadError(ctx, definition, error3);
            throw error3;
          }
          if (!ignoreTokens) {
            this.clientCache.set(identifier2, client);
          }
          return client;
        } catch (e_4) {
          env_4.error = e_4;
          env_4.hasError = true;
        } finally {
          __disposeResources35(env_4);
        }
      }
      async loadDefinitionClient(ctx, definition, ignoreTokens) {
        const identifier2 = definition.authStorageKey ?? definition.identifier;
        const inner = new IdentifierScopedTokenStorage(this.tokenStorage, identifier2);
        const lifecycleLogger = createContextStructuredLifecycleLogger(ctx, logger45);
        const loggedScopedTokenStorage = new LoggedScopedMcpTokenStorage({
          inner,
          logger: lifecycleLogger,
          identifier: identifier2,
          serverUrl: "url" in definition.serverConfig ? definition.serverConfig.url : void 0
        });
        const scopedTokenStorage = ignoreTokens ? new NoOpScopedTokenStorage(loggedScopedTokenStorage) : loggedScopedTokenStorage;
        return loadServer(ctx, definition.identifier, definition.serverConfig, scopedTokenStorage, {
          middlewares: this.middlewares,
          configPath: definition.configPath ?? ""
        }, this.options.authRedirectUrlGenerator);
      }
      handleDefinitionLoadError(ctx, definition, error3) {
        let handled = false;
        try {
          handled = this.options.onDefinitionLoadError?.(ctx, definition, error3) === "handled";
        } catch (hookError) {
          logger45.warn(ctx, "MCP definition load error hook failed", {
            identifier: definition.identifier,
            source: definition.source,
            configPath: definition.configPath,
            metadata: definition.metadata,
            errorMessage: hookError instanceof Error ? hookError.message : String(hookError)
          });
        }
        return handled || isExpectedSkippedMcpLoadError(error3);
      }
    };
    McpServerBlockedError = class extends Error {
      constructor(serverName, reason, message) {
        super(message ?? (reason === "teamNetworkAllowlist" ? `MCP server "${serverName}" is not on the team network allowlist` : `MCP server "${serverName}" is blocked by team policy`));
        this.serverName = serverName;
        this.reason = reason;
        this.name = "McpServerBlockedError";
      }
    };
    ServerBlockingMiddleware = class {
      constructor(blockingService) {
        this.blockingService = blockingService;
      }
      async getMcpNetworkControlsConfig(server) {
        return (await this.blockingService.getMcpNetworkControlsConfig?.(server)) ?? {};
      }
      async load(ctx, serverName, server, _configPath, next) {
        const commandWithArgs = "command" in server ? [server.command, ...(server.args ?? [])].join(" ") : void 0;
        const serverDefinition = {
          command: commandWithArgs,
          url: "url" in server ? server.url : void 0
        };
        const blockInfo = (await this.blockingService.getMcpServerBlockInfo?.(serverDefinition)) ?? {
          blocked: await this.blockingService.isServerBlocked(serverDefinition)
        };
        if (blockInfo.blocked) {
          throw new McpServerBlockedError(serverName, blockInfo.reason ?? "teamPolicy", blockInfo.message);
        }
        return next(ctx, server);
      }
    };
  }
});
var init_mcp_agent_policy = __esm({
  "../mcp-agent-exec/dist/mcp-agent-policy.js"() {
    "use strict";

    init_network_controls();
  }
});
var init_plugin_mcp_server_config = __esm({
  "../mcp-agent-exec/dist/plugin-mcp-server-config.js"() {
    "use strict";
  }
});
var init_sse_fallback2 = __esm({
  "../mcp-agent-exec/dist/sse-fallback.js"() {
    "use strict";

    init_dist25();
  }
});
var import_promises29, path27, FileBasedTokenStore;
var init_token_store = __esm({
  "../mcp-agent-exec/dist/token-store.js"() {
    "use strict";

    import_promises29 = require("node:fs/promises");
    path27 = __toESM(require("node:path"), 1);
    FileBasedTokenStore = class _FileBasedTokenStore {
      constructor(mcpAuthPath) {
        this.mcpAuthPath = mcpAuthPath;
        const cachedPromise = _FileBasedTokenStore.mcpAuthPromises.get(mcpAuthPath);
        if (cachedPromise) {
          this.mcpAuthPromise = cachedPromise;
        } else {
          const mcpAuthPromise = this.loadMcpAuth();
          this.mcpAuthPromise = mcpAuthPromise;
          _FileBasedTokenStore.mcpAuthPromises.set(mcpAuthPath, mcpAuthPromise);
          void mcpAuthPromise.catch(() => {
            if (_FileBasedTokenStore.mcpAuthPromises.get(mcpAuthPath) === mcpAuthPromise) {
              _FileBasedTokenStore.mcpAuthPromises.delete(mcpAuthPath);
            }
          });
        }
        if (!_FileBasedTokenStore.saveLocks.has(mcpAuthPath)) {
          _FileBasedTokenStore.saveLocks.set(mcpAuthPath, Promise.resolve());
        }
      }
      async loadMcpAuth() {
        try {
          const mcpAuth = await (0, import_promises29.readFile)(this.mcpAuthPath, "utf8");
          const data = JSON.parse(mcpAuth);
          if (data && typeof data === "object") {
            const hasDirectTokens = Object.values(data).some(value => value && typeof value === "object" && value !== null && ("access_token" in value || "refresh_token" in value) && !("tokens" in value) && !("clientInfo" in value));
            if (hasDirectTokens) {
              const converted = {};
              for (const [key, value] of Object.entries(data)) {
                converted[key] = {
                  tokens: value
                };
              }
              return converted;
            }
            const result = {};
            for (const [key, value] of Object.entries(data)) {
              if (value && typeof value === "object" && value !== null) {
                result[key] = {
                  tokens: "tokens" in value ? value.tokens : void 0,
                  clientInfo: "clientInfo" in value ? value.clientInfo : void 0
                };
              }
            }
            return result;
          }
          return {};
        } catch (e) {
          if (e instanceof Error && e.message.includes("ENOENT")) {
            return {};
          }
          throw e;
        }
      }
      async loadTokens(identifier2) {
        const mcpAuth = await this.mcpAuthPromise;
        return mcpAuth[identifier2]?.tokens;
      }
      async saveTokens(identifier2, tokens) {
        await this.withSaveLock(async () => {
          const mcpAuth = await this.mcpAuthPromise;
          if (!mcpAuth[identifier2]) {
            mcpAuth[identifier2] = {};
          }
          mcpAuth[identifier2].tokens = tokens;
          await this.saveMcpAuth(mcpAuth);
        });
      }
      async loadClientInformation(identifier2) {
        const mcpAuth = await this.mcpAuthPromise;
        return mcpAuth[identifier2]?.clientInfo;
      }
      async withSaveLock(fn) {
        const previousLock = _FileBasedTokenStore.saveLocks.get(this.mcpAuthPath) ?? Promise.resolve();
        let releaseLock;
        _FileBasedTokenStore.saveLocks.set(this.mcpAuthPath, new Promise(resolve31 => {
          releaseLock = resolve31;
        }));
        try {
          await previousLock;
          return await fn();
        } finally {
          releaseLock();
        }
      }
      async saveClientInformation(identifier2, clientInfo) {
        await this.withSaveLock(async () => {
          const mcpAuth = await this.mcpAuthPromise;
          if (!mcpAuth[identifier2]) {
            mcpAuth[identifier2] = {};
          }
          mcpAuth[identifier2].clientInfo = clientInfo;
          await this.saveMcpAuth(mcpAuth);
        });
      }
      async deleteCredentials(identifier2) {
        await this.withSaveLock(async () => {
          const mcpAuth = await this.mcpAuthPromise;
          if (identifier2 in mcpAuth) {
            delete mcpAuth[identifier2];
            await this.saveMcpAuth(mcpAuth);
          }
        });
      }
      async saveMcpAuth(data) {
        await (0, import_promises29.mkdir)(path27.dirname(this.mcpAuthPath), {
          recursive: true
        });
        await (0, import_promises29.writeFile)(this.mcpAuthPath, JSON.stringify(data, null, 2));
      }
    };
    FileBasedTokenStore.mcpAuthPromises = new Map();
    FileBasedTokenStore.saveLocks = new Map();
  }
});
var init_dist29 = __esm({
  "../mcp-agent-exec/dist/index.js"() {
    "use strict";

    init_dist25();
    init_approval_store();
    init_cache();
    init_common9();
    init_config();
    init_elicitation();
    init_env_expansion2();
    init_in_memory_token_storage();
    init_loader2();
    init_mcp6();
    init_server_signals();
    init_mcp_agent_policy();
    init_mcp_sandbox_policy2();
    init_mcp_session_termination();
    init_network_controls();
    init_oauth_logging2();
    init_plugin_mcp_server_config();
    init_sse_fallback2();
    init_stdio_stderr();
    init_token_store();
  }
});
function configuredServersBucket(count2) {
  if (count2 === 0) return "0";
  if (count2 <= 3) return "1-3";
  if (count2 <= 6) return "4-6";
  if (count2 <= 10) return "7-10";
  return "11+";
}
function withStructuredLogOptIn(metadata, options2) {
  if (!options2?.includeStructuredLogs) {
    return metadata;
  }
  return {
    ...(metadata ?? {}),
    [MCP_FS_STRUCTURED_LOG_OPT_IN_METADATA_KEY]: true
  };
}
async function ensureCursorDirGitignore(cursorDir) {
  const gitignorePath = (0, import_node_path53.join)(cursorDir, ".gitignore");
  const managedBlock = `${CURSOR_DIR_GITIGNORE_MANAGED_START}
${CURSOR_DIR_GITIGNORE_CONTENT}
${CURSOR_DIR_GITIGNORE_MANAGED_END}
`;
  await (0, import_promises30.mkdir)(cursorDir, {
    recursive: true
  });
  let existingContent;
  try {
    existingContent = await (0, import_promises30.readFile)(gitignorePath, "utf-8");
  } catch (error3) {
    if (error3?.code !== "ENOENT") {
      throw error3;
    }
  }
  if (existingContent === void 0) {
    await (0, import_promises30.writeFile)(gitignorePath, managedBlock);
    return;
  }
  const startIdx = existingContent.indexOf(CURSOR_DIR_GITIGNORE_MANAGED_START);
  const endIdx = existingContent.indexOf(CURSOR_DIR_GITIGNORE_MANAGED_END, startIdx + CURSOR_DIR_GITIGNORE_MANAGED_START.length);
  if (startIdx !== -1 && endIdx !== -1) {
    const before = existingContent.slice(0, startIdx);
    const after = existingContent.slice(endIdx + CURSOR_DIR_GITIGNORE_MANAGED_END.length).replace(/^\n/, "");
    const updatedContent = `${before}${managedBlock}${after}`;
    if (updatedContent !== existingContent) {
      await (0, import_promises30.writeFile)(gitignorePath, updatedContent);
    }
    return;
  }
  await (0, import_promises30.writeFile)(gitignorePath, managedBlock);
}
function withTimeout2(promise, fallback3, timeoutMs = CLIENT_FETCH_TIMEOUT_MS) {
  let timer2;
  return Promise.race([promise.catch(() => fallback3), new Promise(resolve31 => {
    timer2 = setTimeout(() => resolve31(fallback3), timeoutMs);
  })]).finally(() => clearTimeout(timer2));
}
function sanitizeFileName(name17) {
  return name17.replace(/[^a-zA-Z0-9_-]/g, "_");
}
function getValidCopyOverride(value) {
  if (value === void 0) {
    return void 0;
  }
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : void 0;
}
function interpolateMcpAuthTemplate(template, params) {
  return template.replace(/\{serverIdentifier\}/g, params.serverIdentifier).replace(/\{authToolName\}/g, params.authToolName);
}
function createVirtualMcpAuthToolDefinition(params) {
  return {
    clientKey: params.serverIdentifier,
    providerIdentifier: params.serverName,
    plugin: params.plugin,
    marketplace: params.marketplace,
    pluginId: params.pluginId,
    marketplaceId: params.marketplaceId,
    toolName: MCP_AUTH_TOOL_NAME2,
    name: MCP_AUTH_TOOL_NAME2,
    description: params.authToolDescription,
    inputSchema: {
      type: "object",
      properties: {},
      additionalProperties: false
    }
  };
}
function clientStateToServerStatus(state) {
  switch (state.kind) {
    case "loading":
      return "initializing";
    case "requires_authentication":
      return "needsAuth";
    case "ready":
      return "connected";
    case "error":
      return "error";
    default:
      {
        return "disconnected";
      }
  }
}
function canonicalizeJsonValue(value) {
  if (Array.isArray(value)) {
    return value.map(item => canonicalizeJsonValue(item));
  }
  if (value !== null && typeof value === "object") {
    const entries = Object.entries(value).filter(([, entryValue]) => entryValue !== void 0).sort(([a], [b2]) => a < b2 ? -1 : a > b2 ? 1 : 0).map(([key, entryValue]) => [key, canonicalizeJsonValue(entryValue)]);
    return Object.fromEntries(entries);
  }
  return value;
}
function canonicalJsonString(value) {
  return JSON.stringify(canonicalizeJsonValue(value));
}
function sortByCanonicalJson(values) {
  const keyedValues = values.map(value => ({
    value,
    key: canonicalJsonString(value)
  }));
  keyedValues.sort((a, b2) => a.key < b2.key ? -1 : a.key > b2.key ? 1 : 0);
  return keyedValues.map(entry => entry.value);
}