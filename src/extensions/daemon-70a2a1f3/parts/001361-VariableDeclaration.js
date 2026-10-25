var __classPrivateFieldGet4, __classPrivateFieldSet3, _ModuleTurnFailureHold_held, _ModuleTurnFailureHold_superseded, _ModuleTurnFailureHold_current, _ModuleTurnFailureHold_endedCtx, _ModuleTurnFailureHolds_running, _ModuleTurnFailureHolds_ended, ModuleTurnFailureHold, ModuleTurnFailureHolds;
var init_module_turn_failure_holds = __esm({
  "../agent-host/dist/harness-host/module-turn-failure-holds.js"() {
    "use strict";

    init_local_loop_turn_telemetry();
    init_error_message();
    __classPrivateFieldGet4 = function (receiver, state, kind, f2) {
      if (kind === "a" && !f2) throw new TypeError("Private accessor was defined without a getter");
      if (typeof state === "function" ? receiver !== state || !f2 : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return kind === "m" ? f2 : kind === "a" ? f2.call(receiver) : f2 ? f2.value : state.get(receiver);
    };
    __classPrivateFieldSet3 = function (receiver, state, value, kind, f2) {
      if (kind === "m") throw new TypeError("Private method is not writable");
      if (kind === "a" && !f2) throw new TypeError("Private accessor was defined without a setter");
      if (typeof state === "function" ? receiver !== state || !f2 : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return kind === "a" ? f2.call(receiver, value) : f2 ? f2.value = value : state.set(receiver, value), value;
    };
    ModuleTurnFailureHold = class {
      constructor() {
        _ModuleTurnFailureHold_held.set(this, new LocalLoopTurnFailureHold());
        _ModuleTurnFailureHold_superseded.set(this, new Set());
        _ModuleTurnFailureHold_current.set(this, void 0);
        _ModuleTurnFailureHold_endedCtx.set(this, void 0);
      }
      beginAttempt(attemptRequestId) {
        if (attemptRequestId === __classPrivateFieldGet4(this, _ModuleTurnFailureHold_current, "f")) {
          return;
        }
        if (__classPrivateFieldGet4(this, _ModuleTurnFailureHold_current, "f") !== void 0) {
          __classPrivateFieldGet4(this, _ModuleTurnFailureHold_superseded, "f").add(__classPrivateFieldGet4(this, _ModuleTurnFailureHold_current, "f"));
        }
        __classPrivateFieldSet3(this, _ModuleTurnFailureHold_current, attemptRequestId, "f");
        __classPrivateFieldGet4(this, _ModuleTurnFailureHold_held, "f").dropHeld();
      }
      hold(attemptRequestId, record3) {
        if (__classPrivateFieldGet4(this, _ModuleTurnFailureHold_superseded, "f").has(attemptRequestId)) {
          return;
        }
        __classPrivateFieldGet4(this, _ModuleTurnFailureHold_held, "f").sink.book(record3);
        if (__classPrivateFieldGet4(this, _ModuleTurnFailureHold_endedCtx, "f") !== void 0) {
          __classPrivateFieldGet4(this, _ModuleTurnFailureHold_held, "f").flushHeld(__classPrivateFieldGet4(this, _ModuleTurnFailureHold_endedCtx, "f"));
        }
      }
      flushHeld(ctx) {
        __classPrivateFieldSet3(this, _ModuleTurnFailureHold_endedCtx, ctx, "f");
        __classPrivateFieldGet4(this, _ModuleTurnFailureHold_held, "f").flushHeld(ctx);
      }
    };
    _ModuleTurnFailureHold_held = new WeakMap(), _ModuleTurnFailureHold_superseded = new WeakMap(), _ModuleTurnFailureHold_current = new WeakMap(), _ModuleTurnFailureHold_endedCtx = new WeakMap();
    ModuleTurnFailureHolds = class _ModuleTurnFailureHolds {
      constructor() {
        _ModuleTurnFailureHolds_running.set(this, new Map());
        _ModuleTurnFailureHolds_ended.set(this, new Map());
      }
      start(originalRequestId, hold) {
        __classPrivateFieldGet4(this, _ModuleTurnFailureHolds_ended, "f").delete(originalRequestId);
        __classPrivateFieldGet4(this, _ModuleTurnFailureHolds_running, "f").set(originalRequestId, hold);
      }
      end(originalRequestId, hold) {
        if (__classPrivateFieldGet4(this, _ModuleTurnFailureHolds_running, "f").get(originalRequestId) !== hold) {
          return;
        }
        __classPrivateFieldGet4(this, _ModuleTurnFailureHolds_running, "f").delete(originalRequestId);
        __classPrivateFieldGet4(this, _ModuleTurnFailureHolds_ended, "f").set(originalRequestId, hold);
        for (const oldest of __classPrivateFieldGet4(this, _ModuleTurnFailureHolds_ended, "f").keys()) {
          if (__classPrivateFieldGet4(this, _ModuleTurnFailureHolds_ended, "f").size <= _ModuleTurnFailureHolds.ENDED_TURNS_KEPT) {
            break;
          }
          __classPrivateFieldGet4(this, _ModuleTurnFailureHolds_ended, "f").delete(oldest);
        }
      }
      lend(log5) {
        return (attempt, record3) => {
          const turn = __classPrivateFieldGet4(this, _ModuleTurnFailureHolds_running, "f").get(attempt.originalRequestId) ?? __classPrivateFieldGet4(this, _ModuleTurnFailureHolds_ended, "f").get(attempt.originalRequestId);
          if (turn !== void 0) {
            turn.hold(attempt.attemptRequestId, record3);
            return;
          }
          try {
            record3();
          } catch (error3) {
            log5(`turn teardown not recorded: ${errorMessage(error3)}`);
          }
        };
      }
    };
    _ModuleTurnFailureHolds_running = new WeakMap(), _ModuleTurnFailureHolds_ended = new WeakMap();
    ModuleTurnFailureHolds.ENDED_TURNS_KEPT = 64;
  }
});
function passingReturnAndThrow({
  wrapper,
  inner,
  mapThrown = error3 => error3
}) {
  const innerReturn = inner.return?.bind(inner);
  if (innerReturn !== void 0) {
    wrapper.return = innerReturn;
  }
  const innerThrow = inner.throw?.bind(inner);
  if (innerThrow !== void 0) {
    wrapper.throw = error3 => innerThrow(mapThrown(error3));
  }
  return wrapper;
}
var init_pass_through_iterator = __esm({
  "../agent-host/dist/harness-host/pass-through-iterator.js"() {
    "use strict";
  }
});
function steerInjectionId(message) {
  if (message.message.case !== "conversationAction") {
    return void 0;
  }
  const action = message.message.value.action;
  return action.case === "injectContextAction" && action.value.injectionId !== "" ? action.value.injectionId : void 0;
}
function steerAck(message) {
  if (message.message.case !== "interactionUpdate") {
    return void 0;
  }
  const update = message.message.value;
  return update.message.case === "contextInjectionState" ? {
    injectionId: update.message.value.injectionId,
    state: update.message.value.state?.state.case,
    message,
    update
  } : void 0;
}
function runGoesOn(message) {
  return message.message.case === "interactionUpdate" && message.message.value.message.case !== "contextInjectionState";
}
function carryUnclaimedSteers(steers) {
  const call = steers.beginCall();
  return {
    requests: stream3 => ({
      [Symbol.asyncIterator]() {
        const inner = stream3[Symbol.asyncIterator]();
        const pendingHandover = [];
        let runRequestRead = false;
        return passingReturnAndThrow({
          wrapper: {
            next: async () => {
              const steer = pendingHandover.shift();
              if (steer !== void 0) {
                return {
                  done: false,
                  value: steer
                };
              }
              const result = await inner.next();
              if (result.done !== true) {
                steers.recordSent(result.value);
                if (!runRequestRead) {
                  runRequestRead = true;
                  pendingHandover.push(...call.handedOver);
                }
              }
              return result;
            }
          },
          inner
        });
      }
    }),
    responses: stream3 => ({
      [Symbol.asyncIterator]() {
        const inner = stream3[Symbol.asyncIterator]();
        const pending = [];
        let ended = false;
        return passingReturnAndThrow({
          wrapper: {
            async next() {
              for (;;) {
                const next = pending.shift();
                if (next !== void 0) {
                  return {
                    done: false,
                    value: next
                  };
                }
                if (ended) {
                  return {
                    done: true,
                    value: void 0
                  };
                }
                const result = await inner.next();
                if (result.done === true) {
                  ended = true;
                  pending.push(...call.end());
                } else {
                  pending.push(...call.admit(result.value));
                }
              }
            }
          },
          inner
        });
      }
    })
  };
}
var __classPrivateFieldGet5, _SteerCarry_instances, _SteerCarry_sent, _SteerCarry_admit, _SteerCarry_settleHeldBy, SteerCarry;
var init_steer_carry = __esm({
  "../agent-host/dist/harness-host/steer-carry.js"() {
    "use strict";

    init_pass_through_iterator();
    __classPrivateFieldGet5 = function (receiver, state, kind, f2) {
      if (kind === "a" && !f2) throw new TypeError("Private accessor was defined without a getter");
      if (typeof state === "function" ? receiver !== state || !f2 : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return kind === "m" ? f2 : kind === "a" ? f2.call(receiver) : f2 ? f2.value : state.get(receiver);
    };
    SteerCarry = class {
      constructor() {
        _SteerCarry_instances.add(this);
        _SteerCarry_sent.set(this, new Map());
      }
      recordSent(message) {
        const injectionId = steerInjectionId(message);
        if (injectionId !== void 0) {
          __classPrivateFieldGet5(this, _SteerCarry_sent, "f").set(injectionId, {
            frame: message,
            state: "settled"
          });
        }
      }
      beginCall() {
        const handedOver = [];
        for (const [injectionId, steer] of __classPrivateFieldGet5(this, _SteerCarry_sent, "f")) {
          if (steer.state !== "settled") {
            __classPrivateFieldGet5(this, _SteerCarry_sent, "f").set(injectionId, {
              frame: steer.frame,
              state: "handedOver",
              ack: steer.ack
            });
            handedOver.push(steer.frame);
          }
        }
        const call = {
          handedOver,
          admit: message => __classPrivateFieldGet5(this, _SteerCarry_instances, "m", _SteerCarry_admit).call(this, call, message),
          end: () => __classPrivateFieldGet5(this, _SteerCarry_instances, "m", _SteerCarry_settleHeldBy).call(this, call)
        };
        return call;
      }
      unclaimedAcks() {
        return [...__classPrivateFieldGet5(this, _SteerCarry_sent, "f").values()].flatMap(steer => steer.state === "settled" ? [] : [steer.ack.update]);
      }
    };
    _SteerCarry_sent = new WeakMap(), _SteerCarry_instances = new WeakSet(), _SteerCarry_admit = function _SteerCarry_admit2(call, message) {
      const ack = steerAck(message);
      const steer = ack === void 0 ? void 0 : __classPrivateFieldGet5(this, _SteerCarry_sent, "f").get(ack.injectionId);
      if (ack === void 0 || steer === void 0) {
        return runGoesOn(message) ? [...__classPrivateFieldGet5(this, _SteerCarry_instances, "m", _SteerCarry_settleHeldBy).call(this, call), message] : [message];
      }
      if (steer.state === "handedOver" && ack.state === "queued") {
        return [];
      }
      if (ack.state === "queuedForNextTurn") {
        __classPrivateFieldGet5(this, _SteerCarry_sent, "f").set(ack.injectionId, {
          frame: steer.frame,
          state: "held",
          ack,
          by: call
        });
        return [];
      }
      __classPrivateFieldGet5(this, _SteerCarry_sent, "f").set(ack.injectionId, {
        frame: steer.frame,
        state: "settled"
      });
      return [message];
    }, _SteerCarry_settleHeldBy = function _SteerCarry_settleHeldBy2(call) {
      const acks = [];
      for (const [injectionId, steer] of __classPrivateFieldGet5(this, _SteerCarry_sent, "f")) {
        if (steer.state === "held" && steer.by === call) {
          __classPrivateFieldGet5(this, _SteerCarry_sent, "f").set(injectionId, {
            frame: steer.frame,
            state: "settled"
          });
          acks.push(steer.ack.message);
        }
      }
      return acks;
    };
  }
});
function createHarnessConnectTransport(harnessTransport) {
  return createTransport({
    httpClient: harnessTransport.call,
    baseUrl: "https://agent-harness.local",
    useBinaryFormat: true,
    interceptors: [],
    acceptCompression: [],
    sendCompression: null,
    compressMinBytes: MAX_SEAM_FRAME_BYTES,
    readMaxBytes: MAX_SEAM_FRAME_BYTES,
    writeMaxBytes: MAX_SEAM_FRAME_BYTES
  });
}
function classifyModuleFault(error3) {
  if (!(error3 instanceof ConnectError) || !MODULE_FAULT_CODES.has(error3.code)) {
    return void 0;
  }
  if (error3.findDetails(ErrorDetails).length > 0) {
    return void 0;
  }
  return {
    reason: error3.rawMessage,
    errorClass: codeToString(error3.code)
  };
}
function isRelayedLoopFailure(error3) {
  return error3 instanceof ConnectError && error3.metadata.get(HARNESS_FAILURE_METADATA) === HARNESS_LOOP_FAILURE;
}
function withoutRepeatedCodePrefix(error3) {
  if (!(error3 instanceof ConnectError)) {
    return error3;
  }
  const rawMessage = withoutCodePrefix(error3.rawMessage, error3.code);
  if (rawMessage === error3.rawMessage) {
    return error3;
  }
  const rebuilt = new ConnectError(rawMessage, error3.code, error3.metadata, void 0, error3.cause);
  rebuilt.details = error3.details;
  return rebuilt;
}
function guardModuleTurn(module2, signal, turn = {
  crossed: false,
  faults: []
}, now2 = () => performance.now()) {
  let turnEnded = false;
  const canBeModuleFault = () => signal?.aborted !== true;
  const faultOrAsIs = (error3, errorIsEarly) => {
    const fault = !canBeModuleFault() ? void 0 : classifyModuleFault(error3) ?? (isRelayedLoopFailure(error3) ? {
      reason: error3.rawMessage,
      errorClass: HARNESS_LOOP_FAILURE
    } : void 0);
    return fault === void 0 ? error3 : new HarnessModuleFaultError(module2, {
      ...fault,
      early: errorIsEarly,
      cause: error3
    });
  };
  return {
    requests(stream3) {
      return {
        [Symbol.asyncIterator]() {
          const inner = stream3[Symbol.asyncIterator]();
          let taken = false;
          return passingReturnAndThrow({
            wrapper: {
              next: async () => {
                const result = await inner.next();
                taken ||= result.done !== true;
                return result;
              }
            },
            inner,
            mapThrown: error3 => faultOrAsIs(withoutRepeatedCodePrefix(error3), !taken && !turn.crossed)
          });
        }
      };
    },
    responses: stream3 => ({
      [Symbol.asyncIterator]() {
        const inner = stream3[Symbol.asyncIterator]();
        const iterator = {
          async next() {
            let result;
            try {
              result = await inner.next();
            } catch (error3) {
              const failure2 = faultOrAsIs(withoutRepeatedCodePrefix(error3), !turn.crossed);
              if (failure2 instanceof HarnessModuleFaultError) {
                turn.faults.push(failure2);
              }
              throw failure2;
            }
            if (result.done === true) {
              if (!turnEnded && canBeModuleFault()) {
                const fault = new HarnessModuleFaultError(module2, {
                  reason: "stream ended without turnEnded",
                  errorClass: "no_turn_ended",
                  early: !turn.crossed
                });
                turn.faults.push(fault);
                throw fault;
              }
              return result;
            }
            const message = result.value.message;
            const update = message.case === "interactionUpdate" ? message.value.message.case : void 0;
            if (update !== "heartbeat") {
              turn.crossed = true;
              turn.lastProgressAt = now2();
            }
            if (update === "turnEnded") {
              turnEnded = true;
            }
            return result;
          }
        };
        return passingReturnAndThrow({
          wrapper: iterator,
          inner
        });
      }
    })
  };
}
function lendBackendTransport(transport, turns) {
  return {
    unary: (service, method, signal, timeoutMs, header, input, contextValues) => transport.unary(service, method, signal, timeoutMs, header, input, contextValues),
    stream: async (service, method, signal, timeoutMs, header, input, contextValues) => {
      const response = await transport.stream(service, method, signal, timeoutMs, header, input, contextValues);
      if (service.typeName === InferenceService.typeName && method.name === InferenceService.methods.runInference.name) {
        turns.get(new Headers(header).get("x-original-request-id") ?? "")?.(response.header);
      }
      return response;
    }
  };
}
function withTags(ctx, tags) {
  const tagged = withLogAttributes(ctx, tags).with(INHERITABLE_SPAN_ATTRIBUTES_KEY, {
    ...ctx.get(INHERITABLE_SPAN_ATTRIBUTES_KEY),
    ...tags
  });
  return tagged.with(metricsKey, createLabelMiddleware({
    backend: tagged.get(metricsKey),
    labels: {
      ...tags
    }
  }));
}
function createHarnessAgentClient(harnessTransport, module2, onTurnEnded, turnHeaders, tags, {
  onQuietStop,
  turnFailureHolds,
  now: now2 = () => performance.now()
} = {}) {
  const client = createContextPropagatingClient(AgentService, createHarnessConnectTransport(harnessTransport), {
    injectTraceHeaders: false,
    extractHeaders: ctx => ctx.get(moduleTurnKey)?.callerTraceHeaders ?? {}
  });
  const agentClient = new AgentConnectClient({
    run: (ctx, request3, options2) => {
      const moduleTurn = ctx.get(moduleTurnKey);
      if (moduleTurn === void 0) {
        throw new Error("The harness client's transport serves only its own client's turns");
      }
      moduleTurn.watchStop();
      const attemptRequestId = new Headers(options2?.headers).get("x-request-id");
      if (attemptRequestId !== null) {
        moduleTurn.failureHold.beginAttempt(attemptRequestId);
      }
      const guard = guardModuleTurn(module2, options2?.signal, moduleTurn.guard, now2);
      const steers = carryUnclaimedSteers(moduleTurn.steers);
      return guard.responses(steers.responses(client.run(ctx, guard.requests(steers.requests(request3)), options2)));
    }
  }, MANAGED_LOCAL_RETRY_IDENTITY.reconnectEndpoint, {
    loop: "module",
    retryLogging: {
      tag: MANAGED_LOCAL_RETRY_IDENTITY.logTag,
      includeErrorObjects: false
    },
    decorateAttempt: lendSeamRunOptions,
    prepareAttemptContext: (ctx, {
      attemptRequestId,
      runOptions
    }) => withLocalLoopAttemptLabels(withLocalLoopAttemptSpanAttributes(ctx, {
      attemptRequestId,
      composerId: runOptions.conversationGroupId ?? runOptions.conversationId
    }))
  });
  return {
    run: async (runCtx, conversationState, action, modelDetails, interactionListener, resources, blobStore, conversationActionManager, checkpointHandler, mcpTools, {
      onHeader,
      ...options2
    }) => {
      const ctx = withTags(runCtx, tags);
      let quietAtStop;
      const onStop = () => {
        quietAtStop ??= now2() - (turn.guard.lastProgressAt ?? now2());
      };
      const watched = new Set();
      const watch = signal => {
        if (watched.has(signal)) {
          return;
        }
        watched.add(signal);
        if (signal.aborted) {
          onStop();
        } else {
          signal.addEventListener("abort", onStop, {
            once: true
          });
        }
      };
      const turn = {
        guard: {
          crossed: false,
          faults: [],
          lastProgressAt: now2()
        },
        steers: new SteerCarry(),
        callerTraceHeaders: traceparentHeaders(ctx),
        watchStop: () => watch(conversationActionManager.signal),
        failureHold: new ModuleTurnFailureHold()
      };
      watch(runCtx.signal);
      const originalRequestId = options2.generationUUID ?? crypto.randomUUID();
      turnFailureHolds?.start(originalRequestId, turn.failureHold);
      if (onHeader !== void 0) {
        turnHeaders.set(originalRequestId, headers => {
          try {
            onHeader(headers);
          } catch (error3) {
            logger122.warn(ctx, "RunInference onHeader callback threw", {
              error: String(error3)
            });
          }
        });
      }
      try {
        await agentClient.run(ctx.with(moduleTurnKey, turn), conversationState, action, modelDetails, interactionListener, resources, blobStore, conversationActionManager, checkpointHandler, mcpTools, {
          ...options2,
          generationUUID: originalRequestId,
          requestContextBlobTransportMode: "legacy"
        });
      } finally {
        turnHeaders.delete(originalRequestId);
        turnFailureHolds?.end(originalRequestId, turn.failureHold);
        turn.failureHold.flushHeld(ctx);
        for (const ack of turn.steers.unclaimedAcks()) {
          await interactionListener.sendUpdate(ctx, ack).catch(error3 => {
            logger122.warn(ctx, "Unclaimed steer's ack not delivered", {
              error: String(error3)
            });
          });
        }
        for (const signal of watched) {
          signal.removeEventListener("abort", onStop);
        }
        if (quietAtStop !== void 0 && quietAtStop >= MODULE_QUIET_STOP_MS) {
          try {
            onQuietStop?.(quietAtStop);
          } catch (error3) {
            logger122.warn(ctx, "Quiet stop not reported", {
              error: String(error3)
            });
          }
        }
      }
      onTurnEnded(turn.guard.faults);
    }
  };
}
var logger122, HarnessModuleFaultError, MODULE_FAULT_CODES, moduleTurnKey, MODULE_QUIET_STOP_MS;
var init_connect_transport2 = __esm({
  "../agent-host/dist/harness-host/connect-transport.js"() {
    "use strict";

    init_dist9();
    init_dist();
    init_dist34();
    init_dist4();
    init_agent_service_connect();
    init_inference_connect();
    init_utils_pb2();
    init_esm3();
    init_protocol_connect();
    init_local_loop_turn_telemetry();
    init_managed_local_retry_identity();
    init_api_constants();
    init_connect_code_prefix();
    init_seam_frame_bytes();
    init_seam_run_options();
    init_loader4();
    init_module_turn_failure_holds();
    init_pass_through_iterator();
    init_steer_carry();
    logger122 = createLogger("HarnessAgentClient");
    HarnessModuleFaultError = class extends NonRetriableError {
      constructor(module2, fault) {
        const title = `Module ${module2.label} (${shortGeneration(module2.generation)}) failed`;
        super(`${title}: ${fault.reason}`, {
          cause: fault.cause instanceof Error ? fault.cause : void 0,
          displayInfo: {
            title,
            detail: fault.reason,
            isRetryable: false
          }
        });
        this.reason = fault.reason;
        this.errorClass = fault.errorClass;
        this.early = fault.early;
        this.module = module2;
      }
    };
    MODULE_FAULT_CODES = new Set([Code.Unknown, Code.Internal, Code.InvalidArgument, Code.Unimplemented, Code.DataLoss]);
    moduleTurnKey = createKey(Symbol("moduleTurn"), void 0);
    MODULE_QUIET_STOP_MS = 12e4;
  }
});
function parseJsonObject3(json2) {
  let parsed;
  try {
    parsed = JSON.parse(json2);
  } catch {
    return void 0;
  }
  const result = jsonObjectSchema.safeParse(parsed);
  return result.success ? result.data : void 0;
}
var jsonObjectSchema;
var init_json_object = __esm({
  "../agent-host/dist/harness/json-object.js"() {
    "use strict";

    init_zod();
    jsonObjectSchema = external_exports.record(external_exports.unknown());
  }
});
function repeatAfterSettle(clock, intervalMs, tick) {
  let stopped = false;
  let armed;
  const arm = () => {
    armed = clock.schedule(intervalMs, () => {
      tick().then(() => {
        if (!stopped) {
          arm();
        }
      }, () => {
        stopped = true;
      });
    });
  };
  arm();
  return {
    dispose() {
      stopped = true;
      armed?.dispose();
    }
  };
}
var realHarnessClock;
var init_clock = __esm({
  "../agent-host/dist/harness/clock.js"() {
    "use strict";

    init_dist();
    realHarnessClock = {
      schedule(delayMs, fn) {
        const [deadline, cancel] = createContext().withTimeoutAndCancel(delayMs);
        let disposed = false;
        deadline.signal.addEventListener("abort", () => {
          if (!disposed) {
            fn();
          }
        }, {
          once: true
        });
        return {
          dispose() {
            disposed = true;
            cancel();
          }
        };
      }
    };
  }
});
function failSafeMetrics(metrics, log5) {
  return {
    increment(stat25, tags) {
      try {
        metrics?.increment?.({
          stat: stat25,
          value: 1,
          tags
        });
      } catch (error3) {
        log5(`${stat25} counter not emitted: ${errorMessage(error3)}`);
      }
    },
    distribution(stat25, value, tags) {
      try {
        metrics?.distribution({
          stat: stat25,
          value,
          tags
        });
      } catch (error3) {
        log5(`${stat25} distribution not emitted: ${errorMessage(error3)}`);
      }
    }
  };
}
var init_fail_safe_metrics = __esm({
  "../agent-host/dist/harness-host/fail-safe-metrics.js"() {
    "use strict";

    init_error_message();
  }
});
function withStandIn(slot) {
  return slot.standIn === void 0 ? [slot] : [slot, slot.standIn];
}
function quietBucket(quietMs) {
  if (quietMs < 5 * 6e4) {
    return "lt_5m";
  }
  return quietMs < 15 * 6e4 ? "lt_15m" : "ge_15m";
}
function surfaced(fault) {
  return new RetriableError(MODULE_FAULT_DETAIL, {
    cause: fault,
    displayInfo: {
      title: MODULE_FAULT_TITLE,
      detail: MODULE_FAULT_DETAIL,
      isRetryable: true
    }
  });
}
function moduleTags(module2, channel, sequence, mode) {
  const manifest = module2.source === "static" ? void 0 : module2;
  const builtAt = manifest?.builtAt;
  const built = builtAt !== void 0 && /(?:Z|[+-]\d{2}:\d{2})$/.test(builtAt) ? Date.parse(builtAt) : Number.NaN;
  return {
    module_version: module2.generation.slice(0, 12),
    module_channel: channel ?? "unknown",
    serving: module2.source === "installed" ? "module" : "static",
    harness_revision: HARNESS_REVISION_TAG,
    ...(mode === void 0 ? {} : {
      module_mode: mode
    }),
    ...agentHostModulePublishVersionTags(sequence),
    ...(manifest?.commit !== void 0 && /^[0-9a-f]{40}$/.test(manifest.commit) ? {
      module_commit: manifest.commit
    } : {}),
    ...(Number.isNaN(built) ? {} : {
      module_built: new Date(built).toISOString().slice(0, 19).replace(/[-:]/g, "").replace("T", "-")
    })
  };
}
function toMb(bytes) {
  return Math.round(bytes / 1024 / 1024);
}
function swappedFrom(info2) {
  if (info2 === void 0) {
    return "none";
  }
  return info2.source === "installed" ? "module" : "static";
}
var import_node_v8, logger123, MODULE_FAULTS_BEFORE_REVERT, MODULE_FAULT_WINDOW, MODULE_FAULT_METRIC, MODULE_REVERT_METRIC, MODULE_RERUN_METRIC, MODULE_FAULT_TITLE, MODULE_FAULT_DETAIL, RETRIES_ON_FLOOR_KEPT, MODULE_RERUN_DELAY_METRIC, MODULE_QUIET_STOP_METRIC, MODULE_HOST_LOST_METRIC, MODULE_TURN_METRIC, MODULE_LOAD_METRIC, MODULE_SWAP_METRIC, MODULE_HEAP_METRIC, MODULE_PICKUP_DELAY_METRIC, MODULE_SERVE_METRIC, MODULE_WRITE_FAILED_METRIC, HARNESS_REVISION_TAG, STATICALLY_LINKED_MODULE_TAGS, HarnessRoutingAdapter;