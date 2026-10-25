function resolveAgentRetryPolicy(runOptions, attemptState, caps = AGENT_RETRY_CAPS) {
  return {
    serverCap: caps.serverCap,
    transportCap: runOptions.isRunningInTest === true ? Math.min(caps.transportCap, AGENT_RETRY_TRANSPORT_CAP_IN_TEST) : caps.transportCap,
    endless: attemptState.endlessRetries,
    retryAllInference: runOptions.retryAllInferenceErrors === true
  };
}
function transportFailureKindOf(error3, abort, context2) {
  if (abort.stalled) {
    return "stall";
  }
  if (abort.userStop) {
    return "other";
  }
  return classifyTransportFailureKind(error3, context2);
}
function retryTransport(transportFailureKind) {
  return {
    action: "retry",
    countAsServerError: false,
    countAsTransportError: true,
    transportFailureKind
  };
}
function retryServer(transportFailureKind) {
  return {
    action: "retry",
    countAsServerError: true,
    countAsTransportError: false,
    transportFailureKind
  };
}
function classifyForRetry(error3, policy, state) {
  const requestId = state.attemptRequestId;
  const endless = policy.endless === true;
  const retriesEnabled = state.retriesEnabled || endless;
  let classified = error3 instanceof AgentError ? error3 : classifyError(error3, {
    requestId
  });
  const ownedCancellation = classified instanceof CancelledError && (state.abortOrigin === "owner" || isBackendTypedCancellation(classified));
  const stalled = state.abortOrigin === "stall_detector" && !ownedCancellation && (classified instanceof CancelledError || classified instanceof RetriableError);
  const ownerStopRewrapped = state.abortOrigin === "owner" && classified instanceof RetriableError && isNonUserTransportCancel(classified);
  const transportFailureKind = transportFailureKindOf(error3, {
    stalled,
    userStop: ownedCancellation || ownerStopRewrapped
  }, {
    transportMode: state.attemptTransportMode
  });
  const throwDecision = (thrown, charged = {}) => ({
    action: "throw",
    error: thrown,
    ...charged,
    transportFailureKind
  });
  const underTransportPolicy = (atCap, whenRetriesDisabled) => {
    if (!retriesEnabled) {
      return throwDecision(whenRetriesDisabled(), {
        countAsTransportError: true
      });
    }
    if (!endless && state.transportErrorRetries >= policy.transportCap) {
      return throwDecision(atCap(), {
        countAsTransportError: true
      });
    }
    return retryTransport(transportFailureKind);
  };
  const exhaustion = () => ({
    cause: classified.cause,
    requestId,
    transportErrorRetries: state.transportErrorRetries,
    connectCode: classified.displayInfo?.connectCode
  });
  if (stalled) {
    if (retriesEnabled && state.stallRetryElapsedMs !== void 0 && state.stallRetryElapsedMs >= STALL_RETRY_BUDGET_MS) {
      return throwDecision(createConnectionStalledError(exhaustion()), {
        countAsTransportError: true
      });
    }
    const decision = underTransportPolicy(() => createConnectionStalledError(exhaustion()), () => createConnectionStalledError({
      ...exhaustion(),
      transportErrorRetries: void 0
    }));
    if (decision.action === "retry") {
      return {
        ...decision,
        stall: true
      };
    }
    return decision;
  }
  if (classified instanceof CancelledError && !ownedCancellation && isNonUserTransportCancel(classified)) {
    classified = new RetriableError(classified.message, {
      cause: classified.cause,
      requestId,
      displayInfo: classified.displayInfo,
      isTransport: true
    });
  }
  if (ownerStopRewrapped) {
    return throwDecision(new CancelledError(classified.message, {
      cause: classified.cause,
      requestId,
      displayInfo: classified.displayInfo
    }));
  }
  if (policy.retryAllInference === true && (classified instanceof ActionRequiredError || classified instanceof NonRetriableError) && shouldRetryInferenceRequestError(classified)) {
    if (!endless && state.serverErrorRetries >= policy.serverCap) {
      return throwDecision(classified);
    }
    return retryServer(transportFailureKind);
  }
  if (classified instanceof CancelledError || classified instanceof ActionRequiredError || classified instanceof NonRetriableError) {
    return throwDecision(classified);
  }
  if (classified instanceof RetriableError && (classified.isTransport === true || kindSpendsTransportBudget(transportFailureKind, classified) || state.abortOrigin !== "owner" && isNonUserTransportCancel(classified))) {
    return underTransportPolicy(() => createConnectionFailedError(exhaustion()), () => classified);
  }
  if (!retriesEnabled) {
    return throwDecision(classified);
  }
  if (!endless && state.serverErrorRetries >= policy.serverCap) {
    return throwDecision(createServerFailedError({
      classified,
      requestId,
      serverErrorRetries: state.serverErrorRetries
    }));
  }
  return retryServer(transportFailureKind);
}
var AGENT_RETRY_CAPS, AGENT_RETRY_TRANSPORT_CAP_IN_TEST, STALL_RETRY_BUDGET_MS, RETRY_BUDGET_BY_KIND;
var init_retry_policy = __esm({
  "../agent-client/dist/retry-policy.js"() {
    "use strict";

    init_errors2();
    init_transport_failure_kind();
    AGENT_RETRY_CAPS = {
      serverCap: 3,
      transportCap: 10
    };
    AGENT_RETRY_TRANSPORT_CAP_IN_TEST = 2;
    STALL_RETRY_BUDGET_MS = 3 * 60 * 1e3;
    RETRY_BUDGET_BY_KIND = {
      alpn_failure: "server",
      poll_seqno_gap: "server",
      append_fatal: "by_signature",
      http_464: "server",
      http_404_unimplemented: "server",
      socket_reset: "transport",
      stream_closed_early: "server",
      idle_deadline: "server",
      stall: "transport",
      other: "server"
    };
  }
});
function mcpToolDefinitionsToProto(mcpTools) {
  return new McpTools({
    mcpTools: mcpTools.map(tool => ({
      name: tool.name,
      providerIdentifier: tool.providerIdentifier,
      toolName: tool.toolName,
      description: tool.description,
      inputSchema: tool.inputSchema ? Value.fromJson(tool.inputSchema) : void 0,
      outputSchemaJson: tool.outputSchema !== void 0 ? JSON.stringify(tool.outputSchema) : void 0
    }))
  });
}
var init_mcp_tools_proto = __esm({
  "../agent-client/dist/mcp-tools-proto.js"() {
    "use strict";

    init_mcp_pb();
    init_esm2();
  }
});
function lingerForServerDrainOnSoftCancel(args) {
  const lingerMs = args.lingerMs ?? SOFT_CANCEL_TRANSPORT_LINGER_MS;
  return new Promise(resolve31 => {
    let settled = false;
    const finish = outcome => {
      if (settled) {
        return;
      }
      settled = true;
      clearTimeout(timer2);
      resolve31(outcome);
    };
    const timer2 = setTimeout(() => finish("linger_timed_out"), lingerMs);
    args.done.then(() => finish("stream_ended"), () => finish("stream_ended"));
  });
}
var SOFT_CANCEL_TRANSPORT_LINGER_MS;
var init_soft_cancel_linger = __esm({
  "../agent-client/dist/soft-cancel-linger.js"() {
    "use strict";

    SOFT_CANCEL_TRANSPORT_LINGER_MS = 6e3;
  }
});
function toUint32StallDetectorTimeoutMs(value) {
  const normalized = normalizeTimeout(value);
  if (normalized === void 0) {
    return void 0;
  }
  return Math.min(Math.max(Math.round(normalized), 0), UINT32_MAX2);
}
function resolveStallDetectorTimeouts(config2, options2) {
  const requestedFailThresholdMs = normalizeTimeout(config2?.failTimeoutMs) ?? DEFAULT_STALL_DETECTOR_FAIL_TIMEOUT_MS;
  const failThresholdMs = requestedFailThresholdMs > 0 && options2?.isRunningInTest !== true ? Math.max(requestedFailThresholdMs, MIN_STALL_DETECTOR_FAIL_TIMEOUT_MS) : requestedFailThresholdMs;
  const advisoryCandidate = normalizeTimeout(config2?.advisoryTimeoutMs);
  const advisoryThresholdMs = advisoryCandidate !== void 0 && advisoryCandidate > 0 && (failThresholdMs <= 0 || advisoryCandidate < failThresholdMs) ? advisoryCandidate : void 0;
  return {
    failThresholdMs,
    advisoryThresholdMs
  };
}
function isStreamLoopKind(value) {
  return value === "nal" || value === "local_loop" || value === "module";
}
var logger12, SERVER_HEARTBEAT_INTERVAL_MS, DEFAULT_STALL_DETECTOR_FAIL_TIMEOUT_MS, MIN_STALL_DETECTOR_FAIL_TIMEOUT_MS, UINT32_MAX2, normalizeTimeout, DEFAULT_STREAM_LOOP, STALL_LOG_PREFIX, streamStallCount, streamStallDuration, streamDidStall, streamTotal, MAX_ACTIVITY_HISTORY, HandlerTracker, StallDetector;
var init_stall_detector = __esm({
  "../agent-client/dist/stall-detector.js"() {
    "use strict";

    init_dist();
    init_dist4();
    init_connect();
    logger12 = createLogger("@anysphere/agent-client:stall-detector");
    SERVER_HEARTBEAT_INTERVAL_MS = 1e4;
    DEFAULT_STALL_DETECTOR_FAIL_TIMEOUT_MS = 3 * SERVER_HEARTBEAT_INTERVAL_MS;
    MIN_STALL_DETECTOR_FAIL_TIMEOUT_MS = 2 * SERVER_HEARTBEAT_INTERVAL_MS;
    UINT32_MAX2 = 4294967295;
    normalizeTimeout = value => typeof value === "number" && Number.isFinite(value) ? value : void 0;
    DEFAULT_STREAM_LOOP = "nal";
    STALL_LOG_PREFIX = {
      nal: "[NAL client stall detector]",
      local_loop: "[local-loop client stall detector]",
      module: "[module client stall detector]"
    };
    streamStallCount = createCounter("agent_client.stream.stall.count", {
      description: "Number of bidirectional stream stalls detected",
      labelNames: ["activity_type", "message_type", "loop"]
    });
    streamStallDuration = createHistogram("agent_client.stream.stall.duration_ms", {
      description: "Duration of stream stalls in milliseconds",
      labelNames: ["activity_type", "loop"]
    });
    streamDidStall = createCounter("agent_client.stream.did_stall", {
      description: "Number of streams that experienced at least one stall",
      labelNames: ["loop"]
    });
    streamTotal = createCounter("agent_client.stream.total", {
      description: "Total number of streams monitored",
      labelNames: ["loop"]
    });
    MAX_ACTIVITY_HISTORY = 10;
    HandlerTracker = class {
      constructor() {
        this.handlers = new Map();
      }
      track(name17, promise) {
        this.handlers.set(name17, {
          name: name17,
          state: "started",
          startedAt: Date.now()
        });
        return promise.then(result => {
          const tracking = this.handlers.get(name17);
          if (tracking) {
            tracking.state = "completed";
            tracking.endedAt = Date.now();
          }
          return result;
        }).catch(error3 => {
          const tracking = this.handlers.get(name17);
          if (tracking) {
            tracking.state = "errored";
            tracking.endedAt = Date.now();
            tracking.error = error3 instanceof Error ? error3.message : String(error3);
          }
          throw error3;
        });
      }
      getHandlerStates() {
        const now2 = Date.now();
        const result = {};
        for (const [name17, tracking] of this.handlers) {
          result[name17] = {
            state: tracking.state,
            durationMs: (tracking.endedAt ?? now2) - tracking.startedAt,
            error: tracking.error
          };
        }
        return result;
      }
    };
    StallDetector = class {
      constructor(ctx, options2, legacyOnStall) {
        this.lastActivityTime = Date.now();
        this.lastMeaningfulActivityTime = Date.now();
        this.hasLogged = false;
        this.hasLoggedAdvisory = false;
        this.hasLoggedHeartbeatOnly = false;
        this.hasEverStalled = false;
        this.paused = false;
        this.disposed = false;
        this.activityHistory = [];
        this.ctx = ctx;
        if (typeof options2 === "number") {
          this.thresholdMs = options2;
          this.advisoryThresholdMs = void 0;
          this.heartbeatOnlyThresholdMs = options2 * 3;
          this.onStall = legacyOnStall;
          this.onStallCallback = void 0;
          this.handlerTracker = void 0;
          this.loop = DEFAULT_STREAM_LOOP;
        } else {
          this.thresholdMs = options2.thresholdMs;
          this.advisoryThresholdMs = options2.advisoryThresholdMs;
          this.heartbeatOnlyThresholdMs = options2.heartbeatOnlyThresholdMs ?? options2.thresholdMs * 3;
          this.onStall = options2.onStall;
          this.onStallCallback = options2.onStallCallback;
          this.handlerTracker = options2.handlerTracker;
          this.loop = options2.loop ?? DEFAULT_STREAM_LOOP;
        }
        this.logPrefix = STALL_LOG_PREFIX[this.loop];
        this.startTimer();
        this.startAdvisoryTimer();
        this.startHeartbeatOnlyTimer();
        streamTotal.increment(this.ctx, 1, {
          loop: this.loop
        });
        this.onCtxSignalAbort = () => {
          this.trackActivity("ctx.signal", "abort");
          this.abortedAt = Date.now();
          this.emitLifecycleLog(`${this.logPrefix} Stream aborted while stall detector active`, "aborted");
        };
        ctx.signal.addEventListener("abort", this.onCtxSignalAbort);
      }
      trackActivity(activityType, messageType) {
        const entry = {
          type: activityType,
          messageType
        };
        this.lastActivity = entry;
        if (activityType === "inbound_message") {
          this.lastInboundMessage = entry;
        } else if (activityType === "outbound_write") {
          this.lastOutboundMessage = entry;
        }
        const lastInHistory = this.activityHistory.at(-1);
        if (lastInHistory?.type === activityType && lastInHistory.messageType === messageType) {
          lastInHistory.repeat = (lastInHistory.repeat ?? 1) + 1;
        } else {
          this.activityHistory.push(entry);
          if (this.activityHistory.length > MAX_ACTIVITY_HISTORY) {
            this.activityHistory.shift();
          }
        }
      }
      reset(activityType = "inbound_message", messageType, isMeaningful = true) {
        this.trackActivity(activityType, messageType);
        if (activityType === "inbound_message") {
          const wasStalled = this.hasLogged;
          const wasAdvisoryStalled = this.hasLoggedAdvisory;
          const wasHeartbeatOnlyStalled = this.hasLoggedHeartbeatOnly;
          if (wasStalled) {
            this.hasLogged = false;
            this.emitLogAndMetric();
          }
          if (wasHeartbeatOnlyStalled && isMeaningful) {
            this.hasLoggedHeartbeatOnly = false;
          }
          if (wasAdvisoryStalled) {
            this.hasLoggedAdvisory = false;
          }
          this.lastActivityTime = Date.now();
          if (isMeaningful) {
            this.lastMeaningfulActivityTime = Date.now();
          }
          if (this.timer === void 0) {
            this.startTimer();
          }
          if (this.advisoryTimer === void 0) {
            this.startAdvisoryTimer();
          }
          if (isMeaningful && this.heartbeatOnlyTimer === void 0) {
            this.startHeartbeatOnlyTimer();
          }
        }
      }
      onStreamEnded() {
        this.trackActivity("stream", "ended");
        this.streamEndedAt = Date.now();
      }
      onClientSentHeartbeat() {
        this.lastClientSentHeartbeatAt = Date.now();
      }
      onServerSentHeartbeat() {
        this.lastServerSentHeartbeatAt = Date.now();
      }
      setPaused(paused) {
        if (this.disposed || paused === this.paused) {
          return;
        }
        this.paused = paused;
        if (!paused) {
          const now2 = Date.now();
          this.lastActivityTime = now2;
          this.lastMeaningfulActivityTime = now2;
          if (this.timer === void 0) {
            this.startTimer();
          }
          if (this.advisoryTimer === void 0) {
            this.startAdvisoryTimer();
          }
          if (this.heartbeatOnlyTimer === void 0) {
            this.startHeartbeatOnlyTimer();
          }
        }
      }
      startTimer() {
        if (this.disposed || this.thresholdMs <= 0 || this.timer !== void 0) {
          return;
        }
        const run = () => {
          if (this.paused) {
            this.timer = setTimeout(run, this.thresholdMs);
            return;
          }
          const remainingMs = this.thresholdMs - (Date.now() - this.lastActivityTime);
          if (remainingMs <= 0) {
            this.timer = void 0;
            this.onStallDetected("no_activity");
            return;
          }
          this.timer = setTimeout(run, remainingMs);
        };
        this.timer = setTimeout(run, this.thresholdMs);
      }
      startAdvisoryTimer() {
        if (this.disposed || this.advisoryThresholdMs === void 0 || this.advisoryThresholdMs <= 0 || this.advisoryTimer !== void 0) {
          return;
        }
        const advisoryThresholdMs = this.advisoryThresholdMs;
        const run = () => {
          if (this.paused) {
            this.advisoryTimer = setTimeout(run, advisoryThresholdMs);
            return;
          }
          const remainingMs = advisoryThresholdMs - (Date.now() - this.lastActivityTime);
          if (remainingMs <= 0) {
            this.advisoryTimer = void 0;
            this.onAdvisoryDetected();
            return;
          }
          this.advisoryTimer = setTimeout(run, remainingMs);
        };
        this.advisoryTimer = setTimeout(run, advisoryThresholdMs);
      }
      startHeartbeatOnlyTimer() {
        if (this.disposed || this.thresholdMs <= 0 || this.heartbeatOnlyThresholdMs <= 0 || this.heartbeatOnlyTimer !== void 0) {
          return;
        }
        const run = () => {
          if (this.paused) {
            this.heartbeatOnlyTimer = setTimeout(run, this.heartbeatOnlyThresholdMs);
            return;
          }
          const remainingMs = this.heartbeatOnlyThresholdMs - (Date.now() - this.lastMeaningfulActivityTime);
          if (remainingMs <= 0) {
            this.heartbeatOnlyTimer = void 0;
            this.onStallDetected("heartbeat_only");
            return;
          }
          this.heartbeatOnlyTimer = setTimeout(run, remainingMs);
        };
        this.heartbeatOnlyTimer = setTimeout(run, this.heartbeatOnlyThresholdMs);
      }
      buildLogMetadata(stallFields) {
        const metadata = this.ctx.get(agentStreamMetadata);
        const stall = {
          ...stallFields
        };
        if (metadata?.modelDetails?.displayName) {
          stall.model_name = metadata.modelDetails.displayName;
        }
        if (this.abortedAt) {
          stall.aborted_ago_ms = Date.now() - this.abortedAt;
        }
        if (this.disposedAt) {
          stall.disposed_ago_ms = Date.now() - this.disposedAt;
        }
        if (this.lastClientSentHeartbeatAt) {
          stall.last_client_sent_heartbeat_ago_ms = Date.now() - this.lastClientSentHeartbeatAt;
        }
        if (this.lastServerSentHeartbeatAt) {
          stall.last_server_sent_heartbeat_ago_ms = Date.now() - this.lastServerSentHeartbeatAt;
        }
        if (this.streamEndedAt) {
          stall.stream_ended_ago_ms = Date.now() - this.streamEndedAt;
        }
        if (this.lastInboundMessage) {
          stall.last_inbound_message_type = this.lastInboundMessage.messageType;
        }
        if (this.lastOutboundMessage) {
          stall.last_outbound_message_type = this.lastOutboundMessage.messageType;
        }
        const activitiesLines = [];
        let lastType;
        for (let i = this.activityHistory.length - 1; i >= 0; i--) {
          const {
            type: type2,
            messageType,
            repeat
          } = this.activityHistory[i];
          if (lastType !== type2) {
            if (!lastType) {
              activitiesLines.push(`[${type2}] (MOST RECENT)`);
            } else {
              activitiesLines.push(`[${type2}]`);
            }
            lastType = type2;
          }
          activitiesLines.push(`${messageType}${repeat ? ` (x${repeat})` : ""}`);
        }
        stall.activities = activitiesLines.join("\n");
        return {
          reqId: metadata?.requestId,
          loop: this.loop,
          stall
        };
      }
      onAdvisoryDetected() {
        if (this.hasLogged || this.hasLoggedAdvisory) {
          return;
        }
        if (this.advisoryThresholdMs === void 0 || this.advisoryThresholdMs <= 0) {
          return;
        }
        const now2 = Date.now();
        const durationMs2 = now2 - this.lastActivityTime;
        if (durationMs2 < this.advisoryThresholdMs) {
          return;
        }
        this.hasLoggedAdvisory = true;
        this.reportAdvisory(durationMs2, this.advisoryThresholdMs);
      }
      reportAdvisory(durationMs2, thresholdMs) {
        try {
          const logMetadata = this.buildLogMetadata({
            duration_ms: durationMs2,
            threshold_ms: thresholdMs,
            stall_type: "advisory_no_activity"
          });
          logger12.warn(this.ctx, `${this.logPrefix} Advisory stall detected - no activity for advisory threshold period`, logMetadata);
        } catch (error3) {
          console.error("Error logging advisory stall:", error3);
        }
      }
      onStallDetected(type2) {
        if (type2 === "heartbeat_only") {
          const now3 = Date.now();
          const timeSinceActivity = now3 - this.lastActivityTime;
          const timeSinceMeaningful = now3 - this.lastMeaningfulActivityTime;
          if (timeSinceActivity < this.thresholdMs && timeSinceMeaningful >= this.heartbeatOnlyThresholdMs) {
            if (this.hasLoggedHeartbeatOnly) {
              return;
            }
            this.hasLoggedHeartbeatOnly = true;
            this.reportStall(type2, timeSinceMeaningful);
          }
          return;
        }
        if (this.hasLogged) {
          return;
        }
        this.hasLogged = true;
        this.hasLoggedAdvisory = true;
        const now2 = Date.now();
        const durationMs2 = now2 - this.lastActivityTime;
        this.reportStall(type2, durationMs2);
      }
      reportStall(type2, durationMs2) {
        const lastActivity = this.lastActivity;
        const lastInboundMessage = this.lastInboundMessage;
        const lastOutboundMessage = this.lastOutboundMessage;
        const metadata = this.ctx.get(agentStreamMetadata);
        try {
          const logMetadata = this.buildLogMetadata({
            duration_ms: durationMs2,
            threshold_ms: type2 === "heartbeat_only" ? this.heartbeatOnlyThresholdMs : this.thresholdMs,
            stall_type: type2
          });
          const message = type2 === "heartbeat_only" ? `${this.logPrefix} Stream receiving heartbeats only - no meaningful data for threshold period` : `${this.logPrefix} Bidirectional stream stall detected - no activity for threshold period`;
          logger12.warn(this.ctx, message, logMetadata);
          streamStallCount.increment(this.ctx, 1, {
            activity_type: lastActivity?.type ?? "unknown",
            message_type: lastActivity?.messageType ?? "unknown",
            loop: this.loop
          });
          if (!this.hasEverStalled) {
            this.hasEverStalled = true;
            streamDidStall.increment(this.ctx, 1, {
              loop: this.loop
            });
          }
          if (this.onStallCallback) {
            const now2 = Date.now();
            const stallInfo = {
              type: type2,
              lastActivityAgoMs: now2 - this.lastActivityTime,
              lastMeaningfulActivityAgoMs: now2 - this.lastMeaningfulActivityTime,
              lastActivityType: lastActivity?.messageType,
              lastInboundMessageType: lastInboundMessage?.messageType,
              lastOutboundMessageType: lastOutboundMessage?.messageType,
              requestId: metadata?.requestId,
              modelName: metadata?.modelDetails?.displayName,
              streamEnded: this.streamEndedAt !== void 0,
              aborted: this.abortedAt !== void 0,
              lastServerHeartbeatAgoMs: this.lastServerSentHeartbeatAt ? now2 - this.lastServerSentHeartbeatAt : void 0,
              lastClientHeartbeatAgoMs: this.lastClientSentHeartbeatAt ? now2 - this.lastClientSentHeartbeatAt : void 0,
              thresholdMs: type2 === "heartbeat_only" ? this.heartbeatOnlyThresholdMs : this.thresholdMs,
              handlers: this.handlerTracker?.getHandlerStates(),
              loop: this.loop
            };
            try {
              this.onStallCallback(stallInfo);
            } catch (callbackError) {
              console.error("Error in stall callback:", callbackError);
            }
          }
        } catch (error3) {
          console.error("Error in stall detection:", error3);
        }
        try {
          this.onStall?.();
        } catch (error3) {
          console.error("Error in onStall callback:", error3);
        }
      }
      emitLifecycleLog(message, eventType) {
        const stallDurationMs = Date.now() - this.lastActivityTime;
        try {
          const logMetadata = this.buildLogMetadata({
            duration_ms: stallDurationMs,
            event_type: eventType
          });
          logger12.info(this.ctx, message, logMetadata);
        } catch (error3) {
          console.error("Error logging stream lifecycle:", error3);
        }
      }
      emitLogAndMetric() {
        const stallDurationMs = Date.now() - this.lastActivityTime;
        this.emitLifecycleLog(`${this.logPrefix} Stream activity resumed after stall`, "recovered");
        streamStallDuration.histogram(this.ctx, stallDurationMs, {
          activity_type: this.lastActivity?.type ?? "unknown",
          loop: this.loop
        });
      }
      [Symbol.dispose]() {
        this.disposed = true;
        this.paused = false;
        if (this.timer !== void 0) {
          clearTimeout(this.timer);
          this.timer = void 0;
        }
        if (this.advisoryTimer !== void 0) {
          clearTimeout(this.advisoryTimer);
          this.advisoryTimer = void 0;
        }
        if (this.heartbeatOnlyTimer !== void 0) {
          clearTimeout(this.heartbeatOnlyTimer);
          this.heartbeatOnlyTimer = void 0;
        }
        this.ctx.signal.removeEventListener("abort", this.onCtxSignalAbort);
        this.trackActivity("disposed", "disposed");
        this.disposedAt = Date.now();
        this.emitLifecycleLog(`${this.logPrefix} Stream stall detector disposed`, "disposed");
      }
    };
  }
});
function withAgentTransportTimingRecorder(ctx, recorder) {
  return ctx.with(agentTransportTimingRecorderKey, recorder);
}
function getAgentTransportTimingRecorder(ctx) {
  return ctx?.get(agentTransportTimingRecorderKey);
}
function notifyOnFirstPull(source, onFirstPull) {
  return {
    [Symbol.asyncIterator]() {
      const iterator = source[Symbol.asyncIterator]();
      let pulled = false;
      const wrapped = {
        next: () => {
          if (!pulled) {
            pulled = true;
            onFirstPull();
          }
          return iterator.next();
        }
      };
      if (iterator.return !== void 0) {
        wrapped.return = value => iterator.return(value);
      }
      if (iterator.throw !== void 0) {
        wrapped.throw = error3 => iterator.throw(error3);
      }
      return wrapped;
    }
  };
}
var agentTransportTimingRecorderKey;
var init_transport_timings = __esm({
  "../agent-client/dist/transport-timings.js"() {
    "use strict";

    init_dist();
    agentTransportTimingRecorderKey = createKey(Symbol("agentTransportTimingRecorder"), void 0);
  }
});
function isModelOutputInteractionUpdate(update) {
  return MODEL_OUTPUT_UPDATE_CASES.has(update.message.case ?? "");
}
async function waitForRetryDelay(delayMs, signal) {
  await new Promise((resolve31, reject2) => {
    if (signal?.aborted) {
      reject2(new CancelledError("Cancelled during backoff"));
      return;
    }
    const timeout2 = setTimeout(() => {
      signal?.removeEventListener("abort", onAbort);
      resolve31();
    }, delayMs);
    function onAbort() {
      clearTimeout(timeout2);
      reject2(new CancelledError("Cancelled during backoff"));
    }
    signal?.addEventListener("abort", onAbort, {
      once: true
    });
  });
}
function getFiniteRetryDelay(attempt, isRunningInTest, fixedRetryDelayMs) {
  const baseDelayMs = isRunningInTest ? BASE_DELAY_MS_IN_TEST : BASE_DELAY_MS;
  const delayMs = fixedRetryDelayMs ?? Math.min(baseDelayMs * 2 ** attempt, MAX_FINITE_RETRY_DELAY_MS);
  const jitterMs = fixedRetryDelayMs === void 0 ? delayMs * .2 * Math.random() : 0;
  return delayMs + jitterMs;
}
function getEndlessRetryDelay(previousDelayMs, fixedRetryDelayMs) {
  const upperBoundMs = Math.min(MAX_ENDLESS_RETRY_DELAY_MS, previousDelayMs * 3);
  return fixedRetryDelayMs ?? BASE_DELAY_MS + (upperBoundMs - BASE_DELAY_MS) * Math.random();
}
function applyRetryAfterFloor(delayMs, retryAfterMs) {
  if (retryAfterMs === void 0 || retryAfterMs <= delayMs) {
    return delayMs;
  }
  const floorMs = Math.min(retryAfterMs, MAX_FINITE_RETRY_DELAY_MS);
  const jitteredMs = Math.min(floorMs + floorMs * .2 * Math.random(), MAX_FINITE_RETRY_DELAY_MS);
  return Math.max(delayMs, jitteredMs);
}
function transportLineFailureFields(reading) {
  const {
    connectCode: _number2,
    connectCodeName,
    ...fields
  } = reading;
  return connectCodeName === void 0 ? fields : {
    ...fields,
    connectCode: connectCodeName
  };
}