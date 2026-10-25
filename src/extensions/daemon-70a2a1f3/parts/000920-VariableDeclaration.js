var init_bash2 = __esm({
  "../local-exec/dist/pi/bash.js"() {
    "use strict";

    import_promises35 = require("node:fs/promises");
    import_node_os18 = require("node:os");
    import_node_path58 = require("node:path");
    init_dist();
    init_pi_bash_exec_pb();
    init_shell_exec_pb();
    init_truncate();
    __addDisposableResource41 = function (env, value, async) {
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
    __disposeResources41 = (function (SuppressedError2) {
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
    PI_BASH_DEFAULT_TIMEOUT_MS = 2147483647;
    LocalPiBashExecutor = class {
      constructor(shellExecutor) {
        this.shellExecutor = shellExecutor;
      }
      async execute(parentCtx, args, options2) {
        const env_1 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const span = __addDisposableResource41(env_1, createSpan(parentCtx.withName("LocalPiBashExecutor.execute")), false);
          const result = await this.shellExecutor.execute(span.ctx, shellArgs(args, options2), options2);
          switch (result.result.case) {
            case "success":
              {
                const formatted = await formatOutput(`${result.result.value.stdout}${result.result.value.stderr}`);
                return new PiBashExecResult({
                  result: {
                    case: "success",
                    value: new PiBashExecSuccess(formatted)
                  }
                });
              }
            case "failure":
              {
                const formatted = await formatOutput(`${result.result.value.stdout}${result.result.value.stderr}`);
                return new PiBashExecResult({
                  result: {
                    case: "success",
                    value: new PiBashExecSuccess({
                      ...formatted,
                      output: `${formatted.output}

Command exited with code ${result.result.value.exitCode}`
                    })
                  }
                });
              }
            case "timeout":
              return this.error(`Command timed out after ${Math.round(result.result.value.timeoutMs / 1e3)} seconds`);
            case "rejected":
              return this.error(result.result.value.reason || "Command aborted");
            case "permissionDenied":
              return this.error(result.result.value.error);
            case "spawnError":
              return this.error(result.result.value.error);
            default:
              return this.error("Command failed");
          }
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources41(env_1);
        }
      }
      error(error3) {
        return new PiBashExecResult({
          result: {
            case: "error",
            value: new PiBashExecError({
              error: error3
            })
          }
        });
      }
    };
  }
});
function blockReasonToString(reason) {
  switch (reason.type) {
    case "cursorIgnore":
      return "Path is blocked by cursorignore";
    case "adminBlock":
      return `Blocked by ${reason.source}`;
    case "adminCommandDenylist":
      return formatAdminCommandDenylistBlockReason(reason.pattern);
    case "userRejected":
      return reason.reason ?? "User rejected the operation";
    case "permissionsConfig":
      return reason.isReadonly ? "Blocked by readonly permissions configuration" : "Blocked by permissions configuration";
    case "cursorFiles":
      return "Path is blocked because it is a Cursor internal file";
    case "unsafeResolution":
      return reason.message;
    case "needsApproval":
      return reason.approvalReason;
  }
}
var init_common10 = __esm({
  "../local-exec/dist/pi/common.js"() {
    "use strict";

    init_admin_command_denylist2();
  }
});
function stripBom(content) {
  return content.charCodeAt(0) === 65279 ? {
    bom: content[0],
    text: content.slice(1)
  } : {
    bom: "",
    text: content
  };
}
function detectLineEnding(content) {
  return content.includes("\r\n") ? "\r\n" : "\n";
}
function normalizeToLf(content) {
  return content.replace(/\r\n/g, "\n").replace(/\r/g, "\n");
}
function restoreLineEnding(content, lineEnding) {
  return lineEnding === "\n" ? content : content.replace(/\n/g, "\r\n");
}
function fuzzyNormalize(content) {
  return content.normalize("NFKC").replace(/[\u2018\u2019]/g, "'").replace(/[\u201c\u201d]/g, '"').replace(/[\u2013\u2014]/g, "-").replace(/\u00a0/g, " ").split("\n").map(line => line.trimEnd()).join("\n");
}
function countMatches(content, needle) {
  if (needle.length === 0) return 0;
  let count2 = 0;
  let index = content.indexOf(needle);
  while (index !== -1) {
    count2++;
    index = content.indexOf(needle, index + needle.length);
  }
  return count2;
}
function findFirstChangedLine(oldContent, newContent) {
  const oldLines = oldContent.split("\n");
  const newLines = newContent.split("\n");
  const max = Math.max(oldLines.length, newLines.length);
  for (let i = 0; i < max; i++) {
    if (oldLines[i] !== newLines[i]) {
      return i + 1;
    }
  }
  return void 0;
}
function findMatches(content, edits) {
  const exactMatches = [];
  let requiresFuzzy = false;
  for (const edit of edits) {
    if (edit.oldText.length === 0) {
      throw new Error("oldText must not be empty.");
    }
    const oldText = normalizeToLf(edit.oldText);
    const count2 = countMatches(content, oldText);
    if (count2 === 1) {
      exactMatches.push({
        index: content.indexOf(oldText),
        length: oldText.length,
        replacement: normalizeToLf(edit.newText)
      });
    } else if (count2 > 1) {
      throw new Error("oldText must be unique in the file.");
    } else {
      requiresFuzzy = true;
      break;
    }
  }
  if (!requiresFuzzy) {
    return {
      matches: exactMatches,
      matchedContent: content
    };
  }
  const fuzzyContent = fuzzyNormalize(content);
  const matches = [];
  for (const edit of edits) {
    const oldText = fuzzyNormalize(normalizeToLf(edit.oldText));
    const count2 = countMatches(fuzzyContent, oldText);
    if (count2 === 0) {
      throw new Error("oldText was not found in the file.");
    }
    if (count2 > 1) {
      throw new Error("oldText must be unique in the file.");
    }
    matches.push({
      index: fuzzyContent.indexOf(oldText),
      length: oldText.length,
      replacement: fuzzyNormalize(normalizeToLf(edit.newText))
    });
  }
  return {
    matches,
    matchedContent: fuzzyContent
  };
}
function applyMatches(content, matches) {
  const sorted = [...matches].sort((a, b2) => a.index - b2.index);
  for (let i = 1; i < sorted.length; i++) {
    const previous = sorted[i - 1];
    const current = sorted[i];
    if (current.index < previous.index + previous.length) {
      throw new Error("edits must not overlap.");
    }
  }
  let result = content;
  for (const match2 of sorted.reverse()) {
    result = result.slice(0, match2.index) + match2.replacement + result.slice(match2.index + match2.length);
  }
  return result;
}
function applyPiEdits(path57, rawContent, edits) {
  if (edits.length === 0) {
    throw new Error("edits must contain at least one replacement.");
  }
  const {
    bom,
    text: text4
  } = stripBom(rawContent);
  const lineEnding = detectLineEnding(text4);
  const normalizedContent = normalizeToLf(text4);
  const {
    matches,
    matchedContent
  } = findMatches(normalizedContent, edits);
  const editedContent = applyMatches(matchedContent, matches);
  if (editedContent === normalizedContent) {
    throw new Error("edits did not change the file.");
  }
  const finalContent = bom + restoreLineEnding(editedContent, lineEnding);
  const patch = createTwoFilesPatch(path57, path57, normalizedContent, editedContent, "", "", {
    context: 4
  });
  return {
    newContent: finalContent,
    diff: patch,
    patch,
    firstChangedLine: findFirstChangedLine(normalizedContent, editedContent)
  };
}
var init_edit_diff = __esm({
  "../local-exec/dist/pi/edit-diff.js"() {
    "use strict";

    init_libesm();
  }
});
async function queueKey(path57) {
  try {
    return await (0, import_promises36.realpath)(path57);
  } catch {
    return path57;
  }
}
async function withPiFileMutationQueue(path57, fn) {
  const key = await queueKey(path57);
  const previous = queues.get(key) ?? Promise.resolve();
  let release;
  const current = new Promise(resolve31 => {
    release = resolve31;
  });
  const queued = previous.then(() => current);
  queues.set(key, queued);
  await previous;
  try {
    return await fn();
  } finally {
    release();
    if (queues.get(key) === queued) {
      queues.delete(key);
    }
  }
}
var import_promises36, queues;
var init_mutation_queue = __esm({
  "../local-exec/dist/pi/mutation-queue.js"() {
    "use strict";

    import_promises36 = require("node:fs/promises");
    queues = new Map();
  }
});
function normalizeUnicodeSpaces(value) {
  return value.replace(/\u00a0/g, " ");
}
function resolvePiPath(path57, cwd) {
  let normalized = normalizeUnicodeSpaces(path57.trim());
  if (normalized.startsWith("@")) {
    normalized = normalized.slice(1);
  }
  if (normalized.startsWith("file://")) {
    normalized = (0, import_node_url4.fileURLToPath)(normalized);
  }
  if (normalized === "~" || normalized.startsWith("~/")) {
    normalized = (0, import_node_path59.join)((0, import_node_os19.homedir)(), normalized.slice(2));
  }
  return (0, import_node_path59.normalize)((0, import_node_path59.isAbsolute)(normalized) ? normalized : (0, import_node_path59.resolve)(cwd ?? process.cwd(), normalized));
}
function macReadVariants(path57) {
  const dir = (0, import_node_path59.dirname)(path57);
  const base = path57.slice(dir.length + 1);
  const variants = new Set();
  variants.add(path57);
  variants.add((0, import_node_path59.join)(dir, base.normalize("NFD")));
  variants.add((0, import_node_path59.join)(dir, base.replace(/'/g, "\u2019")));
  variants.add((0, import_node_path59.join)(dir, base.replace(/ /g, "\u202F")));
  variants.add((0, import_node_path59.join)(dir, base.replace(/'/g, "\u2019").normalize("NFD")));
  return [...variants];
}
function resolvePiReadPath(path57, cwd) {
  const resolved = resolvePiPath(path57, cwd);
  if ((0, import_node_fs29.existsSync)(resolved)) {
    return resolved;
  }
  for (const variant of macReadVariants(resolved)) {
    if ((0, import_node_fs29.existsSync)(variant)) {
      return variant;
    }
  }
  return resolved;
}
var import_node_fs29, import_node_os19, import_node_path59, import_node_url4;
var init_path = __esm({
  "../local-exec/dist/pi/path.js"() {
    "use strict";

    import_node_fs29 = require("node:fs");
    import_node_os19 = require("node:os");
    import_node_path59 = require("node:path");
    import_node_url4 = require("node:url");
  }
});
var import_promises37, __addDisposableResource42, __disposeResources42, LocalPiEditExecutor;
var init_edit2 = __esm({
  "../local-exec/dist/pi/edit.js"() {
    "use strict";

    import_promises37 = require("node:fs/promises");
    init_dist();
    init_pi_edit_exec_pb();
    init_write_exec_pb();
    init_common10();
    init_edit_diff();
    init_mutation_queue();
    init_path();
    __addDisposableResource42 = function (env, value, async) {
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
    __disposeResources42 = (function (SuppressedError2) {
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
    LocalPiEditExecutor = class {
      constructor(permissionsService, writeExecutor, workspacePath) {
        this.permissionsService = permissionsService;
        this.writeExecutor = writeExecutor;
        this.workspacePath = workspacePath;
      }
      async execute(parentCtx, args, options2) {
        const env_1 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const span = __addDisposableResource42(env_1, createSpan(parentCtx.withName("LocalPiEditExecutor.execute")), false);
          const resolvedPath = resolvePiPath(args.path, this.workspacePath);
          return withPiFileMutationQueue(resolvedPath, async () => {
            const shouldBlockRead = await this.permissionsService.shouldBlockRead(resolvedPath);
            if (shouldBlockRead) {
              return this.error(`Read blocked: ${blockReasonToString(shouldBlockRead)}`);
            }
            try {
              const stats = await (0, import_promises37.stat)(resolvedPath);
              if (stats.isDirectory()) {
                return this.error(`Path is a directory: ${resolvedPath}`);
              }
              const rawContent = (await (0, import_promises37.readFile)(resolvedPath)).toString("utf8");
              const editResult = applyPiEdits(args.path, rawContent, args.edits);
              const writeResult = await this.writeExecutor.execute(span.ctx, new WriteArgs({
                path: resolvedPath,
                fileText: editResult.newContent,
                toolCallId: options2?.execId ?? ""
              }), options2);
              switch (writeResult.result.case) {
                case "success":
                  return new PiEditExecResult({
                    result: {
                      case: "success",
                      value: new PiEditExecSuccess({
                        output: `Successfully replaced ${args.edits.length} block(s) in ${args.path}.`,
                        diff: editResult.diff,
                        patch: editResult.patch,
                        firstChangedLine: editResult.firstChangedLine
                      })
                    }
                  });
                case "rejected":
                  return new PiEditExecResult({
                    result: {
                      case: "rejected",
                      value: new PiEditExecRejected({
                        reason: writeResult.result.value.reason
                      })
                    }
                  });
                default:
                  return this.error(this.writeErrorMessage(writeResult.result.value, args.path));
              }
            } catch (error3) {
              return this.error(error3 instanceof Error ? error3.message : "Unknown edit error");
            }
          });
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources42(env_1);
        }
      }
      writeErrorMessage(value, path57) {
        if (value !== void 0 && value !== null && typeof value === "object" && "error" in value) {
          const error3 = value.error;
          if (typeof error3 === "string") {
            return error3;
          }
        }
        return `Failed to edit ${path57}`;
      }
      error(error3) {
        return new PiEditExecResult({
          result: {
            case: "error",
            value: new PiEditExecError({
              error: error3
            })
          }
        });
      }
    };
  }
});
function toPosixPath(path57) {
  return path57.split(import_node_path60.sep).join("/");
}
async function walk(root, limit, shouldInclude) {
  const results = [];
  async function visit2(dir) {
    if (results.length >= limit) return;
    const entries = await (0, import_promises38.readdir)(dir, {
      withFileTypes: true
    });
    for (const entry of entries) {
      if (results.length >= limit) return;
      if (entry.name === ".git" || entry.name === "node_modules") continue;
      const fullPath = (0, import_node_path60.join)(dir, entry.name);
      if (!(await shouldInclude(fullPath))) continue;
      results.push(fullPath + (entry.isDirectory() ? import_node_path60.sep : ""));
      if (entry.isDirectory()) {
        await visit2(fullPath);
      }
    }
  }
  await visit2(root);
  return results;
}
var import_promises38, import_node_path60, __addDisposableResource43, __disposeResources43, DEFAULT_LIMIT, LocalPiFindExecutor;
var init_find = __esm({
  "../local-exec/dist/pi/find.js"() {
    "use strict";

    import_promises38 = require("node:fs/promises");
    import_node_path60 = require("node:path");
    init_dist();
    init_pi_find_exec_pb();
    init_esm20();
    init_common10();
    init_path();
    init_truncate();
    __addDisposableResource43 = function (env, value, async) {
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
    __disposeResources43 = (function (SuppressedError2) {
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
    DEFAULT_LIMIT = 1e3;
    LocalPiFindExecutor = class {
      constructor(permissionsService, workspacePath) {
        this.permissionsService = permissionsService;
        this.workspacePath = workspacePath;
      }
      async execute(parentCtx, args) {
        const env_1 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const span = __addDisposableResource43(env_1, createSpan(parentCtx.withName("LocalPiFindExecutor.execute")), false);
          const searchPath = resolvePiPath(args.path || ".", this.workspacePath);
          const shouldBlock = await this.permissionsService.shouldBlockRead(searchPath);
          if (shouldBlock) {
            return this.error(`Find blocked: ${blockReasonToString(shouldBlock)}`);
          }
          try {
            const stats = await (0, import_promises38.stat)(searchPath);
            if (!stats.isDirectory()) {
              return this.error(`Not a directory: ${searchPath}`);
            }
            const limit = Math.max(1, args.limit ?? DEFAULT_LIMIT);
            const files = await walk(searchPath, limit, async path57 => {
              return !(await this.permissionsService.shouldBlockRead(path57));
            });
            const effectivePattern = args.pattern.includes("/") && !args.pattern.startsWith("**/") ? `**/${args.pattern}` : args.pattern;
            const matches = files.map(path57 => ({
              raw: path57,
              relative: toPosixPath((0, import_node_path60.relative)(searchPath, path57))
            })).filter(({
              relative: relative16
            }) => minimatch(relative16, effectivePattern, {
              dot: true
            }));
            if (matches.length === 0) {
              return this.success("No files found matching pattern");
            }
            const output = matches.map(match2 => match2.relative).join("\n");
            const truncated = truncateHead(output, {
              maxLines: Number.MAX_SAFE_INTEGER
            });
            const resultLimitReached = files.length >= limit ? limit : void 0;
            const notices = [];
            if (resultLimitReached !== void 0) {
              notices.push(`${limit} results limit reached. Use limit=${limit * 2} for more, or refine pattern`);
            }
            if (truncated.truncation.truncated) {
              notices.push(`${formatSize(PI_DEFAULT_MAX_BYTES)} limit reached`);
            }
            return this.success(notices.length > 0 ? `${truncated.content}

[${notices.join(". ")}]` : truncated.content, {
              resultLimitReached,
              truncation: truncated.truncation.truncated ? truncated.truncation : void 0
            });
          } catch (error3) {
            return this.error(error3 instanceof Error ? error3.message : "Unknown find error");
          }
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources43(env_1);
        }
      }
      success(output, details) {
        return new PiFindExecResult({
          result: {
            case: "success",
            value: new PiFindExecSuccess({
              output,
              truncation: details?.truncation,
              resultLimitReached: details?.resultLimitReached
            })
          }
        });
      }
      error(error3) {
        return new PiFindExecResult({
          result: {
            case: "error",
            value: new PiFindExecError({
              error: error3
            })
          }
        });
      }
    };
  }
});
var import_node_child_process14, import_promises39, import_node_path61, import_node_readline, __addDisposableResource44, __disposeResources44, DEFAULT_LIMIT2, spawnWithPipedOutput, LocalPiGrepExecutor;
var init_grep4 = __esm({
  "../local-exec/dist/pi/grep.js"() {
    "use strict";

    import_node_child_process14 = require("node:child_process");
    import_promises39 = require("node:fs/promises");
    import_node_path61 = require("node:path");
    import_node_readline = require("node:readline");
    init_dist();
    init_pi_grep_exec_pb();
    init_api();
    init_dist3();
    init_common10();
    init_path();
    init_truncate();
    __addDisposableResource44 = function (env, value, async) {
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
    __disposeResources44 = (function (SuppressedError2) {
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
    DEFAULT_LIMIT2 = 100;
    spawnWithPipedOutput = import_node_child_process14.spawn;
    LocalPiGrepExecutor = class {
      constructor(permissionsService, workspacePath) {
        this.permissionsService = permissionsService;
        this.workspacePath = workspacePath;
      }
      async execute(parentCtx, args) {
        const env_1 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const span = __addDisposableResource44(env_1, createSpan(parentCtx.withName("LocalPiGrepExecutor.execute")), false);
          const searchPath = resolvePiPath(args.path || ".", this.workspacePath);
          const shouldBlock = await this.permissionsService.shouldBlockRead(searchPath);
          if (shouldBlock) {
            return this.error(`Search blocked: ${blockReasonToString(shouldBlock)}`);
          }
          try {
            const isDirectory2 = (await (0, import_promises39.stat)(searchPath)).isDirectory();
            const rgArgs = ["--json", "--line-number", "--color=never", "--hidden"];
            if (args.ignoreCase) rgArgs.push("--ignore-case");
            if (args.literal) rgArgs.push("--fixed-strings");
            if (args.glob !== void 0) rgArgs.push("--glob", args.glob);
            rgArgs.push("--", args.pattern, searchPath);
            const child = spawnWorkload(spawnWithPipedOutput, getRipgrepBinaryPath(), rgArgs, {
              stdio: ["ignore", "pipe", "pipe"]
            });
            const matches = [];
            let stderr = "";
            let matchLimitReached = false;
            const limit = Math.max(1, args.limit ?? DEFAULT_LIMIT2);
            const rl = (0, import_node_readline.createInterface)({
              input: child.stdout
            });
            child.stderr.on("data", chunk => {
              stderr += chunk.toString();
            });
            rl.on("line", line => {
              if (matches.length >= limit || line.trim().length === 0) return;
              const parsed = JSON.parse(line);
              if (parsed.type !== "match") return;
              const filePath = parsed.data?.path?.text;
              const lineNumber = parsed.data?.line_number;
              if (filePath === void 0 || lineNumber === void 0) return;
              matches.push({
                filePath,
                lineNumber,
                lineText: parsed.data?.lines?.text?.replace(/\n$/, "")
              });
              if (matches.length >= limit) {
                matchLimitReached = true;
                child.kill();
              }
            });
            const exitCode = await new Promise((resolve31, reject2) => {
              child.on("error", reject2);
              child.on("close", resolve31);
            });
            rl.close();
            if (!matchLimitReached && exitCode !== 0 && exitCode !== 1) {
              return this.error(stderr.trim() || `ripgrep exited with code ${exitCode}`);
            }
            if (matches.length === 0) {
              return this.success("No matches found");
            }
            const allowedMatches = [];
            for (const match2 of matches) {
              if (!(await this.permissionsService.shouldBlockRead(match2.filePath))) {
                allowedMatches.push(match2);
              }
            }
            if (allowedMatches.length === 0) {
              return this.success("No matches found");
            }
            const {
              output,
              linesTruncated
            } = await this.formatMatches(allowedMatches, searchPath, isDirectory2, Math.max(0, args.context ?? 0));
            const truncated = truncateHead(output, {
              maxLines: Number.MAX_SAFE_INTEGER
            });
            const notices = [];
            if (matchLimitReached) notices.push(`${limit} matches limit reached. Use limit=${limit * 2} for more, or refine pattern`);
            if (truncated.truncation.truncated) notices.push(`${formatSize(PI_DEFAULT_MAX_BYTES)} limit reached`);
            if (linesTruncated) notices.push("Some lines truncated to 500 chars. Use read tool to see full lines");
            return this.success(notices.length > 0 ? `${truncated.content}

[${notices.join(". ")}]` : truncated.content, {
              matchLimitReached: matchLimitReached ? limit : void 0,
              linesTruncated,
              truncation: truncated.truncation.truncated ? truncated.truncation : void 0
            });
          } catch (error3) {
            return this.error(error3 instanceof Error ? error3.message : "Unknown grep error");
          }
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources44(env_1);
        }
      }
      async formatMatches(matches, searchPath, isDirectory2, context2) {
        const outputLines = [];
        let linesTruncated = false;
        for (const match2 of matches) {
          const displayPath = isDirectory2 ? (0, import_node_path61.relative)(searchPath, match2.filePath) : (0, import_node_path61.basename)(match2.filePath);
          if (context2 === 0 && match2.lineText !== void 0) {
            const line = truncateLine(match2.lineText);
            linesTruncated = linesTruncated || line.wasTruncated;
            outputLines.push(`${displayPath}:${match2.lineNumber}: ${line.text}`);
            continue;
          }
          const fileLines = (await (0, import_promises39.readFile)(match2.filePath, "utf8")).replace(/\r\n/g, "\n").replace(/\r/g, "\n").split("\n");
          const start = Math.max(1, match2.lineNumber - context2);
          const end = Math.min(fileLines.length, match2.lineNumber + context2);
          for (let lineNumber = start; lineNumber <= end; lineNumber++) {
            const line = truncateLine(fileLines[lineNumber - 1] ?? "");
            linesTruncated = linesTruncated || line.wasTruncated;
            outputLines.push(lineNumber === match2.lineNumber ? `${displayPath}:${lineNumber}: ${line.text}` : `${displayPath}-${lineNumber}- ${line.text}`);
          }
        }
        return {
          output: outputLines.join("\n"),
          linesTruncated
        };
      }
      success(output, details) {
        return new PiGrepExecResult({
          result: {
            case: "success",
            value: new PiGrepExecSuccess({
              output,
              truncation: details?.truncation,
              matchLimitReached: details?.matchLimitReached,
              linesTruncated: details?.linesTruncated ?? false
            })
          }
        });
      }
      error(error3) {
        return new PiGrepExecResult({
          result: {
            case: "error",
            value: new PiGrepExecError({
              error: error3
            })
          }
        });
      }
    };
  }
});
var import_promises40, import_node_path62, __addDisposableResource45, __disposeResources45, DEFAULT_LIMIT3, LocalPiLsExecutor;