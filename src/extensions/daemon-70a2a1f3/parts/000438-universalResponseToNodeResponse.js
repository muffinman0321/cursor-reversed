async function universalResponseToNodeResponse(universalResponse, nodeResponse) {
  var _a18, _b2, _c;
  const it2 = (_a18 = universalResponse.body) === null || _a18 === void 0 ? void 0 : _a18[Symbol.asyncIterator]();
  let isWriteError = false;
  try {
    if (it2 !== void 0) {
      let chunk = await it2.next();
      isWriteError = true;
      nodeResponse.writeHead(universalResponse.status, webHeaderToNodeHeaders(universalResponse.header));
      isWriteError = false;
      for (; chunk.done !== true; chunk = await it2.next()) {
        isWriteError = true;
        await write(nodeResponse, chunk.value);
        if ("flush" in nodeResponse && typeof nodeResponse.flush == "function") {
          nodeResponse.flush();
        }
        isWriteError = false;
      }
    }
    if (!nodeResponse.headersSent) {
      nodeResponse.writeHead(universalResponse.status, webHeaderToNodeHeaders(universalResponse.header));
    }
    if (universalResponse.trailer) {
      nodeResponse.addTrailers(webHeaderToNodeHeaders(universalResponse.trailer));
    }
    await new Promise(resolve31 => {
      nodeResponse.once("end", resolve31);
      nodeResponse.end();
    });
  } catch (e) {
    if (isWriteError) {
      (_b2 = it2 === null || it2 === void 0 ? void 0 : it2.throw) === null || _b2 === void 0 ? void 0 : _b2.call(it2, e).catch(() => {});
    }
    throw connectErrorFromNodeReason(e);
  } finally {
    (_c = it2 === null || it2 === void 0 ? void 0 : it2.return) === null || _c === void 0 ? void 0 : _c.call(it2).catch(() => {});
  }
}
function asyncIterableFromNodeServerRequest(request3) {
  return __asyncGenerator5(this, arguments, function* asyncIterableFromNodeServerRequest_1() {
    var _a18, e_1, _b2, _c;
    const it2 = request3.iterator({
      destroyOnReturn: false
    });
    try {
      for (var _d = true, it_1 = __asyncValues5(it2), it_1_1; it_1_1 = yield __await5(it_1.next()), _a18 = it_1_1.done, !_a18; _d = true) {
        _c = it_1_1.value;
        _d = false;
        const chunk = _c;
        yield yield __await5(chunk);
      }
    } catch (e_1_1) {
      e_1 = {
        error: e_1_1
      };
    } finally {
      try {
        if (!_d && !_a18 && (_b2 = it_1.return)) yield __await5(_b2.call(it_1));
      } finally {
        if (e_1) throw e_1.error;
      }
    }
  });
}
function write(stream3, data) {
  return new Promise((resolve31, reject2) => {
    if (stream3.errored) {
      return error3(stream3.errored);
    }
    stream3.once("error", error3);
    stream3.once("drain", drain);
    const flushed = stream3.write(data, "binary", function (err) {
      if (err && !flushed) {
        error3(err);
        stream3.once("error", () => {});
      }
    });
    if (flushed) {
      drain();
    }
    function error3(err) {
      stream3.off("error", error3);
      stream3.off("drain", drain);
      reject2(err);
    }
    function drain() {
      stream3.off("error", error3);
      stream3.off("drain", drain);
      resolve31();
    }
  });
}
var __asyncValues5, __await5, __asyncGenerator5;
var init_node_universal_handler = __esm({
  "../../node_modules/.pnpm/@connectrpc+connect-node@1._823a5dd3332e9a1ff4496b8b5fbf8439/node_modules/@connectrpc/connect-node/dist/esm/node-universal-handler.js"() {
    init_esm3();
    init_node_universal_header();
    init_node_error();
    __asyncValues5 = function (o) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var m2 = o[Symbol.asyncIterator],
        i;
      return m2 ? m2.call(o) : (o = typeof __values === "function" ? __values(o) : o[Symbol.iterator](), i = {}, verb("next"), verb("throw"), verb("return"), i[Symbol.asyncIterator] = function () {
        return this;
      }, i);
      function verb(n) {
        i[n] = o[n] && function (v2) {
          return new Promise(function (resolve31, reject2) {
            v2 = o[n](v2), settle2(resolve31, reject2, v2.done, v2.value);
          });
        };
      }
      function settle2(resolve31, reject2, d, v2) {
        Promise.resolve(v2).then(function (v3) {
          resolve31({
            value: v3,
            done: d
          });
        }, reject2);
      }
    };
    __await5 = function (v2) {
      return this instanceof __await5 ? (this.v = v2, this) : new __await5(v2);
    };
    __asyncGenerator5 = function (thisArg, _arguments, generator) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var g2 = generator.apply(thisArg, _arguments || []),
        i,
        q2 = [];
      return i = {}, verb("next"), verb("throw"), verb("return", awaitReturn), i[Symbol.asyncIterator] = function () {
        return this;
      }, i;
      function awaitReturn(f2) {
        return function (v2) {
          return Promise.resolve(v2).then(f2, reject2);
        };
      }
      function verb(n, f2) {
        if (g2[n]) {
          i[n] = function (v2) {
            return new Promise(function (a, b2) {
              q2.push([n, v2, a, b2]) > 1 || resume(n, v2);
            });
          };
          if (f2) i[n] = f2(i[n]);
        }
      }
      function resume(n, v2) {
        try {
          step(g2[n](v2));
        } catch (e) {
          settle2(q2[0][3], e);
        }
      }
      function step(r) {
        r.value instanceof __await5 ? Promise.resolve(r.value.v).then(fulfill, reject2) : settle2(q2[0][2], r);
      }
      function fulfill(value) {
        resume("next", value);
      }
      function reject2(value) {
        resume("throw", value);
      }
      function settle2(f2, v2) {
        if (f2(v2), q2.shift(), q2.length) resume(q2[0][0], q2[0][1]);
      }
    };
  }
});
function connectNodeAdapter(options2) {
  var _a18;
  if (options2.acceptCompression === void 0) {
    options2.acceptCompression = [compressionGzip, compressionBrotli];
  }
  const router = createConnectRouter(options2);
  options2.routes(router);
  const prefix = (_a18 = options2.requestPathPrefix) !== null && _a18 !== void 0 ? _a18 : "";
  const paths = new Map();
  for (const uHandler of router.handlers) {
    paths.set(prefix + uHandler.requestPath, uHandler);
  }
  return function nodeRequestHandler(req, res) {
    var _a19, _b2, _c, _d;
    const uHandler = paths.get((_b2 = (_a19 = req.url) === null || _a19 === void 0 ? void 0 : _a19.split("?", 2)[0]) !== null && _b2 !== void 0 ? _b2 : "");
    if (!uHandler) {
      ((_c = options2.fallback) !== null && _c !== void 0 ? _c : fallback2)(req, res);
      return;
    }
    const uReq = universalRequestFromNodeRequest(req, res, void 0, (_d = options2.contextValues) === null || _d === void 0 ? void 0 : _d.call(options2, req));
    uHandler(uReq).then(uRes => universalResponseToNodeResponse(uRes, res)).catch(reason => {
      if (ConnectError.from(reason).code == Code.Aborted) {
        return;
      }
      console.error(`handler for rpc ${uHandler.method.name} of ${uHandler.service.typeName} failed`, reason);
    });
  };
}
var fallback2;
var init_connect_node_adapter = __esm({
  "../../node_modules/.pnpm/@connectrpc+connect-node@1._823a5dd3332e9a1ff4496b8b5fbf8439/node_modules/@connectrpc/connect-node/dist/esm/connect-node-adapter.js"() {
    init_esm3();
    init_protocol();
    init_node_universal_handler();
    init_compression2();
    fallback2 = (request3, response) => {
      response.writeHead(uResponseNotFound.status);
      response.end();
    };
  }
});
var init_esm4 = __esm({
  "../../node_modules/.pnpm/@connectrpc+connect-node@1._823a5dd3332e9a1ff4496b8b5fbf8439/node_modules/@connectrpc/connect-node/dist/esm/index.js"() {
    init_grpc_web_transport();
    init_grpc_transport();
    init_connect_transport();
    init_compression2();
    init_connect_node_adapter();
    init_node_universal_handler();
    init_node_universal_client();
    init_http2_session_manager();
  }
});
function envApiKeyFallbackAllowed(env = process.env) {
  return env[AGENT_HOST_DAEMON_ALLOW_ENV_API_KEY_FALLBACK] === "1";
}
async function applyDaemonAuthToCredentials(store, credentialManager, lookUpPrivacyMode) {
  const active = store.getActiveAuth();
  if (active === void 0) {
    if (hasClearAuthentication(credentialManager)) {
      await credentialManager.clearAuthentication();
      return void 0;
    }
    await credentialManager.setAuthentication("", "");
    return void 0;
  }
  const privacyMode = await lookUpPrivacyMode?.(active);
  if (store.getActiveAuth() !== active) {
    return void 0;
  }
  await credentialManager.setAuthentication(active.accessToken, "", void 0, privacyMode);
  return {
    accessToken: active.accessToken,
    privacyMode
  };
}
function scheduleTimeout(delayMs, fn) {
  const timer2 = setTimeout(fn, delayMs);
  return {
    dispose: () => clearTimeout(timer2)
  };
}
async function fetchPrivacyModeFromDashboard(input) {
  const isDev2 = process.env.NODE_ENV === "development";
  const transport = createConnectTransport({
    baseUrl: input.endpoint,
    httpVersion: "1.1",
    interceptors: [next => async req => {
      req.header.set("authorization", `Bearer ${input.accessToken}`);
      return next(req);
    }],
    nodeOptions: {
      rejectUnauthorized: !isDev2
    }
  });
  const client = createClient(DashboardService, transport);
  const response = await client.getUserPrivacyMode(new GetUserPrivacyModeRequest(), {
    timeoutMs: input.timeoutMs
  });
  return response.privacyMode;
}
function hasClearAuthentication(credentialManager) {
  return "clearAuthentication" in credentialManager && typeof credentialManager.clearAuthentication === "function";
}
function createStandaloneDaemonAuthHandle() {
  return {
    store: new DaemonAuthStore(),
    applyToCredentials: async () => void 0
  };
}
var PRIVACY_MODE_TIMEOUT_MS, PRIVACY_MODE_RETRY_TIMEOUT_MS, PRIVACY_MODE_RETRY_DELAYS_MS, PRIVACY_MODE_RETRY_MAX_DELAY_MS, RETRYABLE_PRIVACY_MODE_CODES, AGENT_HOST_DAEMON_ALLOW_ENV_API_KEY_FALLBACK, DaemonAuthStore, DaemonPrivacyModeLookup;
var init_daemon_auth = __esm({
  "src/daemon-auth.ts"() {
    "use strict";

    init_dashboard_connect();
    init_dashboard_pb();
    init_esm3();
    init_esm4();
    PRIVACY_MODE_TIMEOUT_MS = 1e3;
    PRIVACY_MODE_RETRY_TIMEOUT_MS = 5e3;
    PRIVACY_MODE_RETRY_DELAYS_MS = [2e3, 5e3, 15e3, 3e4, 6e4];
    PRIVACY_MODE_RETRY_MAX_DELAY_MS = 3e5;
    RETRYABLE_PRIVACY_MODE_CODES = new Set([Code.DeadlineExceeded, Code.Unavailable, Code.Internal, Code.Unknown, Code.Aborted, Code.ResourceExhausted]);
    AGENT_HOST_DAEMON_ALLOW_ENV_API_KEY_FALLBACK = "AGENT_HOST_DAEMON_ALLOW_ENV_API_KEY_FALLBACK";
    DaemonAuthStore = class {
      constructor() {
        this.slots = new Map();
        this.writeSeq = 0;
      }
      apply(input) {
        if (input.clientInstanceId.trim().length === 0) {
          return {
            accepted: false,
            rejectionReason: "client_instance_id is required"
          };
        }
        if (input.signedOut) {
          this.slots.delete(input.clientInstanceId);
          return {
            accepted: true
          };
        }
        if (input.accessToken.length === 0) {
          return {
            accepted: false,
            rejectionReason: "access_token is required unless signed_out"
          };
        }
        this.writeSeq += 1;
        this.slots.set(input.clientInstanceId, {
          accessToken: input.accessToken,
          issuedAtMs: input.issuedAtMs,
          expiresAtMs: input.expiresAtMs,
          writeSeq: this.writeSeq
        });
        return {
          accepted: true
        };
      }
      getActiveAccessToken() {
        return this.getActiveAuth()?.accessToken;
      }
      getActiveAuth() {
        let best;
        for (const slot of this.slots.values()) {
          if (slot.accessToken.length === 0) {
            continue;
          }
          if (best === void 0) {
            best = slot;
            continue;
          }
          if (slot.issuedAtMs > best.issuedAtMs) {
            best = slot;
            continue;
          }
          if (slot.issuedAtMs === best.issuedAtMs && slot.writeSeq > best.writeSeq) {
            best = slot;
          }
        }
        return best;
      }
    };
    DaemonPrivacyModeLookup = class {
      constructor(deps) {
        this.deps = deps;
        this.lookUp = async slot => {
          this.dispose();
          if (this.resolved?.accessToken === slot.accessToken) {
            return this.resolved.privacyMode;
          }
          try {
            const privacyMode = await this.deps.fetch(slot.accessToken, PRIVACY_MODE_TIMEOUT_MS);
            if (this.isActive(slot)) {
              this.resolved = {
                accessToken: slot.accessToken,
                privacyMode
              };
            }
            return privacyMode;
          } catch (error3) {
            if (this.isActive(slot)) {
              this.retryAfter(slot, error3, 0);
            }
            return void 0;
          }
        };
      }
      dispose() {
        this.pendingRetry?.dispose();
        this.pendingRetry = void 0;
      }
      isActive(slot) {
        return this.deps.store.getActiveAuth() === slot;
      }
      retryAfter(slot, error3, retries) {
        const {
          code,
          message
        } = ConnectError.from(error3);
        if (!RETRYABLE_PRIVACY_MODE_CODES.has(code)) {
          this.deps.log(`[agent-host-daemon] privacy mode unavailable: ${message}`);
          return;
        }
        if (retries === 0) {
          this.deps.log(`[agent-host-daemon] privacy mode unavailable, retrying: ${message}`);
        }
        const baseDelayMs = PRIVACY_MODE_RETRY_DELAYS_MS[retries] ?? PRIVACY_MODE_RETRY_MAX_DELAY_MS;
        const delayMs = baseDelayMs * (.8 + Math.random() * .4);
        this.pendingRetry = (this.deps.schedule ?? scheduleTimeout)(delayMs, () => {
          void this.retry(slot, retries + 1);
        });
      }
      async retry(slot, retries) {
        this.pendingRetry = void 0;
        if (!this.isActive(slot)) {
          return;
        }
        try {
          const privacyMode = await this.deps.fetch(slot.accessToken, PRIVACY_MODE_RETRY_TIMEOUT_MS);
          if (!this.isActive(slot)) {
            return;
          }
          this.resolved = {
            accessToken: slot.accessToken,
            privacyMode
          };
          await this.deps.credentialManager.setAuthentication(slot.accessToken, "", void 0, privacyMode);
          this.deps.log(`[agent-host-daemon] privacy mode resolved after ${retries} retries`);
        } catch (error3) {
          if (this.isActive(slot)) {
            this.retryAfter(slot, error3, retries);
          }
        }
      }
    };
  }
});
function createMemoryCredentialManager() {
  let accessToken;
  let apiKey;
  let privacyMode;
  const listeners = new Set();
  function fireAccessTokenChanged() {
    for (const listener of listeners) {
      listener(accessToken);
    }
  }
  return {
    get privacyMode() {
      return privacyMode;
    },
    async getAccessToken() {
      return accessToken;
    },
    async getApiKey() {
      if (apiKey !== void 0 && apiKey.length > 0) {
        return apiKey;
      }
      if (!envApiKeyFallbackAllowed()) {
        return void 0;
      }
      const envKey = process.env.CURSOR_API_KEY;
      return envKey !== void 0 && envKey.length > 0 ? envKey : void 0;
    },
    async setAuthentication(nextAccessToken, _refreshToken, nextApiKey, nextPrivacyMode) {
      const nextToken = nextAccessToken.length > 0 ? nextAccessToken : void 0;
      const previousToken = accessToken;
      const previousApiKey = apiKey;
      if (nextToken !== void 0) {
        accessToken = nextToken;
        apiKey = nextApiKey !== void 0 && nextApiKey.length > 0 ? nextApiKey : void 0;
        privacyMode = nextPrivacyMode;
      } else if (nextApiKey !== void 0) {
        const resolvedApiKey = nextApiKey.length > 0 ? nextApiKey : void 0;
        if (resolvedApiKey !== previousApiKey) {
          accessToken = void 0;
          privacyMode = void 0;
        }
        apiKey = resolvedApiKey;
      } else {
        accessToken = void 0;
        apiKey = void 0;
        privacyMode = void 0;
      }
      if (previousToken !== accessToken || previousApiKey !== apiKey) {
        fireAccessTokenChanged();
      }
    },
    async clearAuthentication() {
      const tokenChanged = accessToken !== void 0 || apiKey !== void 0;
      accessToken = void 0;
      apiKey = void 0;
      privacyMode = void 0;
      if (tokenChanged) {
        fireAccessTokenChanged();
      }
    },
    onDidChangeAccessToken(listener) {
      listeners.add(listener);
      return {
        dispose: () => {
          listeners.delete(listener);
        }
      };
    }
  };
}
var init_credential_manager = __esm({
  "src/credential-manager.ts"() {
    "use strict";

    init_daemon_auth();
  }
});
function homeDirFromEnv(env = process.env) {
  const home = env.HOME ?? env.USERPROFILE;
  if (home !== void 0 && home.length > 0) {
    return home;
  }
  return (0, import_node_os3.homedir)();
}
function cursorAgentsDir(options2 = {}) {
  return (0, import_node_path8.join)(options2.homeDir ?? homeDirFromEnv(), options2.dev === true ? CURSOR_AGENTS_DEV_DIR_NAME : CURSOR_AGENTS_DIR_NAME);
}
function defaultUnixListenAddress(options2 = {}) {
  return {
    kind: "unix",
    path: (0, import_node_path8.join)(cursorAgentsDir(options2), DAEMON_SOCKET_FILENAME)
  };
}
function formatListenAddress(address) {
  return `unix://${address.path}`;
}
function parseListenAddress(value) {
  const trimmed = value.trim();
  if (trimmed.length === 0) {
    throw new Error("listen address is empty");
  }
  if (trimmed.startsWith("tcp://") || isBareHostPort(trimmed)) {
    throw new Error(`tcp listen is not supported: ${trimmed}; use a unix socket so only this user can connect`);
  }
  if (trimmed.startsWith("unix://")) {
    const path57 = trimmed.slice("unix://".length);
    if (!(0, import_node_path8.isAbsolute)(path57)) {
      throw new Error(`unix listen path must be absolute: ${trimmed}`);
    }
    return {
      kind: "unix",
      path: path57
    };
  }
  if ((0, import_node_path8.isAbsolute)(trimmed)) {
    return {
      kind: "unix",
      path: trimmed
    };
  }
  throw new Error(`invalid listen address: ${trimmed}`);
}
function isBareHostPort(value) {
  return /^[^/]+:\d+$/.test(value);
}
var import_node_os3, import_node_path8, CURSOR_AGENTS_DIR_NAME, CURSOR_AGENTS_DEV_DIR_NAME, DAEMON_SOCKET_FILENAME;
var init_listen = __esm({
  "src/listen.ts"() {
    "use strict";

    import_node_os3 = require("node:os");
    import_node_path8 = require("node:path");
    CURSOR_AGENTS_DIR_NAME = ".cursor-agents";
    CURSOR_AGENTS_DEV_DIR_NAME = ".cursor-agents-dev";
    DAEMON_SOCKET_FILENAME = "daemon.sock";
  }
});
function getLineColFromPtr(string5, ptr) {
  let lines2 = string5.slice(0, ptr).split(/\r?\n/);
  return [lines2.length, lines2.pop().length + 1];
}
function makeCodeBlock(string5, line, column) {
  let lines2 = string5.split(/\r?\n/);
  let codeblock = "";
  let numberLen = (Math.log10(line + 1) | 0) + 1;
  for (let i = line - 1; i <= line + 1; i++) {
    let l = lines2[i - 1];
    if (!l) continue;
    codeblock += i.toString().padEnd(numberLen, " ");
    codeblock += ":  ";
    codeblock += l;
    codeblock += "\n";
    if (i === line) {
      codeblock += " ".repeat(numberLen + column + 2);
      codeblock += "^\n";
    }
  }
  return codeblock;
}
var TomlError;
var init_error = __esm({
  "../../node_modules/.pnpm/smol-toml@1.9.0/node_modules/smol-toml/dist/error.js"() {
    TomlError = class _TomlError extends Error {
      line;
      column;
      codeblock;
      constructor(message, options2) {
        const [line, column] = getLineColFromPtr(options2.toml, options2.ptr);
        const codeblock = makeCodeBlock(options2.toml, line, column);
        super(`Invalid TOML document: ${message}

${codeblock}`, options2);
        this.line = line;
        this.column = column;
        this.codeblock = codeblock;
      }
      static x(message, ctx, ptr) {
        throw new _TomlError(message, {
          toml: ctx.s,
          ptr: ptr ?? ctx.p
        });
      }
    };
  }
});
function parseString(ctx) {
  let startPtr = ctx.p;
  let c = ctx.s.charCodeAt(ctx.p++);
  let first = c;
  let isLiteral = c === 39;
  let isMultiline = c === ctx.s.charCodeAt(ctx.p) && c === ctx.s.charCodeAt(ctx.p + 1);
  if (isMultiline) {
    if ((c = ctx.s.charCodeAt(ctx.p += 2)) === 10) ctx.p++;else if (c === 13 && ctx.s.charCodeAt(ctx.p + 1) === 10) ctx.p += 2;
  }
  let parsed = "";
  let sliceStart = ctx.p;
  let state = 0;
  for (; ctx.p < ctx.s.length; ctx.p++) {
    c = ctx.s.charCodeAt(ctx.p);
    if (isMultiline && (c === 10 || c === 13 && ctx.s.charCodeAt(ctx.p + 1) === 10)) {
      state = state && 3;
    } else if (c < 32 && c !== 9 || c === 127) {
      TomlError.x("control characters are not allowed in strings", ctx);
    } else if ((!state || state === 3) && c === first && (!isMultiline || ctx.s.charCodeAt(ctx.p + 1) === first && ctx.s.charCodeAt(ctx.p + 2) === first)) {
      if (isMultiline) {
        if (ctx.s.charCodeAt(ctx.p + 3) === first) ctx.p++;
        if (ctx.s.charCodeAt(ctx.p + 3) === first) ctx.p++;
      }
      if (!state) {
        let s3 = ctx.s.slice(sliceStart, ctx.p);
        parsed = parsed ? parsed + s3 : s3;
      }
      ctx.p += isMultiline ? 3 : 1;
      return parsed;
    } else if (!state) {
      if (!isLiteral && c === 92) {
        parsed += ctx.s.slice(sliceStart, sliceStart = ctx.p);
        state = 1;
      }
    } else if (state === 1) {
      if (c === 120 || c === 117 || c === 85) {
        let errPtr = ctx.p++ - 1;
        let value = 0;
        let len = c === 120 ? 2 : c === 117 ? 4 : 8;
        for (let j2 = 0; j2 < len; j2++, ctx.p++) {
          let hex = ctx.s.charCodeAt(ctx.p);
          let digit = hex >= 48 && hex <= 57 ? hex - 48 : hex >= 65 && hex <= 70 ? hex - 65 + 10 : hex >= 97 && hex <= 102 ? hex - 97 + 10 : -1;
          if (digit < 0) TomlError.x("invalid non-hex character in unicode escape", ctx);
          value = value << 4 | digit;
        }
        if (value < 0 || value > 1114111 || value >= 55296 && value <= 57343) {
          TomlError.x("invalid unicode escape", ctx, errPtr);
        }
        parsed += String.fromCodePoint(value);
        sliceStart = ctx.p--;
        state = 0;
      } else if (isMultiline && (c === 32 || c === 9)) {
        state = 2;
      } else {
        if (c === 98) parsed += "\b";else if (c === 116) parsed += "	";else if (c === 110) parsed += "\n";else if (c === 102) parsed += "\f";else if (c === 114) parsed += "\r";else if (c === 101) parsed += "\x1B";else if (c === 34) parsed += '"';else if (c === 92) parsed += "\\";else TomlError.x("unrecognised escape sequence", ctx);
        sliceStart = ctx.p + 1;
        state = 0;
      }
    } else if (c !== 32 && c !== 9) {
      if (state === 2) TomlError.x("invalid escape: only line-ending whitespace may be escaped", ctx, sliceStart);
      state = !isLiteral && c === 92 ? 1 : 0;
      sliceStart = ctx.p;
    }
  }
  TomlError.x("unfinished string", ctx, startPtr);
}
var init_primitive = __esm({
  "../../node_modules/.pnpm/smol-toml@1.9.0/node_modules/smol-toml/dist/primitive.js"() {
    init_error();
  }
});
var DATE_TIME_RE, TomlDate;
var init_date = __esm({
  "../../node_modules/.pnpm/smol-toml@1.9.0/node_modules/smol-toml/dist/date.js"() {
    DATE_TIME_RE = /^(\d{4}-\d{2}-\d{2})?[Tt ]?(?:(\d{2}):\d{2}(?::\d{2}(?:\.\d+)?)?)?(Z|z|[-+]\d{2}:\d{2})?$/i;
    TomlDate = class _TomlDate extends Date {
      #hasDate = false;
      #hasTime = false;
      #offset = null;
      constructor(date4, fasttype, unsafeDelim) {
        let hasDate = true;
        let hasTime = true;
        let offset = "Z";
        let c;
        if (typeof date4 === "string") {
          if (fasttype) prep: {
            if (fasttype < 3) {
              if (+date4.slice(11, 13) > 23) {
                date4 = "";
                break prep;
              }
              if (fasttype === 2) {
                offset = null;
                date4 += "Z";
              } else if ((c = date4.charCodeAt(date4.length - 1)) !== 90 && c !== 122) {
                offset = date4.slice(date4.length - 6);
              }
              if (unsafeDelim) date4 = date4.slice(0, 10) + "T" + date4.slice(11);
            } else if (fasttype === 4) {
              date4 = +date4.slice(0, 2) > 23 ? "" : `0000-01-01T${date4}Z`;
            }
            hasDate = fasttype !== 4;
            hasTime = fasttype !== 3;
          } else {
            let match2 = date4.match(DATE_TIME_RE);
            if (match2) {
              if (!match2[1]) {
                hasDate = false;
                date4 = `0000-01-01T${date4}`;
              }
              hasTime = !!match2[2];
              hasTime && date4[10] === " " && (date4 = date4.replace(" ", "T"));
              if (match2[2] && +match2[2] > 23) {
                date4 = "";
              } else {
                offset = match2[3] || null;
                if (!offset && hasTime) date4 += "Z";
              }
            } else {
              date4 = "";
            }
          }
        }
        super(date4);
        if (!isNaN(this.getTime())) {
          this.#hasDate = hasDate;
          this.#hasTime = hasTime;
          this.#offset = offset;
        }
      }
      isDateTime() {
        return this.#hasDate && this.#hasTime;
      }
      isLocal() {
        return !this.#hasDate || !this.#hasTime || !this.#offset;
      }
      isDate() {
        return this.#hasDate && !this.#hasTime;
      }
      isTime() {
        return this.#hasTime && !this.#hasDate;
      }
      isValid() {
        return this.#hasDate || this.#hasTime;
      }
      toISOString() {
        let iso = super.toISOString();
        if (this.isDate()) return iso.slice(0, 10);
        if (this.isTime()) return iso.slice(11, 23);
        if (this.#offset === null) return iso.slice(0, -1);
        if (this.#offset === "Z" || this.#offset === "z") return iso;
        let offset = +this.#offset.slice(1, 3) * 60 + +this.#offset.slice(4, 6);
        offset = this.#offset[0] === "-" ? offset : -offset;
        let offsetDate = new Date(this.getTime() - offset * 6e4);
        return offsetDate.toISOString().slice(0, -1) + this.#offset;
      }
      static wrapAsOffsetDateTime(jsDate, offset = "Z") {
        let date4 = new _TomlDate(jsDate);
        date4.#offset = offset;
        return date4;
      }
      static wrapAsLocalDateTime(jsDate) {
        let date4 = new _TomlDate(jsDate);
        date4.#offset = null;
        return date4;
      }
      static wrapAsLocalDate(jsDate) {
        let date4 = new _TomlDate(jsDate);
        date4.#hasTime = false;
        date4.#offset = null;
        return date4;
      }
      static wrapAsLocalTime(jsDate) {
        let date4 = new _TomlDate(jsDate);
        date4.#hasDate = false;
        date4.#offset = null;
        return date4;
      }
    };
  }
});
function isDigit(char, base = 10) {
  return base === 16 ? char > 47 && char < 58 || char > 64 && char < 71 || char > 96 && char < 103 : char > 47 && char < 48 + base;
}
function isEndOfValue(char, delim) {
  return char === 32 || char === 9 || char === 10 || char === 13 || delim && (char === delim || char === 44) || char === 35;
}
function extractValue(ctx, end) {
  let errPtr = ctx.p;
  let c = ctx.s.charCodeAt(ctx.p);
  if (c === 91 || c === 123) {
    ctx.d-- || TomlError.x("document contains excessively nested structures. aborting.", ctx);
    let value = c === 91 ? parseArray(ctx) : parseInlineTable(ctx);
    ctx.d++;
    return value;
  }
  if (c === 34 || c === 39) {
    return parseString(ctx);
  }
  if (c === 116) {
    if (ctx.s.charCodeAt(++ctx.p) !== 114 || ctx.s.charCodeAt(++ctx.p) !== 117 || ctx.s.charCodeAt(++ctx.p) !== 101) TomlError.x("invalid value", ctx, errPtr);
    return ctx.p++, true;
  }
  if (c === 102) {
    if (ctx.s.charCodeAt(++ctx.p) !== 97 || ctx.s.charCodeAt(++ctx.p) !== 108 || ctx.s.charCodeAt(++ctx.p) !== 115 || ctx.s.charCodeAt(++ctx.p) !== 101) TomlError.x("invalid value", ctx, errPtr);
    return ctx.p++, false;
  }
  if (c === 43 || c === 45) {
    return parseNumber(ctx, ctx.p, ctx.s.charCodeAt(++ctx.p), 44 - c, end);
  }
  if (ctx.s.charCodeAt(ctx.p + 4) === 45 && ctx.s.charCodeAt(ctx.p + 7) === 45) {
    return parseDate(ctx, c, end);
  }
  if (ctx.s.charCodeAt(ctx.p + 2) === 58) {
    return parseTime(ctx, c, end);
  }
  return parseNumber(ctx, ctx.p, c, 0, end);
}
function parseNumber(ctx, startPtr, startChr, sign, endChr) {
  let c = startChr;
  let state = 0;
  let hasUnderscores = false;
  if (c === 105) {
    if (ctx.s.charCodeAt(++ctx.p) !== 110 || ctx.s.charCodeAt(++ctx.p) !== 102) TomlError.x("invalid value", ctx, startPtr);
    return ctx.p++, (sign || 1) / 0;
  }
  if (c === 110) {
    if (ctx.s.charCodeAt(++ctx.p) !== 97 || ctx.s.charCodeAt(++ctx.p) !== 110) TomlError.x("invalid value", ctx, startPtr);
    return ctx.p++, NaN;
  }
  if (c === 48) {
    if (++ctx.p >= ctx.s.length || isEndOfValue(c = ctx.s.charCodeAt(ctx.p), endChr)) return ctx.bi === true ? 0n : 0;
    if (!sign) {
      if (c === 120) return parseIntegerBaseN(ctx, startPtr, 16, endChr);else if (c === 98) return parseIntegerBaseN(ctx, startPtr, 2, endChr);else if (c === 111) return parseIntegerBaseN(ctx, startPtr, 8, endChr);
    }
    if (c === 46) state = 2;else if (c === 101 || c === 69) state = 4;else TomlError.x("illegal leading zero", ctx, startPtr);
  } else if (!isDigit(c)) TomlError.x("invalid value", ctx, startPtr);
  while (++ctx.p < ctx.s.length && (c = ctx.s.charCodeAt(ctx.p), !isEndOfValue(c, endChr))) {
    if (!state) state = 1;
    if (c === 95) {
      if (!(state & 1)) TomlError.x("illegal underscore", ctx);
      state += 11;
      hasUnderscores = true;
    } else if (state === 1 && c === 46) state = 2;else if ((state === 1 || state === 3) && (c === 101 || c === 69)) state = 4;else if (state === 4 && (c === 43 || c === 45)) {} else if (!isDigit(c)) TomlError.x(`illegal character in numeric literal`, ctx);else if (state > 9) state -= 11;else if (!(state & 1)) state++;
  }
  if (!state) {
    let val = (startChr - 48) * (sign || 1);
    return ctx.bi === true ? BigInt(val) : val;
  }
  if (!(state & 1)) TomlError.x("unfinished numeric value", ctx, startPtr);
  let str3 = ctx.s.slice(startPtr, ctx.p);
  if (hasUnderscores) str3 = str3.replaceAll("_", "");
  return state > 1 ? parseFloat(str3) : parseInteger(ctx, str3, 10, startPtr);
}
function parseIntegerBaseN(ctx, startPtr, base, endChr) {
  let c,
    underscore = 1;
  while (++ctx.p < ctx.s.length && (c = ctx.s.charCodeAt(ctx.p), !isEndOfValue(c, endChr))) {
    if (c === 95) {
      if (underscore & 1) TomlError.x("illegal underscore", ctx);
      underscore = 3;
    } else if (!isDigit(c, base)) TomlError.x(`illegal character in numeric literal`, ctx);else if (underscore & 1) underscore--;
  }
  if (underscore & 1) TomlError.x("unfinished numeric value", ctx);
  let str3 = ctx.s.slice(startPtr + 2, ctx.p);
  if (underscore) str3 = str3.replaceAll("_", "");
  return parseInteger(ctx, str3, base, startPtr);
}
function parseInteger(ctx, str3, base, startPtr) {
  if (ctx.bi !== true) int: {
    let val = parseInt(str3, base);
    if (!Number.isSafeInteger(val)) {
      if (ctx.bi) break int;
      TomlError.x("integer value cannot be represented losslessly", ctx, startPtr);
    }
    return val;
  }
  return base === 10 ? BigInt(str3) : BigInt((base === 2 ? "0b" : base === 8 ? "0o" : "0x") + str3);
}
function parseDate(ctx, c, endChr) {
  let startPtr = ctx.p++,
    unsafeSeparator;
  if (!isDigit(c) || !isDigit(ctx.s.charCodeAt(ctx.p++)) || !isDigit(ctx.s.charCodeAt(ctx.p++)) || !isDigit(ctx.s.charCodeAt(ctx.p++))) {
    return parseNumber(ctx, ctx.p = startPtr, c, 0, endChr);
  }
  ctx.p += 5;
  if (!isDigit(ctx.s.charCodeAt(ctx.p++))) TomlError.x("invalid date-time: date part is malformed", ctx, startPtr);
  if (ctx.p >= ctx.s.length || ((c = ctx.s.charCodeAt(ctx.p)) !== 32 || (unsafeSeparator = true, !isDigit(ctx.s.charCodeAt(ctx.p + 1)))) && c !== 84 && c !== 116) {
    let t2 = ctx.s.slice(startPtr, ctx.p);
    return readDate(ctx, t2, 3, false, startPtr);
  }
  if (ctx.s.charCodeAt(ctx.p += 3) !== 58) TomlError.x("invalid date-time: time part is malformed", ctx, startPtr);
  if (ctx.s.charCodeAt(ctx.p += 3) === 58) ctx.p += 3;
  if (ctx.s.charCodeAt(ctx.p) === 46) while (isDigit(ctx.s.charCodeAt(++ctx.p)));
  if (c = ctx.s.charCodeAt(ctx.p)) {
    if (c === 90 || c === 122) {
      let t2 = ctx.s.slice(startPtr, ++ctx.p);
      return readDate(ctx, t2, 1, unsafeSeparator, startPtr, "[+00:00]");
    }
    if (c === 43 || c === 45) {
      let t2 = ctx.s.slice(startPtr, ctx.p += 6);
      return readDate(ctx, t2, 1, unsafeSeparator, startPtr, !ctx.ld && "[" + ctx.s.slice(ctx.p - 6, ctx.p) + "]");
    }
  }
  let t = ctx.s.slice(startPtr, ctx.p);
  return readDate(ctx, t, 2, unsafeSeparator, startPtr);
}
function parseTime(ctx, c, endChr) {
  let start = ctx.p;
  if (!isDigit(c) || !isDigit(ctx.s.charCodeAt(++ctx.p))) {
    return parseNumber(ctx, --ctx.p, c, 0, endChr);
  }
  if (ctx.s.charCodeAt(ctx.p += 4) === 58) ctx.p += 3;
  if (ctx.s.charCodeAt(ctx.p) === 46) while (isDigit(ctx.s.charCodeAt(++ctx.p)));
  let t = ctx.s.slice(start, ctx.p);
  return readDate(ctx, t, 4, false, start);
}
function readDate(ctx, str3, type2, unsafeDelim, errPtr, temporalSuffix) {
  if (ctx.ld) {
    let date4 = new TomlDate(str3, type2, unsafeDelim);
    if (!date4.isValid()) TomlError.x("invalid date", ctx, errPtr);
    return date4;
  }
  try {
    if (temporalSuffix) str3 += temporalSuffix;
    switch (type2) {
      case 1:
        return Temporal.ZonedDateTime.from(str3);
      case 2:
        return Temporal.PlainDateTime.from(str3);
      case 3:
        return Temporal.PlainDate.from(str3);
      case 4:
        return Temporal.PlainTime.from(str3);
    }
  } catch (e) {
    TomlError.x(e instanceof Error ? e.message : "" + e, ctx, errPtr);
  }
}
var init_extract = __esm({
  "../../node_modules/.pnpm/smol-toml@1.9.0/node_modules/smol-toml/dist/extract.js"() {
    init_primitive();
    init_struct();
    init_error();
    init_date();
  }
});
function skipComment(ctx) {
  for (; ctx.p < ctx.s.length; ctx.p++) {
    let c = ctx.s.charCodeAt(ctx.p);
    if (c === 10) break;
    if (c === 13 && ctx.s.charCodeAt(ctx.p + 1) === 10) {
      ctx.p++;
      break;
    }
    if (c < 32 && c !== 9 || c === 127) {
      TomlError.x("control characters are not allowed in comments", ctx);
    }
  }
}
function skipVoid(ctx, banNewLines, banComments) {
  let c;
  while (ctx.p < ctx.s.length) {
    while (ctx.p < ctx.s.length && ((c = ctx.s.charCodeAt(ctx.p)) === 32 || c === 9 || !banNewLines && (c === 10 || c === 13 && ctx.s.charCodeAt(ctx.p + 1) === 10))) ctx.p++;
    if (banComments || c !== 35) break;
    skipComment(ctx);
  }
}
var init_util2 = __esm({
  "../../node_modules/.pnpm/smol-toml@1.9.0/node_modules/smol-toml/dist/util.js"() {
    init_error();
  }
});
function parseKey(ctx, end = 61) {
  let startPtr;
  let state = 0;
  let parsed = [];
  let sliceStart;
  let c = ctx.s.charCodeAt(startPtr = ctx.p);
  do {
    if (c === end) {
      if (!state) TomlError.x("unexpected end of key", ctx);
      if (state === 1) parsed.push(ctx.s.slice(sliceStart, ctx.p));
      return ctx.p++, parsed;
    } else if (c === 46) {
      if (!state) TomlError.x("illegal empty bare key", ctx);
      if (state === 1) parsed.push(ctx.s.slice(sliceStart, ctx.p));
      state = 0;
    } else if (!state && (c === 34 || c === 39)) {
      if (c === ctx.s.charCodeAt(ctx.p + 1) && c === ctx.s.charCodeAt(ctx.p + 2)) TomlError.x("illegal quoted key: multiline strings are not allowed", ctx);
      parsed.push(parseString(ctx));
      state = 2;
      ctx.p--;
    } else if (c === 32 || c === 9) {
      if (state === 1) {
        parsed.push(ctx.s.slice(sliceStart, ctx.p));
        state = 2;
      }
    } else if (state === 2 || c < 48 && c !== 45 || c > 57 && c < 65 || c > 90 && c < 97 && c !== 95 || c > 122) {
      TomlError.x("illegal character in key", ctx);
    } else if (!state) {
      state = 1;
      sliceStart = ctx.p;
    }
  } while (c = ctx.s.charCodeAt(++ctx.p));
  TomlError.x("incomplete key-value: cannot find end of key", ctx, startPtr);
}