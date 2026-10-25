module => {
    module.exports = require("vscode");

    /***/
  }), (/* 2 */
  /***/(__unused_webpack_module, __webpack_exports__, __webpack_require__) => {
    __webpack_require__.r(__webpack_exports__);
    /* harmony export */
    __webpack_require__.d(__webpack_exports__, {
      /* harmony export */BackgroundComposerAuthorityResolver: () => (/* binding */BackgroundComposerAuthorityResolver)
      /* harmony export */
    });
    /* harmony import */
    var vscode__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(1);
    /* harmony import */
    var vscode__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(vscode__WEBPACK_IMPORTED_MODULE_0__);
    /* harmony import */
    var _backgroundComposerAuthority_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(3);
    /* harmony import */
    var _cursorServerConnectionToken_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(202);
    /* harmony import */
    var _cursorServerSocketEndpoint_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(203);
    /* harmony import */
    var _cursorServerUrlRetry_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(204);
    /* harmony import */
    var _staleCursorServerUrls_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(208);
    const CURSOR_SOCKET_CLOSE_ERROR_CODE_TRANSIENT = "CursorSocketTransient";
    function toTemporarilyNotAvailableIfCursorSocketTransient(error) {
      if (!(error instanceof Error)) {
        return error;
      }
      if (error.code === CURSOR_SOCKET_CLOSE_ERROR_CODE_TRANSIENT) {
        return vscode__WEBPACK_IMPORTED_MODULE_0__.RemoteAuthorityResolverError.TemporarilyNotAvailable(error.message);
      }
      return error;
    }
    function toNotAvailableIfPodGone(error) {
      if ((0, _cursorServerUrlRetry_js__WEBPACK_IMPORTED_MODULE_4__.isPodGoneCursorServerUrlError)(error)) {
        return vscode__WEBPACK_IMPORTED_MODULE_0__.RemoteAuthorityResolverError.NotAvailable("This cloud agent's environment is no longer available.");
      }
      const workerDetail = (0, _cursorServerUrlRetry_js__WEBPACK_IMPORTED_MODULE_4__.getTerminalWorkerCursorServerUrlDetail)(error);
      if (workerDetail !== void 0) {
        return vscode__WEBPACK_IMPORTED_MODULE_0__.RemoteAuthorityResolverError.NotAvailable(workerDetail);
      }
      return error;
    }
    function toTemporarilyNotAvailableIfRetryable(error) {
      if (!(0, _cursorServerUrlRetry_js__WEBPACK_IMPORTED_MODULE_4__.isWorkbenchRetryableCursorServerUrlError)(error)) {
        return error;
      }
      const message = error instanceof Error ? error.message : String(error);
      return vscode__WEBPACK_IMPORTED_MODULE_0__.RemoteAuthorityResolverError.TemporarilyNotAvailable(message);
    }
    let _outputChannel;
    function initLogger(outputChannel) {
      _outputChannel = outputChannel;
    }
    function log(...args) {
      const msg = args.map(String).join(" ");
      console.log(`[cursor-resolver]  ${msg}`);
      _outputChannel?.appendLine(`[INFO]  ${msg}`);
    }
    function logError(...args) {
      const msg = args.map(String).join(" ");
      _outputChannel?.appendLine(`[ERROR] ${msg}`);
    }
    function isCursorServerReservedPort(port) {
      return port >= 26e3 && port <= 26999;
    }
    function isFilteredBackgroundComposerPort(port) {
      if (isCursorServerReservedPort(port)) {
        return true;
      }
      if (port >= 5870 && port <= 5890) {
        return true;
      }
      if (port === 2375 || port === 5901 || port === 50052) {
        return true;
      }
      return false;
    }
    function getProductCommit() {
      const commit = vscode__WEBPACK_IMPORTED_MODULE_0__.cursor.productCommit ?? vscode__WEBPACK_IMPORTED_MODULE_0__.cursor.cursorServerCommit;
      if (!commit || !/^[a-zA-Z0-9\-_.]+$/.test(commit)) {
        logError("Invalid or missing product commit", commit);
        throw new Error("Invalid or missing product commit");
      }
      return commit;
    }
    function reportMetric(name, value) {
      try {
        vscode__WEBPACK_IMPORTED_MODULE_0__.cursor.metricsDistribution({
          stat: `background-composer.${name}`,
          value,
          tags: {}
        });
      } catch {}
    }
    class BackgroundComposerAuthorityResolver {
      constructor(connectionTokenProvider, outputChannel) {
        this.connectionTokenProvider = connectionTokenProvider;
        this.staleCursorServerUrls = new _staleCursorServerUrls_js__WEBPACK_IMPORTED_MODULE_5__.StaleCursorServerUrls();
        this.alwaysShowPortsView = true;
        initLogger(outputChannel);
        log("RemoteAuthorityResolver constructor");
      }
      createManagedResolvedAuthority(makeConnection, connectionToken, tunnelFactory) {
        return Object.assign(new vscode__WEBPACK_IMPORTED_MODULE_0__.ManagedResolvedAuthority(makeConnection, connectionToken, tunnelFactory), {
          skipCreateInspectTunnel: true,
          // Cloud agent VMs are Cursor-owned. Each bcId is its own remote
          // authority, so without this the workbench stays untrusted and
          // Glass/IDE prompts "Trust this folder?" for every agent.
          isTrusted: true
        });
      }
      /**
       * Filter out cursor-server reserved ports from being shown as candidates.
       * These ports (26000-26999) are used by cursor-server infrastructure and
       * should not be offered as port forwards in background composers.
       */
      async showCandidatePort(_host, port, _detail) {
        if (isFilteredBackgroundComposerPort(port)) {
          log(`Filtering out reserved/internal port ${port} from candidates`);
          return false;
        }
        return true;
      }
      async fetchCursorServerUrl({
        bcId,
        commit,
        initialUseCache,
        progress
      }) {
        return (0, _cursorServerUrlRetry_js__WEBPACK_IMPORTED_MODULE_4__.retryGetCursorServerUrl)({
          initialUseCache,
          getCursorServerUrl: useCache => withTimer("getCursorServerUrl", async () => {
            try {
              return await this.connectionTokenProvider.getOrCreateCursorServerUrl(bcId, commit, useCache);
            } catch (error) {
              logError("Error getting cursor server url", error);
              this.staleCursorServerUrls.noteFetchError(bcId, error);
              throw error;
            }
          }),
          onRetry: (error, attempt, delayMs) => {
            const statusText = (0, _cursorServerUrlRetry_js__WEBPACK_IMPORTED_MODULE_4__.getCursorServerUrlRetryStatusText)(error);
            if (statusText !== void 0) {
              progress?.report({
                kind: "retrying",
                phase: "connect",
                attempt,
                detail: statusText
              });
            }
            const delayDescription = delayMs > 0 ? `retrying in ${delayMs / 1e3}s` : "retrying immediately";
            log("Error getting cursor server url,", delayDescription, `attempt=${attempt}`, error);
          }
        });
      }
      async resolve(authority, context, progress) {
        return withTimer("resolve", async () => {
          log("resolve", authority, `resolveAttempt=${context.resolveAttempt}`);
          progress?.report({
            phase: "init"
          });
          const parsedAuthority = (0, _backgroundComposerAuthority_js__WEBPACK_IMPORTED_MODULE_1__.parseBackgroundComposerAuthority)(authority, {
            allowInlineJson: (0, _backgroundComposerAuthority_js__WEBPACK_IMPORTED_MODULE_1__.allowsInlineJsonRemoteAuthority)(vscode__WEBPACK_IMPORTED_MODULE_0__.env.uriScheme)
          });
          if (parsedAuthority.kind === "inlineUrl") {
            const url2 = parsedAuthority.url;
            log("resolved url (inline)", url2.host, url2.port);
            const makeConnection2 = async () => {
              try {
                return await createManagedTcpConnection(url2);
              } catch (error) {
                throw toTemporarilyNotAvailableIfCursorSocketTransient(error);
              }
            };
            const tunnelFactory2 = vscode__WEBPACK_IMPORTED_MODULE_0__.cursor.createSocketConsumerTunnelFactory({
              makeConnection: makeConnection2,
              connectionToken: url2.connectionToken,
              endpoint: {
                host: url2.host,
                port: url2.port
              }
            });
            return this.createManagedResolvedAuthority(makeConnection2, url2.connectionToken, tunnelFactory2);
          }
          const bcId = parsedAuthority.bcId;
          progress?.report({
            phase: "auth"
          });
          const commit = getProductCommit();
          const {
            connectionToken
          } = await this.connectionTokenProvider.getOrCreateConnectionToken(bcId, commit);
          progress?.report({
            phase: "get-url"
          });
          const useCachedUrl = this.staleCursorServerUrls.takeUseCache(bcId);
          let url;
          try {
            url = await this.fetchCursorServerUrl({
              bcId,
              commit,
              initialUseCache: useCachedUrl,
              progress
            });
          } catch (error) {
            throw toTemporarilyNotAvailableIfRetryable(toNotAvailableIfPodGone(error));
          }
          log("resolved url", url.host, url.port, `useCachedUrl=${useCachedUrl}`);
          const serverConnectionToken = (0, _cursorServerConnectionToken_js__WEBPACK_IMPORTED_MODULE_2__.selectCursorServerConnectionToken)({
            returnedToken: url.connectionToken,
            mintedToken: connectionToken
          });
          const markCursorServerUrlSuspect = () => {
            if (this.staleCursorServerUrls.markStale(bcId)) {
              log("marking cursor server url suspect, next resolve fetches fresh", bcId);
            }
          };
          const endpointForSocket = (0, _cursorServerSocketEndpoint_js__WEBPACK_IMPORTED_MODULE_3__.socketEndpointSource)(url, async () => {
            try {
              return await this.fetchCursorServerUrl({
                bcId,
                commit,
                initialUseCache: this.staleCursorServerUrls.takeUseCache(bcId),
                progress
              });
            } catch (error) {
              throw toTemporarilyNotAvailableIfRetryable(toNotAvailableIfPodGone(error));
            }
          });
          const makeConnection = async () => {
            progress?.report({
              phase: "socket"
            });
            const endpoint = await endpointForSocket();
            try {
              return await createManagedTcpConnection(endpoint, markCursorServerUrlSuspect);
            } catch (error) {
              markCursorServerUrlSuspect();
              throw toTemporarilyNotAvailableIfCursorSocketTransient(error);
            }
          };
          const tunnelFactory = vscode__WEBPACK_IMPORTED_MODULE_0__.cursor.createSocketConsumerTunnelFactory({
            makeConnection,
            connectionToken: serverConnectionToken,
            endpoint: {
              host: url.host,
              port: url.port
            }
          });
          return this.createManagedResolvedAuthority(makeConnection, serverConnectionToken, tunnelFactory);
        });
      }
    }
    const SUSPECT_QUICK_CLOSE_WINDOW_MS = 1e4;
    async function createManagedTcpConnection(url, onSuspectClose) {
      const useTls = url.port === 443 || (0, _cursorServerSocketEndpoint_js__WEBPACK_IMPORTED_MODULE_3__.usesRelayPath)(url);
      const tcpConn = await vscode__WEBPACK_IMPORTED_MODULE_0__.cursor.createTcpConnection({
        host: url.host,
        port: url.port,
        tls: useTls ? {
          rejectUnauthorized: true,
          servername: url.host
        } : void 0
      });
      log("tcp connection established", `${url.host}:${url.port}`, useTls ? "(tls)" : "(plain)");
      const dataEmitter = new vscode__WEBPACK_IMPORTED_MODULE_0__.EventEmitter();
      const closeEmitter = new vscode__WEBPACK_IMPORTED_MODULE_0__.EventEmitter();
      const endEmitter = new vscode__WEBPACK_IMPORTED_MODULE_0__.EventEmitter();
      const establishedAtMs = Date.now();
      let endedLocally = false;
      tcpConn.onDidReceiveData(data => dataEmitter.fire(data));
      tcpConn.onDidClose(err => {
        const quickClose = Date.now() - establishedAtMs < SUSPECT_QUICK_CLOSE_WINDOW_MS;
        if (!endedLocally && (err !== void 0 || quickClose)) {
          onSuspectClose?.();
        }
        closeEmitter.fire(err);
        endEmitter.fire();
      });
      return {
        onDidReceiveMessage: dataEmitter.event,
        onDidClose: closeEmitter.event,
        onDidEnd: endEmitter.event,
        send: data => {
          tcpConn.send(data);
        },
        end: () => {
          endedLocally = true;
          tcpConn.close();
        },
        connectionOptions: {
          headers: [`Host: ${url.host}:${url.port}`, ...url.headers.map(h => `${h.key}: ${h.value}`)],
          doNotIncludeWsLocalhostPrefix: true,
          ...((0, _cursorServerSocketEndpoint_js__WEBPACK_IMPORTED_MODULE_3__.usesRelayPath)(url) ? {
            path: url.upgradePath
          } : {})
        }
      };
    }
    async function withTimer(name, fn) {
      const start = performance.now();
      try {
        return await fn();
      } finally {
        const end = performance.now();
        reportMetric(name, end - start);
      }
    }

    /***/
  }), (/* 3 */
  /***/(__unused_webpack_module, __webpack_exports__, __webpack_require__) => {
    __webpack_require__.r(__webpack_exports__);
    /* harmony export */
    __webpack_require__.d(__webpack_exports__, {
      /* harmony export */INLINE_JSON_REMOTE_AUTHORITY_SCHEME: () => (/* binding */INLINE_JSON_REMOTE_AUTHORITY_SCHEME),
      /* harmony export */allowsInlineJsonRemoteAuthority: () => (/* binding */allowsInlineJsonRemoteAuthority),
      /* harmony export */parseBackgroundComposerAuthority: () => (/* binding */parseBackgroundComposerAuthority)
      /* harmony export */
    });
    /* harmony import */
    var _bufbuild_protobuf__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(4);
    /* harmony import */
    var proto_aiserver_v1_background_composer_pb_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(7);
    const INLINE_JSON_REMOTE_AUTHORITY_SCHEME = "cursor-dev";
    function allowsInlineJsonRemoteAuthority(uriScheme) {
      return uriScheme === INLINE_JSON_REMOTE_AUTHORITY_SCHEME;
    }
    function parseBackgroundComposerAuthority(authority, options) {
      const indexOfPlus = authority.indexOf("+");
      const bcIdOrUrl = authority.substring(indexOfPlus + 1).trim();
      if (indexOfPlus === -1 || bcIdOrUrl.length === 0) {
        throw new Error("No bcId found in authority");
      }
      if (!bcIdOrUrl.startsWith("{")) {
        return {
          kind: "bcId",
          bcId: bcIdOrUrl
        };
      }
      if (!options.allowInlineJson) {
        throw new Error("Inline remote authority is not supported");
      }
      let url;
      try {
        url = proto_aiserver_v1_background_composer_pb_js__WEBPACK_IMPORTED_MODULE_1__.GetCursorServerUrlResponse.fromJsonString(bcIdOrUrl, {
          ignoreUnknownFields: true
        });
      } catch {
        throw new Error("Invalid url found in authority");
      }
      if (url.host.trim().length === 0 || !Number.isInteger(url.port) || url.port < 1 || url.port > 65535) {
        throw new Error("Invalid url found in authority");
      }
      return {
        kind: "inlineUrl",
        url: (0, _bufbuild_protobuf__WEBPACK_IMPORTED_MODULE_0__.toPlainMessage)(url)
      };
    }

    /***/
  }), (/* 4 */
  /***/(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {
    __webpack_require__.r(__webpack_exports__);
    /* harmony export */
    __webpack_require__.d(__webpack_exports__, {
      /* harmony export */toPlainMessage: () => (/* binding */toPlainMessage)
      /* harmony export */
    });
    /* harmony import */
    var _is_message_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(5);
    // Copyright 2021-2024 Buf Technologies, Inc.
    //
    // Licensed under the Apache License, Version 2.0 (the "License");
    // you may not use this file except in compliance with the License.
    // You may obtain a copy of the License at
    //
    //      http://www.apache.org/licenses/LICENSE-2.0
    //
    // Unless required by applicable law or agreed to in writing, software
    // distributed under the License is distributed on an "AS IS" BASIS,
    // WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
    // See the License for the specific language governing permissions and
    // limitations under the License.
    /* eslint-disable @typescript-eslint/no-explicit-any,@typescript-eslint/no-unsafe-assignment,@typescript-eslint/no-unsafe-member-access,@typescript-eslint/no-unsafe-return,@typescript-eslint/no-unsafe-argument,no-case-declarations */

    /**
     * toPlainMessage returns a new object by stripping
     * all methods from a message, leaving only fields and
     * oneof groups. It is recursive, meaning it applies this
     * same logic to all nested message fields as well.
     *
     * If the argument is already a plain message, it is
     * returned as-is.
     */
    function toPlainMessage(message) {
      if (!(0, _is_message_js__WEBPACK_IMPORTED_MODULE_0__.isMessage)(message)) {
        return message;
      }
      const type = message.getType();
      const target = {};
      for (const member of type.fields.byMember()) {
        const source = message[member.localName];
        let copy;
        if (member.repeated) {
          copy = source.map(e => toPlainValue(e));
        } else if (member.kind == "map") {
          copy = {};
          for (const [key, v] of Object.entries(source)) {
            copy[key] = toPlainValue(v);
          }
        } else if (member.kind == "oneof") {
          const f = member.findField(source.case);
          copy = f ? {
            case: source.case,
            value: toPlainValue(source.value)
          } : {
            case: undefined
          };
        } else {
          copy = toPlainValue(source);
        }
        target[member.localName] = copy;
      }
      return target;
    }
    function toPlainValue(value) {
      if (value === undefined) {
        return value;
      }
      if ((0, _is_message_js__WEBPACK_IMPORTED_MODULE_0__.isMessage)(value)) {
        return toPlainMessage(value);
      }
      if (value instanceof Uint8Array) {
        const c = new Uint8Array(value.byteLength);
        c.set(value);
        return c;
      }
      return value;
    }

    /***/
  }), (/* 5 */
  /***/(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {
    __webpack_require__.r(__webpack_exports__);
    /* harmony export */
    __webpack_require__.d(__webpack_exports__, {
      /* harmony export */isMessage: () => (/* binding */isMessage)
      /* harmony export */
    });
    /* harmony import */
    var _message_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(6);
    // Copyright 2021-2024 Buf Technologies, Inc.
    //
    // Licensed under the Apache License, Version 2.0 (the "License");
    // you may not use this file except in compliance with the License.
    // You may obtain a copy of the License at
    //
    //      http://www.apache.org/licenses/LICENSE-2.0
    //
    // Unless required by applicable law or agreed to in writing, software
    // distributed under the License is distributed on an "AS IS" BASIS,
    // WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
    // See the License for the specific language governing permissions and
    // limitations under the License.

    /**
     * Check whether the given object is any subtype of Message or is a specific
     * Message by passing the type.
     *
     * Just like `instanceof`, `isMessage` narrows the type. The advantage of
     * `isMessage` is that it compares identity by the message type name, not by
     * class identity. This makes it robust against the dual package hazard and
     * similar situations, where the same message is duplicated.
     *
     * This function is _mostly_ equivalent to the `instanceof` operator. For
     * example, `isMessage(foo, MyMessage)` is the same as `foo instanceof MyMessage`,
     * and `isMessage(foo)` is the same as `foo instanceof Message`. In most cases,
     * `isMessage` should be preferred over `instanceof`.
     *
     * However, due to the fact that `isMessage` does not use class identity, there
     * are subtle differences between this function and `instanceof`. Notably,
     * calling `isMessage` on an explicit type of Message will return false.
     */
    function isMessage(arg, type) {
      if (arg === null || typeof arg != "object") {
        return false;
      }
      if (!Object.getOwnPropertyNames(_message_js__WEBPACK_IMPORTED_MODULE_0__.Message.prototype).every(m => m in arg && typeof arg[m] == "function")) {
        return false;
      }
      const actualType = arg.getType();
      if (actualType === null || typeof actualType != "function" || !("typeName" in actualType) || typeof actualType.typeName != "string") {
        return false;
      }
      return type === undefined ? true : actualType.typeName == type.typeName;
    }

    /***/
  }), (/* 6 */
  /***/(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {
    __webpack_require__.r(__webpack_exports__);
    /* harmony export */
    __webpack_require__.d(__webpack_exports__, {
      /* harmony export */Message: () => (/* binding */Message)
      /* harmony export */
    });
    // Copyright 2021-2024 Buf Technologies, Inc.
    //
    // Licensed under the Apache License, Version 2.0 (the "License");
    // you may not use this file except in compliance with the License.
    // You may obtain a copy of the License at
    //
    //      http://www.apache.org/licenses/LICENSE-2.0
    //
    // Unless required by applicable law or agreed to in writing, software
    // distributed under the License is distributed on an "AS IS" BASIS,
    // WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
    // See the License for the specific language governing permissions and
    // limitations under the License.
    /**
     * Message is the base class of every message, generated, or created at
     * runtime.
     *
     * It is _not_ safe to extend this class. If you want to create a message at
     * run time, use proto3.makeMessageType().
     */
    class Message {
      /**
       * Compare with a message of the same type.
       * Note that this function disregards extensions and unknown fields.
       */
      equals(other) {
        return this.getType().runtime.util.equals(this.getType(), this, other);
      }
      /**
       * Create a deep copy.
       */
      clone() {
        return this.getType().runtime.util.clone(this);
      }
      /**
       * Parse from binary data, merging fields.
       *
       * Repeated fields are appended. Map entries are added, overwriting
       * existing keys.
       *
       * If a message field is already present, it will be merged with the
       * new data.
       */
      fromBinary(bytes, options) {
        const type = this.getType(),
          format = type.runtime.bin,
          opt = format.makeReadOptions(options);
        format.readMessage(this, opt.readerFactory(bytes), bytes.byteLength, opt);
        return this;
      }
      /**
       * Parse a message from a JSON value.
       */
      fromJson(jsonValue, options) {
        const type = this.getType(),
          format = type.runtime.json,
          opt = format.makeReadOptions(options);
        format.readMessage(type, jsonValue, opt, this);
        return this;
      }
      /**
       * Parse a message from a JSON string.
       */
      fromJsonString(jsonString, options) {
        let json;
        try {
          json = JSON.parse(jsonString);
        } catch (e) {
          throw new Error(`cannot decode ${this.getType().typeName} from JSON: ${e instanceof Error ? e.message : String(e)}`);
        }
        return this.fromJson(json, options);
      }
      /**
       * Serialize the message to binary data.
       */
      toBinary(options) {
        const type = this.getType(),
          bin = type.runtime.bin,
          opt = bin.makeWriteOptions(options),
          writer = opt.writerFactory();
        bin.writeMessage(this, writer, opt);
        return writer.finish();
      }
      /**
       * Serialize the message to a JSON value, a JavaScript value that can be
       * passed to JSON.stringify().
       */
      toJson(options) {
        const type = this.getType(),
          json = type.runtime.json,
          opt = json.makeWriteOptions(options);
        return json.writeMessage(this, opt);
      }
      /**
       * Serialize the message to a JSON string.
       */
      toJsonString(options) {
        var _a;
        const value = this.toJson(options);
        return JSON.stringify(value, null, (_a = options === null || options === void 0 ? void 0 : options.prettySpaces) !== null && _a !== void 0 ? _a : 0);
      }
      /**
       * Override for serialization behavior. This will be invoked when calling
       * JSON.stringify on this message (i.e. JSON.stringify(msg)).
       *
       * Note that this will not serialize google.protobuf.Any with a packed
       * message because the protobuf JSON format specifies that it needs to be
       * unpacked, and this is only possible with a type registry to look up the
       * message type.  As a result, attempting to serialize a message with this
       * type will throw an Error.
       *
       * This method is protected because you should not need to invoke it
       * directly -- instead use JSON.stringify or toJsonString for
       * stringified JSON.  Alternatively, if actual JSON is desired, you should
       * use toJson.
       */
      toJSON() {
        return this.toJson({
          emitDefaultValues: true
        });
      }
      /**
       * Retrieve the MessageType of this message - a singleton that represents
       * the protobuf message declaration and provides metadata for reflection-
       * based operations.
       */
      getType() {
        // Any class that extends Message _must_ provide a complete static
        // implementation of MessageType.
        // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access,@typescript-eslint/no-unsafe-return
        return Object.getPrototypeOf(this).constructor;
      }
    }

    /***/
  }