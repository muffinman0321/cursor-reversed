async function createStitchedAgentHost(options2) {
  const env = options2.env ?? process.env;
  const homeDir = options2.homeDir ?? homeDirFromEnv(env);
  const agentsDir = options2.agentsDir ?? cursorAgentsDir({
    dev: options2.dev === true,
    homeDir
  });
  const storageDir = resolveDaemonStorageDir({
    storageDir: options2.blobsDir,
    env,
    agentsDir
  });
  refuseDefaultHomeStorageDirInTests(storageDir, homeDir);
  const {
    createAgentHostExec: loadCreateAgentHostExec,
    createDeferredConnectTransport: createDeferredConnectTransport2,
    createEmptyTeamSettingsService: createEmptyTeamSettingsService3,
    createHeadlessMcpGrantStore: createHeadlessMcpGrantStore2,
    createHeadlessMcpLease: createHeadlessMcpLease2,
    createHeadlessSettingSourcesLoader: createHeadlessSettingSourcesLoader2,
    createHostedMcpRoutingProvider: createHostedMcpRoutingProvider2,
    HostedMcpLeaseFilter: HostedMcpLeaseFilter2,
    HostedMcpRoutingState: HostedMcpRoutingState2,
    listHeadlessMcpDefinitions: listHeadlessMcpDefinitions2
  } = await Promise.resolve().then(() => (init_dist40(), dist_exports2));
  const sessionStorage = createDaemonSessionStorage({
    storageDir
  });
  const sessionExecRegistry = new SessionExecRegistry({
    agentsDir,
    projectDirOverride: options2.projectDirOverride,
    records: sessionStorage.records
  });
  const createAgentHostExec2 = options2.createAgentHostExec ?? loadCreateAgentHostExec;
  const userHome = homeDir;
  const log5 = options2.log ?? (line => {
    process.stderr.write(`${line}
`);
  });
  const credentialManager = resolveStitchCredentialManager(options2.network);
  const clientIdentity = clientIdentityFromEnv();
  const baseNetwork = withForwardedLocalLoopGate(options2.network ?? {
    kind: "builtin",
    credentialManager: credentialManager ?? createMemoryCredentialManager(),
    ...(clientIdentity === void 0 ? {} : {
      clientIdentity
    }),
    ...(options2.metrics === void 0 ? {} : {
      createNetworkHost: options2.metrics.createNetworkHost
    })
  }, options2.localLoop === true);
  const mcpToolTransport = baseNetwork.kind === "builtin" ? createDeferredConnectTransport2() : void 0;
  const network = baseNetwork.kind === "builtin" && mcpToolTransport !== void 0 ? {
    ...baseNetwork,
    onConnectTransportReady: transport => {
      baseNetwork.onConnectTransportReady?.(transport);
      mcpToolTransport.resolve(transport);
    }
  } : baseNetwork;
  const models = createDaemonModels(network, mcpToolTransport, options2.piOptions, log5, {
    hostedModelCatalog: hostedModelCatalogDisabled(options2) ? false : options2.hostedModelCatalog
  });
  const hostedMcpRoutingState = new HostedMcpRoutingState2(options2.hostedMcpRouting === true);
  const hostedMcpLeaseFilter = new HostedMcpLeaseFilter2(() => mcpToolTransport !== void 0 && hostedMcpRoutingState.isRoutingEnabled());
  const seedHostedMcpRoutingState = () => {
    for (const {
      sessionId,
      config: config2
    } of sessionExecRegistry.listKnownExecConfigs()) {
      hostedMcpRoutingState.noteSession(sessionId, config2);
    }
  };
  const mcpProjectDir = (0, import_node_path108.join)(agentsDir, "mcp");
  const teamSettings = createEmptyTeamSettingsService3();
  const settingSourceLoaders = new Map();
  const loaderKeysBySession = new Map();
  const sessionPermissions = new SessionPermissionsStore();
  const ownerOf = sessionId => {
    try {
      return sessionExecRegistry.resolveForExec({
        sessionId
      }).owningClientInstanceId;
    } catch {
      return void 0;
    }
  };
  const surfaceHub = new SurfaceChannelHub({
    permissionsSnapshotFor: sessionId => sessionPermissions.get(sessionExecRegistry.resolveExecRoot(sessionId))
  });
  const shellOutput = new SessionShellOutputRegistry();
  const fileChangeTrackers = [];
  const lastFileChangeHandle = new Map();
  const lastAgentStore = new Map();
  const lastPluginSources = new Map();
  const loaderForRoots = (catalogRoots, gitExecutor) => {
    const key = catalogRoots.join("\0");
    const existing = settingSourceLoaders.get(key);
    if (existing !== void 0) {
      return existing;
    }
    const loader2 = createHeadlessSettingSourcesLoader2({
      workspacePaths: catalogRoots,
      gitExecutor,
      sources: ["project", "user"],
      userHome,
      ...(options2.ripgrepPath === void 0 ? {} : {
        ripgrepPath: options2.ripgrepPath
      })
    });
    settingSourceLoaders.set(key, loader2);
    return loader2;
  };
  const createLease = roots => createHeadlessMcpLease2({
    workspacePaths: roots,
    projectDir: mcpProjectDir,
    settingSources: ["project", "user"],
    teamSettingsService: teamSettings,
    includeDefinition: hostedMcpLeaseFilter.includeDefinition
  });
  let mcpLease;
  let mcpRootsSync = Promise.resolve();
  const queueMcpRoots = roots => {
    mcpRootsSync = mcpRootsSync.then(() => mcpLease?.ensureRoots(roots) ?? Promise.resolve()).catch(error3 => {
      void (error3 instanceof Error ? error3.message : error3);
    });
  };
  let exec2;
  try {
    mcpLease = new CatalogRootMcpLease(createLease, createNoopHeadlessMcpLease(), [], {
      deferCreate: true
    });
    exec2 = createAgentHostExec2({
      configureSession: args => {
        const config2 = sessionExecRegistry.resolveForExec({
          sessionId: args.sessionId,
          parentSessionId: args.parentSessionId ?? args.rootSessionId
        });
        const rootSessionId = execRootFromParent(config2.parent) ?? args.rootSessionId;
        sessionExecRegistry.rememberExecRoot({
          sessionId: args.sessionId,
          execRootSessionId: rootSessionId
        });
        const catalogRoots = config2.workspacePaths;
        const execWorkspacePaths = execWorkspacePathsFromCatalog(catalogRoots, userHome);
        const execWorkspaceRoot = execWorkspacePaths[0] ?? userHome;
        queueMcpRoots(catalogRoots);
        hostedMcpRoutingState.noteSession(args.sessionId, config2);
        const loader2 = loaderForRoots(catalogRoots, args.gitExecutor);
        loaderKeysBySession.set(args.sessionId, catalogRoots.join("\0"));
        const fileChange = createSurfaceFileChangeTracker({
          hub: surfaceHub,
          sessionId: args.sessionId,
          rootSessionId,
          workspacePath: execWorkspaceRoot,
          resolveOwner: ownerOf
        });
        fileChangeTrackers.push(fileChange);
        lastFileChangeHandle.set(args.sessionId, fileChange);
        const sandboxSupported = isSandboxSupported();
        const agentStore = createStitchedAgentStoreSession({
          hub: surfaceHub,
          sessionId: args.sessionId,
          resolveOwner: ownerOf
        });
        lastAgentStore.set(args.sessionId, agentStore);
        const plugins = createStitchedPluginSources({
          hub: surfaceHub,
          sessionId: args.sessionId,
          resolveOwner: ownerOf,
          diskRules: loader2.cursorRulesService,
          diskSubagents: loader2.subagentsService,
          diskSkills: loader2.agentSkillsService,
          workspacePaths: catalogRoots
        });
        lastPluginSources.set(args.sessionId, plugins);
        return {
          workspacePaths: [...execWorkspacePaths],
          projectDir: config2.projectDir,
          permissionWorkspacePaths: [...catalogRoots],
          permissions: {
            mode: "interactive",
            provider: createHostQuestionDecisionProvider({
              askHostQuestion: args.askHostQuestion,
              hasPushedPermissions: () => sessionPermissions.has(rootSessionId)
            }),
            teamSettings,
            permissions: sessionPermissions.providerFor(rootSessionId),
            perUserSandboxConfigPath: MISSING_SANDBOX_CONFIG_PATH2
          },
          overrides: {
            cursorRulesService: plugins.cursorRulesService,
            subagentsService: plugins.subagentsService,
            getAgentSkills: plugins.getAgentSkills,
            shellExtraEnvProvider: agentStore.extraEnvProvider,
            mcpElicitationFactory: createHostQuestionElicitationFactory(args.askHostQuestion),
            fileChangeTracker: fileChange.tracker,
            backgroundShellFactory: createSessionShellBackgroundFactory({
              projectDir: config2.projectDir,
              sessionId: args.sessionId,
              registry: shellOutput
            }),
            ...(sandboxSupported ? {
              getSandboxEnabled: () => {
                const policyType = sessionPermissions.get(rootSessionId).userConfiguredPolicy?.type;
                return policyType !== void 0 && policyType !== "insecure_none";
              },
              getSandboxSupported: () => isSandboxSupported(),
              getNetworkAllowlistInfo: () => sessionNetworkAllowlistInfo({
                teamSettings,
                homeDir: userHome,
                repoPath: execWorkspaceRoot
              })
            } : {})
          }
        };
      },
      wrapResources: context2 => {
        let catalogRoots = [];
        let projectDir = "";
        try {
          const config2 = sessionExecRegistry.resolveForExec({
            sessionId: context2.args.sessionId
          });
          catalogRoots = config2.workspacePaths;
          projectDir = config2.projectDir;
        } catch {
          catalogRoots = [];
        }
        const workspacePaths = execWorkspacePathsFromCatalog(catalogRoots, userHome);
        const workspacePath = workspacePaths[0] ?? projectDir;
        const fileChange = lastFileChangeHandle.get(context2.args.sessionId);
        lastFileChangeHandle.delete(context2.args.sessionId);
        const agentStore = lastAgentStore.get(context2.args.sessionId);
        lastAgentStore.delete(context2.args.sessionId);
        agentStore?.refresh();
        const plugins = lastPluginSources.get(context2.args.sessionId);
        lastPluginSources.delete(context2.args.sessionId);
        plugins?.reloadFromSurface(createContext());
        return wrapSessionShellOutput({
          registry: shellOutput,
          context: context2,
          workspacePath,
          inner: wrapSurfaceResources({
            hub: surfaceHub,
            context: context2,
            workspacePaths,
            resolveOwner: ownerOf,
            ...(options2.workspaceTrusted === void 0 ? {} : {
              workspaceTrusted: options2.workspaceTrusted
            }),
            ...(options2.createHookExecutor === void 0 ? {} : {
              createHookExecutor: options2.createHookExecutor
            }),
            onDispose: () => {
              if (fileChange === void 0) {
                return;
              }
              fileChange.dispose();
              const index = fileChangeTrackers.indexOf(fileChange);
              if (index >= 0) {
                fileChangeTrackers.splice(index, 1);
              }
            }
          })
        });
      },
      permissions: {
        mode: "deny-all",
        teamSettings
      },
      ripgrepPath: options2.ripgrepPath
    });
  } catch (error3) {
    try {
      if (mcpLease !== void 0) {
        await mcpLease.dispose();
      }
    } finally {
      sessionStorage.close();
    }
    throw error3;
  }
  if (mcpLease === void 0) {
    sessionStorage.close();
    throw new Error("MCP lease failed to construct");
  }
  const processMcpLease = mcpLease;
  const hostedMcp = createHostedMcpRoutingProvider2({
    lease: processMcpLease,
    filter: hostedMcpLeaseFilter,
    state: hostedMcpRoutingState,
    transport: mcpToolTransport?.transport,
    caller: options2.mcpToolCaller ?? createTurnRuntimeCallerResolver(McpToolCaller.IDE),
    deviceTag: `agent-host-daemon:${(0, import_node_crypto60.randomUUID)()}`,
    listingWaitCapMs: DAEMON_HOSTED_MCP_LISTING_WAIT_CAP_MS,
    serveLastListingOnTtl: true,
    serveLastListingOnChange: true,
    grantMigration: {
      migrationEnabled: options2.hostedMcpGrantMigrationEnabled === true,
      store: createHeadlessMcpGrantStore2({
        projectDir: mcpProjectDir
      }),
      listLocalGrants: async () => {
        const definitions = await listHeadlessMcpDefinitions2({
          workspacePaths: sessionExecRegistry.collectWorkspacePaths(),
          settingSources: ["project", "user"]
        });
        return definitions.flatMap(definition => definition.kind === "http" && definition.url !== void 0 ? [{
          serverIdentifier: definition.identifier,
          authStorageKey: definition.authStorageKey,
          serverUrl: definition.url
        }] : []);
      }
    },
    log: log5
  });
  let host;
  const persistence = createDaemonSessionPersistence(sessionStorage, sessionExecRegistry);
  const createBlobStore = args => {
    const prepared = sessionStorage.blobStoreFor(args);
    if (prepared === void 0) {
      throw new Error(`no host-owned storage is prepared for session ${args.sessionId}`);
    }
    return prepared;
  };
  try {
    const createAgentHostImpl = await resolveCreateAgentHost(options2);
    const authStore = new DaemonAuthStore();
    const privacyModeLookup = credentialManager === void 0 ? void 0 : new DaemonPrivacyModeLookup({
      store: authStore,
      credentialManager,
      log: log5,
      fetch: (accessToken, timeoutMs) => fetchPrivacyModeFromDashboard({
        accessToken,
        timeoutMs,
        endpoint: resolveDaemonDashboardEndpoint({
          dashboardEndpoint: baseNetwork.kind === "builtin" ? baseNetwork.backendUrl : void 0,
          env: process.env
        })
      })
    });
    const created = await createAgentHostImpl({
      ...(options2.piOptions === void 0 ? {} : {
        piOptions: options2.piOptions
      }),
      ...(options2.metrics === void 0 ? {} : {
        metrics: options2.metrics.agentHost,
        attachLocalLoopAttemptContext: options2.metrics.attachLocalLoopAttemptContext
      }),
      network: models.network,
      ...(options2.surfaceOwnsBackgroundWakeups === true ? {
        surfaceOwnsBackgroundWakeups: true
      } : {}),
      storageDir,
      storage: sessionStorage.storage,
      createResources: args => {
        if (args.parent !== void 0) {
          sessionExecRegistry.inheritFromSession({
            destinationSessionId: args.sessionId,
            sourceSessionId: args.parent.parentSessionId,
            parent: args.parent
          });
        } else if (args.parentSessionId !== void 0 && args.parentSessionId.length > 0) {
          sessionExecRegistry.inheritFromSession({
            destinationSessionId: args.sessionId,
            sourceSessionId: args.parentSessionId
          });
        }
        return exec2.createResources(args);
      },
      mcpProvider: hostedMcp,
      modelId: options2.modelId,
      modelDetails: options2.modelDetails,
      createBlobStore,
      createSessionStore: persistence.createSessionStore,
      sessionCatalog: persistence.sessionCatalog,
      ...(options2.workspaceCatalog === void 0 ? {} : {
        workspaceCatalog: options2.workspaceCatalog
      }),
      userHomeDirectory: homeDir,
      subagentsAsSessions: true,
      ...(options2.allowAncestorSubagentFollowups === true ? {
        allowAncestorSubagentFollowups: true
      } : {}),
      findExistingSubagentSessionId: persistence.findExistingSubagentSessionId,
      subagentTranscripts: {
        projectDir: ({
          sessionId
        }) => sessionExecRegistry.resolveForExec({
          sessionId
        }).projectDir
      },
      ...bindCloudSubagentHostOptions({
        nativeCloudSubagents: options2.nativeCloudSubagents === true,
        hub: surfaceHub,
        resolveOwner: ownerOf,
        sessionStorage
      })
    });
    host = wrapHostWithSessionExecRegistry(created, sessionExecRegistry);
    persistence.wrapHost(host, {
      onSessionForgotten: sessionId => {
        lastAgentStore.delete(sessionId);
        lastPluginSources.delete(sessionId);
        surfaceHub.abortPendingForSession([sessionId]);
        if (sessionExecRegistry.resolveExecRoot(sessionId) === sessionId) {
          sessionPermissions.delete(sessionId);
        }
        disposeSettingSourceLoadersForSession(sessionId, loaderKeysBySession, settingSourceLoaders);
        hostedMcpRoutingState.forgetSession(sessionId);
      }
    });
    wrapHostAfterTurnInterrupt(host, sessionExecRegistry, surfaceHub);
    wrapHostAfterBackgroundWorkAbort(host, sessionExecRegistry, surfaceHub);
    wrapHostRecomputeMcpRoots(host, processMcpLease, sessionExecRegistry, () => mcpRootsSync);
    return {
      host,
      exec: exec2,
      sessionStorage,
      surfaceHub,
      shellOutput,
      hostedMcp,
      ...(models.catalog === void 0 ? {} : {
        models: models.catalog
      }),
      owningClientInstanceId: sessionId => {
        return ownerOf(sessionId);
      },
      applySessionPermissions(sessionId, permissions) {
        return sessionPermissions.apply(sessionExecRegistry.resolveExecRoot(sessionId), permissions);
      },
      auth: {
        store: authStore,
        applyToCredentials: async () => {
          if (credentialManager === void 0) {
            seedHostedMcpRoutingState();
            await processMcpLease.start(sessionExecRegistry.collectWorkspacePaths());
            return void 0;
          }
          const installed = await applyDaemonAuthToCredentials(authStore, credentialManager, privacyModeLookup?.lookUp);
          teamSettings.invalidateCache();
          if (authStore.getActiveAccessToken() === void 0) {
            return installed;
          }
          seedHostedMcpRoutingState();
          await processMcpLease.start(sessionExecRegistry.collectWorkspacePaths(), {
            force: true
          });
          return installed;
        }
      },
      dispose: async () => {
        privacyModeLookup?.dispose();
        surfaceHub.dispose();
        try {
          await host.dispose();
        } finally {
          for (const handle of fileChangeTrackers.splice(0)) {
            handle.dispose();
          }
          try {
            sessionStorage.close();
          } finally {
            try {
              await exec2.dispose();
            } finally {
              try {
                const settled = await Promise.allSettled([mcpRootsSync]);
                const outcome = settled[0];
                if (outcome?.status === "rejected") {
                  void outcome.reason;
                }
                hostedMcp.dispose();
                await processMcpLease.dispose();
              } finally {
                mcpToolTransport?.dispose();
                disposeSettingSourceLoaders(settingSourceLoaders);
              }
            }
          }
        }
      }
    };
  } catch (error3) {
    for (const handle of fileChangeTrackers.splice(0)) {
      handle.dispose();
    }
    sessionStorage.close();
    try {
      await exec2.dispose();
    } finally {
      try {
        hostedMcp.dispose();
        await processMcpLease.dispose();
      } finally {
        mcpToolTransport?.dispose();
        disposeSettingSourceLoaders(settingSourceLoaders);
      }
    }
    throw error3;
  }
}
function disposeSettingSourceLoaders(loaders) {
  for (const loader2 of loaders.values()) {
    loader2.dispose();
  }
  loaders.clear();
}
function disposeSettingSourceLoadersForSession(sessionId, loaderKeysBySession, loaders) {
  const key = loaderKeysBySession.get(sessionId);
  loaderKeysBySession.delete(sessionId);
  if (key === void 0) {
    return;
  }
  for (const used of loaderKeysBySession.values()) {
    if (used === key) {
      return;
    }
  }
  const loader2 = loaders.get(key);
  if (loader2 === void 0) {
    return;
  }
  loader2.dispose();
  loaders.delete(key);
}
function liveDescendantSessionIds(sessionExecRegistry, sessionId) {
  return sessionExecRegistry.listDescendantSessionIds(sessionId, {
    inMemoryOnly: true
  });
}
function wrapHostAfterTurnInterrupt(host, sessionExecRegistry, surfaceHub) {
  const originalInterruptTurn = host.interruptTurn.bind(host);
  host.interruptTurn = async (ctx, request3) => {
    const response = await originalInterruptTurn(ctx, request3);
    if (response.interrupted) {
      surfaceHub.abortPendingForSession([request3.sessionId, ...liveDescendantSessionIds(sessionExecRegistry, request3.sessionId)]);
    }
    return response;
  };
}
function wrapHostAfterBackgroundWorkAbort(host, sessionExecRegistry, surfaceHub) {
  const originalAbortBackgroundWork = host.abortBackgroundWork.bind(host);
  host.abortBackgroundWork = async (ctx, request3) => {
    const response = await originalAbortBackgroundWork(ctx, request3);
    if (response.aborted) {
      surfaceHub.abortPendingForSession([request3.workId, ...liveDescendantSessionIds(sessionExecRegistry, request3.workId)]);
    }
    return response;
  };
  const originalAbortAllBackgroundWork = host.abortAllBackgroundWork.bind(host);
  host.abortAllBackgroundWork = async (ctx, request3) => {
    const response = await originalAbortAllBackgroundWork(ctx, request3);
    if (response.abortedCount > 0 && request3.kind !== AgentHostBackgroundWorkKind.SHELL && request3.state !== AgentHostBackgroundWorkState.QUEUED) {
      surfaceHub.abortPendingForSession(liveDescendantSessionIds(sessionExecRegistry, request3.sessionId));
    }
    return response;
  };
}
function wrapHostRecomputeMcpRoots(host, mcpLease, sessionExecRegistry, mcpRootsSync) {
  const recompute = async () => {
    try {
      await mcpRootsSync();
      await mcpLease.setRoots(sessionExecRegistry.collectWorkspacePaths());
    } catch (error3) {
      void (error3 instanceof Error ? error3.message : error3);
    }
  };
  const originalDeleteSession = host.deleteSession.bind(host);
  host.deleteSession = async (ctx, request3) => {
    const response = await originalDeleteSession(ctx, request3);
    await recompute();
    return response;
  };
  const originalForkSession = host.forkSession?.bind(host);
  if (originalForkSession === void 0) {
    return;
  }
  host.forkSession = async (ctx, request3) => {
    try {
      return await originalForkSession(ctx, request3);
    } catch (error3) {
      await recompute();
      throw error3;
    }
  };
}
function withForwardedLocalLoopGate(network, localLoop) {
  if (!localLoop || network.kind !== "builtin" || network.enabledFeatureGates !== void 0) {
    return network;
  }
  return {
    ...network,
    enabledFeatureGates: new Set([AGENT_HOST_LOCAL_LOOP_GATE])
  };
}
function resolveStitchCredentialManager(network) {
  if (network === void 0) {
    return createMemoryCredentialManager();
  }
  if (network.kind === "builtin") {
    return network.credentialManager;
  }
  return void 0;
}
async function resolveCreateAgentHost(options2) {
  if (options2.createAgentHost !== void 0) {
    return options2.createAgentHost;
  }
  if (options2.localLoop === true) {
    const localLoopModule = await Promise.resolve().then(() => (init_local_loop(), local_loop_exports));
    return localLoopModule.createAgentHost;
  }
  return createAgentHost2;
}
function wrapHostWithSessionExecRegistry(host, sessionExecRegistry) {
  const originalCreateSession = host.createSession.bind(host);
  host.createSession = async (ctx, request3, options2) => {
    const persistedBefore = sessionExecRegistry.readPersistedExecConfigLenient(request3.sessionId);
    const stageGeneration = sessionExecRegistry.claimStagedCreate(request3.sessionId);
    let forwarded = request3;
    try {
      forwarded = rememberExecConfigBeforeCreate(sessionExecRegistry, request3, options2);
      inheritOwnerAfterCreate(sessionExecRegistry, request3, options2);
      sessionExecRegistry.persistIfOwned(request3.sessionId, stageGeneration);
    } catch (error3) {
      sessionExecRegistry.abandonStagedCreate(request3.sessionId, persistedBefore, stageGeneration);
      throw error3;
    }
    let response;
    try {
      response = await originalCreateSession(ctx, forwarded, options2);
    } catch (error3) {
      if (host.hasLiveSession?.(request3.sessionId) !== true) {
        sessionExecRegistry.rollbackPersistedCreate(request3.sessionId, persistedBefore, stageGeneration);
      }
      throw error3;
    }
    return response;
  };
  return host;
}
function rememberExecConfigBeforeCreate(sessionExecRegistry, request3, options2) {
  const parentSessionId = options2?.parent?.parentSessionId.trim();
  if (parentSessionId !== void 0 && parentSessionId.length > 0 && sessionExecRegistry.hasExecConfig(parentSessionId) && (request3.sessionOptions?.workspacePaths ?? []).length === 0 && request3.sessionOptions?.isGlassRoot !== true) {
    sessionExecRegistry.inheritFromSession({
      destinationSessionId: request3.sessionId,
      sourceSessionId: parentSessionId,
      persist: false,
      parent: options2?.parent
    });
    return request3;
  }
  const workspacePaths = request3.sessionOptions?.workspacePaths ?? [];
  const isGlassEmpty = request3.sessionOptions?.isGlassRoot === true && workspacePaths.length === 0;
  if (workspacePaths.length > 0 || isGlassEmpty) {
    sessionExecRegistry.registerForCreateSession(request3, {
      persist: false,
      parent: options2?.parent
    });
    return withWorktreeMainPath(request3, sessionExecRegistry.resolveForExec({
      sessionId: request3.sessionId
    }).worktreeMainPath);
  }
  const persisted = sessionExecRegistry.ensureRegisteredFromPersistence(request3.sessionId);
  return replayPersistedCreateRequest(request3, persisted);
}
function withWorktreeMainPath(request3, worktreeMainPath) {
  if (request3.sessionOptions === void 0) {
    return request3;
  }
  const {
    worktreeMainPath: _clientPath,
    ...sessionOptions
  } = request3.sessionOptions;
  return {
    ...request3,
    sessionOptions: {
      ...sessionOptions,
      ...(worktreeMainPath === void 0 ? {} : {
        worktreeMainPath
      })
    }
  };
}
function inheritOwnerAfterCreate(sessionExecRegistry, request3, options2) {
  const parentSessionId = options2?.parent?.parentSessionId.trim();
  if (parentSessionId === void 0 || parentSessionId.length === 0) {
    return;
  }
  sessionExecRegistry.inheritOwnerFromSession({
    destinationSessionId: request3.sessionId,
    sourceSessionId: parentSessionId
  });
}
var import_node_crypto60, import_node_path108, MISSING_SANDBOX_CONFIG_PATH2, DAEMON_HOSTED_MCP_LISTING_WAIT_CAP_MS;
var init_stitch = __esm({
  "src/stitch.ts"() {
    "use strict";

    import_node_crypto60 = require("node:crypto");
    import_node_path108 = require("node:path");
    init_runtime();
    init_dist();
    init_dist30();
    init_dist39();
    init_agent_host_pb();
    init_mcp_tool_pb2();
    init_api();
    init_catalog_root_mcp_lease();
    init_client_identity();
    init_credential_manager();
    init_daemon_auth();
    init_exec_host_questions();
    init_listen();
    init_daemon_models();
    init_private_inference_enablement();
    init_session_exec_config();
    init_session_persistence();
    init_session_shell_output();
    init_session_shell_output_resources();
    init_session_storage();
    init_stitch_agent_store();
    init_stitch_cloud_subagent();
    init_stitch_plugins();
    init_surface_channel_hub();
    init_surface_file_notify();
    init_surface_permissions_map();
    init_surface_resources();
    MISSING_SANDBOX_CONFIG_PATH2 = "/nonexistent/agent-host-daemon-sandbox.json";
    DAEMON_HOSTED_MCP_LISTING_WAIT_CAP_MS = 1500;
  }
});
var daemon_exports = {};
__export(daemon_exports, {
  startAgentHostDaemon: () => startAgentHostDaemon
});
async function startAgentHostDaemon(options2) {
  if (options2.host !== void 0 && options2.stitch !== void 0) {
    throw new Error("pass either host or stitch, not both");
  }
  const owned = options2.stitch === void 0 ? void 0 : await (await Promise.resolve().then(() => (init_stitch(), stitch_exports))).createStitchedAgentHost(options2.stitch);
  const host = options2.host ?? owned?.host;
  if (host === void 0) {
    throw new Error("host or stitch is required");
  }
  const surfaceHub = options2.surfaceHub ?? owned?.surfaceHub ?? new SurfaceChannelHub();
  const resolveOwningClientInstanceId = sessionId => owned?.owningClientInstanceId(sessionId) ?? owningClientInstanceIdFromHost(host, sessionId);
  const spawnDemoShell = owned === void 0 ? void 0 : args => owned.shellOutput.spawnDemo(args);
  const surfaceTestHooks = createSurfaceTestHooks({
    hub: surfaceHub,
    resolveOwningClientInstanceId,
    spawnDemoShell,
    sessionStorage: options2.sessionStorage ?? owned?.sessionStorage
  });
  const disposeOwnedHub = owned?.surfaceHub === void 0;
  const localLoopEnabled = options2.localLoopEnabled ?? options2.stitch?.localLoop === true;
  const stopHolder = {};
  let server;
  try {
    server = await startAgentHostRpcServer({
      listen: options2.listen,
      host,
      sessionStorage: options2.sessionStorage ?? owned?.sessionStorage,
      auth: owned?.auth,
      surfaceHub,
      resolveOwningClientInstanceId,
      applySessionPermissions: owned?.applySessionPermissions,
      shellOutput: owned?.shellOutput,
      models: owned?.models,
      ...(options2.bindSpawnDemoShell === true ? {
        spawnDemoShell
      } : {}),
      unlinkExistingSocket: options2.unlinkExistingSocket,
      localLoopEnabled,
      enableSurfaceTestHooks: options2.enableSurfaceTestHooks === true,
      scheduleShutdown: _reason => {
        setTimeout(() => {
          void (stopHolder.stop?.() ?? Promise.resolve()).finally(() => {
            options2.onRpcShutdownComplete?.();
          });
        }, 0);
      }
    });
  } catch (error3) {
    if (owned !== void 0) {
      await owned.dispose();
    }
    throw error3;
  }
  const disposeHostOnStop = options2.disposeHostOnStop ?? owned !== void 0;
  let stopping;
  const daemon = {
    listen: server.listen,
    surfaceHub,
    surfaceTestHooks,
    stop: () => {
      stopping ??= (async () => {
        try {
          await server.close();
        } finally {
          if (disposeOwnedHub) {
            surfaceHub.dispose();
          }
          if (owned !== void 0) {
            await owned.dispose();
          } else if (disposeHostOnStop) {
            await host.dispose();
          }
        }
      })();
      return stopping;
    }
  };
  stopHolder.stop = () => daemon.stop();
  return daemon;
}
var init_daemon = __esm({
  "src/daemon.ts"() {
    "use strict";

    init_server3();
    init_surface_channel_hub();
    init_surface_test_hooks();
  }
});
var import_node_fs48 = require("node:fs");
var import_node_path109 = require("node:path");
var import_node_sqlite = require("node:sqlite");
init_storage();
init_credential_manager();
init_listen();
var import_node_fs10 = require("node:fs");
init_private_inference_config();
var import_node_fs9 = require("node:fs");
var import_node_path9 = __toESM(require("node:path"), 1);
init_errno();
init_private_inference_config();
var PRIVATE_INFERENCE_CONFIG_FILE_NAME = "private-inference.toml";
function enterpriseCursorDirectory(platform) {
  switch (platform) {
    case "darwin":
      return import_node_path9.default.join("/Library", "Application Support", "Cursor");
    case "win32":
      return import_node_path9.default.join("C:\\", "ProgramData", "Cursor");
    default:
      return import_node_path9.default.join("/etc", "cursor");
  }
}
function getWellKnownPrivateInferenceConfigPath(platform) {
  return import_node_path9.default.join(enterpriseCursorDirectory(platform), PRIVATE_INFERENCE_CONFIG_FILE_NAME);
}
function fileExistsFailClosed(configPath) {
  try {
    (0, import_node_fs9.lstatSync)(configPath);
    return true;
  } catch (error3) {
    return !isErrnoCode(error3, "ENOENT");
  }
}
function isFullyAbsolute(candidate, platform) {
  if (platform === "win32") {
    return /^(?:[a-zA-Z]:[\\/]|\\\\)/.test(candidate);
  }
  return import_node_path9.default.posix.isAbsolute(candidate);
}
function locatePrivateInferenceConfigFile(input) {
  const policyPath = nonEmpty(input.policyPath);
  if (policyPath !== void 0) {
    if (!isFullyAbsolute(policyPath, input.platform)) {
      fail(`the managed policy path must be absolute (got ${JSON.stringify(policyPath)})`);
    }
    return {
      path: policyPath,
      source: "policy"
    };
  }
  const wellKnownPath = getWellKnownPrivateInferenceConfigPath(input.platform);
  if ((input.fileExists ?? fileExistsFailClosed)(wellKnownPath)) {
    return {
      path: wellKnownPath,
      source: "well-known"
    };
  }
  const envPath = nonEmpty(input.env.CURSOR_PRIVATE_INFERENCE_CONFIG);
  if (envPath !== void 0) {
    return {
      path: import_node_path9.default.resolve(envPath),
      source: "env"
    };
  }
  return void 0;
}
function describeConfigSource(configFile) {
  if (configFile === void 0) {
    return "the CURSOR_PRIVATE_INFERENCE_* shorthand";
  }
  switch (configFile.source) {
    case "policy":
      return `the managed policy config file ${configFile.path}`;
    case "well-known":
      return `the enterprise config file ${configFile.path}`;
    case "env":
      return `CURSOR_PRIVATE_INFERENCE_CONFIG=${configFile.path}`;
  }
}
function noConfigDetail(platform) {
  return `Private inference config: private inference is enabled for your team but no configuration is present \u2014 put ${PRIVATE_INFERENCE_CONFIG_FILE_NAME} at ${getWellKnownPrivateInferenceConfigPath(platform)} (or set CURSOR_PRIVATE_INFERENCE_CONFIG for development), then restart`;
}
function decidePrivateInferenceActivation(input) {
  const configured = input.configFile !== void 0 || isPrivateInferenceShorthandRequested(input.env);
  if (!configured) {
    switch (input.team) {
      case "disabled":
      case "unavailable":
        return {
          kind: "not-configured"
        };
      case "enabled":
        return {
          kind: "fail-closed",
          configErrorDetail: noConfigDetail(input.platform)
        };
      case "pending":
        return {
          kind: "enrollment-pending",
          configErrorDetail: noConfigDetail(input.platform)
        };
    }
  }
  switch (input.team) {
    case "enabled":
    case "unavailable":
    case "pending":
      return {
        kind: "hydrate",
        configFile: input.configFile
      };
    case "disabled":
      return {
        kind: "backend-loop",
        warning: `Private inference is configured (${describeConfigSource(input.configFile)}) but is not enabled for your team; ignoring it and running turns on the backend loop (Cursor-managed models)`
      };
  }
}
init_private_inference_config();
init_private_inference_enablement();
async function resolveDaemonPrivateInferenceActivation(env, deps = {}) {
  let configFile;
  try {
    const locate = deps.locateConfigFile ?? locatePrivateInferenceConfigFile;
    const log5 = deps.log ?? writeStderr;
    configFile = locate({
      env,
      platform: process.platform
    });
    const configFilePresent = configFile !== void 0;
    const readMembership = deps.readMembership ?? (() => readDaemonTeamMembership({
      getAccessToken: deps.getAccessToken,
      dashboardEndpoint: deps.dashboardEndpoint,
      env,
      configFilePresent
    }));
    const team = teamEnablementAtActivation(await readMembership(), configFilePresent);
    const decision = decidePrivateInferenceActivation({
      configFile,
      env: configFile === void 0 ? {} : env,
      platform: process.platform,
      team
    });
    if (decision.kind === "not-configured") {
      return void 0;
    }
    if (decision.kind === "backend-loop") {
      log5(decision.warning);
      return void 0;
    }
    if (decision.kind === "hydrate" && configFile !== void 0) {
      log5(`Private inference config: ${configFile.path} (${configFile.source})`);
    }
    const routing = {
      readTeamEnablement: async () => teamEnablementForTurn(await readMembership()),
      enrollmentUndecided: decision.kind === "enrollment-pending"
    };
    return {
      decision,
      env: {
        ...env
      },
      routing
    };
  } finally {
    if (configFile !== void 0) {
      scrubPrivateInferenceSecrets(env, configFile);
    }
  }
}
function scrubPrivateInferenceSecrets(env, configFile) {
  const content = readTomlOrUndefined(configFile.path);
  const names3 = secretEnvNames(content);
  const secrets = new Set();
  for (const name17 of names3) {
    addSecret(secrets, env[name17]);
  }
  const catalog = tryParseCatalog(env, configFile, content);
  for (const model of catalog?.models ?? []) {
    addSecret(secrets, model.endpoint.apiKey);
    addSecret(secrets, model.endpoint.apiKeyHelper?.command);
  }
  for (const name17 of names3) {
    delete env[name17];
  }
  for (const [name17, value] of Object.entries(env)) {
    if (value !== void 0 && secrets.has(value)) {
      delete env[name17];
    }
  }
}