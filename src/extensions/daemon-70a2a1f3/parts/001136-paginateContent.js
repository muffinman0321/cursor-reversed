function paginateContent(content, offset, headLimit) {
  const limit = headLimit ?? Infinity;
  let skipped = 0;
  let collected = 0;
  let hasMoreMatches = false;
  const paginatedFiles = [];
  for (const fileMatch of content.matches) {
    if (hasMoreMatches) break;
    const lines2 = [];
    let pendingContext = [];
    for (const line of fileMatch.matches) {
      if (line.isContextLine) {
        if (lines2.length > 0) {
          lines2.push(line);
        } else {
          pendingContext.push(line);
        }
        continue;
      }
      if (skipped < offset) {
        skipped++;
        pendingContext = [];
        continue;
      }
      if (collected >= limit) {
        hasMoreMatches = true;
        break;
      }
      lines2.push(...pendingContext);
      pendingContext = [];
      lines2.push(line);
      collected++;
    }
    if (lines2.length > 0) {
      paginatedFiles.push(new GrepFileMatch({
        file: fileMatch.file,
        matches: lines2
      }));
    }
  }
  return new GrepContentResult({
    matches: paginatedFiles,
    totalLines: content.totalLines,
    totalMatchedLines: content.totalMatchedLines,
    clientTruncated: content.clientTruncated || hasMoreMatches,
    ripgrepTruncated: content.ripgrepTruncated,
    headLimitApplied: headLimit,
    offsetApplied: offset > 0 ? offset : void 0
  });
}
function paginateFiles(files, offset, headLimit) {
  const {
    items: paginated,
    truncated
  } = paginateArray(files.files, offset, headLimit);
  return new GrepFilesResult({
    files: paginated,
    totalFiles: files.totalFiles,
    clientTruncated: files.clientTruncated || truncated,
    ripgrepTruncated: files.ripgrepTruncated,
    headLimitApplied: headLimit,
    offsetApplied: offset > 0 ? offset : void 0
  });
}
function paginateCounts(count2, offset, headLimit) {
  const {
    items: paginated,
    truncated
  } = paginateArray(count2.counts, offset, headLimit);
  return new GrepCountResult({
    counts: paginated.map(c => new GrepFileCount({
      file: c.file,
      count: c.count
    })),
    totalFiles: count2.totalFiles,
    totalMatches: count2.totalMatches,
    clientTruncated: count2.clientTruncated || truncated,
    ripgrepTruncated: count2.ripgrepTruncated,
    headLimitApplied: headLimit,
    offsetApplied: offset > 0 ? offset : void 0
  });
}
var init_pagination = __esm({
  "../agent/dist/tools/core/grep/pagination.js"() {
    "use strict";

    init_grep_exec_pb();
  }
});
function isDisallowedBroadGrepGlob(glob) {
  if (glob === void 0) {
    return false;
  }
  return DISALLOWED_BROAD_GREP_GLOBS.has(glob.trim());
}
function createBroadGrepGlobError(glob) {
  return createInvalidArgsError(`Glob pattern "${glob}" matches every file and is not allowed. Use a more specific glob or no glob.`);
}
function createInvalidArgsError(errorMessage4) {
  return new CustomToolCallError(ToolErrorClassification.INVALID_ARGS, {
    clientVisibleErrorMessage: errorMessage4,
    modelVisibleErrorMessage: errorMessage4,
    error: errorMessage4
  });
}
function getSafeConversationId3(conversationId) {
  let safe = encodeURIComponent(conversationId);
  safe = safe.replace(/%/g, "_");
  if (safe.length > MAX_CONVERSATION_ID_LENGTH2) {
    safe = safe.slice(0, MAX_CONVERSATION_ID_LENGTH2);
  }
  return safe;
}
function getLastPathComponent(filePath) {
  const parts = filePath.split(/[/\\]+/).filter(Boolean);
  return parts.length > 0 ? parts[parts.length - 1] : filePath;
}
function stripKnownTranscriptExtension(fileName) {
  if (fileName.endsWith(".txt")) {
    return fileName.slice(0, -4);
  }
  if (fileName.endsWith(".json")) {
    return fileName.slice(0, -5);
  }
  return fileName;
}
function createGrepToolCall(grepTool) {
  return new ToolCall({
    tool: {
      case: "grepToolCall",
      value: grepTool
    }
  });
}
function coerceBooleanLike(val) {
  if (val === null) {
    return false;
  }
  const spelling = BOOLEAN_SPELLINGS2.get(typeof val === "string" ? val.trim().toLowerCase() : val);
  return preprocessLenientBoolean(spelling ?? val);
}
function toGrepInt32(value, round) {
  if (value === void 0) {
    return void 0;
  }
  return Math.min(Math.max(round(value), 0), MAX_GREP_INT32);
}
var __addDisposableResource91, __disposeResources91, logger98, MAX_CONVERSATION_ID_LENGTH2, DISALLOWED_BROAD_GREP_GLOBS, BOOLEAN_SPELLINGS2, MAX_GREP_INT32, parametersSchema20, parametersSchema08193, createGrepTool;
var init_grep5 = __esm({
  "../agent/dist/tools/core/grep/grep.js"() {
    "use strict";

    init_dist8();
    init_dist17();
    init_dist();
    init_agent_pb();
    init_grep_exec_pb();
    init_grep_tool_pb();
    init_dist3();
    init_zod();
    init_mcp_metrics();
    init_request_id();
    init_common4();
    init_core2();
    init_lenient_boolean();
    init_lenient_number();
    init_ripgrep_error_classification();
    init_cache2();
    init_formatters3();
    init_pagination();
    __addDisposableResource91 = function (env, value, async) {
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
    __disposeResources91 = (function (SuppressedError2) {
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
    logger98 = createLogger("tools/grep");
    MAX_CONVERSATION_ID_LENGTH2 = 200;
    DISALLOWED_BROAD_GREP_GLOBS = new Set(["**/*", "**/**"]);
    BOOLEAN_SPELLINGS2 = new Map([["true", "true"], ["yes", "true"], ["1", "true"], [1, "true"], ["false", "false"], ["no", "false"], ["0", "false"], [0, "false"]]);
    MAX_GREP_INT32 = 2147483647;
    parametersSchema20 = external_exports.object({
      pattern: external_exports.string().describe("The regular expression pattern to search for in file contents"),
      path: external_exports.string().optional().describe("File or directory to search in (rg pattern -- PATH). Defaults to Cursor workspace root."),
      glob: external_exports.string().optional().describe('Glob pattern to filter files (e.g. "*.js", "*.{ts,tsx}") - maps to rg --glob'),
      output_mode: external_exports.enum(["content", "files_with_matches", "count"]).describe('Output mode: "content" shows matching lines (supports -A/-B/-C context, -n line numbers, head_limit), "files_with_matches" shows file paths (supports head_limit), "count" shows match counts (supports head_limit). Defaults to "content".').default("content").optional(),
      "-B": lenientNumber().optional().describe('Number of lines to show before each match (rg -B). Requires output_mode: "content", ignored otherwise.'),
      "-A": lenientNumber().optional().describe('Number of lines to show after each match (rg -A). Requires output_mode: "content", ignored otherwise.'),
      "-C": lenientNumber().optional().describe('Number of lines to show before and after each match (rg -C). Requires output_mode: "content", ignored otherwise.'),
      "-i": external_exports.preprocess(coerceBooleanLike, external_exports.boolean().optional().describe("Case insensitive search (rg -i) Defaults to false").default(false)),
      type: external_exports.string().optional().describe("File type to search (rg --type). Common types: js, py, rust, go, java, etc. More efficient than glob for standard file types."),
      head_limit: lenientNumber(external_exports.number().min(0)).optional().describe('Limit output size. For "content" mode: limits total matches shown. For "files_with_matches" and "count" modes: limits number of files.'),
      offset: lenientNumber(external_exports.number().min(0)).optional().describe('Skip first N entries. For "content" mode: skips first N matches. For "files_with_matches" and "count" modes: skips first N files. Use with head_limit for pagination.'),
      multiline: external_exports.preprocess(coerceBooleanLike, external_exports.boolean().optional().describe("Enable multiline mode where . matches newlines and patterns can span lines (rg -U --multiline-dotall). Default: false.").default(false))
    });
    parametersSchema08193 = external_exports.object({
      pattern: external_exports.string().describe("The regular expression pattern to search for in file contents (rg --regexp)"),
      path: external_exports.string().optional().describe("File or directory to search in (rg pattern -- PATH). Defaults to Cursor workspace roots."),
      glob: external_exports.string().optional().describe('Glob pattern (rg --glob GLOB -- PATH) to filter files (e.g. "*.js", "*.{ts,tsx}").'),
      output_mode: external_exports.enum(["content", "files_with_matches", "count"]).describe('Output mode: "content" shows matching lines (supports -A/-B/-C context, -n line numbers, head_limit), "files_with_matches" shows file paths (supports head_limit), "count" shows match counts (supports head_limit). Defaults to "content".').default("content").optional(),
      "-B": lenientNumber().optional().describe('Number of lines to show before each match (rg -B). Requires output_mode: "content", ignored otherwise.'),
      "-A": lenientNumber().optional().describe('Number of lines to show after each match (rg -A). Requires output_mode: "content", ignored otherwise.'),
      "-C": lenientNumber().optional().describe('Number of lines to show before and after each match (rg -C). Requires output_mode: "content", ignored otherwise.'),
      "-i": external_exports.preprocess(coerceBooleanLike, external_exports.boolean().optional().describe("Case insensitive search (rg -i) Defaults to false").default(false)),
      type: external_exports.string().optional().describe("File type to search (rg --type). Common types: js, py, rust, go, java, etc. More efficient than glob for standard file types."),
      head_limit: lenientNumber(external_exports.number().min(0)).optional().describe('Limit output size. For "content" mode: limits total matches shown. For "files_with_matches" and "count" modes: limits number of files.'),
      offset: lenientNumber(external_exports.number().min(0)).optional().describe('Skip first N entries. For "content" mode: skips first N matches. For "files_with_matches" and "count" modes: skips first N files. Use with head_limit for pagination.'),
      multiline: external_exports.preprocess(coerceBooleanLike, external_exports.boolean().optional().describe("Enable multiline mode where . matches newlines and patterns can span lines (rg -U --multiline-dotall). Default: false.").default(false))
    });
    createGrepTool = (resourceAccessor, promptVersion, options2) => {
      const grepExecutor = resourceAccessor.get(grepExecutorResource);
      promptVersion = promptVersion ?? "latest";
      const enableBroadGlobGuard = options2?.enableBroadGlobGuard === true;
      const resultCache = new GrepResultCache();
      const execute = async (parentCtx, interactionHandler, rawArgs, meta) => {
        const env_1 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const spanCtxt = __addDisposableResource91(env_1, createSpan(parentCtx.withName("grepExecute")), false);
          if (rawArgs.pattern === "") {
            throw createInvalidArgsError('pattern is empty. Pass "." to match every line.');
          }
          for (const flag of ["-A", "-B", "-C"]) {
            const lines2 = rawArgs[flag];
            if (lines2 !== void 0 && lines2 < 0) {
              throw createInvalidArgsError(`${flag} is ${lines2}. Pass 0 or more context lines.`);
            }
          }
          if (enableBroadGlobGuard && isDisallowedBroadGrepGlob(rawArgs.glob)) {
            throw createBroadGrepGlobError(rawArgs.glob.trim());
          }
          const targetPath = rawArgs.path;
          trackMcpDirectoryAccessIfApplicable(spanCtxt.ctx, targetPath, "grep");
          if (targetPath !== void 0 && isAgentTranscriptPath(targetPath)) {
            const conversationId = getConversationId(spanCtxt.ctx);
            const safeConversationId = conversationId !== void 0 ? getSafeConversationId3(conversationId) : void 0;
            const targetLeaf = stripKnownTranscriptExtension(getLastPathComponent(targetPath));
            const wasOwnTranscript = conversationId !== void 0 ? targetLeaf === conversationId || targetLeaf === safeConversationId : void 0;
            logger98.info(spanCtxt.ctx, "Model accessed agent transcript path", {
              tool: "grep",
              toolCallId: meta.toolCallId,
              targetPath,
              pattern: rawArgs.pattern,
              wasOwnTranscript
            });
          }
          const requestedOffset = toGrepInt32(rawArgs.offset, Math.floor) ?? 0;
          const requestedHeadLimit = toGrepInt32(rawArgs.head_limit, Math.ceil) || void 0;
          const argsForCache = new GrepArgs({
            pattern: rawArgs.pattern,
            path: rawArgs.path,
            glob: rawArgs.glob,
            type: rawArgs.type,
            outputMode: rawArgs.output_mode,
            multiline: rawArgs.multiline,
            caseInsensitive: rawArgs["-i"],
            contextBefore: toGrepInt32(rawArgs["-B"], Math.ceil),
            contextAfter: toGrepInt32(rawArgs["-A"], Math.ceil),
            context: toGrepInt32(rawArgs["-C"], Math.ceil),
            toolCallId: meta.toolCallId
          });
          const argsWithPagination = new GrepArgs({
            ...argsForCache,
            headLimit: requestedHeadLimit,
            offset: requestedOffset
          });
          const baseToolCall = new GrepToolCall({
            args: argsWithPagination,
            result: void 0
          });
          const cachedResult = resultCache.get(argsForCache);
          let paginatedResult;
          const fullResult = await interactionHandler.executeToolCall(spanCtxt.ctx, createGrepToolCall(baseToolCall), meta.toolCallId, async ctx => {
            if (cachedResult !== void 0) {
              return cachedResult;
            }
            const execId = generateSeededUuid(meta.toolCallId);
            const execResult = await grepExecutor.execute(ctx, argsForCache, {
              execId,
              hookContextCollector: meta.hookContextCollector
            });
            switch (execResult.result.case) {
              case "success":
                return execResult;
              case "error":
                throw classifyRipgrepError(execResult.result.value.error, {
                  pattern: argsForCache.pattern
                });
              default:
                throw new Error(`Unexpected result case: ${execResult.result.case}`);
            }
          }, result => {
            paginatedResult = applyGrepPagination(result, requestedOffset, requestedHeadLimit);
            return createGrepToolCall(new GrepToolCall({
              ...baseToolCall,
              result: paginatedResult
            }));
          }, meta.hookContextCollector);
          if (cachedResult === void 0) {
            resultCache.set(argsForCache, fullResult);
          }
          if (isMcpDirectoryPath(targetPath) && paginatedResult !== void 0) {
            trackMcpDirectoryResponseBytes(spanCtxt.ctx, Buffer.byteLength(resultToString7(paginatedResult), "utf8"), "grep");
          }
          return paginatedResult;
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources91(env_1);
        }
      };
      const semanticSearchReminderMinPatterns = options2?.semanticSearchReminderMinPatterns ?? 5;
      let hasShownSemanticSearchReminder = false;
      const render2 = async (_ctx, result, props) => {
        const rendered = createStringResult(resultToString7(result));
        if (options2?.boostSemanticSearch === true && !hasShownSemanticSearchReminder && result.result.case === "success") {
          const pattern = result.result.value.pattern;
          const pipeAlternatives = pattern.split("|").length;
          if (pipeAlternatives >= semanticSearchReminderMinPatterns) {
            const semanticSearchTool = props.allTools["SEMANTIC_SEARCH"];
            const grepTool = props.allTools["GREP"];
            if (semanticSearchTool && grepTool) {
              hasShownSemanticSearchReminder = true;
              logger98.info(_ctx, "Showing semantic search reminder for Grep result", {
                pipeAlternatives,
                semanticSearchReminderMinPatterns
              });
              return appendSystemReminder(rendered, `For how/where/what questions or searches that involve multiple possible terms, prefer \`${semanticSearchTool.name}\` or use in parallel with \`${grepTool.name}\`. It searches by meaning, so it can find relevant code that exact-text search misses. This can be faster than using many \`${grepTool.name}\` calls.`);
            }
          }
        }
        return rendered;
      };
      function getToolName10(version4) {
        switch (version4) {
          case "dsv3-1018":
            return "grep";
          case "cursor-0226":
          case "dsv3-1205":
          case "latest":
          case "haiku":
            return "Grep";
          case "gpt5-codex":
          case "codex-cloud":
            return "rg";
          default:
            {
              const _exhaustive = version4;
              throw new Error(`Unhandled version: ${_exhaustive}`);
            }
        }
      }
      function getDescription6(version4) {
        switch (version4) {
          case "cursor-0226":
            return `A search tool built on ripgrep. Results are capped to several thousand output lines for responsiveness; when truncation occurs, the results report "at least" counts, but are otherwise accurate.`;
          case "gpt5-codex":
          case "codex-cloud":
            return `Search the workspace with ripgrep.

- Use this tool instead of shell rg; respects .gitignore and .cursorignore
- Default scope is the workspace root; set path (absolute path) to narrow it
- Supply a regex pattern; escape metacharacters, e.g. "functionCall\\(", "\\{", "\\}"
- Prefer type over broad glob; wildcard globs like * bypass ignore rules and slow searches
- Enable multiline only when a match spans lines\u2014it can degrade performance
- Context flags (-A, -B, -C) only affect content output
- If results show "at least \u2026", the output was truncated; tighten the query or raise head_limit`;
          case "dsv3-1018":
            return `A powerful search tool built on ripgrep

Usage:
- Prefer grep for exact symbol/string searches. Whenever possible, use this instead of terminal grep/rg. This tool is faster and respects .gitignore/.cursorignore.
- Supports full regex syntax, e.g. "log.*Error", "function\\s+\\w+". Ensure you escape special chars to get exact matches, e.g. "functionCall\\("
- Avoid overly broad glob patterns (e.g., '--glob *') as they bypass .gitignore rules and may be slow
- Only use 'type' (or 'glob' for file types) when certain of the file type needed. Note: import paths may not match source file types (.js vs .ts)
- Output modes: "content" shows matching lines (default), "files_with_matches" shows only file paths, "count" shows match counts per file
- Pattern syntax: Uses ripgrep (not grep) - literal braces need escaping (e.g. use interface\\{\\} to find interface{} in Go code)
- Multiline matching: By default patterns match within single lines only. For cross-line patterns like struct \\{[\\s\\S]*?field, use multiline: true
- Results are capped for responsiveness; truncated results show "at least" counts.
- Content output follows ripgrep format: '-' for context lines, ':' for match lines, and all lines grouped by file.
- Unsaved or out of workspace active editors are also searched and show "(unsaved)" or "(out of workspace)". Use absolute paths to read/edit these files.`;
          case "dsv3-1205":
          case "latest":
          case "haiku":
            return `A powerful search tool built on ripgrep
Usage:
- Prefer using Grep for search tasks when you know the exact symbols or strings to search for. Whenever possible, use this tool instead of invoking grep or rg as a terminal command. The Grep tool has been optimized for speed and file restrictions inside Cursor.
- Supports full regex syntax (e.g., "log.*Error", "function\\s+\\w+")
- Filter files with glob parameter (e.g., ".js", "**/.tsx") or type parameter (e.g., "js", "py", "rust")
- Output modes: "content" shows matching lines (default), "files_with_matches" shows only file paths, "count" shows match counts
- Pattern syntax: Uses ripgrep (not grep) - literal braces need escaping (use interface\\{\\} to find interface{} in Go code)
- Multiline matching: By default patterns match within single lines only. For cross-line patterns like struct \\{[\\s\\S]*?field, use multiline: true
- Results are capped to several thousand output lines for responsiveness; when truncation occurs, the results report "at least" counts, but are otherwise accurate.
- Content output formatting closely follows ripgrep output format: '-' for context lines, ':' for match lines, and all context/match lines below each file group.`;
          default:
            {
              const _exhaustive = version4;
              throw new Error(`Unhandled version: ${_exhaustive}`);
            }
        }
      }
      const name17 = getToolName10(promptVersion);
      const description3 = getDescription6(promptVersion);
      const schema2 = promptVersion === "dsv3-1018" ? parametersSchema08193 : parametersSchema20;
      return createZodAgentTool("GREP", {
        name: name17,
        descriptionGenerator: _props => description3,
        parameters: schema2,
        execute: withSafeParsedArgs(schema2, execute, createGrepToolCall(new GrepToolCall())),
        render: render2,
        serializeError: error3 => {
          const errorMessage4 = error3 instanceof Error ? error3.message : String(error3);
          const modelVisibleError = truncateOutput(errorMessage4, GREP_CHAR_BUDGET, true).output;
          return createGrepToolCall(new GrepToolCall({
            result: new GrepResult({
              result: {
                case: "error",
                value: new GrepError({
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
function createLsToolCall(lsTool) {
  return new ToolCall({
    tool: {
      case: "lsToolCall",
      value: lsTool
    }
  });
}
function classifyLsError(errorMessage4) {
  const lower = errorMessage4.toLowerCase();
  if (lower.includes("timed out")) {
    return new CustomToolCallError(ToolErrorClassification.TIMEOUT, {
      clientVisibleErrorMessage: errorMessage4,
      modelVisibleErrorMessage: errorMessage4,
      error: errorMessage4
    });
  }
  if (lower.includes("does not exist") || lower.includes("filtered out") || lower.includes("(os error 3)") || lower.includes("is not a directory")) {
    return new ToolCallUnexpectedEnvironmentError(errorMessage4);
  }
  return new Error(errorMessage4);
}
var __addDisposableResource92, __disposeResources92, LsToolCallTimeoutError2, parametersSchema21, createLsTool;
var init_ls5 = __esm({
  "../agent/dist/tools/core/ls/ls.js"() {
    "use strict";

    init_dist8();
    init_dist17();
    init_dist();
    init_agent_pb();
    init_ls_exec_pb();
    init_ls_tool_pb();
    init_zod();
    init_common4();
    init_core2();
    init_worktree_paths();
    init_formatters();
    __addDisposableResource92 = function (env, value, async) {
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
    __disposeResources92 = (function (SuppressedError2) {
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
    LsToolCallTimeoutError2 = class extends CustomToolCallError {
      constructor(directoryTreeRoot) {
        const message = "The operation timed out";
        super(ToolErrorClassification.TIMEOUT, {
          clientVisibleErrorMessage: message,
          modelVisibleErrorMessage: message,
          error: message
        });
        this.directoryTreeRoot = directoryTreeRoot;
      }
    };
    LsToolCallTimeoutError2.telemetryName = "LsToolCallTimeoutError";
    parametersSchema21 = external_exports.object({
      target_directory: external_exports.string().describe("Path to directory to list contents of."),
      ignore_globs: external_exports.array(external_exports.string()).optional().describe(`Optional array of glob patterns to ignore.
All patterns match anywhere in the target directory. Patterns not starting with "**/" are automatically prepended with "**/".

Examples:
	- "*.js" (becomes "**/*.js") - ignore all .js files
	- "**/node_modules/**" - ignore all node_modules directories
	- "**/test/**/test_*.ts" - ignore all test_*.ts files in any test directory`)
    });
    createLsTool = (resourceAccessor, promptVersion) => {
      const lsExecutor = resourceAccessor.get(lsExecutorResource);
      promptVersion = promptVersion ?? "latest";
      const execute = async (parentCtx, interactionHandler, rawArgs, meta) => {
        const env_1 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const spanCtxt = __addDisposableResource92(env_1, createSpan(parentCtx.withName("lsExecute")), false);
          const args = new LsArgs({
            path: maybeRedirectWorktriesPath(rawArgs.target_directory),
            ignore: rawArgs.ignore_globs,
            toolCallId: meta.toolCallId
          });
          const baseToolCall = new LsToolCall({
            args,
            result: void 0
          });
          const result = await interactionHandler.executeToolCall(spanCtxt.ctx, createLsToolCall(baseToolCall), meta.toolCallId, async ctx => {
            const execId = generateSeededUuid(meta.toolCallId);
            const result2 = await lsExecutor.execute(ctx, args, {
              execId,
              hookContextCollector: meta.hookContextCollector
            });
            switch (result2.result.case) {
              case "success":
                return result2;
              case "timeout":
                throw new LsToolCallTimeoutError2(result2.result.value.directoryTreeRoot);
              case "error":
                throw classifyLsError(result2.result.value.error);
              case "rejected":
                throw new ToolCallRejectedError(result2.result.value.reason);
              default:
                throw new Error(`Unexpected result case: ${result2.result.case}`);
            }
          }, result2 => createLsToolCall(new LsToolCall({
            ...baseToolCall,
            result: result2
          })), meta.hookContextCollector);
          return result;
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources92(env_1);
        }
      };
      const render2 = async (_ctx, result, _props) => {
        let output;
        if (result.result.case === void 0) {
          output = "Tool call unexpectedly didn't return result. Try using terminal command to list the directory instead.";
        } else {
          switch (result.result.case) {
            case "success":
            case "timeout":
              if (!result.result.value.directoryTreeRoot) {
                output = "Tool call unexpectedly didn't return result. Try using terminal command to list the directory instead.";
                break;
              }
              output = lsDirectoryTreeNodeToString(result.result.value.directoryTreeRoot);
              if (result.result.case === "timeout") {
                output += "\n\nNote: The operation timed out after 5 seconds. The result is incomplete.";
              }
              break;
            case "error":
              output = `Error listing directory: ${result.result.value.error}`;
              break;
            case "rejected":
              output = `Rejected: ${result.result.value.reason}`;
              break;
            default:
              {
                const _exhaustiveCheck = result.result;
                throw new Error("Unexpected result case");
              }
          }
        }
        return createStringResult(output);
      };
      function getToolName10(version4) {
        switch (version4) {
          case "dsv3-1018":
            return "list_dir";
          case "cursor-0226":
          case "dsv3-1205":
          case "latest":
          case "gpt5-codex":
          case "codex-cloud":
          case "haiku":
            return "LS";
          default:
            {
              const _exhaustive = version4;
              throw new Error(`Unhandled version: ${_exhaustive}`);
            }
        }
      }
      function getDescription6(version4) {
        switch (version4) {
          case "dsv3-1018":
            return `Lists files and directories in a given path.
The 'target_directory' parameter can be relative to the workspace root or absolute.
You can optionally provide an array of glob patterns to ignore with the "ignore_globs" parameter.

Other details:
- The result does not display dot-files and dot-directories.`;
          case "cursor-0226":
          case "dsv3-1205":
          case "latest":
          case "gpt5-codex":
          case "codex-cloud":
          case "haiku":
            return `Lists files and directories in a given path.
The 'target_directory' parameter must be an absolute path.
You can optionally provide an array of glob patterns to ignore with the "ignore_globs" parameter.

Other details:
- The result does not display dot-files and dot-directories.`;
          default:
            {
              const _exhaustive = version4;
              throw new Error(`Unhandled version: ${_exhaustive}`);
            }
        }
      }
      const name17 = getToolName10(promptVersion);
      const description3 = getDescription6(promptVersion);
      return createZodAgentTool("LS", {
        name: name17,
        descriptionGenerator: _props => description3,
        parameters: parametersSchema21,
        execute: withSafeParsedArgs(parametersSchema21, execute, createLsToolCall(new LsToolCall())),
        render: render2,
        serializeError: error3 => {
          if (error3 instanceof LsToolCallTimeoutError2) {
            return createLsToolCall(new LsToolCall({
              result: new LsResult({
                result: {
                  case: "timeout",
                  value: new LsTimeout({
                    directoryTreeRoot: error3.directoryTreeRoot
                  })
                }
              })
            }));
          }
          const errorMessage4 = error3 instanceof Error ? error3.message : String(error3);
          let result = new LsResult({
            result: {
              case: "error",
              value: new LsError({
                error: errorMessage4
              })
            }
          });
          if (error3 instanceof ToolCallRejectedError) {
            result = new LsResult({
              result: {
                case: "rejected",
                value: new LsRejected({
                  reason: error3.message
                })
              }
            });
          }
          return createLsToolCall(new LsToolCall({
            result
          }));
        }
      });
    };
  }
});
var init_shell_parser3 = __esm({
  "../agent/dist/tools/core/shell/shell-parser.js"() {
    "use strict";

    init_shell_parser2();
  }
});
function createShellToolCall(shellTool) {
  return new ToolCall({
    tool: {
      case: "shellToolCall",
      value: shellTool
    }
  });
}