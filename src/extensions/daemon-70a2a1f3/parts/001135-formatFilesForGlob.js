function formatFilesForGlob(result, searchRoot) {
  if (result.result.case === "error") {
    return truncateOutput(result.result.value.error, TOTAL_CHARACTER_BUDGET, true).output;
  }
  if (result.result.case !== "success") {
    return `glob_file_search didn't return the result`;
  }
  const success = result.result.value;
  let directoryString = "";
  const normalizedRoot = searchRoot.replace(/\/$/, "");
  const resultFiles = normalizedRoot === "." ? success.files.map(f2 => f2.replace(/^\.\//, "")) : success.files;
  let listedAll = true;
  if (resultFiles.length === 0) {
    directoryString += `Result of search in '${searchRoot}': 0 files found
`;
  } else {
    directoryString += `Result of search in '${searchRoot}'`;
    if (success.ripgrepTruncated !== true) {
      directoryString += ` (total ${success.totalFiles} file${success.totalFiles === 1 ? "" : "s"})`;
    }
    directoryString += ":\n";
    const budgetPerDirectory = TOTAL_CHARACTER_BUDGET;
    for (let i = 0; i < resultFiles.length; i++) {
      const file = resultFiles[i];
      if (directoryString.length + file.length > budgetPerDirectory) {
        const remaining = Math.max(0, success.totalFiles - i);
        if (success.ripgrepTruncated) {
          directoryString += `... at least ${remaining} more files ... (Do a more specific search if needed)
`;
        } else {
          directoryString += `... ${remaining} more files ... (Do a more specific search if needed)
`;
        }
        listedAll = false;
        break;
      }
      directoryString += `- ${file}
`;
    }
  }
  if (listedAll && resultFiles.length > 0 && (success.ripgrepTruncated === true || success.clientTruncated === true)) {
    directoryString += truncationNotice(success.totalFiles, success.ripgrepTruncated === true);
  }
  return directoryString;
}
function mapGrepResultToGlobToolResult(r) {
  if (r.result.case === "error") {
    return new GlobToolResult({
      result: {
        case: "error",
        value: {
          error: r.result.value.error
        }
      }
    });
  }
  if (r.result.case !== "success") {
    return new GlobToolResult({
      result: {
        case: void 0,
        value: void 0
      }
    });
  }
  const s3 = r.result.value;
  if (Object.keys(s3.workspaceResults).length === 0) {
    return new GlobToolResult({
      result: {
        case: void 0,
        value: void 0
      }
    });
  }
  const hasTargetDirectory = s3.path !== void 0 && s3.path !== "";
  const processedFiles = [];
  let totalFiles = 0;
  let clientTruncated = false;
  let ripgrepTruncated = false;
  let foundAnyFileResult = false;
  for (const [workspaceRoot, result] of Object.entries(s3.workspaceResults)) {
    if (result.result.case !== "files") {
      continue;
    }
    foundAnyFileResult = true;
    const filesRes = result.result.value;
    let files = filesRes.files;
    if (hasTargetDirectory) {
      const targetDirectory = (0, import_node_path89.isAbsolute)(s3.path) ? s3.path : (0, import_node_path89.resolve)(workspaceRoot, s3.path);
      files = filesRes.files.map(file => {
        const absoluteFilePath = (0, import_node_path89.resolve)(workspaceRoot, file);
        return (0, import_node_path89.relative)(targetDirectory, absoluteFilePath) || (0, import_node_path89.basename)(absoluteFilePath);
      });
    }
    processedFiles.push(...files);
    totalFiles += filesRes.totalFiles;
    clientTruncated = clientTruncated || filesRes.clientTruncated;
    ripgrepTruncated = ripgrepTruncated || filesRes.ripgrepTruncated;
  }
  if (!foundAnyFileResult) {
    return new GlobToolResult({
      result: {
        case: void 0,
        value: void 0
      }
    });
  }
  const success = new GlobToolSuccess({
    pattern: s3.pattern,
    path: s3.path,
    files: processedFiles,
    totalFiles,
    clientTruncated,
    ripgrepTruncated
  });
  return new GlobToolResult({
    result: {
      case: "success",
      value: success
    }
  });
}
var import_node_path89, __addDisposableResource90, __disposeResources90, EMPTY_PATTERN_FALLBACK_REGEX, globEmptyPatternFallback, description2, parametersSchemaLatest2, parametersSchemaDsv32, TOTAL_CHARACTER_BUDGET, createGlobTool;
var init_glob = __esm({
  "../agent/dist/tools/core/glob/glob.js"() {
    "use strict";

    import_node_path89 = require("node:path");
    init_dist8();
    init_dist17();
    init_dist();
    init_dist4();
    init_agent_pb();
    init_glob_tool_pb();
    init_grep_exec_pb();
    init_zod();
    init_mcp_metrics();
    init_common4();
    init_core2();
    init_ripgrep_error_classification();
    __addDisposableResource90 = function (env, value, async) {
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
    __disposeResources90 = (function (SuppressedError2) {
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
    EMPTY_PATTERN_FALLBACK_REGEX = ".";
    globEmptyPatternFallback = createCounter("glob.empty_pattern_fallback", {
      description: "Glob retries after an executor rejected the empty-pattern invocation shape",
      labelNames: ["outcome"]
    });
    description2 = `
Tool to search for files matching a glob pattern

- Works fast with codebases of any size
- Returns matching file paths sorted by modification time
- Use this tool when you need to find files by name patterns
- You have the capability to call multiple tools in a single response. It is always better to speculatively perform multiple searches that are potentially useful as a batch.
`;
    parametersSchemaLatest2 = external_exports.object({
      target_directory: external_exports.string().optional().describe("Absolute path to directory to search for files in. If not provided, defaults to Cursor workspace root."),
      glob_pattern: external_exports.string().describe(`The glob pattern to match files against.
Patterns not starting with "**/" are automatically prepended with "**/" to enable recursive searching.

Examples:
	- "*.js" (becomes "**/*.js") - find all .js files
	- "**/node_modules/**" - find all node_modules directories
	- "**/test/**/test_*.ts" - find all test_*.ts files in any test directory`)
    });
    parametersSchemaDsv32 = external_exports.object({
      target_directory: external_exports.string().optional().describe("Path to directory to search for files in. If not provided, defaults to Cursor workspace roots."),
      glob_pattern: external_exports.string().describe(`The glob pattern to match files against.
Patterns not starting with "**/" are automatically prepended with "**/" to enable recursive searching.

Examples:
	- "*.js" (becomes "**/*.js") - find all .js files
	- "**/node_modules/**" - find all node_modules directories
	- "**/test/**/test_*.ts" - find all test_*.ts files in any test directory
`)
    });
    TOTAL_CHARACTER_BUDGET = 5e3;
    createGlobTool = (resourceAccessor, promptVersion = "latest") => {
      const grepExecutor = resourceAccessor.get(grepExecutorResource);
      const execute = async (parentCtx, interactionHandler, rawArgs, meta) => {
        const env_1 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const spanCtxt = __addDisposableResource90(env_1, createSpan(parentCtx.withName("globExecute")), false);
          const normalizedGlob = normalizeGlob(rawArgs.glob_pattern);
          if (normalizedGlob === "**/") {
            const errorMessage4 = 'glob_pattern is empty. Pass "*" to match every file.';
            throw new CustomToolCallError(ToolErrorClassification.INVALID_ARGS, {
              clientVisibleErrorMessage: errorMessage4,
              modelVisibleErrorMessage: errorMessage4,
              error: errorMessage4
            });
          }
          trackMcpDirectoryAccessIfApplicable(spanCtxt.ctx, rawArgs.target_directory, "glob");
          const args = new GrepArgs({
            path: rawArgs.target_directory,
            glob: normalizedGlob,
            outputMode: "files_with_matches",
            toolCallId: meta.toolCallId
          });
          const displayArgs = new GlobToolArgs({
            targetDirectory: rawArgs.target_directory,
            globPattern: rawArgs.glob_pattern
          });
          const baseToolCall = new GlobToolCall({
            args: displayArgs,
            result: void 0
          });
          const grepResult = await interactionHandler.executeToolCall(spanCtxt.ctx, createGlobToolCall(baseToolCall), meta.toolCallId, async ctx => {
            const execId = generateSeededUuid(meta.toolCallId);
            let execResult = await grepExecutor.execute(ctx, args, {
              execId,
              hookContextCollector: meta.hookContextCollector
            });
            if (execResult.result.case === "error" && isEmptyPatternExecutorError(execResult.result.value.error)) {
              const retryResult = await grepExecutor.execute(ctx, new GrepArgs({
                ...args,
                pattern: EMPTY_PATTERN_FALLBACK_REGEX
              }), {
                execId: generateSeededUuid(`${meta.toolCallId}:empty-pattern-fallback`),
                hookContextCollector: meta.hookContextCollector
              });
              globEmptyPatternFallback.increment(ctx, 1, {
                outcome: retryResult.result.case === "success" ? "success" : "error"
              });
              if (retryResult.result.case === "success") {
                execResult = retryResult;
              }
            }
            switch (execResult.result.case) {
              case "success":
                return execResult;
              case "error":
                throw classifyRipgrepError(execResult.result.value.error);
              default:
                throw new Error(`Unexpected result case: ${execResult.result.case}`);
            }
          }, r => createGlobToolCall(new GlobToolCall({
            ...baseToolCall,
            result: mapGrepResultToGlobToolResult(r)
          })), meta.hookContextCollector);
          return mapGrepResultToGlobToolResult(grepResult);
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources90(env_1);
        }
      };
      const render2 = async (_ctx, result, _props) => {
        const searchRoot = result.result.case === "success" ? result.result.value.path || "." : ".";
        return createStringResult(formatFilesForGlob(result, searchRoot));
      };
      const name17 = promptVersion === "dsv3-1018" ? "glob_file_search" : "Glob";
      const parametersSchema30 = getParametersSchema3(promptVersion);
      return createZodAgentTool("GLOB", {
        name: name17,
        descriptionGenerator: _props => description2,
        parameters: parametersSchema30,
        execute: withSafeParsedArgs(parametersSchema30, execute, createGlobToolCall(new GlobToolCall())),
        render: render2,
        serializeError: error3 => {
          const errorMessage4 = error3 instanceof Error ? error3.message : String(error3);
          const modelVisibleError = truncateOutput(errorMessage4, TOTAL_CHARACTER_BUDGET, true).output;
          return createGlobToolCall(new GlobToolCall({
            result: new GlobToolResult({
              result: {
                case: "error",
                value: new GlobToolError({
                  error: modelVisibleError
                })
              }
            })
          }));
        }
      });
    };
  }
});
function formatGoalElapsedLabel(elapsedMs2) {
  const elapsedSeconds = Math.max(0, Math.floor(elapsedMs2 / 1e3));
  const hours = Math.floor(elapsedSeconds / 3600);
  const minutes = Math.floor(elapsedSeconds % 3600 / 60);
  const seconds = elapsedSeconds % 60;
  if (hours > 0) {
    return `${hours}h ${minutes}m ${seconds}s`;
  }
  if (minutes > 0) {
    return `${minutes}m ${seconds}s`;
  }
  return `${seconds}s`;
}
function formatUpdateGoalSuccess(status, clock) {
  const statusName = goalStatusNameByValue.get(status) ?? "unknown";
  if (status !== GoalStatus.COMPLETE || clock?.activeDurationMs === void 0) {
    return `Goal is now ${statusName}`;
  }
  const runtime = formatGoalElapsedLabel(goalElapsedMs(clock, Date.now()));
  return `Goal is now ${statusName}. Report total runtime to the user: ${runtime}`;
}
function durableGoalId(conversationId, toolCallId) {
  const hash = (0, import_node_crypto43.createHash)("sha256").update(conversationId).update("\0").update(toolCallId).digest("hex");
  return `${hash.slice(0, 8)}-${hash.slice(8, 12)}-5${hash.slice(13, 16)}-${(Number.parseInt(hash[16], 16) & 3 | 8).toString(16)}${hash.slice(17, 20)}-${hash.slice(20, 32)}`;
}
function createCreateGoalToolCall(value) {
  return new ToolCall({
    tool: {
      case: "createGoalToolCall",
      value
    }
  });
}
function createUpdateGoalToolCall(value) {
  return new ToolCall({
    tool: {
      case: "updateGoalToolCall",
      value
    }
  });
}
function createGoalTools(stateHandler, options2 = {}) {
  const {
    generateGoalId = durableGoalId,
    agentSessionId
  } = options2;
  const createGoalTool = createZodAgentTool("CREATE_GOAL", {
    name: "CreateGoal",
    descriptionGenerator: () => "Create a long-running goal. Only use this tool when explicitly requested by the user; NEVER use this tool for ordinary tasks.",
    parameters: createGoalSchema,
    execute: withSafeParsedArgs(createGoalSchema, async (ctx, interactionHandler, rawArgs, meta) => {
      const conversationId = getConversationId(ctx);
      if (!conversationId) {
        throw new Error("CreateGoal requires a conversation ID");
      }
      const goalId = generateGoalId(conversationId, meta.toolCallId);
      if (!external_exports.string().uuid().safeParse(goalId).success) {
        throw new Error("CreateGoal generated an invalid goal ID");
      }
      const args = new CreateGoalArgs(rawArgs);
      const baseToolCall = new CreateGoalToolCall({
        args
      });
      return interactionHandler.executeToolCall(ctx, createCreateGoalToolCall(baseToolCall), meta.toolCallId, async () => {
        const existing = stateHandler.goalState;
        if (existing !== void 0 && existing.goalId === goalId && isGoalIdentityValid(existing, {
          conversationId,
          agentSessionId
        })) {
          return new CreateGoalResult({
            result: {
              case: "success",
              value: new CreateGoalSuccess()
            }
          });
        }
        stateHandler.setGoalState(new GoalState({
          conversationId,
          goalId,
          objective: rawArgs.objective,
          status: GoalStatus.ACTIVE,
          agentSessionId,
          ...goalClockOnActivation(void 0, Date.now())
        }));
        recordGoalCreated(ctx);
        return new CreateGoalResult({
          result: {
            case: "success",
            value: new CreateGoalSuccess()
          }
        });
      }, result => createCreateGoalToolCall(new CreateGoalToolCall({
        ...baseToolCall,
        result
      })));
    }, createCreateGoalToolCall(new CreateGoalToolCall())),
    render: async (_ctx, result, _props) => {
      switch (result.result.case) {
        case "success":
          return createStringResult("Goal created");
        case "error":
          return createStringResult(`Error creating goal: ${result.result.value.error}`);
        case void 0:
          return createStringResult("CreateGoal returned no result");
        default:
          {
            const _exhaustive = result.result;
            throw new Error(`Unhandled CreateGoal result: ${String(_exhaustive)}`);
          }
      }
    },
    serializeError: error3 => createCreateGoalToolCall(new CreateGoalToolCall({
      result: new CreateGoalResult({
        result: {
          case: "error",
          value: new GoalError({
            error: error3 instanceof Error ? error3.message : String(error3)
          })
        }
      })
    }))
  });
  const updateGoalTool = createZodAgentTool("UPDATE_GOAL", {
    name: "UpdateGoal",
    descriptionGenerator: () => "Update the existing goal's status. Set status to `complete` only when the objective has actually been achieved and no required work remains, unless the user explicitly requests to stop the goal. You cannot use this tool to pause a goal; that is controlled by the user. However, if the user paused and asks you to resume, you can set it to `active`.",
    parameters: updateGoalSchema,
    execute: withSafeParsedArgs(updateGoalSchema, async (ctx, interactionHandler, rawArgs, meta) => {
      const conversationId = getConversationId(ctx);
      if (!conversationId) {
        throw new Error("UpdateGoal requires a conversation ID");
      }
      const args = new UpdateGoalArgs({
        status: goalStatusByName[rawArgs.status]
      });
      const baseToolCall = new UpdateGoalToolCall({
        args
      });
      return interactionHandler.executeToolCall(ctx, createUpdateGoalToolCall(baseToolCall), meta.toolCallId, async () => {
        const current = stateHandler.goalState;
        if (current === void 0) {
          throw new Error("UpdateGoal requires an existing goal");
        }
        const targetStatus = goalStatusByName[rawArgs.status];
        const updated = current.clone();
        updated.status = targetStatus;
        if (rawArgs.status === "active") {
          updated.idleContinuationsWithoutToolCalls = 0;
          if (current.status !== GoalStatus.ACTIVE) {
            Object.assign(updated, goalClockOnActivation(updated, Date.now()));
          }
        } else if (current.status === GoalStatus.ACTIVE) {
          Object.assign(updated, goalClockOnDeactivation(updated, Date.now()));
        }
        stateHandler.setGoalState(updated);
        if (targetStatus === GoalStatus.COMPLETE && current.status === GoalStatus.ACTIVE) {
          recordGoalTerminalTransition(ctx, {
            status: "complete",
            reason: "model",
            continuationCount: current.continuationCount
          });
        }
        return new UpdateGoalResult({
          result: {
            case: "success",
            value: new UpdateGoalSuccess({
              status: targetStatus
            })
          }
        });
      }, result => createUpdateGoalToolCall(new UpdateGoalToolCall({
        ...baseToolCall,
        result
      })));
    }, createUpdateGoalToolCall(new UpdateGoalToolCall())),
    render: async (_ctx, result, _props) => {
      switch (result.result.case) {
        case "success":
          return createStringResult(formatUpdateGoalSuccess(result.result.value.status, stateHandler.goalState));
        case "error":
          return createStringResult(`Error updating goal: ${result.result.value.error}`);
        case void 0:
          return createStringResult("UpdateGoal returned no result");
        default:
          {
            const _exhaustive = result.result;
            throw new Error(`Unhandled UpdateGoal result: ${String(_exhaustive)}`);
          }
      }
    },
    serializeError: error3 => createUpdateGoalToolCall(new UpdateGoalToolCall({
      result: new UpdateGoalResult({
        result: {
          case: "error",
          value: new GoalError({
            error: error3 instanceof Error ? error3.message : String(error3)
          })
        }
      })
    }))
  });
  return {
    createGoalTool,
    updateGoalTool
  };
}
var import_node_crypto43, GOAL_STATUSES, goalStatusByName, goalStatusNameByValue, createGoalSchema, updateGoalSchema;
var init_goals = __esm({
  "../agent/dist/tools/core/goals/goals.js"() {
    "use strict";

    import_node_crypto43 = require("node:crypto");
    init_dist7();
    init_dist17();
    init_agent_pb();
    init_goal_tool_pb();
    init_zod();
    init_goal_metrics();
    init_request_id();
    init_common4();
    GOAL_STATUSES = ["active", "complete"];
    goalStatusByName = {
      active: GoalStatus.ACTIVE,
      complete: GoalStatus.COMPLETE
    };
    goalStatusNameByValue = new Map(GOAL_STATUSES.map(status => [goalStatusByName[status], status]));
    createGoalSchema = external_exports.object({
      objective: external_exports.string().trim().min(1)
    });
    updateGoalSchema = external_exports.object({
      status: external_exports.enum(GOAL_STATUSES)
    });
  }
});
function argsMatch(a, b2) {
  return a.pattern === b2.pattern && a.path === b2.path && a.glob === b2.glob && (a.outputMode ?? "content") === (b2.outputMode ?? "content") && a.type === b2.type && a.caseInsensitive === b2.caseInsensitive && a.multiline === b2.multiline && a.contextBefore === b2.contextBefore && a.contextAfter === b2.contextAfter && a.context === b2.context && a.sort === b2.sort && a.sortAscending === b2.sortAscending;
}
var LRU_CACHE_CAPACITY, GrepResultCache;
var init_cache2 = __esm({
  "../agent/dist/tools/core/grep/cache.js"() {
    "use strict";

    LRU_CACHE_CAPACITY = 5;
    GrepResultCache = class {
      constructor(capacity = LRU_CACHE_CAPACITY) {
        this.entries = [];
        this.capacity = capacity;
      }
      get(args) {
        const index = this.entries.findIndex(entry2 => argsMatch(entry2.args, args));
        if (index === -1) {
          return void 0;
        }
        const [entry] = this.entries.splice(index, 1);
        this.entries.unshift(entry);
        return entry.result;
      }
      set(args, result) {
        const existingIndex = this.entries.findIndex(entry => argsMatch(entry.args, args));
        if (existingIndex !== -1) {
          this.entries.splice(existingIndex, 1);
        } else if (this.entries.length >= this.capacity) {
          this.entries.pop();
        }
        this.entries.unshift({
          args,
          result
        });
      }
      clear() {
        this.entries = [];
      }
      get size() {
        return this.entries.length;
      }
    };
  }
});
function describePosition(footer) {
  const offset = footer.offsetApplied ?? 0;
  const end = offset + footer.returned;
  const reachedEnd = footer.headLimitApplied === void 0 || footer.returned < footer.headLimitApplied;
  return {
    offset,
    end,
    reachedEnd,
    cutBeforeEnd: footer.ripgrepTruncated || reachedEnd && (footer.clientTruncated || end < footer.total)
  };
}
function buildResultFooter(footer) {
  const position = describePosition(footer);
  const nextStep = describeNextStep(footer, position);
  if (nextStep === void 0) {
    return "";
  }
  const lead = footer.charTruncated || position.cutBeforeEnd ? "Results truncated. " : "";
  return `
[${lead}Showing ${describeShown(footer, position.offset)} of ${describeTotal(footer, position)}. ${nextStep}]`;
}
function describeShown(footer, offset) {
  if (footer.shown === 0) {
    return "none";
  }
  return offset === 0 ? `${footer.shown}` : `${offset + 1}-${offset + footer.shown}`;
}
function describeTotal(footer, position) {
  const total = Math.max(footer.total, position.end);
  const isLowerBound = footer.ripgrepTruncated || footer.clientTruncated && (!position.reachedEnd || footer.total <= position.end);
  return `${isLowerBound ? "at least " : ""}${total} ${footer.unit}${total === 1 ? "" : "s"}`;
}
function describeNextStep(footer, position) {
  const fullPageMayHaveMore = !position.reachedEnd && (position.end < footer.total || footer.clientTruncated || footer.ripgrepTruncated);
  const canContinue = footer.shown > 0 && (footer.shown < footer.returned || fullPageMayHaveMore);
  if (!canContinue) {
    const hidesMatches = footer.charTruncated && footer.shown < footer.returned;
    return position.cutBeforeEnd || hidesMatches ? "Narrow the search to see the rest." : void 0;
  }
  if (!footer.singleWorkspace) {
    return "Set path to one workspace to page through it, or narrow the search.";
  }
  const nextOffset = position.offset + footer.shown;
  if (position.cutBeforeEnd && position.reachedEnd) {
    return `Use offset=${nextOffset} to see more of the first ${position.end}, or narrow the search to see the rest.`;
  }
  return `Use offset=${nextOffset} to see more, or narrow the search.`;
}
function formatContentResult(co2, opts) {
  const {
    charBudget,
    singleWorkspace
  } = opts;
  if (co2.matches.length === 0) {
    return "No matches found";
  }
  const rawLines = [];
  const isMatchLine = [];
  const hasContext = co2.matches.some(fm => fm.matches.some(m2 => m2.isContextLine));
  for (const fm of co2.matches) {
    rawLines.push(fm.file);
    isMatchLine.push(false);
    let previousLineNumber;
    for (const m2 of fm.matches) {
      if (hasContext && previousLineNumber !== void 0 && m2.lineNumber - previousLineNumber > 1) {
        rawLines.push("  --");
        isMatchLine.push(false);
      }
      previousLineNumber = m2.lineNumber;
      const separator = m2.isContextLine ? "-" : ":";
      rawLines.push(`  ${m2.lineNumber}${separator}${m2.content}`);
      isMatchLine.push(!m2.isContextLine);
    }
    rawLines.push("");
    isMatchLine.push(false);
  }
  const {
    content,
    truncated,
    keptLines
  } = truncateLinesToCharBudget(rawLines, charBudget);
  return content + buildResultFooter({
    headLimitApplied: co2.headLimitApplied,
    offsetApplied: co2.offsetApplied,
    charTruncated: truncated,
    clientTruncated: co2.clientTruncated === true,
    ripgrepTruncated: co2.ripgrepTruncated === true,
    shown: isMatchLine.slice(0, keptLines).filter(Boolean).length,
    returned: isMatchLine.filter(Boolean).length,
    total: co2.totalMatchedLines,
    unit: "matching line",
    singleWorkspace
  });
}
function formatFilesResult(fo2, opts) {
  const {
    charBudget,
    singleWorkspace
  } = opts;
  if (fo2.files.length === 0) {
    return "No matches found";
  }
  const visibleLines = fo2.files;
  const {
    content,
    truncated,
    keptLines
  } = truncateLinesToCharBudget(visibleLines, charBudget);
  return content + buildResultFooter({
    headLimitApplied: fo2.headLimitApplied,
    offsetApplied: fo2.offsetApplied,
    charTruncated: truncated,
    clientTruncated: fo2.clientTruncated === true,
    ripgrepTruncated: fo2.ripgrepTruncated === true,
    shown: keptLines,
    returned: visibleLines.length,
    total: fo2.totalFiles,
    unit: "file",
    singleWorkspace
  });
}
function formatCountResult(co2, opts) {
  const {
    charBudget,
    singleWorkspace
  } = opts;
  if (co2.counts.length === 0) {
    return "No matches found";
  }
  const visibleLines = co2.counts.map(c => `${c.file}:${c.count}`);
  const {
    content,
    truncated,
    keptLines
  } = truncateLinesToCharBudget(visibleLines, charBudget);
  return content + buildResultFooter({
    headLimitApplied: co2.headLimitApplied,
    offsetApplied: co2.offsetApplied,
    charTruncated: truncated,
    clientTruncated: co2.clientTruncated === true,
    ripgrepTruncated: co2.ripgrepTruncated === true,
    shown: keptLines,
    returned: visibleLines.length,
    total: co2.totalFiles,
    unit: "file",
    singleWorkspace
  });
}
function describeEmptyPage(result, total, emptyText) {
  const offset = result.offsetApplied ?? 0;
  if (offset === 0 || total === 0) {
    return emptyText;
  }
  const moreExist = result.clientTruncated || result.ripgrepTruncated || offset < total;
  return moreExist ? `No more results at offset=${offset}. Narrow the search to see the rest.` : `No more results at offset=${offset}.`;
}
function formatWorkspaceBlock(ws2, outputMode, opts) {
  const {
    charBudget,
    singleWorkspace
  } = opts;
  switch (outputMode) {
    case "content":
      {
        if (ws2.result.case !== "content") return "Unknown output mode";
        const co2 = ws2.result.value;
        if (co2.matches.length === 0) {
          return describeEmptyPage(co2, co2.totalMatchedLines, "No matches found");
        }
        return formatContentResult(co2, {
          charBudget,
          singleWorkspace
        });
      }
    case "files_with_matches":
      {
        if (ws2.result.case !== "files") return "Unknown output mode";
        const fo2 = ws2.result.value;
        if (fo2.files.length === 0) {
          return describeEmptyPage(fo2, fo2.totalFiles, "No files with matches found");
        }
        return formatFilesResult(fo2, {
          charBudget,
          singleWorkspace
        });
      }
    case "count":
      {
        if (ws2.result.case !== "count") return "Unknown output mode";
        const co2 = ws2.result.value;
        if (co2.counts.length === 0) {
          return describeEmptyPage(co2, co2.totalFiles, "No matches found");
        }
        return formatCountResult(co2, {
          charBudget,
          singleWorkspace
        });
      }
    default:
      return "Unknown output mode";
  }
}
function renderMultiWorkspace(entries, formatWithBudget, maxChars) {
  const provisionalRenderedSections = entries.map(([, workspaceResult]) => formatWithBudget(workspaceResult, Number.MAX_SAFE_INTEGER));
  const sectionLengths = provisionalRenderedSections.map(section => section.length);
  const maxLen = sectionLengths.length > 0 ? Math.max(...sectionLengths) : 0;
  const totalFull = sectionLengths.reduce((s3, l) => s3 + l, 0);
  let uniformBudget = maxLen;
  if (totalFull > maxChars) {
    let low = 0;
    let high = maxLen;
    while (low < high) {
      const mid = Math.floor((low + high + 1) / 2);
      let sumMin = 0;
      for (let i = 0; i < sectionLengths.length; i++) {
        sumMin += Math.min(sectionLengths[i], mid);
        if (sumMin > maxChars) break;
      }
      if (sumMin <= maxChars) {
        low = mid;
      } else {
        high = mid - 1;
      }
    }
    uniformBudget = low;
  }
  let output = "";
  for (let i = 0; i < entries.length; i++) {
    const [workspacePath, workspaceResult] = entries[i];
    const renderedSection = formatWithBudget(workspaceResult, uniformBudget);
    output += `<workspace_result workspace_path="${workspacePath}">
${renderedSection}
</workspace_result>
`;
  }
  return output;
}
function isWorkspaceEmpty(ws2, outputMode) {
  switch (outputMode) {
    case "content":
      return ws2.result.case === "content" && ws2.result.value.matches.length === 0;
    case "files_with_matches":
      return ws2.result.case === "files" && ws2.result.value.files.length === 0;
    case "count":
      return ws2.result.case === "count" && ws2.result.value.counts.length === 0;
    default:
      return false;
  }
}
var GREP_CHAR_BUDGET, resultToString7;
var init_formatters3 = __esm({
  "../agent/dist/tools/core/grep/formatters.js"() {
    "use strict";

    init_dist3();
    init_common4();
    GREP_CHAR_BUDGET = 15e3;
    resultToString7 = result => {
      if (result.result.case === "error") {
        const error3 = result.result.value;
        return `Error running tool: ${truncateOutput(error3.error, GREP_CHAR_BUDGET, true).output}`;
      }
      if (result.result.case !== "success") {
        return "No results found.";
      }
      const success = result.result.value;
      let output = "";
      const entries = Object.entries(success.workspaceResults);
      if (entries.length === 0) {
        return "No results found.";
      }
      if (entries.length > 1) {
        const allEmpty = entries.every(([, ws2]) => isWorkspaceEmpty(ws2, success.outputMode));
        if (allEmpty) {
          const emptyText = success.outputMode === "files_with_matches" ? "No files with matches found" : "No matches found";
          const pastEnd = entries.map(([, ws2]) => formatWorkspaceBlock(ws2, success.outputMode, {
            pattern: success.pattern,
            path: success.path,
            singleWorkspace: false
          })).find(text4 => text4 !== emptyText);
          return pastEnd ?? emptyText;
        }
      }
      const formatterWithBudget = (ws2, charBudget) => formatWorkspaceBlock(ws2, success.outputMode, {
        pattern: success.pattern,
        path: success.path,
        charBudget,
        singleWorkspace: entries.filter(([, ws3]) => !isWorkspaceEmpty(ws3, success.outputMode)).length <= 1
      });
      output += renderMultiWorkspace(entries, formatterWithBudget, GREP_CHAR_BUDGET);
      return output.trim();
    };
  }
});
function applyGrepPagination(result, offset, headLimit) {
  if (result.result.case !== "success") return result;
  if (offset === 0 && headLimit === void 0) return result;
  const success = result.result.value;
  const paginate = r => paginateUnionResult(r, offset, headLimit);
  const workspaceResults = {};
  for (const [workspace, unionResult] of Object.entries(success.workspaceResults)) {
    workspaceResults[workspace] = paginate(unionResult);
  }
  return new GrepResult({
    result: {
      case: "success",
      value: new GrepSuccess({
        pattern: success.pattern,
        path: success.path,
        outputMode: success.outputMode,
        workspaceResults,
        activeEditorResult: success.activeEditorResult ? paginate(success.activeEditorResult) : void 0
      })
    }
  });
}
function paginateArray(items, offset, headLimit) {
  const start = Math.min(offset, items.length);
  const end = headLimit !== void 0 ? Math.min(start + headLimit, items.length) : items.length;
  return {
    items: items.slice(start, end),
    truncated: headLimit !== void 0 && start + headLimit < items.length
  };
}
function paginateUnionResult(unionResult, offset, headLimit) {
  switch (unionResult.result.case) {
    case "content":
      return new GrepUnionResult({
        result: {
          case: "content",
          value: paginateContent(unionResult.result.value, offset, headLimit)
        }
      });
    case "files":
      return new GrepUnionResult({
        result: {
          case: "files",
          value: paginateFiles(unionResult.result.value, offset, headLimit)
        }
      });
    case "count":
      return new GrepUnionResult({
        result: {
          case: "count",
          value: paginateCounts(unionResult.result.value, offset, headLimit)
        }
      });
    default:
      return unionResult;
  }
}