async function fingerprintFile(path57) {
  try {
    const stats = await (0, import_promises46.stat)(path57);
    if (!stats.isFile() || stats.size > MAX_TEXT_SIZE) {
      return void 0;
    }
  } catch (error3) {
    return undefinedIfMissing(error3);
  }
  let handle;
  try {
    handle = await (0, import_promises46.open)(path57, readOpenFlags());
    const opened = await handle.stat();
    if (!opened.isFile() || opened.size > MAX_TEXT_SIZE) {
      return void 0;
    }
    const hash = (0, import_node_crypto26.createHash)("sha256");
    let byteLength2 = 0;
    const chunk = Buffer.alloc(64 * 1024);
    while (byteLength2 <= MAX_TEXT_SIZE) {
      const {
        bytesRead
      } = await handle.read(chunk, 0, chunk.length, byteLength2);
      if (bytesRead === 0) {
        break;
      }
      byteLength2 += bytesRead;
      hash.update(chunk.subarray(0, bytesRead));
    }
    if (byteLength2 > MAX_TEXT_SIZE) {
      return void 0;
    }
    return {
      byteLength: byteLength2,
      sha256: hash.digest("hex")
    };
  } catch (error3) {
    return undefinedIfMissing(error3);
  } finally {
    await handle?.close();
  }
}
function fileChangedAfterReadMessage(path57) {
  return `${path57} changed on disk after this tool call read it. Nothing was written. Read the file again and retry.`;
}
function wholeFileReadKey(args, workspacePath) {
  if (args.toolCallId === "" || args.offset !== void 0 || args.limit !== void 0) {
    return void 0;
  }
  return {
    toolCallId: args.toolCallId,
    resolvedPath: resolvePath(args.path, workspacePath)
  };
}
function readOpenFlags() {
  const flags = import_node_fs32.constants;
  return flags.O_RDONLY | (flags.O_NONBLOCK ?? 0);
}
async function pathExists(path57) {
  try {
    await (0, import_promises46.stat)(path57);
    return true;
  } catch (error3) {
    if (isMissingPathError2(error3)) {
      return false;
    }
    throw error3;
  }
}
function storageKey({
  toolCallId,
  resolvedPath
}) {
  return `${toolCallId}\0${resolvedPath}`;
}
function undefinedIfMissing(error3) {
  if (isMissingPathError2(error3)) {
    return void 0;
  }
  throw error3;
}
function isMissingPathError2(error3) {
  const code = error3.code;
  return code === "ENOENT" || code === "ENOTDIR";
}
var import_node_crypto26, import_node_fs32, import_promises46, MAX_TOOL_CALL_READS, TOOL_CALL_READ_TTL_MS, ABSENT_READ, ToolCallReadStore, ToolCallReadExecutor;
var init_tool_call_reads = __esm({
  "../local-exec/dist/tool-call-reads.js"() {
    "use strict";

    import_node_crypto26 = require("node:crypto");
    import_node_fs32 = require("node:fs");
    import_promises46 = require("node:fs/promises");
    init_dist2();
    init_esm17();
    init_common7();
    init_permissions_service();
    MAX_TOOL_CALL_READS = 1e3;
    TOOL_CALL_READ_TTL_MS = 6e4;
    ABSENT_READ = {
      kind: "absent"
    };
    ToolCallReadStore = class {
      constructor(perf) {
        this.cells = new Map();
        this.takenCells = new WeakMap();
        this.collectedCells = new FinalizationRegistry(key => {
          if (this.cells.get(key)?.deref() === void 0) {
            this.cells.delete(key);
          }
        });
        this.claims = new Map();
        this.nextGeneration = 0;
        this.entries = new LRUCache2({
          max: MAX_TOOL_CALL_READS,
          ttl: TOOL_CALL_READ_TTL_MS,
          ttlResolution: 0,
          perf
        });
      }
      begin(read) {
        const generation = ++this.nextGeneration;
        this.claims.set(storageKey(read), generation);
        return generation;
      }
      record(read, recorded, generation) {
        if (!this.claim(read, generation)) {
          return;
        }
        const key = storageKey(read);
        this.entries.set(key, {
          recorded,
          generation
        });
        this.commitGeneration(key, generation);
      }
      forget(read, generation) {
        if (!this.claim(read, generation)) {
          return;
        }
        const key = storageKey(read);
        this.entries.delete(key);
        this.commitGeneration(key, generation);
      }
      end(read, generation) {
        this.claim(read, generation);
      }
      take(read) {
        const key = storageKey(read);
        const stored = this.entries.get(key);
        if (stored === void 0) {
          return void 0;
        }
        const remainingTtlMs = this.entries.getRemainingTTL(key);
        this.entries.delete(key);
        let cell = this.cells.get(key)?.deref();
        if (cell === void 0) {
          cell = {
            committed: stored.generation
          };
          this.cells.set(key, new WeakRef(cell));
          this.collectedCells.register(cell, key);
        }
        const taken = {
          read,
          recorded: stored.recorded,
          remainingTtlMs,
          generation: stored.generation
        };
        this.takenCells.set(taken, cell);
        return taken;
      }
      restore(taken) {
        const cell = this.takenCells.get(taken);
        if (cell === void 0 || cell.committed !== taken.generation) {
          return;
        }
        const key = storageKey(taken.read);
        if (this.entries.has(key)) {
          return;
        }
        if (!Number.isFinite(taken.remainingTtlMs) || taken.remainingTtlMs <= 0) {
          return;
        }
        this.entries.set(key, {
          recorded: taken.recorded,
          generation: taken.generation
        }, {
          ttl: taken.remainingTtlMs
        });
      }
      commitGeneration(key, generation) {
        const cell = this.cells.get(key)?.deref();
        if (cell !== void 0) {
          cell.committed = generation;
        }
      }
      claim(read, generation) {
        const key = storageKey(read);
        if (this.claims.get(key) !== generation) {
          return false;
        }
        this.claims.delete(key);
        return true;
      }
    };
    ToolCallReadExecutor = class {
      constructor(inner, reads, permissionsService, workspacePath) {
        this.inner = inner;
        this.reads = reads;
        this.permissionsService = permissionsService;
        this.workspacePath = workspacePath;
      }
      async execute(ctx, args, options2) {
        const read = wholeFileReadKey(args, this.workspacePath);
        if (read === void 0) {
          return this.inner.execute(ctx, args, options2);
        }
        const generation = this.reads.begin(read);
        try {
          let blocked;
          try {
            blocked = await shouldBlockFileRead(this.permissionsService, read.resolvedPath);
          } catch {
            return await this.readAndForget(ctx, args, options2, read, generation);
          }
          if (blocked !== false && blocked.type !== "needsApproval") {
            return await this.readAndForget(ctx, args, options2, read, generation);
          }
          if (blocked !== false) {
            const result2 = await this.inner.execute(ctx, args, options2);
            const fingerprint2 = await fingerprintOfApprovedContent(result2, read.resolvedPath);
            this.commit(read, generation, result2, fingerprint2);
            return result2;
          }
          let fingerprint;
          try {
            fingerprint = await fingerprintFile(read.resolvedPath);
          } catch {
            return await this.readAndForget(ctx, args, options2, read, generation);
          }
          const result = await this.inner.execute(ctx, args, options2);
          this.commit(read, generation, result, fingerprint);
          return result;
        } finally {
          this.reads.end(read, generation);
        }
      }
      commit(read, generation, result, fingerprint) {
        if (result.result.case === "fileNotFound") {
          this.reads.record(read, ABSENT_READ, generation);
          return;
        }
        if (fingerprint !== void 0 && result.result.case === "success" && result.result.value.output.case === "content") {
          this.reads.record(read, {
            kind: "fingerprint",
            ...fingerprint
          }, generation);
          return;
        }
        this.reads.forget(read, generation);
      }
      async readAndForget(ctx, args, options2, read, generation) {
        const result = await this.inner.execute(ctx, args, options2);
        this.reads.forget(read, generation);
        return result;
      }
    };
  }
});
var LocalWebFetchAllowlistPrecheckExecutor;
var init_web_fetch_allowlist_precheck2 = __esm({
  "../local-exec/dist/web-fetch-allowlist-precheck.js"() {
    "use strict";

    init_web_fetch_allowlist_precheck_exec_pb();
    LocalWebFetchAllowlistPrecheckExecutor = class {
      constructor(permissionsService) {
        this.permissionsService = permissionsService;
      }
      async execute(ctx, args) {
        const allowlisted = await this.permissionsService.isWebFetchFullyAllowlisted(ctx, {
          url: args.url
        });
        return new WebFetchAllowlistPrecheckResult({
          allowlisted
        });
      }
    };
  }
});
function noFollowWriteFlags() {
  const c = import_node_fs33.constants;
  let flags = c.O_WRONLY | c.O_CREAT;
  if (typeof c.O_NOFOLLOW === "number") {
    flags |= c.O_NOFOLLOW;
  }
  if (typeof c.O_CLOEXEC === "number") {
    flags |= c.O_CLOEXEC;
  }
  return flags;
}
function isNoFollowRefusal(err) {
  const code = err?.code;
  if (code === "ELOOP" || code === "EMLINK") {
    return true;
  }
  if (code === "EPERM" && typeof import_node_fs33.constants.O_NOFOLLOW === "number") {
    return true;
  }
  return false;
}
function toBuffer(data) {
  return Buffer.isBuffer(data) ? data : Buffer.from(data);
}
async function writeFileNoFollow(canonicalPath, data, options2) {
  let fd;
  try {
    fd = await (0, import_promises47.open)(canonicalPath, noFollowWriteFlags(), 438);
  } catch (err) {
    if (isNoFollowRefusal(err)) {
      throw new SymlinkRefusedError(canonicalPath, `Refusing to write through a symlink at ${canonicalPath}`);
    }
    throw err;
  }
  try {
    let resolvedNow;
    try {
      resolvedNow = (0, import_node_fs33.realpathSync)(canonicalPath);
    } catch {
      throw new SymlinkRefusedError(canonicalPath, `Cannot verify canonical path before writing: ${canonicalPath}`);
    }
    if (resolvedNow !== canonicalPath) {
      throw new SymlinkRefusedError(canonicalPath, `Refusing write: ${canonicalPath} now resolves through a symlinked parent to ${resolvedNow}`);
    }
    const stats = await fd.stat();
    if (!stats.isFile()) {
      throw new SymlinkRefusedError(canonicalPath, `Refusing to write to non-regular file at ${canonicalPath}`);
    }
    await fd.truncate(0);
    const buffer = toBuffer(data);
    let offset = 0;
    while (offset < buffer.length) {
      const {
        bytesWritten
      } = await fd.write(buffer, offset, buffer.length - offset, offset);
      if (bytesWritten === 0) {
        break;
      }
      offset += bytesWritten;
    }
    if (options2?.flush) {
      await fd.sync();
    }
  } finally {
    await fd.close();
  }
}
var import_node_fs33, import_promises47, SymlinkRefusedError;
var init_symlink_safe_write = __esm({
  "../local-exec/dist/symlink-safe-write.js"() {
    "use strict";

    import_node_fs33 = require("node:fs");
    import_promises47 = require("node:fs/promises");
    SymlinkRefusedError = class extends Error {
      constructor(path57, message) {
        super(message);
        this.name = "SymlinkRefusedError";
        this.path = path57;
      }
    };
  }
});
function isInvalidFileUrl(path57) {
  if (!path57.startsWith("file://")) {
    return false;
  }
  try {
    (0, import_node_url5.fileURLToPath)(path57);
    return false;
  } catch {
    return true;
  }
}
function staleWriteResult(path57) {
  return new WriteResult({
    result: {
      case: "error",
      value: new WriteError({
        path: path57,
        error: fileChangedAfterReadMessage(path57)
      })
    }
  });
}
function uncachedStaleWriteRefusals(executor, cache2) {
  const cached2 = cache2({
    execute(ctx, args, options2) {
      return executor.execute(ctx, args, options2).then(result => {
        if (isStaleWriteRefusal(result)) {
          throw new StaleWriteRefusal(result);
        }
        return result;
      });
    }
  });
  return {
    async execute(ctx, args, options2) {
      try {
        return await cached2.execute(ctx, args, options2);
      } catch (error3) {
        if (error3 instanceof StaleWriteRefusal) {
          return error3.result;
        }
        throw error3;
      }
    }
  };
}
function isStaleWriteRefusal(result) {
  return result.result.case === "error" && result.result.value.error === fileChangedAfterReadMessage(result.result.value.path);
}
var import_node_constants, import_promises48, import_node_path70, import_node_url5, __addDisposableResource55, __disposeResources55, logger56, watchdog2, LocalWriteExecutor, StaleWriteRefusal;
var init_write4 = __esm({
  "../local-exec/dist/write.js"() {
    "use strict";

    import_node_constants = __toESM(require("node:constants"), 1);
    import_promises48 = require("node:fs/promises");
    import_node_path70 = require("node:path");
    import_node_url5 = require("node:url");
    init_dist();
    init_write_exec_pb();
    init_dist3();
    init_common7();
    init_permissions_path();
    init_symlink_safe_write();
    init_tool_call_reads();
    init_constants6();
    init_internal_paths();
    init_pending_decision_provider();
    init_edit_block_handler();
    __addDisposableResource55 = function (env, value, async) {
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
    __disposeResources55 = (function (SuppressedError2) {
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
    logger56 = createLogger("LocalWriteExecutor");
    watchdog2 = async (ctx, msg, ms2, f2) => {
      const timeout2 = setTimeout(() => {
        logger56.warn(ctx, `[watchdog, LocalWriteExecutor] ${msg} still not completed after ${ms2}ms`);
      }, ms2);
      try {
        return await f2();
      } finally {
        clearTimeout(timeout2);
      }
    };
    LocalWriteExecutor = class {
      constructor(fileChangeTracker, permissionsService, pendingDecisionProvider, {
        workspacePaths,
        workspacePath,
        worktreeMainPath,
        onWriteForAiTracking,
        writeFileMutationGuard,
        toolCallReads
      }) {
        this.fileChangeTracker = fileChangeTracker;
        this.permissionsService = permissionsService;
        this.pendingDecisionProvider = pendingDecisionProvider;
        this.workspacePaths = workspacePaths;
        this.workspacePath = workspacePath;
        this.worktreeMainPath = worktreeMainPath;
        this.onWriteForAiTracking = onWriteForAiTracking;
        this.writeFileMutationGuard = writeFileMutationGuard;
        this.toolCallReads = toolCallReads;
      }
      async execute(parentCtx, args) {
        if (isInvalidFileUrl(args.path)) {
          return new WriteResult({
            result: {
              case: "error",
              value: new WriteError({
                path: args.path,
                error: `${args.path} is not a valid file URL. Use an absolute path instead.`
              })
            }
          });
        }
        const resolvedPath = resolvePath(args.path, this.workspacePath);
        const reads = this.toolCallReads;
        const taken = reads !== void 0 && args.toolCallId !== "" ? reads.take({
          toolCallId: args.toolCallId,
          resolvedPath
        }) : void 0;
        const delivery = {
          writeStarted: false
        };
        const restore = () => {
          if (taken !== void 0 && !delivery.writeStarted) {
            reads?.restore(taken);
          }
        };
        try {
          const result = await this.executeWithRecord(parentCtx, args, resolvedPath, taken?.recorded, delivery);
          if (isStaleWriteRefusal(result)) {
            restore();
          }
          return result;
        } catch (error3) {
          restore();
          throw error3;
        }
      }
      async executeWithRecord(parentCtx, args, resolvedPath, recorded, delivery) {
        const env_1 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const span = __addDisposableResource55(env_1, createSpan(parentCtx.withName("LocalWriteExecutor.execute")), false);
          const ctx = span.ctx;
          const path57 = args.path;
          const fileText = args.fileText;
          const fileBytes = args.fileBytes.length > 0 ? args.fileBytes : void 0;
          const shouldSkipAgentTracking = isCursorProjectsInternalPath(resolvedPath, ["assets", "agent-tools", "swarm-agents"]);
          if (shouldBlockWorktreePath({
            targetPath: resolvedPath,
            workspacePaths: this.workspacePaths,
            mainWorktreePath: this.worktreeMainPath
          })) {
            return new WriteResult({
              result: {
                case: "error",
                value: new WriteError({
                  path: resolvedPath,
                  error: WORKTREE_GUARD_ERROR
                })
              }
            });
          }
          let beforeContent;
          let existingFileTooLarge = false;
          try {
            const stats = await (0, import_promises48.stat)(resolvedPath);
            if (stats.size <= MAX_OFS_FILE_SIZE) {
              beforeContent = await watchdog2(ctx, "readText before write", 3e3, () => readText(resolvedPath, args.encodingHint));
            } else {
              existingFileTooLarge = true;
            }
          } catch {}
          const permResolved = await resolvePermissionsPath(resolvedPath);
          const writeTargetPath = permResolved.resolvedPath;
          const requestedLeafName = resolvedPath.split(import_node_path70.sep).pop()?.toLowerCase() ?? "";
          const cursorIgnoreNameBlock = requestedLeafName === ".cursorignore" ? {
            type: "permissionsConfig"
          } : void 0;
          const shouldBlock = cursorIgnoreNameBlock ?? (await watchdog2(ctx, "permissionsService.shouldBlockWrite", 3e3, () => this.permissionsService.shouldBlockWrite(ctx, writeTargetPath, fileText)));
          if (shouldBlock) {
            const blockResult = await watchdog2(ctx, "handleBlockReason", 3e3, () => handleBlockReason(shouldBlock, {
              onNeedsApproval: async (approvalReason, approvalDetails) => {
                const isNewFile = approvalDetails?.type === "fileEdit" ? approvalDetails.isNewFile : true;
                const diffString = approvalDetails?.type === "fileEdit" ? approvalDetails.diffString : fileText;
                const blockReason = approvalDetails?.type === "fileEdit" ? approvalDetails.blockReason : void 0;
                if (await fileChangedSinceRead(recorded, writeTargetPath)) {
                  return staleWriteResult(resolvedPath);
                }
                const result = await this.pendingDecisionProvider.requestApproval({
                  type: OperationType.Write,
                  details: {
                    path: resolvedPath,
                    reason: approvalReason,
                    isNewFile,
                    diffString,
                    before: beforeContent,
                    after: fileText,
                    blockReason
                  },
                  toolCallId: args.toolCallId
                });
                if (!result.approved) {
                  return new WriteResult({
                    result: {
                      case: "rejected",
                      value: new WriteRejected({
                        path: resolvedPath,
                        reason: result.reason || ""
                      })
                    }
                  });
                }
                return null;
              },
              onUserRejected: reason => new WriteResult({
                result: {
                  case: "rejected",
                  value: new WriteRejected({
                    path: resolvedPath,
                    reason: reason || ""
                  })
                }
              }),
              onPermissionDenied: (errorMessage4, metadata) => new WriteResult({
                result: {
                  case: "permissionDenied",
                  value: new WritePermissionDenied({
                    path: resolvedPath,
                    error: errorMessage4,
                    isReadonly: metadata?.isReadonly ?? false
                  })
                }
              })
            }));
            if (blockResult !== null) {
              return blockResult;
            }
          }
          const dir = (0, import_node_path70.dirname)(writeTargetPath);
          if (await directoryRemovedSinceRead(recorded, dir)) {
            return staleWriteResult(resolvedPath);
          }
          try {
            await watchdog2(ctx, "mkdir", 3e3, () => (0, import_promises48.mkdir)(dir, {
              recursive: true
            }));
          } catch (error3) {
            const errorCode3 = error3.code;
            if (errorCode3 === "EACCES" || errorCode3 === "EPERM") {
              return new WriteResult({
                result: {
                  case: "permissionDenied",
                  value: new WritePermissionDenied({
                    path: resolvedPath,
                    directory: dir,
                    operation: "create_directory",
                    error: "Permission denied"
                  })
                }
              });
            }
            return new WriteResult({
              result: {
                case: "error",
                value: new WriteError({
                  path: resolvedPath,
                  error: error3.message
                })
              }
            });
          }
          let buffer;
          let lines2;
          if (fileBytes !== void 0) {
            buffer = fileBytes;
            lines2 = 0;
          } else {
            const textResult = await watchdog2(ctx, "getBufferForWrite", 3e3, () => getBufferForWrite(resolvedPath, fileText, this.workspacePath, args.encodingHint));
            buffer = textResult.buffer;
            lines2 = textResult.lines;
          }
          const write2 = () => watchdog2(ctx, "writeFile", 3e3, async () => {
            if (await fileChangedSinceRead(recorded, writeTargetPath)) {
              throw new Error(fileChangedAfterReadMessage(resolvedPath));
            }
            delivery.writeStarted = true;
            await writeFileNoFollow(writeTargetPath, buffer, {
              flush: true
            });
            let dirHandle;
            try {
              dirHandle = await (0, import_promises48.open)((0, import_node_path70.dirname)(writeTargetPath), import_node_constants.default.O_RDONLY);
              await dirHandle.sync();
            } catch {} finally {
              await dirHandle?.close();
            }
          });
          let writeFailure;
          let writeFailed = false;
          const guardedWrite = async () => {
            try {
              await write2();
            } catch (error3) {
              writeFailure = error3;
              writeFailed = true;
              throw error3;
            }
          };
          try {
            if (this.writeFileMutationGuard === void 0) {
              await write2();
            } else {
              await this.writeFileMutationGuard.runExclusive(writeTargetPath, guardedWrite);
            }
          } catch (error3) {
            if (this.writeFileMutationGuard !== void 0 && (!writeFailed || error3 !== writeFailure)) {
              return new WriteResult({
                result: {
                  case: "error",
                  value: new WriteError({
                    path: resolvedPath,
                    error: error3 instanceof Error ? error3.message : String(error3)
                  })
                }
              });
            }
            if (error3 instanceof SymlinkRefusedError) {
              return new WriteResult({
                result: {
                  case: "permissionDenied",
                  value: new WritePermissionDenied({
                    path: resolvedPath,
                    directory: "",
                    operation: "create_file",
                    error: error3.message
                  })
                }
              });
            }
            const errorCode3 = error3.code;
            if (errorCode3 === "EACCES" || errorCode3 === "EPERM") {
              return new WriteResult({
                result: {
                  case: "permissionDenied",
                  value: new WritePermissionDenied({
                    path: resolvedPath,
                    directory: "",
                    operation: "create_file",
                    error: "Permission denied"
                  })
                }
              });
            }
            if (error3.code === "ENOSPC") {
              return new WriteResult({
                result: {
                  case: "noSpace",
                  value: new WriteNoSpace({
                    path: resolvedPath
                  })
                }
              });
            }
            if (errorCode3 === "EDQUOT") {
              return new WriteResult({
                result: {
                  case: "error",
                  value: new WriteError({
                    path: resolvedPath,
                    error: "Agent-store quota exceeded: this write was rejected because the storage quota is full. Nothing was written; your local copy is intact. Delete or truncate files to free space (including resolved *.conflict* files), then retry. Do not retry the same write without freeing space first."
                  })
                }
              });
            }
            return new WriteResult({
              result: {
                case: "error",
                value: new WriteError({
                  path: resolvedPath,
                  error: error3.message
                })
              }
            });
          }
          if (this.fileChangeTracker && fileBytes === void 0 && !shouldSkipAgentTracking && !existingFileTooLarge) {
            const metadata = args.toolCallId ? {
              toolCallId: args.toolCallId
            } : void 0;
            await this.fileChangeTracker.trackChange(resolvedPath, beforeContent, fileText, metadata);
          }
          if (this.onWriteForAiTracking && fileBytes === void 0 && !shouldSkipAgentTracking) {
            const metadata = args.toolCallId ? {
              toolCallId: args.toolCallId
            } : {};
            try {
              await this.onWriteForAiTracking({
                path: resolvedPath,
                beforeContent,
                afterContent: fileText,
                metadata
              });
            } catch (err) {
              logger56.warn(ctx, "onWriteForAiTracking failed (write succeeded)", {
                path: resolvedPath,
                error: err instanceof Error ? err.message : String(err)
              });
            }
          }
          const bytes = buffer.byteLength;
          let fileContentAfterWrite;
          if (args.returnFileContentAfterWrite) {
            try {
              fileContentAfterWrite = await watchdog2(ctx, "readText after write", 3e3, () => readText(resolvedPath, args.encodingHint));
            } catch {}
          }
          return new WriteResult({
            result: {
              case: "success",
              value: new WriteSuccess({
                path: resolvedPath,
                linesCreated: lines2,
                fileSize: bytes,
                ...(fileContentAfterWrite !== void 0 && {
                  fileContentAfterWrite
                })
              })
            }
          });
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources55(env_1);
        }
      }
    };
    StaleWriteRefusal = class extends Error {
      constructor(result) {
        super("stale write refusal");
        this.result = result;
        this.name = "StaleWriteRefusal";
      }
    };
  }
});
var import_node_os23, import_node_path71, logger57, LocalResourceProvider;