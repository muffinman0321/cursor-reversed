var init_dist35 = __esm({
  "../cursor-network/dist/index.js"() {
    "use strict";

    init_aggregatingMetricsProvider();
    init_attachedMediaUpload();
    init_connectDebug();
    init_host();
    init_metricsTags();
    init_privateInferenceEnablement();
    init_privateInferenceHttpGuard();
    init_privateInferencePerimeter();
    init_privateInferenceRpcAllowlist();
    init_structuredLogProvider();
    init_authInit();
    init_buffer();
    init_handler();
    init_httpKeepalive();
    init_transportConfig();
    init_bidiTransportFactory();
  }
});
function createManagedAgentToolsClient(transport, createConnectClient = createClient) {
  const aiToolsClient = createConnectClient(AiService, transport);
  return {
    runWebSearch: aiToolsClient.runWebSearch,
    runWebFetch: aiToolsClient.runWebFetch,
    runGenerateImage: aiToolsClient.runGenerateImage,
    runGenerateVideo: aiToolsClient.runGenerateVideo,
    runXSearch: aiToolsClient.runXSearch,
    codebaseSearch: createConnectClient(RepositoryService, transport),
    smartModeClassifier: aiToolsClient
  };
}
var init_managed_agent_tools_client = __esm({
  "../agent-host/dist/agent-tools/managed-agent-tools-client.js"() {
    "use strict";

    init_aiserver_connect();
    init_repository_connect();
    init_esm3();
  }
});
function withNetworkStarted(transport) {
  return {
    run: (ctx, request3, options2) => (async function* () {
      const response = transport.run(ctx, request3, options2);
      options2.onNetworkStarted?.();
      yield* response;
    })()
  };
}
var init_network_start_transport = __esm({
  "../agent-host/dist/network/network-start-transport.js"() {
    "use strict";
  }
});
function authIdFromToken(token) {
  if (token === void 0) {
    return void 0;
  }
  try {
    const {
      sub
    } = decodeJwt(token);
    return typeof sub === "string" && sub.trim() !== "" ? sub : void 0;
  } catch {
    return void 0;
  }
}
function backendNamespace(baseUrl) {
  if (baseUrl === void 0) {
    return void 0;
  }
  try {
    const url2 = new URL(baseUrl);
    if (url2.protocol !== "https:" && url2.protocol !== "http:" || url2.username !== "" || url2.password !== "" || url2.search !== "" || url2.hash !== "") {
      return void 0;
    }
    return `${url2.origin}${url2.pathname.replace(/\/+$/, "")}`;
  } catch {
    return void 0;
  }
}
function samePrivateInferenceIdentity(left, right) {
  if (left === void 0 || right === void 0) {
    return left === right;
  }
  return left.authId === right.authId && left.backendUrl === right.backendUrl;
}
function privateInferenceIdentityChangedError() {
  return new ConnectError("Private inference account or backend changed", Code.Canceled);
}
var NetworkPrivateInferenceBackend;
var init_private_inference_backend = __esm({
  "../agent-host/dist/network/private-inference-backend.js"() {
    "use strict";

    init_dist35();
    init_esm3();
    NetworkPrivateInferenceBackend = class {
      constructor(host, client) {
        this.host = host;
        this.client = client;
        this.identityController = new AbortController();
        this.listeners = new Set();
        this.disposed = false;
        this.identity = this.readIdentity();
        this.subscriptions = [host.onDidChangeCursorAuthToken(() => this.updateIdentity()), host.onDidChangeCursorCreds(() => this.updateIdentity())];
      }
      async getIdentity() {
        this.updateIdentity();
        return this.identity;
      }
      onDidChangeIdentity(listener) {
        if (!this.disposed) {
          this.listeners.add(listener);
        }
        return {
          dispose: () => this.listeners.delete(listener)
        };
      }
      async admitRun(identity, request3, signal, {
        headers
      } = {}) {
        signal?.throwIfAborted();
        return await this.call(identity, void 0, options2 => this.client.admitRun(request3, headers === void 0 ? options2 : {
          ...options2,
          headers
        }), {
          abortInFlight: false,
          fenceAfterResponse: false
        });
      }
      reportUsage(identity, request3, signal) {
        return this.call(identity, signal, options2 => this.client.reportUsage(request3, options2));
      }
      dispose() {
        if (this.disposed) {
          return;
        }
        this.disposed = true;
        this.identity = void 0;
        this.identityController.abort(privateInferenceIdentityChangedError());
        for (const subscription of this.subscriptions) {
          subscription.dispose();
        }
        this.listeners.clear();
      }
      readIdentity() {
        const authId = authIdFromToken(this.host.getCursorAuthToken());
        const backendUrl = backendNamespace(this.host.getCursorCreds()?.backendUrl);
        return authId === void 0 || backendUrl === void 0 ? void 0 : Object.freeze({
          authId,
          backendUrl
        });
      }
      updateIdentity() {
        if (this.disposed) {
          return;
        }
        const next = this.readIdentity();
        if (samePrivateInferenceIdentity(this.identity, next)) {
          return;
        }
        this.identity = next;
        const previous = this.identityController;
        this.identityController = new AbortController();
        previous.abort(privateInferenceIdentityChangedError());
        for (const listener of this.listeners) {
          listener();
        }
      }
      assertCurrent(identity) {
        this.updateIdentity();
        if (this.disposed || !samePrivateInferenceIdentity(this.identity, identity)) {
          throw privateInferenceIdentityChangedError();
        }
      }
      async call(identity, signal, invoke, {
        abortInFlight = true,
        fenceAfterResponse = true
      } = {}) {
        const expected = {
          ...identity
        };
        this.assertCurrent(expected);
        const requestSignal = signal === void 0 ? this.identityController.signal : AbortSignal.any([signal, this.identityController.signal]);
        requestSignal.throwIfAborted();
        const response = await invoke(abortInFlight ? {
          signal: requestSignal
        } : {});
        if (fenceAfterResponse) {
          this.assertCurrent(expected);
          requestSignal.throwIfAborted();
        }
        return response;
      }
    };
  }
});
async function createNetworkAgentClient(runtime, deps = {}) {
  const host = runtime;
  const createTransportHandler = deps.createTransportHandler ?? (resolvedHost => new AiConnectTransportHandler(resolvedHost));
  const createContextClient = deps.createContextClient ?? ((service, transport2) => createContextPropagatingClient(service, transport2));
  const createConnectClient = deps.createConnectClient ?? createClient;
  const createAgentClient = deps.createAgentClient ?? ((transport2, endpointUrl2) => new AgentConnectClient(transport2, endpointUrl2));
  const loadBackgroundComposerService = deps.loadBackgroundComposerService ?? (async () => BackgroundComposerService);
  const transportHandler = createTransportHandler(host);
  const transportReady = transportHandler.isSetup.then(() => void 0);
  let transport;
  if (host.getCursorAuthToken() === void 0 && host.getCursorCreds() !== void 0) {
    transport = holdCallsUntilSetup(transportHandler, transportReady);
  } else {
    await transportReady;
    transport = transportHandler.getTransport();
  }
  const endpointUrl = host.getCursorCreds()?.agentBackendUrlNonPrivacy.default ?? host.getCursorCreds()?.backendUrl ?? "";
  const contextClient = createContextClient(AgentService, transport);
  const started = withNetworkStarted({
    run: (ctx, request3, options2) => contextClient.run(ctx, request3, options2)
  });
  const agentTransport = deps.wrapAgentTransport === void 0 ? started : deps.wrapAgentTransport(started);
  let backgroundComposerClientPromise;
  const backgroundComposerClientProvider = () => {
    backgroundComposerClientPromise ??= Promise.resolve().then(() => loadBackgroundComposerService()).then(service => createConnectClient(service, transport)).catch(error3 => {
      backgroundComposerClientPromise = void 0;
      throw error3;
    });
    return backgroundComposerClientPromise;
  };
  const client = createAgentClient(agentTransport, endpointUrl);
  const builtinInference = {
    transport,
    isHttp2TransportFor: rpc => transportHandler.isHttp2TransportFor(rpc)
  };
  const inference = deps.wrapInferenceTransport === void 0 ? builtinInference : deps.wrapInferenceTransport(builtinInference);
  const managedInferenceClient = createConnectClient(InferenceService, inference.transport);
  const managedAgentToolsClient = createManagedAgentToolsClient(inference.transport, createConnectClient);
  const privateInferenceBackend = new NetworkPrivateInferenceBackend(host, createConnectClient(PrivateInferenceService, inference.transport));
  const managedAgentServiceClient = createConnectClient(AgentService, inference.transport);
  return {
    client,
    transport,
    inferenceTransport: inference.transport,
    managedInferenceClient,
    managedAgentToolsClient,
    managedAgentServiceClient,
    privateInferenceBackend,
    backgroundComposerClientProvider,
    transportReady,
    dispose: () => {
      privateInferenceBackend.dispose();
      transportHandler.dispose();
      runtime.dispose?.();
    }
  };
}
function holdCallsUntilSetup(handler, ready2) {
  return {
    unary: async (service, method, signal, timeoutMs, header, input, contextValues) => {
      await ready2;
      return handler.getTransport().unary(service, method, signal, timeoutMs, header, input, contextValues);
    },
    stream: async (service, method, signal, timeoutMs, header, input, contextValues) => {
      await ready2;
      return handler.getTransport().stream(service, method, signal, timeoutMs, header, input, contextValues);
    }
  };
}
var init_agent_transport2 = __esm({
  "../agent-host/dist/network/agent-transport.js"() {
    "use strict";

    init_dist9();
    init_dist34();
    init_dist35();
    init_agent_service_connect();
    init_background_composer_connect();
    init_inference_connect();
    init_private_inference_connect();
    init_esm3();
    init_managed_agent_tools_client();
    init_network_start_transport();
    init_private_inference_backend();
  }
});
function getAgentHostClientVersionHeader() {
  const explicit = process.env.AGENT_HOST_CLIENT_VERSION ?? process.env.HEADLESS_CLIENT_VERSION ?? process.env.CURSOR_CLIENT_VERSION;
  if (typeof explicit === "string" && explicit.trim() !== "") {
    const trimmed = explicit.trim();
    return trimmed.startsWith("cli") ? trimmed : `cli-${trimmed}`;
  }
  const cliStatic = process.env.AGENT_CLI_STATIC_VERSION?.trim();
  if (cliStatic) {
    return `cli-${cliStatic}`;
  }
  const now2 = new Date();
  const year = now2.getUTCFullYear();
  const month = String(now2.getUTCMonth() + 1).padStart(2, "0");
  const day = String(now2.getUTCDate()).padStart(2, "0");
  return `cli-${year}.${month}.${day}-agent-host`;
}
var DEFAULT_AGENT_HOST_CLIENT_TYPE;
var init_client_version = __esm({
  "../agent-host/dist/network/client-version.js"() {
    "use strict";

    DEFAULT_AGENT_HOST_CLIENT_TYPE = "cli";
  }
});
function applyDefaultAgentHostRequestHeaders(req, backupRequestId, clientKey, identity) {
  const request3 = req;
  if (request3.header.has?.("x-request-id") !== true) {
    request3.header.set("x-request-id", backupRequestId);
  }
  request3.header.set("x-cursor-client-version", identity?.clientVersionHeader ?? getAgentHostClientVersionHeader());
  request3.header.set("x-cursor-client-type", identity?.clientType ?? DEFAULT_AGENT_HOST_CLIENT_TYPE);
  if (identity?.hostAppName) {
    request3.header.set("x-cursor-host-app-name", identity.hostAppName);
  }
  if (identity?.hostAppVersion) {
    request3.header.set("x-cursor-host-app-version", identity.hostAppVersion);
  }
  if (clientKey) {
    request3.header.set("x-cursor-client-key", clientKey);
  }
}
var init_request_headers = __esm({
  "../agent-host/dist/network/request-headers.js"() {
    "use strict";

    init_client_version();
  }
});
function createPlatformAgentHostNetworkHost(platform, options2) {
  return new PlatformAgentHostNetworkHost(platform, options2);
}
var NOOP_DISPOSABLE2, PlatformAgentHostNetworkHost;
var init_platform_network_host = __esm({
  "../agent-host/dist/network/platform-network-host.js"() {
    "use strict";

    init_noop_logger();
    init_request_headers();
    NOOP_DISPOSABLE2 = {
      dispose: () => {}
    };
    PlatformAgentHostNetworkHost = class {
      constructor(platform, options2 = {}) {
        this.platform = platform;
        this.options = options2;
        this.log = platform.log ?? NOOP_LOGGER;
        this.debugLog = platform.debugLog ?? platform.log ?? NOOP_LOGGER;
      }
      async initialize() {
        await this.platform.initialize?.();
      }
      dispose() {
        this.platform.dispose?.();
      }
      getCursorCreds() {
        return this.platform.getCreds();
      }
      onDidChangeCursorCreds(listener) {
        return this.platform.onDidChangeCreds?.(listener) ?? NOOP_DISPOSABLE2;
      }
      getCursorAuthToken() {
        return this.platform.getAuthToken();
      }
      onDidChangeCursorAuthToken(listener) {
        return this.platform.onDidChangeAuthToken?.(listener) ?? NOOP_DISPOSABLE2;
      }
      triggerTokenRefresh() {
        this.platform.triggerTokenRefresh?.();
      }
      maybeGetSpoofedCppAccessToken(accessToken, baseUrl) {
        if (this.platform.maybeGetSpoofedCppAccessToken === void 0) {
          return accessToken;
        }
        return this.platform.maybeGetSpoofedCppAccessToken(accessToken, baseUrl);
      }
      getTeamId() {
        return this.platform.getTeamId?.();
      }
      getPrivacyModeEnum() {
        return this.platform.getPrivacyModeEnum?.() ?? 0;
      }
      getPrivateInferenceEnablement() {
        return this.platform.getPrivateInferenceEnablement?.();
      }
      applyRequestHeaders(req, backupRequestId, clientKey) {
        if (this.platform.applyRequestHeaders !== void 0) {
          this.platform.applyRequestHeaders(req, backupRequestId, clientKey);
          return;
        }
        applyDefaultAgentHostRequestHeaders(req, backupRequestId, clientKey, this.options.clientIdentity);
      }
      runWithNetworkContext(fn) {
        if (this.platform.runWithNetworkContext !== void 0) {
          return this.platform.runWithNetworkContext(fn);
        }
        return fn();
      }
      async checkFeatureGate(gateName) {
        return (await this.platform.checkFeatureGate?.(gateName)) === true;
      }
      onDidChangeGates(listener) {
        return this.platform.onDidChangeGates?.(listener) ?? NOOP_DISPOSABLE2;
      }
      async getDynamicConfigValue(configName) {
        return this.platform.getDynamicConfigValue?.(configName);
      }
      getDynamicConfigFallbackValues(configName) {
        return this.platform.getDynamicConfigFallbackValues?.(configName);
      }
      async getCachedServerConfigJson() {
        return this.platform.getCachedServerConfigJson?.();
      }
      isHttp2Disabled() {
        return this.platform.isHttp2Disabled?.() ?? false;
      }
      async setHttp2Disabled() {
        await this.platform.setHttp2Disabled?.();
      }
      isHttp1SseDisabled() {
        return this.platform.isHttp1SseDisabled?.() ?? false;
      }
      async setHttp1SseDisabled() {
        await this.platform.setHttp1SseDisabled?.();
      }
      onDidChangeHttpProtocolSettings(listener) {
        return this.platform.onDidChangeHttpProtocolSettings?.(listener) ?? NOOP_DISPOSABLE2;
      }
      getDebugTimeoutPreventionMode() {
        return this.platform.getDebugTimeoutPreventionMode?.() ?? "local_only";
      }
      async loadSystemCertificates() {
        return this.platform.loadSystemCertificates?.();
      }
      isLocalMode() {
        return this.platform.isLocalMode?.() ?? false;
      }
      isDevelopment() {
        return this.platform.isDevelopment?.() ?? false;
      }
      metricsIncrement(stat25) {
        this.platform.metricsIncrement?.(stat25);
      }
      writePrivacyLog(level, payload) {
        this.platform.writePrivacyLog?.(level, payload);
      }
      logStructured(entry) {
        this.platform.logStructured?.(entry);
      }
    };
  }
});
async function createAgentHostBackendClients(network, deps = {}) {
  if (network.kind === "external") {
    const transport = network.agentTransport;
    return {
      agentClient: new AgentConnectClient({
        run: (ctx, request3, runOptions) => transport.run(ctx, request3, runOptions)
      }, network.agentBackendUrl),
      dispose: () => {}
    };
  }
  const runtime = await createBuiltinNetworkRuntime(network);
  const networkClients = deps.createNetworkAgentClient !== void 0 ? await deps.createNetworkAgentClient(runtime) : await createNetworkAgentClient(runtime, {
    wrapAgentTransport: network.wrapAgentTransport,
    wrapInferenceTransport: network.wrapInferenceTransport
  });
  if (networkClients.transport !== void 0 && network.onConnectTransportReady !== void 0) {
    network.onConnectTransportReady(networkClients.transport);
  }
  return {
    agentClient: networkClients.client,
    managedInferenceClient: networkClients.managedInferenceClient,
    managedAgentToolsClient: networkClients.managedAgentToolsClient,
    managedAgentServiceClient: networkClients.managedAgentServiceClient,
    inferenceTransport: networkClients.inferenceTransport,
    privateInferenceBackend: networkClients.privateInferenceBackend,
    backgroundComposerClientProvider: networkClients.backgroundComposerClientProvider,
    runtimeCapabilities: runtime,
    dispose: () => networkClients.dispose()
  };
}
async function createBuiltinNetworkRuntime(network) {
  const runtimeArgs = {
    credentialManager: network.credentialManager,
    backendUrl: network.backendUrl,
    agentBackendUrl: network.agentBackendUrl,
    clientIdentity: network.clientIdentity,
    enabledFeatureGates: network.enabledFeatureGates
  };
  const runtime = network.createNetworkHost?.(runtimeArgs) ?? createPlatformAgentHostNetworkHost(createHeadlessAgentHostNetworkPlatform(runtimeArgs), {
    clientIdentity: runtimeArgs.clientIdentity
  });
  await runtime.initialize();
  return runtime;
}
var init_backend_clients = __esm({
  "../agent-host/dist/agentAdapter/backend/backend-clients.js"() {
    "use strict";

    init_dist9();
    init_agent_transport2();
    init_headless_network_platform();
    init_platform_network_host();
  }
});
function isLocalLoopEnrollmentDenial(error3) {
  const seen = new Set();
  let current = error3;
  while (current instanceof Error && !seen.has(current)) {
    seen.add(current);
    if (current instanceof AgentError) {
      const info2 = current.displayInfo;
      if (info2?.connectCode === Code.PermissionDenied && info2.detail === RUN_INFERENCE_NOT_ENROLLED_MESSAGE) {
        return true;
      }
    } else if (current instanceof ConnectError && current.code === Code.PermissionDenied && current.rawMessage === RUN_INFERENCE_NOT_ENROLLED_MESSAGE) {
      return true;
    }
    current = current.cause;
  }
  return false;
}
var RUN_INFERENCE_NOT_ENROLLED_MESSAGE, LocalLoopEnrollmentLatch, LocalLoopDeniedMidTurnError;
var init_local_loop_enrollment_denial = __esm({
  "../agent-host/dist/agentAdapter/shared/local-loop-enrollment-denial.js"() {
    "use strict";

    init_dist9();
    init_esm3();
    RUN_INFERENCE_NOT_ENROLLED_MESSAGE = "InferenceService.RunInference is not enabled for this account";
    LocalLoopEnrollmentLatch = class {
      constructor() {
        this.latched = false;
        this.denials = 0;
        this.gateReadOff = false;
      }
      recordDenial() {
        if (this.latched) {
          return;
        }
        this.latched = true;
        this.denials += 1;
        this.gateReadOff = false;
      }
      observeGate(gateOn) {
        if (!this.latched) {
          return false;
        }
        if (!gateOn) {
          this.gateReadOff = true;
        } else if (this.gateReadOff && this.denials === 1) {
          this.latched = false;
        }
        return this.latched;
      }
    };
    LocalLoopDeniedMidTurnError = class extends NonRetriableError {
      constructor(cause) {
        super("The local agent loop was turned off for this account during the turn", {
          cause,
          displayInfo: {
            title: "Local agent loop turned off",
            detail: "The local agent loop was turned off for your account while this turn was running. Resume to continue on the backend loop.",
            isRetryable: true
          }
        });
      }
    };
  }
});
function withLocalLoopAttemptSpanAttributes(ctx, attempt) {
  return ctx.with(INHERITABLE_SPAN_ATTRIBUTES_KEY, {
    ...ctx.get(INHERITABLE_SPAN_ATTRIBUTES_KEY),
    requestId: attempt.attemptRequestId,
    reqId: attempt.attemptRequestId,
    "composer.id": attempt.composerId,
    "agent_host.local_loop": true
  });
}
function withLocalLoopAttemptLabels(ctx, metricTags2) {
  const logged = withLogAttributes(ctx, {
    loop: LOCAL_LOOP
  });
  return logged.with(metricsKey, createLabelMiddleware({
    backend: logged.get(metricsKey),
    labels: {
      loop: LOCAL_LOOP,
      ...metricTags2
    }
  }));
}
function withLocalLoopModelLabels(ctx, metricLabels) {
  if (metricLabels === void 0 || Object.keys(metricLabels).length === 0) {
    return ctx;
  }
  return ctx.with(metricsKey, createLabelMiddleware({
    backend: ctx.get(metricsKey),
    labels: {
      ...metricLabels
    }
  }));
}
function withoutLocalLoopRunFailureSink(ctx) {
  return ctx.with(localLoopRunFailureSinkKey, BOOK_AT_ONCE2);
}
function observeTurnTransportMode(options2) {
  let transportMode = TRANSPORT_MODE_UNKNOWN;
  const {
    onHeader
  } = options2.runOptions;
  return {
    options: {
      ...options2,
      runOptions: {
        ...options2.runOptions,
        onHeader: headers => {
          const mode = headers.get(AGENT_TRANSPORT_MODE_RESPONSE_HEADER);
          if (mode !== null && mode !== "") {
            transportMode = mode;
          }
          onHeader?.(headers);
        }
      }
    },
    transportMode: () => transportMode
  };
}
function withLocalLoopTurnMetrics(adapter, metrics, servingTags) {
  if (metrics === void 0) {
    return adapter;
  }
  return {
    run: async options2 => {
      const startedAt = performance.now();
      let failed = false;
      const observed = observeTurnTransportMode(options2);
      try {
        await adapter.run(observed.options);
      } catch (error3) {
        failed = true;
        throw error3;
      } finally {
        const durationMs2 = performance.now() - startedAt;
        const turnTags = {
          ...servingTags,
          issubagent: isHostedSubagentChildRun(options2.runOptions) ? "true" : "false",
          outcome: turnOutcome(options2, failed),
          transport_mode: observed.transportMode()
        };
        emit(LOCAL_LOOP_TURN_RESULT_METRIC, () => metrics.increment?.({
          stat: LOCAL_LOOP_TURN_RESULT_METRIC,
          value: 1,
          tags: turnTags
        }));
        emit(LOCAL_LOOP_TURN_DURATION_METRIC, () => metrics.distribution({
          stat: LOCAL_LOOP_TURN_DURATION_METRIC,
          value: durationMs2,
          tags: turnTags
        }));
      }
    },
    dispose: () => adapter.dispose()
  };
}
function turnOutcome(options2, failed) {
  if (options2.ctx.canceled || options2.conversationActionManager.abortRequested) {
    return "aborted";
  }
  return failed ? "error" : "success";
}
function emit(stat25, record3) {
  try {
    record3();
  } catch (error3) {
    console.warn(`${stat25} not emitted`, error3 instanceof Error ? error3.name : typeof error3);
  }
}
function isFirstTokenUpdate(update) {
  const updateCase = update.message.case;
  if (updateCase === void 0 || !FIRST_TOKEN_INTERACTION_CASES.has(updateCase)) {
    return false;
  }
  if (update.message.case === "textDelta") {
    const delta = update.message.value;
    return !delta.isServerNotice && delta.text.length > 0;
  }
  return true;
}
function createLocalLoopTtftBreakdownEmitter(options2) {
  const {
    onTtftBreakdown
  } = options2;
  if (onTtftBreakdown === void 0) {
    return {
      beginAttempt: () => {},
      markRunStreamStart: () => {},
      markFirstInvocationStart: () => {},
      wrapListener: listener => listener
    };
  }
  const now2 = options2.now ?? (() => performance.now());
  let anchors;
  let emitted = false;
  const maybeEmit = update => {
    const attemptAnchors = anchors;
    const runStreamStartedAt = attemptAnchors?.runStreamStartedAt;
    if (emitted || attemptAnchors === void 0 || runStreamStartedAt === void 0) {
      return;
    }
    if (!isFirstTokenUpdate(update)) {
      return;
    }
    emitted = true;
    const firstTokenAt = now2();
    const {
      firstInvocationStartedAt
    } = attemptAnchors;
    const providerLeg = firstInvocationStartedAt === void 0 ? {
      providerTtftMs: firstTokenAt - runStreamStartedAt
    } : {
      providerTtftMs: firstTokenAt - firstInvocationStartedAt,
      clientPrepMs: firstInvocationStartedAt - runStreamStartedAt
    };
    try {
      onTtftBreakdown({
        serverFirstTokenMs: firstTokenAt - attemptAnchors.startedAt,
        preStreamSetupMs: runStreamStartedAt - attemptAnchors.startedAt,
        waitForFirstEventMs: 0,
        ...providerLeg,
        slowPoolWaitMs: 0,
        clock: "client"
      }, attemptAnchors.attempt);
    } catch (error3) {
      logger120.warn(options2.ctx, "onTtftBreakdown callback failed", {
        requestId: options2.requestId,
        error: error3 instanceof Error ? error3.stack ?? error3.message : String(error3)
      });
    }
  };
  return {
    beginAttempt: attempt => {
      anchors = {
        attempt,
        startedAt: now2()
      };
    },
    markRunStreamStart: () => {
      if (anchors !== void 0 && anchors.runStreamStartedAt === void 0) {
        anchors.runStreamStartedAt = now2();
      }
    },
    markFirstInvocationStart: () => {
      if (anchors !== void 0 && anchors.runStreamStartedAt !== void 0 && anchors.firstInvocationStartedAt === void 0) {
        anchors.firstInvocationStartedAt = now2();
      }
    },
    wrapListener: listener => {
      const {
        enqueuePostTurnEndedWork,
        flushPostTurnEndedWork: flushPostTurnEndedWork2
      } = listener;
      return {
        sendUpdate: (ctx, update) => {
          maybeEmit(update);
          return listener.sendUpdate(ctx, update);
        },
        query: (ctx, query) => listener.query(ctx, query),
        enqueuePostTurnEndedWork: enqueuePostTurnEndedWork === void 0 ? void 0 : work => enqueuePostTurnEndedWork.call(listener, work),
        flushPostTurnEndedWork: flushPostTurnEndedWork2 === void 0 ? void 0 : ctx => flushPostTurnEndedWork2.call(listener, ctx)
      };
    }
  };
}
function traceparentHeaders(ctx) {
  try {
    const spanContext = getSpanContextData(ctx);
    if (spanContext === void 0) {
      return {};
    }
    const traceparent = `00-${spanContext.traceId}-${spanContext.spanId}-${spanContext.traceFlags.toString(16).padStart(2, "0")}`;
    return {
      traceparent,
      "backend-traceparent": traceparent
    };
  } catch {
    return {};
  }
}
var __classPrivateFieldGet3, __classPrivateFieldSet2, _LocalLoopTurnFailureHold_held, logger120, LOCAL_LOOP, BOOK_AT_ONCE2, localLoopRunFailureSinkKey, LocalLoopTurnFailureHold, TRANSPORT_MODE_UNKNOWN, LOCAL_LOOP_TURN_RESULT_METRIC, LOCAL_LOOP_TURN_DURATION_METRIC, FIRST_TOKEN_INTERACTION_CASES;
var init_local_loop_turn_telemetry = __esm({
  "../agent-host/dist/agentAdapter/local/local-loop-turn-telemetry.js"() {
    "use strict";

    init_dist2();
    init_dist();
    init_dist4();
    init_local_loop_turn_router();
    __classPrivateFieldGet3 = function (receiver, state, kind, f2) {
      if (kind === "a" && !f2) throw new TypeError("Private accessor was defined without a getter");
      if (typeof state === "function" ? receiver !== state || !f2 : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return kind === "m" ? f2 : kind === "a" ? f2.call(receiver) : f2 ? f2.value : state.get(receiver);
    };
    __classPrivateFieldSet2 = function (receiver, state, value, kind, f2) {
      if (kind === "m") throw new TypeError("Private method is not writable");
      if (kind === "a" && !f2) throw new TypeError("Private accessor was defined without a setter");
      if (typeof state === "function" ? receiver !== state || !f2 : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return kind === "a" ? f2.call(receiver, value) : f2 ? f2.value = value : state.set(receiver, value), value;
    };
    logger120 = createLogger("@anysphere/agent-host:local-loop-turn-telemetry");
    LOCAL_LOOP = "local_loop";
    BOOK_AT_ONCE2 = {
      book: emit2 => emit2()
    };
    localLoopRunFailureSinkKey = createKey(Symbol("localLoopRunFailureSink"), BOOK_AT_ONCE2);
    LocalLoopTurnFailureHold = class {
      constructor(runSink = BOOK_AT_ONCE2) {
        this.runSink = runSink;
        _LocalLoopTurnFailureHold_held.set(this, []);
        this.sink = {
          book: emit2 => {
            __classPrivateFieldGet3(this, _LocalLoopTurnFailureHold_held, "f").push(emit2);
          }
        };
      }
      dropHeld() {
        __classPrivateFieldSet2(this, _LocalLoopTurnFailureHold_held, [], "f");
      }
      flushHeld(ctx) {
        const pending = __classPrivateFieldGet3(this, _LocalLoopTurnFailureHold_held, "f");
        __classPrivateFieldSet2(this, _LocalLoopTurnFailureHold_held, [], "f");
        for (const emit2 of pending) {
          this.runSink.book(() => {
            try {
              emit2();
            } catch (error3) {
              logger120.warn(ctx, "Held turn teardown telemetry failed", {
                error: error3 instanceof Error ? error3.stack ?? error3.message : String(error3)
              });
            }
          });
        }
      }
    };
    _LocalLoopTurnFailureHold_held = new WeakMap();
    TRANSPORT_MODE_UNKNOWN = "unknown";
    LOCAL_LOOP_TURN_RESULT_METRIC = "agent_host.local_loop.turn.result";
    LOCAL_LOOP_TURN_DURATION_METRIC = "agent_host.local_loop.turn.duration_ms";
    FIRST_TOKEN_INTERACTION_CASES = new Set(["textDelta", "thinkingDelta", "partialToolCall", "toolCallStarted", "toolCallDelta"]);
  }
});
function flushFailureReason(error3) {
  if (error3 instanceof ConnectError) {
    return Code[error3.code] ?? "Unknown";
  }
  if (error3 instanceof Error) {
    return error3.name === "" ? "Error" : error3.name;
  }
  return "Unknown";
}
function partition(namespace, identity) {
  return `${PREFIX}${namespace}/${encodeURIComponent(identity.authId)}/${encodeURIComponent(identity.backendUrl)}/`;
}
function recordKey2(identity, record3) {
  const prefix = `${partition("pending", identity)}${encodeURIComponent(record3.value.usageUuid)}/`;
  return record3.kind === "invocation" ? `${prefix}${encodeURIComponent(record3.value.invocationId)}` : `${prefix}${TURN_SEGMENT}`;
}
function decodeRecord(key, json2) {
  return key.endsWith(`/${TURN_SEGMENT}`) ? {
    kind: "turn",
    value: PrivateInferenceTurnOutcome.fromJsonString(json2, {
      ignoreUnknownFields: true
    })
  } : {
    kind: "invocation",
    value: PrivateInferenceInvocationUsage.fromJsonString(json2, {
      ignoreUnknownFields: true
    })
  };
}
function toRequest(batch) {
  const request3 = new ReportPrivateInferenceUsageRequest();
  for (const {
    record: record3
  } of batch) {
    if (record3.kind === "invocation") {
      request3.invocations.push(record3.value);
    } else {
      request3.turns.push(record3.value);
    }
  }
  return request3;
}
function recordBytes(record3) {
  return toRequest([{
    key: "",
    json: "",
    record: record3
  }]).toBinary().byteLength;
}
function runUntilCanceled(ctx, operation) {
  if (ctx.canceled) {
    return Promise.reject(ctx.reason);
  }
  return new Promise((resolve31, reject2) => {
    const onAbort = () => reject2(ctx.reason);
    ctx.signal.addEventListener("abort", onAbort, {
      once: true
    });
    try {
      void operation().then(resolve31, reject2).finally(() => ctx.signal.removeEventListener("abort", onAbort));
    } catch (error3) {
      ctx.signal.removeEventListener("abort", onAbort);
      reject2(error3);
    }
  });
}
var import_node_crypto51, PRIVATE_INFERENCE_USAGE_FLUSH_METRIC, PREFIX, BATCH_SIZE, BATCH_BYTES, LEASE_MS, REQUEST_MS, POLL_MS, RETRY_MS, MAX_RETRY_MS, coordinationSchema, TURN_SEGMENT, PrivateInferenceUsageOutbox;