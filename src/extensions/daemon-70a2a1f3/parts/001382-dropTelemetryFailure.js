function dropTelemetryFailure(what, error3) {
  logger127.debug(createContext(), `Agent host memory telemetry: ${what}`, {
    error: String(error3)
  });
}
function collectAgentHostMemoryStats(sessions, now2) {
  let count2 = 0;
  let sessionsWithRunningTurn = 0;
  let subagentSessions = 0;
  let eventLogEventsTotal = 0;
  let eventLogEventsMax = 0;
  let oldestSessionAgeMs = 0;
  for (const {
    session,
    hostedAtMs
  } of sessions) {
    count2 += 1;
    if (hasRunningTurn(session)) {
      sessionsWithRunningTurn += 1;
    }
    if (session.parent !== void 0) {
      subagentSessions += 1;
    }
    const events = session.events.getInMemoryEventCount();
    eventLogEventsTotal += events;
    eventLogEventsMax = Math.max(eventLogEventsMax, events);
    oldestSessionAgeMs = Math.max(oldestSessionAgeMs, now2 - hostedAtMs);
  }
  return {
    sessions: count2,
    sessionsWithRunningTurn,
    subagentSessions,
    eventLogEventsTotal,
    eventLogEventsMax,
    oldestSessionAgeMs
  };
}
function hasRunningTurn(session) {
  for (const entry of session.turns.values()) {
    if (entry.state === "running") {
      return true;
    }
  }
  return false;
}
function sampleProcessMemory() {
  const heap = (0, import_node_v82.getHeapStatistics)();
  const usage = process.memoryUsage();
  return {
    heapUsedBytes: heap.used_heap_size,
    heapLimitBytes: heap.heap_size_limit,
    externalBytes: usage.external,
    arrayBuffersBytes: usage.arrayBuffers,
    rssBytes: usage.rss
  };
}
function startAgentHostMemorySampler(options2) {
  const now2 = options2.now ?? Date.now;
  const sampleProcess = options2.sampleProcess ?? sampleProcessMemory;
  let lastTurnEndSampleAt;
  let disposed = false;
  const sample = trigger => {
    try {
      recordMemorySample(options2.metrics, {
        surface: options2.surface,
        trigger,
        stats: options2.stats(),
        process: sampleProcess()
      });
    } catch (error3) {
      try {
        options2.onError?.(error3);
      } catch (reportError) {
        dropTelemetryFailure("sample failure report threw", reportError);
      }
    }
  };
  const timer2 = repeatAfterSettle(options2.clock ?? realHarnessClock, MEMORY_TELEMETRY_INTERVAL_MS, async () => {
    sample("interval");
  });
  return {
    noteTurnEnded() {
      if (disposed) {
        return;
      }
      let at2;
      try {
        at2 = now2();
      } catch (error3) {
        dropTelemetryFailure("turn end clock read threw", error3);
        return;
      }
      if (lastTurnEndSampleAt !== void 0 && at2 - lastTurnEndSampleAt < MEMORY_TELEMETRY_TURN_END_MIN_SPACING_MS) {
        return;
      }
      lastTurnEndSampleAt = at2;
      sample("turn_end");
    },
    dispose() {
      disposed = true;
      timer2.dispose();
    }
  };
}
function toMb2(bytes) {
  return Math.round(bytes / BYTES_PER_MB);
}
function recordMemorySample(metrics, sample) {
  const tags = {
    [AGENT_HOST_SURFACE_TAG]: sample.surface,
    trigger: sample.trigger
  };
  const {
    stats,
    process: memory
  } = sample;
  const record3 = (stat25, value) => {
    metrics.distribution({
      stat: stat25,
      value,
      tags
    });
  };
  record3(MEMORY_SESSIONS_METRIC, stats.sessions);
  record3(MEMORY_TURN_RUNNING_SESSIONS_METRIC, stats.sessionsWithRunningTurn);
  record3(MEMORY_SUBAGENT_SESSIONS_METRIC, stats.subagentSessions);
  record3(MEMORY_EVENT_LOG_TOTAL_EVENTS_METRIC, stats.eventLogEventsTotal);
  record3(MEMORY_EVENT_LOG_MAX_EVENTS_METRIC, stats.eventLogEventsMax);
  record3(MEMORY_OLDEST_SESSION_AGE_METRIC, stats.oldestSessionAgeMs);
  record3(PROCESS_HEAP_USED_METRIC, toMb2(memory.heapUsedBytes));
  record3(PROCESS_HEAP_LIMIT_METRIC, toMb2(memory.heapLimitBytes));
  record3(PROCESS_EXTERNAL_METRIC, toMb2(memory.externalBytes));
  record3(PROCESS_ARRAY_BUFFERS_METRIC, toMb2(memory.arrayBuffersBytes));
  record3(PROCESS_RSS_METRIC, toMb2(memory.rssBytes));
}
var import_node_v82, logger127, MEMORY_TELEMETRY_INTERVAL_MS, MEMORY_TELEMETRY_TURN_END_MIN_SPACING_MS, MEMORY_SESSIONS_METRIC, MEMORY_TURN_RUNNING_SESSIONS_METRIC, MEMORY_SUBAGENT_SESSIONS_METRIC, MEMORY_EVENT_LOG_TOTAL_EVENTS_METRIC, MEMORY_EVENT_LOG_MAX_EVENTS_METRIC, MEMORY_OLDEST_SESSION_AGE_METRIC, PROCESS_HEAP_USED_METRIC, PROCESS_HEAP_LIMIT_METRIC, PROCESS_EXTERNAL_METRIC, PROCESS_ARRAY_BUFFERS_METRIC, PROCESS_RSS_METRIC, BYTES_PER_MB, HostMemoryTelemetry;
var init_memory_telemetry = __esm({
  "../agent-host/dist/factory/memory-telemetry.js"() {
    "use strict";

    import_node_v82 = require("node:v8");
    init_dist();
    init_clock();
    init_headless_local_loop_telemetry();
    logger127 = createLogger("@anysphere/agent-host:memory-telemetry");
    MEMORY_TELEMETRY_INTERVAL_MS = 6e4;
    MEMORY_TELEMETRY_TURN_END_MIN_SPACING_MS = 5e3;
    MEMORY_SESSIONS_METRIC = "agent_host.memory.sessions";
    MEMORY_TURN_RUNNING_SESSIONS_METRIC = "agent_host.memory.turn_running_sessions";
    MEMORY_SUBAGENT_SESSIONS_METRIC = "agent_host.memory.subagent_sessions";
    MEMORY_EVENT_LOG_TOTAL_EVENTS_METRIC = "agent_host.memory.event_log_total_events";
    MEMORY_EVENT_LOG_MAX_EVENTS_METRIC = "agent_host.memory.event_log_max_events";
    MEMORY_OLDEST_SESSION_AGE_METRIC = "agent_host.memory.oldest_session_age_ms";
    PROCESS_HEAP_USED_METRIC = "agent_host.memory.process.heap_used_mb";
    PROCESS_HEAP_LIMIT_METRIC = "agent_host.memory.process.heap_limit_mb";
    PROCESS_EXTERNAL_METRIC = "agent_host.memory.process.external_mb";
    PROCESS_ARRAY_BUFFERS_METRIC = "agent_host.memory.process.array_buffers_mb";
    PROCESS_RSS_METRIC = "agent_host.memory.process.rss_mb";
    BYTES_PER_MB = 1024 * 1024;
    HostMemoryTelemetry = class {
      constructor(options2) {
        this.sessions = new Map();
        this.now = options2.now ?? Date.now;
        this.surface = options2.surface;
        this.sampler = startAgentHostMemorySampler({
          ...options2,
          stats: () => this.memoryStats()
        });
      }
      noteSessionHosted(sessionId, session) {
        try {
          this.sessions.set(sessionId, {
            session: new WeakRef(session),
            hostedAtMs: this.now()
          });
        } catch (error3) {
          dropTelemetryFailure("hosted session not recorded", error3);
        }
      }
      noteSessionDeleted(sessionId) {
        this.sessions.delete(sessionId);
      }
      memoryStats() {
        return collectAgentHostMemoryStats(this.liveSessions(), this.now());
      }
      noteTurnEnded() {
        this.sampler.noteTurnEnded();
      }
      dispose() {
        this.sessions.clear();
        try {
          this.sampler.dispose();
        } catch (error3) {
          dropTelemetryFailure("sampler dispose threw", error3);
        }
      }
      *liveSessions() {
        for (const [sessionId, entry] of this.sessions) {
          const session = entry.session.deref();
          if (session === void 0 || session.deleted) {
            this.sessions.delete(sessionId);
            continue;
          }
          yield {
            session,
            hostedAtMs: entry.hostedAtMs
          };
        }
      }
    };
  }
});
function invokePurposeTag(purpose) {
  switch (purpose) {
    case RunInferenceInvocationPurpose.UNSPECIFIED:
      return "conversation";
    case RunInferenceInvocationPurpose.CONTEXT_SUMMARIZATION:
      return "summarization";
    default:
      return "other";
  }
}
function createFinalizationCollectionTracker(onCollected) {
  const registry2 = new FinalizationRegistry(onCollected);
  return {
    track: (target, token) => {
      registry2.register(target, token);
    }
  };
}
function toMb3(bytes) {
  return Math.round(bytes / BYTES_PER_MB2);
}
var import_node_v83, logger128, LOCAL_LOOP_MEMORY_INTERVAL_MS, LOCAL_LOOP_MEMORY_TURN_END_MIN_SPACING_MS, SURFACE_TAG, attemptsHistogram, releasedUncollectedHistogram, retainedRootPromptTotalBytesHistogram, retainedRootPromptMaxBytesHistogram, oldestAttemptAgeHistogram, blobCacheBytesHistogram, heapAtInvokeHistogram, localLoopInvokeHeapRecorderKey, localLoopMemoryTelemetryKey, LocalLoopMemoryTelemetry, BYTES_PER_MB2;
var init_local_loop_memory_telemetry = __esm({
  "../agent-host/dist/agentAdapter/shared/local-loop-memory-telemetry.js"() {
    "use strict";

    import_node_v83 = require("node:v8");
    init_dist33();
    init_dist();
    init_dist4();
    init_inference_pb();
    init_clock();
    logger128 = createLogger("@anysphere/agent-host:local-loop-memory-telemetry");
    LOCAL_LOOP_MEMORY_INTERVAL_MS = 6e4;
    LOCAL_LOOP_MEMORY_TURN_END_MIN_SPACING_MS = 5e3;
    SURFACE_TAG = "agent_host_surface";
    attemptsHistogram = createHistogram("agent_host.local_loop.memory.attempts", {
      description: "Local-loop attempts in memory, by state (live, held_summary, held_failed).",
      labelNames: [SURFACE_TAG, "trigger", "state"]
    });
    releasedUncollectedHistogram = createHistogram("agent_host.local_loop.memory.released_uncollected_attempts", {
      description: "Released attempts whose agent has not been garbage collected yet; `age:stale` ones were released at least one sampling interval ago.",
      labelNames: [SURFACE_TAG, "trigger", "age"]
    });
    retainedRootPromptTotalBytesHistogram = createHistogram("agent_host.local_loop.memory.retained_root_prompt_total_bytes", {
      description: "Root prompt bytes restored by attempts whose agent is not yet collected.",
      labelNames: [SURFACE_TAG, "trigger"]
    });
    retainedRootPromptMaxBytesHistogram = createHistogram("agent_host.local_loop.memory.retained_root_prompt_max_bytes", {
      description: "Root prompt bytes restored by the largest attempt whose agent is not yet collected.",
      labelNames: [SURFACE_TAG, "trigger"]
    });
    oldestAttemptAgeHistogram = createHistogram("agent_host.local_loop.memory.oldest_attempt_age_ms", {
      description: "Age of the oldest live or held attempt; 0 with none.",
      labelNames: [SURFACE_TAG, "trigger"]
    });
    blobCacheBytesHistogram = createHistogram("agent_host.local_loop.memory.blob_cache_bytes", {
      description: "Bytes the client keeps in its root prompt blob cache.",
      labelNames: [SURFACE_TAG, "trigger", "cache"]
    });
    heapAtInvokeHistogram = createHistogram("agent_host.local_loop.memory.heap_at_invoke_mb", {
      description: "V8 heap in use as an invoke_model frame is written.",
      labelNames: [SURFACE_TAG, "purpose"]
    });
    localLoopInvokeHeapRecorderKey = createKey(Symbol("localLoopInvokeHeapRecorder"), void 0);
    localLoopMemoryTelemetryKey = createKey(Symbol("localLoopMemoryTelemetry"), void 0);
    LocalLoopMemoryTelemetry = class {
      constructor(options2) {
        this.options = options2;
        this.attempts = new Map();
        this.nextToken = 1;
        this.surface = "unknown";
        this.clock = options2.clock ?? realHarnessClock;
        this.now = options2.now ?? Date.now;
        this.readHeapUsedBytes = options2.readHeapUsedBytes ?? (() => (0, import_node_v83.getHeapStatistics)().used_heap_size);
        this.collection = (options2.createCollectionTracker ?? createFinalizationCollectionTracker)(token => this.onCollected(token));
      }
      instrumentAttemptContext(ctx) {
        const settings = ctx.get(localLoopMemoryTelemetryKey);
        if (settings === void 0) {
          return ctx;
        }
        const surface = settings.surface;
        const readHeapUsedBytes = this.readHeapUsedBytes;
        return ctx.with(localLoopInvokeHeapRecorderKey, (callCtx, purpose) => {
          try {
            heapAtInvokeHistogram.histogram(callCtx, toMb3(readHeapUsedBytes()), {
              [SURFACE_TAG]: surface,
              purpose: invokePurposeTag(purpose)
            });
          } catch (error3) {
            logger128.debug(callCtx, "Heap at invoke sample failed", {
              error: String(error3)
            });
          }
        });
      }
      beginAttempt(attemptCtx) {
        try {
          return this.tryBeginAttempt(attemptCtx);
        } catch (error3) {
          logger128.debug(attemptCtx, "Local loop memory telemetry did not count an attempt", {
            error: String(error3)
          });
          return void 0;
        }
      }
      tryBeginAttempt(attemptCtx) {
        const settings = attemptCtx.get(localLoopMemoryTelemetryKey);
        if (settings === void 0) {
          return void 0;
        }
        this.metrics = attemptCtx.get(metricsKey);
        this.surface = settings.surface;
        const token = this.nextToken++;
        const entry = {
          startedAtMs: this.now(),
          state: "live",
          releasedAtMs: void 0,
          rootPromptBytes: 0,
          tracked: false,
          collected: false
        };
        this.attempts.set(token, entry);
        this.ensureTimer();
        const release = () => this.release(token);
        return {
          withRestoreRecorder: ctx => {
            const previous = ctx.get(cloudAgentTurnPrepRootPromptRestoreRecorderKey);
            return ctx.with(cloudAgentTurnPrepRootPromptRestoreRecorderKey, restore => {
              previous?.(restore);
              entry.rootPromptBytes += restore.bytes;
            });
          },
          trackAgent: agent => {
            if (entry.tracked) {
              return;
            }
            try {
              this.collection.track(agent, token);
              entry.tracked = true;
            } catch (error3) {
              logger128.debug(createContext(), "Local loop attempt agent not tracked", {
                error: String(error3)
              });
            }
          },
          markHeld: reason => {
            if (entry.state !== "released") {
              entry.state = reason === "summary" ? "held_summary" : "held_failed";
            }
          },
          releasingWith: attempt => ({
            finish: async outcome => {
              try {
                await attempt?.finish(outcome);
              } finally {
                release();
              }
            }
          })
        };
      }
      noteTurnEnded() {
        if (this.metrics === void 0) {
          return;
        }
        let at2;
        try {
          at2 = this.now();
        } catch (error3) {
          logger128.debug(createContext(), "Local loop memory turn end clock read threw", {
            error: String(error3)
          });
          return;
        }
        if (this.lastTurnEndSampleAt !== void 0 && at2 - this.lastTurnEndSampleAt < LOCAL_LOOP_MEMORY_TURN_END_MIN_SPACING_MS) {
          return;
        }
        this.lastTurnEndSampleAt = at2;
        this.sample("turn_end");
      }
      snapshot() {
        const now2 = this.now();
        let live = 0;
        let heldSummary = 0;
        let heldFailed = 0;
        let releasedUncollectedRecent = 0;
        let releasedUncollectedStale = 0;
        let retainedRootPromptBytesTotal = 0;
        let retainedRootPromptBytesMax = 0;
        let oldestAttemptAgeMs = 0;
        for (const entry of this.attempts.values()) {
          switch (entry.state) {
            case "live":
              live += 1;
              break;
            case "held_summary":
              heldSummary += 1;
              break;
            case "held_failed":
              heldFailed += 1;
              break;
            case "released":
              if ((entry.releasedAtMs ?? now2) <= now2 - LOCAL_LOOP_MEMORY_INTERVAL_MS) {
                releasedUncollectedStale += 1;
              } else {
                releasedUncollectedRecent += 1;
              }
              break;
          }
          if (entry.state !== "released") {
            oldestAttemptAgeMs = Math.max(oldestAttemptAgeMs, now2 - entry.startedAtMs);
          }
          if (!entry.collected) {
            retainedRootPromptBytesTotal += entry.rootPromptBytes;
            retainedRootPromptBytesMax = Math.max(retainedRootPromptBytesMax, entry.rootPromptBytes);
          }
        }
        return {
          live,
          heldSummary,
          heldFailed,
          releasedUncollectedRecent,
          releasedUncollectedStale,
          retainedRootPromptBytesTotal,
          retainedRootPromptBytesMax,
          oldestAttemptAgeMs,
          blobCacheBytes: this.options.blobCacheBytes()
        };
      }
      release(token) {
        const entry = this.attempts.get(token);
        if (entry === void 0 || entry.state === "released") {
          return;
        }
        if (!entry.tracked || entry.collected) {
          this.attempts.delete(token);
          return;
        }
        entry.state = "released";
        entry.releasedAtMs = this.now();
      }
      onCollected(token) {
        const entry = this.attempts.get(token);
        if (entry === void 0) {
          return;
        }
        if (entry.state === "released") {
          this.attempts.delete(token);
          return;
        }
        entry.collected = true;
      }
      ensureTimer() {
        if (this.timer !== void 0) {
          return;
        }
        this.timer = repeatAfterSettle(this.clock, LOCAL_LOOP_MEMORY_INTERVAL_MS, async () => {
          this.sample("interval");
          if (this.attempts.size === 0) {
            this.timer?.dispose();
            this.timer = void 0;
          }
        });
      }
      sample(trigger) {
        const metrics = this.metrics;
        if (metrics === void 0) {
          return;
        }
        const ctx = createContext().with(metricsKey, metrics);
        try {
          const snapshot = this.snapshot();
          const base = {
            [SURFACE_TAG]: this.surface,
            trigger
          };
          attemptsHistogram.histogram(ctx, snapshot.live, {
            ...base,
            state: "live"
          });
          attemptsHistogram.histogram(ctx, snapshot.heldSummary, {
            ...base,
            state: "held_summary"
          });
          attemptsHistogram.histogram(ctx, snapshot.heldFailed, {
            ...base,
            state: "held_failed"
          });
          releasedUncollectedHistogram.histogram(ctx, snapshot.releasedUncollectedRecent, {
            ...base,
            age: "recent"
          });
          releasedUncollectedHistogram.histogram(ctx, snapshot.releasedUncollectedStale, {
            ...base,
            age: "stale"
          });
          retainedRootPromptTotalBytesHistogram.histogram(ctx, snapshot.retainedRootPromptBytesTotal, base);
          retainedRootPromptMaxBytesHistogram.histogram(ctx, snapshot.retainedRootPromptBytesMax, base);
          oldestAttemptAgeHistogram.histogram(ctx, snapshot.oldestAttemptAgeMs, base);
          blobCacheBytesHistogram.histogram(ctx, snapshot.blobCacheBytes, {
            ...base,
            cache: "root_prompt"
          });
        } catch (error3) {
          logger128.warn(ctx, "Local loop memory telemetry sample failed", {
            error: String(error3)
          });
        }
      }
    };
    BYTES_PER_MB2 = 1024 * 1024;
  }
});
var LazyAgentHostGlobalStore;
var init_global_store = __esm({
  "../agent-host/dist/storage/global-store.js"() {
    "use strict";

    LazyAgentHostGlobalStore = class {
      constructor(open8) {
        this.open = open8;
        this.closed = false;
      }
      get items() {
        return this.opened().items;
      }
      transaction(fn) {
        return this.opened().transaction(fn);
      }
      close() {
        this.closed = true;
        this.store?.close();
      }
      opened() {
        if (this.store === void 0) {
          if (this.closed) {
            throw new Error("Agent host global store is closed");
          }
          this.store = this.open();
        }
        return this.store;
      }
    };
  }
});
function toProtoBackgroundTaskCompletion(completion) {
  const reason = toProtoBackgroundTaskCompletionReason(completion.reason);
  return new BackgroundTaskCompletion({
    taskId: completion.taskId,
    kind: PROTO_KIND[completion.kind],
    status: PROTO_STATUS[completion.status],
    title: completion.title,
    ...(completion.detail ? {
      detail: completion.detail
    } : {}),
    ...(completion.outputPath ? {
      outputPath: completion.outputPath
    } : {}),
    ...(completion.toolCallId ? {
      toolCallId: completion.toolCallId
    } : {}),
    ...(reason !== void 0 ? {
      reason
    } : {})
  });
}
var PROTO_KIND, PROTO_STATUS;
var init_background_task_completion = __esm({
  "../agent-host/dist/engine/background-task-completion.js"() {
    "use strict";

    init_dist8();
    init_agent_pb();
    PROTO_KIND = {
      shell: BackgroundTaskKind.SHELL,
      subagent: BackgroundTaskKind.SUBAGENT
    };
    PROTO_STATUS = {
      success: BackgroundTaskStatus.SUCCESS,
      error: BackgroundTaskStatus.ERROR,
      aborted: BackgroundTaskStatus.ABORTED
    };
  }
});
var logger129, HeadlessBackgroundWorkRegistry;
var init_background_work_registry2 = __esm({
  "../agent-host/dist/engine/background-work-registry.js"() {
    "use strict";

    init_dist8();
    init_dist();
    logger129 = createLogger("agent-host:background-work-registry");
    HeadlessBackgroundWorkRegistry = class extends InMemoryBackgroundWorkRegistry {
      constructor(ctx) {
        super();
        this.ctx = ctx;
        this.wakeupTurnByTaskId = new Map();
      }
      setOnCompletionEnqueued(callback) {
        this.completionCallback = callback;
      }
      setOnWorkChanged(callback) {
        this.workChangedCallback = callback;
      }
      rememberWakeupTurn(args) {
        this.wakeupTurnByTaskId.set(args.taskId, args.turnId);
      }
      findExactWakeupTurn(taskIds) {
        if (taskIds.length === 0) {
          return void 0;
        }
        const uniqueTaskIds = [...new Set(taskIds)];
        const mappedTurnIds = uniqueTaskIds.map(taskId => this.wakeupTurnByTaskId.get(taskId));
        const turnId = mappedTurnIds[0];
        if (turnId === void 0 || mappedTurnIds.some(mappedTurnId => mappedTurnId !== turnId)) {
          return void 0;
        }
        let rememberedForTurn = 0;
        for (const mappedTurnId of this.wakeupTurnByTaskId.values()) {
          if (mappedTurnId === turnId) {
            rememberedForTurn += 1;
          }
        }
        return rememberedForTurn === uniqueTaskIds.length ? turnId : void 0;
      }
      forgetWakeupTurnsForTurn(turnId) {
        for (const [taskId, mappedTurnId] of this.wakeupTurnByTaskId) {
          if (mappedTurnId === turnId) {
            this.wakeupTurnByTaskId.delete(taskId);
          }
        }
      }
      upsertWork(...args) {
        this.wakeupTurnByTaskId.delete(args[0].id);
        super.upsertWork(...args);
        this.workChangedCallback?.();
      }
      clearWork(...args) {
        const cleared = super.clearWork(...args);
        if (cleared) {
          this.workChangedCallback?.();
        }
        return cleared;
      }
      abortWork(...args) {
        const aborted2 = super.abortWork(...args);
        if (aborted2) {
          this.workChangedCallback?.();
        }
        return aborted2;
      }
      abortAllWork(...args) {
        const abortedCount = super.abortAllWork(...args);
        if (abortedCount > 0) {
          this.workChangedCallback?.();
        }
        return abortedCount;
      }
      enqueue(...args) {
        const revisionBeforeEnqueue = this.getWakeupRevision();
        super.enqueue(...args);
        const enqueued = this.getWakeupRevision() > revisionBeforeEnqueue;
        if (enqueued) {
          this.completionCallback?.();
        }
        this.logEnqueueOutcome(args[0], enqueued);
      }
      logEnqueueOutcome(wakeup, enqueued) {
        if (this.ctx === void 0) {
          return;
        }
        logger129.info(this.ctx, "agent.background_wakeup_enqueue", {
          event: "agent.background_wakeup_enqueue",
          outcome: enqueued ? "enqueued" : "dropped",
          wakeup_id: wakeup.id,
          conversation_id: wakeup.conversationId,
          source: wakeup.source,
          task_id: wakeup.payload.taskId,
          work_kind: wakeup.payload.kind,
          completion_status: wakeup.payload.status
        });
      }
    };
  }
});
async function readReplaceRe2jsForTurn(localLoopGateEnabled, readGate) {
  if (localLoopGateEnabled !== true || readGate === void 0) {
    return void 0;
  }
  try {
    return (await readGate(AGENT_HOST_REPLACE_RE2JS_GATE)) === true;
  } catch (error3) {
    clientReplaceRe2jsLogger.warn(createContext(), "agent_host_replace_re2js read failed", {
      error: error3
    });
    return void 0;
  }
}
var AGENT_HOST_REPLACE_RE2JS_GATE, clientReplaceRe2jsLogger;
var init_client_replace_re2js = __esm({
  "../agent-host/dist/factory/client-replace-re2js.js"() {
    "use strict";

    init_dist();
    AGENT_HOST_REPLACE_RE2JS_GATE = "agent_host_replace_re2js";
    clientReplaceRe2jsLogger = createLogger("agent-host:replace-re2js");
  }
});
function toProtoGatewayRequest(timing) {
  return new AgentHostGatewayRequest({
    ...timing,
    outcome: OUTCOME_TO_PROTO[timing.outcome]
  });
}
var OUTCOME_TO_PROTO;
var init_gateway_request_lifecycle = __esm({
  "../agent-host/dist/engine/gateway-request-lifecycle.js"() {
    "use strict";

    init_agent_host_pb();
    OUTCOME_TO_PROTO = {
      ok: AgentHostGatewayRequestOutcome.OK,
      http_error: AgentHostGatewayRequestOutcome.HTTP_ERROR,
      error: AgentHostGatewayRequestOutcome.ERROR,
      aborted: AgentHostGatewayRequestOutcome.ABORTED
    };
  }
});
function requestContextDecorationForHostedChild(parentDecoration, childSmartModeClassifierAutoModeEnabled) {
  if (childSmartModeClassifierAutoModeEnabled === void 0) {
    return parentDecoration;
  }
  return new RequestContextDecoration({
    smartModeClassifierAutoModeEnabled: childSmartModeClassifierAutoModeEnabled
  });
}
var init_hosted_child_smart_auto = __esm({
  "../agent-host/dist/engine/hosted-child-smart-auto.js"() {
    "use strict";

    init_agent_host_pb();
  }
});
function sanitizeParentRequestContextForChild(parent) {
  const requestContext = stripPerTurnRequestContextFields(parent);
  requestContext.searchConversationsEnabled = false;
  requestContext.conversationNotesListing = void 0;
  if (requestContext.env !== void 0) {
    requestContext.env.agentConversationNotesFolder = "";
  }
  return requestContext;
}
function applyParentFieldFallbacks(requestContext, parentCustomSubagents, parentProjectFolder) {
  if (requestContext.customSubagentsInfoComplete === false && parentCustomSubagents !== void 0) {
    requestContext.customSubagents = [...parentCustomSubagents];
    requestContext.customSubagentsInfoComplete = true;
  }
  if (!requestContext.env?.projectFolder && parentProjectFolder !== void 0) {
    requestContext.env ??= new RequestContextEnv();
    requestContext.env.projectFolder = parentProjectFolder;
  }
}
function withParentRequestContext(resources, parentRequestContext) {
  if (parentRequestContext === void 0) {
    return resources;
  }
  return new ListableCombinedResourceAccessor(resources, [resourceEntry(requestContextExecutorResource, {
    async execute() {
      return new RequestContextResult({
        result: {
          case: "success",
          value: new RequestContextSuccess({
            requestContext: sanitizeParentRequestContextForChild(parentRequestContext)
          })
        }
      });
    }
  })]);
}
async function embedHostedChildRequestContext(args) {
  const {
    ctx,
    action,
    resources,
    notesSessionId,
    parentRequestContext,
    parentCustomSubagents,
    parentProjectFolder
  } = args;
  const requestContextAction = getRequestContextAction(action);
  if (requestContextAction === void 0 || requestContextAction.requestContext !== void 0) {
    return;
  }
  const logMeta = {
    childSessionId: notesSessionId,
    actionCase: action.action.case,
    usedParentRequestContext: parentRequestContext !== void 0
  };
  try {
    let requestContext;
    if (parentRequestContext !== void 0) {
      requestContext = sanitizeParentRequestContextForChild(parentRequestContext);
    } else {
      const executor = resources.get(requestContextExecutorResource);
      if (executor === void 0) {
        logger130.warn(ctx, "Hosted child turn runs without request context: executor missing", logMeta);
        return;
      }
      const result = await executor.execute(ctx, new RequestContextArgs({
        notesSessionId
      }));
      requestContext = result.result.case === "success" ? result.result.value.requestContext : void 0;
      if (requestContext === void 0) {
        logger130.warn(ctx, "Hosted child turn runs without request context: executor returned none", {
          ...logMeta,
          resultCase: result.result.case
        });
        return;
      }
    }
    applyParentFieldFallbacks(requestContext, parentCustomSubagents, parentProjectFolder);
    requestContextAction.requestContext = requestContext;
  } catch (error3) {
    logger130.warn(ctx, "Hosted child turn runs without request context: fetch failed", {
      ...logMeta,
      error: String(error3)
    });
  }
}
var logger130;
var init_hosted_child_request_context = __esm({
  "../agent-host/dist/engine/hosted-child-request-context.js"() {
    "use strict";

    init_dist9();
    init_dist8();
    init_dist();
    init_request_context_exec_pb();
    init_merge_request_context_overlay();
    logger130 = createLogger("agent-host:hosted-child-request-context");
  }
});
async function runTurn(options2) {
  const conversationActionManager = options2.conversationActionManager ?? new ControlledConversationActionManager();
  if (options2.action.action.case === "userMessageAction") {
    options2.action.action.value.sendToInteractionListener = true;
  }
  await options2.adapter.run({
    ctx: options2.ctx,
    conversationState: options2.conversationState,
    action: options2.action,
    modelDetails: options2.modelDetails,
    interactionListener: options2.interactionListener,
    resources: options2.resources,
    blobStore: options2.blobStore,
    conversationActionManager,
    checkpointHandler: options2.checkpointHandler,
    mcpTools: options2.mcpTools ?? [],
    runOptions: options2.runOptions
  });
  return {
    conversationActionManager
  };
}
var init_turn_runner2 = __esm({
  "../agent-host/dist/engine/turn-runner.js"() {
    "use strict";

    init_dist7();
  }
});
async function runSession(options2) {
  const [runCtx] = options2.ctx.withCancel();
  let currentState = options2.initialState ?? new ConversationStateStructure();
  const checkpointHandler = {
    async handleCheckpoint(_ctx, checkpoint) {
      currentState = checkpoint;
      await options2.onCheckpoint?.(checkpoint);
    },
    getLatestCheckpoint() {
      return currentState;
    }
  };
  const modelDetails = options2.modelDetails ?? (options2.runOptions?.requestedModel === void 0 ? createDefaultModelDetails() : void 0);
  const runOptions = {
    conversationId: options2.conversationId,
    ...options2.runOptions,
    subagentModelOverrides: options2.runOptions?.subagentModelOverrides ?? []
  };
  await runTurn({
    ctx: runCtx,
    adapter: options2.adapter,
    conversationState: currentState,
    action: options2.initialAction,
    modelDetails,
    interactionListener: options2.interactionListener,
    resources: options2.resources,
    blobStore: options2.blobStore,
    checkpointHandler,
    mcpTools: options2.mcpTools,
    runOptions,
    conversationActionManager: options2.conversationActionManager
  });
  return {
    finalState: currentState
  };
}
var init_session_runner = __esm({
  "../agent-host/dist/engine/session-runner.js"() {
    "use strict";

    init_agent_pb();
    init_default_model();
    init_turn_runner2();
  }
});
function createInMemoryAgentStore(agentId, blobStore = new InMemoryBlobStore()) {
  const metadataStore = new InMemoryTypedStore();
  const metadata = getDefaultAgentMetadata(agentId);
  const agentStore = new AgentStore(blobStore, metadataStore);
  agentStore.setMetadata("agentId", metadata.agentId);
  agentStore.setMetadata("latestRootBlobId", metadata.latestRootBlobId);
  agentStore.setMetadata("name", metadata.name);
  agentStore.setMetadata("createdAt", metadata.createdAt);
  agentStore.setMetadata("mode", metadata.mode);
  agentStore.setMetadata("isRunEverything", metadata.isRunEverything);
  agentStore.setMetadata("lastUsedModel", metadata.lastUsedModel);
  agentStore.setMetadata("lastDebugServerPort", metadata.lastDebugServerPort);
  agentStore.setMetadata("currentPlanUri", metadata.currentPlanUri);
  return agentStore;
}
function createAgentSessionStore(agentId, blobStore, initialState) {
  const resolvedAgentId = agentId ?? crypto.randomUUID();
  const agentStore = createInMemoryAgentStore(resolvedAgentId, blobStore);
  let latestState = initialState ?? agentStore.getConversationStateStructure();
  return {
    getConversationState() {
      return latestState;
    },
    getBlobStore() {
      return agentStore.getBlobStore();
    },
    async handleCheckpoint(ctx, checkpoint) {
      latestState = checkpoint;
      await agentStore.handleCheckpoint(ctx, checkpoint);
    },
    async createFork(_ctx, args) {
      return createAgentSessionStore(args.sessionId, agentStore.getBlobStore());
    }
  };
}
var init_store = __esm({
  "../agent-host/dist/engine/store.js"() {
    "use strict";

    init_dist5();
  }
});
async function nodeFileWriter(filePath, content) {
  await (0, import_promises52.mkdir)((0, import_node_path95.dirname)(filePath), {
    recursive: true
  });
  await (0, import_promises52.writeFile)(filePath, content, "utf-8");
}
function createSubagentTranscriptWriter(options2) {
  const spec = options2.spec;
  if (spec === void 0) {
    return void 0;
  }
  const projectDir = typeof spec.projectDir === "function" ? spec.projectDir() : spec.projectDir;
  if (!projectDir) {
    return void 0;
  }
  return new SubagentTranscriptWriter({
    projectDir,
    conversationId: options2.conversationId,
    parentConversationId: options2.parentConversationId,
    blobStore: options2.blobStore
  });
}
var import_promises52, import_node_path95, logger131, SubagentTranscriptWriter;
var init_subagent_transcript_writer = __esm({
  "../agent-host/dist/engine/subagent-transcript-writer.js"() {
    "use strict";

    import_promises52 = require("node:fs/promises");
    import_node_path95 = require("node:path");
    init_dist18();
    init_dist();
    logger131 = createLogger("agent-host:subagent-transcript-writer");
    SubagentTranscriptWriter = class {
      constructor(options2) {
        this.writeChain = Promise.resolve();
        this.conversationId = options2.conversationId;
        const pathResolver = (conversationId, ext2) => (0, import_node_path95.join)(options2.projectDir, getTranscriptRelativePath({
          conversationId,
          ext: ext2,
          kind: "subagent",
          parentConversationId: options2.parentConversationId
        }));
        this.transcriptPath = pathResolver(options2.conversationId, "jsonl");
        this.transcriptStore = new TranscriptStore(options2.projectDir, options2.blobStore, nodeFileWriter, {
          writeText: false,
          writeJsonl: true,
          pathResolver
        });
      }
      getTranscriptPath() {
        return this.transcriptPath;
      }
      async ensureTranscriptFile(ctx) {
        let ensuredPath;
        await this.enqueueWrite(ctx, async () => {
          await (0, import_promises52.mkdir)((0, import_node_path95.dirname)(this.transcriptPath), {
            recursive: true
          });
          await (0, import_promises52.writeFile)(this.transcriptPath, "", {
            flag: "a"
          });
          ensuredPath = this.transcriptPath;
        });
        return ensuredPath;
      }
      writeFromState(ctx, state) {
        void this.enqueueWrite(ctx, async () => {
          await this.transcriptStore.writeFromStateFull(ctx, state, this.conversationId);
        });
      }
      writeTurnEnded(ctx, state, turnEnded) {
        return this.enqueueWrite(ctx, async () => {
          await this.transcriptStore.writeFromStateFull(ctx, state, this.conversationId, {
            turnEnded
          });
        });
      }
      waitForPendingWrites() {
        return this.writeChain;
      }
      enqueueWrite(ctx, operation) {
        this.writeChain = this.writeChain.then(async () => {
          try {
            await operation();
          } catch (error3) {
            logger131.warn(ctx, "Subagent transcript write failed", {
              conversationId: this.conversationId,
              error: String(error3)
            });
          }
        });
        return this.writeChain;
      }
    };
  }
});