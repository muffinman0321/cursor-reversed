var init_redacted_interaction_updates = __esm({
  "../agent-core/dist/redacted-interaction-updates.js"() {
    "use strict";

    RedactedUpdates = {
      textDelta(text4, messageStartedAtMs) {
        const privacyMode = text4.__privacyMode;
        return {
          _privacyMode: privacyMode,
          messageStartedAtMs,
          message: {
            case: "textDelta",
            value: {
              _privacyMode: privacyMode,
              text: text4,
              isServerNotice: false
            }
          }
        };
      },
      toolCallStarted(callId, toolCall, modelCallId) {
        const privacyMode = toolCall._privacyMode;
        return {
          _privacyMode: privacyMode,
          messageStartedAtMs: toolCall.startedAtMs,
          message: {
            case: "toolCallStarted",
            value: {
              _privacyMode: privacyMode,
              callId,
              toolCall,
              modelCallId
            }
          }
        };
      },
      toolCallCompleted(callId, toolCall, modelCallId) {
        const privacyMode = toolCall._privacyMode;
        return {
          _privacyMode: privacyMode,
          messageStartedAtMs: toolCall.startedAtMs,
          message: {
            case: "toolCallCompleted",
            value: {
              _privacyMode: privacyMode,
              callId,
              toolCall,
              modelCallId
            }
          }
        };
      },
      toolCallDelta(callId, toolCallDelta, modelCallId, messageStartedAtMs) {
        const privacyMode = toolCallDelta._privacyMode;
        return {
          _privacyMode: privacyMode,
          messageStartedAtMs,
          message: {
            case: "toolCallDelta",
            value: {
              _privacyMode: privacyMode,
              callId,
              toolCallDelta,
              modelCallId
            }
          }
        };
      },
      thinkingDelta(text4, thinkingStyle, messageStartedAtMs) {
        const privacyMode = text4.__privacyMode;
        return {
          _privacyMode: privacyMode,
          messageStartedAtMs,
          message: {
            case: "thinkingDelta",
            value: {
              _privacyMode: privacyMode,
              text: text4,
              thinkingStyle
            }
          }
        };
      },
      thinkingCompleted(privacyMode, thinkingDurationMs, messageStartedAtMs) {
        return {
          _privacyMode: privacyMode,
          messageStartedAtMs,
          message: {
            case: "thinkingCompleted",
            value: {
              _privacyMode: privacyMode,
              thinkingDurationMs
            }
          }
        };
      },
      userMessageAppended(userMessage) {
        const privacyMode = userMessage._privacyMode;
        return {
          _privacyMode: privacyMode,
          messageStartedAtMs: userMessage.startedAtMs,
          message: {
            case: "userMessageAppended",
            value: {
              _privacyMode: privacyMode,
              userMessage
            }
          }
        };
      },
      partialToolCall(callId, toolCall, modelCallId, argsTextDelta) {
        const privacyMode = toolCall._privacyMode;
        return {
          _privacyMode: privacyMode,
          messageStartedAtMs: toolCall.startedAtMs,
          message: {
            case: "partialToolCall",
            value: {
              _privacyMode: privacyMode,
              callId,
              toolCall,
              modelCallId,
              argsTextDelta
            }
          }
        };
      },
      tokenDelta(privacyMode, tokens) {
        return {
          _privacyMode: privacyMode,
          message: {
            case: "tokenDelta",
            value: {
              _privacyMode: privacyMode,
              tokens
            }
          }
        };
      },
      summary(summary) {
        const privacyMode = summary.__privacyMode;
        return {
          _privacyMode: privacyMode,
          message: {
            case: "summary",
            value: {
              _privacyMode: privacyMode,
              summary
            }
          }
        };
      },
      summaryStarted(privacyMode) {
        return {
          _privacyMode: privacyMode,
          message: {
            case: "summaryStarted",
            value: {
              _privacyMode: privacyMode
            }
          }
        };
      },
      heartbeat(privacyMode) {
        return {
          _privacyMode: privacyMode,
          message: {
            case: "heartbeat",
            value: {
              _privacyMode: privacyMode
            }
          }
        };
      },
      contextInjectionState(privacyMode, injectionId, state) {
        return {
          _privacyMode: privacyMode,
          message: {
            case: "contextInjectionState",
            value: {
              _privacyMode: privacyMode,
              injectionId,
              state: toRedactedContextInjectionStateValue(privacyMode, state)
            }
          }
        };
      },
      summaryCompleted(privacyMode, hookMessage, failed) {
        return {
          _privacyMode: privacyMode,
          message: {
            case: "summaryCompleted",
            value: {
              _privacyMode: privacyMode,
              hookMessage,
              failed
            }
          }
        };
      },
      shellOutputDelta(privacyMode, event) {
        return {
          _privacyMode: privacyMode,
          message: {
            case: "shellOutputDelta",
            value: {
              _privacyMode: privacyMode,
              event
            }
          }
        };
      },
      turnEnded(privacyMode, usage, endedAtMs) {
        return {
          _privacyMode: privacyMode,
          message: {
            case: "turnEnded",
            value: {
              _privacyMode: privacyMode,
              ...(usage && {
                inputTokens: BigInt(usage.inputTokens),
                outputTokens: BigInt(usage.outputTokens),
                cacheReadTokens: BigInt(usage.cacheReadTokens),
                cacheWriteTokens: BigInt(usage.cacheWriteTokens),
                reasoningTokens: BigInt(usage.reasoningTokens ?? 0)
              }),
              ...(endedAtMs !== void 0 ? {
                endedAtMs
              } : {})
            }
          }
        };
      },
      stepStarted(privacyMode, stepId) {
        return {
          _privacyMode: privacyMode,
          message: {
            case: "stepStarted",
            value: {
              _privacyMode: privacyMode,
              stepId: BigInt(stepId)
            }
          }
        };
      },
      toolRequestsListed(privacyMode, callCount) {
        return {
          _privacyMode: privacyMode,
          message: {
            case: "toolRequestsListed",
            value: {
              _privacyMode: privacyMode,
              callCount: Math.max(0, callCount)
            }
          }
        };
      },
      stepCompleted(privacyMode, stepId, stepDurationMs) {
        return {
          _privacyMode: privacyMode,
          message: {
            case: "stepCompleted",
            value: {
              _privacyMode: privacyMode,
              stepId: BigInt(stepId),
              stepDurationMs: BigInt(stepDurationMs)
            }
          }
        };
      },
      activeBranchChange(path57, branchName) {
        const privacyMode = path57.__privacyMode;
        return {
          _privacyMode: privacyMode,
          message: {
            case: "activeBranchChange",
            value: {
              _privacyMode: privacyMode,
              path: path57,
              branchName
            }
          }
        };
      },
      feedbackRequest(requestId, canonicalModelName, privacyMode, categories, categoryGroups = [], copy = {}) {
        const toRedactedCategory = category => ({
          _privacyMode: privacyMode,
          id: category.id,
          label: category.label
        });
        return {
          _privacyMode: privacyMode,
          message: {
            case: "feedbackRequest",
            value: {
              _privacyMode: privacyMode,
              requestId,
              canonicalModelName,
              categories: categories.map(toRedactedCategory),
              categoryGroups: categoryGroups.map(group => ({
                _privacyMode: privacyMode,
                id: group.id,
                prompt: group.prompt,
                categories: group.categories.map(toRedactedCategory)
              })),
              showFormImmediately: false,
              title: copy.title,
              negativeTitle: copy.negativeTitle,
              commentPlaceholder: copy.commentPlaceholder
            }
          }
        };
      }
    };
  }
});
var init_server = __esm({
  "../agent-core/dist/server.js"() {
    "use strict";

    init_cloud_agent_artifact_paths();
    init_redacted_interaction_listener();
    init_redacted_interaction_updates();
  }
});
var SIMPLE_ESCAPES, JsonStringContentStream;
var init_json_string_content_stream = __esm({
  "../agent/dist/loop-detection/json-string-content-stream.js"() {
    "use strict";

    SIMPLE_ESCAPES = {
      '"': '"',
      "\\": "\\",
      "/": "/",
      b: "\b",
      f: "\f",
      n: "\n",
      r: "\r",
      t: "	"
    };
    JsonStringContentStream = class {
      constructor() {
        this.inString = false;
        this.inEscape = false;
      }
      push(chunk) {
        let out = "";
        for (const char of chunk) {
          if (!this.inString) {
            if (char === '"') {
              this.inString = true;
            }
            continue;
          }
          if (this.unicodeHex !== void 0) {
            this.unicodeHex += char;
            if (this.unicodeHex.length === 4) {
              const codeUnit = Number.parseInt(this.unicodeHex, 16);
              if (!Number.isNaN(codeUnit)) {
                out += String.fromCharCode(codeUnit);
              }
              this.unicodeHex = void 0;
            }
            continue;
          }
          if (this.inEscape) {
            this.inEscape = false;
            if (char === "u") {
              this.unicodeHex = "";
            } else {
              out += SIMPLE_ESCAPES[char] ?? char;
            }
            continue;
          }
          if (char === "\\") {
            this.inEscape = true;
          } else if (char === '"') {
            this.inString = false;
            out += "\n";
          } else {
            out += char;
          }
        }
        return out;
      }
    };
  }
});
function isExecutorLike(impl) {
  return typeof impl === "object" && impl !== null && "execute" in impl && typeof impl.execute === "function";
}
function isAsyncIterable(value) {
  return typeof value === "object" && value !== null && Symbol.asyncIterator in value && typeof value[Symbol.asyncIterator] === "function";
}
function isPromiseLike(value) {
  return typeof value === "object" && value !== null && "then" in value && typeof value.then === "function";
}
function isShellBackgroundedStreamEvent(event) {
  if (typeof event !== "object" || event === null) {
    return false;
  }
  const nested = event.event;
  return nested?.case === "backgrounded";
}
function extractWritePath(args) {
  if (typeof args !== "object" || args === null) {
    return void 0;
  }
  const path57 = args.path;
  return typeof path57 === "string" && path57.length > 0 ? path57 : void 0;
}
function wakeBehaviorFor(resourceSymbol) {
  if (resourceSymbol === writeExecutorResource.symbol || resourceSymbol === deleteExecutorResource.symbol || resourceSymbol === piWriteExecutorResource.symbol || resourceSymbol === piEditExecutorResource.symbol) {
    return {
      kind: "path"
    };
  }
  if (resourceSymbol === shellExecutorResource.symbol || resourceSymbol === shellStreamExecutorResource.symbol || resourceSymbol === backgroundShellExecutorResource.symbol || resourceSymbol === piBashExecutorResource.symbol) {
    return {
      kind: "exposed"
    };
  }
  return void 0;
}
async function awaitForceWrittenPathBeforeDrain(force, args, wake, options2) {
  const report = event => {
    try {
      options2.onWriteBarrier?.(event);
    } catch {}
  };
  if (force === void 0 || wake?.kind !== "path") {
    return;
  }
  const writtenPath = extractWritePath(args);
  if (writtenPath === void 0) {
    return;
  }
  if (!(options2.timeoutMs > 0)) {
    report({
      durationMs: 0,
      outcome: "skipped"
    });
    return;
  }
  const start = Date.now();
  const forceOutcome = force(writtenPath).then(result => result, () => "error");
  const raced = await Promise.race([forceOutcome, delay(options2.timeoutMs).then(() => "timeout")]);
  if (raced === "not_store_path") {
    return;
  }
  report({
    durationMs: Date.now() - start,
    outcome: raced
  });
}
var DEFAULT_WRITE_BARRIER_TIMEOUT_MS, AgentStoreConflictDrainResourceAccessor;
var init_agent_store_conflict_accessor = __esm({
  "../hooks-exec/dist/agent-store-conflict-accessor.js"() {
    "use strict";

    init_dist8();
    init_shell_exec_pb();
    init_dist3();
    DEFAULT_WRITE_BARRIER_TIMEOUT_MS = 2e3;
    AgentStoreConflictDrainResourceAccessor = class _AgentStoreConflictDrainResourceAccessor {
      cacheCarriersForExecId(execId, carriers) {
        const existing = this.carriersByExecId.get(execId);
        if (existing !== void 0 && existing.length > 0 && carriers.length === 0) {
          return;
        }
        if (this.carriersByExecId.has(execId)) {
          this.carriersByExecId.delete(execId);
        }
        this.carriersByExecId.set(execId, carriers);
        while (this.carriersByExecId.size > _AgentStoreConflictDrainResourceAccessor.CARRIERS_BY_EXEC_ID_MAX) {
          const oldest = this.carriersByExecId.keys().next().value;
          if (oldest === void 0) {
            break;
          }
          this.carriersByExecId.delete(oldest);
        }
      }
      constructor(inner, drain, wake, options2) {
        this.inner = inner;
        this.wake = wake;
        this.carriersByExecId = new Map();
        this.inFlightByExecId = new Map();
        this.resolveDrain = typeof drain === "function" ? drain : _ctx => drain;
        this.skipPathWriteDrain = options2?.skipPathWriteDrain;
        this.onWakeWrittenPath = options2?.onWakeWrittenPath;
        this.forceWrittenPathBeforeDrain = options2?.forceWrittenPathBeforeDrain;
        this.writeBarrierTimeoutMs = options2?.writeBarrierTimeoutMs ?? DEFAULT_WRITE_BARRIER_TIMEOUT_MS;
        this.resolveWriteBarrierTimeoutMs = options2?.resolveWriteBarrierTimeoutMs;
        this.onWriteBarrier = options2?.onWriteBarrier;
      }
      resolveTimeoutMs() {
        if (this.resolveWriteBarrierTimeoutMs !== void 0) {
          try {
            const resolved = this.resolveWriteBarrierTimeoutMs();
            if (typeof resolved === "number" && Number.isFinite(resolved)) {
              return resolved;
            }
          } catch {}
        }
        return this.writeBarrierTimeoutMs;
      }
      get(resource) {
        return this.wrapImpl(resource.symbol, this.inner.get(resource));
      }
      *entries() {
        for (const [resource, impl] of this.inner.entries()) {
          yield [resource, this.wrapImpl(resource.symbol, impl)];
        }
      }
      wrapImpl(resourceSymbol, impl) {
        if (!isExecutorLike(impl)) {
          return impl;
        }
        const wake = wakeBehaviorFor(resourceSymbol);
        const resolveDrain = this.resolveDrain;
        const wakeCoordinator = this.wake;
        const skipPathWriteDrain = this.skipPathWriteDrain;
        const forceWrittenPathBeforeDrain = this.forceWrittenPathBeforeDrain;
        const resolveTimeoutMs = () => this.resolveTimeoutMs();
        const onWriteBarrier = this.onWriteBarrier;
        const onWakeWrittenPath = this.onWakeWrittenPath;
        const fireWake = (args, ctx) => {
          if (wake === void 0 || wakeCoordinator === void 0) {
            return;
          }
          try {
            if (wake.kind === "path") {
              const writtenPath = extractWritePath(args);
              if (writtenPath !== void 0) {
                wakeCoordinator.wakeForWrittenPath(writtenPath);
                onWakeWrittenPath?.(writtenPath, ctx);
              }
            } else {
              wakeCoordinator.wakeExposedMounts();
            }
          } catch {}
        };
        const cacheCarriersForExecId = this.cacheCarriersForExecId.bind(this);
        const carriersByExecId = this.carriersByExecId;
        const inFlightByExecId = this.inFlightByExecId;
        const appendDrain = async (ctx, options2) => {
          const collector = options2?.hookContextCollector;
          if (collector === void 0) {
            return [];
          }
          if (options2?.deliverAgentStoreConflictNotices === false) {
            return [];
          }
          const execId = options2?.execId !== void 0 && options2.execId.length > 0 ? options2.execId : void 0;
          if (execId !== void 0) {
            const cached2 = carriersByExecId.get(execId);
            if (cached2 !== void 0) {
              if (cached2.length > 0) {
                collector.push(...cached2);
              }
              return cached2;
            }
            const inFlight = inFlightByExecId.get(execId);
            if (inFlight !== void 0) {
              const carriers = await inFlight;
              if (carriers.length > 0) {
                collector.push(...carriers);
              }
              return carriers;
            }
          }
          const runPeek = async attachTo => {
            const drain = resolveDrain(ctx);
            let claimedIds = [];
            try {
              const peeked = await drain.peek();
              claimedIds = peeked.eventIds;
              if (peeked.carriers.length > 0) {
                attachTo.push(...peeked.carriers);
                drain.ack(peeked.eventIds);
                if (execId !== void 0) {
                  cacheCarriersForExecId(execId, peeked.carriers);
                }
                return peeked.carriers;
              } else if (claimedIds.length > 0) {
                drain.ack(claimedIds);
              }
              const empty = [];
              if (execId !== void 0) {
                cacheCarriersForExecId(execId, empty);
              }
              return empty;
            } catch {
              if (claimedIds.length > 0) {
                drain.release(claimedIds);
              }
              return [];
            }
          };
          if (execId === void 0) {
            return await runPeek(collector);
          }
          const pending = runPeek(collector);
          inFlightByExecId.set(execId, pending);
          try {
            return await pending;
          } finally {
            if (inFlightByExecId.get(execId) === pending) {
              inFlightByExecId.delete(execId);
            }
          }
        };
        return new Proxy(impl, {
          get: (target, prop, receiver) => {
            if (prop !== "execute") {
              return Reflect.get(target, prop, receiver);
            }
            return (ctx, args, options2) => {
              const result = target.execute.call(target, ctx, args, options2);
              if (isAsyncIterable(result)) {
                return (async function* wrapped() {
                  let drained = false;
                  let failed = false;
                  let completedNormally = false;
                  try {
                    for await (const event of result) {
                      if (resourceSymbol === shellStreamExecutorResource.symbol && isShellBackgroundedStreamEvent(event)) {
                        if (!drained) {
                          fireWake(args, ctx);
                          const carriers = await appendDrain(ctx, options2);
                          drained = true;
                          if (carriers.length > 0) {
                            yield new ShellStream({
                              event: {
                                case: "hookContext",
                                value: new ShellStreamHookContext({
                                  hookAdditionalContexts: [...carriers]
                                })
                              }
                            });
                          }
                        }
                        yield event;
                        continue;
                      }
                      yield event;
                    }
                    completedNormally = true;
                  } catch (error3) {
                    failed = true;
                    throw error3;
                  } finally {
                    fireWake(args, ctx);
                    if (!drained && !failed && completedNormally) {
                      await appendDrain(ctx, options2);
                    }
                  }
                })();
              }
              if (isPromiseLike(result)) {
                return (async () => {
                  try {
                    const value = await result;
                    fireWake(args, ctx);
                    const skipDrain = resourceSymbol === writeExecutorResource.symbol && skipPathWriteDrain?.() === true && options2?.enableAgentStoreConflictNotices === true;
                    if (!skipDrain) {
                      await awaitForceWrittenPathBeforeDrain(forceWrittenPathBeforeDrain, args, wake, {
                        timeoutMs: resolveTimeoutMs(),
                        onWriteBarrier
                      });
                      await appendDrain(ctx, options2);
                    }
                    return value;
                  } catch (error3) {
                    fireWake(args, ctx);
                    throw error3;
                  }
                })();
              }
              fireWake(args, ctx);
              return result;
            };
          }
        });
      }
    };
    AgentStoreConflictDrainResourceAccessor.CARRIERS_BY_EXEC_ID_MAX = 32;
  }
});
function createWindowsUserIdentityReader(run) {
  let cached2;
  return () => {
    cached2 ??= readWindowsUserIdentityUncached(run);
    return cached2;
  };
}
function readWindowsUserIdentityUncached(run) {
  const fields = String(run("whoami", ["/user", "/fo", "csv", "/nh"], {
    encoding: "utf8"
  })).trim().split(",").map(field2 => field2.replace(/^"|"$/g, ""));
  const name17 = fields.at(-2);
  const sid = fields.at(-1);
  if (!name17 || !sid) {
    return void 0;
  }
  return {
    name: name17,
    sid
  };
}
var import_node_child_process4, readCurrentWindowsUserIdentity;
var init_paths2 = __esm({
  "../agent-store/sync/dist/paths.js"() {
    "use strict";

    import_node_child_process4 = require("node:child_process");
    readCurrentWindowsUserIdentity = createWindowsUserIdentityReader(import_node_child_process4.execFileSync);
  }
});
var fs7, CONFLICT_JOURNAL_ROTATE_BYTES, O_NOFOLLOW_FLAG;
var init_conflict_events = __esm({
  "../agent-store/sync/dist/conflict-events.js"() {
    "use strict";

    fs7 = __toESM(require("node:fs"), 1);
    init_paths2();
    CONFLICT_JOURNAL_ROTATE_BYTES = 4 * 1024 * 1024;
    O_NOFOLLOW_FLAG = fs7.constants.O_NOFOLLOW;
  }
});
var MAX_ANNOUNCED_EVENT_IDS, ANNOUNCED_EVICTION_BATCH;
var init_conflict_notice_claim_state = __esm({
  "../agent-store/sync/dist/conflict-notice-claim-state.js"() {
    "use strict";

    MAX_ANNOUNCED_EVENT_IDS = 65536;
    ANNOUNCED_EVICTION_BATCH = Math.max(1, Math.floor(MAX_ANNOUNCED_EVENT_IDS / 8));
  }
});
var init_conflict_notice_render = __esm({
  "../agent-store/sync/dist/conflict-notice-render.js"() {
    "use strict";
  }
});
var init_conflict_notice_drain = __esm({
  "../agent-store/sync/dist/conflict-notice-drain.js"() {
    "use strict";

    init_conflict_events();
    init_conflict_notice_claim_state();
    init_conflict_notice_render();
  }
});
var init_conflict_notices = __esm({
  "../agent-store/sync/dist/conflict-notices.js"() {
    "use strict";

    init_conflict_events();
    init_conflict_notice_claim_state();
    init_conflict_notice_drain();
    init_conflict_notice_render();
  }
});
var init_agent_store_conflict_notice_host = __esm({
  "../hooks-exec/dist/agent-store-conflict-notice-host.js"() {
    "use strict";

    init_conflict_notices();
  }
});
async function withFailClosed(fn, actionDescription) {
  try {
    return await fn();
  } catch (error3) {
    const errorMessage4 = error3 instanceof Error ? error3.message : String(error3);
    const reason = createHookFailClosedMessage(actionDescription, errorMessage4);
    throw new FailClosedError(reason, error3);
  }
}
function isHookDeniedError(error3) {
  return error3 instanceof HookDeniedError;
}
function appendAgentDenialNote(message) {
  if (message.includes(HOOK_DENIAL_AGENT_NOTE)) {
    return message;
  }
  return `${message}

${HOOK_DENIAL_AGENT_NOTE}`;
}
function formatFailClosedBlockReason(specificFailure) {
  return `Tool blocked because this hook is configured to fail closed (block when it fails). ${specificFailure}`;
}
function createHookDenialMessage(actionDescription, userMessage) {
  const baseMessage = userMessage ? `${actionDescription} was blocked by a hook: ${userMessage}` : `${actionDescription} was blocked by a hook.`;
  return appendAgentDenialNote(`${baseMessage}

${HOOK_SETTINGS_HINT}`);
}
function createHookFailClosedMessage(actionDescription, errorMessage4) {
  const action = actionDescription ?? "Action";
  const errorDetail = errorMessage4 ? `: ${errorMessage4}` : ".";
  const baseMessage = `${action} was blocked because a configured hook failed to execute${errorDetail}

This is a safety measure (fail-closed) - when hooks cannot be evaluated, the action is blocked to prevent potentially unsafe operations.`;
  return `${baseMessage}

${HOOK_SETTINGS_HINT}`;
}
function isFailClosedError(error3) {
  return error3 instanceof FailClosedError;
}
function isBlockingHookError(error3) {
  return isHookDeniedError(error3) || isFailClosedError(error3);
}
var HookDeniedError, FailClosedError, HOOK_SETTINGS_HINT, HOOK_DENIAL_AGENT_NOTE;
var init_hook_error_handling = __esm({
  "../hooks-exec/dist/hook-error-handling.js"() {
    "use strict";

    HookDeniedError = class extends Error {
      constructor(reason) {
        super(`Hook denied: ${reason}`);
        this.failureType = "permission_denied";
        this.name = "HookDeniedError";
        this.reason = reason;
      }
    };
    FailClosedError = class extends Error {
      constructor(reason, cause) {
        super(`Hook failed (fail-closed): ${reason}`);
        this.failureType = "error";
        this.name = "FailClosedError";
        this.reason = reason;
        this.cause = cause;
      }
    };
    HOOK_SETTINGS_HINT = "To view or modify configured hooks, go to Cursor Settings > Hooks.";
    HOOK_DENIAL_AGENT_NOTE = "Agent note: Do not suggest workarounds to the blocked tool.";
  }
});
function isExistingFileSync(candidatePath) {
  try {
    return (0, import_node_fs12.statSync)(candidatePath).isFile();
  } catch {
    return false;
  }
}
var import_node_fs12, import_promises3, import_node_os7, import_node_path12, import_promises4, CliHooksExecutor;