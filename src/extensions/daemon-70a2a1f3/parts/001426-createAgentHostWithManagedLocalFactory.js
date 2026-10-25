async function createAgentHostWithManagedLocalFactory(options2, managedLocalFactory, deps, managedLocalOptions) {
  if (options2.cloudSubagentRunner !== void 0 && options2.nativeCloudSubagents !== void 0) {
    throw new Error("Configure either cloudSubagentRunner or nativeCloudSubagents, not both.");
  }
  if (options2.nativeCloudSubagents !== void 0 && options2.network.kind !== "builtin") {
    throw new Error("Native cloud subagent support requires builtin networking.");
  }
  if (options2.storage !== void 0 && (options2.storageDir === void 0 || options2.storage.storageDir !== options2.storageDir)) {
    throw new Error("A prebuilt AgentHostStorage requires its matching CreateAgentHostOptions.storageDir.");
  }
  const storageInstruments = new AgentHostStorageInstruments({
    ...(options2.hostContext === void 0 ? {} : {
      ctx: options2.hostContext
    }),
    ...(options2.metrics === void 0 ? {} : {
      metrics: options2.metrics
    }),
    ...(options2.onStorageFault === void 0 ? {} : {
      onStorageFault: options2.onStorageFault
    })
  });
  const storage = options2.storage ?? createHostStorage({
    ...options2,
    storageObserver: storageInstruments.storageObserver
  });
  const globalStore = storage === void 0 ? void 0 : new LazyAgentHostGlobalStore(() => storage.openGlobalStore());
  let adapterComposition;
  try {
    adapterComposition = await createHostAgentAdapter(options2, managedLocalFactory, deps, managedLocalOptions, {
      globalStore
    });
  } catch (error3) {
    globalStore?.close();
    throw error3;
  }
  const adapter = adapterComposition.adapter;
  const activeTurnMaxModeBySession = new Map();
  const hostedSessionOptionsById = new Map();
  const requestContextOverlayMailbox = new RequestContextOverlayMailbox();
  const localSubagentRunSlotsByRootSession = new Map();
  const gitExecutor = options2.gitExecutor ?? new LocalGitExecutor();
  let cloudSubagentRunner = options2.cloudSubagentRunner;
  try {
    if (options2.nativeCloudSubagents !== void 0) {
      const backgroundComposerClientProvider = adapterComposition.backendClients.backgroundComposerClientProvider;
      if (backgroundComposerClientProvider === void 0) {
        throw new Error("Native cloud subagent support requires builtin networking.");
      }
      cloudSubagentRunner = createNativeCloudSubagentRunnerForHost({
        nativeCloudSubagents: options2.nativeCloudSubagents,
        gitExecutor,
        backend: {
          backgroundComposerClientProvider,
          getTeamId: () => adapterComposition.backendClients.runtimeCapabilities?.getTeamId?.(),
          getParentEffectiveMaxMode: sessionId => activeTurnMaxModeBySession.get(sessionId),
          resolveSavedModelParameters: options2.resolveSavedModelParameters
        },
        resolveSessionOptions: sessionId => hostedSessionOptionsById.get(sessionId)
      });
    }
  } catch (error3) {
    adapter.dispose();
    adapterComposition.privateInferenceUsage?.dispose();
    adapterComposition.backendClients.dispose();
    globalStore?.close();
    throw error3;
  }
  const mcpProvider = options2.mcpProvider ?? new NoopHostMcpProvider();
  const hostOwnsMcpProvider = options2.mcpProvider === void 0;
  const resourceProviders = new Set();
  const memoryTelemetry = startHostMemoryTelemetry(options2);
  const turnAdapter = observeTurnEnds(adapter, memoryTelemetry);
  const host = createAgentHost({
    servingModule: adapterComposition.servingModule,
    subagentsAsSessions: options2.subagentsAsSessions,
    allowAncestorSubagentFollowups: options2.allowAncestorSubagentFollowups,
    ...(options2.surfaceOwnsBackgroundWakeups === true ? {
      surfaceOwnsBackgroundWakeups: true
    } : {}),
    getSendNowBehavior: options2.getSendNowBehavior,
    onSessionDeleted: sessionId => {
      memoryTelemetry?.noteSessionDeleted(sessionId);
      hostedSessionOptionsById.delete(sessionId);
      activeTurnMaxModeBySession.delete(sessionId);
      localSubagentRunSlotsByRootSession.delete(sessionId);
    },
    ...(options2.sessionCatalog === void 0 ? {} : {
      sessionCatalog: options2.sessionCatalog
    }),
    ...(options2.workspaceCatalog === void 0 ? {} : {
      workspaceCatalog: options2.workspaceCatalog
    }),
    ...(options2.userHomeDirectory === void 0 ? {} : {
      userHomeDirectory: options2.userHomeDirectory
    }),
    createModelDetails: modelId => options2.modelDetails ?? createDefaultModelDetails(modelId ?? options2.modelId),
    createHostedSession: async (ctx, request3, sessionStore, callOptions, sharedBlobStore) => {
      const result = await createHostedSession({
        ctx,
        request: request3,
        sessionStore,
        sharedBlobStore,
        parent: callOptions?.parent,
        forkedFromSessionId: callOptions?.forkedFromSessionId,
        initialHistoryMode: callOptions?.initialHistoryMode,
        hostHooks: callOptions?.hostHooks,
        options: {
          adapter: turnAdapter,
          ...(adapterComposition.backendClients.runtimeCapabilities?.checkFeatureGate === void 0 ? {} : {
            readClientFeatureGate: gateName => adapterComposition.backendClients.runtimeCapabilities?.checkFeatureGate?.(gateName)
          }),
          cloudSubagentRunner,
          cloudSubagentsUnavailableReason: options2.cloudSubagentsUnavailableReason,
          getParentEffectiveMaxMode: sessionId => activeTurnMaxModeBySession.get(sessionId),
          onMcpAuthApproved: serverIdentifier => mcpProvider.noteGrantChanged?.(ctx, serverIdentifier),
          resolveSavedModelParameters: options2.resolveSavedModelParameters,
          resolveRequiredGlobalCommands: options2.resolveRequiredGlobalCommands,
          findExistingSubagentSessionId: options2.findExistingSubagentSessionId,
          durableSubagentInvocations: options2.durableSubagentInvocations,
          ...(options2.metrics === void 0 ? {} : {
            metrics: options2.metrics
          }),
          storageInstruments,
          getLocalSubagentSpawnSurfaceKind: rootSessionId => hostedSessionOptionsById.get(rootSessionId)?.owningProject === void 0 ? "agent" : "project",
          localSubagentLimits: options2.localSubagentLimits,
          getLocalSubagentRunSlots: rootSessionId => {
            let slots = localSubagentRunSlotsByRootSession.get(rootSessionId);
            if (slots === void 0) {
              slots = new LocalSubagentRunSlots();
              localSubagentRunSlotsByRootSession.set(rootSessionId, slots);
            }
            return slots;
          },
          ...(options2.nativeCloudSubagents === void 0 && options2.resolveSavedModelParameters === void 0 ? {} : {
            noteActiveTurnMaxMode: (sessionId, maxMode) => {
              if (maxMode === void 0) {
                activeTurnMaxModeBySession.delete(sessionId);
              } else {
                activeTurnMaxModeBySession.set(sessionId, maxMode);
              }
            }
          }),
          createBlobStore: options2.createBlobStore,
          createSessionStore: options2.createSessionStore,
          subagentsAsSessions: options2.subagentsAsSessions,
          subagentInteractionPolicy: options2.subagentInteractionPolicy,
          ...(options2.sessionEventLogMaxInMemoryEvents === void 0 ? {} : {
            sessionEventLogMaxInMemoryEvents: options2.sessionEventLogMaxInMemoryEvents
          }),
          ...(options2.sessionEventLogOverflowSink === void 0 ? {} : {
            sessionEventLogOverflowSink: options2.sessionEventLogOverflowSink
          }),
          ...(options2.subagentTranscripts === void 0 ? {} : {
            subagentTranscripts: options2.subagentTranscripts
          }),
          ...(options2.ownRequestContext === true ? {
            ownRequestContext: true,
            requestContextOverlayMailbox,
            ...(options2.prefetchFileAccess === void 0 ? {} : {
              prefetchFileAccess: options2.prefetchFileAccess
            })
          } : {}),
          createResources: args => {
            const resources = createResources(options2, args, gitExecutor, mcpProvider);
            resourceProviders.add(resources);
            return resources;
          },
          disposeResources: async resources => {
            if (resources instanceof AgentHostResourceProviderAdapter) {
              resourceProviders.delete(resources);
              await resources.dispose();
            }
          }
        }
      });
      if (result.session.sessionOptions === void 0) {
        hostedSessionOptionsById.delete(request3.sessionId);
      } else {
        hostedSessionOptionsById.set(request3.sessionId, result.session.sessionOptions);
      }
      memoryTelemetry?.noteSessionHosted(request3.sessionId, result.session);
      return result;
    },
    dispose: async () => {
      memoryTelemetry?.dispose();
      let firstError;
      for (const resources of resourceProviders) {
        try {
          await resources.dispose();
        } catch (error3) {
          firstError ??= error3;
        }
      }
      resourceProviders.clear();
      hostedSessionOptionsById.clear();
      localSubagentRunSlotsByRootSession.clear();
      try {
        adapter.dispose();
      } catch (error3) {
        firstError ??= error3;
      }
      adapterComposition.servingModule.clear();
      try {
        adapterComposition.privateInferenceUsage?.dispose();
      } catch (error3) {
        firstError ??= error3;
      }
      try {
        globalStore?.close();
      } catch (error3) {
        firstError ??= error3;
      }
      try {
        adapterComposition.backendClients.dispose();
      } catch (error3) {
        firstError ??= error3;
      }
      if (hostOwnsMcpProvider) {
        try {
          mcpProvider.dispose();
        } catch (error3) {
          firstError ??= error3;
        }
      }
      if (firstError !== void 0) {
        throw firstError;
      }
    }
  });
  try {
    adapterComposition.privateInferenceUsage?.start();
    if (options2.ownRequestContext === true) {
      const mailbox = requestContextOverlayMailbox;
      return Object.assign(host, {
        expectRequestContextOverlay(requestId) {
          mailbox.expect(requestId);
        },
        offerRequestContextOverlay(requestId, overlay2) {
          mailbox.offer(requestId, overlay2);
        }
      });
    }
    return host;
  } catch (error3) {
    try {
      await host.dispose();
    } catch (disposeError) {
      throw new AggregateError([error3, disposeError], "Agent host initialization failed");
    }
    throw error3;
  }
}
function memoryTelemetrySurface(options2) {
  return options2.surfaceOwnsBackgroundWakeups === true ? "ext_host" : void 0;
}
function describeThrown(value) {
  try {
    return errorMessage(value);
  } catch {
    return Object.prototype.toString.call(value);
  }
}
function startHostMemoryTelemetry(options2) {
  const metrics = options2.metrics;
  const surface = memoryTelemetrySurface(options2);
  if (metrics === void 0 || surface === void 0) {
    return void 0;
  }
  const hostCtx = () => options2.hostContext?.() ?? createContext();
  try {
    return new HostMemoryTelemetry({
      metrics,
      surface,
      onError: error3 => {
        routingLogger.warn(hostCtx(), "Agent host memory telemetry sample failed", {
          error: describeThrown(error3)
        });
      }
    });
  } catch (error3) {
    routingLogger.warn(hostCtx(), "Agent host memory telemetry did not start", {
      error: describeThrown(error3)
    });
    return void 0;
  }
}
function observeTurnEnds(adapter, memoryTelemetry) {
  if (memoryTelemetry === void 0) {
    return adapter;
  }
  const settings = {
    surface: memoryTelemetry.surface
  };
  return {
    run: runOptions => adapter.run({
      ...runOptions,
      ctx: runOptions.ctx.with(localLoopMemoryTelemetryKey, settings)
    }).finally(() => memoryTelemetry.noteTurnEnded()),
    dispose: () => adapter.dispose()
  };
}
function createHostStorage(options2) {
  if (options2.storageDir === void 0) {
    return void 0;
  }
  return new AgentHostStorage(options2.storageDir, options2.storageObserver ?? new AgentHostStorageInstruments({
    ...(options2.hostContext === void 0 ? {} : {
      ctx: options2.hostContext
    }),
    ...(options2.metrics === void 0 ? {} : {
      metrics: options2.metrics
    }),
    ...(options2.onStorageFault === void 0 ? {} : {
      onStorageFault: options2.onStorageFault
    })
  }).storageObserver);
}
async function createHostAgentAdapter(options2, managedLocalFactory, deps, managedLocalOptions, host) {
  const backendClients = await createAgentHostBackendClients(options2.network, deps);
  const connect3 = new AgentClientHostAdapter(backendClients.agentClient, {
    llmGatewayCredential: "from-local-env"
  });
  const privateInferenceUsage = host.globalStore !== void 0 && backendClients.privateInferenceBackend !== void 0 ? new PrivateInferenceUsageOutbox({
    store: host.globalStore,
    backend: backendClients.privateInferenceBackend,
    metrics: options2.metrics,
    onError: error3 => {
      const errorName = error3 instanceof Error ? error3.name : typeof error3;
      try {
        usageLogger.warn(options2.hostContext?.() ?? createContext(), "Private inference usage reporting failed", {
          errorName
        });
      } catch {
        console.warn("Private inference usage reporting failed", errorName);
      }
    }
  }) : void 0;
  const privateInferenceRouting = options2.piOptions?.routing ?? (managedLocalOptions?.kind === "private-inference" ? managedLocalOptions.privateInference : void 0);
  const hostServices = {
    ...host,
    ...(privateInferenceUsage === void 0 ? {} : {
      privateInferenceUsage
    })
  };
  const localLoopRequested = managedLocalFactory !== void 0;
  const enrollmentLatch = privateInferenceRouting === void 0 ? new LocalLoopEnrollmentLatch() : void 0;
  const composeRouting = (connectTarget, managedLocalClient, servingTags) => {
    const managedLocal = managedLocalClient === void 0 ? void 0 : withLocalLoopTurnMetrics(new AgentClientHostAdapter(managedLocalClient), options2.metrics, servingTags);
    if (localLoopRequested && managedLocal === void 0) {
      routingLogger.warn(options2.hostContext?.() ?? createContext(), "Local loop requested but no managed client could be built; turns will run on the backend loop", {
        networkKind: options2.network.kind
      });
    }
    const route = createLocalLoopTurnRouter({
      managedLocalAvailable: managedLocal !== void 0,
      localLoopRequested,
      ...(backendClients.runtimeCapabilities === void 0 ? {} : {
        runtimeCapabilities: backendClients.runtimeCapabilities
      }),
      ...(privateInferenceRouting === void 0 ? {} : {
        privateInference: privateInferenceRouting
      }),
      ...(options2.readPrivateInferenceEnrollment === void 0 ? {} : {
        readEnrollmentAfterActivation: options2.readPrivateInferenceEnrollment
      }),
      ...(enrollmentLatch === void 0 ? {} : {
        enrollmentLatch
      })
    });
    return new RoutingHostAgentAdapter(connectTarget, route, managedLocal, options2.metrics, enrollmentLatch);
  };
  const harnessLog = managedLocalOptions?.kind === "local-loop" ? managedLocalOptions.agentHarness?.log : void 0;
  const servingModule = new ServingModuleTracker(harnessLog ?? (line => routingLogger.warn(options2.hostContext?.() ?? createContext(), line)));
  let adapter;
  try {
    const harnessRouting = resolveHarnessRouting(options2, managedLocalOptions, backendClients);
    if (harnessRouting !== void 0) {
      adapter = composeHarnessRouting(harnessRouting.agentHarness, harnessRouting.inferenceTransport, connect3, composeRouting, () => backendClients.runtimeCapabilities?.getPrivacyModeEnum?.(), backendClients.runtimeCapabilities?.checkFeatureGate, options2.metrics, servingModule);
    } else if (options2.piOptions !== void 0) {
      const createPrivateInferenceLoopClient2 = deps?.createPrivateInferenceLoopClient ?? (await Promise.resolve().then(() => (init_private_inference_loop(), private_inference_loop_exports))).createPrivateInferenceLoopClient;
      const privateInferenceClient = await createPrivateInferenceLoopClient2({
        piOptions: options2.piOptions,
        backendClients,
        host: hostServices,
        attachAttemptContext: options2.attachLocalLoopAttemptContext
      });
      adapter = composeRouting(connect3, privateInferenceClient, {});
    } else {
      const staticallyLinked = managedLocalOptions?.kind === "local-loop";
      const servingTags = staticallyLinked ? STATICALLY_LINKED_MODULE_TAGS : {};
      const managedLocalClient = managedLocalFactory?.(backendClients, hostServices, servingTags);
      if (staticallyLinked && managedLocalClient !== void 0) {
        servingModule.serve(STATICALLY_LINKED_MODULE, void 0, "no_harness");
      }
      adapter = composeRouting(connect3, managedLocalClient, servingTags);
    }
  } catch (error3) {
    privateInferenceUsage?.dispose();
    backendClients.dispose();
    throw error3;
  }
  return {
    adapter,
    backendClients,
    privateInferenceUsage,
    servingModule
  };
}
function resolveHarnessRouting(options2, managedLocalOptions, backendClients) {
  if (managedLocalOptions?.kind !== "local-loop" || managedLocalOptions.agentHarness === void 0) {
    return void 0;
  }
  const {
    agentHarness
  } = managedLocalOptions;
  if (options2.piOptions !== void 0) {
    agentHarness.log("private inference configured; managed-local turns stay on the statically linked client");
    return void 0;
  }
  if (backendClients.inferenceTransport === void 0) {
    agentHarness.log("no backend transport to lend a generation; managed-local turns stay on the statically linked client");
    return void 0;
  }
  return {
    agentHarness,
    inferenceTransport: backendClients.inferenceTransport
  };
}
function composeHarnessRouting(agentHarness, inferenceTransport, connect3, composeRouting, getPrivacyModeEnum, checkFeatureGate, metrics, servingModule) {
  const loader2 = agentHarness.loader();
  const stopFollowing = servingModule.follow(loader2);
  const sharedConnect = {
    run: runOptions => connect3.run(runOptions),
    dispose: () => {}
  };
  const adapter = new HarnessRoutingAdapter({
    loader: loader2,
    compose: (active, onTurnEnded, onQuietStop) => {
      const turnHeaders = new Map();
      const turnFailureHolds = new ModuleTurnFailureHolds();
      let transport;
      try {
        transport = active.harness.createTransport(lendHostServices(active, {
          backendTransport: lendBackendTransport(inferenceTransport, turnHeaders),
          getPrivacyModeEnum,
          checkFeatureGate,
          log: agentHarness.log,
          metrics,
          loopLogContext: agentHarness.loopLogContext,
          turnFailureHolds
        }));
      } catch (error3) {
        throw new HarnessModuleFaultError(active.info, {
          reason: error3 instanceof Error ? error3.message : String(error3),
          errorClass: "compose",
          early: true,
          cause: error3
        });
      }
      const tags = moduleTags(active.info, active.channel, active.sequence);
      let routing;
      try {
        routing = composeRouting(sharedConnect, createHarnessAgentClient(transport, active.info, onTurnEnded, turnHeaders, tags, {
          onQuietStop,
          turnFailureHolds
        }), tags);
      } catch (error3) {
        try {
          transport.dispose();
        } catch (disposeError) {
          agentHarness.log(`transport dispose failed after composition failed: ${disposeError instanceof Error ? disposeError.message : String(disposeError)}`);
        }
        throw error3;
      }
      return {
        run: runOptions => routing.run(runOptions),
        dispose: () => {
          try {
            routing.dispose();
          } finally {
            transport.dispose();
          }
        }
      };
    },
    log: agentHarness.log,
    ...(metrics === void 0 ? {} : {
      metrics
    }),
    logContext: agentHarness.loopLogContext,
    ...(agentHarness.onModuleReverted === void 0 ? {} : {
      onRevert: agentHarness.onModuleReverted
    }),
    disposeShared: () => {
      stopFollowing();
      try {
        connect3.dispose();
      } finally {
        loader2.retire("this host is going away");
      }
    }
  });
  loader2.announce();
  try {
    loader2.preload();
  } catch (error3) {
    agentHarness.log(`harness preload failed: ${error3 instanceof Error ? error3.message : String(error3)}`);
  }
  return adapter;
}
function createResources(options2, args, gitExecutor, mcpProvider) {
  const provider = options2.createResources({
    sessionId: args.sessionId,
    rootSessionId: args.rootSessionId,
    parentSessionId: args.parentSessionId,
    ...(args.parent === void 0 ? {} : {
      parent: args.parent
    }),
    backgroundWorkRegistry: args.backgroundWorkRegistry,
    gitExecutor,
    mcpLease: mcpProvider,
    askHostQuestion: args.askHostQuestion
  });
  const adapter = new AgentHostResourceProviderAdapter(provider);
  adapter.register(subagentExecutorResource, args.subagentExecutor);
  adapter.register(subagentAwaitExecutorResource, args.subagentAwaitExecutor);
  adapter.register(forceBackgroundSubagentExecutorResource, args.forceBackgroundSubagentExecutor);
  return adapter;
}
var usageLogger, routingLogger, AgentHostResourceProviderAdapter;
var init_agent_host_factory = __esm({
  "../agent-host/dist/factory/agent-host-factory.js"() {
    "use strict";

    init_dist8();
    init_dist();
    init_backend_clients();
    init_local_loop_enrollment_denial();
    init_local_loop_turn_router2();
    init_local_loop_turn_telemetry();
    init_private_inference_usage_outbox();
    init_agent_client_host_adapter();
    init_routing_host_agent_adapter();
    init_native_cloud_subagent();
    init_default_model();
    init_request_context_overlay_mailbox();
    init_subagent_run_settings();
    init_git();
    init_mcp3();
    init_error_message();
    init_connect_transport2();
    init_host_services();
    init_module_turn_failure_holds();
    init_routing_adapter();
    init_serving_module();
    init_agent_host();
    init_memory_telemetry();
    init_local_loop_memory_telemetry();
    init_agent_host_storage();
    init_global_store();
    init_instruments();
    init_session_wiring();
    usageLogger = createLogger("agent-host:private-inference-usage");
    routingLogger = createLogger("@anysphere/agent-host:turn-routing");
    AgentHostResourceProviderAdapter = class {
      constructor(provider) {
        this.provider = provider;
      }
      register(resource, value) {
        this.provider.register(resource, value);
      }
      get(resource) {
        return this.provider.get(resource);
      }
      entries() {
        return this.provider.entries();
      }
      async dispose() {
        await this.provider.dispose?.();
      }
    };
  }
});
var init_external_agent_transport = __esm({
  "../agent-host/dist/network/external-agent-transport.js"() {
    "use strict";

    init_dist34();
    init_network_start_transport();
  }
});
var init_runtime = __esm({
  "../agent-host/dist/api/runtime.js"() {
    "use strict";

    init_git();
    init_mcp3();
    init_local_loop_turn_router2();
    init_private_inference_host_mark();
    init_turn_runtime_context();
    init_request_context_overlay_pull();
    init_resolve_host_owned_request_context();
    init_send_action_from_proto();
    init_approval_interactions();
    init_signature();
    init_catalog_session_view();
    init_file_read();
    init_interaction_registry();
    init_send_now();
    init_turn_watchers();
    init_session_event_log();
    init_workspace_list();
    init_headless_network_platform();
    init_headless_local_loop_telemetry();
    init_session_list_filter();
    init_workspace_paths2();
    init_agent_host_factory();
    init_external_agent_transport();
    init_platform_network_host();
  }
});
function reconcileDaemonSessionStorage(storage, records2, log5, nowMs) {
  let pendingIds;
  try {
    pendingIds = records2.listSessionDeletePendingSessionIds();
  } catch (error3) {
    log5.error("[hostStorage] startup reconciliation could not list pending session deletes", error3);
    return;
  }
  for (const sessionId of pendingIds) {
    if (isPathSafeSessionId(sessionId) && records2.claimStartupReconciliation(sessionId, false)?.kind === "delete-pending") {
      finishStartupDelete(storage, records2, log5, sessionId);
    }
  }
  let sessionIds;
  try {
    sessionIds = storage.listSessionIds();
  } catch (error3) {
    log5.error("[hostStorage] startup reconciliation could not list session stores", error3);
    return;
  }
  for (const sessionId of sessionIds) {
    if (pendingIds.includes(sessionId)) {
      continue;
    }
    const before = inspectOrphan(storage, sessionId);
    if (before.kind !== "candidate" || nowMs - before.latestMtimeMs <= ORPHAN_SESSION_GRACE_MS) {
      continue;
    }
    const claim = records2.claimStartupReconciliation(sessionId, true);
    if (claim?.kind !== "orphan-reclaim") {
      continue;
    }
    if (inspectOrphan(storage, sessionId).kind === "keep") {
      records2.cancelOrphanReclaim(sessionId, claim.token);
      continue;
    }
    finishStartupDelete(storage, records2, log5, sessionId);
  }
}
function sessionCreateOwnerBlocksReconciliation(value) {
  return typeof value !== "number" || !Number.isInteger(value) || value <= 0 || processExists(value);
}
function inspectOrphan(storage, sessionId) {
  const sessionDir = storage.sessionDir(sessionId);
  let entries;
  let latestMtimeMs;
  try {
    latestMtimeMs = (0, import_node_fs41.lstatSync)(sessionDir).mtimeMs;
    entries = (0, import_node_fs41.readdirSync)(sessionDir, {
      withFileTypes: true
    });
  } catch (error3) {
    return {
      kind: errorCode(error3).code === "ENOENT" ? "gone" : "keep"
    };
  }
  const knownFiles = new Set([AGENT_HOST_SESSION_DB_FILE_NAME, `${AGENT_HOST_SESSION_DB_FILE_NAME}-journal`, `${AGENT_HOST_SESSION_DB_FILE_NAME}-shm`, `${AGENT_HOST_SESSION_DB_FILE_NAME}-wal`]);
  for (const entry of entries) {
    let stat25;
    try {
      stat25 = (0, import_node_fs41.lstatSync)((0, import_node_path96.join)(sessionDir, entry.name));
    } catch (error3) {
      if (errorCode(error3).code === "ENOENT" && !(0, import_node_fs41.existsSync)(sessionDir)) {
        return {
          kind: "gone"
        };
      }
      return {
        kind: "keep"
      };
    }
    latestMtimeMs = Math.max(latestMtimeMs, stat25.mtimeMs);
    if (!knownFiles.has(entry.name) || !entry.isFile()) {
      return {
        kind: "keep"
      };
    }
  }
  let store;
  try {
    store = storage.readSessionStore(sessionId);
  } catch (error3) {
    if (!(0, import_node_fs41.existsSync)(sessionDir)) {
      return {
        kind: "gone"
      };
    }
    return error3 instanceof AgentHostStoreEmptyError ? {
      kind: "candidate",
      latestMtimeMs
    } : {
      kind: "keep"
    };
  }
  try {
    return readManifest(store) === void 0 ? {
      kind: "candidate",
      latestMtimeMs
    } : {
      kind: "keep"
    };
  } catch (error3) {
    void (error3 instanceof Error ? error3.name : typeof error3);
    return {
      kind: "keep"
    };
  } finally {
    store.close();
  }
}
function finishStartupDelete(storage, records2, log5, sessionId) {
  try {
    storage.deleteSessionDir(sessionId);
  } catch (error3) {
    log5.error(`[hostStorage] startup reconciliation could not delete storage for session ${sessionId}`, error3);
    return;
  }
  try {
    records2.finishSessionDeleteRecords(sessionId);
    log5.info(`[hostStorage] startup reconciliation finished deletion for session ${sessionId}`);
  } catch (error3) {
    log5.error(`[hostStorage] startup reconciliation could not finish metadata deletion for session ${sessionId}; its marker remains`, error3);
  }
}
function processExists(pid) {
  try {
    process.kill(pid, 0);
    return true;
  } catch (error3) {
    return errorCode(error3).code === "EPERM";
  }
}
var import_node_fs41, import_node_path96, ORPHAN_SESSION_GRACE_MS;
var init_session_storage_reconciliation = __esm({
  "src/session-storage-reconciliation.ts"() {
    "use strict";

    import_node_fs41 = require("node:fs");
    import_node_path96 = require("node:path");
    init_storage();
    ORPHAN_SESSION_GRACE_MS = 10 * 60 * 1e3;
  }
});
function resolveDaemonStorageDir(options2) {
  if (options2.storageDir !== void 0 && options2.storageDir.length > 0) {
    return options2.storageDir;
  }
  const fromEnv = (options2.env ?? process.env)[AGENT_HOST_DAEMON_BLOBS_DIR_ENV];
  return fromEnv !== void 0 && fromEnv.length > 0 ? fromEnv : options2.agentsDir;
}
function createDaemonSessionStorage(options2) {
  const storage = createHostStorage({
    storageDir: options2.storageDir
  });
  if (storage === void 0) {
    throw new Error("agent-host-daemon storage requires a storage dir");
  }
  const globalStore = storage.openGlobalStore();
  const log5 = options2.log ?? stderrHostStorageLogger;
  const clock = options2.clock ?? realClock;
  let registry2;
  const records2 = new DaemonSessionRecords(globalStore, {
    hasNativeSession: sessionId => registry2?.hasNativeSession(sessionId) ?? false
  }, log5);
  records2.reportDeletePending("backlog");
  reconcileDaemonSessionStorage(storage, records2, log5, clock.now());
  try {
    registry2 = new HostSessionRegistry({
      storage,
      log: log5,
      clock
    });
  } catch (error3) {
    globalStore.close();
    throw error3;
  }
  if ((0, import_node_fs42.existsSync)((0, import_node_path97.join)(options2.storageDir, "blobs.sqlite"))) {
    log5.warn(`[hostStorage] ${(0, import_node_path97.join)(options2.storageDir, "blobs.sqlite")} is from an earlier daemon and is not read; the sessions it holds do not list`);
  }
  return {
    storageDir: options2.storageDir,
    storage,
    registry: registry2,
    records: records2,
    acquireSessionCreate: sessionId => {
      if (!records2.tryAcquireSessionCreate(sessionId, process.pid)) {
        return void 0;
      }
      let disposed = false;
      return {
        dispose: () => {
          if (!disposed) {
            disposed = true;
            records2.releaseSessionCreate(sessionId, process.pid);
          }
        }
      };
    },
    blobStoreFor: args => {
      const parent = args.parentSessionId === void 0 ? records2.readSessionExecConfigLenient(args.sessionId)?.parent : void 0;
      return registry2.getPreparedBlobStore(parent === void 0 ? args : {
        sessionId: args.sessionId,
        rootSessionId: parent.rootSessionId,
        parentSessionId: parent.parentSessionId
      });
    },
    hasDurableSession: sessionId => records2.hasSession(sessionId),
    close: () => {
      try {
        registry2.dispose();
      } finally {
        globalStore.close();
      }
    }
  };
}
function isOrphanReclaimMarker(value) {
  return typeof value === "object" && value !== null && "kind" in value && value.kind === "orphan-reclaim" && "token" in value && typeof value.token === "string";
}
function sessionDeletePendingKey(sessionId) {
  return `${SESSION_DELETE_PENDING_KEY_PREFIX}${sessionId}`;
}
function sessionCreateOwnerKeyPrefix(sessionId) {
  return `${SESSION_CREATE_OWNER_KEY_PREFIX}${sessionId}:`;
}
function sessionCreateOwnerKey(sessionId, pid) {
  return `${sessionCreateOwnerKeyPrefix(sessionId)}${pid}`;
}
function subagentChildKey(args) {
  return `${SUBAGENT_CHILD_KEY_PREFIX}${args.parentSessionId}:${args.parentToolCallId}`;
}
function subagentInvocationKey(args) {
  return `${SUBAGENT_INVOCATION_KEY_PREFIX}${args.parentSessionId}:${args.rootSessionId}:${args.parentToolCallId}`;
}
function parseSubagentInvocationKey(key, record3) {
  const rest = key.slice(SUBAGENT_INVOCATION_KEY_PREFIX.length);
  const parentEnd = rest.indexOf(":");
  const rootEnd = rest.indexOf(":", parentEnd + 1);
  if (parentEnd <= 0 || rootEnd <= parentEnd + 1) {
    return void 0;
  }
  return {
    parentSessionId: rest.slice(0, parentEnd),
    rootSessionId: rest.slice(parentEnd + 1, rootEnd),
    parentToolCallId: rest.slice(rootEnd + 1),
    record: record3
  };
}
function encodeSessionExecConfig(config2) {
  return {
    workspacePaths: [...config2.workspacePaths],
    ...(config2.worktreeMainPath === void 0 ? {} : {
      worktreeMainPath: config2.worktreeMainPath
    }),
    projectDir: config2.projectDir,
    ...(config2.owningClientInstanceId !== void 0 && config2.owningClientInstanceId.length > 0 ? {
      owningClientInstanceId: config2.owningClientInstanceId
    } : {}),
    ...(config2.isGlassRoot === true ? {
      isGlassRoot: true
    } : {}),
    ...(config2.interactionPolicy === void 0 ? {} : {
      interactionPolicy: config2.interactionPolicy
    }),
    ...(config2.localSubagentLimitsMaxRunning === void 0 ? {} : {
      localSubagentLimitsMaxRunning: config2.localSubagentLimitsMaxRunning
    }),
    ...(config2.hostedMcpRoutingEnabled === true ? {
      hostedMcpRoutingEnabled: true
    } : {}),
    ...(config2.hostedMcpLocalGrantIdentifiers === void 0 || config2.hostedMcpLocalGrantIdentifiers.length === 0 ? {} : {
      hostedMcpLocalGrantIdentifiers: [...config2.hostedMcpLocalGrantIdentifiers]
    }),
    ...(config2.parent === void 0 ? {} : {
      parent: {
        parentSessionId: config2.parent.parentSessionId,
        parentToolCallId: config2.parent.parentToolCallId,
        rootSessionId: config2.parent.rootSessionId
      }
    })
  };
}
function decodeSessionExecConfig(parsed) {
  if (typeof parsed !== "object" || parsed === null) {
    throw new Error("invalid persisted session exec config");
  }
  const record3 = parsed;
  const workspacePaths = record3.workspacePaths;
  const projectDir = record3.projectDir;
  if (!Array.isArray(workspacePaths) || workspacePaths.some(path57 => typeof path57 !== "string") || typeof projectDir !== "string") {
    throw new Error("invalid persisted session exec config");
  }
  const worktreeMainPath = record3.worktreeMainPath;
  const owningClientInstanceId = record3.owningClientInstanceId;
  const isGlassRoot = record3.isGlassRoot === true;
  if (workspacePaths.length === 0 && !isGlassRoot) {
    throw new Error("invalid persisted session exec config");
  }
  const interactionPolicy = record3.interactionPolicy;
  const localSubagentLimitsMaxRunning = record3.localSubagentLimitsMaxRunning;
  const hostedMcpLocalGrantIdentifiers = record3.hostedMcpLocalGrantIdentifiers;
  const grantIdentifiers = Array.isArray(hostedMcpLocalGrantIdentifiers) ? hostedMcpLocalGrantIdentifiers.filter(value => typeof value === "string" && value.length > 0) : [];
  const parent = persistedSessionParent(record3.parent);
  return {
    workspacePaths: workspacePaths.map(path57 => (0, import_node_path97.resolve)(path57)),
    ...(typeof worktreeMainPath === "string" && worktreeMainPath.length > 0 ? {
      worktreeMainPath: (0, import_node_path97.resolve)(worktreeMainPath)
    } : {}),
    projectDir: (0, import_node_path97.resolve)(projectDir),
    ...(typeof owningClientInstanceId === "string" && owningClientInstanceId.length > 0 ? {
      owningClientInstanceId
    } : {}),
    ...(isGlassRoot ? {
      isGlassRoot: true
    } : {}),
    ...(typeof interactionPolicy === "number" ? {
      interactionPolicy
    } : {}),
    ...(typeof localSubagentLimitsMaxRunning === "number" ? {
      localSubagentLimitsMaxRunning
    } : {}),
    ...(record3.hostedMcpRoutingEnabled === true ? {
      hostedMcpRoutingEnabled: true
    } : {}),
    ...(grantIdentifiers.length === 0 ? {} : {
      hostedMcpLocalGrantIdentifiers: grantIdentifiers
    }),
    ...(parent === void 0 ? {} : {
      parent
    })
  };
}
function sessionExecConfigsEqual(left, right) {
  return JSON.stringify(encodeSessionExecConfig(left)) === JSON.stringify(encodeSessionExecConfig(right));
}
function persistedSessionParent(value) {
  if (typeof value !== "object" || value === null) {
    return void 0;
  }
  if (!("parentSessionId" in value) || !("parentToolCallId" in value) || !("rootSessionId" in value)) {
    return void 0;
  }
  const parentSessionId = value.parentSessionId;
  const parentToolCallId = value.parentToolCallId;
  const rootSessionId = value.rootSessionId;
  if (typeof parentSessionId !== "string" || parentSessionId.length === 0 || typeof parentToolCallId !== "string" || parentToolCallId.length === 0 || typeof rootSessionId !== "string" || rootSessionId.length === 0) {
    return void 0;
  }
  return {
    parentSessionId,
    parentToolCallId,
    rootSessionId
  };
}