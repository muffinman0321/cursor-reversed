function connectErrorFromNodeReason(reason) {
  let code = Code.Internal;
  const chain = unwrapNodeErrorChain(reason).map(getNodeErrorProps);
  if (chain.some(p2 => p2.code == "ERR_STREAM_WRITE_AFTER_END")) {
    code = Code.Aborted;
  } else if (chain.some(p2 => p2.code == "ERR_STREAM_DESTROYED" || p2.code == "ERR_HTTP2_INVALID_STREAM" || p2.code == "ECONNRESET")) {
    code = Code.Aborted;
  } else if (chain.some(p2 => p2.code == "ETIMEDOUT" || p2.code == "ENOTFOUND" || p2.code == "EAI_AGAIN" || p2.code == "ECONNREFUSED")) {
    code = Code.Unavailable;
  }
  const ce2 = ConnectError.from(reason, code);
  if (ce2 !== reason) {
    ce2.cause = reason;
  }
  return ce2;
}
function unwrapNodeErrorChain(reason) {
  const chain = [];
  for (;;) {
    if (!(reason instanceof Error)) {
      break;
    }
    if (chain.includes(reason)) {
      break;
    }
    chain.push(reason);
    if (!("cause" in reason)) {
      break;
    }
    reason = reason.cause;
  }
  return chain;
}
function getNodeErrorProps(reason) {
  const props = {};
  if (reason instanceof Error) {
    if ("code" in reason && typeof reason.code == "string") {
      props.code = reason.code;
    }
    if ("syscall" in reason && typeof reason.syscall == "string") {
      props.syscall = reason.syscall;
    }
  }
  return props;
}
function connectErrorFromH2ResetCode(rstCode) {
  switch (rstCode) {
    case H2Code.PROTOCOL_ERROR:
    case H2Code.INTERNAL_ERROR:
    case H2Code.FLOW_CONTROL_ERROR:
    case H2Code.SETTINGS_TIMEOUT:
    case H2Code.FRAME_SIZE_ERROR:
    case H2Code.COMPRESSION_ERROR:
    case H2Code.CONNECT_ERROR:
      return new ConnectError(`http/2 stream closed with error code ${H2Code[rstCode]} (0x${rstCode.toString(16)})`, Code.Internal);
    case H2Code.REFUSED_STREAM:
      return new ConnectError(`http/2 stream closed with error code ${H2Code[rstCode]} (0x${rstCode.toString(16)})`, Code.Unavailable);
    case H2Code.CANCEL:
      return new ConnectError(`http/2 stream closed with error code ${H2Code[rstCode]} (0x${rstCode.toString(16)})`, Code.Canceled);
    case H2Code.ENHANCE_YOUR_CALM:
      return new ConnectError(`http/2 stream closed with error code ${H2Code[rstCode]} (0x${rstCode.toString(16)})`, Code.ResourceExhausted);
    case H2Code.INADEQUATE_SECURITY:
      return new ConnectError(`http/2 stream closed with error code ${H2Code[rstCode]} (0x${rstCode.toString(16)})`, Code.PermissionDenied);
    case H2Code.HTTP_1_1_REQUIRED:
      return new ConnectError(`http/2 stream closed with error code ${H2Code[rstCode]} (0x${rstCode.toString(16)})`, Code.PermissionDenied);
    case H2Code.STREAM_CLOSED:
    default:
      break;
  }
  return void 0;
}
var H2Code;
var init_node_error = __esm({
  "../../node_modules/.pnpm/@connectrpc+connect-node@1._823a5dd3332e9a1ff4496b8b5fbf8439/node_modules/@connectrpc/connect-node/dist/esm/node-error.js"() {
    init_esm3();
    (function (H2Code2) {
      H2Code2[H2Code2["PROTOCOL_ERROR"] = 1] = "PROTOCOL_ERROR";
      H2Code2[H2Code2["INTERNAL_ERROR"] = 2] = "INTERNAL_ERROR";
      H2Code2[H2Code2["FLOW_CONTROL_ERROR"] = 3] = "FLOW_CONTROL_ERROR";
      H2Code2[H2Code2["SETTINGS_TIMEOUT"] = 4] = "SETTINGS_TIMEOUT";
      H2Code2[H2Code2["STREAM_CLOSED"] = 5] = "STREAM_CLOSED";
      H2Code2[H2Code2["FRAME_SIZE_ERROR"] = 6] = "FRAME_SIZE_ERROR";
      H2Code2[H2Code2["REFUSED_STREAM"] = 7] = "REFUSED_STREAM";
      H2Code2[H2Code2["CANCEL"] = 8] = "CANCEL";
      H2Code2[H2Code2["COMPRESSION_ERROR"] = 9] = "COMPRESSION_ERROR";
      H2Code2[H2Code2["CONNECT_ERROR"] = 10] = "CONNECT_ERROR";
      H2Code2[H2Code2["ENHANCE_YOUR_CALM"] = 11] = "ENHANCE_YOUR_CALM";
      H2Code2[H2Code2["INADEQUATE_SECURITY"] = 12] = "INADEQUATE_SECURITY";
      H2Code2[H2Code2["HTTP_1_1_REQUIRED"] = 13] = "HTTP_1_1_REQUIRED";
    })(H2Code || (H2Code = {}));
  }
});
function wrapZLibErrors(promise, readMaxBytes) {
  return promise.catch(e => {
    const props = getNodeErrorProps(e);
    let code = Code.Internal;
    let message = "decompression failed";
    switch (props.code) {
      case "ERR_BUFFER_TOO_LARGE":
        code = Code.ResourceExhausted;
        message = `message is larger than configured readMaxBytes ${readMaxBytes} after decompression`;
        break;
      case "Z_DATA_ERROR":
      case "ERR_PADDING_2":
        code = Code.InvalidArgument;
        break;
      default:
        if (props.code !== void 0 && props.code.startsWith("ERR__ERROR_FORMAT_")) {
          code = Code.InvalidArgument;
        }
        break;
    }
    return Promise.reject(new ConnectError(message, code, void 0, void 0, e));
  });
}
var zlib, import_util4, gzip2, gunzip2, brotliCompress2, brotliDecompress2, compressionGzip, compressionBrotli;
var init_compression2 = __esm({
  "../../node_modules/.pnpm/@connectrpc+connect-node@1._823a5dd3332e9a1ff4496b8b5fbf8439/node_modules/@connectrpc/connect-node/dist/esm/compression.js"() {
    zlib = __toESM(require("zlib"), 1);
    import_util4 = require("util");
    init_esm3();
    init_node_error();
    gzip2 = (0, import_util4.promisify)(zlib.gzip);
    gunzip2 = (0, import_util4.promisify)(zlib.gunzip);
    brotliCompress2 = (0, import_util4.promisify)(zlib.brotliCompress);
    brotliDecompress2 = (0, import_util4.promisify)(zlib.brotliDecompress);
    compressionGzip = {
      name: "gzip",
      compress(bytes) {
        return gzip2(bytes, {});
      },
      decompress(bytes, readMaxBytes) {
        if (bytes.length == 0) {
          return Promise.resolve(new Uint8Array(0));
        }
        return wrapZLibErrors(gunzip2(bytes, {
          maxOutputLength: readMaxBytes
        }), readMaxBytes);
      }
    };
    compressionBrotli = {
      name: "br",
      compress(bytes) {
        return brotliCompress2(bytes, {});
      },
      decompress(bytes, readMaxBytes) {
        if (bytes.length == 0) {
          return Promise.resolve(new Uint8Array(0));
        }
        return wrapZLibErrors(brotliDecompress2(bytes, {
          maxOutputLength: readMaxBytes
        }), readMaxBytes);
      }
    };
  }
});
function nodeHeaderToWebHeader(nodeHeaders) {
  const header = new Headers();
  for (const [k2, v2] of Object.entries(nodeHeaders)) {
    if (k2.startsWith(":")) {
      continue;
    }
    if (v2 === void 0) {
      continue;
    }
    if (typeof v2 == "string") {
      header.append(k2, v2);
    } else if (typeof v2 == "number") {
      header.append(k2, String(v2));
    } else {
      for (const e of v2) {
        header.append(k2, e);
      }
    }
  }
  return header;
}
function webHeaderToNodeHeaders(headersInit, defaultNodeHeaders) {
  if (headersInit === void 0 && defaultNodeHeaders === void 0) {
    return void 0;
  }
  const o = Object.create(null);
  if (defaultNodeHeaders !== void 0) {
    for (const [key, value] of Object.entries(defaultNodeHeaders)) {
      if (Array.isArray(value)) {
        o[key] = value.concat();
      } else if (value !== void 0) {
        o[key] = value;
      }
    }
  }
  if (headersInit !== void 0) {
    if (Array.isArray(headersInit)) {
      for (const [key, value] of headersInit) {
        appendWebHeader(o, key, value);
      }
    } else if ("forEach" in headersInit) {
      if (typeof headersInit.forEach == "function") {
        headersInit.forEach((value, key) => {
          appendWebHeader(o, key, value);
        });
      }
    } else {
      for (const [key, value] of Object.entries(headersInit)) {
        appendWebHeader(o, key, value);
      }
    }
  }
  return o;
}
function appendWebHeader(o, key, value) {
  key = key.toLowerCase();
  const existing = o[key];
  if (Array.isArray(existing)) {
    existing.push(value);
  } else if (existing === void 0) {
    o[key] = value;
  } else {
    o[key] = [existing.toString(), value];
  }
}
var init_node_universal_header = __esm({
  "../../node_modules/.pnpm/@connectrpc+connect-node@1._823a5dd3332e9a1ff4496b8b5fbf8439/node_modules/@connectrpc/connect-node/dist/esm/node-universal-header.js"() {}
});
function closed() {
  return {
    t: "closed"
  };
}
function error(reason) {
  return {
    t: "error",
    reason
  };
}
function closedOrError(reason) {
  const isCancel = reason instanceof ConnectError && ConnectError.from(reason).code == Code.Canceled;
  return isCancel ? closed() : error(reason);
}
function connect2(authority, http2SessionOptions) {
  let resolve31;
  let reject2;
  const conn = new Promise((res, rej) => {
    resolve31 = res;
    reject2 = rej;
  });
  const newConn = http2.connect(authority, http2SessionOptions);
  newConn.on("connect", onConnect);
  newConn.on("error", onError);
  function onConnect() {
    resolve31 === null || resolve31 === void 0 ? void 0 : resolve31(newConn);
    cleanup();
  }
  function onError(err) {
    reject2 === null || reject2 === void 0 ? void 0 : reject2(connectErrorFromNodeReason(err));
    cleanup();
  }
  function cleanup() {
    newConn.off("connect", onConnect);
    newConn.off("error", onError);
  }
  return {
    t: "connecting",
    conn,
    abort(reason) {
      if (!newConn.destroyed) {
        newConn.destroy(void 0, http2.constants.NGHTTP2_CANCEL);
      }
      reject2 === null || reject2 === void 0 ? void 0 : reject2(reason);
    },
    onExitState() {
      cleanup();
    }
  };
}
function ready(conn, options2) {
  var _b2, _c;
  assertSessionOpen(conn);
  if (conn.encrypted === true && conn.alpnProtocol !== "h2") {
    var socket = conn.socket;
    var getPeerCertificate = socket === null || socket === void 0 ? void 0 : socket.getPeerCertificate;
    var issuer = typeof getPeerCertificate === "function" ? (_c = (_b2 = getPeerCertificate.call(socket)) === null || _b2 === void 0 ? void 0 : _b2.issuer) === null || _c === void 0 ? void 0 : _c.CN : void 0;
    if (!conn.destroyed) {
      conn.destroy();
    }
    return {
      t: "unavailable",
      issuer
    };
  }
  conn.unref();
  let lastAliveAt = Date.now();
  let streamCount = 0;
  let pingIntervalId;
  let pingTimeoutId;
  let receivedGoAway = false;
  let receivedGoAwayEnhanceYourCalmTooManyPings = false;
  let cleanedUp = false;
  let idleTimeoutId;
  resetIdleTimeout();
  const state = {
    t: "ready",
    conn,
    streamCount() {
      return streamCount;
    },
    requiresVerify() {
      const elapsedMs2 = Date.now() - lastAliveAt;
      return elapsedMs2 > options2.pingIntervalMs;
    },
    isShuttingDown() {
      return receivedGoAway;
    },
    onClose: void 0,
    onError: void 0,
    registerRequest(stream3) {
      streamCount++;
      if (streamCount == 1) {
        conn.ref();
        resetPingInterval();
        stopIdleTimeout();
      }
      stream3.once("response", () => {
        lastAliveAt = Date.now();
        resetPingInterval();
      });
      stream3.once("close", () => {
        streamCount--;
        if (streamCount == 0) {
          conn.unref();
          resetPingInterval();
          resetIdleTimeout();
        }
      });
    },
    responseByteRead(stream3) {
      if (stream3.session !== conn) {
        return;
      }
      if (conn.closed || conn.destroyed) {
        return;
      }
      if (streamCount <= 0) {
        return;
      }
      lastAliveAt = Date.now();
      resetPingInterval();
    },
    verify() {
      conn.ref();
      return new Promise(resolve31 => {
        let settled = false;
        const finish = success => {
          if (settled) {
            return;
          }
          settled = true;
          clearTimeout(verifyTimeoutId);
          conn.off("error", onFail);
          conn.off("close", onFail);
          if (success && streamCount == 0) {
            conn.unref();
          }
          resolve31(success);
        };
        const onFail = () => finish(false);
        conn.on("error", onFail);
        conn.on("close", onFail);
        const verifyTimeoutId = safeSetTimeout(() => {
          state.abort(new ConnectError("PING timed out", Code.Unavailable));
          finish(false);
        }, options2.pingTimeoutMs);
        commonPing(() => finish(true));
      });
    },
    abort(reason) {
      if (!conn.destroyed) {
        conn.once("error", () => {});
        conn.destroy(reason, http2.constants.NGHTTP2_CANCEL);
      }
    },
    onExitState() {
      if (state.isShuttingDown()) {
        return;
      }
      cleanup();
      this.onError = void 0;
      this.onClose = void 0;
    }
  };
  function resetPingInterval() {
    stopPingInterval();
    if (cleanedUp || conn.destroyed) {
      return;
    }
    if (streamCount > 0 || options2.pingIdleConnection) {
      pingIntervalId = safeSetTimeout(onPingInterval, options2.pingIntervalMs);
    }
  }
  function stopPingInterval() {
    clearTimeout(pingIntervalId);
    clearTimeout(pingTimeoutId);
  }
  function onPingInterval() {
    commonPing(resetPingInterval);
  }
  function commonPing(onSuccess) {
    clearTimeout(pingTimeoutId);
    if (conn.destroyed) {
      return;
    }
    pingTimeoutId = safeSetTimeout(() => {
      conn.destroy(new ConnectError("PING timed out", Code.Unavailable), http2.constants.NGHTTP2_CANCEL);
    }, options2.pingTimeoutMs);
    try {
      pingSession(onSuccess);
    } catch (_a18) {
      clearTimeout(pingTimeoutId);
    }
  }
  function pingSession(onSuccess) {
    conn.ping((err, duration3) => {
      clearTimeout(pingTimeoutId);
      if (err !== null) {
        return;
      }
      if (duration3 > options2.pingTimeoutMs) {
        conn.destroy(new ConnectError("PING timed out", Code.Unavailable), http2.constants.NGHTTP2_CANCEL);
        return;
      }
      lastAliveAt = Date.now();
      onSuccess();
    });
  }
  function stopIdleTimeout() {
    clearTimeout(idleTimeoutId);
  }
  function resetIdleTimeout() {
    if (cleanedUp || conn.destroyed) {
      return;
    }
    idleTimeoutId = safeSetTimeout(onIdleTimeout, options2.idleConnectionTimeoutMs);
  }
  function onIdleTimeout() {
    conn.close();
    onClose();
  }
  function onGoaway(errorCode3, lastStreamID, opaqueData) {
    receivedGoAway = true;
    const tooManyPingsAscii = Buffer.from("too_many_pings", "ascii");
    if (errorCode3 === http2.constants.NGHTTP2_ENHANCE_YOUR_CALM && opaqueData != null && opaqueData.equals(tooManyPingsAscii)) {
      options2.pingIntervalMs = options2.pingIntervalMs * 2;
      receivedGoAwayEnhanceYourCalmTooManyPings = true;
    }
    if (errorCode3 === http2.constants.NGHTTP2_NO_ERROR) {
      const nodeMajor = parseInt(process.versions.node.split(".")[0], 10);
      if (streamCount == 0 && nodeMajor >= 18) {
        conn.destroy(new ConnectError("received GOAWAY without any open streams", Code.Canceled), http2.constants.NGHTTP2_NO_ERROR);
      }
    }
  }
  function onClose() {
    var _a18;
    cleanup();
    (_a18 = state.onClose) === null || _a18 === void 0 ? void 0 : _a18.call(state);
  }
  function onError(err) {
    var _a18, _b3;
    cleanup();
    if (receivedGoAwayEnhanceYourCalmTooManyPings) {
      const ce2 = new ConnectError(`http/2 connection closed with error code ENHANCE_YOUR_CALM (0x${http2.constants.NGHTTP2_ENHANCE_YOUR_CALM.toString(16)}), too_many_pings, doubled the interval`, Code.ResourceExhausted);
      (_a18 = state.onError) === null || _a18 === void 0 ? void 0 : _a18.call(state, ce2);
    } else {
      (_b3 = state.onError) === null || _b3 === void 0 ? void 0 : _b3.call(state, connectErrorFromNodeReason(err));
    }
  }
  function cleanup() {
    cleanedUp = true;
    stopPingInterval();
    stopIdleTimeout();
    conn.off("error", onError);
    conn.off("close", onClose);
    conn.off("goaway", onGoaway);
  }
  conn.on("error", onError);
  conn.on("close", onClose);
  conn.on("goaway", onGoaway);
  return state;
}
function safeSetTimeout(callback, ms2) {
  if (ms2 > 2147483647) {
    return;
  }
  return setTimeout(callback, ms2).unref();
}
function assertSessionOpen(conn) {
  if (conn.connecting) {
    throw new ConnectError("expected open session, but it is connecting", Code.Internal);
  }
  if (conn.destroyed) {
    throw new ConnectError("expected open session, but it is destroyed", Code.Internal);
  }
  if (conn.closed) {
    throw new ConnectError("expected open session, but it is closed", Code.Internal);
  }
}
var http2, Http2SessionManager;
var init_http2_session_manager = __esm({
  "../../node_modules/.pnpm/@connectrpc+connect-node@1._823a5dd3332e9a1ff4496b8b5fbf8439/node_modules/@connectrpc/connect-node/dist/esm/http2-session-manager.js"() {
    http2 = __toESM(require("http2"), 1);
    init_esm3();
    init_node_error();
    Http2SessionManager = class {
      state() {
        if (this.s.t == "ready") {
          if (this.verifying !== void 0) {
            return "verifying";
          }
          return this.s.streamCount() > 0 ? "open" : "idle";
        }
        return this.s.t;
      }
      error() {
        if (this.s.t == "error") {
          return this.s.reason;
        }
        return void 0;
      }
      constructor(url2, pingOptions, http2SessionOptions) {
        var _a18, _b2, _c, _d;
        this.s = closed();
        this.shuttingDown = [];
        this.authority = new URL(url2).origin;
        this.http2SessionOptions = http2SessionOptions;
        this.options = {
          pingIntervalMs: (_a18 = pingOptions === null || pingOptions === void 0 ? void 0 : pingOptions.pingIntervalMs) !== null && _a18 !== void 0 ? _a18 : Number.POSITIVE_INFINITY,
          pingTimeoutMs: (_b2 = pingOptions === null || pingOptions === void 0 ? void 0 : pingOptions.pingTimeoutMs) !== null && _b2 !== void 0 ? _b2 : 1e3 * 15,
          pingIdleConnection: (_c = pingOptions === null || pingOptions === void 0 ? void 0 : pingOptions.pingIdleConnection) !== null && _c !== void 0 ? _c : false,
          idleConnectionTimeoutMs: (_d = pingOptions === null || pingOptions === void 0 ? void 0 : pingOptions.idleConnectionTimeoutMs) !== null && _d !== void 0 ? _d : 1e3 * 60 * 15
        };
      }
      async connect() {
        try {
          const ready2 = await this.gotoReady();
          return ready2.streamCount() > 0 ? "open" : "idle";
        } catch (e) {
          return "error";
        }
      }
      async request(method, path57, headers, options2) {
        for (;;) {
          const ready2 = await this.gotoReady();
          try {
            const stream3 = ready2.conn.request(Object.assign(Object.assign({}, headers), {
              ":method": method,
              ":path": path57
            }), options2);
            ready2.registerRequest(stream3);
            return stream3;
          } catch (e) {
            if (ready2.conn.closed || ready2.conn.destroyed) {
              continue;
            }
            throw e;
          }
        }
      }
      notifyResponseByteRead(stream3) {
        if (this.s.t == "ready") {
          this.s.responseByteRead(stream3);
        }
        for (const s3 of this.shuttingDown) {
          s3.responseByteRead(stream3);
        }
      }
      abort(reason) {
        var _a18, _b2, _c;
        const err = reason !== null && reason !== void 0 ? reason : new ConnectError("connection aborted", Code.Canceled);
        (_b2 = (_a18 = this.s).abort) === null || _b2 === void 0 ? void 0 : _b2.call(_a18, err);
        for (const s3 of this.shuttingDown) {
          (_c = s3.abort) === null || _c === void 0 ? void 0 : _c.call(s3, err);
        }
        this.setState(closedOrError(err));
      }
      abortCurrent(reason) {
        var _a18, _b2;
        const current = this.s;
        if (current.t === "ready" && current.isShuttingDown()) {
          return;
        }
        const err = reason !== null && reason !== void 0 ? reason : new ConnectError("connection aborted", Code.Canceled);
        (_b2 = (_a18 = current).abort) === null || _b2 === void 0 ? void 0 : _b2.call(_a18, err);
      }
      captureSessions() {
        const targets = [];
        if (typeof this.s.abort === "function") {
          targets.push(this.s);
        }
        for (const s3 of this.shuttingDown) {
          if (targets.indexOf(s3) === -1) {
            targets.push(s3);
          }
        }
        return targets;
      }
      async gotoReady() {
        var _a18;
        if (this.s.t == "ready") {
          if (this.s.isShuttingDown() || this.s.conn.closed || this.s.conn.destroyed) {
            this.setState(connect2(this.authority, this.http2SessionOptions));
          } else if (this.s.requiresVerify()) {
            await this.verify(this.s);
          }
        } else if (this.s.t == "closed" || this.s.t == "error") {
          this.setState(connect2(this.authority, this.http2SessionOptions));
        }
        while (this.s.t !== "ready") {
          if (this.s.t === "error") {
            throw this.s.reason;
          }
          if (this.s.t === "unavailable") {
            throw new ConnectError("expected h2 session, but ALPN protocol failed to negotiate", Code.Unavailable, {
              "authority": this.authority,
              "issuer": (_a18 = this.s.issuer) !== null && _a18 !== void 0 ? _a18 : "unknown"
            });
          }
          if (this.s.t === "connecting") {
            await this.s.conn;
          }
        }
        return this.s;
      }
      setState(state) {
        var _a18, _b2;
        (_b2 = (_a18 = this.s).onExitState) === null || _b2 === void 0 ? void 0 : _b2.call(_a18);
        if (this.s.t == "ready" && this.s.isShuttingDown()) {
          const sd = this.s;
          this.shuttingDown.push(sd);
          sd.onClose = sd.onError = () => {
            const i = this.shuttingDown.indexOf(sd);
            if (i !== -1) {
              this.shuttingDown.splice(i, 1);
            }
          };
        }
        switch (state.t) {
          case "connecting":
            state.conn.then(value => {
              this.setState(ready(value, this.options));
            }, reason => {
              this.setState(closedOrError(reason));
            });
            break;
          case "ready":
            state.onClose = () => this.setState(closed());
            state.onError = err => this.setState(closedOrError(err));
            break;
          case "closed":
            break;
          case "error":
            break;
          case "unavailable":
            break;
        }
        this.s = state;
      }
      verify(stateReady) {
        if (this.verifying !== void 0) {
          return this.verifying;
        }
        this.verifying = stateReady.verify().then(success => {
          if (success) {
            return;
          }
          this.setState(connect2(this.authority, this.http2SessionOptions));
        }, reason => {
          this.setState(closedOrError(reason));
        }).finally(() => {
          this.verifying = void 0;
        });
        return this.verifying;
      }
    };
  }
});
function createNodeHttpClient(options2) {
  var _a18;
  if (options2.httpVersion == "1.1") {
    return createNodeHttp1Client(options2.nodeOptions);
  }
  const sessionProvider = (_a18 = options2.sessionProvider) !== null && _a18 !== void 0 ? _a18 : url2 => new Http2SessionManager(url2);
  return createNodeHttp2Client(sessionProvider);
}
function createNodeHttp1Client(httpOptions) {
  return async function request3(req) {
    const sentinel = createSentinel(req.signal);
    return new Promise((resolve31, reject2) => {
      sentinel.catch(e => {
        reject2(e);
      });
      h1Request(sentinel, req.url, Object.assign(Object.assign({}, httpOptions), {
        headers: webHeaderToNodeHeaders(req.header, httpOptions === null || httpOptions === void 0 ? void 0 : httpOptions.headers),
        method: req.method
      }), request4 => {
        void sinkRequest(req, request4, sentinel);
        request4.on("response", response => {
          var _a18;
          response.on("error", sentinel.reject);
          sentinel.catch(reason => response.destroy(connectErrorFromNodeReason(reason)));
          const trailer = new Headers();
          resolve31({
            status: (_a18 = response.statusCode) !== null && _a18 !== void 0 ? _a18 : 0,
            header: nodeHeaderToWebHeader(response.headers),
            body: h1ResponseIterable(sentinel, response, trailer),
            trailer
          });
        });
      });
    });
  };
}
function createNodeHttp2Client(sessionProvider) {
  return function request3(req) {
    const sentinel = createSentinel(req.signal);
    const sessionManager = sessionProvider(req.url);
    return new Promise((resolve31, reject2) => {
      sentinel.catch(e => {
        reject2(e);
      });
      h2Request(sentinel, sessionManager, req.url, req.method, webHeaderToNodeHeaders(req.header), {}, stream3 => {
        void sinkRequest(req, stream3, sentinel);
        stream3.on("response", headers => {
          var _a18;
          const response = {
            status: (_a18 = headers[":status"]) !== null && _a18 !== void 0 ? _a18 : 0,
            header: nodeHeaderToWebHeader(headers),
            body: h2ResponseIterable(sentinel, stream3, sessionManager),
            trailer: h2ResponseTrailer(stream3)
          };
          resolve31(response);
        });
      });
    });
  };
}
function h1Request(sentinel, url2, options2, onRequest) {
  let request3;
  if (new URL(url2).protocol.startsWith("https")) {
    request3 = https.request(url2, options2);
  } else {
    request3 = http.request(url2, options2);
  }
  sentinel.catch(reason => request3.destroy(connectErrorFromNodeReason(reason)));
  request3.flushHeaders();
  request3.on("error", sentinel.reject);
  request3.on("socket", function onRequestSocket(socket) {
    function onSocketConnect() {
      socket.off("connect", onSocketConnect);
      onRequest(request3);
    }
    if (socket.readyState === "open") {
      onRequest(request3);
    } else {
      socket.on("connect", onSocketConnect);
    }
  });
}
function h1ResponseIterable(sentinel, response, trailer) {
  const inner = response[Symbol.asyncIterator]();
  return {
    [Symbol.asyncIterator]() {
      return {
        async next() {
          let r;
          try {
            r = await inner.next();
          } catch (e) {
            if (sentinel.isRejected()) {
              await sentinel;
            }
            throw e;
          }
          if (r.done === true) {
            nodeHeaderToWebHeader(response.trailers).forEach((value, key) => {
              trailer.set(key, value);
            });
            sentinel.resolve();
            await sentinel;
          }
          return r;
        },
        throw(e) {
          sentinel.reject(e);
          throw e;
        }
      };
    }
  };
}
function h2Request(sentinel, sm, url2, method, headers, options2, onStream) {
  const requestUrl = new URL(url2);
  if (requestUrl.origin !== sm.authority) {
    const message = `cannot make a request to ${requestUrl.origin}: the http2 session is connected to ${sm.authority}`;
    sentinel.reject(new ConnectError(message, Code.Internal));
    return;
  }
  sm.request(method, requestUrl.pathname + requestUrl.search, headers, {}).then(stream3 => {
    sentinel.catch(reason => {
      if (stream3.closed) {
        return;
      }
      const rstCode = reason instanceof ConnectError && reason.code == Code.Canceled ? H2Code.CANCEL : H2Code.INTERNAL_ERROR;
      return new Promise(resolve31 => stream3.close(rstCode, resolve31));
    });
    stream3.on("error", function h2StreamError(e) {
      if (stream3.writableEnded && unwrapNodeErrorChain(e).map(getNodeErrorProps).some(p2 => p2.code == "ERR_STREAM_WRITE_AFTER_END")) {
        return;
      }
      sentinel.reject(e);
    });
    stream3.on("close", function h2StreamClose() {
      const err = connectErrorFromH2ResetCode(stream3.rstCode);
      if (err) {
        sentinel.reject(err);
      }
    });
    onStream(stream3);
  }, reason => {
    sentinel.reject(reason);
  });
}
function h2ResponseTrailer(response) {
  const trailer = new Headers();
  response.on("trailers", args => {
    nodeHeaderToWebHeader(args).forEach((value, key) => {
      trailer.set(key, value);
    });
  });
  return trailer;
}
function h2ResponseIterable(sentinel, response, sm) {
  const inner = response[Symbol.asyncIterator]();
  return {
    [Symbol.asyncIterator]() {
      return {
        async next() {
          let r;
          try {
            r = await inner.next();
          } catch (e) {
            if (sentinel.isRejected()) {
              await sentinel;
            }
            throw e;
          }
          if (r.done === true) {
            sentinel.resolve();
            await sentinel;
          }
          sm === null || sm === void 0 ? void 0 : sm.notifyResponseByteRead(response);
          return r;
        },
        throw(e) {
          sentinel.reject(e);
          throw e;
        }
      };
    }
  };
}
async function sinkRequest(request3, nodeRequest, sentinel) {
  if (request3.body === void 0) {
    await new Promise(resolve31 => nodeRequest.end(resolve31));
    return;
  }
  const it2 = request3.body[Symbol.asyncIterator]();
  return new Promise(resolve31 => {
    writeNext();
    function writeNext() {
      if (sentinel.isRejected()) {
        return;
      }
      it2.next().then(r => {
        if (r.done === true) {
          nodeRequest.end(resolve31);
          return;
        }
        nodeRequest.write(r.value, "binary", function (e) {
          if (e === null || e === void 0) {
            writeNext();
            return;
          }
          if (it2.throw !== void 0) {
            it2.throw(connectErrorFromNodeReason(e)).catch(() => {});
          }
          if (nodeRequest.writableEnded && unwrapNodeErrorChain(e).map(getNodeErrorProps).some(p2 => p2.code == "ERR_STREAM_WRITE_AFTER_END")) {
            return;
          }
          sentinel.reject(e);
        });
      }, e => {
        sentinel.reject(e);
      });
    }
  });
}
function createSentinel(signal) {
  let res;
  let rej;
  let resolved = false;
  let rejected = false;
  const p2 = new Promise((resolve31, reject2) => {
    res = resolve31;
    rej = reject2;
  });
  const c = {
    resolve() {
      if (!resolved && !rejected) {
        resolved = true;
        res === null || res === void 0 ? void 0 : res();
      }
    },
    isResolved() {
      return resolved;
    },
    reject(reason) {
      if (!resolved && !rejected) {
        rejected = true;
        rej === null || rej === void 0 ? void 0 : rej(connectErrorFromNodeReason(reason));
      }
    },
    isRejected() {
      return rejected;
    },
    async race(promise) {
      const r = await Promise.race([promise, p2]);
      if (r === void 0 && resolved) {
        throw new ConnectError("sentinel completed early", Code.Internal);
      }
      return r;
    }
  };
  const s3 = Object.assign(p2, c);
  function onSignalAbort() {
    c.reject(getAbortSignalReason(this));
  }
  if (signal) {
    if (signal.aborted) {
      c.reject(getAbortSignalReason(signal));
    } else {
      signal.addEventListener("abort", onSignalAbort);
    }
    p2.finally(() => signal.removeEventListener("abort", onSignalAbort)).catch(() => {});
  }
  return s3;
}
var http, https;
var init_node_universal_client = __esm({
  "../../node_modules/.pnpm/@connectrpc+connect-node@1._823a5dd3332e9a1ff4496b8b5fbf8439/node_modules/@connectrpc/connect-node/dist/esm/node-universal-client.js"() {
    http = __toESM(require("http"), 1);
    https = __toESM(require("https"), 1);
    init_esm3();
    init_node_universal_header();
    init_node_error();
    init_protocol();
    init_http2_session_manager();
  }
});
function validateNodeTransportOptions(options2) {
  var _a18, _b2, _c, _d;
  let httpClient;
  if (options2.httpVersion == "2") {
    let sessionManager;
    if (options2.sessionManager) {
      sessionManager = options2.sessionManager;
    } else {
      sessionManager = new Http2SessionManager(options2.baseUrl, {
        pingIntervalMs: options2.pingIntervalMs,
        pingIdleConnection: options2.pingIdleConnection,
        pingTimeoutMs: options2.pingTimeoutMs,
        idleConnectionTimeoutMs: options2.idleConnectionTimeoutMs
      }, options2.nodeOptions);
    }
    httpClient = createNodeHttpClient({
      httpVersion: "2",
      sessionProvider: () => sessionManager
    });
  } else {
    httpClient = createNodeHttpClient({
      httpVersion: "1.1",
      nodeOptions: options2.nodeOptions
    });
  }
  return Object.assign(Object.assign(Object.assign({}, options2), {
    httpClient,
    useBinaryFormat: (_a18 = options2.useBinaryFormat) !== null && _a18 !== void 0 ? _a18 : true,
    interceptors: (_b2 = options2.interceptors) !== null && _b2 !== void 0 ? _b2 : [],
    sendCompression: (_c = options2.sendCompression) !== null && _c !== void 0 ? _c : null,
    acceptCompression: (_d = options2.acceptCompression) !== null && _d !== void 0 ? _d : [compressionGzip, compressionBrotli]
  }), validateReadWriteMaxBytes(options2.readMaxBytes, options2.writeMaxBytes, options2.compressMinBytes));
}
var init_node_transport_options = __esm({
  "../../node_modules/.pnpm/@connectrpc+connect-node@1._823a5dd3332e9a1ff4496b8b5fbf8439/node_modules/@connectrpc/connect-node/dist/esm/node-transport-options.js"() {
    init_protocol();
    init_compression2();
    init_node_universal_client();
    init_http2_session_manager();
  }
});
var init_grpc_web_transport = __esm({
  "../../node_modules/.pnpm/@connectrpc+connect-node@1._823a5dd3332e9a1ff4496b8b5fbf8439/node_modules/@connectrpc/connect-node/dist/esm/grpc-web-transport.js"() {
    init_node_transport_options();
  }
});
var init_grpc_transport = __esm({
  "../../node_modules/.pnpm/@connectrpc+connect-node@1._823a5dd3332e9a1ff4496b8b5fbf8439/node_modules/@connectrpc/connect-node/dist/esm/grpc-transport.js"() {
    init_node_transport_options();
  }
});
var init_protocol_connect = __esm({
  "../../node_modules/.pnpm/@connectrpc+connect@1.6.1_p_c9bdc997d82622067cc922804d7b4f50/node_modules/@connectrpc/connect/dist/esm/protocol-connect/index.js"() {
    init_transport2();
    init_headers3();
    init_code_string();
    init_code_string();
  }
});
function createConnectTransport(options2) {
  return createTransport(validateNodeTransportOptions(options2));
}
var init_connect_transport = __esm({
  "../../node_modules/.pnpm/@connectrpc+connect-node@1._823a5dd3332e9a1ff4496b8b5fbf8439/node_modules/@connectrpc/connect-node/dist/esm/connect-transport.js"() {
    init_protocol_connect();
    init_node_transport_options();
  }
});
function universalRequestFromNodeRequest(nodeRequest, ...rest) {
  var _a18, _b2;
  const nodeResponse = rest.length === 3 ? rest[0] : void 0;
  const parsedJsonBody = rest.length === 3 ? rest[1] : rest[0];
  const contextValues = rest.length === 3 ? rest[2] : rest[1];
  const encrypted = "encrypted" in nodeRequest.socket && nodeRequest.socket.encrypted;
  const protocol = encrypted ? "https" : "http";
  const authority = "authority" in nodeRequest ? nodeRequest.authority : nodeRequest.headers.host;
  const pathname = (_a18 = nodeRequest.url) !== null && _a18 !== void 0 ? _a18 : "";
  if (authority === void 0) {
    throw new ConnectError("unable to determine request authority from Node.js server request", Code.Internal);
  }
  const body = parsedJsonBody !== void 0 ? parsedJsonBody : asyncIterableFromNodeServerRequest(nodeRequest);
  const abortController = new AbortController();
  if ("stream" in nodeRequest) {
    nodeRequest.once("close", () => {
      const err = connectErrorFromH2ResetCode(nodeRequest.stream.rstCode);
      if (err !== void 0) {
        abortController.abort(err);
      } else {
        abortController.abort();
      }
    });
  } else {
    const nodeResponsOrRequest = nodeResponse !== null && nodeResponse !== void 0 ? nodeResponse : nodeRequest;
    const onH1Error = e => {
      nodeRequest.off("error", onH1Error);
      nodeResponsOrRequest.off("close", onH1Close);
      abortController.abort(connectErrorFromNodeReason(e));
    };
    const onH1Close = () => {
      nodeRequest.off("error", onH1Error);
      nodeResponsOrRequest.off("close", onH1Close);
      abortController.abort(nodeRequest.errored ? connectErrorFromNodeReason(nodeRequest.errored) : void 0);
    };
    nodeRequest.once("error", onH1Error);
    nodeResponsOrRequest.once("close", onH1Close);
  }
  return {
    httpVersion: nodeRequest.httpVersion,
    method: (_b2 = nodeRequest.method) !== null && _b2 !== void 0 ? _b2 : "",
    url: new URL(pathname, `${protocol}://${authority}`).toString(),
    header: nodeHeaderToWebHeader(nodeRequest.headers),
    body,
    signal: abortController.signal,
    contextValues
  };
}