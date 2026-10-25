function runSingleEdit(ctx, {
  formattingOptions,
  contentsBeforeEdit,
  eolSequence,
  edit,
  includeLineNumbers = true,
  multiFile = false,
  useWhitespaceInsensitiveFallback = true
}) {
  const newString = normalizeLineEndings(edit.new_string, eolSequence);
  const oldString = normalizeLineEndings(edit.old_string, eolSequence);
  if (edit.old_string === "") {
    throw new EmptyStringError("old_string");
  }
  if (oldString === newString) {
    throw new IdenticalStringsError();
  }
  const replaceAll = edit.replace_all === true;
  const {
    matches,
    usedWhitespaceInsensitive
  } = findStringMatches(ctx, contentsBeforeEdit, oldString, useWhitespaceInsensitiveFallback, eolSequence);
  const occurrences = matches.length;
  if (occurrences === 0) {
    const fuzzyMatchResult = getClosestFuzzyMatchWithVSCodeDiff(oldString, contentsBeforeEdit.split(eolSequence), eolSequence);
    const fuzzyMatchMessage = fuzzyMatchResult ? ` Found a possible fuzzy match, did you mean:
${addLineNumbers(formattingOptions, fuzzyMatchResult.fuzzyMatch, fuzzyMatchResult.startLineNumberOneIndexed)}` : "";
    const modelVisibleErrorMessage = `The string to replace was not found in the file${usedWhitespaceInsensitive ? " (even after relaxing whitespace)" : ""}.${fuzzyMatchMessage}`;
    throw new StringNotFoundError(modelVisibleErrorMessage, modelVisibleErrorMessage);
  }
  if (occurrences > 1 && !replaceAll) {
    const whitespaceInsensitive = usedWhitespaceInsensitive ? " after relaxing whitespace" : "";
    const modelVisibleErrorMessage = `The string to replace was found multiple times in the file${whitespaceInsensitive}. Use replace_all to replace all occurrences, or include more context to only edit one occurrence.`;
    throw new AmbiguousStringError(modelVisibleErrorMessage);
  }
  if (!replaceAll && !usedWhitespaceInsensitive && contentsBeforeEdit.indexOf(oldString, matches[0].startCharIndexZeroIndexed + 1) !== -1) {
    const modelVisibleErrorMessage = "The string to replace was found at more than one place in the file, and those places overlap, so replace_all would edit only the first. Include more context to only edit one occurrence.";
    throw new AmbiguousStringError(modelVisibleErrorMessage);
  }
  const contentsAfterEdit = replaceAllMatches(contentsBeforeEdit, matches, newString);
  let changedLineRange = null;
  if (includeLineNumbers && matches.length > 0) {
    const firstMatch = matches[0];
    const startLine = contentsBeforeEdit.slice(0, firstMatch.startCharIndexZeroIndexed).split(eolSequence).length;
    const totalLines = newString.split(eolSequence).length;
    changedLineRange = {
      startLine,
      endLine: startLine + totalLines - 1
    };
  }
  const oldLines = oldString.split(eolSequence).length;
  const newLines = newString.split(eolSequence).length;
  const linesRemoved = oldLines * matches.length;
  const linesAdded = newLines * matches.length;
  return {
    contentsAfterEdit,
    changedLineRange,
    usedWhitespaceInsensitive,
    occurrencesModified: matches.length,
    linesAdded,
    linesRemoved
  };
}
function getClosestFuzzyMatchWithVSCodeDiff(searchString, fileLines, _eol = "\n") {
  try {
    const lines2 = searchString.split(/\r?\n/).map(s3 => s3.trim()).filter(s3 => s3.length > 0);
    if (lines2.length === 0) return null;
    const anchor = [...lines2].sort((a, b2) => b2.length - a.length)[0];
    let anchorIndex = -1;
    for (let i = 0; i < fileLines.length; i++) {
      const curr = fileLines[i].trim();
      if (curr.includes(anchor)) {
        anchorIndex = i;
        break;
      }
    }
    if (anchorIndex === -1) {
      const tokens = anchor.split(/\s+/).filter(t => t.length > 2);
      outer: for (let i = 0; i < fileLines.length; i++) {
        const curr = fileLines[i].trim();
        for (const t of tokens) {
          if (curr.includes(t)) {
            anchorIndex = i;
            break outer;
          }
        }
      }
    }
    if (anchorIndex === -1) return null;
    const contextBefore = 2;
    const startLineNumberOneIndexed = Math.max(1, anchorIndex + 1 - contextBefore);
    const desiredSpan = Math.max(lines2.length, 1) + 2 * contextBefore;
    const endLineNumberOneIndexedInclusive = Math.min(fileLines.length, startLineNumberOneIndexed + desiredSpan - 1);
    const fuzzyMatch = fileLines.slice(startLineNumberOneIndexed - 1, endLineNumberOneIndexedInclusive).join("\n");
    return {
      fuzzyMatch,
      startLineNumberOneIndexed,
      endLineNumberOneIndexedInclusive
    };
  } catch {
    return null;
  }
}
var import_node_os26, import_node_path87, __addDisposableResource79, __disposeResources79, logger94, PLAN_MODE_NON_MARKDOWN_EDIT_ERROR, StringNotFoundError, AmbiguousStringError, EmptyStringError, IdenticalStringsError, editCommonPerformEditCounter, editCommonPerformEditSuccessCounter, editCommonPerformEditErrorCounter, editCommonPerformEditLatencyHistogram, editCommonPerformWriteCounter, editCommonPerformWriteErrorCounter, editCommonFullFileContentOmittedCounter, workerDir, extension, sanitizedEnvForWorkers, _piscinaWorkerPool, DIFF_SIZE_THRESHOLD, serializeEditError, withStreamingEditParsedArgs, EDIT_FULL_FILE_CONTENT_MAX_CHARS, NOTEBOOK_VIEW_TYPE_MODEL_ERROR, FileNotFoundError, InvalidFileError, ReadPermissionDeniedError, WritePermissionDeniedError, WriteRejectedError, BinaryFileError, FileTooLargeError, InvalidEditArgsError, PATCH_FILE_HEADER_REGEX, getDiffString;
var init_common15 = __esm({
  "../agent/dist/tools/core/edit/common.js"() {
    "use strict";

    import_node_os26 = __toESM(require("node:os"), 1);
    import_node_path87 = __toESM(require("node:path"), 1);
    init_dist7();
    init_dist8();
    init_dist17();
    init_dist();
    init_dist4();
    init_agent_pb();
    init_edit_tool_pb();
    init_read_exec_pb();
    init_write_exec_pb();
    init_dist3();
    init_jsonparser();
    init_esm_wrapper();
    init_common4();
    init_core2();
    init_formatting();
    init_worker_script_location();
    init_diff_patch_worker();
    init_diff_worker();
    init_plan_mode_file_policy();
    init_post_write_result_decoration();
    init_unified_diff_worker();
    __addDisposableResource79 = function (env, value, async) {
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
    __disposeResources79 = (function (SuppressedError2) {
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
    logger94 = createLogger("@anysphere/agent");
    PLAN_MODE_NON_MARKDOWN_EDIT_ERROR = "Cannot edit non markdown files in plan mode";
    StringNotFoundError = class extends CustomToolCallError {
      constructor(message, modelMessage) {
        super(ToolErrorClassification.UNEXPECTED_ENVIRONMENT, {
          error: message,
          clientVisibleErrorMessage: "The string to replace was not found in the file.",
          modelVisibleErrorMessage: modelMessage
        });
        this.name = "StringNotFoundError";
      }
    };
    StringNotFoundError.telemetryName = "StringNotFoundError";
    AmbiguousStringError = class extends CustomToolCallError {
      constructor(message) {
        super(ToolErrorClassification.UNEXPECTED_ENVIRONMENT, {
          error: message,
          clientVisibleErrorMessage: "The model provided an ambiguous search string to replace",
          modelVisibleErrorMessage: message
        });
        this.name = "AmbiguousStringError";
      }
    };
    AmbiguousStringError.telemetryName = "AmbiguousStringError";
    EmptyStringError = class extends CustomToolCallError {
      constructor(field2) {
        const message = `${field2} is empty`;
        super(ToolErrorClassification.UNEXPECTED_ENVIRONMENT, {
          error: message,
          clientVisibleErrorMessage: "Incorrect tool arguments",
          modelVisibleErrorMessage: message
        });
        this.name = "EmptyStringError";
      }
    };
    EmptyStringError.telemetryName = "EmptyStringError";
    IdenticalStringsError = class extends CustomToolCallError {
      constructor() {
        const message = "old_string and new_string are exactly the same";
        super(ToolErrorClassification.INVALID_ARGS, {
          error: message,
          clientVisibleErrorMessage: "Incorrect tool arguments",
          modelVisibleErrorMessage: message
        });
        this.name = "IdenticalStringsError";
      }
    };
    IdenticalStringsError.telemetryName = "IdenticalStringsError";
    editCommonPerformEditCounter = createCounter("agent.tools.edit_common.perform_edit.total", {
      description: "Total performEdit operations",
      labelNames: []
    });
    editCommonPerformEditSuccessCounter = createCounter("agent.tools.edit_common.perform_edit.success", {
      description: "Successful performEdit operations",
      labelNames: []
    });
    editCommonPerformEditErrorCounter = createCounter("agent.tools.edit_common.perform_edit.error", {
      description: "Failed performEdit operations",
      labelNames: ["error_type"]
    });
    editCommonPerformEditLatencyHistogram = createHistogram("agent.tools.edit_common.perform_edit.latency_ms", {
      description: "Latency of performEdit operations in milliseconds",
      labelNames: []
    });
    editCommonPerformWriteCounter = createCounter("agent.tools.edit_common.perform_write.total", {
      description: "Total performWrite operations",
      labelNames: []
    });
    editCommonPerformWriteErrorCounter = createCounter("agent.tools.edit_common.perform_write.error", {
      description: "Failed performWrite operations",
      labelNames: ["error_type"]
    });
    editCommonFullFileContentOmittedCounter = createCounter("agent.tools.edit_common.full_file_content_omitted", {
      description: "Full file texts omitted for exceeding the size cap",
      labelNames: []
    });
    ({
      dir: workerDir,
      extension
    } = resolveWorkerLocation(import_meta_url, "diff-worker"));
    sanitizedEnvForWorkers = Object.fromEntries(Object.entries(process.env).filter(([key, value]) => key !== "NSOLID_STATSD" && value !== void 0));
    DIFF_SIZE_THRESHOLD = 256 * 1024;
    serializeEditError = (error3, currentTool) => {
      if (error3 instanceof WriteRejectedError) {
        return createEditToolCall(new EditToolCall({
          ...currentTool,
          result: new EditResult({
            result: {
              case: "rejected",
              value: new EditRejected({
                path: error3.path,
                reason: error3.reason
              })
            }
          })
        }));
      }
      if (error3 instanceof ReadPermissionDeniedError) {
        return createEditToolCall(new EditToolCall({
          ...currentTool,
          result: new EditResult({
            result: {
              case: "readPermissionDenied",
              value: new EditReadPermissionDenied({
                path: error3.path
              })
            }
          })
        }));
      }
      if (error3 instanceof WritePermissionDeniedError) {
        return createEditToolCall(new EditToolCall({
          ...currentTool,
          result: new EditResult({
            result: {
              case: "writePermissionDenied",
              value: new EditWritePermissionDenied({
                path: error3.path,
                error: error3.message,
                isReadonly: error3.isReadonly
              })
            }
          })
        }));
      }
      if (error3 instanceof FileNotFoundError) {
        return createEditToolCall(new EditToolCall({
          ...currentTool,
          result: new EditResult({
            result: {
              case: "fileNotFound",
              value: new EditFileNotFound({
                path: error3.path
              })
            }
          })
        }));
      }
      if (error3 instanceof ToolCallError) {
        return createEditToolCall(new EditToolCall({
          ...currentTool,
          result: new EditResult({
            result: {
              case: "error",
              value: new EditError({
                error: error3.clientVisibleErrorMessage,
                modelVisibleError: error3.modelVisibleErrorMessage
              })
            }
          })
        }));
      }
      const errorMessage4 = error3 instanceof Error ? error3.message : String(error3);
      return createEditToolCall(new EditToolCall({
        ...currentTool,
        result: new EditResult({
          result: {
            case: "error",
            value: new EditError({
              error: errorMessage4,
              modelVisibleError: errorMessage4
            })
          }
        })
      }));
    };
    withStreamingEditParsedArgs = (parametersSchema30, execute, initialToolCall, options2) => {
      return async (ctx, interactionHandler, argsStream, meta) => {
        const replayableStream = new ReplayableAsyncIterable(argsStream);
        const emitInvalidArgs = async errorMessage4 => {
          throw new ToolCallArgParseError(errorMessage4 ?? "Invalid arguments");
        };
        void interactionHandler.emitPartialToolCall(ctx, meta.toolCallId, initialToolCall);
        const pathPath = normalizeJsonPath(options2.path);
        const streamPath = options2.streamField ? normalizeJsonPath(options2.streamField) : void 0;
        const parser = new JSONParser({
          emitPartialTokens: true,
          emitPartialValues: true
        });
        let parserError;
        parser.onError = err => {
          parserError = err;
        };
        let bufferedArgs = "";
        let currentPath;
        let lastPathValue;
        let lastStreamLength = 0;
        let lockHandle;
        let pathJustParsed = false;
        let parseSucceeded = false;
        const {
          fileOperationLockManager
        } = options2;
        const emitPathPartial = () => {
          if (currentPath === void 0) {
            return;
          }
          const partialToolCall = new EditToolCall({
            args: new EditArgs({
              path: currentPath
            })
          });
          void interactionHandler.emitPartialToolCall(ctx, meta.toolCallId, createEditToolCall(partialToolCall));
        };
        const emitStreamDelta = delta => {
          if (delta.length === 0) {
            return;
          }
          void interactionHandler.emitToolCallDelta(ctx, meta.toolCallId, new ToolCallDelta({
            delta: {
              case: "editToolCallDelta",
              value: new EditToolCallDelta({
                streamContentDelta: delta
              })
            }
          }));
        };
        parser.onValue = parsedInfo => {
          if (typeof parsedInfo.value === "string" && !parsedInfo.partial && matchesJsonPath(parsedInfo, pathPath)) {
            if (parsedInfo.value !== lastPathValue) {
              currentPath = parsedInfo.value;
              lastPathValue = parsedInfo.value;
              pathJustParsed = true;
            }
            return;
          }
          if (streamPath !== void 0 && typeof parsedInfo.value === "string" && matchesJsonPath(parsedInfo, streamPath)) {
            const currentValue = parsedInfo.value;
            const deltaContent = currentValue.length >= lastStreamLength ? currentValue.slice(lastStreamLength) : "";
            lastStreamLength = currentValue.length;
            emitStreamDelta(deltaContent);
          }
        };
        try {
          const env_1 = {
            stack: [],
            error: void 0,
            hasError: false
          };
          try {
            for await (const chunk of replayableStream) {
              bufferedArgs += chunk;
              parser.write(chunk);
              if (parserError) {
                throw parserError;
              }
              if (pathJustParsed && currentPath !== void 0) {
                pathJustParsed = false;
                if (lockHandle === void 0) {
                  lockHandle = await fileOperationLockManager.waitForLock(ctx, currentPath);
                }
                emitPathPartial();
              }
            }
            const parsedArgs = parametersSchema30.safeParse(JSON.parse(bufferedArgs));
            if (!parsedArgs.success) {
              const errorMessages = parsedArgs.error.errors.map(err => {
                const path57 = err.path.length > 0 ? err.path.join(".") : "argument";
                return `${path57}: ${err.message}`;
              });
              const formattedError = `Invalid arguments:
${errorMessages.join("\n")}`;
              return await emitInvalidArgs(formattedError);
            }
            if (lockHandle === void 0) {
              throw new ToolCallArgParseError("Failed to acquire file lock - path may not have been parsed");
            }
            parseSucceeded = true;
            const coreExecuteSpan = __addDisposableResource79(env_1, createSpan(ctx.withName("coreExecute")), false);
            return await execute(coreExecuteSpan.ctx, interactionHandler, parsedArgs.data, meta);
          } catch (e_1) {
            env_1.error = e_1;
            env_1.hasError = true;
          } finally {
            __disposeResources79(env_1);
          }
        } catch (e) {
          if (ctx.signal.aborted) {
            logger94[isIntentionalAbortReason(ctx.reason) ? "info" : "warn"](ctx, "withStreamingEditParsedArgs aborted", {
              error: e,
              intentionalAbort: isIntentionalAbortReason(ctx.reason)
            });
            throw new ToolCallAbortedError();
          }
          logger94.error(ctx, "Error in withStreamingEditParsedArgs", e);
          if (e instanceof ToolCallArgParseError || e instanceof ToolCallError) {
            throw e;
          }
          if (parseSucceeded) {
            const message = e instanceof Error ? e.message : String(e);
            throw new ToolCallError({
              clientVisibleErrorMessage: message,
              modelVisibleErrorMessage: message,
              error: message
            });
          }
          const errorMessage4 = e instanceof Error ? e.message : void 0;
          return await emitInvalidArgs(errorMessage4);
        } finally {
          if (lockHandle !== void 0) {
            lockHandle[Symbol.dispose]();
          }
        }
      };
    };
    EDIT_FULL_FILE_CONTENT_MAX_CHARS = 512 * 1024;
    NOTEBOOK_VIEW_TYPE_MODEL_ERROR = "This notebook could not be opened for editing because the editor environment has no notebook provider for it (for example, Jupyter/notebook support is unavailable). This is an environment limitation, not a problem with the edit itself \u2014 retrying will not help.";
    FileNotFoundError = class extends CustomToolCallError {
      constructor(path57, message, modelMessage) {
        super(ToolErrorClassification.UNEXPECTED_ENVIRONMENT, {
          error: message,
          clientVisibleErrorMessage: message,
          modelVisibleErrorMessage: modelMessage
        });
        this.path = path57;
      }
    };
    FileNotFoundError.telemetryName = "FileNotFoundError";
    InvalidFileError = class extends CustomToolCallError {
      constructor(path57, reason) {
        const message = `${reason || "Path is not a valid file to read"}: ${path57}`;
        super(ToolErrorClassification.UNEXPECTED_ENVIRONMENT, {
          error: message,
          clientVisibleErrorMessage: message,
          modelVisibleErrorMessage: message
        });
      }
    };
    InvalidFileError.telemetryName = "InvalidFileError";
    ReadPermissionDeniedError = class extends CustomToolCallError {
      constructor(path57, message, modelMessage) {
        super(ToolErrorClassification.UNEXPECTED_ENVIRONMENT, {
          error: message,
          clientVisibleErrorMessage: message,
          modelVisibleErrorMessage: modelMessage
        });
        this.path = path57;
      }
    };
    ReadPermissionDeniedError.telemetryName = "ReadPermissionDeniedError";
    WritePermissionDeniedError = class extends CustomToolCallError {
      constructor(path57, isReadonly, message, modelMessage) {
        super(ToolErrorClassification.UNEXPECTED_ENVIRONMENT, {
          error: message,
          clientVisibleErrorMessage: message,
          modelVisibleErrorMessage: modelMessage
        });
        this.path = path57;
        this.isReadonly = isReadonly;
      }
    };
    WritePermissionDeniedError.telemetryName = "WritePermissionDeniedError";
    WriteRejectedError = class extends CustomToolCallError {
      constructor(path57, reason, message) {
        super(ToolErrorClassification.USER_REJECTED, {
          error: message,
          clientVisibleErrorMessage: message,
          modelVisibleErrorMessage: reason
        });
        this.path = path57;
        this.reason = reason;
      }
    };
    WriteRejectedError.telemetryName = "WriteRejectedError";
    BinaryFileError = class extends CustomToolCallError {
      constructor(message, modelMessage) {
        super(ToolErrorClassification.UNEXPECTED_ENVIRONMENT, {
          error: message,
          clientVisibleErrorMessage: message,
          modelVisibleErrorMessage: modelMessage
        });
      }
    };
    BinaryFileError.telemetryName = "BinaryFileError";
    FileTooLargeError = class extends CustomToolCallError {
      constructor(message, modelMessage) {
        super(ToolErrorClassification.UNEXPECTED_ENVIRONMENT, {
          error: message,
          clientVisibleErrorMessage: message,
          modelVisibleErrorMessage: modelMessage
        });
      }
    };
    FileTooLargeError.telemetryName = "FileTooLargeError";
    InvalidEditArgsError = class extends CustomToolCallError {
      constructor(msgs) {
        super(ToolErrorClassification.INVALID_ARGS, msgs);
      }
    };
    InvalidEditArgsError.telemetryName = "InvalidEditArgsError";
    PATCH_FILE_HEADER_REGEX = /^\*\*\* (?:Add|Update) File: (.+)$/;
    getDiffString = async params => {
      if (params.skip === true) {
        return {
          diffString: "",
          linesAdded: 0,
          linesRemoved: 0
        };
      }
      const totalSize = params.original.length + params.new.length;
      const useWorker = totalSize > DIFF_SIZE_THRESHOLD && !isSeaProcess();
      if (useWorker) {
        return await getPiscinaWorkerPool().run(params, {
          filename: import_node_path87.default.join(workerDir, `./diff-worker.${extension}`)
        });
      } else {
        return calculateDiff(params);
      }
    };
  }
});
function stringifyPlanFrontmatter(content, data) {
  return grayMatterStringify(content, data, planFrontmatterStringifyOptions);
}
function sanitizePlanFileBaseName(name17) {
  const s3 = name17.toLowerCase().trim().replace(/[<>:"/\\|?*]/g, "_").replace(/\s+/g, "_").replace(/[^a-z0-9_]+/g, "_").replace(/_+/g, "_").replace(/^_|_$/g, "");
  return s3.length > 0 ? s3 : "plan";
}
function todoToYamlObject(todo) {
  const o = {
    id: todo.id,
    content: todo.content,
    status: "pending"
  };
  if ((todo.dependencies?.length ?? 0) > 0) {
    o.dependencies = todo.dependencies;
  }
  return o;
}
function buildPlanFrontmatter(args) {
  const todos = args.todos ?? [];
  return {
    name: args.name,
    overview: args.overview ?? "",
    todos: todos.map(todoToYamlObject),
    isProject: false
  };
}
function serializePlanFileContent(args) {
  return stringifyPlanFrontmatter(args.plan, buildPlanFrontmatter(args));
}
function absolutePathToFileUrl(absolutePath) {
  const trimmed = absolutePath.trim();
  const forward = trimmed.replace(/\\/g, "/");
  if (/^[A-Za-z]:\//.test(forward)) {
    return `file:///${encodeURI(forward)}`;
  }
  return `file://${encodeURI(forward)}`;
}
function getLatestPlanRegistryEntry(stateHandler) {
  let latestPlanEntry;
  for (const planEntry of stateHandler.plans.values()) {
    latestPlanEntry = planEntry;
  }
  return latestPlanEntry;
}
async function buildTodoStatusMap(ctx, stateHandler) {
  const todoStatuses = new Map();
  for (const todoRef of stateHandler.todos) {
    const todo = fromRedactedTodoItem(await todoRef.get(ctx), PrivacyCapability.UNSAFE_ALWAYS_ALLOWED);
    todoStatuses.set(todo.id, todoStatusToString(todo.status));
  }
  return todoStatuses;
}
function updateTodoStatusArray(todos, todoStatuses) {
  let didUpdate = false;
  const updatedTodos = todos.map(todo => {
    const parsedTodo = planTodoFrontmatterSchema.safeParse(todo);
    if (!parsedTodo.success) {
      return todo;
    }
    const nextStatus = todoStatuses.get(parsedTodo.data.id);
    if (nextStatus === void 0 || parsedTodo.data.status === nextStatus) {
      return todo;
    }
    didUpdate = true;
    return {
      ...parsedTodo.data,
      status: nextStatus
    };
  });
  return {
    didUpdate,
    updatedTodos
  };
}
async function syncLatestPlanTodosToFile(options2) {
  const {
    ctx,
    resourceAccessor,
    stateHandler,
    toolCallId
  } = options2;
  const latestPlanEntry = getLatestPlanRegistryEntry(stateHandler);
  if (!latestPlanEntry?.path) {
    return;
  }
  const todoStatuses = await buildTodoStatusMap(ctx, stateHandler);
  if (todoStatuses.size === 0) {
    return;
  }
  try {
    const readExecutor = resourceAccessor.get(readExecutorResource);
    const readResult = await readExecutor.execute(ctx, new ReadArgs({
      path: latestPlanEntry.path,
      toolCallId
    }), {
      execId: generateSeededUuid(`${toolCallId}-sync-plan-read`)
    });
    if (readResult.result.case !== "success") {
      logger95.warn(ctx, "Failed to read latest plan file while syncing todos", {
        planPath: latestPlanEntry.path,
        resultCase: readResult.result.case
      });
      return;
    }
    if (readResult.result.value.output.case !== "content") {
      logger95.warn(ctx, "Latest plan file is not readable as text", {
        planPath: latestPlanEntry.path,
        outputCase: readResult.result.value.output.case
      });
      return;
    }
    const originalContent = readResult.result.value.output.value;
    const parsedPlan = grayMatter(originalContent);
    const parsedFrontmatter = planFrontmatterSchema.safeParse(parsedPlan.data);
    if (!parsedFrontmatter.success) {
      return;
    }
    let updatedFrontmatter = parsedFrontmatter.data;
    let didUpdate = false;
    if (updatedFrontmatter.todos !== void 0) {
      const updatedTodos = updateTodoStatusArray(updatedFrontmatter.todos, todoStatuses);
      if (updatedTodos.didUpdate) {
        updatedFrontmatter = {
          ...updatedFrontmatter,
          todos: updatedTodos.updatedTodos
        };
        didUpdate = true;
      }
    }
    if (updatedFrontmatter.phases !== void 0) {
      let didUpdatePhases = false;
      const updatedPhases = updatedFrontmatter.phases.map(phase => {
        const parsedPhase = planPhaseFrontmatterSchema.safeParse(phase);
        if (!parsedPhase.success || parsedPhase.data.todos === void 0) {
          return phase;
        }
        const updatedTodos = updateTodoStatusArray(parsedPhase.data.todos, todoStatuses);
        if (!updatedTodos.didUpdate) {
          return phase;
        }
        didUpdatePhases = true;
        return {
          ...parsedPhase.data,
          todos: updatedTodos.updatedTodos
        };
      });
      if (didUpdatePhases) {
        updatedFrontmatter = {
          ...updatedFrontmatter,
          phases: updatedPhases
        };
        didUpdate = true;
      }
    }
    if (!didUpdate) {
      return;
    }
    const updatedContent = stringifyPlanFrontmatter(parsedPlan.content, updatedFrontmatter);
    if (updatedContent === originalContent) {
      return;
    }
    const {
      diffString,
      linesAdded,
      linesRemoved
    } = await getDiffString({
      original: originalContent,
      new: updatedContent
    });
    await performWrite(ctx, resourceAccessor, latestPlanEntry.path, updatedContent, {
      resultForModel: `Synced TODO states to ${latestPlanEntry.path}`,
      linesAdded,
      linesRemoved,
      diffString,
      originalContent
    }, {
      toolCallId
    }, stateHandler);
  } catch (error3) {
    logger95.error(ctx, "Failed to sync latest plan file todos", error3, {
      planPath: latestPlanEntry.path
    });
  }
}
async function createBackendControlledPlanFile(options2) {
  const {
    ctx,
    resourceAccessor,
    args,
    toolCallId,
    requestContext
  } = options2;
  const artifactsFolderPath = requestContext.env?.artifactsFolder;
  if (typeof artifactsFolderPath !== "string" || artifactsFolderPath.length === 0) {
    throw new Error("Backend plan write requires requestContext.env.artifactsFolder");
  }
  const joinFn = getRequestPathModule(requestContext);
  const plansDir = joinFn.join(artifactsFolderPath, "plans");
  const name17 = args.name;
  if (name17.length === 0) {
    throw new Error("CreatePlan name is required and must be non-empty when writing a backend plan file");
  }
  const shortId = (0, import_node_crypto40.randomUUID)().slice(0, 8);
  const sanitizedBaseName = sanitizePlanFileBaseName(name17);
  const planId = `${sanitizedBaseName}_${shortId}`;
  const filePath = joinFn.join(plansDir, `${planId}.plan.md`);
  const fileContent = serializePlanFileContent(args);
  const writeExecutor = resourceAccessor.get(writeExecutorResource);
  const writeExecId = generateSeededUuid(`${toolCallId}-backend-plan-write`);
  const writeResult = await writeExecutor.execute(ctx, new WriteArgs({
    path: filePath,
    fileText: fileContent,
    toolCallId
  }), {
    execId: writeExecId
  });
  switch (writeResult.result.case) {
    case "success":
      {
        const writtenPath = writeResult.result.value.path;
        return {
          planRegistryEntry: new PlanRegistryEntry({
            id: planId,
            path: writtenPath
          }),
          planUri: absolutePathToFileUrl(writtenPath)
        };
      }
    case "permissionDenied":
      {
        const v2 = writeResult.result.value;
        throw new Error(`Backend plan write permission denied: ${v2.error ?? v2.path}`);
      }
    case "noSpace":
      throw new Error("Backend plan write failed: no space");
    case "error":
      throw new Error(`Backend plan write failed: ${writeResult.result.value.error}`);
    case "rejected":
      throw new Error(`Backend plan write rejected: ${writeResult.result.value.reason}`);
    case void 0:
      throw new Error("Backend plan write failed: unknown result");
    default:
      {
        const _exhaustive = writeResult.result;
        throw new Error(`Unhandled write result: ${String(_exhaustive)}`);
      }
  }
}
var import_node_crypto40, logger95, planTodoFrontmatterSchema, planPhaseFrontmatterSchema, planFrontmatterSchema, planFrontmatterStringifyOptions;
var init_backend_plan_utils = __esm({
  "../agent/dist/tools/core/create-plan/backend-plan-utils.js"() {
    "use strict";

    import_node_crypto40 = require("node:crypto");
    init_dist8();
    init_dist();
    init_agent_pb();
    init_read_exec_pb();
    init_write_exec_pb();
    init_agent_v1();
    init_dist12();
    init_gray_matter();
    init_zod();
    init_request_path();
    init_common4();
    init_common15();
    init_common13();
    logger95 = createLogger("@anysphere/agent:backend-plan-utils");
    planTodoFrontmatterSchema = external_exports.object({
      id: external_exports.string(),
      status: external_exports.unknown().optional()
    }).passthrough();
    planPhaseFrontmatterSchema = external_exports.object({
      todos: external_exports.array(external_exports.unknown()).optional()
    }).passthrough();
    planFrontmatterSchema = external_exports.object({
      todos: external_exports.array(external_exports.unknown()).optional(),
      phases: external_exports.array(external_exports.unknown()).optional()
    }).passthrough();
    planFrontmatterStringifyOptions = {
      indent: 2,
      lineWidth: -1,
      quotingType: '"',
      forceQuotes: false
    };
  }
});
var init_jsonTypes = __esm({
  "../../node_modules/.pnpm/@streamparser+json@0.0.21/node_modules/@streamparser/json/dist/mjs/utils/types/jsonTypes.js"() {}
});
var init_parsedTokenInfo = __esm({
  "../../node_modules/.pnpm/@streamparser+json@0.0.21/node_modules/@streamparser/json/dist/mjs/utils/types/parsedTokenInfo.js"() {
    init_tokenType();
  }
});
var init_parsedElementInfo = __esm({
  "../../node_modules/.pnpm/@streamparser+json@0.0.21/node_modules/@streamparser/json/dist/mjs/utils/types/parsedElementInfo.js"() {}
});
var init_mjs = __esm({
  "../../node_modules/.pnpm/@streamparser+json@0.0.21/node_modules/@streamparser/json/dist/mjs/index.js"() {
    init_jsonparser();
    init_tokenizer();
    init_tokenparser();
    init_utf_8();
    init_jsonTypes();
    init_parsedTokenInfo();
    init_parsedElementInfo();
    init_stackElement();
    init_tokenType();
  }
});
function createCreatePlanToolCall(createPlanTool) {
  return new ToolCall({
    tool: {
      case: "createPlanToolCall",
      value: createPlanTool
    }
  });
}