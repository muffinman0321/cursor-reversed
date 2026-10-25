var init_routing_adapter = __esm({
  "../agent-host/dist/harness-host/routing-adapter.js"() {
    "use strict";

    import_node_v8 = require("node:v8");
    init_dist9();
    init_dist2();
    init_dist();
    init_local_loop_turn_telemetry();
    init_api_constants();
    init_clock();
    init_error_message();
    init_connect_transport2();
    init_fail_safe_metrics();
    init_loader4();
    logger123 = createLogger("HarnessRoutingAdapter");
    MODULE_FAULTS_BEFORE_REVERT = 3;
    MODULE_FAULT_WINDOW = 5;
    MODULE_FAULT_METRIC = "agent_host.module.fault";
    MODULE_REVERT_METRIC = "agent_host.module.revert";
    MODULE_RERUN_METRIC = "agent_host.module.rerun";
    MODULE_FAULT_TITLE = "Request Failed";
    MODULE_FAULT_DETAIL = "The agent stopped because of an internal error. Try again.";
    RETRIES_ON_FLOOR_KEPT = 64;
    MODULE_RERUN_DELAY_METRIC = "agent_host.module.rerun_delay_ms";
    MODULE_QUIET_STOP_METRIC = "agent_host.module.quiet_stop";
    MODULE_HOST_LOST_METRIC = "agent_host.module.host_lost";
    MODULE_TURN_METRIC = "agent_host.module.turn";
    MODULE_LOAD_METRIC = "agent_host.module.load";
    MODULE_SWAP_METRIC = "agent_host.module.swap_ms";
    MODULE_HEAP_METRIC = "agent_host.module.heap_mb";
    MODULE_PICKUP_DELAY_METRIC = "agent_host.module.pickup_delay_ms";
    MODULE_SERVE_METRIC = "agent_host.module.serve";
    MODULE_WRITE_FAILED_METRIC = "agent_host.module.write_failed";
    HARNESS_REVISION_TAG = String(HARNESS_INTERFACE_REVISION);
    STATICALLY_LINKED_MODULE_TAGS = moduleTags({
      generation: "static",
      source: "static"
    }, void 0, void 0);
    HarnessRoutingAdapter = class {
      constructor(options2) {
        this.disposed = false;
        this.recentTurns = new Map();
        this.retriesOnFloor = new Map();
        this.onRevert = options2.onRevert;
        this.loader = options2.loader;
        this.compose = options2.compose;
        this.log = options2.log;
        this.sink = failSafeMetrics(options2.metrics, options2.log);
        this.logContext = options2.logContext ?? createContext;
        this.disposeShared = options2.disposeShared;
        this.clock = options2.clock ?? realHarnessClock;
        this.now = options2.now ?? (() => performance.now());
        this.stopCounting = [this.loader.onDidLoad(({
          module: module2,
          channel,
          sequence,
          verdict,
          reason,
          when
        }) => this.sink.increment(MODULE_LOAD_METRIC, {
          verdict,
          reason,
          when,
          ...moduleTags(module2, channel, sequence)
        })), this.loader.onDidServe(({
          module: module2,
          channel,
          sequence,
          cause,
          when,
          refused,
          currentChangedAt
        }) => {
          const tags = {
            cause,
            when,
            ...(refused === void 0 ? {} : {
              verdict: refused.verdict,
              reason: refused.reason
            }),
            ...moduleTags(module2, channel, sequence)
          };
          this.sink.increment(MODULE_SERVE_METRIC, tags);
          if (currentChangedAt !== void 0) {
            this.sink.distribution(MODULE_PICKUP_DELAY_METRIC, Math.max(0, Math.round(Date.now() - currentChangedAt)), tags);
          }
        }), this.loader.onDidFailToWrite(({
          file,
          code,
          channel
        }) => this.sink.increment(MODULE_WRITE_FAILED_METRIC, {
          file,
          code,
          module_channel: channel ?? "unknown"
        })), this.loader.onDidRevert(revert => this.countLoaderRevert(revert)), this.loader.onDidLoseHost(({
          generation,
          phase,
          channel,
          sequence
        }) => this.sink.increment(MODULE_HOST_LOST_METRIC, {
          phase,
          ...moduleTags({
            generation,
            source: "installed"
          }, channel, sequence)
        }))];
      }
      countLoaderRevert({
        module: module2,
        channel,
        sequence,
        trigger,
        fallback: fallback3
      }) {
        this.log(`${module2.label} (${shortGeneration(module2.generation)}) ${trigger === "crash_loop" ? "kept killing extension hosts" : "was reverted by another window"}; serving ${describeHarness(fallback3)}`);
        const tags = {
          error_class: trigger === "crash_loop" ? "host_lost" : "none",
          trigger,
          late_faults: "0",
          ...moduleTags(module2, channel, sequence)
        };
        this.sink.increment(MODULE_REVERT_METRIC, tags);
        this.warn(this.logContext(), "Agent host module reverted", {
          ...tags,
          fallback_version: fallback3.generation.slice(0, 12),
          fallback_serving: fallback3.source === "installed" ? "module" : "static"
        });
        this.tellOfRevert({
          label: module2.label,
          version: module2.generation.slice(0, 12),
          channel,
          fallback: {
            label: fallback3.label,
            version: fallback3.generation.slice(0, 12),
            builtIn: fallback3.source !== "installed"
          },
          trigger
        });
        const slot = this.slot;
        if (slot !== void 0 && slot.harness.info.generation === module2.generation) {
          this.slot = void 0;
          this.retire(slot);
        }
      }
      activeHarness() {
        return (this.slot?.harness ?? this.loader.current()).info;
      }
      async run(options2) {
        if (this.disposed) {
          throw new Error("HarnessRoutingAdapter is disposed");
        }
        const startedAt = this.now();
        let faulted;
        try {
          const slot = this.slotForTurn(this.pollSlot(startedAt), options2);
          const retry2 = this.takeRetryOnFloor(options2, slot);
          if (retry2 !== void 0) {
            await this.runOnFloor(options2, floor2 => `running the next turn of a conversation on ${floor2} after a late module fault on ${retry2.tags.module_version ?? "?"}`, {
              after: "late_fault",
              error_class: retry2.errorClass,
              ...retry2.tags
            }, {
              countsAsTurn: true
            });
            return;
          }
          faulted = slot.harness;
          this.sink.increment(MODULE_TURN_METRIC, this.tagsOf(slot.harness));
          await this.runOn(slot, options2);
        } catch (error3) {
          if (!(error3 instanceof HarnessModuleFaultError)) {
            throw error3;
          }
          if (error3.module.source !== "installed" || faulted === void 0) {
            throw surfaced(error3);
          }
          if (!error3.early) {
            this.keepRetryOnFloor(options2, {
              generation: error3.module.generation,
              errorClass: error3.errorClass,
              tags: this.tagsOf(faulted)
            });
            throw surfaced(error3);
          }
          options2.conversationActionManager.reopen();
          const module2 = describeHarness(error3.module);
          await this.runOnFloor(options2, floor2 => `running the turn again on ${floor2} after an early module fault on ${module2}`, {
            after: "early_fault",
            error_class: error3.errorClass,
            ...this.tagsOf(faulted)
          }, {
            countsAsTurn: false,
            waitingSince: startedAt
          });
        }
      }
      async runOnFloor(options2, logLine, {
        after,
        ...delayTags
      }, {
        countsAsTurn,
        waitingSince
      }) {
        const rerunTags = {
          ...(after === void 0 ? {} : {
            after
          }),
          ...delayTags
        };
        const started = this.now();
        const floor2 = this.composeSlot(this.loader.floor());
        this.measureSwap(floor2, {
          started,
          when: "rerun",
          from: "module"
        });
        floor2.retired = true;
        this.log(logLine(describeHarness(floor2.harness.info)));
        if (countsAsTurn) {
          this.sink.increment(MODULE_TURN_METRIC, this.tagsOf(floor2.harness));
        }
        if (waitingSince !== void 0) {
          this.sink.distribution(MODULE_RERUN_DELAY_METRIC, this.now() - waitingSince, delayTags);
        }
        try {
          await this.runOn(floor2, options2);
        } catch (rerunError) {
          const result = rerunError instanceof CancelledError ? "aborted" : "failed";
          this.sink.increment(MODULE_RERUN_METRIC, {
            ...rerunTags,
            result
          });
          throw rerunError instanceof HarnessModuleFaultError ? surfaced(rerunError) : rerunError;
        }
        this.sink.increment(MODULE_RERUN_METRIC, {
          ...rerunTags,
          result: "ok"
        });
      }
      keepRetryOnFloor(options2, retry2) {
        const conversationId = options2.runOptions.conversationId;
        if (conversationId === void 0 || conversationId === "") {
          return;
        }
        this.retriesOnFloor.delete(conversationId);
        this.retriesOnFloor.set(conversationId, retry2);
        for (const oldest of this.retriesOnFloor.keys()) {
          if (this.retriesOnFloor.size <= RETRIES_ON_FLOOR_KEPT) {
            break;
          }
          this.retriesOnFloor.delete(oldest);
        }
      }
      takeRetryOnFloor(options2, slot) {
        const conversationId = options2.runOptions.conversationId;
        const retry2 = conversationId === void 0 ? void 0 : this.retriesOnFloor.get(conversationId);
        if (retry2 === void 0 || conversationId === void 0) {
          return void 0;
        }
        this.retriesOnFloor.delete(conversationId);
        const serving = slot.harness.info;
        return serving.source === "installed" && serving.generation === retry2.generation ? retry2 : void 0;
      }
      pollSlot(started) {
        const poll = this.loader.poll();
        if (poll.rejected !== void 0) {
          this.log(`pinned generation ${shortGeneration(poll.rejected.generation)} rejected (${poll.rejected.reason}); serving ${describeHarness(poll.active.info)}`);
        }
        return this.slotFor(poll.active, started);
      }
      slotFor(active, started) {
        const slot = this.slot;
        if (slot !== void 0 && slot.harness.harness === active.harness) {
          return slot;
        }
        const next = this.composeSlot(active);
        this.loader.markComposed(next.harness.harness);
        this.slot = next;
        const from2 = this.composedOn;
        this.composedOn = active.info;
        if (slot !== void 0) {
          this.retire(slot);
        } else {
          this.releaseUncomposed(next.harness.harness);
        }
        this.measureSwap(next, {
          started,
          when: from2 === void 0 ? "start" : "turn",
          from: swappedFrom(from2)
        });
        return next;
      }
      measureSwap(slot, {
        started,
        when,
        from: from2
      }) {
        const elapsedMs2 = Math.round(this.now() - started);
        const tags = this.tagsOf(slot.harness);
        this.sink.distribution(MODULE_SWAP_METRIC, elapsedMs2, {
          when,
          result: slot.composeFailed ? "compose_failed" : "ok",
          from: from2,
          ...tags
        });
        const live = this.loader.serving().length;
        this.sink.distribution(MODULE_HEAP_METRIC, toMb((0, import_node_v8.getHeapStatistics)().used_heap_size), {
          live: live >= 3 ? "3+" : String(live),
          when,
          module_channel: tags.module_channel ?? "unknown",
          serving: tags.serving ?? "static"
        });
      }
      slotForTurn(slot, options2) {
        if (slot.harness.info.source !== "installed" || slot.harness.capabilities.has(HARNESS_CAPABILITIES.seamRunOptions) || !isSubagentRun(options2.runOptions)) {
          return slot;
        }
        if (slot.standIn === void 0) {
          slot.standIn = this.composeSlot(this.loader.floor());
          this.log(`serving child turns on ${describeHarness(slot.standIn.harness.info)}: ${describeHarness(slot.harness.info)} does not announce ${HARNESS_CAPABILITIES.seamRunOptions}`);
        }
        return slot.standIn;
      }
      composeSlot(active) {
        let adapter;
        let composeFailed = false;
        try {
          adapter = this.compose(active, droppedFaults => {
            for (const fault of droppedFaults ?? []) {
              this.log(`module fault on ${describeHarness(fault.module)} after the turn completed: ${fault.errorClass}: ${fault.reason}`);
              const tags = {
                timing: "after_turn",
                error_class: fault.errorClass,
                ...this.tagsOf(active)
              };
              this.sink.increment(MODULE_FAULT_METRIC, tags);
              this.warn(this.logContext(), "Agent host module fault", tags);
            }
            this.countTurn(active.info.generation, {
              fault: false,
              late: false
            });
            this.loader.markServed(active.info);
          }, quietMs => {
            this.log(`turn on ${describeHarness(active.info)} stopped after ${Math.round(quietMs / 1e3)} s with only heartbeats crossing`);
            this.sink.increment(MODULE_QUIET_STOP_METRIC, {
              quiet: quietBucket(quietMs),
              ...this.tagsOf(active)
            });
          });
          this.log(`composed managed-local adapter on ${describeHarness(active.info)}`);
        } catch (error3) {
          this.log(`composition on ${describeHarness(active.info)} failed: ${errorMessage(error3)}`);
          adapter = {
            run: () => Promise.reject(error3),
            dispose: () => {}
          };
          composeFailed = true;
        }
        return {
          adapter,
          harness: active,
          composeFailed,
          inFlight: 0,
          retired: false,
          disposed: false
        };
      }
      releaseUncomposed(keep) {
        for (const generation of this.loader.releaseExcept(keep)) {
          this.log(`released generation ${shortGeneration(generation)} loaded before this host composed it`);
        }
      }
      retire(slot) {
        for (const each of withStandIn(slot)) {
          this.log(`retiring ${describeHarness(each.harness.info)}`);
          each.retired = true;
          this.release(each);
        }
      }
      async runOn(slot, options2) {
        slot.inFlight += 1;
        this.log(`turn -> ${describeHarness(slot.harness.info)}, model=${options2.runOptions.requestedModel?.modelId || options2.modelDetails?.modelId || "?"}`);
        this.loader.turnStarted(slot.harness.info);
        const observed = observeTurnTransportMode(options2);
        try {
          await slot.adapter.run(observed.options);
        } catch (error3) {
          if (error3 instanceof HarnessModuleFaultError) {
            this.countFault(error3, slot.harness, options2.ctx, observed.transportMode());
          }
          throw error3;
        } finally {
          this.loader.turnSettled(slot.harness.info);
          slot.inFlight -= 1;
          if (slot.retired) {
            this.release(slot);
          }
        }
      }
      countTurn(generation, turn) {
        const turns = [...(this.recentTurns.get(generation) ?? []), turn].slice(-MODULE_FAULT_WINDOW);
        this.recentTurns.set(generation, turns);
        return turns;
      }
      countFault(fault, active, ctx, transportMode) {
        const {
          generation
        } = fault.module;
        const turns = this.countTurn(generation, {
          fault: true,
          late: !fault.early
        });
        const faults = turns.filter(turn => turn.fault);
        const inARow = turns.length - 1 - turns.findLastIndex(turn => !turn.fault);
        const timing = fault.early ? "early" : "late";
        this.log(`module fault on ${describeHarness(fault.module)}: ${fault.errorClass}, ${timing}, ${inARow} in a row, ${faults.length} of the last ${turns.length}: ${fault.reason}`);
        const faultTags = {
          timing,
          error_class: fault.errorClass,
          transport_mode: transportMode,
          ...this.tagsOf(active)
        };
        this.sink.increment(MODULE_FAULT_METRIC, faultTags);
        this.warn(ctx, "Agent host module fault", {
          ...faultTags,
          in_a_row: inARow,
          in_window: faults.length
        });
        if (faults.length < MODULE_FAULTS_BEFORE_REVERT || fault.module.source !== "installed") {
          return;
        }
        this.recentTurns.delete(generation);
        const inARowTripped = inARow >= MODULE_FAULTS_BEFORE_REVERT;
        const why = inARowTripped ? `${inARow} module faults in a row` : `${faults.length} module faults in its last ${turns.length} turns`;
        const trigger = inARowTripped ? "in_a_row" : "window";
        const fallback3 = this.loader.markIncompatible({
          generation,
          reason: `${why}, the last ${fault.errorClass}: ${fault.reason}`,
          revert: {
            label: fault.module.label,
            trigger
          }
        });
        if (fallback3 === void 0) {
          return;
        }
        this.log(`reverted ${describeHarness(fault.module)} for every window on this machine after ${why}; serving ${describeHarness(fallback3.info)}`);
        const revertTags = {
          error_class: fault.errorClass,
          trigger,
          late_faults: String(faults.filter(turn => turn.late).length),
          ...this.tagsOf(active)
        };
        this.sink.increment(MODULE_REVERT_METRIC, revertTags);
        this.warn(ctx, "Agent host module reverted", {
          ...revertTags,
          fallback_version: fallback3.info.generation.slice(0, 12),
          fallback_serving: fallback3.info.source === "installed" ? "module" : "static"
        });
        this.tellOfRevert({
          label: fault.module.label,
          version: generation.slice(0, 12),
          channel: active.channel,
          fallback: {
            label: fallback3.info.label,
            version: fallback3.info.generation.slice(0, 12),
            builtIn: fallback3.info.source !== "installed"
          },
          trigger
        });
        const slot = this.slot;
        if (slot !== void 0 && slot.harness.info.generation === generation) {
          this.slot = void 0;
          this.retire(slot);
        }
      }
      tellOfRevert(revert) {
        try {
          this.onRevert?.(revert);
        } catch (error3) {
          this.log(`revert not told: ${errorMessage(error3)}`);
        }
      }
      tagsOf(active) {
        return moduleTags(active.info, active.channel, active.sequence);
      }
      warn(ctx, message, metadata) {
        try {
          logger123.warn(ctx, message, metadata);
        } catch (error3) {
          this.log(`"${message}" not logged: ${errorMessage(error3)}`);
        }
      }
      release(slot) {
        if (slot.disposed || slot.inFlight > 0) {
          return;
        }
        try {
          this.disposeSlot(slot);
          this.log(`released ${describeHarness(slot.harness.info)}; ${this.footprint()}`);
          this.logFootprintAfterGc(slot.harness.info);
        } catch (error3) {
          this.log(`dispose of ${describeHarness(slot.harness.info)} threw: ${errorMessage(error3)}`);
        }
      }
      footprint() {
        const {
          heapUsed,
          rss
        } = process.memoryUsage();
        const live = this.loader.serving().length;
        return `heapUsed ${toMb(heapUsed)} MB, rss ${toMb(rss)} MB, installed generations live: ${live}`;
      }
      logFootprintAfterGc(released) {
        const gc = globalThis.gc;
        if (typeof gc !== "function") {
          return;
        }
        this.clock.schedule(0, () => {
          try {
            gc();
            this.log(`after gc, ${describeHarness(released)} released: ${this.footprint()}`);
          } catch (error3) {
            this.log(`gc after release threw: ${errorMessage(error3)}`);
          }
        });
      }
      disposeSlot(slot) {
        slot.disposed = true;
        try {
          slot.adapter.dispose();
        } finally {
          if (this.loader.current().harness !== slot.harness.harness) {
            this.loader.release(slot.harness);
          }
        }
      }
      dispose() {
        if (this.disposed) {
          return;
        }
        this.disposed = true;
        for (const stop of this.stopCounting) {
          stop();
        }
        const slot = this.slot;
        this.slot = void 0;
        let firstError;
        for (const each of slot === void 0 ? [] : withStandIn(slot)) {
          if (!each.disposed) {
            try {
              this.disposeSlot(each);
            } catch (error3) {
              firstError ??= error3;
            }
          }
        }
        try {
          this.disposeShared?.();
        } catch (error3) {
          firstError ??= error3;
        }
        if (firstError !== void 0) {
          throw firstError;
        }
      }
    };
  }
});
function lendHostServices(module2, host) {
  const tags = moduleTags(module2.info, module2.channel, module2.sequence);
  const {
    metrics,
    loopLogContext
  } = host;
  const tagged = record3 => metric => {
    try {
      record3({
        ...metric,
        tags: {
          ...tags,
          ...metric.tags
        }
      });
    } catch (error3) {
      host.log(`${metric.stat} not emitted: ${errorMessage(error3)}`);
    }
  };
  return {
    backendTransport: host.backendTransport,
    getPrivacyModeEnum: host.getPrivacyModeEnum,
    ...(host.checkFeatureGate === void 0 ? {} : {
      checkFeatureGate: host.checkFeatureGate
    }),
    spanAttributes: tags,
    log: line => {
      const {
        logger: logger157
      } = line;
      if (logger157 === void 0 || !LOG_LEVELS.has(line.level)) {
        host.log(formatHarnessLogLine(line));
        return;
      }
      const ctx = loopLogContext();
      ctx.get(loggerKey).log(ctx, {
        level: line.level,
        message: line.message,
        timestamp: new Date(),
        context: ctx,
        logger: logger157,
        metadata: {
          ...tags,
          ...fieldsOf(line.metadata)
        },
        ...(line.error === void 0 ? {} : {
          error: errorOf(line.error, line)
        })
      });
    },
    metrics: {
      increment: tagged(metric => metrics?.increment?.(metric)),
      distribution: tagged(metric => metrics?.distribution(metric)),
      gauge: tagged(metric => metrics?.gauge?.(metric))
    },
    holdTurnFailure: host.turnFailureHolds.lend(host.log)
  };
}
function fieldsOf(metadata) {
  return metadata === void 0 ? {} : parseJsonObject3(metadata) ?? {
    metadata
  };
}
function errorOf(rendered, line) {
  const error3 = new Error(line.errorMessage ?? rendered.split("\n", 1)[0]);
  if (line.errorName !== void 0) {
    error3.name = line.errorName;
  }
  error3.stack = rendered;
  return error3;
}
function formatHarnessLogLine(line) {
  const level = line.level === "info" ? "" : `${line.level} `;
  const logger157 = line.logger === void 0 ? "" : `${line.logger}: `;
  const metadata = line.metadata === void 0 ? "" : ` ${line.metadata}`;
  const error3 = line.error === void 0 ? "" : ` error=${line.error}`;
  return `${level}${logger157}${line.message}${metadata}${error3}`;
}
var LOG_LEVELS;
var init_host_services = __esm({
  "../agent-host/dist/harness-host/host-services.js"() {
    "use strict";

    init_dist();
    init_api_constants();
    init_error_message();
    init_json_object();
    init_routing_adapter();
    LOG_LEVELS = new Set(HARNESS_LOG_LEVELS);
  }
});
function isSequence(value) {
  return value !== void 0 && Number.isSafeInteger(value) && value >= 0;
}
var STATICALLY_LINKED_MODULE, ServingModuleTracker;
var init_serving_module = __esm({
  "../agent-host/dist/harness-host/serving-module.js"() {
    "use strict";

    init_dist2();
    init_error_message();
    STATICALLY_LINKED_MODULE = {
      generation: AGENT_HOST_MODULE_STATIC_GENERATION,
      source: "static",
      commit: void 0,
      builtAt: void 0
    };
    ServingModuleTracker = class {
      constructor(log5, now2 = Date.now) {
        this.log = log5;
        this.now = now2;
        this.listeners = new Set();
      }
      current() {
        return this.serving;
      }
      onDidChange(listener) {
        this.listeners.add(listener);
        return () => this.listeners.delete(listener);
      }
      serve(module2, channel, cause, sequence) {
        const shared = agentHostModuleIdentity(module2, channel);
        if (shared === void 0) {
          this.log(`serving module ${module2.generation.slice(0, 12)} has no telemetry identity`);
          this.set(void 0);
          return;
        }
        const numbered = module2.source === "installed" && isSequence(sequence);
        const identity = {
          ...shared,
          ...(numbered ? {
            sequence
          } : {})
        };
        const previous = this.serving;
        const sameModule = previous !== void 0 && previous.identity.generation === identity.generation && previous.identity.source === identity.source;
        if (sameModule && previous.cause === cause && previous.identity.channel === identity.channel) {
          return;
        }
        this.set({
          identity,
          cause,
          since: sameModule ? previous.since : this.now()
        });
      }
      follow(loader2) {
        const now2 = loader2.servedNow();
        if (now2 !== void 0) {
          this.serve(now2.module, now2.channel, now2.cause, now2.sequence);
        }
        return loader2.onDidServe(({
          module: module2,
          channel,
          cause,
          sequence
        }) => this.serve(module2, channel, cause, sequence));
      }
      clear() {
        if (this.serving !== void 0) {
          this.set(void 0);
        }
      }
      set(serving) {
        this.serving = serving;
        for (const listener of this.listeners) {
          try {
            listener(serving);
          } catch (error3) {
            this.log(`serving module change not reported: ${errorMessage(error3)}`);
          }
        }
      }
    };
  }
});
function isUuid(value) {
  return UUID_PATTERN2.test(value);
}
var UUID_PATTERN2;
var init_uuid = __esm({
  "../agent-host/dist/engine/uuid.js"() {
    "use strict";

    UUID_PATTERN2 = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  }
});
function resolveSubagentAgentMode(args) {
  if (args.resumeAgentId && args.mode === TaskMode.UNSPECIFIED && !args.readonly) {
    return AgentMode.UNSPECIFIED;
  }
  if (args.mode === TaskMode.PLAN) {
    return AgentMode.PLAN;
  }
  return args.readonly ? AgentMode.ASK : AgentMode.AGENT;
}
function getInlineVideoBytes(video) {
  switch (video.dataOrBlobId?.case) {
    case "data":
      return video.dataOrBlobId.value.length;
    case "blobIdWithData":
      return video.dataOrBlobId.value.data.length;
    default:
      return 0;
  }
}
function getTotalInlineVideoBytes(selectedContext) {
  let total = 0;
  for (const video of selectedContext.selectedVideos ?? []) {
    total += getInlineVideoBytes(video);
  }
  return total;
}
function validateWatchVideoAttachments(args) {
  if (args.subagentType !== WATCH_VIDEO_SUBAGENT_TYPE || args.selectedContext === void 0) {
    return;
  }
  const selectedVideos = args.selectedContext.selectedVideos ?? [];
  if (selectedVideos.length > MAX_WATCH_VIDEO_ATTACHMENTS) {
    throw new Error(`Video attachments are limited to ${MAX_WATCH_VIDEO_ATTACHMENTS} files.`);
  }
  const totalInlineBytes = getTotalInlineVideoBytes(args.selectedContext);
  if (totalInlineBytes > MAX_WATCH_VIDEO_INLINE_BYTES) {
    throw new Error(`Video attachments exceed maximum total inline size of ${MAX_WATCH_VIDEO_INLINE_BYTES} bytes (${Math.round(MAX_WATCH_VIDEO_INLINE_BYTES / 1024 / 1024)}MB).`);
  }
}
function resolveMaxRunningLocalChildren(configured, fallback3) {
  if (typeof configured === "number" && Number.isFinite(configured) && configured >= 1) {
    return Math.floor(configured);
  }
  return fallback3;
}
function resolveSubagentExecutionTarget(environment) {
  switch (environment) {
    case SubagentExecutionEnvironment.UNSPECIFIED:
    case SubagentExecutionEnvironment.LOCAL:
      return "local";
    case SubagentExecutionEnvironment.CLOUD:
      return "cloud";
    default:
      throw new Error(`Unsupported subagent execution environment: ${environment}`);
  }
}
function getBackgroundTitle(args, agentId) {
  const prompt = args.prompt?.trim();
  if (prompt) {
    const newlineIndex = prompt.indexOf("\n");
    const firstLine = newlineIndex === -1 ? prompt : prompt.slice(0, newlineIndex);
    return firstLine.slice(0, 80);
  }
  return `Subagent ${agentId.slice(0, 8)}`;
}
function toCompletionStatus(outcome) {
  switch (outcome.status) {
    case "completed":
    case "background":
      return "success";
    case "aborted":
      return "aborted";
    case "error":
      return "error";
    default:
      {
        const _exhaustive = outcome;
        return _exhaustive;
      }
  }
}
function getCompletionDetail(outcome) {
  switch (outcome.status) {
    case "completed":
    case "background":
      return outcome.finalMessage?.trim() || void 0;
    case "aborted":
    case "error":
      return outcome.error;
    default:
      {
        const _exhaustive = outcome;
        return _exhaustive;
      }
  }
}
function assertValidResumeAgentId(resumeAgentId) {
  if (!isUuid(resumeAgentId)) {
    throw new Error(`Invalid resumeAgentId format: ${resumeAgentId}`);
  }
}
function buildHeadlessSubagentInteractionResponse(query) {
  const queryCase = query.query.case;
  switch (queryCase) {
    case "webSearchRequestQuery":
      return Responses.webSearchRejected(query.id, "Web search is not supported in headless subagent");
    case "webFetchRequestQuery":
      return Responses.webFetchRejected(query.id, "Web fetch is not supported in headless subagent");
    case "switchModeRequestQuery":
      return Responses.switchModeRejected(query.id, "Subagent mode switches are not supported in headless mode");
    case "askQuestionInteractionQuery":
      {
        const result = new AskQuestionResult({
          result: {
            case: "rejected",
            value: new AskQuestionRejected({
              reason: "Interactive questions are not supported in headless subagent mode"
            })
          }
        });
        return Responses.askQuestion(query.id, result);
      }
    default:
      throw new Error(`Unhandled interaction query type in headless subagent: ${String(queryCase)}`);
  }
}
function hostedChildIdentity(args) {
  const toolCallId = args.toolCallId.trim();
  if (!toolCallId) {
    return void 0;
  }
  return [toolCallId, args.resumeAgentId ?? "", args.forkAgentId ?? ""].join("\0");
}
function backgroundRunKey(agentId, runId) {
  return `${agentId}:${runId}`;
}
function dispatchSessionIds(query) {
  const parentSessionId = query.args.parentConversationId?.trim() || query.parentConversationId;
  const stampedRoot = query.args.rootParentConversationId?.trim() ?? "";
  const liveRoot = query.rootSessionId ?? "";
  if (stampedRoot.length > 0 && stampedRoot !== parentSessionId) {
    return {
      parentSessionId,
      rootSessionId: stampedRoot
    };
  }
  return {
    parentSessionId,
    rootSessionId: liveRoot || stampedRoot || parentSessionId
  };
}
async function resolveLocalSavedModelParameters(query) {
  const {
    args,
    maxMode,
    resolveSavedModelParameters
  } = query;
  if (resolveSavedModelParameters === void 0) {
    return [];
  }
  try {
    const saved = await resolveSavedModelParameters({
      ctx: query.ctx,
      ...dispatchSessionIds(query),
      modelId: args.modelId || DEFAULT_MODEL_ID,
      ...(maxMode === void 0 ? {} : {
        maxMode
      })
    });
    return saved ?? [];
  } catch {
    return [];
  }
}
async function resolvePromptWithRequiredGlobalCommands(query) {
  const {
    args,
    resolveRequiredGlobalCommands
  } = query;
  if (resolveRequiredGlobalCommands === void 0) {
    return args.prompt;
  }
  try {
    const commands = await resolveRequiredGlobalCommands({
      ctx: query.ctx,
      ...dispatchSessionIds(query),
      subagentType: args.subagentType
    });
    return prependRequiredGlobalCommands(args.prompt, commands ?? []);
  } catch {
    return args.prompt;
  }
}
async function resolveDispatchArgs(ctx, args, options2) {
  return new SubagentArgs({
    ...args,
    prompt: await resolvePromptWithRequiredGlobalCommands({
      ctx,
      args,
      resolveRequiredGlobalCommands: options2.resolveRequiredGlobalCommands,
      parentConversationId: options2.parentConversationId,
      rootSessionId: options2.rootSessionId
    })
  });
}
function buildChildrenCompletedMessage(completions, template) {
  const summaries = completions.map(completion => {
    const status = completion.success ? "SUCCESS" : "FAILED";
    return `## Agent ${completion.agentId} -- ${status}

${completion.finalMessage}`;
  }).join("\n\n---\n\n");
  return template.replace("{summaries}", summaries);
}
function isFollowupToExistingChild(args) {
  return Boolean(args.resumeAgentId) && hasSubagentPrompt(args.prompt);
}
function isInterruptFollowup(args) {
  return args.interrupt === true && isFollowupToExistingChild(args);
}
var WATCH_VIDEO_SUBAGENT_TYPE, MAX_WATCH_VIDEO_ATTACHMENTS, MAX_WATCH_VIDEO_INLINE_BYTES;
var init_subagent_run_contract = __esm({
  "../agent-host/dist/engine/subagent-run-contract.js"() {
    "use strict";

    init_dist7();
    init_dist8();
    init_agent_pb();
    init_ask_question_tool_pb();
    init_subagent_exec_pb();
    init_subagents_pb();
    init_default_model();
    init_uuid();
    WATCH_VIDEO_SUBAGENT_TYPE = "watchVideo";
    MAX_WATCH_VIDEO_ATTACHMENTS = 5;
    MAX_WATCH_VIDEO_INLINE_BYTES = 35 * 1024 * 1024;
  }
});
function effectiveTurnMaxMode(model) {
  return model?.requestedModel?.maxMode ?? model?.modelDetails?.maxMode;
}