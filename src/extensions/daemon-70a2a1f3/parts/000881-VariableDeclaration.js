var init_stdio2 = __esm({
  "../../node_modules/.pnpm/@modelcontextprotocol+sdk@1_f57967f111cc31bce3ae8564d9ceaa93/node_modules/@modelcontextprotocol/sdk/dist/esm/client/stdio.js"() {
    import_cross_spawn = __toESM(require_cross_spawn(), 1);
    import_node_process = __toESM(require("node:process"), 1);
    import_node_stream6 = require("node:stream");
    init_stdio();
    DEFAULT_INHERITED_ENV_VARS = import_node_process.default.platform === "win32" ? ["APPDATA", "HOMEDRIVE", "HOMEPATH", "LOCALAPPDATA", "PATH", "PROCESSOR_ARCHITECTURE", "SYSTEMDRIVE", "SYSTEMROOT", "TEMP", "USERNAME", "USERPROFILE", "PROGRAMFILES"] : ["HOME", "LOGNAME", "PATH", "SHELL", "TERM", "USER"];
    StdioClientTransport = class {
      constructor(server) {
        this._readBuffer = new ReadBuffer();
        this._stderrStream = null;
        this._serverParams = server;
        if (server.stderr === "pipe" || server.stderr === "overlapped") {
          this._stderrStream = new import_node_stream6.PassThrough();
        }
      }
      async start() {
        if (this._process) {
          throw new Error("StdioClientTransport already started! If using Client class, note that connect() calls start() automatically.");
        }
        return new Promise((resolve31, reject2) => {
          const spawnFn = this._serverParams.spawn ?? import_cross_spawn.default;
          this._process = spawnFn(this._serverParams.command, this._serverParams.args ?? [], {
            env: {
              ...getDefaultEnvironment(),
              ...this._serverParams.env
            },
            stdio: ["pipe", "pipe", this._serverParams.stderr ?? "inherit"],
            shell: false,
            windowsHide: import_node_process.default.platform === "win32" && isElectron(),
            cwd: this._serverParams.cwd
          });
          this._process.on("error", error3 => {
            reject2(error3);
            this.onerror?.(error3);
          });
          this._process.on("spawn", () => {
            resolve31();
          });
          this._process.on("close", _code => {
            this._process = void 0;
            this.onclose?.();
          });
          this._process.stdin?.on("error", error3 => {
            this.onerror?.(error3);
          });
          this._process.stdout?.on("data", chunk => {
            this._readBuffer.append(chunk);
            this.processReadBuffer();
          });
          this._process.stdout?.on("error", error3 => {
            this.onerror?.(error3);
          });
          if (this._stderrStream && this._process.stderr) {
            this._process.stderr.pipe(this._stderrStream);
          }
        });
      }
      get stderr() {
        if (this._stderrStream) {
          return this._stderrStream;
        }
        return this._process?.stderr ?? null;
      }
      get pid() {
        return this._process?.pid ?? null;
      }
      processReadBuffer() {
        while (true) {
          try {
            const message = this._readBuffer.readMessage();
            if (message === null) {
              break;
            }
            this.onmessage?.(message);
          } catch (error3) {
            this.onerror?.(error3);
          }
        }
      }
      async close() {
        if (this._process) {
          const processToClose = this._process;
          this._process = void 0;
          const closePromise = new Promise(resolve31 => {
            processToClose.once("close", () => {
              resolve31();
            });
          });
          try {
            processToClose.stdin?.end();
          } catch {}
          await Promise.race([closePromise, new Promise(resolve31 => setTimeout(resolve31, 2e3).unref())]);
          if (processToClose.exitCode === null) {
            try {
              processToClose.kill("SIGTERM");
            } catch {}
            await Promise.race([closePromise, new Promise(resolve31 => setTimeout(resolve31, 2e3).unref())]);
          }
          if (processToClose.exitCode === null) {
            try {
              processToClose.kill("SIGKILL");
            } catch {}
          }
        }
        this._readBuffer.clear();
      }
      send(message) {
        return new Promise(resolve31 => {
          if (!this._process?.stdin) {
            throw new Error("Not connected");
          }
          const json2 = serializeMessage(message);
          if (this._process.stdin.write(json2)) {
            resolve31();
          } else {
            this._process.stdin.once("drain", resolve31);
          }
        });
      }
    };
  }
});
var EventSourceParserStream;
var init_stream = __esm({
  "../../node_modules/.pnpm/eventsource-parser@3.0.8/node_modules/eventsource-parser/dist/stream.js"() {
    init_dist27();
    EventSourceParserStream = class extends TransformStream {
      constructor({
        onError,
        onRetry,
        onComment
      } = {}) {
        let parser;
        super({
          start(controller) {
            parser = createParser({
              onEvent: event => {
                controller.enqueue(event);
              },
              onError(error3) {
                onError === "terminate" ? controller.error(error3) : typeof onError == "function" && onError(error3);
              },
              onRetry,
              onComment
            });
          },
          transform(chunk) {
            parser.feed(chunk);
          }
        });
      }
    };
  }
});
var DEFAULT_STREAMABLE_HTTP_RECONNECTION_OPTIONS, StreamableHTTPError, StreamableHTTPClientTransport;
var init_streamableHttp = __esm({
  "../../node_modules/.pnpm/@modelcontextprotocol+sdk@1_f57967f111cc31bce3ae8564d9ceaa93/node_modules/@modelcontextprotocol/sdk/dist/esm/client/streamableHttp.js"() {
    init_transport3();
    init_types13();
    init_auth2();
    init_stream();
    DEFAULT_STREAMABLE_HTTP_RECONNECTION_OPTIONS = {
      initialReconnectionDelay: 1e3,
      maxReconnectionDelay: 3e4,
      reconnectionDelayGrowFactor: 1.5,
      maxRetries: 2
    };
    StreamableHTTPError = class extends Error {
      constructor(code, message) {
        super(`Streamable HTTP error: ${message}`);
        this.code = code;
      }
    };
    StreamableHTTPClientTransport = class {
      constructor(url2, opts) {
        this._hasCompletedAuthFlow = false;
        this._url = url2;
        this._resourceMetadataUrl = void 0;
        this._scope = void 0;
        this._requestInit = opts?.requestInit;
        this._authProvider = opts?.authProvider;
        this._fetch = opts?.fetch;
        this._fetchWithInit = createFetchWithInit(opts?.fetch, opts?.requestInit);
        this._sessionId = opts?.sessionId;
        this._reconnectionOptions = opts?.reconnectionOptions ?? DEFAULT_STREAMABLE_HTTP_RECONNECTION_OPTIONS;
      }
      async _authThenStart() {
        if (!this._authProvider) {
          throw new UnauthorizedError("No auth provider");
        }
        let result;
        try {
          result = await auth(this._authProvider, {
            serverUrl: this._url,
            resourceMetadataUrl: this._resourceMetadataUrl,
            scope: this._scope,
            fetchFn: this._fetchWithInit
          });
        } catch (error3) {
          this.onerror?.(error3);
          throw error3;
        }
        if (result !== "AUTHORIZED") {
          throw new UnauthorizedError();
        }
        this._cursorSseAuthCompleted = true;
        return await this._startOrAuthSse({
          resumptionToken: void 0
        });
      }
      async _commonHeaders() {
        const headers = {};
        if (this._authProvider) {
          const tokens = await this._authProvider.tokens();
          if (tokens) {
            headers["Authorization"] = `Bearer ${tokens.access_token}`;
          }
        }
        if (this._sessionId) {
          headers["mcp-session-id"] = this._sessionId;
        }
        if (this._protocolVersion) {
          headers["mcp-protocol-version"] = this._protocolVersion;
        }
        const extraHeaders = normalizeHeaders(this._requestInit?.headers);
        return new Headers({
          ...headers,
          ...extraHeaders
        });
      }
      async _startOrAuthSse(options2) {
        const {
          resumptionToken
        } = options2;
        try {
          const headers = await this._commonHeaders();
          headers.set("Accept", "text/event-stream");
          if (resumptionToken) {
            headers.set("last-event-id", resumptionToken);
          }
          const response = await (this._fetch ?? fetch)(this._url, {
            method: "GET",
            headers,
            signal: this._abortController?.signal
          });
          if (!response.ok) {
            await response.body?.cancel();
            if (response.status === 401 && this._authProvider) {
              if (this._cursorSseAuthCompleted) {
                return;
              }
              return await this._authThenStart();
            }
            if (response.status === 405) {
              return;
            }
            throw new StreamableHTTPError(response.status, `Failed to open SSE stream: ${response.statusText}`);
          }
          this._cursorSseAuthCompleted = false;
          this._handleSseStream(response.body, options2, true);
        } catch (error3) {
          this.onerror?.(error3);
          throw error3;
        }
      }
      _getNextReconnectionDelay(attempt) {
        if (this._serverRetryMs !== void 0) {
          return this._serverRetryMs;
        }
        const initialDelay = this._reconnectionOptions.initialReconnectionDelay;
        const growFactor = this._reconnectionOptions.reconnectionDelayGrowFactor;
        const maxDelay = this._reconnectionOptions.maxReconnectionDelay;
        return Math.min(initialDelay * Math.pow(growFactor, attempt), maxDelay);
      }
      _scheduleReconnection(options2, attemptCount = 0) {
        const maxRetries = this._reconnectionOptions.maxRetries;
        if (attemptCount >= maxRetries) {
          this.onerror?.(new Error(`Maximum reconnection attempts (${maxRetries}) exceeded.`));
          return;
        }
        const delay3 = this._getNextReconnectionDelay(attemptCount);
        this._reconnectionTimeout = setTimeout(() => {
          this._startOrAuthSse(options2).catch(error3 => {
            if (error3 instanceof Error && error3.name === "SiblingAlreadyRefreshedError") {
              this.onerror?.(error3);
              return;
            }
            const wrapped = new Error(`Failed to reconnect SSE stream: ${error3 instanceof Error ? error3.message : String(error3)}`);
            if (error3 instanceof Error) {
              wrapped.cause = error3;
            }
            this.onerror?.(wrapped);
            this._scheduleReconnection(options2, attemptCount + 1);
          });
        }, delay3);
      }
      _handleSseStream(stream3, options2, isReconnectable) {
        if (!stream3) {
          return;
        }
        const {
          onresumptiontoken,
          replayMessageId
        } = options2;
        let lastEventId;
        let hasPrimingEvent = false;
        let receivedResponse = false;
        const processStream = async () => {
          try {
            const reader = stream3.pipeThrough(new TextDecoderStream()).pipeThrough(new EventSourceParserStream({
              onRetry: retryMs => {
                this._serverRetryMs = retryMs;
              }
            })).getReader();
            while (true) {
              const {
                value: event,
                done
              } = await reader.read();
              if (done) {
                break;
              }
              if (event.id) {
                lastEventId = event.id;
                hasPrimingEvent = true;
                onresumptiontoken?.(event.id);
              }
              if (!event.data) {
                continue;
              }
              if (!event.event || event.event === "message") {
                try {
                  const message = JSONRPCMessageSchema2.parse(JSON.parse(event.data));
                  if (isJSONRPCResultResponse(message)) {
                    receivedResponse = true;
                    if (replayMessageId !== void 0) {
                      message.id = replayMessageId;
                    }
                  }
                  this.onmessage?.(message);
                } catch (error3) {
                  this.onerror?.(error3);
                }
              }
            }
            const canResume = isReconnectable || hasPrimingEvent;
            const needsReconnect = canResume && !receivedResponse;
            if (needsReconnect && this._abortController && !this._abortController.signal.aborted) {
              this._scheduleReconnection({
                resumptionToken: lastEventId,
                onresumptiontoken,
                replayMessageId
              }, 0);
            }
          } catch (error3) {
            this.onerror?.(new Error(`SSE stream disconnected: ${error3}`));
            const canResume = isReconnectable || hasPrimingEvent;
            const needsReconnect = canResume && !receivedResponse;
            if (needsReconnect && this._abortController && !this._abortController.signal.aborted) {
              try {
                this._scheduleReconnection({
                  resumptionToken: lastEventId,
                  onresumptiontoken,
                  replayMessageId
                }, 0);
              } catch (error4) {
                if (error4 instanceof Error && error4.name === "SiblingAlreadyRefreshedError") {
                  this.onerror?.(error4);
                  return;
                }
                const wrapped = new Error(`Failed to reconnect: ${error4 instanceof Error ? error4.message : String(error4)}`);
                if (error4 instanceof Error) {
                  wrapped.cause = error4;
                }
                this.onerror?.(wrapped);
              }
            }
          }
        };
        processStream();
      }
      async start() {
        if (this._abortController) {
          throw new Error("StreamableHTTPClientTransport already started! If using Client class, note that connect() calls start() automatically.");
        }
        this._abortController = new AbortController();
      }
      async finishAuth(authorizationCode) {
        if (!this._authProvider) {
          throw new UnauthorizedError("No auth provider");
        }
        const result = await auth(this._authProvider, {
          serverUrl: this._url,
          authorizationCode,
          resourceMetadataUrl: this._resourceMetadataUrl,
          scope: this._scope,
          fetchFn: this._fetchWithInit
        });
        if (result !== "AUTHORIZED") {
          throw new UnauthorizedError("Failed to authorize");
        }
      }
      async close() {
        if (this._reconnectionTimeout) {
          clearTimeout(this._reconnectionTimeout);
          this._reconnectionTimeout = void 0;
        }
        this._abortController?.abort();
        this.onclose?.();
      }
      async send(message, options2) {
        try {
          const {
            resumptionToken,
            onresumptiontoken
          } = options2 || {};
          if (resumptionToken) {
            this._startOrAuthSse({
              resumptionToken,
              replayMessageId: isJSONRPCRequest(message) ? message.id : void 0
            }).catch(err => this.onerror?.(err));
            return;
          }
          const headers = await this._commonHeaders();
          headers.set("content-type", "application/json");
          headers.set("accept", "application/json, text/event-stream");
          const init = {
            ...this._requestInit,
            method: "POST",
            headers,
            body: JSON.stringify(message),
            signal: this._abortController?.signal
          };
          const response = await (this._fetch ?? fetch)(this._url, init);
          const sessionId = response.headers.get("mcp-session-id");
          if (sessionId) {
            this._sessionId = sessionId;
          }
          if (!response.ok) {
            const text4 = await response.text().catch(() => null);
            if (response.status === 401 && this._authProvider) {
              if (this._hasCompletedAuthFlow) {
                throw new StreamableHTTPError(401, "Server returned 401 after successful authentication");
              }
              const {
                resourceMetadataUrl,
                scope
              } = extractWWWAuthenticateParams(response);
              this._resourceMetadataUrl = resourceMetadataUrl;
              this._scope = scope;
              const result = await auth(this._authProvider, {
                serverUrl: this._url,
                resourceMetadataUrl: this._resourceMetadataUrl,
                scope: this._scope,
                fetchFn: this._fetchWithInit
              });
              if (result !== "AUTHORIZED") {
                throw new UnauthorizedError();
              }
              this._hasCompletedAuthFlow = true;
              return this.send(message);
            }
            if (response.status === 403 && this._authProvider) {
              const {
                resourceMetadataUrl,
                scope,
                error: error3
              } = extractWWWAuthenticateParams(response);
              if (error3 === "insufficient_scope") {
                const wwwAuthHeader = response.headers.get("WWW-Authenticate");
                if (this._lastUpscopingHeader === wwwAuthHeader) {
                  throw new StreamableHTTPError(403, "Server returned 403 after trying upscoping");
                }
                if (scope) {
                  this._scope = scope;
                }
                if (resourceMetadataUrl) {
                  this._resourceMetadataUrl = resourceMetadataUrl;
                }
                this._lastUpscopingHeader = wwwAuthHeader ?? void 0;
                const result = await auth(this._authProvider, {
                  serverUrl: this._url,
                  resourceMetadataUrl: this._resourceMetadataUrl,
                  scope: this._scope,
                  fetchFn: this._fetch
                });
                if (result !== "AUTHORIZED") {
                  throw new UnauthorizedError();
                }
                return this.send(message);
              }
            }
            throw new StreamableHTTPError(response.status, `Error POSTing to endpoint: ${text4}`);
          }
          this._hasCompletedAuthFlow = false;
          this._lastUpscopingHeader = void 0;
          if (response.status === 202) {
            await response.body?.cancel();
            if (isInitializedNotification(message)) {
              this._startOrAuthSse({
                resumptionToken: void 0
              }).catch(err => this.onerror?.(err));
            }
            return;
          }
          const messages = Array.isArray(message) ? message : [message];
          const hasRequests = messages.filter(msg => "method" in msg && "id" in msg && msg.id !== void 0).length > 0;
          const contentType = response.headers.get("content-type");
          if (hasRequests) {
            if (contentType?.includes("text/event-stream")) {
              this._handleSseStream(response.body, {
                onresumptiontoken
              }, false);
            } else if (contentType?.includes("application/json")) {
              const data = await response.json();
              const responseMessages = Array.isArray(data) ? data.map(msg => JSONRPCMessageSchema2.parse(msg)) : [JSONRPCMessageSchema2.parse(data)];
              for (const msg of responseMessages) {
                this.onmessage?.(msg);
              }
            } else {
              await response.body?.cancel();
              throw new StreamableHTTPError(-1, `Unexpected content type: ${contentType}`);
            }
          } else {
            await response.body?.cancel();
          }
        } catch (error3) {
          this.onerror?.(error3);
          throw error3;
        }
      }
      get sessionId() {
        return this._sessionId;
      }
      async terminateSession() {
        if (!this._sessionId) {
          return;
        }
        try {
          const headers = await this._commonHeaders();
          const init = {
            ...this._requestInit,
            method: "DELETE",
            headers,
            signal: this._abortController?.signal
          };
          const response = await (this._fetch ?? fetch)(this._url, init);
          await response.body?.cancel();
          if (!response.ok && response.status !== 405) {
            throw new StreamableHTTPError(response.status, `Failed to terminate session: ${response.statusText}`);
          }
          this._sessionId = void 0;
        } catch (error3) {
          this.onerror?.(error3);
          throw error3;
        }
      }
      setProtocolVersion(version4) {
        this._protocolVersion = version4;
      }
      get protocolVersion() {
        return this._protocolVersion;
      }
      async resumeStream(lastEventId, options2) {
        await this._startOrAuthSse({
          resumptionToken: lastEventId,
          onresumptiontoken: options2?.onresumptiontoken
        });
      }
    };
  }
});
function requestKey(id) {
  return `${typeof id}:${String(id)}`;
}
function observeServerSignals(transport) {
  const toolNamesByRequest = new Map();
  const cancelled = new Set();
  const listeners = new Set();
  const emit2 = signal => {
    for (const listener of listeners) listener(signal);
  };
  const forget = key => {
    toolNamesByRequest.delete(key);
    cancelled.delete(key);
  };
  const noteOutgoing = message => {
    if (!("method" in message)) return;
    if (message.method === "tools/call" && "id" in message) {
      const name17 = message.params?.name;
      if (typeof name17 === "string") {
        toolNamesByRequest.set(requestKey(message.id), name17);
      }
      return;
    }
    if (message.method === "notifications/cancelled") {
      const requestId = message.params?.requestId;
      if (typeof requestId !== "string" && typeof requestId !== "number") return;
      const key = requestKey(requestId);
      if (!toolNamesByRequest.has(key)) return;
      cancelled.add(key);
      if (cancelled.size > MAX_TRACKED_CANCELLED_REQUESTS) {
        const oldest = cancelled.values().next().value;
        if (oldest !== void 0) forget(oldest);
      }
    }
  };
  const noteIncoming = message => {
    if ("method" in message) {
      if (message.method === "notifications/tools/list_changed") {
        emit2({
          kind: "tools_list_changed"
        });
      }
      return;
    }
    if (!("id" in message)) return;
    const id = message.id;
    if (typeof id !== "string" && typeof id !== "number") return;
    const key = requestKey(id);
    const toolName = toolNamesByRequest.get(key);
    if (toolName === void 0) return;
    const wasCancelled = cancelled.has(key);
    forget(key);
    if (!wasCancelled) return;
    const isError = "error" in message || typeof message.result === "object" && message.result !== null && "isError" in message.result && message.result.isError === true;
    emit2({
      kind: "late_tool_result",
      toolName,
      isError
    });
  };
  const send = transport.send.bind(transport);
  transport.send = (message, options2) => {
    noteOutgoing(message);
    return send(message, options2);
  };
  const onmessage = transport.onmessage;
  transport.onmessage = (message, extra) => {
    noteIncoming(message);
    onmessage?.(message, extra);
  };
  return {
    subscribe(listener) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    }
  };
}
var MAX_TRACKED_CANCELLED_REQUESTS;
var init_server_signals = __esm({
  "../mcp-agent-exec/dist/server-signals.js"() {
    "use strict";

    MAX_TRACKED_CANCELLED_REQUESTS = 64;
  }
});
async function terminateStreamableHttpSession(transport, options2) {
  const result = await sendSessionDelete(transport, options2);
  try {
    options2.onResult?.(result);
  } catch {}
  return result;
}
async function sendSessionDelete(transport, options2) {
  if (transport.sessionId === void 0) {
    return {
      outcome: "no_session",
      durationMs: 0
    };
  }
  const startMs = Date.now();
  const deletion = transport.terminateSession();
  deletion.catch(() => void 0);
  try {
    await withTimeout(deletion, options2.timeoutMs);
  } catch (error3) {
    const durationMs2 = Date.now() - startMs;
    if (error3 instanceof TimeoutError) {
      return {
        outcome: "timeout",
        durationMs: durationMs2
      };
    }
    if (error3 instanceof StreamableHTTPError && error3.code !== void 0 && error3.code > 0) {
      return {
        outcome: "rejected",
        durationMs: durationMs2,
        httpStatus: error3.code,
        error: error3.message
      };
    }
    return {
      outcome: "failed",
      durationMs: durationMs2,
      error: String(error3)
    };
  }
  const httpStatus = options2.deleteObserver?.lastDeleteStatus;
  return {
    outcome: httpStatus === 405 ? "unsupported" : "terminated",
    durationMs: Date.now() - startMs,
    ...(httpStatus !== void 0 ? {
      httpStatus
    } : {})
  };
}
var init_mcp_session_termination = __esm({
  "../mcp-agent-exec/dist/mcp-session-termination.js"() {
    "use strict";

    init_streamableHttp();
    init_dist3();
  }
});
function mcpCredentialFingerprint(args) {
  const headers = Object.entries(args.headers ?? {}).map(([name17, value]) => [name17.toLowerCase(), value]).sort(([a], [b2]) => a < b2 ? -1 : a > b2 ? 1 : 0);
  return (0, import_node_crypto19.createHash)("sha256").update(JSON.stringify([args.url, headers, args.accessToken ?? null])).digest("hex");
}
function sessionlessInitializeOf(client, transport, credentialFingerprint) {
  const protocolVersion2 = transport.protocolVersion;
  if (transport.sessionId !== void 0 || protocolVersion2 === void 0) {
    return void 0;
  }
  const capabilities = client.getServerCapabilities();
  const serverInfo = client.getServerVersion();
  if (capabilities === void 0 || serverInfo === void 0) {
    return void 0;
  }
  const instructions = client.getInstructions();
  return {
    result: {
      protocolVersion: protocolVersion2,
      capabilities,
      serverInfo,
      ...(instructions === void 0 ? {} : {
        instructions
      })
    },
    credentialFingerprint: credentialFingerprint()
  };
}
var import_node_crypto19, ReplayedInitializeTransport;
var init_mcp_sessionless_initialize = __esm({
  "../mcp-agent-exec/dist/mcp-sessionless-initialize.js"() {
    "use strict";

    import_node_crypto19 = require("node:crypto");
    init_types13();
    ReplayedInitializeTransport = class {
      constructor(inner, initializeResult) {
        this.inner = inner;
        this.initializeResult = initializeResult;
        inner.onclose = () => this.onclose?.();
        inner.onerror = error3 => this.onerror?.(error3);
        inner.onmessage = message => this.onmessage?.(message);
      }
      get sessionId() {
        return this.inner.sessionId;
      }
      setProtocolVersion(version4) {
        this.inner.setProtocolVersion(version4);
      }
      start() {
        return this.inner.start();
      }
      close() {
        return this.inner.close();
      }
      async send(message, options2) {
        if (isJSONRPCRequest(message) && isInitializeRequest(message)) {
          const response = {
            jsonrpc: "2.0",
            id: message.id,
            result: this.initializeResult
          };
          queueMicrotask(() => this.onmessage?.(response));
          return;
        }
        if (isInitializedNotification(message)) {
          return;
        }
        await this.inner.send(message, options2);
      }
    };
  }
});
var import_node_crypto20, DEFAULT_MAX_SCHEMAS_PER_COMPILER, SharedJsonSchemaValidator, sharedJsonSchemaValidator;
var init_shared_json_schema_validator = __esm({
  "../mcp-agent-exec/dist/shared-json-schema-validator.js"() {
    "use strict";

    import_node_crypto20 = require("node:crypto");
    init_ajv_provider();
    DEFAULT_MAX_SCHEMAS_PER_COMPILER = 2048;
    SharedJsonSchemaValidator = class {
      constructor({
        maxSchemasPerCompiler = DEFAULT_MAX_SCHEMAS_PER_COMPILER,
        createCompiler = () => new AjvJsonSchemaValidator()
      } = {}) {
        this.compiled = new Map();
        this.maxSchemasPerCompiler = maxSchemasPerCompiler;
        this.createCompiler = createCompiler;
        this.compiler = createCompiler();
      }
      get compiledSchemaCount() {
        return this.compiled.size;
      }
      getValidator(schema2) {
        let validator2;
        return input => {
          validator2 ??= this.compile(schema2);
          return validator2(input);
        };
      }
      compile(schema2) {
        const serialized = JSON.stringify(schema2);
        const key = (0, import_node_crypto20.createHash)("sha256").update(serialized).digest("base64url");
        const cached2 = this.compiled.get(key);
        if (cached2 !== void 0) {
          return cached2;
        }
        if (this.compiled.size >= this.maxSchemasPerCompiler) {
          this.compiler = this.createCompiler();
          this.compiled.clear();
        }
        const compiler = serialized.includes('"$id"') ? this.createCompiler() : this.compiler;
        const validator2 = compiler.getValidator(schema2);
        this.compiled.set(key, validator2);
        return validator2;
      }
    };
    sharedJsonSchemaValidator = new SharedJsonSchemaValidator();
  }
});
function captureStdioStderr(stderr) {
  let captured = "";
  let ended = stderr === null;
  if (stderr !== null) {
    stderr.on("data", chunk => {
      const remaining = STDIO_CONNECT_STDERR_CAPTURE_MAX_BYTES - captured.length;
      if (remaining <= 0) {
        return;
      }
      captured += chunk.toString().slice(0, remaining);
    });
    stderr.once("end", () => {
      ended = true;
    });
  }
  return {
    read: () => sanitizeErrorMessageForLog(captured.replace(/\s+/g, " ").trim(), {
      maxLength: STDIO_CONNECT_STDERR_CAPTURE_MAX_BYTES
    }),
    waitForFlush: async () => {
      if (ended || stderr === null) {
        return;
      }
      await new Promise(resolve31 => {
        let timer2;
        const finish = () => {
          if (timer2 !== void 0) {
            clearTimeout(timer2);
          }
          stderr.off("end", finish);
          resolve31();
        };
        timer2 = setTimeout(finish, STDERR_FLUSH_TIMEOUT_MS);
        timer2.unref();
        stderr.once("end", finish);
      });
    }
  };
}
function annotateMcpStdioConnectError(error3, stderrTail) {
  if (stderrTail === "") {
    return error3;
  }
  const annotated = error3 instanceof Error ? error3 : new Error(String(error3));
  annotated.message = `${annotated.message}; stderr: ${stderrTail}`;
  Object.defineProperty(annotated, STDERR_TAIL_PROPERTY, {
    value: stderrTail,
    enumerable: false,
    configurable: true,
    writable: true
  });
  return annotated;
}
function getMcpStdioStderrTail(error3) {
  if (!(error3 instanceof Error)) {
    return void 0;
  }
  const tail = error3[STDERR_TAIL_PROPERTY];
  return typeof tail === "string" ? tail : void 0;
}
var STDERR_FLUSH_TIMEOUT_MS, STDERR_TAIL_PROPERTY;
var init_stdio_stderr = __esm({
  "../mcp-agent-exec/dist/stdio-stderr.js"() {
    "use strict";

    init_dist25();
    STDERR_FLUSH_TIMEOUT_MS = 250;
    STDERR_TAIL_PROPERTY = "mcpStdioStderrTail";
  }
});
function commandConnectTimeoutMs(startupTimeoutSec, connectTimeoutMs) {
  if (connectTimeoutMs !== void 0) {
    return connectTimeoutMs;
  }
  if (startupTimeoutSec !== void 0 && Number.isFinite(startupTimeoutSec) && startupTimeoutSec > 0) {
    return Math.min(startupTimeoutSec * 1e3, MAX_COMMAND_MCP_CONNECT_TIMEOUT_MS);
  }
  return COMMAND_MCP_CONNECT_TIMEOUT_MS;
}
function recordMcpSdkToolAttempt(ctx, config2, args) {
  try {
    mcpToolAttemptCounter.increment(ctx, 1, mcpToolDialAttemptLabels({
      transport: mcpToolDialTransport(config2),
      ...args
    }));
  } catch {}
}
function mcpTransportOf(config2) {
  if (config2 === void 0) return "unknown";
  return "url" in config2 ? "http" : "stdio";
}
function getMcpOAuthCallbackOwner(redirectUrl) {
  return {
    workspaceId: redirectUrl
  };
}
function encodeMcpOAuthState(identifier2, owner, attemptId) {
  const payload = {
    id: identifier2,
    owner,
    ...(attemptId ? {
      attemptId
    } : {})
  };
  return Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
}
function buildStaticClientInformation(authConfig, redirectUrl) {
  const clientId = resolvedOAuthClientId(authConfig?.CLIENT_ID);
  if (clientId === void 0) {
    return void 0;
  }
  return {
    client_id: clientId,
    ...(authConfig?.CLIENT_SECRET ? {
      client_secret: authConfig.CLIENT_SECRET
    } : {}),
    redirect_uris: getCanonicalMcpOAuthRedirectUris(redirectUrl),
    grant_types: [...OAUTH_GRANT_TYPES],
    response_types: [...OAUTH_RESPONSE_TYPES],
    token_endpoint_auth_method: "none"
  };
}
function resolveClientInformation({
  storedClientInformation,
  staticClientInformation
}) {
  if (!staticClientInformation) {
    return storedClientInformation;
  }
  if (storedClientInformation && storedClientInformation.client_id === staticClientInformation.client_id) {
    return {
      ...staticClientInformation,
      ...storedClientInformation,
      client_secret: staticClientInformation.client_secret ?? storedClientInformation.client_secret,
      redirect_uris: staticClientInformation.redirect_uris,
      grant_types: storedClientInformation.grant_types ?? staticClientInformation.grant_types,
      response_types: storedClientInformation.response_types ?? staticClientInformation.response_types,
      token_endpoint_auth_method: storedClientInformation.token_endpoint_auth_method ?? staticClientInformation.token_endpoint_auth_method
    };
  }
  return staticClientInformation;
}
async function createInMemoryOAuthClientProvider(args) {
  const {
    serverName,
    config: config2,
    tokenStorage
  } = args;
  const restMcpProviderMetadata = await resolveRestMcpProviderMetadataFromPrm(config2.url, args.fetchImpl);
  const authRedirectUrl = mcpOAuthLoopbackRedirectUrl({
    loopbackIpv4: restMcpProviderMetadata?.loopbackIpv4,
    redirectUrl: args.authRedirectUrl
  });
  const staticClientInformation = buildStaticClientInformation(config2.auth, authRedirectUrl);
  const clientInformation = resolveClientInformation({
    storedClientInformation: await tokenStorage.loadClientInformation(),
    staticClientInformation
  });
  return new InMemoryOAuthClientProvider({
    identifier: serverName,
    redirectUrl: authRedirectUrl,
    serverUrl: config2.url,
    restMcpProviderMetadata,
    clientMetadata: {
      redirect_uris: getCanonicalMcpOAuthRedirectUris(authRedirectUrl),
      token_endpoint_auth_method: "none",
      grant_types: [...OAUTH_GRANT_TYPES],
      response_types: [...OAUTH_RESPONSE_TYPES],
      client_name: "Cursor",
      logo_uri: MCP_OAUTH_CLIENT_LOGO_URI
    },
    scopes: config2.auth?.scopes,
    tokens: await tokenStorage.loadTokens(),
    clientInformation,
    saveTokens: newTokens => tokenStorage.saveTokens(newTokens),
    prepareForRefresh: () => tokenStorage.prepareForRefresh?.() ?? Promise.resolve(),
    releaseRefreshLeaseOnError: underlyingError => tokenStorage.releaseRefreshLeaseOnError?.(underlyingError) ?? Promise.resolve(),
    invalidateCredentials: tokenStorage.invalidateCredentials ? scope => tokenStorage.invalidateCredentials(scope) : void 0,
    saveClientInformation: clientInfo => tokenStorage.saveClientInformation(clientInfo),
    addClientAuthentication: tokenStorage.tokenEndpointAuth?.({
      clientId: clientInformation?.client_id
    })
  });
}
function killRegisteredStdioMcpChildren() {
  for (const childPid of liveStdioMcpChildPids) {
    try {
      process.kill(childPid, "SIGKILL");
    } catch {}
  }
}
function registerStdioMcpChildPid(pid) {
  liveStdioMcpChildPids.add(pid);
  if (stdioMcpKillOnExitInstalled) {
    return;
  }
  stdioMcpKillOnExitInstalled = true;
  process.on("exit", killRegisteredStdioMcpChildren);
}
function unregisterStdioMcpChildPid(pid) {
  liveStdioMcpChildPids.delete(pid);
}
function wrapDefaultStdioSpawnAsWorkload(base) {
  if (base !== void 0 || process.platform !== "linux") {
    return base;
  }
  return (command, args, opts) => spawnWorkload(import_node_child_process12.spawn, command, args, opts);
}