var init_ls4 = __esm({
  "../local-exec/dist/pi/ls.js"() {
    "use strict";

    import_promises40 = require("node:fs/promises");
    import_node_path62 = require("node:path");
    init_dist();
    init_pi_ls_exec_pb();
    init_common10();
    init_path();
    init_truncate();
    __addDisposableResource45 = function (env, value, async) {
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
    __disposeResources45 = (function (SuppressedError2) {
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
    DEFAULT_LIMIT3 = 500;
    LocalPiLsExecutor = class {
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
          const span = __addDisposableResource45(env_1, createSpan(parentCtx.withName("LocalPiLsExecutor.execute")), false);
          const dirPath = resolvePiPath(args.path || ".", this.workspacePath);
          const shouldBlock = await this.permissionsService.shouldBlockRead(dirPath);
          if (shouldBlock) {
            return this.error(`List blocked: ${blockReasonToString(shouldBlock)}`);
          }
          try {
            const stats = await (0, import_promises40.stat)(dirPath);
            if (!stats.isDirectory()) {
              return this.error(`Not a directory: ${dirPath}`);
            }
            const limit = Math.max(1, args.limit ?? DEFAULT_LIMIT3);
            const entries = (await (0, import_promises40.readdir)(dirPath)).sort((a, b2) => a.toLowerCase().localeCompare(b2.toLowerCase()));
            const outputEntries = [];
            let entryLimitReached = false;
            for (const entry of entries) {
              if (outputEntries.length >= limit) {
                entryLimitReached = true;
                break;
              }
              try {
                const entryPath = (0, import_node_path62.join)(dirPath, entry);
                if (await this.permissionsService.shouldBlockRead(entryPath)) {
                  continue;
                }
                const entryStats = await (0, import_promises40.stat)(entryPath);
                outputEntries.push(entry + (entryStats.isDirectory() ? "/" : ""));
              } catch {}
            }
            if (outputEntries.length === 0) {
              return this.success("(empty directory)");
            }
            const truncated = truncateHead(outputEntries.join("\n"), {
              maxLines: Number.MAX_SAFE_INTEGER
            });
            const notices = [];
            if (entryLimitReached) {
              notices.push(`${limit} entries limit reached. Use limit=${limit * 2} for more`);
            }
            if (truncated.truncation.truncated) {
              notices.push(`${formatSize(PI_DEFAULT_MAX_BYTES)} limit reached`);
            }
            return this.success(notices.length > 0 ? `${truncated.content}

[${notices.join(". ")}]` : truncated.content, {
              entryLimitReached: entryLimitReached ? limit : void 0,
              truncation: truncated.truncation.truncated ? truncated.truncation : void 0
            });
          } catch (error3) {
            return this.error(error3 instanceof Error ? error3.message : "Unknown ls error");
          }
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources45(env_1);
        }
      }
      success(output, details) {
        return new PiLsExecResult({
          result: {
            case: "success",
            value: new PiLsExecSuccess({
              output,
              truncation: details?.truncation,
              entryLimitReached: details?.entryLimitReached
            })
          }
        });
      }
      error(error3) {
        return new PiLsExecResult({
          result: {
            case: "error",
            value: new PiLsExecError({
              error: error3
            })
          }
        });
      }
    };
  }
});
var import_promises41, __addDisposableResource46, __disposeResources46, LocalPiReadExecutor;
var init_read3 = __esm({
  "../local-exec/dist/pi/read.js"() {
    "use strict";

    import_promises41 = require("node:fs/promises");
    init_dist();
    init_pi_read_exec_pb();
    init_common10();
    init_path();
    init_truncate();
    __addDisposableResource46 = function (env, value, async) {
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
    __disposeResources46 = (function (SuppressedError2) {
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
    LocalPiReadExecutor = class {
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
          const span = __addDisposableResource46(env_1, createSpan(parentCtx.withName("LocalPiReadExecutor.execute")), false);
          const resolvedPath = resolvePiReadPath(args.path, this.workspacePath);
          const shouldBlock = await this.permissionsService.shouldBlockRead(resolvedPath);
          if (shouldBlock) {
            return this.error(`Read blocked: ${blockReasonToString(shouldBlock)}`);
          }
          try {
            const stats = await (0, import_promises41.stat)(resolvedPath);
            if (stats.isDirectory()) {
              return this.error(`Path is a directory: ${resolvedPath}`);
            }
            const text4 = (await (0, import_promises41.readFile)(resolvedPath)).toString("utf8");
            const allLines = text4.split("\n");
            const startLine = args.offset !== void 0 ? Math.max(0, args.offset - 1) : 0;
            if (startLine >= allLines.length) {
              return this.error(`Offset ${args.offset} is beyond end of file (${allLines.length} lines total)`);
            }
            const selected = args.limit !== void 0 ? allLines.slice(startLine, startLine + args.limit).join("\n") : allLines.slice(startLine).join("\n");
            const {
              content,
              truncation
            } = truncateHead(selected);
            const startLineDisplay = startLine + 1;
            let output = content;
            if (truncation.firstLineExceedsLimit) {
              const firstLineSize = formatSize(Buffer.byteLength(allLines[startLine] ?? "", "utf8"));
              output = `[Line ${startLineDisplay} is ${firstLineSize}, exceeds ${formatSize(PI_DEFAULT_MAX_BYTES)} limit. Use bash: sed -n '${startLineDisplay}p' ${args.path} | head -c ${PI_DEFAULT_MAX_BYTES}]`;
            } else if (truncation.truncated) {
              const endLine = startLineDisplay + truncation.outputLines - 1;
              output += `

[Showing lines ${startLineDisplay}-${endLine} of ${allLines.length}. Use offset=${endLine + 1} to continue.]`;
            } else if (args.limit !== void 0 && startLine + args.limit < allLines.length) {
              const nextOffset = startLine + args.limit + 1;
              output += `

[${allLines.length - (startLine + args.limit)} more lines in file. Use offset=${nextOffset} to continue.]`;
            }
            return new PiReadExecResult({
              result: {
                case: "success",
                value: new PiReadExecSuccess({
                  output,
                  truncation: truncation.truncated ? truncation : void 0
                })
              }
            });
          } catch (error3) {
            return this.error(error3 instanceof Error ? error3.message : "Unknown read error");
          }
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources46(env_1);
        }
      }
      error(error3) {
        return new PiReadExecResult({
          result: {
            case: "error",
            value: new PiReadExecError({
              error: error3
            })
          }
        });
      }
    };
  }
});
var __addDisposableResource47, __disposeResources47, LocalPiWriteExecutor;
var init_write3 = __esm({
  "../local-exec/dist/pi/write.js"() {
    "use strict";

    init_dist();
    init_pi_write_exec_pb();
    init_write_exec_pb();
    init_mutation_queue();
    init_path();
    __addDisposableResource47 = function (env, value, async) {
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
    __disposeResources47 = (function (SuppressedError2) {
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
    LocalPiWriteExecutor = class {
      constructor(writeExecutor, workspacePath) {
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
          const span = __addDisposableResource47(env_1, createSpan(parentCtx.withName("LocalPiWriteExecutor.execute")), false);
          const resolvedPath = resolvePiPath(args.path, this.workspacePath);
          return withPiFileMutationQueue(resolvedPath, async () => {
            const result = await this.writeExecutor.execute(span.ctx, new WriteArgs({
              path: resolvedPath,
              fileText: args.content,
              toolCallId: options2?.execId ?? ""
            }), options2);
            switch (result.result.case) {
              case "success":
                return new PiWriteExecResult({
                  result: {
                    case: "success",
                    value: new PiWriteExecSuccess({
                      output: `Successfully wrote ${args.content.length} bytes to ${args.path}`
                    })
                  }
                });
              case "rejected":
                return new PiWriteExecResult({
                  result: {
                    case: "rejected",
                    value: new PiWriteExecRejected({
                      reason: result.result.value.reason
                    })
                  }
                });
              case "permissionDenied":
              case "noSpace":
              case "error":
                return new PiWriteExecResult({
                  result: {
                    case: "error",
                    value: new PiWriteExecError({
                      error: "error" in result.result.value ? result.result.value.error : `Failed to write ${args.path}`
                    })
                  }
                });
              default:
                return new PiWriteExecResult({
                  result: {
                    case: "error",
                    value: new PiWriteExecError({
                      error: `Failed to write ${args.path}`
                    })
                  }
                });
            }
          });
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources47(env_1);
        }
      }
    };
  }
});
var init_pi = __esm({
  "../local-exec/dist/pi/index.js"() {
    "use strict";

    init_bash2();
    init_edit2();
    init_find();
    init_grep4();
    init_ls4();
    init_read3();
    init_write3();
  }
});
var LocalShellWriteStdinExecutor;
var init_background_shell_write_stdin = __esm({
  "../local-exec/dist/background-shell-write-stdin.js"() {
    "use strict";

    init_background_shell_exec_pb();
    LocalShellWriteStdinExecutor = class {
      constructor(shellStdinWriter) {
        this.shellStdinWriter = shellStdinWriter;
      }
      async execute(_ctx, args) {
        const shellId = args.shellId;
        try {
          await this.shellStdinWriter(shellId, args.chars);
        } catch (error3) {
          return new WriteShellStdinResult({
            result: {
              case: "error",
              value: new WriteShellStdinError({
                error: `Failed to write to shell ${shellId} stdin: ${error3 instanceof Error ? error3.message : "Unknown error"}`
              })
            }
          });
        }
        return new WriteShellStdinResult({
          result: {
            case: "success",
            value: new WriteShellStdinSuccess({
              shellId,
              terminalFileLengthBeforeInputWritten: 0
            })
          }
        });
      }
    };
  }
});
function computeCacheKey(execId, args) {
  const argsHash = (0, import_node_crypto25.createHash)("sha256").update(args.toBinary()).digest("hex");
  return `${execId}:${argsHash}`;
}
function createCachedStreamExecutor(executor, cacheOptions) {
  const cache2 = new LRUCache2({
    max: cacheOptions?.max ?? 10,
    ttl: cacheOptions?.ttl
  });
  return {
    async *execute(ctx, args, options2) {
      if (!options2?.execId) {
        yield* executor.execute(ctx, args, options2);
        return;
      }
      const cacheKey2 = computeCacheKey(options2.execId, args);
      const cached2 = cache2.get(cacheKey2);
      if (cached2) {
        yield* cached2.fork();
        return;
      }
      const stream3 = executor.execute(ctx, args, options2);
      const forkable = new ForkableIterable(stream3);
      cache2.set(cacheKey2, forkable);
      yield* forkable.fork();
    }
  };
}
function createCachedExecutor(executor, cacheOptions) {
  const cache2 = new LRUCache2({
    max: cacheOptions?.max ?? 10,
    ttl: cacheOptions?.ttl
  });
  return {
    async execute(ctx, args, options2) {
      if (!options2?.execId) {
        return executor.execute(ctx, args, options2);
      }
      const cacheKey2 = computeCacheKey(options2.execId, args);
      const cached2 = cache2.get(cacheKey2);
      if (cached2 !== void 0) {
        return cached2;
      }
      const result = await executor.execute(ctx, args, options2);
      cache2.set(cacheKey2, result);
      return result;
    }
  };
}
var import_node_crypto25;
var init_caching_wrapper = __esm({
  "../local-exec/dist/caching-wrapper.js"() {
    "use strict";

    import_node_crypto25 = require("node:crypto");
    init_dist3();
    init_esm17();
  }
});
var import_promises42, __addDisposableResource48, __disposeResources48, LocalDiagnosticsExecutor;
var init_diagnostics4 = __esm({
  "../local-exec/dist/diagnostics.js"() {
    "use strict";

    import_promises42 = require("node:fs/promises");
    init_dist();
    init_diagnostics_exec_pb();
    init_utils_pb();
    init_dist3();
    init_common7();
    __addDisposableResource48 = function (env, value, async) {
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
    __disposeResources48 = (function (SuppressedError2) {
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
    LocalDiagnosticsExecutor = class {
      constructor(workspacePath, diagnosticsProvider) {
        this.workspacePath = workspacePath;
        this.diagnosticsProvider = diagnosticsProvider;
      }
      async execute(ctx, args) {
        const env_1 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const _span = __addDisposableResource48(env_1, createSpan(ctx.withName("LocalDiagnosticsExecutor.execute")), false);
          let cancel;
          [ctx, cancel] = ctx.withTimeoutAndCancel(1e4);
          try {
            const targetPath = resolvePath(args.path, this.workspacePath);
            try {
              const stats = await (0, import_promises42.stat)(targetPath);
              if (!stats.isFile() && !stats.isDirectory()) {
                return new DiagnosticsResult({
                  result: {
                    case: "fileNotFound",
                    value: new DiagnosticsFileNotFound({
                      path: args.path
                    })
                  }
                });
              }
            } catch (error3) {
              if (error3.code === "ENOENT") {
                return new DiagnosticsResult({
                  result: {
                    case: "fileNotFound",
                    value: new DiagnosticsFileNotFound({
                      path: args.path
                    })
                  }
                });
              }
              if (error3.code === "EACCES") {
                return new DiagnosticsResult({
                  result: {
                    case: "permissionDenied",
                    value: new DiagnosticsPermissionDenied({
                      path: args.path
                    })
                  }
                });
              }
              throw error3;
            }
            const absolutePath = resolvePath(targetPath, this.workspacePath);
            const url2 = new FileURL(absolutePath);
            await this.diagnosticsProvider.open(ctx, url2);
            const lspDiagnostics = await this.diagnosticsProvider.getDiagnostics(ctx, url2);
            const protoDiagnostics = lspDiagnostics.map(d => this.convertDiagnostic(d));
            return new DiagnosticsResult({
              result: {
                case: "success",
                value: new DiagnosticsSuccess({
                  path: args.path,
                  diagnostics: protoDiagnostics,
                  totalDiagnostics: protoDiagnostics.length
                })
              }
            });
          } catch (error3) {
            if (ctx.canceled) {
              return new DiagnosticsResult({
                result: {
                  case: "error",
                  value: new DiagnosticsError({
                    path: args.path,
                    error: "Request timed out after 10 seconds"
                  })
                }
              });
            }
            return new DiagnosticsResult({
              result: {
                case: "error",
                value: new DiagnosticsError({
                  path: args.path,
                  error: error3 instanceof Error ? error3.message : String(error3)
                })
              }
            });
          } finally {
            cancel();
          }
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources48(env_1);
        }
      }
      convertDiagnostic(lspDiagnostic) {
        const rawMessage = lspDiagnostic.message;
        const message = typeof rawMessage === "string" ? rawMessage : rawMessage && typeof rawMessage === "object" && "value" in rawMessage && typeof rawMessage.value === "string" ? rawMessage.value : "";
        return new Diagnostic({
          severity: this.convertSeverity(lspDiagnostic.severity),
          range: lspDiagnostic.range ? new Range2({
            start: new Position({
              line: lspDiagnostic.range.start.line,
              column: lspDiagnostic.range.start.character
            }),
            end: new Position({
              line: lspDiagnostic.range.end.line,
              column: lspDiagnostic.range.end.character
            })
          }) : void 0,
          message,
          source: lspDiagnostic.source,
          code: lspDiagnostic.code ? String(lspDiagnostic.code) : void 0
        });
      }
      convertSeverity(lspSeverity) {
        switch (lspSeverity) {
          case 1:
            return DiagnosticSeverity.ERROR;
          case 2:
            return DiagnosticSeverity.WARNING;
          case 3:
            return DiagnosticSeverity.INFORMATION;
          case 4:
            return DiagnosticSeverity.HINT;
          default:
            return DiagnosticSeverity.UNSPECIFIED;
        }
      }
    };
  }
});
async function runGit(cwd, args, options2 = {}) {
  const result = await new Promise((resolve31, reject2) => {
    const gitProcess = gitSpawn("git", args, {
      cwd
    });
    let stdout = "";
    let stderr = "";
    gitProcess.stdout.on("data", data => {
      stdout += data.toString();
    });
    gitProcess.stderr.on("data", data => {
      stderr += data.toString();
    });
    gitProcess.on("close", code => {
      if (code === 0 || options2.ignoreErrors === true) {
        resolve31(stdout);
      } else {
        reject2(new Error(`Git command failed with code ${code}: ${stderr}`));
      }
    });
    gitProcess.on("error", error3 => {
      if (options2.ignoreErrors === true) {
        resolve31(stdout);
      } else {
        reject2(error3);
      }
    });
  });
  return options2.shouldNotTrimOutput === true ? result : result.trim();
}
function fileDiffToProtoDiff(fileDiff) {
  const d = new FileDiff({
    from: fileDiff.from,
    to: fileDiff.to,
    chunks: fileDiff.chunks.map(diffChunk => new FileDiff_Chunk({
      content: diffChunk.content,
      lines: diffChunk.changes.map(l => l.content),
      oldStart: diffChunk.oldStart,
      oldLines: diffChunk.oldLines,
      newStart: diffChunk.newStart,
      newLines: diffChunk.newLines
    }))
  });
  d.added = fileDiff.additions;
  d.removed = fileDiff.deletions;
  return d;
}
function parseGitDiff(input) {
  const files = parseDiff(input);
  return new GitDiff({
    diffs: files.map(fileDiff => fileDiffToProtoDiff(fileDiff)),
    diffType: GitDiff_DiffType.UNSPECIFIED
  });
}
function serializeUntrackedFilesForPatchId(untrackedFiles) {
  const lines2 = [];
  for (const untrackedFile of untrackedFiles) {
    const fileLines = untrackedFile.contents.split("\n");
    const numLines = fileLines.length;
    lines2.push(`diff --git a/${untrackedFile.path} b/${untrackedFile.path}`);
    lines2.push("--- /dev/null");
    lines2.push(`+++ b/${untrackedFile.path}`);
    lines2.push(`@@ -0,0 +1${numLines === 1 ? "" : `,${numLines}`} @@`);
    lines2.push(...fileLines.map(line => `+${line}`));
  }
  return lines2.join("\n");
}
function appendDiffForPatchId(...diffs) {
  const nonEmptyDiffs = diffs.filter(diff => diff.length > 0);
  if (nonEmptyDiffs.length === 0) {
    return "";
  }
  return `${nonEmptyDiffs.join("\n")}
`;
}
async function computeStablePatchId(cwd, diff) {
  if (diff.length === 0) {
    return void 0;
  }
  const output = await new Promise((resolve31, reject2) => {
    const gitProcess = gitSpawn("git", ["patch-id", "--stable"], {
      cwd
    });
    let stdout = "";
    let stderr = "";
    gitProcess.stdout.on("data", data => {
      stdout += data.toString();
    });
    gitProcess.stderr.on("data", data => {
      stderr += data.toString();
    });
    gitProcess.on("close", code => {
      if (code === 0) {
        resolve31(stdout);
      } else {
        reject2(new Error(`git patch-id failed with code ${code}: ${stderr}`));
      }
    });
    gitProcess.on("error", reject2);
    gitProcess.stdin.end(diff);
  });
  return output.trim().split(/\s+/)[0] || void 0;
}
async function getDefaultBranch(cwd) {
  try {
    const symbolic = await runGit(cwd, ["symbolic-ref", "--short", "refs/remotes/origin/HEAD"]);
    if (symbolic) {
      return symbolic.trim();
    }
  } catch {}
  for (const branch of COMMON_DEFAULT_BRANCHES) {
    const branchName = `origin/${branch}`;
    try {
      await runGit(cwd, ["rev-parse", "--verify", branchName]);
      return branchName;
    } catch {}
  }
  try {
    const branches = await runGit(cwd, ["branch", "-r"]);
    const firstOriginBranch = branches.split("\n").map(branch => branch.trim()).find(branch => branch.startsWith("origin/"));
    if (firstOriginBranch) {
      return firstOriginBranch;
    }
  } catch {}
  try {
    const configBranch = await runGit(cwd, ["config", "--get", "init.defaultBranch"]);
    if (configBranch) {
      return configBranch.trim();
    }
  } catch {}
  throw new Error("Could not determine default branch");
}
async function collectUntrackedFiles(cwd, maxUntrackedFiles) {
  const untrackedFilesOut = await runGit(cwd, ["ls-files", "--others", "--exclude-standard"]);
  let untrackedFiles = untrackedFilesOut.split("\n").map(file => file.trim()).filter(file => file.length > 0);
  if (untrackedFiles.length > maxUntrackedFiles) {
    untrackedFiles = untrackedFiles.slice(0, maxUntrackedFiles);
  }
  const results = await Promise.all(untrackedFiles.map(async filePath => {
    try {
      const content = await fs15.readFile(import_node_path63.default.join(cwd, filePath), "utf8");
      return {
        contents: content,
        path: filePath
      };
    } catch {
      return void 0;
    }
  }));
  return results.filter(file => file !== void 0);
}
function normalizeOutputFormat(outputFormat) {
  switch (outputFormat) {
    case GetDiffRequest_OutputFormat.NAME_STATUS:
      return GetDiffRequest_OutputFormat.NAME_STATUS;
    case GetDiffRequest_OutputFormat.NAME_STATUS_AND_NUMSTAT:
      return GetDiffRequest_OutputFormat.NAME_STATUS_AND_NUMSTAT;
    case GetDiffRequest_OutputFormat.FILE_DIFFS:
      return GetDiffRequest_OutputFormat.FILE_DIFFS;
    case GetDiffRequest_OutputFormat.DIFFS_WITH_BEFORE_AND_AFTER:
      return GetDiffRequest_OutputFormat.DIFFS_WITH_BEFORE_AND_AFTER;
    default:
      return GetDiffRequest_OutputFormat.FILE_DIFFS;
  }
}