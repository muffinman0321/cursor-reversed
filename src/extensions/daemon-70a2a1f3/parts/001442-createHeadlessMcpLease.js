async function createHeadlessMcpLease(options2) {
  const sourceEntries = headlessMcpDefinitionSources(options2);
  const projectDir = validateProjectDir(options2.projectDir);
  const tokenStore = new FileBasedTokenStore(headlessMcpTokenStorePath(options2));
  const teamSettingsService = options2.teamSettingsService ?? createEmptyTeamSettingsService2();
  const disabledStore = new FileBasedMcpDisabledStore((0, import_node_path107.join)(projectDir, "mcp-disabled.json"));
  const createPolicyMiddlewares = approvalRoot => [new CachingMiddleware(), ...(approvalRoot === void 0 ? [] : [new ServerApprovalMiddleware(new FileBasedMcpApprovalStore((0, import_node_path107.join)(projectDir, "mcp-approvals.json"), approvalRoot))]), new ServerBlockingMiddleware(teamSettingsService), new ServerDisabledMiddleware(disabledStore)];
  const includeDefinition = options2.includeDefinition;
  const loaders = sourceEntries.map(entry => ({
    prefix: "",
    loader: new DefinitionMcpLoader(includeDefinition === void 0 ? entry.source : new FilteringMcpDefinitionSource(entry.source, includeDefinition), tokenStore, createPolicyMiddlewares(entry.approvalRoot))
  }));
  if (loaders.length === 0) {
    return new DisposableNoopMcpLease();
  }
  const loader2 = loaders.length === 1 ? loaders[0].loader : new MergedMcpLoader(loaders);
  const manager = await loader2.load(createContext(), true);
  manager.setListingDeadline(options2.listingDeadlineMs);
  return new DisposableManagerMcpLease(manager);
}
var import_promises58, import_node_os28, import_node_path107, DisposableManagerMcpLease, DisposableNoopMcpLease, FileBasedMcpDisabledStore, InlineMcpDefinitionSource, NamespacedMcpDefinitionSource, FilteringMcpDefinitionSource;
var init_create_headless_mcp_lease = __esm({
  "../agent-host-exec/dist/create-headless-mcp-lease.js"() {
    "use strict";

    import_promises58 = require("node:fs/promises");
    import_node_os28 = require("node:os");
    import_node_path107 = require("node:path");
    init_dist();
    init_dist31();
    init_dist29();
    init_headless_defaults();
    init_permissions_policy();
    init_setting_sources();
    DisposableManagerMcpLease = class extends ManagerMcpLease {
      constructor(runtimeManager) {
        super(runtimeManager);
        this.runtimeManager = runtimeManager;
        this.disposed = false;
      }
      async dispose() {
        if (this.disposed) {
          return;
        }
        this.disposed = true;
        await this.runtimeManager.closeAllClients();
      }
    };
    DisposableNoopMcpLease = class extends NoopMcpLease {
      onDidChange(_listener) {
        return {
          dispose() {}
        };
      }
      async dispose() {}
    };
    FileBasedMcpDisabledStore = class {
      constructor(storagePath) {
        this.storagePath = storagePath;
      }
      async isServerDisabled(serverName) {
        try {
          const content = await (0, import_promises58.readFile)(this.storagePath, "utf8");
          const parsed = JSON.parse(content);
          if (!Array.isArray(parsed) || !parsed.every(value => typeof value === "string")) {
            throw new Error(`Invalid MCP disabled-state file: ${this.storagePath}`);
          }
          return parsed.includes(serverName);
        } catch (error3) {
          if (error3.code === "ENOENT") {
            return false;
          }
          throw error3;
        }
      }
    };
    InlineMcpDefinitionSource = class {
      constructor(servers) {
        this.servers = servers;
      }
      async getDefinitions() {
        return Object.entries(this.servers).map(([identifier2, serverConfig]) => ({
          identifier: identifier2,
          authStorageKey: `inline:${identifier2}`,
          serverConfig,
          source: "inline"
        }));
      }
    };
    NamespacedMcpDefinitionSource = class {
      constructor(source, prefix) {
        this.source = source;
        this.prefix = prefix;
      }
      async getDefinitions(ctx, cache2) {
        return (await this.source.getDefinitions(ctx, cache2)).map(definition => ({
          ...definition,
          identifier: `${this.prefix}${definition.identifier}`,
          authStorageKey: `${this.prefix}${definition.authStorageKey ?? definition.identifier}`
        }));
      }
      clearCache() {
        this.source.clearCache?.();
      }
    };
    FilteringMcpDefinitionSource = class {
      constructor(source, includeDefinition) {
        this.source = source;
        this.includeDefinition = includeDefinition;
      }
      async getDefinitions(ctx, cache2) {
        return (await this.source.getDefinitions(ctx, cache2)).filter(definition => this.includeDefinition(headlessMcpDefinitionRef(definition)));
      }
      clearCache() {
        this.source.clearCache?.();
      }
    };
  }
});
function noopLoader() {
  return {
    cursorRulesService: new NoopCursorRulesService(),
    subagentsService: new NoopSubagentsService(),
    agentSkillsService: NOOP_AGENT_SKILLS_SERVICE,
    async getAgentSkills() {
      return [];
    },
    reloadSkillRoots() {},
    dispose() {}
  };
}
function createHeadlessSettingSourcesLoader(options2) {
  const sources = normalizeHeadlessDiskSettingSources(options2.sources);
  if (isNoAmbientSettings(sources)) {
    return noopLoader();
  }
  const projectRoots = sources.project ? [...options2.workspacePaths] : [];
  const loadUser = sources.user === true;
  if (projectRoots.length === 0 && !loadUser) {
    return noopLoader();
  }
  ensureRipgrepConfigured(options2.ripgrepPath);
  const ctx = createContext();
  const getThirdPartyExtensibilityEnabled = options2.getThirdPartyExtensibilityEnabled ?? (() => true);
  const userHome = options2.userHome ?? (0, import_node_os29.homedir)();
  const allowExternalSubagentSymlinks = options2.allowExternalSubagentSymlinks === true;
  const ruleServices = [];
  for (const workspaceRoot of projectRoots) {
    ruleServices.push(new LocalCursorRulesService(ctx, options2.gitExecutor, workspaceRoot, true, getThirdPartyExtensibilityEnabled, options2.fileWatcher, options2.ignoreService));
  }
  let agentSkillsService;
  if (projectRoots.length > 0 || loadUser) {
    agentSkillsService = new AgentSkillsCursorRulesService(ctx, projectRoots, loadUser ? userHome : `${projectRoots[0]}/.agent-host-exec-no-user-home`, options2.gitExecutor, true, options2.fileWatcher, getThirdPartyExtensibilityEnabled, options2.initialBuiltinSkillsSyncPromise ?? Promise.resolve(), options2.surface ?? "headless", void 0, () => options2.getAgentStoreSkillsContext?.().agentStoreSkillsDirs ?? [], options2.agentSkillsCatalogCache);
    ruleServices.push(agentSkillsService);
  }
  const cursorRulesService = ruleServices.length === 0 ? new NoopCursorRulesService() : ruleServices.length === 1 ? ruleServices[0] : new MergedCursorRulesService(ruleServices, options2.getAgentStoreSkillsContext ?? (() => NO_AGENT_STORE_SKILLS));
  const subagentServices = [];
  if (sources.project) {
    for (const workspaceRoot of projectRoots) {
      subagentServices.push(new LocalSubagentsService(workspaceRoot, getThirdPartyExtensibilityEnabled, "workspace", allowExternalSubagentSymlinks));
    }
  }
  if (loadUser) {
    subagentServices.push(new LocalSubagentsService(userHome, getThirdPartyExtensibilityEnabled, "user", allowExternalSubagentSymlinks));
  }
  const subagentsService = subagentServices.length === 0 ? new NoopSubagentsService() : subagentServices.length === 1 ? subagentServices[0] : new MergedSubagentsService(subagentServices);
  const diskAgentSkillsService = agentSkillsService ?? NOOP_AGENT_SKILLS_SERVICE;
  return {
    cursorRulesService,
    subagentsService,
    agentSkillsService: diskAgentSkillsService,
    getAgentSkills(skillCtx) {
      return diskAgentSkillsService.getAllAgentSkills(skillCtx);
    },
    reloadSkillRoots() {
      agentSkillsService?.reloadSkillRoots();
    },
    dispose() {
      cursorRulesService.dispose();
    }
  };
}
var import_node_os29, NOOP_AGENT_SKILLS_SERVICE;
var init_create_headless_setting_sources_loader = __esm({
  "../agent-host-exec/dist/create-headless-setting-sources-loader.js"() {
    "use strict";

    import_node_os29 = require("node:os");
    init_dist();
    init_dist30();
    init_headless_defaults();
    init_ripgrep2();
    init_setting_sources();
    NOOP_AGENT_SKILLS_SERVICE = {
      getAllAgentSkills: async () => [],
      reload() {},
      onDidChangeSkills: () => () => {},
      dispose() {}
    };
  }
});
function createCredentialBoundTeamSettingsService(options2) {
  const credentialManager = {
    async setBedrockCredentials() {},
    async getBedrockCredentials() {
      return void 0;
    },
    async clearBedrockCredentials() {},
    setAuthentication: (accessToken, refreshToken, apiKey) => options2.credentialManager.setAuthentication(accessToken, refreshToken, apiKey),
    getAccessToken: () => options2.credentialManager.getAccessToken(),
    async getRefreshToken() {
      return void 0;
    },
    clearAuthentication: async () => {
      if (options2.credentialManager.clearAuthentication !== void 0) {
        await options2.credentialManager.clearAuthentication();
      }
    },
    getApiKey: () => options2.credentialManager.getApiKey(),
    async getAllCredentials() {
      return {
        accessToken: await options2.credentialManager.getAccessToken(),
        refreshToken: void 0,
        apiKey: await options2.credentialManager.getApiKey()
      };
    }
  };
  const service = new CachedTeamSettingsService(new ConnectTeamAdminSettingsProvider(createDashboardClient({
    credentialManager,
    endpoint: options2.endpoint
  })));
  if (options2.credentialManager.onDidChangeAccessToken !== void 0) {
    options2.credentialManager.onDidChangeAccessToken(() => {
      service.invalidateCache();
    });
  }
  return service;
}
var init_credential_bound_team_settings = __esm({
  "../agent-host-exec/dist/credential-bound-team-settings.js"() {
    "use strict";

    init_dist31();
    init_dist30();
  }
});
function uniqueNonEmpty2(values) {
  const seen = new Set();
  for (const value of values) {
    if (value.length > 0) {
      seen.add(value);
    }
  }
  return [...seen];
}
function createHostedMcpRoutingProvider(options2) {
  return new GatedHostedMcpRoutingProvider(options2);
}
function wrappedLeaseView(lease) {
  return {
    getTools: ctx => lease.getTools(ctx),
    getToolSet: ctx => lease.getToolSet(ctx),
    getClients: ctx => lease.getClients(ctx),
    getClient: (ctx, name17) => lease.getClient(ctx, name17),
    getInstructions: ctx => lease.getInstructions(ctx),
    getToolsForServers: (ctx, serverIdentifiers) => lease.getToolsForServers(ctx, serverIdentifiers),
    onDidChange: listener => lease.onDidChange(listener),
    dispose: () => void 0
  };
}
function transportWhenReady(ready2, signal) {
  if (signal === void 0) {
    return ready2;
  }
  if (signal.aborted) {
    return Promise.reject(abortReason(signal));
  }
  return new Promise((resolve31, reject2) => {
    let settled = false;
    const finish = settle2 => {
      if (settled) {
        return;
      }
      settled = true;
      signal.removeEventListener("abort", onAbort);
      settle2();
    };
    const onAbort = () => {
      finish(() => reject2(abortReason(signal)));
    };
    signal.addEventListener("abort", onAbort, {
      once: true
    });
    ready2.then(transport => {
      finish(() => {
        if (signal.aborted) {
          reject2(abortReason(signal));
          return;
        }
        resolve31(transport);
      });
    }, error3 => {
      finish(() => reject2(error3));
    });
  });
}
function abortReason(signal) {
  return signal.reason instanceof Error ? signal.reason : new Error("This operation was aborted");
}
function createDeferredConnectTransport() {
  let resolve31;
  let reject2;
  const ready2 = new Promise((res, rej) => {
    resolve31 = res;
    reject2 = rej;
  });
  ready2.catch(() => void 0);
  return {
    transport: {
      unary: async (service, method, signal, timeoutMs, header, input, contextValues) => (await transportWhenReady(ready2, signal)).unary(service, method, signal, timeoutMs, header, input, contextValues),
      stream: async (service, method, signal, timeoutMs, header, input, contextValues) => (await transportWhenReady(ready2, signal)).stream(service, method, signal, timeoutMs, header, input, contextValues)
    },
    resolve: transport => {
      resolve31?.(transport);
      resolve31 = void 0;
      reject2 = void 0;
    },
    dispose: () => {
      reject2?.(new Error("Connect transport was disposed before it was ready"));
      resolve31 = void 0;
      reject2 = void 0;
    }
  };
}
var HostedMcpRoutingState, HostedMcpLeaseFilter, GatedHostedMcpRoutingProvider;
var init_hosted_mcp_routing = __esm({
  "../agent-host-exec/dist/hosted-mcp-routing.js"() {
    "use strict";

    init_dist();
    init_dist39();
    HostedMcpRoutingState = class {
      constructor(processRoutingEnabled) {
        this.processRoutingEnabled = processRoutingEnabled;
        this.sessions = new Map();
        this.listeners = new Set();
      }
      isRoutingEnabled() {
        if (this.processRoutingEnabled) {
          return true;
        }
        for (const entry of this.sessions.values()) {
          if (entry.enabled) {
            return true;
          }
        }
        return false;
      }
      localGrantIdentifiers() {
        const identifiers = new Set();
        for (const entry of this.sessions.values()) {
          for (const identifier2 of entry.grantIdentifiers) {
            identifiers.add(identifier2);
          }
        }
        return identifiers;
      }
      noteSession(sessionId, options2) {
        const next = {
          enabled: options2?.hostedMcpRoutingEnabled === true,
          grantIdentifiers: uniqueNonEmpty2((options2?.hostedMcpLocalGrantIdentifiers ?? []).map(value => value.trim()))
        };
        const before = this.fingerprint();
        this.sessions.set(sessionId, next);
        this.fireIfChanged(before);
      }
      forgetSession(sessionId) {
        if (!this.sessions.has(sessionId)) {
          return;
        }
        const before = this.fingerprint();
        this.sessions.delete(sessionId);
        this.fireIfChanged(before);
      }
      onDidChange(listener) {
        this.listeners.add(listener);
        return {
          dispose: () => {
            this.listeners.delete(listener);
          }
        };
      }
      fingerprint() {
        return JSON.stringify([this.isRoutingEnabled(), [...this.localGrantIdentifiers()].sort()]);
      }
      fireIfChanged(before) {
        if (this.fingerprint() === before) {
          return;
        }
        for (const listener of this.listeners) {
          listener();
        }
      }
    };
    HostedMcpLeaseFilter = class {
      constructor(routingEnabled) {
        this.routingEnabled = routingEnabled;
        this.includeDefinition = definition => {
          if (!this.routingEnabled()) {
            return true;
          }
          if (this.routingFilter === void 0) {
            return definition.kind === "stdio";
          }
          return this.routingFilter(definition);
        };
      }
      setRoutingFilter(filter3) {
        this.routingFilter = filter3;
      }
      clearRoutingFilter() {
        this.routingFilter = void 0;
      }
      hasRoutingFilter() {
        return this.routingFilter !== void 0;
      }
    };
    GatedHostedMcpRoutingProvider = class {
      constructor(options2) {
        this.listeners = new Set();
        this.subscriptions = [];
        this.flips = Promise.resolve();
        this.disposed = false;
        this.lease = options2.lease;
        this.filter = options2.filter;
        this.state = options2.state;
        this.log = options2.log ?? (() => void 0);
        const lease = options2.lease;
        const filter3 = options2.filter;
        const transport = options2.transport;
        this.canRoute = transport !== void 0;
        this.createRouting = () => {
          let routing;
          routing = new PlacementRoutingMcpProvider({
            transport,
            caller: options2.caller,
            deviceTag: options2.deviceTag,
            metrics: options2.metrics,
            listingTtlMs: options2.listingTtlMs,
            listingWaitCapMs: options2.listingWaitCapMs,
            serveLastListingOnTtl: options2.serveLastListingOnTtl,
            serveLastListingOnChange: options2.serveLastListingOnChange,
            createWrappedLease: async (_ctx, args) => {
              if (this.routingProvider !== routing || this.disposed) {
                throw new Error("hosted-mcp-routing: provider replaced before its placement listing finished");
              }
              filter3.setRoutingFilter(args.includeDefinition);
              await lease.rebuild();
              return wrappedLeaseView(lease);
            },
            ...(options2.grantMigration === void 0 ? {} : {
              grantMigration: {
                migrationEnabled: options2.grantMigration.migrationEnabled === true,
                store: options2.grantMigration.store,
                listLocalGrants: options2.grantMigration.listLocalGrants
              }
            })
          });
          return routing;
        };
        this.active = this.canRoute && this.state.isRoutingEnabled();
        if (this.active) {
          this.startRouting();
        }
        this.subscriptions.push(this.state.onDidChange(() => {
          this.onGateChange();
        }), this.lease.onDidChange(event => {
          if (!this.active) {
            this.fire(event);
          }
        }));
      }
      get routing() {
        return this.routingProvider;
      }
      isRoutingActive() {
        return this.active;
      }
      settled() {
        return this.flips;
      }
      noteGrantChanged(ctx, serverIdentifier) {
        if (this.active && !this.disposed) {
          this.routingProvider?.noteGrantChanged(ctx, serverIdentifier);
        }
      }
      target() {
        return this.active && this.routingProvider !== void 0 ? this.routingProvider : this.lease;
      }
      startRouting() {
        const routing = this.createRouting();
        this.routingProvider = routing;
        this.routingSubscription = routing.onDidChange(event => {
          if (this.active && this.routingProvider === routing) {
            this.fire(event);
          }
        });
      }
      stopRouting() {
        const previous = this.routingProvider;
        this.routingProvider = void 0;
        this.routingSubscription?.dispose();
        this.routingSubscription = void 0;
        this.filter.clearRoutingFilter();
        return previous;
      }
      onGateChange() {
        const next = this.canRoute && this.state.isRoutingEnabled();
        if (next === this.active || this.disposed) {
          return;
        }
        let replaced;
        if (next) {
          this.startRouting();
        } else {
          replaced = this.stopRouting();
        }
        this.active = next;
        const routing = this.routingProvider;
        const flip2 = async () => {
          try {
            await this.lease.rebuild();
          } catch (error3) {
            this.log(`hosted-mcp-routing: lease rebuild after gate change failed: ${error3 instanceof Error ? error3.message : String(error3)}`);
          }
          replaced?.dispose();
          if (next && routing !== void 0 && !this.disposed) {
            routing.refreshPlacements(createContext()).catch(error3 => {
              this.log(`hosted-mcp-routing: placement listing after gate change failed: ${error3 instanceof Error ? error3.message : String(error3)}`);
            });
          }
          this.fire(void 0);
        };
        this.flips = this.flips.then(flip2, flip2);
      }
      async getTools(ctx) {
        await this.flips;
        return this.target().getTools(ctx);
      }
      async getToolSet(ctx) {
        await this.flips;
        return this.target().getToolSet(ctx);
      }
      async getClients(ctx) {
        await this.flips;
        return this.target().getClients(ctx);
      }
      async getClient(ctx, name17) {
        await this.flips;
        return this.target().getClient(ctx, name17);
      }
      async getInstructions(ctx) {
        await this.flips;
        return this.target().getInstructions(ctx);
      }
      async getToolsForServers(ctx, serverIdentifiers) {
        await this.flips;
        return this.target().getToolsForServers(ctx, serverIdentifiers);
      }
      onDidChange(listener) {
        this.listeners.add(listener);
        return {
          dispose: () => {
            this.listeners.delete(listener);
          }
        };
      }
      dispose() {
        if (this.disposed) {
          return;
        }
        this.disposed = true;
        for (const subscription of this.subscriptions.splice(0)) {
          subscription.dispose();
        }
        this.listeners.clear();
        this.stopRouting()?.dispose();
      }
      fire(event) {
        for (const listener of this.listeners) {
          listener(event);
        }
      }
    };
  }
});
var dist_exports2 = {};
__export(dist_exports2, {
  AGENT_DATA_CLEANUP_INITIAL_DELAY_MS: () => AGENT_DATA_CLEANUP_INITIAL_DELAY_MS,
  ALL_RUNTIME_SETTING_SOURCES: () => ALL_RUNTIME_SETTING_SOURCES,
  AutoApprovePendingDecisionProvider: () => AutoApprovePendingDecisionProvider,
  CachedTeamSettingsService: () => CachedTeamSettingsService,
  DenyPendingDecisionProvider: () => DenyPendingDecisionProvider,
  DenyPermissionsService: () => DenyPermissionsService,
  HostedMcpLeaseFilter: () => HostedMcpLeaseFilter,
  HostedMcpRoutingState: () => HostedMcpRoutingState,
  MCP_TOOL_CLIENT_CALL_DURATION_STAT: () => MCP_TOOL_CLIENT_CALL_DURATION_STAT,
  NoopCodebaseReferenceProvider: () => NoopCodebaseReferenceProvider,
  NoopCursorRulesService: () => NoopCursorRulesService,
  NoopDiagnosticsProvider: () => NoopDiagnosticsProvider,
  createAgentHostExec: () => createAgentHostExec,
  createCredentialBoundTeamSettingsService: () => createCredentialBoundTeamSettingsService,
  createDeferredConnectTransport: () => createDeferredConnectTransport,
  createEmptyTeamSettingsService: () => createEmptyTeamSettingsService2,
  createHeadlessDecisionProvider: () => createHeadlessDecisionProvider,
  createHeadlessDiskHookExecutor: () => createHeadlessDiskHookExecutor,
  createHeadlessHooksOverlay: () => createHeadlessHooksOverlay,
  createHeadlessMcpGrantStore: () => createHeadlessMcpGrantStore,
  createHeadlessMcpLease: () => createHeadlessMcpLease,
  createHeadlessSettingSourcesLoader: () => createHeadlessSettingSourcesLoader,
  createHostedMcpRoutingProvider: () => createHostedMcpRoutingProvider,
  createTurnRuntimeCallerResolver: () => createTurnRuntimeCallerResolver,
  hasSettingSource: () => hasSettingSource,
  headlessMcpDefinitionRef: () => headlessMcpDefinitionRef,
  isHeadlessWorkspaceTrusted: () => isHeadlessWorkspaceTrusted,
  isNoAmbientSettings: () => isNoAmbientSettings,
  listHeadlessMcpDefinitions: () => listHeadlessMcpDefinitions,
  normalizeHeadlessDiskSettingSources: () => normalizeHeadlessDiskSettingSources,
  normalizeSettingSources: () => normalizeSettingSources,
  runAgentDataCleanupIfDue: () => runAgentDataCleanupIfDue,
  scheduleAgentDataCleanup: () => scheduleAgentDataCleanup
});
var init_dist40 = __esm({
  "../agent-host-exec/dist/index.js"() {
    "use strict";

    init_dist30();
    init_dist39();
    init_agent_data_cleanup2();
    init_create_agent_host_exec();
    init_create_headless_decision_provider();
    init_create_headless_disk_hook_executor();
    init_create_headless_hooks_overlay();
    init_create_headless_mcp_lease();
    init_create_headless_setting_sources_loader();
    init_credential_bound_team_settings();
    init_headless_defaults();
    init_hosted_mcp_routing();
    init_permissions_policy();
    init_setting_sources();
  }
});
function surfaceHopFailureMessage(kind, result) {
  switch (result.status) {
    case "unimplemented":
    case "denied":
      return SURFACE_HOP_UNBOUND;
    case "timeout":
      return `${kind} hop timed out after the hop was delivered`;
    case "aborted":
      return `${kind} hop aborted after the hop was delivered`;
    case "accepted":
      return `${kind} hop returned a malformed or wrong-arm response`;
    default:
      {
        const exhaustive = result;
        return exhaustive;
      }
  }
}
var SURFACE_HOP_UNBOUND;
var init_surface_hop_result = __esm({
  "src/surface-hop-result.ts"() {
    "use strict";

    SURFACE_HOP_UNBOUND = "no surface handler bound";
  }
});
function createSurfaceCanvasExecutor(options2) {
  return {
    async execute(ctx, args) {
      const target = options2.hub.resolveHopTarget({
        sessionId: options2.sessionId,
        persistedOwner: options2.resolveOwner(options2.sessionId),
        kind: "canvas"
      });
      if (target === void 0) {
        return unboundCanvasResult(args.path);
      }
      const result = await options2.hub.invokeKind({
        kind: "canvas",
        sessionId: options2.sessionId,
        targetClientInstanceId: target,
        signal: ctx.signal,
        canvas: new AgentHostSurfaceCanvasRequest({
          args
        })
      });
      if (result.status === "accepted" && result.result?.case === "canvas" && result.result.value.result !== void 0) {
        return result.result.value.result;
      }
      return canvasErrorResult({
        path: args.path,
        message: surfaceHopFailureMessage("canvas", result)
      });
    }
  };
}
function unboundCanvasResult(path57) {
  return canvasErrorResult({
    path: path57,
    message: SURFACE_HOP_UNBOUND
  });
}
function canvasErrorResult(args) {
  return new CanvasDiagnosticsResult({
    result: {
      case: "error",
      value: new CanvasDiagnosticsError({
        path: args.path,
        error: args.message
      })
    }
  });
}
var init_surface_canvas = __esm({
  "src/surface-canvas.ts"() {
    "use strict";

    init_agent_host_surface_pb();
    init_canvas_diagnostics_exec_pb();
    init_surface_hop_result();
  }
});
function emptySearchResult() {
  return new ConversationSearchResult({
    result: {
      case: "success",
      value: new ConversationSearchSuccess({
        hits: []
      })
    }
  });
}
function searchErrorResult(error3) {
  return new ConversationSearchResult({
    result: {
      case: "error",
      value: new ConversationSearchError({
        error: error3
      })
    }
  });
}
function hoppedConversationSearchResult(value) {
  if (value.case !== "conversationSearch") {
    return void 0;
  }
  const hopped = value.value.result;
  if (hopped === void 0) {
    return void 0;
  }
  if (hopped.result.case !== "success" && hopped.result.case !== "error") {
    return void 0;
  }
  return hopped;
}
function resolveSurfaceSearchClient(options2) {
  const target = options2.hub.resolveCallbackTarget({
    sessionId: options2.sessionId,
    persistedOwner: options2.resolveOwner(options2.sessionId)
  });
  if (target === void 0 || target.length === 0) {
    return void 0;
  }
  return target;
}
function shouldHopSurfaceSearch(hub, clientInstanceId) {
  return hub.canHopKind(clientInstanceId, "conversation_search") || hub.isKindBound(clientInstanceId, "conversation_search");
}
function createSurfaceConversationSearchExecutor(options2) {
  return {
    async execute(ctx, args) {
      const target = resolveSurfaceSearchClient(options2);
      if (target === void 0 || !shouldHopSurfaceSearch(options2.hub, target)) {
        return emptySearchResult();
      }
      const startedBound = options2.hub.isKindBound(target, "conversation_search");
      const result = await options2.hub.invokeKind({
        kind: "conversation_search",
        sessionId: options2.sessionId,
        targetClientInstanceId: target,
        signal: ctx.signal,
        conversationSearch: new AgentHostSurfaceConversationSearchRequest({
          args
        })
      });
      const hopped = pickBoundKindResult(options2.hub, target, "conversation_search", result, hoppedConversationSearchResult, startedBound);
      if (hopped !== void 0) {
        return hopped;
      }
      if (result.status === "accepted" && result.result?.case === "error") {
        const message = result.result.value.message;
        const code = result.result.value.code;
        if (message.length > 0) {
          return searchErrorResult(message);
        }
        if (code.length > 0) {
          return searchErrorResult(code);
        }
        return searchErrorResult("error");
      }
      if (result.status === "unimplemented" || result.status === "accepted" && !options2.hub.isKindProven(target, "conversation_search") || result.status === "timeout" && result.probe === true || (result.status === "denied" || result.status === "aborted") && !startedBound && ctx.signal.aborted !== true) {
        return emptySearchResult();
      }
      return searchErrorResult(result.status);
    }
  };
}
var init_surface_conversation_search = __esm({
  "src/surface-conversation-search.ts"() {
    "use strict";

    init_agent_host_surface_pb();
    init_conversation_search_exec_pb();
    init_surface_channel_hub();
  }
});
function resolveSurfaceGitClient(options2) {
  const target = options2.hub.resolveCallbackTarget({
    sessionId: options2.sessionId,
    persistedOwner: options2.resolveOwner(options2.sessionId)
  });
  if (target === void 0 || target.length === 0) {
    return void 0;
  }
  return target;
}
function shouldHopSurfaceGit(hub, clientInstanceId) {
  return hub.canHopKind(clientInstanceId, "git") || hub.isKindBound(clientInstanceId, "git");
}
function createSurfaceGitDiffExecutor(options2) {
  return {
    async execute(ctx, args) {
      const target = resolveSurfaceGitClient(options2);
      if (target === void 0 || !shouldHopSurfaceGit(options2.hub, target)) {
        return options2.inner.execute(ctx, args);
      }
      const startedBound = options2.hub.isKindBound(target, "git");
      const result = await options2.hub.invokeKind({
        kind: "git",
        sessionId: options2.sessionId,
        targetClientInstanceId: target,
        signal: ctx.signal,
        git: new AgentHostSurfaceGitRequest({
          request: {
            case: "gitDiff",
            value: args
          }
        })
      });
      const hopped = pickBoundKindResult(options2.hub, target, "git", result, value => value.case === "git" && value.value.result.case === "gitDiff" ? value.value.result.value : void 0, startedBound);
      if (hopped !== void 0) {
        return hopped;
      }
      if (result.status === "accepted" && result.result?.case === "error") {
        throw new SurfaceGitHopError("error");
      }
      if (result.status === "unimplemented" || result.status === "accepted" && !options2.hub.isKindProven(target, "git") || result.status === "timeout" && result.probe === true || (result.status === "denied" || result.status === "aborted") && !startedBound && ctx.signal.aborted !== true) {
        return options2.inner.execute(ctx, args);
      }
      throw new SurfaceGitHopError(result.status);
    }
  };
}
var SurfaceGitHopError;
var init_surface_git = __esm({
  "src/surface-git.ts"() {
    "use strict";

    init_agent_host_surface_pb();
    init_surface_channel_hub();
    SurfaceGitHopError = class extends Error {
      constructor(reason) {
        super(`surface git hop failed: ${reason}`);
        this.reason = reason;
        this.name = "SurfaceGitHopError";
      }
    };
  }
});
function isRemotedToolHookStep(step) {
  return step === "preToolUse" || step === "postToolUse" || step === "postToolUseFailure";
}
function stringProperty(request3, key) {
  for (const [entryKey, value] of Object.entries(request3)) {
    if (entryKey === key && typeof value === "string") {
      return value;
    }
  }
  return "";
}
function optionalStringProperty(request3, key) {
  const value = stringProperty(request3, key);
  return value.length === 0 ? void 0 : value;
}
function numberProperty(request3, key) {
  for (const [entryKey, value] of Object.entries(request3)) {
    if (entryKey === key && typeof value === "number" && Number.isFinite(value)) {
      return value;
    }
  }
  return 0;
}
function booleanProperty(request3, key) {
  for (const [entryKey, value] of Object.entries(request3)) {
    if (entryKey === key && typeof value === "boolean") {
      return value;
    }
  }
  return false;
}
function isJsonValue(value) {
  if (value === null || typeof value === "string" || typeof value === "boolean") {
    return true;
  }
  if (typeof value === "number") {
    return Number.isFinite(value);
  }
  if (Array.isArray(value)) {
    return value.every(isJsonValue);
  }
  if (typeof value === "object") {
    return Object.values(value).every(isJsonValue);
  }
  return false;
}
function jsonObjectProperty(request3, key) {
  for (const [entryKey, value] of Object.entries(request3)) {
    if (entryKey !== key) {
      continue;
    }
    if (isJsonValue(value) && value !== null && typeof value === "object" && !Array.isArray(value)) {
      return value;
    }
  }
  return void 0;
}
function toolInputStruct(request3) {
  const input = jsonObjectProperty(request3, "tool_input");
  if (input === void 0) {
    return void 0;
  }
  return Struct.fromJson(input);
}
function durationMs(request3) {
  return BigInt(Math.round(numberProperty(request3, "duration")));
}
function attachHopAbortContext(signal) {
  const root = createContext();
  if (signal === void 0) {
    return {
      ctx: root,
      detach: () => void 0
    };
  }
  const [child, cancel] = root.withCancel();
  if (signal.aborted) {
    cancel(signal.reason);
    return {
      ctx: child,
      detach: () => void 0
    };
  }
  const onAbort = () => {
    signal.removeEventListener("abort", onAbort);
    cancel(signal.reason);
  };
  signal.addEventListener("abort", onAbort, {
    once: true
  });
  return {
    ctx: child,
    detach: () => {
      signal.removeEventListener("abort", onAbort);
    }
  };
}
function emptyToUndefined(value) {
  if (value === void 0 || value.length === 0) {
    return void 0;
  }
  return value;
}
function hookPermission(permission) {
  if (permission === "allow" || permission === "deny" || permission === "ask") {
    return permission;
  }
  return void 0;
}
function updatedInputFromJson(raw) {
  const text4 = emptyToUndefined(raw);
  if (text4 === void 0) {
    return void 0;
  }
  let parsed;
  try {
    parsed = JSON.parse(text4);
  } catch {
    return void 0;
  }
  if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed) || !isJsonValue(parsed)) {
    return void 0;
  }
  const updated = {};
  for (const [key, value] of Object.entries(parsed)) {
    if (isJsonValue(value)) {
      updated[key] = value;
    }
  }
  return Object.keys(updated).length === 0 ? void 0 : updated;
}
function hoppedHookResponse(value) {
  if (value.case !== "hook") {
    return void 0;
  }
  const response = value.value.response;
  if (response?.response.case === void 0) {
    return void 0;
  }
  return response;
}
function remotedStepRawResponse(hopped) {
  const response = hopped.response?.response;
  if (response === void 0) {
    return void 0;
  }
  if (response.case === "preToolUse") {
    const permission = hookPermission(response.value.permission);
    const userMessage = emptyToUndefined(response.value.userMessage);
    const agentMessage = emptyToUndefined(response.value.agentMessage);
    const additionalContext = emptyToUndefined(response.value.additionalContext);
    const updatedInput = updatedInputFromJson(response.value.updatedInput);
    const raw = {};
    if (permission !== void 0) {
      raw.permission = permission;
    }
    if (userMessage !== void 0) {
      raw.user_message = userMessage;
    }
    if (agentMessage !== void 0) {
      raw.agent_message = agentMessage;
    }
    if (additionalContext !== void 0) {
      raw.additional_context = additionalContext;
    }
    if (updatedInput !== void 0) {
      raw.updated_input = updatedInput;
    }
    return Object.keys(raw).length === 0 ? void 0 : raw;
  }
  if (response.case === "postToolUse" || response.case === "postToolUseFailure") {
    const additionalContext = emptyToUndefined(response.value.additionalContext);
    return additionalContext === void 0 ? void 0 : {
      additional_context: additionalContext
    };
  }
  return void 0;
}