var require_websocket_server = __commonJS({
  "../../node_modules/.pnpm/ws@8.21.3/node_modules/ws/lib/websocket-server.js"(exports2, module2) {
    "use strict";

    var EventEmitter = require("events");
    var http4 = require("http");
    var {
      Duplex
    } = require("stream");
    var {
      createHash: createHash31
    } = require("crypto");
    var extension4 = require_extension();
    var PerMessageDeflate2 = require_permessage_deflate2();
    var subprotocol2 = require_subprotocol();
    var WebSocket2 = require_websocket2();
    var {
      CLOSE_TIMEOUT,
      GUID,
      kWebSocket
    } = require_constants11();
    var keyRegex = /^[+/0-9A-Za-z]{22}==$/;
    var RUNNING = 0;
    var CLOSING = 1;
    var CLOSED = 2;
    var WebSocketServer2 = class extends EventEmitter {
      constructor(options2, callback) {
        super();
        options2 = {
          allowSynchronousEvents: true,
          autoPong: true,
          maxBufferedChunks: 256 * 1024,
          maxFragments: 16 * 1024,
          maxPayload: 100 * 1024 * 1024,
          skipUTF8Validation: false,
          perMessageDeflate: false,
          handleProtocols: null,
          clientTracking: true,
          closeTimeout: CLOSE_TIMEOUT,
          verifyClient: null,
          noServer: false,
          backlog: null,
          server: null,
          host: null,
          path: null,
          port: null,
          WebSocket: WebSocket2,
          ...options2
        };
        if (options2.port == null && !options2.server && !options2.noServer || options2.port != null && (options2.server || options2.noServer) || options2.server && options2.noServer) {
          throw new TypeError('One and only one of the "port", "server", or "noServer" options must be specified');
        }
        if (options2.port != null) {
          this._server = http4.createServer((req, res) => {
            const body = http4.STATUS_CODES[426];
            res.writeHead(426, {
              "Content-Length": body.length,
              "Content-Type": "text/plain"
            });
            res.end(body);
          });
          this._server.listen(options2.port, options2.host, options2.backlog, callback);
        } else if (options2.server) {
          this._server = options2.server;
        }
        if (this._server) {
          const emitConnection = this.emit.bind(this, "connection");
          this._removeListeners = addListeners(this._server, {
            listening: this.emit.bind(this, "listening"),
            error: this.emit.bind(this, "error"),
            upgrade: (req, socket, head) => {
              this.handleUpgrade(req, socket, head, emitConnection);
            }
          });
        }
        if (options2.perMessageDeflate === true) options2.perMessageDeflate = {};
        if (options2.clientTracking) {
          this.clients = new Set();
          this._shouldEmitClose = false;
        }
        this.options = options2;
        this._state = RUNNING;
      }
      address() {
        if (this.options.noServer) {
          throw new Error('The server is operating in "noServer" mode');
        }
        if (!this._server) return null;
        return this._server.address();
      }
      close(cb) {
        if (this._state === CLOSED) {
          if (cb) {
            this.once("close", () => {
              cb(new Error("The server is not running"));
            });
          }
          process.nextTick(emitClose, this);
          return;
        }
        if (cb) this.once("close", cb);
        if (this._state === CLOSING) return;
        this._state = CLOSING;
        if (this.options.noServer || this.options.server) {
          if (this._server) {
            this._removeListeners();
            this._removeListeners = this._server = null;
          }
          if (this.clients) {
            if (!this.clients.size) {
              process.nextTick(emitClose, this);
            } else {
              this._shouldEmitClose = true;
            }
          } else {
            process.nextTick(emitClose, this);
          }
        } else {
          const server = this._server;
          this._removeListeners();
          this._removeListeners = this._server = null;
          server.close(() => {
            emitClose(this);
          });
        }
      }
      shouldHandle(req) {
        if (this.options.path) {
          const index = req.url.indexOf("?");
          const pathname = index !== -1 ? req.url.slice(0, index) : req.url;
          if (pathname !== this.options.path) return false;
        }
        return true;
      }
      handleUpgrade(req, socket, head, cb) {
        socket.on("error", socketOnError);
        const key = req.headers["sec-websocket-key"];
        const upgrade = req.headers.upgrade;
        const version4 = +req.headers["sec-websocket-version"];
        if (req.method !== "GET") {
          const message = "Invalid HTTP method";
          abortHandshakeOrEmitwsClientError(this, req, socket, 405, message);
          return;
        }
        if (upgrade === void 0 || upgrade.toLowerCase() !== "websocket") {
          const message = "Invalid Upgrade header";
          abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
          return;
        }
        if (key === void 0 || !keyRegex.test(key)) {
          const message = "Missing or invalid Sec-WebSocket-Key header";
          abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
          return;
        }
        if (version4 !== 13 && version4 !== 8) {
          const message = "Missing or invalid Sec-WebSocket-Version header";
          abortHandshakeOrEmitwsClientError(this, req, socket, 400, message, {
            "Sec-WebSocket-Version": "13, 8"
          });
          return;
        }
        if (!this.shouldHandle(req)) {
          abortHandshake(socket, 400);
          return;
        }
        const secWebSocketProtocol = req.headers["sec-websocket-protocol"];
        let protocols = new Set();
        if (secWebSocketProtocol !== void 0) {
          try {
            protocols = subprotocol2.parse(secWebSocketProtocol);
          } catch (err) {
            const message = "Invalid Sec-WebSocket-Protocol header";
            abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
            return;
          }
        }
        const secWebSocketExtensions = req.headers["sec-websocket-extensions"];
        const extensions = {};
        if (this.options.perMessageDeflate && secWebSocketExtensions !== void 0) {
          const perMessageDeflate = new PerMessageDeflate2({
            ...this.options.perMessageDeflate,
            isServer: true,
            maxPayload: this.options.maxPayload
          });
          try {
            const offers = extension4.parse(secWebSocketExtensions);
            if (offers[PerMessageDeflate2.extensionName]) {
              perMessageDeflate.accept(offers[PerMessageDeflate2.extensionName]);
              extensions[PerMessageDeflate2.extensionName] = perMessageDeflate;
            }
          } catch (err) {
            const message = "Invalid or unacceptable Sec-WebSocket-Extensions header";
            abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
            return;
          }
        }
        if (this.options.verifyClient) {
          const info2 = {
            origin: req.headers[`${version4 === 8 ? "sec-websocket-origin" : "origin"}`],
            secure: !!(req.socket.authorized || req.socket.encrypted),
            req
          };
          if (this.options.verifyClient.length === 2) {
            this.options.verifyClient(info2, (verified, code, message, headers) => {
              if (!verified) {
                return abortHandshake(socket, code || 401, message, headers);
              }
              this.completeUpgrade(extensions, key, protocols, req, socket, head, cb);
            });
            return;
          }
          if (!this.options.verifyClient(info2)) return abortHandshake(socket, 401);
        }
        this.completeUpgrade(extensions, key, protocols, req, socket, head, cb);
      }
      completeUpgrade(extensions, key, protocols, req, socket, head, cb) {
        if (!socket.readable || !socket.writable) return socket.destroy();
        if (socket[kWebSocket]) {
          throw new Error("server.handleUpgrade() was called more than once with the same socket, possibly due to a misconfiguration");
        }
        if (this._state > RUNNING) return abortHandshake(socket, 503);
        const digest = createHash31("sha1").update(key + GUID).digest("base64");
        const headers = ["HTTP/1.1 101 Switching Protocols", "Upgrade: websocket", "Connection: Upgrade", `Sec-WebSocket-Accept: ${digest}`];
        const ws2 = new this.options.WebSocket(null, void 0, this.options);
        if (protocols.size) {
          const protocol = this.options.handleProtocols ? this.options.handleProtocols(protocols, req) : protocols.values().next().value;
          if (protocol) {
            headers.push(`Sec-WebSocket-Protocol: ${protocol}`);
            ws2._protocol = protocol;
          }
        }
        if (extensions[PerMessageDeflate2.extensionName]) {
          const params = extensions[PerMessageDeflate2.extensionName].params;
          const value = extension4.format({
            [PerMessageDeflate2.extensionName]: [params]
          });
          headers.push(`Sec-WebSocket-Extensions: ${value}`);
          ws2._extensions = extensions;
        }
        this.emit("headers", headers, req);
        socket.write(headers.concat("\r\n").join("\r\n"));
        socket.removeListener("error", socketOnError);
        ws2.setSocket(socket, head, {
          allowSynchronousEvents: this.options.allowSynchronousEvents,
          maxBufferedChunks: this.options.maxBufferedChunks,
          maxFragments: this.options.maxFragments,
          maxPayload: this.options.maxPayload,
          skipUTF8Validation: this.options.skipUTF8Validation
        });
        if (this.clients) {
          this.clients.add(ws2);
          ws2.on("close", () => {
            this.clients.delete(ws2);
            if (this._shouldEmitClose && !this.clients.size) {
              process.nextTick(emitClose, this);
            }
          });
        }
        cb(ws2, req);
      }
    };
    module2.exports = WebSocketServer2;
    function addListeners(server, map4) {
      for (const event of Object.keys(map4)) server.on(event, map4[event]);
      return function removeListeners() {
        for (const event of Object.keys(map4)) {
          server.removeListener(event, map4[event]);
        }
      };
    }
    function emitClose(server) {
      server._state = CLOSED;
      server.emit("close");
    }
    function socketOnError() {
      this.destroy();
    }
    function abortHandshake(socket, code, message, headers) {
      message = message || http4.STATUS_CODES[code];
      headers = {
        Connection: "close",
        "Content-Type": "text/html",
        "Content-Length": Buffer.byteLength(message),
        ...headers
      };
      socket.once("finish", socket.destroy);
      socket.end(`HTTP/1.1 ${code} ${http4.STATUS_CODES[code]}\r
` + Object.keys(headers).map(h => `${h}: ${headers[h]}`).join("\r\n") + "\r\n\r\n" + message);
    }
    function abortHandshakeOrEmitwsClientError(server, req, socket, code, message, headers) {
      if (server.listenerCount("wsClientError")) {
        const err = new Error(message);
        Error.captureStackTrace(err, abortHandshakeOrEmitwsClientError);
        server.emit("wsClientError", err, socket, req);
      } else {
        abortHandshake(socket, code, message, headers);
      }
    }
  }
});
var import_stream2, import_extension, import_permessage_deflate, import_receiver, import_sender, import_subprotocol, import_websocket, import_websocket_server;
var init_wrapper = __esm({
  "../../node_modules/.pnpm/ws@8.21.3/node_modules/ws/wrapper.mjs"() {
    import_stream2 = __toESM(require_stream(), 1);
    import_extension = __toESM(require_extension(), 1);
    import_permessage_deflate = __toESM(require_permessage_deflate2(), 1);
    import_receiver = __toESM(require_receiver2(), 1);
    import_sender = __toESM(require_sender2(), 1);
    import_subprotocol = __toESM(require_subprotocol(), 1);
    import_websocket = __toESM(require_websocket2(), 1);
    import_websocket_server = __toESM(require_websocket_server(), 1);
  }
});
function allowsAgentWebSocketSequentialReuse(trailers) {
  const markers = trailers.filter(trailer => trailer.name.toLowerCase() === AGENT_WEBSOCKET_REUSE_HEADER);
  return markers.length === 1 && markers[0]?.value === AGENT_WEBSOCKET_SEQUENTIAL_V1_REUSE_VALUE;
}
function validateRequiredString({
  value,
  field: field2
}) {
  if (value.length === 0) {
    throw new Error(`missing Agent WebSocket ${field2}`);
  }
}
function validateAgentWebSocketHello(hello) {
  if (hello.protocolVersion !== AGENT_WEBSOCKET_PROTOCOL_VERSION) {
    throw new Error("unsupported Agent WebSocket protocol version");
  }
}
function validateAgentWebSocketRunIdentity(identity) {
  if (identity === void 0) {
    throw new Error("missing Agent WebSocket run identity");
  }
  validateRequiredString({
    value: identity.runId,
    field: "run_id"
  });
  validateRequiredString({
    value: identity.requestId,
    field: "request_id"
  });
}
function validateAgentWebSocketConnectError(connectError) {
  if (connectError === void 0) {
    throw new Error("missing Agent WebSocket Connect error");
  }
  if (connectError.code < AgentWebSocketConnectCode.CANCELED || connectError.code > AgentWebSocketConnectCode.UNAUTHENTICATED) {
    throw new Error("invalid Agent WebSocket Connect error code");
  }
  for (const detail of connectError.details) {
    validateRequiredString({
      value: detail.typeName,
      field: "Connect error detail type_name"
    });
  }
}
function validateAgentWebSocketClientFrame(frame) {
  switch (frame.frame.case) {
    case "hello":
      validateAgentWebSocketHello(frame.frame.value);
      return;
    case "runStart":
      validateAgentWebSocketRunIdentity(frame.frame.value.identity);
      return;
    case "clientMessage":
      validateRequiredString({
        value: frame.frame.value.runId,
        field: "client message run_id"
      });
      if (frame.frame.value.message.byteLength === 0) {
        throw new Error("missing Agent WebSocket client message bytes");
      }
      return;
    case "halfClose":
      validateRequiredString({
        value: frame.frame.value.runId,
        field: "half-close run_id"
      });
      return;
    case "cancelRun":
      validateRequiredString({
        value: frame.frame.value.runId,
        field: "cancel run_id"
      });
      return;
    default:
      throw new Error("missing Agent WebSocket client frame variant");
  }
}
function validateAgentWebSocketServerFrame(frame) {
  switch (frame.frame.case) {
    case "hello":
      validateAgentWebSocketHello(frame.frame.value);
      return;
    case "runAccepted":
      validateAgentWebSocketRunIdentity(frame.frame.value.identity);
      return;
    case "serverMessage":
      validateRequiredString({
        value: frame.frame.value.runId,
        field: "server message run_id"
      });
      if (frame.frame.value.message.byteLength === 0) {
        throw new Error("missing Agent WebSocket server message bytes");
      }
      return;
    case "runEnd":
      validateAgentWebSocketRunIdentity(frame.frame.value.identity);
      if (frame.frame.value.error !== void 0) {
        validateAgentWebSocketConnectError(frame.frame.value.error);
      }
      return;
    case "runRejected":
      validateAgentWebSocketRunIdentity(frame.frame.value.identity);
      validateAgentWebSocketConnectError(frame.frame.value.error);
      return;
    default:
      throw new Error("missing Agent WebSocket server frame variant");
  }
}
var AGENT_WEBSOCKET_SUBPROTOCOL, AGENT_WEBSOCKET_PRECONNECT_SUBPROTOCOL, AGENT_WEBSOCKET_PRECONNECT_RESERVATION_HEADER, AGENT_WEBSOCKET_PROTOCOL_VERSION, AGENT_WEBSOCKET_REUSE_HEADER, AGENT_WEBSOCKET_SEQUENTIAL_V1_REUSE_VALUE;
var init_agent_websocket_wire = __esm({
  "../bidi-connect/dist/agent-websocket-wire.js"() {
    "use strict";

    init_agent_websocket_pb();
    AGENT_WEBSOCKET_SUBPROTOCOL = "cursor-agent-v1";
    AGENT_WEBSOCKET_PRECONNECT_SUBPROTOCOL = "cursor-agent-preconnect-v1";
    AGENT_WEBSOCKET_PRECONNECT_RESERVATION_HEADER = "x-cursor-agent-websocket-reservation-id";
    AGENT_WEBSOCKET_PROTOCOL_VERSION = AgentWebSocketProtocolVersion.V1;
    AGENT_WEBSOCKET_REUSE_HEADER = "x-cursor-agent-websocket-reuse";
    AGENT_WEBSOCKET_SEQUENTIAL_V1_REUSE_VALUE = "sequential-v1";
  }
});
var init_agent_websocket = __esm({
  "../bidi-connect/dist/agent-websocket.js"() {
    "use strict";

    init_agent_websocket_wire();
  }
});
function lifecycleError(code, detail) {
  const suffix = detail instanceof Error && detail.message.length > 0 ? `: ${detail.message}` : "";
  const messages = {
    aborted: "Agent WebSocket acquisition aborted",
    context_invalidated: "Agent WebSocket context invalidated",
    handshake_failed: `Agent WebSocket hello handshake failed${suffix}`,
    handshake_timeout: "Agent WebSocket hello handshake timed out",
    manager_closed: "Agent WebSocket lease manager is closed",
    no_idle_socket: "Agent WebSocket pool had no warm socket to reuse",
    open_failed: `Agent WebSocket failed to open${suffix}`,
    open_timeout: "Agent WebSocket opening timed out",
    pool_exhausted: "Agent WebSocket connection pool is at capacity"
  };
  return new AgentWebSocketLifecycleError(code, messages[code]);
}
function rawDataBytes(data) {
  if (Array.isArray(data)) {
    return Buffer.concat(data);
  }
  if (data instanceof ArrayBuffer) {
    return new Uint8Array(data);
  }
  return new Uint8Array(data.buffer, data.byteOffset, data.byteLength);
}
function isAborted3(signal) {
  return signal?.aborted === true;
}
function positiveFiniteNumberOrFallback(value, fallback3) {
  return typeof value === "number" && Number.isFinite(value) && value > 0 ? value : fallback3;
}
function nonNegativeFiniteNumberOrFallback(value, fallback3) {
  return typeof value === "number" && Number.isFinite(value) && value >= 0 ? value : fallback3;
}
function socketAgeBucket(ageMs) {
  if (ageMs < 1e4) return "under_10s";
  if (ageMs < 6e4) return "10s_to_1m";
  if (ageMs < 5 * 6e4) return "1m_to_5m";
  if (ageMs < 10 * 6e4) return "5m_to_10m";
  if (ageMs < 20 * 6e4) return "10m_to_20m";
  return "20m_plus";
}
function idleAgeBucket(idleSinceMs, nowMs) {
  if (idleSinceMs === void 0) return "none";
  const ageMs = Math.max(0, nowMs - idleSinceMs);
  if (ageMs < 1e3) return "under_1s";
  if (ageMs < 1e4) return "1s_to_10s";
  if (ageMs < 6e4) return "10s_to_1m";
  if (ageMs < 5 * 6e4) return "1m_to_5m";
  return "5m_plus";
}
function leaseCountBucket(count2) {
  if (count2 <= 0) return "0";
  if (count2 === 1) return "1";
  if (count2 <= 4) return "2_to_4";
  if (count2 <= 8) return "5_to_8";
  if (count2 <= 16) return "9_to_16";
  return "17_plus";
}
function closeCodeCategory(code) {
  if (code === 0) return "none";
  if (code === 1e3) return "normal";
  if (code === 1001) return "going_away";
  if (code === 1006) return "abnormal";
  if (code === 1008) return "policy";
  if (code === 1012) return "restart";
  return "other";
}
function releasePhaseSocketEventOwnership(generation, owner) {
  if (generation.activePhaseSocketEventOwner === owner) {
    generation.activePhaseSocketEventOwner = void 0;
  }
}
var DEFAULT_OPEN_TIMEOUT_MS, DEFAULT_HANDSHAKE_TIMEOUT_MS, DEFAULT_CLOSE_GRACE_TIMEOUT_MS, DEFAULT_MAX_CONNECTIONS, WEBSOCKET_OPEN, WEBSOCKET_CLOSED, DEFAULT_KEEPALIVE_PING_INTERVAL_MS, DEFAULT_KEEPALIVE_PING_TIMEOUT_MS, AgentWebSocketLifecycleError, defaultTimers, AgentWebSocketLeaseManager;