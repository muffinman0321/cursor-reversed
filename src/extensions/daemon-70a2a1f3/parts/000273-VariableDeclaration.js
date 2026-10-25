var init_checkpoint_controller = __esm({
  "../agent-client/dist/checkpoint-controller.js"() {
    "use strict";

    init_dist();
    __addDisposableResource3 = function (env, value, async) {
      if (value !== null && value !== void 0) {
        if (typeof value !== "object" && typeof value !== "function") throw new TypeError("Object expected.");
        var dispose2, inner;
        if (async) {
          if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
          dispose2 = value[Symbol.asyncDispose];
        }
        if (dispose2 === void 0) {
          if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
          dispose2 = value[Symbol.dispose];
          if (async) inner = dispose2;
        }
        if (typeof dispose2 !== "function") throw new TypeError("Object not disposable.");
        if (inner) dispose2 = function () {
          try {
            inner.call(this);
          } catch (e) {
            return Promise.reject(e);
          }
        };
        env.stack.push({
          value,
          dispose: dispose2,
          async
        });
      } else if (async) {
        env.stack.push({
          async: true
        });
      }
      return value;
    };
    __disposeResources3 = (function (SuppressedError2) {
      return function (env) {
        function fail2(e) {
          env.error = env.hasError ? new SuppressedError2(e, env.error, "An error was suppressed during disposal.") : e;
          env.hasError = true;
        }
        var r,
          s3 = 0;
        function next() {
          while (r = env.stack.pop()) {
            try {
              if (!r.async && s3 === 1) return s3 = 0, env.stack.push(r), Promise.resolve().then(next);
              if (r.dispose) {
                var result = r.dispose.call(r.value);
                if (r.async) return s3 |= 2, Promise.resolve(result).then(next, function (e) {
                  fail2(e);
                  return next();
                });
              } else s3 |= 1;
            } catch (e) {
              fail2(e);
            }
          }
          if (s3 === 1) return env.hasError ? Promise.reject(env.error) : Promise.resolve();
          if (env.hasError) throw env.error;
        }
        return next();
      };
    })(typeof SuppressedError === "function" ? SuppressedError : function (error3, suppressed, message) {
      var e = new Error(message);
      return e.name = "SuppressedError", e.error = error3, e.suppressed = suppressed, e;
    });
    CheckpointController = class {
      constructor(checkpointStream, checkpointHandler, ctx) {
        this.checkpointStream = checkpointStream;
        this.checkpointHandler = checkpointHandler;
        this.ctx = ctx;
      }
      async run() {
        const env_1 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const runSpan = __addDisposableResource3(env_1, createSpan(this.ctx.withName("CheckpointController.run")), false);
          const ctx = runSpan.ctx;
          const promises2 = [];
          for await (const update of this.checkpointStream) {
            promises2.push(this.checkpointHandler.handleCheckpoint(ctx, update.checkpoint, update.metadata));
          }
          await Promise.all(promises2);
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources3(env_1);
        }
      }
    };
  }
});
function skillNameFromPath(fullPath) {
  const parts = fullPath.replace(/\\/g, "/").split("/");
  const last = parts[parts.length - 1] ?? "";
  if (last === "SKILL.md" && parts.length >= 2) {
    return parts[parts.length - 2] ?? "";
  }
  return last;
}
var init_agent_skill_metadata = __esm({
  "../agent-exec/dist/agent-skill-metadata.js"() {
    "use strict";
  }
});
function errorMessage2(error3) {
  return error3 instanceof Error ? error3.message : String(error3);
}
function skillReadError(error3) {
  return READ_ERROR_PREFIX + errorMessage2(error3);
}
function skillFrontmatterError(error3) {
  return FRONTMATTER_ERROR_PREFIX + errorMessage2(error3);
}
function skillDescriptionError(description3, disableModelInvocation) {
  return description3 || disableModelInvocation ? void 0 : SKILL_MISSING_DESCRIPTION_ERROR;
}
var SKILL_MISSING_DESCRIPTION_ERROR, READ_ERROR_PREFIX, FRONTMATTER_ERROR_PREFIX;
var init_agent_skill_parse_error = __esm({
  "../agent-exec/dist/agent-skill-parse-error.js"() {
    "use strict";

    SKILL_MISSING_DESCRIPTION_ERROR = "Description is required";
    READ_ERROR_PREFIX = "Failed to read skill file: ";
    FRONTMATTER_ERROR_PREFIX = "Invalid skill frontmatter: ";
  }
});
function formatCount(count2) {
  return count2.toLocaleString("en-US");
}
function skillWarnings({
  fullPath,
  name: name17,
  description: description3,
  body
}) {
  const warnings = [];
  const folderName = skillNameFromPath(fullPath);
  if (folderName.length > SKILL_NAME_MAX_LENGTH) {
    warnings.push(`Name is ${formatCount(folderName.length)} characters; the limit is ${SKILL_NAME_MAX_LENGTH}. Rename the skill's folder.`);
  }
  if (!SKILL_NAME_FORMAT.test(folderName)) {
    warnings.push(`Name should be lowercase letters and numbers joined by single hyphens, like "pdf-helper". Rename the skill's folder.`);
  }
  if (name17 !== void 0 && name17 !== folderName) {
    warnings.push(`Frontmatter name ${JSON.stringify(name17)} doesn't match the folder name ${JSON.stringify(folderName)}, which is the name the skill goes by. Make them the same.`);
  }
  const descriptionLength = description3?.trim().length ?? 0;
  if (descriptionLength > SKILL_DESCRIPTION_MAX_LENGTH) {
    warnings.push(`Description is ${formatCount(descriptionLength)} characters; the limit is ${formatCount(SKILL_DESCRIPTION_MAX_LENGTH)}.`);
  }
  const bodyTokens = Math.round(body.length / CHARS_PER_TOKEN);
  if (bodyTokens > SKILL_BODY_MAX_TOKENS) {
    warnings.push(`Body is about ${formatCount(bodyTokens)} tokens; the recommended limit is ${formatCount(SKILL_BODY_MAX_TOKENS)}. Move details into reference files that SKILL.md links to.`);
  }
  return warnings;
}
var SKILL_NAME_MAX_LENGTH, SKILL_DESCRIPTION_MAX_LENGTH, SKILL_BODY_MAX_TOKENS, SKILL_NAME_FORMAT, CHARS_PER_TOKEN;
var init_agent_skill_warnings = __esm({
  "../agent-exec/dist/agent-skill-warnings.js"() {
    "use strict";

    init_agent_skill_metadata();
    SKILL_NAME_MAX_LENGTH = 64;
    SKILL_DESCRIPTION_MAX_LENGTH = 1024;
    SKILL_BODY_MAX_TOKENS = 5e3;
    SKILL_NAME_FORMAT = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
    CHARS_PER_TOKEN = 4;
  }
});
function splitTrailingUrlWrappers(candidate) {
  let urlEnd = candidate.length;
  while (urlEnd > 0 && TRAILING_URL_WRAPPER.test(candidate.slice(urlEnd - 1, urlEnd))) {
    urlEnd -= 1;
  }
  return {
    url: candidate.slice(0, urlEnd),
    wrappers: candidate.slice(urlEnd)
  };
}
function redactHttpUrlCandidate(candidate) {
  const {
    url: url2,
    wrappers
  } = splitTrailingUrlWrappers(candidate);
  const sensitiveSuffixStart = url2.search(/[?#]/);
  const urlWithoutSensitiveSuffix = sensitiveSuffixStart === -1 ? url2 : url2.slice(0, sensitiveSuffixStart);
  const authorityStart = urlWithoutSensitiveSuffix.indexOf("//") + 2;
  const authorityDelimiter = urlWithoutSensitiveSuffix.slice(authorityStart).search(/[/?#]/);
  const authorityEnd = authorityDelimiter === -1 ? urlWithoutSensitiveSuffix.length : authorityStart + authorityDelimiter;
  const userinfoEnd = urlWithoutSensitiveSuffix.lastIndexOf("@", authorityEnd - 1);
  if (userinfoEnd < authorityStart) {
    return urlWithoutSensitiveSuffix + wrappers;
  }
  return urlWithoutSensitiveSuffix.slice(0, authorityStart) + urlWithoutSensitiveSuffix.slice(userinfoEnd + 1) + wrappers;
}
function redactHttpUrlUserinfo(value) {
  return value.replace(HTTP_URL_PATTERN, redactHttpUrlCandidate);
}
var HTTP_URL_PATTERN, TRAILING_URL_WRAPPER;
var init_redaction = __esm({
  "../git-core/dist/redaction.js"() {
    "use strict";

    HTTP_URL_PATTERN = /https?:\/\/\S+/gi;
    TRAILING_URL_WRAPPER = /[)"'<>,.;:\]}]$/;
  }
});
function capStderr(stderr) {
  if (stderr.length <= GIT_STDERR_LOG_CAP) {
    return stderr;
  }
  return `${stderr.slice(0, GIT_STDERR_LOG_CAP)}\u2026 [truncated to ${GIT_STDERR_LOG_CAP} chars]`;
}
function appendGitDiagnostics(message, error3, options2) {
  if (typeof error3 !== "object" || error3 === null) {
    return message;
  }
  if (GIT_DIAGNOSTICS_RE.test(message)) {
    return message;
  }
  const gitError = error3;
  const parts = [];
  if (typeof gitError.gitErrorCode === "string" && gitError.gitErrorCode.length > 0) {
    parts.push(`gitErrorCode=${gitError.gitErrorCode}`);
  }
  if (typeof gitError.exitCode === "number" && Number.isFinite(gitError.exitCode)) {
    parts.push(`exitCode=${gitError.exitCode}`);
  }
  if (parts.length === 0) {
    return message;
  }
  let annotated = `${message}${GIT_DIAGNOSTICS_PREFIX}${parts.join(" ")}]`;
  if (options2?.includeStderr === true && typeof gitError.stderr === "string" && gitError.stderr.length > 0) {
    annotated += `
--- git stderr ---
${capStderr(redactHttpUrlUserinfo(gitError.stderr))}`;
  }
  return annotated;
}
var GIT_DIAGNOSTICS_PREFIX, GIT_DIAGNOSTICS_RE, GIT_STDERR_LOG_CAP;
var init_diagnostics = __esm({
  "../git-core/dist/diagnostics.js"() {
    "use strict";

    init_redaction();
    GIT_DIAGNOSTICS_PREFIX = " [git: ";
    GIT_DIAGNOSTICS_RE = / \[git: ([^\]]*)\]/;
    GIT_STDERR_LOG_CAP = 2048;
  }
});
var init_exec_error = __esm({
  "../agent-exec/dist/exec-error.js"() {
    "use strict";

    init_diagnostics();
  }
});
function getExecClientErrorCode(error3) {
  if (error3 instanceof ControlledExecDisposedError) {
    return "EXEC_BACKEND_UNAVAILABLE";
  }
  if (error3 instanceof Error && error3.name === "AgentExecStreamStartTimeoutError") {
    return "AGENT_EXEC_STREAM_START_TIMEOUT";
  }
  return void 0;
}
var logger7, AGENT_STORE_CONFLICT_HOOK_EVENT_NAME, controlledExecDuration, controlledExecSuccess, controlledExecError, EXEC_HEARTBEAT_INTERVAL_MS, CAPABILITY_GATED_EXEC_CASE_ERRORS, ControlledExecDisposedError, SimpleControlledExecHandler, SimpleControlledStreamExecHandler, SimpleControlledExecManager;
var init_controlled2 = __esm({
  "../agent-exec/dist/controlled.js"() {
    "use strict";

    init_dist();
    init_dist4();
    init_exec_pb();
    init_dist3();
    init_exec_error();
    logger7 = createLogger("SimpleControlledExecManager");
    AGENT_STORE_CONFLICT_HOOK_EVENT_NAME = "agentStoreConflict";
    controlledExecDuration = createHistogram("agent_exec.controlled.exec.duration_ms", {
      description: "Duration of controlled exec operations in milliseconds",
      labelNames: ["exec_case"]
    });
    controlledExecSuccess = createCounter("agent_exec.controlled.exec.success", {
      description: "Count of successful controlled exec operations",
      labelNames: ["exec_case"]
    });
    controlledExecError = createCounter("agent_exec.controlled.exec.error", {
      description: "Count of failed controlled exec operations",
      labelNames: ["exec_case"]
    });
    EXEC_HEARTBEAT_INTERVAL_MS = 3e3;
    CAPABILITY_GATED_EXEC_CASE_ERRORS = {
      computerUseArgs: "Computer use is not enabled for this environment, so the Computer tool and the computerUse subagent cannot run here. Do not retry computer actions; verify with non-GUI methods (automated tests, shell commands) instead. (No computer-use handler is registered on this exec daemon.)",
      recordScreenArgs: "Screen recording is not enabled for this environment, so recordings cannot be captured here. Do not retry; skip the recording and present other evidence instead. (No record-screen handler is registered on this exec daemon.)"
    };
    ControlledExecDisposedError = class extends Error {
      constructor(message) {
        super(message);
        this.name = "ControlledExecDisposedError";
      }
    };
    SimpleControlledExecHandler = class {
      constructor(exec2, deserializeArgs, serializeResult) {
        this.exec = exec2;
        this.deserializeArgs = deserializeArgs;
        this.serializeResult = serializeResult;
      }
      handle(ctx, serverMessage) {
        const r = this.deserializeArgs(serverMessage);
        if (r === void 0) {
          return void 0;
        }
        const {
          id,
          args
        } = r;
        async function* generator(self2) {
          const startTime = performance.now();
          const hookContextCollector = [];
          const result = await self2.exec.execute(ctx, args, {
            execId: serverMessage.execId,
            hookContextCollector,
            deliverAgentStoreConflictNotices: serverMessage.acceptHookAdditionalContexts === true
          });
          const message = self2.serializeResult(id, result);
          message.localExecutionTimeMs = Math.round(Math.max(0, performance.now() - startTime));
          if (hookContextCollector.length > 0) {
            message.hookAdditionalContexts = hookContextCollector;
          }
          yield message;
        }
        return generator(this);
      }
    };
    SimpleControlledStreamExecHandler = class {
      constructor(exec2, deserializeArgs, serializeStream) {
        this.exec = exec2;
        this.deserializeArgs = deserializeArgs;
        this.serializeStream = serializeStream;
      }
      handle(ctx, serverMessage) {
        const r = this.deserializeArgs(serverMessage);
        if (r === void 0) {
          return void 0;
        }
        const {
          id,
          args
        } = r;
        async function* generator(self2) {
          const startTime = performance.now();
          const hookContextCollector = [];
          const stream3 = self2.exec.execute(ctx, args, {
            execId: serverMessage.execId,
            hookContextCollector,
            deliverAgentStoreConflictNotices: serverMessage.acceptHookAdditionalContexts === true
          });
          try {
            for await (const event of stream3) {
              const message = self2.serializeStream(id, event);
              message.localExecutionTimeMs = Math.round(Math.max(0, performance.now() - startTime));
              yield message;
            }
          } finally {
            const conflictCarriers = hookContextCollector.filter(c => c.hookEventName === AGENT_STORE_CONFLICT_HOOK_EVENT_NAME);
            if (conflictCarriers.length > 0) {
              yield new ExecClientMessage({
                id,
                hookAdditionalContexts: conflictCarriers
              });
            }
          }
        }
        return generator(this);
      }
    };
    SimpleControlledExecManager = class _SimpleControlledExecManager {
      constructor(options2) {
        this.handlers = [];
        this.runningExecs = new Map();
        const includeStderr = options2?.includeGitStderrInThrows ?? false;
        this.includeGitStderrInThrows = typeof includeStderr === "function" ? includeStderr : () => includeStderr;
      }
      register(handler) {
        this.handlers.push(handler);
      }
      handleControlMessage(serverMessage) {
        if (serverMessage.message.case === "abort") {
          const id = serverMessage.message.value.id;
          const execCtxCancel = this.runningExecs.get(id);
          if (execCtxCancel) {
            execCtxCancel();
          }
        }
      }
      handle(ctx, serverMessage) {
        const [execCtx, execCtxCancel] = ctx.withCancel();
        this.runningExecs.set(serverMessage.id, execCtxCancel);
        const execCase = serverMessage.message.case ?? "unknown";
        for (const handler of this.handlers) {
          const result = handler.handle(execCtx, serverMessage);
          if (result === void 0) {
            continue;
          }
          const resultStream = result;
          const outputStream = createWritableIterable();
          let heartbeatTimer;
          const scheduleHeartbeat = () => {
            heartbeatTimer = setTimeout(() => {
              outputStream.write(new ExecClientControlMessage({
                message: {
                  case: "heartbeat",
                  value: new ExecClientHeartbeat({
                    id: serverMessage.id
                  })
                }
              })).then(scheduleHeartbeat).catch(() => {});
            }, EXEC_HEARTBEAT_INTERVAL_MS);
          };
          scheduleHeartbeat();
          const startTime = performance.now();
          const run = async () => {
            try {
              for await (const message of resultStream) {
                await outputStream.write(message);
              }
              await outputStream.write(new ExecClientControlMessage({
                message: {
                  case: "streamClose",
                  value: new ExecClientStreamClose({
                    id: serverMessage.id
                  })
                }
              }));
              controlledExecSuccess.increment(execCtx, 1, {
                exec_case: execCase
              });
            } catch (error3) {
              if (error3 instanceof WriteIterableClosedError) {
                return;
              }
              controlledExecError.increment(execCtx, 1, {
                exec_case: execCase
              });
              await outputStream.write(new ExecClientControlMessage({
                message: {
                  case: "throw",
                  value: new ExecClientThrow({
                    id: serverMessage.id,
                    error: error3 instanceof Error ? appendGitDiagnostics(error3.message, error3, {
                      includeStderr: this.includeGitStderrInThrows()
                    }) : "Unknown error",
                    stackTrace: error3 instanceof Error ? error3.stack : void 0,
                    errorCode: getExecClientErrorCode(error3)
                  })
                }
              }));
            } finally {
              const duration3 = performance.now() - startTime;
              controlledExecDuration.histogram(execCtx, duration3, {
                exec_case: execCase
              });
              clearTimeout(heartbeatTimer);
              outputStream.close();
              this.runningExecs.delete(serverMessage.id);
              execCtxCancel();
            }
          };
          void run();
          return outputStream;
        }
        this.runningExecs.delete(serverMessage.id);
        execCtxCancel();
        const messageCase = serverMessage.message.case;
        const errorMessage4 = (messageCase === void 0 ? void 0 : CAPABILITY_GATED_EXEC_CASE_ERRORS[messageCase]) ?? `No handler found for server message of type ${messageCase}`;
        logger7.error(ctx, errorMessage4, {
          messageCase
        });
        controlledExecError.increment(ctx, 1, {
          exec_case: execCase
        });
        async function* errorStream() {
          yield new ExecClientControlMessage({
            message: {
              case: "throw",
              value: new ExecClientThrow({
                id: serverMessage.id,
                error: errorMessage4
              })
            }
          });
          yield new ExecClientControlMessage({
            message: {
              case: "streamClose",
              value: new ExecClientStreamClose({
                id: serverMessage.id
              })
            }
          });
        }
        return errorStream();
      }
      static fromResources(resources, options2) {
        const execManager = new _SimpleControlledExecManager(options2);
        for (const [resource, implementation] of resources.entries()) {
          resource.registerControlledImplementation(implementation, execManager);
        }
        return execManager;
      }
    };
  }
});
var __addDisposableResource4, __disposeResources4, logger8, hookAdditionalContextDelivered, ExecutorResource, StreamExecutorResource;
var init_remote = __esm({
  "../agent-exec/dist/remote.js"() {
    "use strict";

    init_dist();
    init_dist4();
    init_exec_pb();
    init_dist3();
    __addDisposableResource4 = function (env, value, async) {
      if (value !== null && value !== void 0) {
        if (typeof value !== "object" && typeof value !== "function") throw new TypeError("Object expected.");
        var dispose2, inner;
        if (async) {
          if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
          dispose2 = value[Symbol.asyncDispose];
        }
        if (dispose2 === void 0) {
          if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
          dispose2 = value[Symbol.dispose];
          if (async) inner = dispose2;
        }
        if (typeof dispose2 !== "function") throw new TypeError("Object not disposable.");
        if (inner) dispose2 = function () {
          try {
            inner.call(this);
          } catch (e) {
            return Promise.reject(e);
          }
        };
        env.stack.push({
          value,
          dispose: dispose2,
          async
        });
      } else if (async) {
        env.stack.push({
          async: true
        });
      }
      return value;
    };
    __disposeResources4 = (function (SuppressedError2) {
      return function (env) {
        function fail2(e) {
          env.error = env.hasError ? new SuppressedError2(e, env.error, "An error was suppressed during disposal.") : e;
          env.hasError = true;
        }
        var r,
          s3 = 0;
        function next() {
          while (r = env.stack.pop()) {
            try {
              if (!r.async && s3 === 1) return s3 = 0, env.stack.push(r), Promise.resolve().then(next);
              if (r.dispose) {
                var result = r.dispose.call(r.value);
                if (r.async) return s3 |= 2, Promise.resolve(result).then(next, function (e) {
                  fail2(e);
                  return next();
                });
              } else s3 |= 1;
            } catch (e) {
              fail2(e);
            }
          }
          if (s3 === 1) return env.hasError ? Promise.reject(env.error) : Promise.resolve();
          if (env.hasError) throw env.error;
        }
        return next();
      };
    })(typeof SuppressedError === "function" ? SuppressedError : function (error3, suppressed, message) {
      var e = new Error(message);
      return e.name = "SuppressedError", e.error = error3, e.suppressed = suppressed, e;
    });
    logger8 = createLogger("ExecutorResource");
    hookAdditionalContextDelivered = createCounter("agent_exec.hook_additional_context.delivered", {
      description: "Hook additional_context carriers drained into the caller collector",
      labelNames: ["hook_event_name"]
    });
    ExecutorResource = class {
      constructor(execManager, serializeArgs, deserializeResult) {
        this.execManager = execManager;
        this.serializeArgs = serializeArgs;
        this.deserializeResult = deserializeResult;
      }
      async execute(parentCtx, args, options2) {
        const env_1 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const span = __addDisposableResource4(env_1, createSpan(parentCtx.withName("ExecutorResource.execute")), false);
          const ctx = span.ctx;
          if (options2?.execId !== void 0) {
            span.span.setAttribute("exec.id", options2.execId);
          }
          const spanContextData = getSpanContextData(ctx);
          const spanContext = spanContextData ? new SpanContext(spanContextData) : void 0;
          const messageStream = this.execManager.createExecInstance(ctx, id => {
            const serialized = this.serializeArgs(id, args);
            return new ExecServerMessage({
              id: serialized.id,
              message: serialized.message,
              execId: options2?.execId,
              machineId: options2?.machineId,
              spanContext,
              acceptHookAdditionalContexts: options2?.hookContextCollector !== void 0
            });
          });
          const withFirstItem = await getFirstItem(messageStream);
          if (withFirstItem === void 0) {
            throw new Error("No exec result");
          }
          let {
            firstItem: result,
            rest
          } = withFirstItem;
          const pushHookContexts = message => {
            if (options2?.hookContextCollector !== void 0 && message.hookAdditionalContexts.length > 0) {
              options2.hookContextCollector.push(...message.hookAdditionalContexts);
              for (const carrier of message.hookAdditionalContexts) {
                hookAdditionalContextDelivered.increment(ctx, 1, {
                  hook_event_name: carrier.hookEventName
                });
              }
            }
          };
          pushHookContexts(result);
          let resultValue = this.deserializeResult(result);
          while (resultValue === void 0) {
            const next = await getFirstItem(rest);
            if (next === void 0) {
              throw new Error("No result value");
            }
            result = next.firstItem;
            rest = next.rest;
            pushHookContexts(result);
            resultValue = this.deserializeResult(result);
          }
          void (async () => {
            try {
              for await (const message of rest) {
                pushHookContexts(message);
              }
            } catch (error3) {
              logger8.info(ctx, "Ignoring exec stream shutdown during detached drain", {
                error: error3
              });
            }
          })().catch(() => {});
          return resultValue;
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources4(env_1);
        }
      }
    };
    StreamExecutorResource = class {
      constructor(execManager, serializeArgs, deserializeStream) {
        this.execManager = execManager;
        this.serializeArgs = serializeArgs;
        this.deserializeStream = deserializeStream;
      }
      async *execute(parentCtx, args, options2) {
        const env_2 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const span = __addDisposableResource4(env_2, createSpan(parentCtx.withName("StreamExecutorResource.execute")), false);
          const ctx = span.ctx;
          const spanContextData = getSpanContextData(ctx);
          const spanContext = spanContextData ? new SpanContext(spanContextData) : void 0;
          const messageStream = this.execManager.createExecInstance(ctx, id => {
            const serialized = this.serializeArgs(id, args);
            return new ExecServerMessage({
              id: serialized.id,
              message: serialized.message,
              execId: options2?.execId,
              machineId: options2?.machineId,
              spanContext,
              acceptHookAdditionalContexts: options2?.hookContextCollector !== void 0 || options2?.deliverAgentStoreConflictNotices === true
            });
          });
          for await (const message of messageStream) {
            if (options2?.hookContextCollector !== void 0 && message.hookAdditionalContexts.length > 0) {
              options2.hookContextCollector.push(...message.hookAdditionalContexts);
            }
            const streamValue = this.deserializeStream(message);
            if (streamValue !== void 0) {
              yield streamValue;
            }
          }
        } catch (e_2) {
          env_2.error = e_2;
          env_2.hasError = true;
        } finally {
          __disposeResources4(env_2);
        }
      }
    };
  }
});
var RESOURCE_NAMES;
var init_resource_names = __esm({
  "../agent-exec/dist/resource-names.js"() {
    "use strict";

    RESOURCE_NAMES = {
      agentStoreConflictExecutor: "agent-store-conflict-executor",
      agentStoreConflictNoticeExecutor: "agent-store-conflict-notice-executor",
      backgroundShellExecutor: "background-shell-executor",
      canvasDiagnosticsExecutor: "canvas-diagnostics-executor",
      computerUseExecutor: "computer-use-executor",
      conversationSearchExecutor: "conversation-search-executor",
      deleteExecutor: "delete-executor",
      diagnosticsExecutor: "diagnostics-executor",
      fetchExecutor: "fetch-executor",
      forceBackgroundShellExecutor: "force-background-shell-executor",
      forceBackgroundSubagentExecutor: "force-background-subagent-executor",
      gitDiffExecutor: "git-diff-executor",
      grepExecutor: "grep-executor",
      hookExecutor: "hook-executor",
      listMcpResourcesExecutor: "list-mcp-resources-executor",
      lsExecutor: "ls-executor",
      mcpAllowlistPrecheckExecutor: "mcp-allowlist-precheck-executor",
      mcpExecutor: "mcp-executor",
      mcpStateExecutor: "mcp-state-executor",
      miniSweAgentBashExecutor: "mini-swe-agent-bash-executor",
      piBashExecutor: "pi-bash-executor",
      piEditExecutor: "pi-edit-executor",
      piFindExecutor: "pi-find-executor",
      piGrepExecutor: "pi-grep-executor",
      piLsExecutor: "pi-ls-executor",
      piReadExecutor: "pi-read-executor",
      piWriteExecutor: "pi-write-executor",
      readExecutor: "read-executor",
      readMcpResourceExecutor: "read-mcp-resource-executor",
      recordScreenExecutor: "record-screen-executor",
      redactedReadExecutor: "redacted-read-executor",
      requestContextExecutor: "request-context-executor",
      shellAllowlistPrecheckExecutor: "shell-allowlist-precheck-executor",
      shellExecutor: "shell-executor",
      shellStreamExecutor: "shell-stream-executor",
      smartModeClassifierExecutor: "smart-mode-classifier-executor",
      subagentAwaitExecutor: "subagent-await-executor",
      subagentExecutor: "subagent-executor",
      webFetchAllowlistPrecheckExecutor: "web-fetch-allowlist-precheck-executor",
      writeBackgroundShellInputExecutor: "write-background-shell-input-executor",
      writeExecutor: "write-executor"
    };
  }
});
function resourceSymbolFor(name17) {
  return Symbol.for(`${RESOURCE_SYMBOL_PREFIX}${name17}`);
}
function createResource(name17, remoteImplementation, controlledImplementation) {
  return {
    name: name17,
    symbol: resourceSymbolFor(name17),
    remoteImplementation,
    registerControlledImplementation: controlledImplementation
  };
}
function resourceEntry(resource, implementation) {
  return [resource, implementation];
}
var RESOURCE_SYMBOL_PREFIX, RemoteResourceAccessor, ResourceDescriptor, RegistryResourceAccessor, CombinedResourceAccessor, ListableCombinedResourceAccessor;
var init_resource_provider = __esm({
  "../agent-exec/dist/resource-provider.js"() {
    "use strict";

    RESOURCE_SYMBOL_PREFIX = "@anysphere/agent-exec/resource/";
    RemoteResourceAccessor = class {
      constructor(remoteExecManager) {
        this.remoteExecManager = remoteExecManager;
      }
      get(resource) {
        return resource.remoteImplementation(this.remoteExecManager);
      }
    };
    ResourceDescriptor = class {
      constructor(resource, value) {
        this.resource = resource;
        this.value = value;
      }
    };
    RegistryResourceAccessor = class {
      constructor() {
        this.resources = new Map();
      }
      register(resource, value) {
        this.resources.set(resource.symbol, new ResourceDescriptor(resource, value));
      }
      get(resource) {
        return this.resources.get(resource.symbol)?.value;
      }
      entries() {
        return Array.from(this.resources.values()).map(value => [value.resource, value.value]);
      }
    };
    CombinedResourceAccessor = class {
      constructor(baseAccessor, localResourceEntries) {
        this.baseAccessor = baseAccessor;
        this.localResources = new Map();
        for (const [resource, implementation] of localResourceEntries) {
          this.localResources.set(resource.symbol, {
            resource,
            implementation
          });
        }
      }
      get(resource) {
        const localEntry = this.localResources.get(resource.symbol);
        if (localEntry) {
          return localEntry.implementation;
        }
        return this.baseAccessor.get(resource);
      }
    };
    ListableCombinedResourceAccessor = class {
      constructor(remoteAccessor, localResourceEntries) {
        this.remoteAccessor = remoteAccessor;
        this.localResources = new Map();
        for (const [resource, implementation] of localResourceEntries) {
          this.localResources.set(resource.symbol, {
            resource,
            implementation
          });
        }
      }
      get(resource) {
        const localEntry = this.localResources.get(resource.symbol);
        if (localEntry) {
          return localEntry.implementation;
        }
        return this.remoteAccessor.get(resource);
      }
      *entries() {
        for (const {
          resource,
          implementation
        } of this.localResources.values()) {
          yield [resource, implementation];
        }
        for (const entry of this.remoteAccessor.entries()) {
          if (!this.localResources.has(entry[0].symbol)) {
            yield entry;
          }
        }
      }
    };
  }
});
function createServerSerializer(argsKey) {
  function serialize(id, args) {
    return new ExecServerMessage({
      id,
      message: {
        case: argsKey,
        value: args
      }
    });
  }
  return serialize;
}
function createClientDeserializer(resultKey) {
  return result => {
    if (result.message.case !== resultKey) {
      return void 0;
    }
    return result.message.value;
  };
}
function createClientSerializer(resultKey) {
  function serialize(id, result) {
    const message = {
      case: resultKey,
      value: result
    };
    return new ExecClientMessage({
      id,
      message
    });
  }
  return serialize;
}
function createServerDeserializer(argsKey) {
  function deserialize(result) {
    if (result.message.case !== argsKey) {
      return void 0;
    }
    return {
      id: result.id,
      args: result.message.value
    };
  }
  return deserialize;
}
var init_serialization = __esm({
  "../agent-exec/dist/serialization.js"() {
    "use strict";

    init_exec_pb();
  }
});
var agentStoreConflictExecutorResource;
var init_agent_store_conflict = __esm({
  "../agent-exec/dist/agent-store-conflict.js"() {
    "use strict";

    init_controlled2();
    init_remote();
    init_resource_names();
    init_resource_provider();
    init_serialization();
    agentStoreConflictExecutorResource = createResource(RESOURCE_NAMES.agentStoreConflictExecutor, execManager => new ExecutorResource(execManager, createServerSerializer("agentStoreConflictArgs"), createClientDeserializer("agentStoreConflictResult")), (implementation, controlledExecManager) => {
      controlledExecManager.register(new SimpleControlledExecHandler(implementation, createServerDeserializer("agentStoreConflictArgs"), createClientSerializer("agentStoreConflictResult")));
    });
  }
});
async function conflictNoticeSyncAndPeek(executor, ctx, args, options2) {
  const result = await executor.execute(ctx, {
    op: "syncAndPeek",
    ...(args?.conversationId !== void 0 ? {
      conversationId: args.conversationId
    } : {}),
    ...(args?.writtenPaths !== void 0 ? {
      writtenPaths: args.writtenPaths
    } : {}),
    ...(args?.timeoutMs !== void 0 ? {
      timeoutMs: args.timeoutMs
    } : {}),
    ...(args?.eager === true ? {
      eager: true
    } : {})
  }, options2);
  return result;
}
async function conflictNoticePeek(executor, ctx, args, options2) {
  const result = await executor.execute(ctx, {
    op: "peek",
    ...(args?.conversationId !== void 0 ? {
      conversationId: args.conversationId
    } : {})
  }, options2);
  return result;
}
async function conflictNoticeAck(executor, ctx, eventIds, args, options2) {
  if (eventIds.length === 0) {
    return;
  }
  await executor.execute(ctx, {
    op: "ack",
    eventIds,
    ...(args?.conversationId !== void 0 ? {
      conversationId: args.conversationId
    } : {})
  }, options2);
}
async function conflictNoticeRelease(executor, ctx, eventIds, args, options2) {
  if (eventIds.length === 0) {
    return;
  }
  await executor.execute(ctx, {
    op: "release",
    eventIds,
    ...(args?.conversationId !== void 0 ? {
      conversationId: args.conversationId
    } : {})
  }, options2);
}