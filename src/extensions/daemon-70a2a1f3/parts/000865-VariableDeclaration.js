var init_mac_executor_actions = __esm({
  "../local-exec/dist/computer-use/mac-executor-actions.js"() {
    "use strict";

    init_dist();
    init_computer_use_tool_pb();
    init_mac_rpc_client();
    init_mac_screenshot_codec();
    MacComputerUseActionRunner = class _MacComputerUseActionRunner {
      constructor({
        ctx,
        actions,
        sidecar
      }) {
        this.startTime = Date.now();
        this.geometryPrimed = false;
        this.actionCount = 0;
        this.hasCompletedActuation = false;
        this.staleAfterWait = false;
        this.ctx = ctx;
        this.actions = actions;
        this.sidecar = sidecar;
      }
      async execute() {
        const needsControl = this.actions.some(action => _MacComputerUseActionRunner.isInputAction(action.action.case));
        try {
          this.throwIfAborted();
          if (needsControl) {
            await this.sidecar.startControl(this.ctx);
          }
          for (const action of this.actions) {
            this.throwIfAborted();
            const a = action.action;
            if (a.case === void 0) {
              throw new Error("Computer use action case is undefined");
            }
            this.actionCount += 1;
            switch (a.case) {
              case "screenshot":
                {
                  await this.captureScreen();
                  break;
                }
              case "click":
                {
                  if (a.value.coordinate !== void 0) {
                    await this.ensureGeometryCached();
                  }
                  this.recordActuation(await this.sidecar.click(this.ctx, {
                    coordinate: a.value.coordinate,
                    button: _MacComputerUseActionRunner.mouseButtonName(a.value.button),
                    count: a.value.count > 0 ? a.value.count : 1,
                    modifierKeys: a.value.modifierKeys
                  }), a.value.coordinate);
                  break;
                }
              case "scroll":
                {
                  if (a.value.coordinate !== void 0) {
                    await this.ensureGeometryCached();
                  }
                  this.recordActuation(await this.sidecar.scroll(this.ctx, {
                    coordinate: a.value.coordinate,
                    direction: _MacComputerUseActionRunner.scrollDirectionName(a.value.direction),
                    amount: a.value.amount > 0 ? a.value.amount : 3,
                    modifierKeys: a.value.modifierKeys
                  }), a.value.coordinate);
                  break;
                }
              case "mouseMove":
                {
                  if (a.value.coordinate === void 0) {
                    throw new Error("MouseMoveAction requires coordinate");
                  }
                  await this.ensureGeometryCached();
                  this.recordActuation(await this.sidecar.move(this.ctx, {
                    x: a.value.coordinate.x,
                    y: a.value.coordinate.y
                  }), a.value.coordinate);
                  break;
                }
              case "mouseDown":
                {
                  this.recordActuation(await this.sidecar.mouseButton(this.ctx, {
                    button: _MacComputerUseActionRunner.mouseButtonName(a.value.button),
                    action: "down"
                  }));
                  break;
                }
              case "mouseUp":
                {
                  this.recordActuation(await this.sidecar.mouseButton(this.ctx, {
                    button: _MacComputerUseActionRunner.mouseButtonName(a.value.button),
                    action: "up"
                  }));
                  break;
                }
              case "drag":
                {
                  const path57 = a.value.path.map(point => ({
                    x: point.x,
                    y: point.y
                  }));
                  await this.ensureGeometryCached();
                  this.recordActuation(await this.sidecar.drag(this.ctx, {
                    button: _MacComputerUseActionRunner.mouseButtonName(a.value.button),
                    path: path57,
                    modifierKeys: a.value.modifierKeys
                  }), path57.at(-1));
                  break;
                }
              case "type":
                {
                  this.recordActuation(await this.sidecar.typeText(this.ctx, a.value.text));
                  break;
                }
              case "key":
                {
                  if (a.value.stroke === KeyStroke.DOWN || a.value.stroke === KeyStroke.UP) {
                    throw new Error("Held keys (KeyAction.stroke DOWN/UP) are not supported by the macOS computer-use sidecar; use hold_duration_ms");
                  }
                  this.recordActuation(await this.sidecar.pressKey(this.ctx, {
                    key: a.value.key,
                    holdDurationMs: a.value.holdDurationMs
                  }));
                  break;
                }
              case "wait":
                {
                  await this.delay(Math.max(0, a.value.durationMs));
                  this.staleAfterWait = true;
                  break;
                }
              case "cursorPosition":
                {
                  await this.captureScreen();
                  break;
                }
              default:
                {
                  const _exhaustive = a;
                  throw new Error(`Unknown computer use action: ${JSON.stringify(_exhaustive)}`);
                }
            }
          }
          this.throwIfAborted();
          if (this.screenshot === void 0 || this.staleAfterWait) {
            await this.captureScreen();
          }
          this.throwIfAborted();
          const screenshots = await this.normalizeRetainedScreenshots();
          if (screenshots.screenshotFailed && !this.hasCompletedActuation) {
            return this.screenshotUnavailableResult(screenshots.failureReason);
          }
          this.throwIfAborted();
          return new ComputerUseResult({
            result: {
              case: "success",
              value: new ComputerUseSuccess({
                actionCount: this.actionCount,
                durationMs: Date.now() - this.startTime,
                screenshot: screenshots.screenshot,
                cursorPosition: this.cursor,
                log: screenshots.screenshotFailed ? "Screenshot unavailable" : void 0
              })
            }
          });
        } catch (error3) {
          if (this.ctx.signal.aborted) {
            return this.abortedResult();
          }
          return this.errorResult(error3);
        } finally {
          if (needsControl) {
            await this.sidecar.releaseControl(this.ctx);
          }
        }
      }
      static isInputAction(actionCase) {
        switch (actionCase) {
          case "click":
          case "scroll":
          case "mouseMove":
          case "mouseDown":
          case "mouseUp":
          case "drag":
          case "type":
          case "key":
            return true;
          default:
            return false;
        }
      }
      async captureScreen() {
        const result = await this.sidecar.screenshot(this.ctx);
        this.screenshot = result.screenshot;
        this.cursor = _MacComputerUseActionRunner.cursorFromResult(result) ?? this.cursor;
        this.geometryPrimed = true;
        this.staleAfterWait = false;
      }
      async ensureGeometryCached() {
        if (this.geometryPrimed) {
          return;
        }
        await this.captureScreen();
      }
      recordActuation(result, coordinate) {
        this.screenshot = result.screenshot;
        this.hasCompletedActuation = true;
        this.staleAfterWait = false;
        if (result.screenshot !== void 0) {
          this.geometryPrimed = true;
        }
        this.cursor = _MacComputerUseActionRunner.cursorFromResult(result) ?? _MacComputerUseActionRunner.coordinateFromPoint(coordinate) ?? this.cursor;
      }
      async errorResult(error3) {
        _MacComputerUseActionRunner.logger.error(this.ctx, "local-cua execute failed", void 0, {
          error: redactMacComputerUseError(error3)
        });
        let errorShot;
        if (!isMacComputerUseCaptureBlocked(error3)) {
          try {
            const result = await this.sidecar.screenshot(this.ctx);
            errorShot = (await this.normalizeScreenshot(result.screenshot, "error")).data;
          } catch (screenshotError) {
            _MacComputerUseActionRunner.logger.warn(this.ctx, "local-cua error screenshot capture failed", {
              error: redactMacComputerUseError(screenshotError)
            });
          }
        }
        const guidance = userFacingMacComputerUseError(error3);
        return new ComputerUseResult({
          result: {
            case: "error",
            value: new ComputerUseError({
              error: guidance === void 0 ? "Computer use failed" : `Computer use failed: ${guidance}`,
              actionCount: this.actionCount,
              durationMs: Date.now() - this.startTime,
              screenshot: errorShot
            })
          }
        });
      }
      screenshotUnavailableResult(reason) {
        return new ComputerUseResult({
          result: {
            case: "error",
            value: new ComputerUseError({
              error: "Screenshot unavailable",
              actionCount: this.actionCount,
              durationMs: Date.now() - this.startTime,
              log: reason
            })
          }
        });
      }
      abortedResult() {
        return new ComputerUseResult({
          result: {
            case: "error",
            value: new ComputerUseError({
              error: "Computer use aborted",
              actionCount: this.actionCount,
              durationMs: Date.now() - this.startTime
            })
          }
        });
      }
      static mouseButtonName(button) {
        return _MacComputerUseActionRunner.mouseButtonNames[button] ?? "left";
      }
      static scrollDirectionName(direction) {
        return _MacComputerUseActionRunner.scrollDirectionNames[direction] ?? "down";
      }
      async normalizeRetainedScreenshots() {
        const screenshot = await this.normalizeScreenshot(this.screenshot, "post-action");
        return {
          screenshot: screenshot.data,
          screenshotFailed: this.screenshot === void 0 || screenshot.failed,
          failureReason: this.screenshot === void 0 ? "sidecar returned no image" : screenshot.reason
        };
      }
      async normalizeScreenshot(image2, frame) {
        if (image2 === void 0) {
          return {
            failed: false
          };
        }
        try {
          return {
            data: await MacScreenshotCodec.normalize(image2),
            failed: false
          };
        } catch (error3) {
          const reason = redactMacComputerUseError(error3);
          _MacComputerUseActionRunner.logger.error(this.ctx, "local-cua screenshot conversion failed", void 0, {
            frame,
            error: reason
          });
          if (image2.mimeType === "image/png" && image2.data.length > 0) {
            return {
              data: image2.data,
              failed: false
            };
          }
          return {
            failed: true,
            reason
          };
        }
      }
      static coordinateFromPoint(point) {
        if (point === void 0 || !Number.isFinite(point.x) || !Number.isFinite(point.y)) {
          return void 0;
        }
        return new Coordinate({
          x: Math.round(point.x),
          y: Math.round(point.y)
        });
      }
      static cursorFromResult(result) {
        const structured = result.structuredContent;
        if (typeof structured !== "object" || structured === null || !("cursor" in structured)) {
          return void 0;
        }
        const cursor = structured.cursor;
        if (typeof cursor === "object" && cursor !== null && "x" in cursor && "y" in cursor && typeof cursor.x === "number" && typeof cursor.y === "number" && Number.isFinite(cursor.x) && Number.isFinite(cursor.y)) {
          return new Coordinate({
            x: Math.round(cursor.x),
            y: Math.round(cursor.y)
          });
        }
        return void 0;
      }
      throwIfAborted() {
        if (this.ctx.signal.aborted) {
          throw this.ctx.signal.reason ?? new Error("Computer use aborted");
        }
      }
      delay(durationMs2) {
        this.throwIfAborted();
        return new Promise((resolve31, reject2) => {
          const onAbort = () => {
            clearTimeout(timeout2);
            reject2(this.ctx.signal.reason ?? new Error("Computer use aborted"));
          };
          const timeout2 = setTimeout(() => {
            this.ctx.signal.removeEventListener("abort", onAbort);
            resolve31();
          }, durationMs2);
          this.ctx.signal.addEventListener("abort", onAbort, {
            once: true
          });
          if (this.ctx.signal.aborted) {
            onAbort();
          }
        });
      }
    };
    MacComputerUseActionRunner.logger = createLogger("local-cua:actions");
    MacComputerUseActionRunner.mouseButtonNames = {
      [MouseButton.UNSPECIFIED]: "left",
      [MouseButton.LEFT]: "left",
      [MouseButton.RIGHT]: "right",
      [MouseButton.MIDDLE]: "middle",
      [MouseButton.BACK]: "left",
      [MouseButton.FORWARD]: "left"
    };
    MacComputerUseActionRunner.scrollDirectionNames = {
      [ScrollDirection.UNSPECIFIED]: "down",
      [ScrollDirection.UP]: "up",
      [ScrollDirection.DOWN]: "down",
      [ScrollDirection.LEFT]: "left",
      [ScrollDirection.RIGHT]: "right"
    };
  }
});
var init_mac_remote_executor = __esm({
  "../local-exec/dist/computer-use/mac-remote-executor.js"() {
    "use strict";

    init_mac_executor_actions();
    init_mac_rpc_client();
  }
});
var init_sidecar_release_pin = __esm({
  "../local-exec/dist/computer-use/sidecar-release-pin.js"() {
    "use strict";
  }
});
var import_node_path50, INNER_BINARY_REL;
var init_mac_sidecar_install = __esm({
  "../local-exec/dist/computer-use/mac-sidecar-install.js"() {
    "use strict";

    import_node_path50 = __toESM(require("node:path"), 1);
    init_mac_rpc_client();
    init_sidecar_release_pin();
    INNER_BINARY_REL = import_node_path50.default.join("Contents", "MacOS", "CUCursorService");
  }
});
var init_computer_use5 = __esm({
  "../local-exec/dist/computer-use/index.js"() {
    "use strict";

    init_computer_use4();
    init_desktop_lease();
    init_display();
    init_input_event_logger();
    init_lazy_computer_use();
    init_mac_remote_executor();
    init_mac_rpc_client();
    init_mac_sidecar_install();
    init_scaling();
    init_shell3();
    init_sidecar_release_pin();
    init_types12();
    init_x11_driver_client();
    init_x11_driver_executor();
    init_x11_executor();
  }
});
var OperationType;
var init_pending_decision_provider = __esm({
  "../local-exec/dist/pending-decision-provider.js"() {
    "use strict";

    (function (OperationType2) {
      OperationType2["Write"] = "write";
      OperationType2["Read"] = "read";
      OperationType2["Shell"] = "shell";
      OperationType2["Delete"] = "delete";
      OperationType2["Mcp"] = "mcp";
    })(OperationType || (OperationType = {}));
  }
});
var import_promises25, __addDisposableResource30, __disposeResources30, LocalDeleteExecutor;
var init_delete3 = __esm({
  "../local-exec/dist/delete.js"() {
    "use strict";

    import_promises25 = require("node:fs/promises");
    init_dist();
    init_delete_exec_pb();
    init_dist3();
    init_common7();
    init_constants6();
    init_pending_decision_provider();
    init_edit_block_handler();
    __addDisposableResource30 = function (env, value, async) {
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
    __disposeResources30 = (function (SuppressedError2) {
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
    LocalDeleteExecutor = class {
      constructor(pendingDecisionProvider, fileChangeTracker, permissionsService, workspacePath, onDeleteForAiTracking) {
        this.pendingDecisionProvider = pendingDecisionProvider;
        this.fileChangeTracker = fileChangeTracker;
        this.permissionsService = permissionsService;
        this.workspacePath = workspacePath;
        this.onDeleteForAiTracking = onDeleteForAiTracking;
      }
      async execute(ctx, args) {
        const env_1 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const _span = __addDisposableResource30(env_1, createSpan(ctx.withName("LocalDeleteExecutor.execute")), false);
          const path57 = args.path;
          if (path57.trim() === "") {
            return new DeleteResult({
              result: {
                case: "error",
                value: new DeleteError({
                  path: path57,
                  error: BLANK_PATH_ERROR
                })
              }
            });
          }
          const resolvedPath = resolvePath(path57, this.workspacePath);
          const shouldBlock = await this.permissionsService.shouldBlockWrite(ctx, resolvedPath, "");
          if (shouldBlock) {
            const blockResult = await handleBlockReason(shouldBlock, {
              onNeedsApproval: async (_approvalReason, _approvalDetails) => {
                return null;
              },
              onUserRejected: reason => new DeleteResult({
                result: {
                  case: "rejected",
                  value: new DeleteRejected({
                    path: resolvedPath,
                    reason: reason || ""
                  })
                }
              }),
              onPermissionDenied: (errorMessage4, metadata) => new DeleteResult({
                result: {
                  case: "permissionDenied",
                  value: new DeletePermissionDenied({
                    path: resolvedPath,
                    clientVisibleError: errorMessage4,
                    isReadonly: metadata?.isReadonly ?? false
                  })
                }
              })
            });
            if (blockResult !== null) {
              return blockResult;
            }
          }
          const approvalResult = await this.pendingDecisionProvider.requestApproval({
            type: OperationType.Delete,
            details: {
              path: resolvedPath
            },
            toolCallId: args.toolCallId
          });
          if (!approvalResult.approved) {
            return new DeleteResult({
              result: {
                case: "rejected",
                value: new DeleteRejected({
                  path: resolvedPath,
                  reason: approvalResult.reason || ""
                })
              }
            });
          }
          let stats;
          try {
            stats = await (0, import_promises25.stat)(resolvedPath);
          } catch (error3) {
            if (error3.code === "ENOENT") {
              return new DeleteResult({
                result: {
                  case: "fileNotFound",
                  value: new DeleteFileNotFound({
                    path: resolvedPath
                  })
                }
              });
            }
            return new DeleteResult({
              result: {
                case: "error",
                value: new DeleteError({
                  path: resolvedPath,
                  error: error3.message
                })
              }
            });
          }
          if (!stats.isFile()) {
            const actualType = stats.isDirectory() ? "directory" : "other";
            return new DeleteResult({
              result: {
                case: "notFile",
                value: new DeleteNotFile({
                  path: resolvedPath,
                  actualType
                })
              }
            });
          }
          const fileSize = stats.size;
          let fileContent;
          if (fileSize <= MAX_OFS_FILE_SIZE) {
            try {
              fileContent = await readText(resolvedPath);
            } catch {}
          }
          const prevContent = fileContent ?? "";
          const current = await (0, import_promises25.stat)(resolvedPath).catch(() => void 0);
          if (current?.dev !== stats.dev || current.ino !== stats.ino) {
            return new DeleteResult({
              result: {
                case: "error",
                value: new DeleteError({
                  path: resolvedPath,
                  error: "File changed while deleting; nothing was removed"
                })
              }
            });
          }
          try {
            await (0, import_promises25.unlink)(resolvedPath);
          } catch (error3) {
            if (error3.code === "EACCES") {
              return new DeleteResult({
                result: {
                  case: "permissionDenied",
                  value: new DeletePermissionDenied({
                    path: resolvedPath,
                    clientVisibleError: "Permission denied"
                  })
                }
              });
            }
            if (error3.code === "EBUSY") {
              return new DeleteResult({
                result: {
                  case: "fileBusy",
                  value: new DeleteFileBusy({
                    path: resolvedPath
                  })
                }
              });
            }
            return new DeleteResult({
              result: {
                case: "error",
                value: new DeleteError({
                  path: resolvedPath,
                  error: error3.message
                })
              }
            });
          }
          if (this.fileChangeTracker && fileContent !== void 0) {
            const metadata = args.toolCallId ? {
              toolCallId: args.toolCallId
            } : void 0;
            await this.fileChangeTracker.trackChange(resolvedPath, fileContent, void 0, metadata);
          }
          if (this.onDeleteForAiTracking) {
            void this.onDeleteForAiTracking({
              path: resolvedPath
            }).catch(() => {});
          }
          return new DeleteResult({
            result: {
              case: "success",
              value: new DeleteSuccess({
                path: resolvedPath,
                deletedFile: resolvedPath,
                fileSize: BigInt(fileSize),
                prevContent
              })
            }
          });
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources30(env_1);
        }
      }
    };
  }
});
var init_extra_tools_mcp_lease = __esm({
  "../local-exec/dist/extra-tools-mcp-lease.js"() {
    "use strict";

    init_dist8();
  }
});
var __addDisposableResource31, __disposeResources31, LocalFetchExecutor;
var init_fetch3 = __esm({
  "../local-exec/dist/fetch.js"() {
    "use strict";

    init_dist();
    init_fetch_exec_pb();
    __addDisposableResource31 = function (env, value, async) {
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
    __disposeResources31 = (function (SuppressedError2) {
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
    LocalFetchExecutor = class {
      async execute(ctx, args) {
        const env_1 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const _span = __addDisposableResource31(env_1, createSpan(ctx.withName("LocalFetchExecutor.execute")), false);
          const url2 = args.url;
          try {
            const response = await fetch(url2);
            const content = await response.text();
            const contentType = response.headers.get("content-type") || "text/plain";
            return new FetchResult({
              result: {
                case: "success",
                value: new FetchSuccess({
                  url: url2,
                  content,
                  statusCode: response.status,
                  contentType
                })
              }
            });
          } catch (error3) {
            return new FetchResult({
              result: {
                case: "error",
                value: new FetchError({
                  url: url2,
                  error: error3.message
                })
              }
            });
          }
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources31(env_1);
        }
      }
    };
  }
});
var import_promises26, FileChangeTracker;
var init_file_change_tracker = __esm({
  "../local-exec/dist/file-change-tracker.js"() {
    "use strict";

    import_promises26 = require("node:fs/promises");
    init_dist3();
    FileChangeTracker = class {
      constructor(workspacePath) {
        this.workspacePath = workspacePath;
        this.changes = new Map();
        this.listeners = new Set();
      }
      subscribe(listener) {
        this.listeners.add(listener);
        return () => {
          this.listeners.delete(listener);
        };
      }
      notify(change) {
        for (const listener of this.listeners) {
          listener(change);
        }
      }
      async trackChange(path57, before, after, metadata) {
        const existingChange = this.changes.get(path57);
        if (existingChange) {
          const originalBefore = existingChange.before;
          const mergedMetadata = metadata || existingChange.metadata;
          if (originalBefore === after || originalBefore === void 0 && after === void 0) {
            this.changes.delete(path57);
            this.notify();
          } else {
            const change = {
              path: path57,
              before: originalBefore,
              after,
              metadata: mergedMetadata
            };
            this.changes.set(path57, change);
            this.notify(change);
          }
        } else {
          const change = {
            path: path57,
            before,
            after,
            metadata
          };
          this.changes.set(path57, change);
          this.notify(change);
        }
      }
      getChanges() {
        return Array.from(this.changes.values());
      }
      getChange(path57) {
        return this.changes.get(path57);
      }
      hasChange(path57) {
        return this.changes.has(path57);
      }
      accept(path57) {
        const change = this.changes.get(path57);
        this.changes.delete(path57);
        this.notify(change);
      }
      acceptAll() {
        this.changes.clear();
        this.notify();
      }
      async reject(path57) {
        const change = this.changes.get(path57);
        if (!change) {
          return;
        }
        try {
          if (change.before === void 0 && change.after !== void 0) {
            await (0, import_promises26.unlink)(path57);
          } else if (change.before !== void 0 && change.after === void 0) {
            await writeText(path57, change.before, this.workspacePath);
          } else if (change.before !== void 0 && change.after !== void 0) {
            await writeText(path57, change.before, this.workspacePath);
          }
        } catch {} finally {
          this.changes.delete(path57);
          this.notify(change);
        }
      }
      async rejectAll() {
        const paths = Array.from(this.changes.keys());
        await Promise.all(paths.map(path57 => this.reject(path57)));
      }
      clear() {
        const change = this.changes.values().next().value;
        this.changes.clear();
        this.notify(change);
      }
      get size() {
        return this.changes.size;
      }
      dispose() {
        this.changes.clear();
        this.listeners.clear();
      }
    };
  }
});
var parseDiff, fileNameDiffRegex, gitFileHeaderRegex, parseFiles, qoutedFileNameRegex, parseOldOrNewFile, leftTrimChars, timeStampRegex, removeTimeStamp, formTrimmingString, makeString;