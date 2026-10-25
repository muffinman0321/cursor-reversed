async function* serveRun(services, requests, context2) {
  const iterator = requests[Symbol.asyncIterator]();
  const first = await iterator.next();
  if (first.done || first.value.message.case !== "runRequest") {
    throw new ConnectError("agent harness: the first message must be a runRequest", Code.InvalidArgument);
  }
  const runRequest = first.value.message.value;
  if (runRequest.conversationState === void 0) {
    throw new ConnectError("agent harness: runRequest carries no conversation state", Code.InvalidArgument);
  }
  if (runRequest.action === void 0) {
    throw new ConnectError("agent harness: runRequest carries no action", Code.InvalidArgument);
  }
  const conversationState = runRequest.conversationState;
  const seam = takeSeamRunOptions(runRequest, context2.requestHeader);
  const action = runRequest.action;
  const privacyMode = services.getPrivacyMode();
  const log5 = services.log;
  const runOptionsFromSeam = runOptionsFromRequest(runRequest, context2.requestHeader, seam);
  let pendingTtftBreakdown;
  const runOptions = {
    ...runOptionsFromSeam,
    onTtftBreakdown: (breakdown, attempt) => {
      pendingTtftBreakdown ??= breakdown;
      runOptionsFromSeam.onTtftBreakdown?.(breakdown, attempt);
    }
  };
  const runId = runOptions.generationUUID ?? "?";
  const out = new DrainingWritable();
  const execStream = createWritableIterable();
  const kvStream = createWritableIterable();
  const [ctx, cancelCtx] = withHostTurnFailureHold(withInProcessCallerSpan(services.context, context2.requestHeader), services, context2.requestHeader).withCancel();
  const listener = new StreamInteractionListener(new MapWritable(out, message => {
    const ttftBreakdown = message instanceof InteractionQuery || pendingTtftBreakdown === void 0 ? void 0 : wireTtftBreakdown(pendingTtftBreakdown);
    if (ttftBreakdown !== void 0) {
      pendingTtftBreakdown = void 0;
    }
    return new AgentServerMessage({
      message: message instanceof InteractionQuery ? {
        case: "interactionQuery",
        value: message
      } : {
        case: "interactionUpdate",
        value: message
      },
      ...(ttftBreakdown === void 0 ? {} : {
        ttftBreakdown
      })
    });
  }), log5);
  const redactedExecManager = new SimpleExecManager(ctx, new MapWritable(out, message => new AgentServerMessage({
    message: isRedactedExecServerMessage(message) ? {
      case: "execServerMessage",
      value: fromRedactedExecServerMessage(message, PrivacyCapability.UNSAFE_ALWAYS_ALLOWED)
    } : {
      case: "execServerControlMessage",
      value: fromRedactedExecServerControlMessage(message, PrivacyCapability.UNSAFE_ALWAYS_ALLOWED)
    }
  })), execStream);
  const resources = asListable(new RemoteResourceAccessor(new RedactedToPlainExecManagerAdapter(redactedExecManager, privacyMode)));
  const blobStore = new RemoteKvManager(ctx, new MapWritable(out, message => new AgentServerMessage({
    message: {
      case: "kvServerMessage",
      value: fromRedactedKvServerMessage(message, PrivacyCapability.UNSAFE_ALWAYS_ALLOWED)
    }
  })), kvStream);
  const conversationActionManager = new ControlledConversationActionManager();
  let latestCheckpoint;
  let failedAttemptDrain;
  const checkpointHandler = {
    handleCheckpoint: async (_ctx, checkpoint) => {
      if (failedAttemptDrain !== void 0) {
        return;
      }
      latestCheckpoint = checkpoint;
      await out.write(new AgentServerMessage({
        message: {
          case: "conversationCheckpointUpdate",
          value: checkpoint
        }
      }));
    },
    getLatestCheckpoint: () => latestCheckpoint
  };
  const dropped = Promise.withResolvers();
  let loopSettled = false;
  const cancelDrainMs = services.cancelDrainMs ?? HOST_CANCEL_DRAIN_MS;
  const clock = services.clock ?? realHarnessClock;
  let cancelDrainArmed;
  const onAbort = () => {
    failedAttemptDrain?.resolve();
    conversationActionManager.abort("agent harness: host aborted the call");
    cancelCtx();
    out.close();
    if (loopSettled) {
      return;
    }
    cancelDrainArmed = clock.schedule(cancelDrainMs, () => {
      if (loopSettled) {
        return;
      }
      log5(`run ${runId}: host cancelled the call and the loop is still running after ${cancelDrainMs}ms; dropping the invocation (the loop's own state stays resident until it settles)`);
      listener.close();
      dropped.resolve({
        ok: false,
        error: new ConnectError(`agent harness: host cancelled the call; the loop did not stop within ${cancelDrainMs}ms and the invocation was dropped`, Code.Canceled)
      });
    });
  };
  if (context2.signal.aborted) {
    onAbort();
  } else {
    context2.signal.addEventListener("abort", onAbort, {
      once: true
    });
  }
  const pump = (async () => {
    try {
      for (;;) {
        const next = await iterator.next();
        if (next.done) {
          break;
        }
        const message = next.value.message;
        switch (message.case) {
          case "execClientMessage":
            await execStream.write(toRedactedExecClientMessage(message.value, privacyMode));
            break;
          case "execClientControlMessage":
            await execStream.write(toRedactedExecClientControlMessage(message.value, privacyMode));
            break;
          case "kvClientMessage":
            await kvStream.write(toRedactedKvClientMessage(message.value, privacyMode));
            break;
          case "interactionResponse":
            listener.handleResponse(message.value);
            break;
          case "conversationAction":
            await conversationActionManager.submitConversationAction(message.value);
            break;
          case "runRequest":
            log5("second runRequest on one stream ignored");
            break;
          case "clientHeartbeat":
          case "prewarmRequest":
          case void 0:
            break;
        }
      }
    } catch (error3) {
      if (!(error3 instanceof WriteIterableClosedError)) {
        log5(`request stream failed: ${errorMessage(error3)}`);
      }
    } finally {
      execStream.close();
      kvStream.close();
      listener.close();
    }
  })();
  const heartbeat = repeatAfterSettle(clock, HEARTBEAT_INTERVAL_MS, () => out.write(heartbeatFrame()));
  const run = services.agentClient.run(ctx, conversationState, action, runRequest.modelDetails, listener, resources, blobStore, conversationActionManager, checkpointHandler, mcpToolsFromRequest(runRequest), runOptions).then(async () => {
    await listener.flushPostTurnEndedWork(ctx);
  }).then(() => ({
    ok: true
  }), async error3 => {
    if (error3 instanceof AgentError && isHostRetryable(error3) && !context2.signal.aborted) {
      const drain = Promise.withResolvers();
      failedAttemptDrain = drain;
      const deadline = clock.schedule(FAILED_ATTEMPT_DRAIN_MS, drain.resolve);
      await drain.promise;
      deadline.dispose();
    }
    return {
      ok: false,
      error: error3
    };
  }).finally(() => {
    loopSettled = true;
    cancelDrainArmed?.dispose();
    heartbeat.dispose();
    out.closeWhenRead();
  });
  try {
    yield heartbeatFrame();
    for await (const frame of out) {
      yield frame;
    }
    const outcome = await Promise.race([dropped.promise, run]);
    if (!outcome.ok) {
      throw outcome.error;
    }
  } catch (error3) {
    throw context2.signal.aborted ? toConnectError3(error3) : toRelayedError(error3);
  } finally {
    out.close();
    heartbeat.dispose();
    cancelDrainArmed?.dispose();
    context2.signal.removeEventListener("abort", onAbort);
    cancelCtx();
    conversationActionManager.dispose();
    void iterator.return?.().catch(error3 => {
      log5(`request stream release failed: ${errorMessage(error3)}`);
    });
    execStream.close();
    kvStream.close();
    void pump;
  }
}
var HEARTBEAT_INTERVAL_MS, HOST_CANCEL_DRAIN_MS, FAILED_ATTEMPT_DRAIN_MS;
var init_serve_run = __esm({
  "../agent-host/dist/harness-generation/serve-run.js"() {
    "use strict";

    init_dist33();
    init_dist9();
    init_dist7();
    init_dist8();
    init_server4();
    init_server5();
    init_dist34();
    init_agent_pb();
    init_agent_service_pb();
    init_utils_pb2();
    init_agent_v1();
    init_type_guards();
    init_dist12();
    init_dist3();
    init_esm3();
    init_local_loop_agent_client();
    init_local_loop_turn_telemetry();
    init_api_constants();
    init_clock();
    init_connect_code_prefix();
    init_error_message();
    init_json_object();
    init_seam_run_options();
    init_draining_writable();
    init_stream_interaction_listener();
    HEARTBEAT_INTERVAL_MS = 5e3;
    HOST_CANCEL_DRAIN_MS = 5e3;
    FAILED_ATTEMPT_DRAIN_MS = 50;
  }
});
var entry_exports = {};
__export(entry_exports, {
  CAPABILITIES: () => CAPABILITIES,
  HARNESS_INTERFACE_REVISION: () => HARNESS_INTERFACE_REVISION,
  activate: () => activate,
  createManagedToolClient: () => createManagedAgentToolsClient,
  deactivate: () => destroyWorkerPools,
  generationContext: () => generationContext,
  hostLoggerBackend: () => hostLoggerBackend,
  hostMetricsBackend: () => hostMetricsBackend
});
function hostLoggerBackend(log5) {
  return {
    log: (_ctx, entry) => {
      const metadata = renderMetadata(entry.metadata);
      log5({
        level: entry.level,
        message: entry.message,
        ...(entry.logger === void 0 ? {} : {
          logger: entry.logger
        }),
        ...(metadata === void 0 ? {} : {
          metadata
        }),
        ...seamError(entry.error)
      });
    }
  };
}
function hostMetricsBackend(metrics) {
  const sample = (metric, value, labels) => ({
    stat: metric.name,
    value,
    ...(labels === void 0 ? {} : {
      tags: labels
    })
  });
  return {
    increment: (_ctx, metric, value, labels) => metrics.increment(sample(metric, value ?? 1, labels)),
    histogram: (_ctx, metric, value, labels) => metrics.distribution(sample(metric, value, labels)),
    gauge: (_ctx, metric, value, labels) => metrics.gauge(sample(metric, value, labels)),
    record: (_ctx, metric, value, labels) => metrics.gauge(sample(metric, value, labels))
  };
}
function generationContext(logger157, hostServices) {
  const {
    metrics,
    spanAttributes
  } = hostServices;
  let context2 = createContext().with(loggerKey, logger157);
  if (metrics !== void 0) {
    context2 = context2.with(metricsKey, hostMetricsBackend(metrics));
  }
  if (spanAttributes !== void 0) {
    context2 = context2.with(INHERITABLE_SPAN_ATTRIBUTES_KEY, {
      ...spanAttributes
    });
  }
  return context2;
}
function seamError(error3) {
  if (error3 === void 0) {
    return {};
  }
  return error3 instanceof Error ? {
    error: renderError(error3),
    errorName: error3.name,
    errorMessage: error3.message
  } : {
    error: renderError(error3)
  };
}
function renderError(error3) {
  if (error3 instanceof Error) {
    return error3.stack ?? error3.message;
  }
  return String(error3);
}
function renderMetadata(metadata) {
  if (metadata === void 0 || Object.keys(metadata).length === 0) {
    return void 0;
  }
  try {
    return JSON.stringify(metadata, (_key, value) => typeof value === "bigint" ? value.toString() : value);
  } catch (error3) {
    return `<unrenderable metadata: ${renderError(error3)}>`;
  }
}
function activate(context2) {
  const {
    module: build2,
    telemetry
  } = context2;
  const log5 = message => telemetry.log({
    level: "info",
    message: `gen ${build2.generation.slice(0, 12)} (${build2.label}): ${message}`
  });
  const logger157 = hostLoggerBackend(telemetry.log);
  if (build2.source !== "static") {
    setDefaultLoggerBackend(logger157);
  }
  const backendTransport = wrapBackendTransport(context2.backendTransport, log5, ConnectError, method => telemetry.increment({
    stat: BACKEND_RESPONSE_REDECODED_METRIC,
    value: 1,
    tags: {
      method
    }
  }));
  const agentClient = createManagedLocalAgentClient({
    inferenceClient: createClient(InferenceService, backendTransport),
    agentToolsClient: createManagedAgentToolsClient(backendTransport),
    conversationBlobClient: createClient(AgentService, backendTransport),
    getPrivacyModeEnum: () => context2.privacyMode,
    retryLogging: "delegated",
    metricTags: {},
    agentModule: runInferenceAgentModule(build2, hostModuleChannel({
      spanAttributes: telemetry.tags
    }))
  });
  const {
    holdTurnFailure
  } = telemetry;
  const services = {
    agentClient,
    getPrivacyMode: () => parseAgentHostPrivacyMode(context2.privacyMode) ?? PrivacyMode.NO_STORAGE,
    log: log5,
    context: generationContext(logger157, {
      metrics: telemetry,
      spanAttributes: telemetry.tags
    }),
    ...(typeof holdTurnFailure === "function" ? {
      holdTurnFailure: holdTurnFailure.bind(telemetry)
    } : {})
  };
  const router = createConnectRouter({
    connect: true,
    grpc: false,
    grpcWeb: false,
    readMaxBytes: MAX_SEAM_FRAME_BYTES,
    writeMaxBytes: MAX_SEAM_FRAME_BYTES
  });
  router.service(AgentService, {
    run: (requests, context3) => serveRun(services, requests, context3)
  });
  const handle = createUniversalHandlerClient(router.handlers);
  let transportDisposed = false;
  const call = request3 => {
    if (transportDisposed) {
      return Promise.reject(new Error("agent harness: transport is disposed"));
    }
    return handle(request3);
  };
  log5(`transport created (${CAPABILITIES.join(", ")})`);
  return {
    transport: {
      call,
      dispose() {
        transportDisposed = true;
      }
    }
  };
}
var CAPABILITIES;
var init_entry = __esm({
  "../agent-host/dist/harness-generation/entry.js"() {
    "use strict";

    init_dist();
    init_dist4();
    init_agent_service_connect();
    init_inference_connect();
    init_privacy_mode_pb();
    init_esm3();
    init_protocol();
    init_managed_local_agent_client();
    init_privacy_mode2();
    init_run_inference_agent_module();
    init_managed_agent_tools_client();
    init_api_constants();
    init_seam_frame_bytes();
    init_backend_transport();
    init_serve_run();
    init_dist33();
    CAPABILITIES = [HARNESS_CAPABILITIES.managedLocalRun, HARNESS_CAPABILITIES.seamRunOptions];
  }
});
function boundValidateOnlyPollInterval(value) {
  if (typeof value !== "number" || !Number.isFinite(value) || value <= 0) {
    return VALIDATE_ONLY_POLL_INTERVAL_MS;
  }
  const {
    min,
    max
  } = VALIDATE_ONLY_POLL_INTERVAL_BOUNDS_MS;
  return Math.min(max, Math.max(min, Math.floor(value)));
}
function startHarnessValidationSidecar(options2) {
  const {
    loader: loader2,
    log: log5
  } = options2;
  const clock = options2.clock ?? realHarnessClock;
  const now2 = () => performance.now();
  const interval = boundValidateOnlyPollInterval(options2.pollIntervalMs);
  const {
    increment,
    distribution
  } = failSafeMetrics(options2.metrics, log5);
  const polled = when => when === "turn" ? "poll" : when;
  const stopCounting = [loader2.onDidLoad(({
    module: module2,
    channel,
    sequence,
    verdict,
    reason,
    when
  }) => increment(MODULE_LOAD_METRIC, {
    verdict,
    reason,
    when: polled(when),
    ...moduleTags(module2, channel, sequence, "validate_only")
  })), loader2.onDidServe(({
    module: module2,
    channel,
    sequence,
    cause,
    when,
    refused
  }) => increment(MODULE_SERVE_METRIC, {
    cause,
    when: polled(when),
    ...(refused === void 0 ? {} : {
      verdict: refused.verdict,
      reason: refused.reason
    }),
    ...moduleTags(module2, channel, sequence, "validate_only")
  })), loader2.onDidLoseHost(({
    generation,
    phase,
    channel,
    sequence
  }) => increment(MODULE_HOST_LOST_METRIC, {
    phase,
    ...moduleTags({
      generation,
      source: "installed"
    }, channel, sequence)
  })), loader2.onDidRevert(({
    module: module2,
    channel,
    sequence,
    trigger,
    fallback: fallback3
  }) => {
    log5(`${module2.label} (${module2.generation.slice(0, 12)}) ${trigger === "crash_loop" ? "kept killing extension hosts" : "was reverted by another window"}; the loader holds ${describeHarness(fallback3)}`);
    increment(MODULE_REVERT_METRIC, {
      error_class: trigger === "crash_loop" ? "host_lost" : "none",
      trigger,
      late_faults: "0",
      ...moduleTags(module2, channel, sequence)
    });
  }), loader2.onDidFailToWrite(({
    file,
    code,
    channel
  }) => increment(MODULE_WRITE_FAILED_METRIC, {
    file,
    code,
    module_channel: channel ?? "unknown",
    module_mode: "validate_only"
  }))];
  let held;
  let timer2;
  let disposed = false;
  const letGo = previous => {
    try {
      previous.transport?.dispose();
    } catch (error3) {
      log5(`transport dispose failed: ${errorMessage(error3)}`);
    }
    if (loader2.current().harness !== previous.active.harness) {
      loader2.release(previous.active);
    }
  };
  const poll = () => {
    const started = now2();
    const result = loader2.poll();
    const {
      active
    } = result;
    if (result.rejected !== void 0) {
      log5(`pinned generation ${result.rejected.generation.slice(0, 12)} rejected (${result.rejected.reason}); the loader holds ${describeHarness(active.info)}`);
    }
    if (held?.active.harness === active.harness) {
      return;
    }
    const previous = held;
    if (previous !== void 0) {
      letGo(previous);
    }
    const tags = moduleTags(active.info, active.channel, active.sequence, "validate_only");
    let transport;
    let composed = "ok";
    if (active.info.source === "installed") {
      loader2.turnStarted(active.info);
      try {
        transport = active.harness.createTransport(lendHostServices(active, {
          backendTransport: noTransport,
          getPrivacyModeEnum: () => void 0,
          log: log5,
          metrics: options2.metrics,
          loopLogContext: options2.loopLogContext,
          turnFailureHolds: new ModuleTurnFailureHolds()
        }));
        log5(`validated ${describeHarness(active.info)}: loaded and activated, no turn runs here`);
      } catch (error3) {
        composed = "compose_failed";
        const reason = errorMessage(error3);
        log5(`activate failed on ${describeHarness(active.info)}: ${reason}`);
        increment(MODULE_FAULT_METRIC, {
          timing: "early",
          error_class: "compose",
          ...tags
        });
      } finally {
        loader2.turnSettled(active.info);
      }
    } else {
      log5(`the loader holds ${describeHarness(active.info)}; nothing installed to validate`);
    }
    held = {
      active,
      transport
    };
    const when = previous === void 0 ? "start" : "poll";
    let from2 = "none";
    if (previous !== void 0) {
      from2 = previous.active.info.source === "installed" ? "module" : "static";
    }
    distribution(MODULE_SWAP_METRIC, Math.round(now2() - started), {
      when,
      result: composed,
      from: from2,
      ...tags
    });
    const live = loader2.serving().length;
    distribution(MODULE_HEAP_METRIC, Math.round((0, import_node_v84.getHeapStatistics)().used_heap_size / 1024 / 1024), {
      live: live >= 3 ? "3+" : String(live),
      when,
      module_channel: tags.module_channel ?? "unknown",
      serving: tags.serving ?? "static",
      module_mode: "validate_only"
    });
  };
  const tick = () => {
    timer2 = void 0;
    try {
      poll();
    } catch (error3) {
      log5(`poll failed: ${errorMessage(error3)}`);
    }
    if (!disposed) {
      timer2 = clock.schedule(interval, tick);
    }
  };
  loader2.announce();
  timer2 = clock.schedule(VALIDATE_ONLY_FIRST_POLL_DELAY_MS, tick);
  return {
    poll: () => {
      if (disposed) {
        return;
      }
      timer2?.dispose();
      tick();
    },
    dispose: () => {
      if (disposed) {
        return;
      }
      disposed = true;
      timer2?.dispose();
      timer2 = void 0;
      for (const stop of stopCounting) {
        stop();
      }
      const previous = held;
      held = void 0;
      if (previous !== void 0) {
        letGo(previous);
      }
      loader2.retire("this host is going away");
    }
  };
}
var import_node_v84, VALIDATE_ONLY_POLL_INTERVAL_MS, VALIDATE_ONLY_POLL_INTERVAL_BOUNDS_MS, VALIDATE_ONLY_FIRST_POLL_DELAY_MS, noTransport;
var init_validate_only = __esm({
  "../agent-host/dist/harness-host/validate-only.js"() {
    "use strict";

    import_node_v84 = require("node:v8");
    init_clock();
    init_error_message();
    init_fail_safe_metrics();
    init_host_services();
    init_loader4();
    init_module_turn_failure_holds();
    init_routing_adapter();
    VALIDATE_ONLY_POLL_INTERVAL_MS = 5 * 6e4;
    VALIDATE_ONLY_POLL_INTERVAL_BOUNDS_MS = {
      min: 6e4,
      max: 24 * 60 * 6e4
    };
    VALIDATE_ONLY_FIRST_POLL_DELAY_MS = 3e4;
    noTransport = {
      unary: () => Promise.reject(new Error("validate-only agent harness: no turn runs here")),
      stream: () => Promise.reject(new Error("validate-only agent harness: no turn runs here"))
    };
  }
});
var local_loop_exports = {};
__export(local_loop_exports, {
  createAgentHost: () => createAgentHost3,
  createPrivateInferenceCreateAgentHost: () => createPrivateInferenceCreateAgentHost,
  validateAgentHarness: () => validateAgentHarness
});
function createManagedLocalFromBackend(attachAttemptContext, hostContinuesGoals) {
  return (backendClients, _host, servingTags) => {
    const inferenceClient = backendClients.managedInferenceClient;
    const agentToolsClient = backendClients.managedAgentToolsClient;
    if (inferenceClient === void 0 || agentToolsClient === void 0) {
      return void 0;
    }
    return createManagedLocalAgentClient({
      inferenceClient,
      getPrivacyModeEnum: () => backendClients.runtimeCapabilities?.getPrivacyModeEnum?.(),
      agentToolsClient,
      ...(backendClients.managedAgentServiceClient === void 0 ? {} : {
        conversationBlobClient: backendClients.managedAgentServiceClient
      }),
      attachAttemptContext,
      hostContinuesGoals,
      metricTags: servingTags,
      agentModule: runInferenceAgentModule(STATICALLY_LINKED_AGENT_MODULE_BUILD, servingTags.module_channel)
    });
  };
}
function composeAgentHarness(options2) {
  if (options2 === void 0) {
    return void 0;
  }
  const log5 = line => options2.log(`[agent-harness] ${line}`);
  return {
    log: log5,
    loopLogContext: options2.loopLogContext,
    ...(options2.onModuleReverted === void 0 ? {} : {
      onModuleReverted: options2.onModuleReverted
    }),
    loader: () => HarnessLoader.shared({
      ...options2,
      staticFloor: entry_exports,
      log: log5
    })
  };
}
function validateAgentHarness(options2) {
  const log5 = line => options2.log(`[agent-harness] ${line}`);
  const pollIntervalMs = options2.timing?.pollIntervalMs;
  return startHarnessValidationSidecar({
    loader: HarnessLoader.shared({
      ...options2,
      staticFloor: entry_exports,
      log: log5
    }),
    log: log5,
    ...(options2.metrics === void 0 ? {} : {
      metrics: options2.metrics
    }),
    loopLogContext: options2.loopLogContext,
    ...(typeof pollIntervalMs === "number" ? {
      pollIntervalMs
    } : {})
  });
}
function createPrivateInferenceCreateAgentHost(config2) {
  return markPrivateInferenceCreateAgentHost(options2 => createAgentHostWithManagedLocalFactory(options2, (backendClients, host) => createPrivateInferenceAgentClient({
    sessionProvider: config2.sessionProvider,
    catalog: config2.catalog,
    ...(config2.configErrorDetail === void 0 ? {} : {
      configErrorDetail: config2.configErrorDetail
    }),
    ...(config2.gatewayRetry === void 0 ? {} : {
      gatewayRetry: config2.gatewayRetry
    }),
    ...(config2.promptQualityCaptures === void 0 ? {} : {
      promptQualityCaptures: config2.promptQualityCaptures
    }),
    getPrivacyModeEnum: () => backendClients.runtimeCapabilities?.getPrivacyModeEnum?.(),
    attachAttemptContext: options2.attachLocalLoopAttemptContext,
    hostContinuesGoals: options2.surfaceOwnsBackgroundWakeups !== true,
    ...(backendClients.privateInferenceBackend === void 0 || host.privateInferenceUsage === void 0 ? {} : {
      usageAdmission: createPrivateInferenceUsageAdmission(backendClients.privateInferenceBackend, host.privateInferenceUsage)
    })
  }), void 0, {
    kind: "private-inference",
    privateInference: config2.routing
  }));
}
var createAgentHost3;
var init_local_loop = __esm({
  "../agent-host/dist/api/local-loop.js"() {
    "use strict";

    init_managed_local_agent_client();
    init_private_inference_agent_client();
    init_private_inference_usage_admission();
    init_run_inference_agent_module();
    init_agent_host_factory();
    init_entry();
    init_loader4();
    init_validate_only();
    init_private_inference_host_mark();
    createAgentHost3 = options2 => {
      const agentHarness = composeAgentHarness(options2.agentHarness);
      return createAgentHostWithManagedLocalFactory(options2, createManagedLocalFromBackend(options2.attachLocalLoopAttemptContext, options2.surfaceOwnsBackgroundWakeups !== true), void 0, {
        kind: "local-loop",
        ...(agentHarness === void 0 ? {} : {
          agentHarness
        })
      });
    };
  }
});
var stitch_exports = {};
__export(stitch_exports, {
  createStitchedAgentHost: () => createStitchedAgentHost,
  execWorkspacePathsFromCatalog: () => execWorkspacePathsFromCatalog,
  withForwardedLocalLoopGate: () => withForwardedLocalLoopGate,
  wrapHostRecomputeMcpRoots: () => wrapHostRecomputeMcpRoots,
  wrapHostWithSessionExecRegistry: () => wrapHostWithSessionExecRegistry
});
function execWorkspacePathsFromCatalog(catalogRoots, userHome) {
  return catalogRoots.length === 0 ? [userHome] : catalogRoots;
}
function sessionNetworkAllowlistInfo(args) {
  return buildNetworkAllowlistInfo(args.teamSettings, args.homeDir, args.repoPath);
}