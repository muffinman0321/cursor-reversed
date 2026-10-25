var import_node_child_process11, import_node_crypto17, import_node_fs26, import_promises24, import_node_net, os9, path23, MacComputerUseRPCError, MacComputerUseRPCClient;
var init_mac_rpc_client = __esm({
  "../local-exec/dist/computer-use/mac-rpc-client.js"() {
    "use strict";

    import_node_child_process11 = require("node:child_process");
    import_node_crypto17 = require("node:crypto");
    import_node_fs26 = require("node:fs");
    import_promises24 = require("node:fs/promises");
    import_node_net = require("node:net");
    os9 = __toESM(require("node:os"), 1);
    path23 = __toESM(require("node:path"), 1);
    init_dist();
    init_dist3();
    init_mac_rpc_protocol();
    MacComputerUseRPCError = class extends Error {
      constructor(message, options2) {
        super(message);
        this.name = "MacComputerUseRPCError";
        this.code = options2?.code;
        this.userFacing = options2?.userFacing === true;
        this.tool = options2?.tool;
      }
    };
    MacComputerUseRPCClient = class _MacComputerUseRPCClient {
      constructor(mode) {
        this.mode = mode;
      }
      static isInstalled() {
        if ((0, import_node_fs26.existsSync)(_MacComputerUseRPCClient.serviceExecutablePath())) {
          return true;
        }
        return (0, import_node_fs26.existsSync)(_MacComputerUseRPCClient.serviceStatePath());
      }
      screenshot(ctx) {
        return this.callTool(ctx, "computer_use_screenshot", {});
      }
      click(ctx, click) {
        return this.callTool(ctx, "computer_use_click", {
          method: "coordinate",
          ...(click.coordinate !== void 0 && {
            x: click.coordinate.x,
            y: click.coordinate.y
          }),
          button: click.button,
          count: click.count,
          modifier_keys: click.modifierKeys
        });
      }
      scroll(ctx, scroll) {
        return this.callTool(ctx, "computer_use_scroll", {
          x: scroll.coordinate?.x,
          y: scroll.coordinate?.y,
          direction: scroll.direction,
          amount: scroll.amount,
          modifier_keys: scroll.modifierKeys
        });
      }
      move(ctx, coordinate) {
        return this.callTool(ctx, "computer_use_mouse_move", {
          x: coordinate.x,
          y: coordinate.y
        });
      }
      mouseButton(ctx, action) {
        return this.callTool(ctx, "computer_use_mouse_button", {
          button: action.button,
          action: action.action
        });
      }
      drag(ctx, drag) {
        return this.callTool(ctx, "computer_use_drag", {
          button: drag.button,
          path: drag.path,
          modifier_keys: drag.modifierKeys
        });
      }
      typeText(ctx, text4) {
        return this.callTool(ctx, "computer_use_typing", {
          value: text4
        });
      }
      pressKey(ctx, key) {
        return this.callTool(ctx, "computer_use_press_key", {
          key: key.key,
          hold_duration_ms: key.holdDurationMs
        });
      }
      checkPermissions(ctx) {
        return this.callTool(ctx, "computer_use_check_permissions", {});
      }
      async startControl(ctx) {
        if (this.mode !== "remote" || this.activeSessionId !== void 0) {
          return;
        }
        _MacComputerUseRPCClient.throwIfAborted(ctx.signal);
        const requestID = (0, import_node_crypto17.randomUUID)();
        const response = await this.sendWithRelaunchRetry(ctx, () => ({
          id: _MacComputerUseRPCClient.requestID,
          method: "control/start",
          requestID,
          mode: this.mode
        }), "control/start");
        if (response.error !== void 0) {
          throw _MacComputerUseRPCClient.rpcError(response);
        }
        if (response.sessionId === void 0) {
          throw new MacComputerUseRPCError("local-cua control/start returned no session");
        }
        this.activeSessionId = response.sessionId;
      }
      async releaseControl(ctx) {
        const sessionId = this.activeSessionId;
        if (sessionId === void 0) {
          return;
        }
        this.activeSessionId = void 0;
        try {
          const state = await _MacComputerUseRPCClient.readServiceState();
          if (state === void 0) {
            return;
          }
          const response = await _MacComputerUseRPCClient.sendOnce(_MacComputerUseRPCClient.socketPathFrom(state), {
            id: _MacComputerUseRPCClient.requestID,
            method: "control/release",
            requestID: (0, import_node_crypto17.randomUUID)(),
            mode: this.mode,
            sessionId
          }, _MacComputerUseRPCClient.defaultCallTimeoutMs);
          if (response.error !== void 0) {
            throw _MacComputerUseRPCClient.rpcError(response);
          }
        } catch (error3) {
          _MacComputerUseRPCClient.logger.warn(ctx, "local-cua control release failed", {
            error: redactMacComputerUseError(error3)
          });
        }
      }
      async callTool(ctx, name17, args) {
        _MacComputerUseRPCClient.throwIfAborted(ctx.signal);
        const timeoutMs = _MacComputerUseRPCClient.defaultCallTimeoutMs;
        const response = await this.sendWithRelaunchRetry(ctx, () => {
          const startedAtEpochSeconds = Date.now() / 1e3;
          const sessionId = this.activeSessionId;
          return {
            id: _MacComputerUseRPCClient.requestID,
            method: "tools/call",
            requestID: (0, import_node_crypto17.randomUUID)(),
            name: name17,
            arguments: args,
            timeoutSeconds: timeoutMs / 1e3,
            startedAtEpochSeconds,
            deadlineEpochSeconds: startedAtEpochSeconds + timeoutMs / 1e3,
            mode: this.mode,
            ...(sessionId !== void 0 && {
              sessionId
            })
          };
        }, name17);
        if (response.error !== void 0) {
          throw _MacComputerUseRPCClient.rpcError(response, name17);
        }
        const result = response.result;
        if (result === void 0) {
          throw new MacComputerUseRPCError(`local-cua tool ${name17} returned no result`, {
            tool: name17
          });
        }
        if (result.isError) {
          const text4 = result.message.trim();
          throw new MacComputerUseRPCError(text4.length > 0 ? text4 : `local-cua tool ${name17} reported an error`, {
            tool: name17,
            userFacing: text4.length > 0
          });
        }
        return result;
      }
      async sendWithRelaunchRetry(ctx, buildRequest, label) {
        const timeoutMs = _MacComputerUseRPCClient.defaultCallTimeoutMs;
        const socketPath = await this.ensureSocketPath(ctx);
        _MacComputerUseRPCClient.throwIfAborted(ctx.signal);
        try {
          return await _MacComputerUseRPCClient.sendOnce(socketPath, buildRequest(), timeoutMs, ctx.signal);
        } catch (error3) {
          if (!_MacComputerUseRPCClient.isPreDeliveryConnectionError(error3)) {
            throw error3;
          }
          _MacComputerUseRPCClient.logger.warn(ctx, "local-cua callTool failed; relaunching and retrying", {
            tool: label,
            error: _MacComputerUseRPCClient.spawnErrorCode(error3)
          });
          const retryPath = await this.ensureSocketPath(ctx, true);
          _MacComputerUseRPCClient.throwIfAborted(ctx.signal);
          if (this.activeSessionId !== void 0) {
            this.activeSessionId = void 0;
            await this.startControl(ctx);
          }
          return await _MacComputerUseRPCClient.sendOnce(retryPath, buildRequest(), timeoutMs, ctx.signal);
        }
      }
      static rpcError(response, tool) {
        return new MacComputerUseRPCError(response.error, {
          code: response.errorCode,
          userFacing: true,
          tool
        });
      }
      async ensureSocketPath(ctx, forceLaunch = false) {
        _MacComputerUseRPCClient.throwIfAborted(ctx.signal);
        if (!forceLaunch) {
          const state2 = await _MacComputerUseRPCClient.readServiceState();
          if (state2) {
            return _MacComputerUseRPCClient.socketPathFrom(state2);
          }
        }
        await this.launchAndWait(ctx);
        const state = await _MacComputerUseRPCClient.readServiceState();
        if (!state) {
          throw new MacComputerUseRPCError("local-cua sidecar did not publish service.json after launch");
        }
        return _MacComputerUseRPCClient.socketPathFrom(state);
      }
      async launchAndWait(ctx) {
        const appPath = _MacComputerUseRPCClient.serviceAppPath();
        _MacComputerUseRPCClient.logger.info(ctx, "launching local-cua sidecar", _MacComputerUseRPCClient.sidecarLaunchLogFields(appPath));
        if (process.env[_MacComputerUseRPCClient.directLaunchEnv] === "1") {
          await _MacComputerUseRPCClient.spawnSidecarProcess(ctx, _MacComputerUseRPCClient.serviceExecutablePath(), [], {
            detached: true
          });
        } else {
          await _MacComputerUseRPCClient.spawnSidecarProcess(ctx, "/usr/bin/open", ["-g", appPath]);
        }
        const deadline = Date.now() + _MacComputerUseRPCClient.launchReadyTimeoutMs;
        while (Date.now() < deadline) {
          _MacComputerUseRPCClient.throwIfAborted(ctx.signal);
          const state = await _MacComputerUseRPCClient.readServiceState();
          if (state) {
            try {
              const response = await _MacComputerUseRPCClient.sendOnce(_MacComputerUseRPCClient.socketPathFrom(state), {
                id: _MacComputerUseRPCClient.requestID,
                method: "ping"
              }, 2e3, ctx.signal);
              if ("ok" in response) {
                return;
              }
            } catch {}
          }
          await delay(_MacComputerUseRPCClient.launchPollIntervalMs);
        }
        throw new MacComputerUseRPCError("local-cua sidecar did not become ready in time");
      }
      static isPreDeliveryConnectionError(error3) {
        const code = redactMacComputerUseError(error3);
        return code === "ENOENT" || code === "ECONNREFUSED";
      }
      static appSupportDirectory() {
        const override = process.env[_MacComputerUseRPCClient.appSupportOverrideEnv];
        if (override && override.length > 0) {
          return override;
        }
        return path23.join(os9.homedir(), "Library", "Application Support", _MacComputerUseRPCClient.appSupportFolder);
      }
      static serviceStatePath() {
        return path23.join(_MacComputerUseRPCClient.appSupportDirectory(), "service.json");
      }
      static serviceAppPath() {
        const override = process.env[_MacComputerUseRPCClient.serviceAppOverrideEnv];
        if (override && override.length > 0) {
          return override;
        }
        return path23.join(os9.homedir(), ".cursor", "cursor-computer-use", `${_MacComputerUseRPCClient.serviceAppBundleName}.app`);
      }
      static sidecarLaunchLogFields(appPath) {
        const expectedName = `${_MacComputerUseRPCClient.serviceAppBundleName}.app`;
        return {
          appName: path23.basename(appPath) === expectedName ? expectedName : "custom",
          appPathHash: (0, import_node_crypto17.createHash)("sha256").update(appPath).digest("hex"),
          usingOverride: Boolean(process.env[_MacComputerUseRPCClient.serviceAppOverrideEnv])
        };
      }
      static spawnErrorCode(error3) {
        return redactMacComputerUseError(error3);
      }
      static socketError(error3) {
        const code = redactMacComputerUseError(error3);
        return new MacComputerUseRPCError(`local-cua RPC connection failed: ${code}`, {
          code
        });
      }
      static serviceExecutablePath() {
        return path23.join(_MacComputerUseRPCClient.serviceAppPath(), "Contents", "MacOS", "CUCursorService");
      }
      static spawnSidecarProcess(ctx, command, args, options2) {
        return new Promise((resolve31, reject2) => {
          const child = (0, import_node_child_process11.spawn)(command, [...args], {
            detached: options2?.detached === true,
            stdio: "ignore"
          });
          const fail2 = error3 => {
            reject2(new MacComputerUseRPCError(`local-cua sidecar launch failed: ${_MacComputerUseRPCClient.spawnErrorCode(error3)}`));
          };
          child.once("error", fail2);
          child.once("spawn", () => {
            child.removeListener("error", fail2);
            child.on("error", error3 => {
              _MacComputerUseRPCClient.logger.warn(ctx, "local-cua sidecar process error after launch", {
                error: _MacComputerUseRPCClient.spawnErrorCode(error3)
              });
            });
            child.unref();
            resolve31();
          });
        });
      }
      static async readServiceState() {
        try {
          const raw = await (0, import_promises24.readFile)(_MacComputerUseRPCClient.serviceStatePath(), "utf8");
          return MacRPCProtocol.parseServiceState(raw);
        } catch (error3) {
          if (error3 instanceof Error && "code" in error3 && error3.code === "ENOENT") {
            return void 0;
          }
          if (error3 instanceof MacRPCProtocolError) {
            return void 0;
          }
          throw new MacComputerUseRPCError("local-cua service state could not be read");
        }
      }
      static socketPathFrom(state) {
        return state.rpcSocketPath;
      }
      static abortError(signal) {
        return signal.reason instanceof Error ? signal.reason : new MacComputerUseRPCError("local-cua RPC aborted");
      }
      static throwIfAborted(signal) {
        if (signal.aborted) {
          throw _MacComputerUseRPCClient.abortError(signal);
        }
      }
      static sendOnce(socketPath, request3, timeoutMs, signal) {
        if (signal?.aborted) {
          return Promise.reject(_MacComputerUseRPCClient.abortError(signal));
        }
        return new Promise((resolve31, reject2) => {
          let settled = false;
          let bufferedChunks = [];
          let bufferedBytes = 0;
          let requestDelivered = false;
          const socket = (0, import_node_net.createConnection)({
            path: socketPath
          });
          const finish = fn => {
            if (settled) {
              return;
            }
            settled = true;
            clearTimeout(timer2);
            signal?.removeEventListener("abort", onAbort);
            socket.destroy();
            fn();
          };
          const onAbort = () => {
            finish(() => reject2(signal === void 0 ? new MacComputerUseRPCError("local-cua RPC aborted") : _MacComputerUseRPCClient.abortError(signal)));
          };
          const timer2 = setTimeout(() => {
            finish(() => reject2(new MacComputerUseRPCError(`local-cua RPC timed out after ${timeoutMs}ms`)));
          }, timeoutMs);
          signal?.addEventListener("abort", onAbort, {
            once: true
          });
          if (signal?.aborted) {
            onAbort();
            return;
          }
          socket.on("connect", () => {
            socket.write(`${JSON.stringify(request3)}
`, error3 => {
              if (error3 != null) {
                finish(() => reject2(_MacComputerUseRPCClient.socketError(error3)));
                return;
              }
              requestDelivered = true;
            });
          });
          socket.on("data", chunk => {
            const newlineIndex = chunk.indexOf(10);
            const frameBytes = bufferedBytes + (newlineIndex < 0 ? chunk.length : newlineIndex);
            if (frameBytes > MacRPCProtocol.responseMaxBytes) {
              finish(() => reject2(new MacComputerUseRPCError("local-cua RPC response exceeded the size limit")));
              return;
            }
            if (newlineIndex < 0) {
              bufferedChunks.push(chunk);
              bufferedBytes += chunk.length;
              return;
            }
            bufferedChunks.push(chunk.subarray(0, newlineIndex));
            const line = Buffer.concat(bufferedChunks, frameBytes);
            bufferedChunks = [];
            bufferedBytes = 0;
            try {
              const parsed = MacRPCProtocol.parseResponse({
                line,
                expectedID: _MacComputerUseRPCClient.requestID
              });
              finish(() => resolve31(parsed));
            } catch (error3) {
              finish(() => reject2(error3));
            }
          });
          socket.on("error", error3 => {
            if (requestDelivered) {
              finish(() => reject2(new MacComputerUseRPCError("local-cua RPC connection failed after request delivery")));
              return;
            }
            finish(() => reject2(_MacComputerUseRPCClient.socketError(error3)));
          });
          socket.on("close", () => {
            const message = bufferedBytes > 0 ? "local-cua RPC response ended without a newline" : requestDelivered ? "local-cua RPC connection closed after request delivery" : "local-cua RPC connection closed";
            finish(() => reject2(new MacComputerUseRPCError(message)));
          });
        });
      }
    };
    MacComputerUseRPCClient.logger = createLogger("local-cua:rpc");
    MacComputerUseRPCClient.serviceAppBundleName = "Cursor Computer Use";
    MacComputerUseRPCClient.appSupportFolder = "cursor-computer-use";
    MacComputerUseRPCClient.appSupportOverrideEnv = "CUA_APP_SUPPORT_DIR";
    MacComputerUseRPCClient.serviceAppOverrideEnv = "CUA_SERVICE_APP";
    MacComputerUseRPCClient.directLaunchEnv = "CUA_DIRECT_LAUNCH";
    MacComputerUseRPCClient.defaultCallTimeoutMs = 45e3;
    MacComputerUseRPCClient.launchReadyTimeoutMs = 8e3;
    MacComputerUseRPCClient.launchPollIntervalMs = 200;
    MacComputerUseRPCClient.requestID = 1;
  }
});
function getCreateRequire() {
  const ns2 = NodeModuleNs;
  const createRequire4 = ns2.createRequire ?? ns2.default?.createRequire;
  if (typeof createRequire4 !== "function") {
    throw new Error("node:module createRequire is unavailable");
  }
  return createRequire4;
}
function getNodeRequire() {
  nodeRequire ??= createCurrentModuleRequire();
  return nodeRequire;
}
function resolveFilename(id) {
  return getNodeRequire().resolve(id);
}
function stackFileNames() {
  const originalPrepareStackTrace = Error.prepareStackTrace;
  try {
    Error.prepareStackTrace = (_2, callSites) => callSites;
    const stack = new Error().stack;
    if (!Array.isArray(stack)) {
      return [];
    }
    const names3 = [];
    for (const site of stack) {
      const fileName = site.getFileName();
      if (typeof fileName === "string" && fileName.length > 0) {
        names3.push(fileName);
      }
    }
    return names3;
  } finally {
    Error.prepareStackTrace = originalPrepareStackTrace;
  }
}
function fileNameToPath(fileName) {
  return fileName.startsWith("file:") ? (0, import_node_url3.fileURLToPath)(fileName) : fileName;
}
function loadRuntimeImporter() {
  const candidates = [];
  const seen = new Set();
  const add2 = helperPath => {
    if (!seen.has(helperPath)) {
      seen.add(helperPath);
      candidates.push(helperPath);
    }
  };
  for (const moduleFile of stackFileNames()) {
    const dir = (0, import_node_path49.dirname)(fileNameToPath(moduleFile));
    add2((0, import_node_path49.join)(dir, MAC_WEBP_RUNTIME_HELPER));
    add2((0, import_node_path49.join)(dir, "..", "..", "src", "computer-use", MAC_WEBP_RUNTIME_HELPER));
  }
  if (typeof process.argv[1] === "string" && process.argv[1].length > 0) {
    add2((0, import_node_path49.join)((0, import_node_path49.dirname)(process.argv[1]), MAC_WEBP_RUNTIME_HELPER));
  }
  add2((0, import_node_path49.join)(process.cwd(), "src", "computer-use", MAC_WEBP_RUNTIME_HELPER));
  add2((0, import_node_path49.join)(process.cwd(), "computer-use", MAC_WEBP_RUNTIME_HELPER));
  try {
    const packageRoot = (0, import_node_path49.dirname)(getNodeRequire().resolve("@anysphere/local-exec/package.json"));
    add2((0, import_node_path49.join)(packageRoot, "src", "computer-use", MAC_WEBP_RUNTIME_HELPER));
    add2((0, import_node_path49.join)(packageRoot, "dist", "computer-use", MAC_WEBP_RUNTIME_HELPER));
  } catch {}
  for (const helperPath of candidates) {
    try {
      const loaded = getNodeRequire()(helperPath);
      if (typeof loaded.importFile === "function") {
        return loaded.importFile.bind(loaded);
      }
    } catch {}
  }
  throw new Error("mac-webp runtime importer was not found next to the bundle");
}
function resolveRuntimeImporter() {
  const injected = globalThis[MAC_WEBP_IMPORT_HOOK];
  if (typeof injected === "function") {
    return injected;
  }
  runtimeImporter ??= loadRuntimeImporter();
  return runtimeImporter;
}
function importSpecifier(specifier) {
  return resolveRuntimeImporter()(specifier);
}
function resolveJsquashFile(...parts) {
  return resolveFilename(["@jsquash", "webp", ...parts].join("/"));
}
async function importJsquash(...parts) {
  return await importSpecifier((0, import_node_url3.pathToFileURL)(resolveJsquashFile(...parts)).href);
}
var import_node_fs27, NodeModuleNs, import_node_path49, import_node_url3, MAC_WEBP_RUNTIME_HELPER, createCurrentModuleRequire, nodeRequire, MAC_WEBP_IMPORT_HOOK, runtimeImporter, memoizedAsync, loadDecoder, loadEncoder, encodeJsquashWebp, encodeMacLosslessWebp;
var init_mac_webp = __esm({
  "../local-exec/dist/computer-use/mac-webp.js"() {
    "use strict";

    import_node_fs27 = require("node:fs");
    NodeModuleNs = __toESM(require("node:module"), 1);
    import_node_path49 = require("node:path");
    import_node_url3 = require("node:url");
    MAC_WEBP_RUNTIME_HELPER = "mac-webp-runtime.cjs";
    createCurrentModuleRequire = () => {
      const originalPrepareStackTrace = Error.prepareStackTrace;
      try {
        Error.prepareStackTrace = (_2, callSites) => callSites;
        const stack = new Error().stack;
        const currentModuleUrl = Array.isArray(stack) ? stack[0]?.getFileName() : void 0;
        return getCreateRequire()(typeof currentModuleUrl === "string" && currentModuleUrl.length > 0 ? currentModuleUrl : (0, import_node_path49.join)(process.cwd(), "package.json"));
      } finally {
        Error.prepareStackTrace = originalPrepareStackTrace;
      }
    };
    MAC_WEBP_IMPORT_HOOK = "__MAC_WEBP_IMPORT__";
    memoizedAsync = factory => {
      let pending;
      return () => {
        if (pending === void 0) {
          const next = factory();
          next.catch(() => {
            if (pending === next) {
              pending = void 0;
            }
          });
          pending = next;
        }
        return pending;
      };
    };
    loadDecoder = memoizedAsync(async () => {
      const mod2 = await importJsquash("decode.js");
      await mod2.init({
        wasmBinary: await import_node_fs27.promises.readFile(resolveJsquashFile("codec", "dec", "webp_dec.wasm"))
      });
      return mod2;
    });
    loadEncoder = memoizedAsync(async () => {
      const [utils2, meta, enc] = await Promise.all([importJsquash("utils.js"), importJsquash("meta.js"), importJsquash("codec", "enc", "webp_enc.js")]);
      const module2 = await utils2.initEmscriptenModule(enc.default, void 0, {
        wasmBinary: await import_node_fs27.promises.readFile(resolveJsquashFile("codec", "enc", "webp_enc.wasm"))
      });
      return {
        module: module2,
        defaultOptions: meta.defaultOptions
      };
    });
    encodeJsquashWebp = async (bitmap, options2) => {
      const {
        module: module2,
        defaultOptions: defaultOptions2
      } = await loadEncoder();
      const rgba = new Uint8ClampedArray(bitmap.data.buffer, bitmap.data.byteOffset, bitmap.data.byteLength);
      return Buffer.from(module2.encode(rgba, bitmap.width, bitmap.height, {
        ...defaultOptions2,
        ...options2
      }));
    };
    encodeMacLosslessWebp = bitmap => encodeJsquashWebp(bitmap, {
      lossless: 1,
      exact: 1
    });
  }
});
var SIDECAR_SCREENSHOT_MIME_TYPE, MacScreenshotCodec;
var init_mac_screenshot_codec = __esm({
  "../local-exec/dist/computer-use/mac-screenshot-codec.js"() {
    "use strict";

    init_jimp_minimal();
    init_mac_webp();
    SIDECAR_SCREENSHOT_MIME_TYPE = "image/png";
    MacScreenshotCodec = {
      async normalize(image2) {
        if (image2.mimeType !== SIDECAR_SCREENSHOT_MIME_TYPE) {
          throw new Error(`Mac screenshot must be ${SIDECAR_SCREENSHOT_MIME_TYPE}, received ${image2.mimeType}`);
        }
        const Jimp = await getMinimalJimp();
        const decoded = await Jimp.read(Buffer.from(image2.data, "base64"));
        const webp = await encodeMacLosslessWebp({
          data: decoded.bitmap.data,
          width: decoded.bitmap.width,
          height: decoded.bitmap.height
        });
        return webp.toString("base64");
      }
    };
  }
});
var MacComputerUseActionRunner;