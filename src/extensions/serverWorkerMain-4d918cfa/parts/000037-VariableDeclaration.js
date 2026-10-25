var require_api = __commonJS({
  "node_modules/vscode-jsonrpc/lib/common/api.js"(exports) {
    "use strict";

    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    exports.ProgressType = exports.ProgressToken = exports.createMessageConnection = exports.NullLogger = exports.ConnectionOptions = exports.ConnectionStrategy = exports.AbstractMessageBuffer = exports.WriteableStreamMessageWriter = exports.AbstractMessageWriter = exports.MessageWriter = exports.ReadableStreamMessageReader = exports.AbstractMessageReader = exports.MessageReader = exports.SharedArrayReceiverStrategy = exports.SharedArraySenderStrategy = exports.CancellationToken = exports.CancellationTokenSource = exports.Emitter = exports.Event = exports.Disposable = exports.LRUCache = exports.Touch = exports.LinkedMap = exports.ParameterStructures = exports.NotificationType9 = exports.NotificationType8 = exports.NotificationType7 = exports.NotificationType6 = exports.NotificationType5 = exports.NotificationType4 = exports.NotificationType3 = exports.NotificationType2 = exports.NotificationType1 = exports.NotificationType0 = exports.NotificationType = exports.ErrorCodes = exports.ResponseError = exports.RequestType9 = exports.RequestType8 = exports.RequestType7 = exports.RequestType6 = exports.RequestType5 = exports.RequestType4 = exports.RequestType3 = exports.RequestType2 = exports.RequestType1 = exports.RequestType0 = exports.RequestType = exports.Message = exports.RAL = void 0;
    exports.MessageStrategy = exports.CancellationStrategy = exports.CancellationSenderStrategy = exports.CancellationReceiverStrategy = exports.ConnectionError = exports.ConnectionErrors = exports.LogTraceNotification = exports.SetTraceNotification = exports.TraceFormat = exports.TraceValues = exports.Trace = void 0;
    var messages_1 = require_messages();
    Object.defineProperty(exports, "Message", {
      enumerable: true,
      get: function () {
        return messages_1.Message;
      }
    });
    Object.defineProperty(exports, "RequestType", {
      enumerable: true,
      get: function () {
        return messages_1.RequestType;
      }
    });
    Object.defineProperty(exports, "RequestType0", {
      enumerable: true,
      get: function () {
        return messages_1.RequestType0;
      }
    });
    Object.defineProperty(exports, "RequestType1", {
      enumerable: true,
      get: function () {
        return messages_1.RequestType1;
      }
    });
    Object.defineProperty(exports, "RequestType2", {
      enumerable: true,
      get: function () {
        return messages_1.RequestType2;
      }
    });
    Object.defineProperty(exports, "RequestType3", {
      enumerable: true,
      get: function () {
        return messages_1.RequestType3;
      }
    });
    Object.defineProperty(exports, "RequestType4", {
      enumerable: true,
      get: function () {
        return messages_1.RequestType4;
      }
    });
    Object.defineProperty(exports, "RequestType5", {
      enumerable: true,
      get: function () {
        return messages_1.RequestType5;
      }
    });
    Object.defineProperty(exports, "RequestType6", {
      enumerable: true,
      get: function () {
        return messages_1.RequestType6;
      }
    });
    Object.defineProperty(exports, "RequestType7", {
      enumerable: true,
      get: function () {
        return messages_1.RequestType7;
      }
    });
    Object.defineProperty(exports, "RequestType8", {
      enumerable: true,
      get: function () {
        return messages_1.RequestType8;
      }
    });
    Object.defineProperty(exports, "RequestType9", {
      enumerable: true,
      get: function () {
        return messages_1.RequestType9;
      }
    });
    Object.defineProperty(exports, "ResponseError", {
      enumerable: true,
      get: function () {
        return messages_1.ResponseError;
      }
    });
    Object.defineProperty(exports, "ErrorCodes", {
      enumerable: true,
      get: function () {
        return messages_1.ErrorCodes;
      }
    });
    Object.defineProperty(exports, "NotificationType", {
      enumerable: true,
      get: function () {
        return messages_1.NotificationType;
      }
    });
    Object.defineProperty(exports, "NotificationType0", {
      enumerable: true,
      get: function () {
        return messages_1.NotificationType0;
      }
    });
    Object.defineProperty(exports, "NotificationType1", {
      enumerable: true,
      get: function () {
        return messages_1.NotificationType1;
      }
    });
    Object.defineProperty(exports, "NotificationType2", {
      enumerable: true,
      get: function () {
        return messages_1.NotificationType2;
      }
    });
    Object.defineProperty(exports, "NotificationType3", {
      enumerable: true,
      get: function () {
        return messages_1.NotificationType3;
      }
    });
    Object.defineProperty(exports, "NotificationType4", {
      enumerable: true,
      get: function () {
        return messages_1.NotificationType4;
      }
    });
    Object.defineProperty(exports, "NotificationType5", {
      enumerable: true,
      get: function () {
        return messages_1.NotificationType5;
      }
    });
    Object.defineProperty(exports, "NotificationType6", {
      enumerable: true,
      get: function () {
        return messages_1.NotificationType6;
      }
    });
    Object.defineProperty(exports, "NotificationType7", {
      enumerable: true,
      get: function () {
        return messages_1.NotificationType7;
      }
    });
    Object.defineProperty(exports, "NotificationType8", {
      enumerable: true,
      get: function () {
        return messages_1.NotificationType8;
      }
    });
    Object.defineProperty(exports, "NotificationType9", {
      enumerable: true,
      get: function () {
        return messages_1.NotificationType9;
      }
    });
    Object.defineProperty(exports, "ParameterStructures", {
      enumerable: true,
      get: function () {
        return messages_1.ParameterStructures;
      }
    });
    var linkedMap_1 = require_linkedMap();
    Object.defineProperty(exports, "LinkedMap", {
      enumerable: true,
      get: function () {
        return linkedMap_1.LinkedMap;
      }
    });
    Object.defineProperty(exports, "LRUCache", {
      enumerable: true,
      get: function () {
        return linkedMap_1.LRUCache;
      }
    });
    Object.defineProperty(exports, "Touch", {
      enumerable: true,
      get: function () {
        return linkedMap_1.Touch;
      }
    });
    var disposable_1 = require_disposable();
    Object.defineProperty(exports, "Disposable", {
      enumerable: true,
      get: function () {
        return disposable_1.Disposable;
      }
    });
    var events_1 = require_events();
    Object.defineProperty(exports, "Event", {
      enumerable: true,
      get: function () {
        return events_1.Event;
      }
    });
    Object.defineProperty(exports, "Emitter", {
      enumerable: true,
      get: function () {
        return events_1.Emitter;
      }
    });
    var cancellation_1 = require_cancellation();
    Object.defineProperty(exports, "CancellationTokenSource", {
      enumerable: true,
      get: function () {
        return cancellation_1.CancellationTokenSource;
      }
    });
    Object.defineProperty(exports, "CancellationToken", {
      enumerable: true,
      get: function () {
        return cancellation_1.CancellationToken;
      }
    });
    var sharedArrayCancellation_1 = require_sharedArrayCancellation();
    Object.defineProperty(exports, "SharedArraySenderStrategy", {
      enumerable: true,
      get: function () {
        return sharedArrayCancellation_1.SharedArraySenderStrategy;
      }
    });
    Object.defineProperty(exports, "SharedArrayReceiverStrategy", {
      enumerable: true,
      get: function () {
        return sharedArrayCancellation_1.SharedArrayReceiverStrategy;
      }
    });
    var messageReader_1 = require_messageReader();
    Object.defineProperty(exports, "MessageReader", {
      enumerable: true,
      get: function () {
        return messageReader_1.MessageReader;
      }
    });
    Object.defineProperty(exports, "AbstractMessageReader", {
      enumerable: true,
      get: function () {
        return messageReader_1.AbstractMessageReader;
      }
    });
    Object.defineProperty(exports, "ReadableStreamMessageReader", {
      enumerable: true,
      get: function () {
        return messageReader_1.ReadableStreamMessageReader;
      }
    });
    var messageWriter_1 = require_messageWriter();
    Object.defineProperty(exports, "MessageWriter", {
      enumerable: true,
      get: function () {
        return messageWriter_1.MessageWriter;
      }
    });
    Object.defineProperty(exports, "AbstractMessageWriter", {
      enumerable: true,
      get: function () {
        return messageWriter_1.AbstractMessageWriter;
      }
    });
    Object.defineProperty(exports, "WriteableStreamMessageWriter", {
      enumerable: true,
      get: function () {
        return messageWriter_1.WriteableStreamMessageWriter;
      }
    });
    var messageBuffer_1 = require_messageBuffer();
    Object.defineProperty(exports, "AbstractMessageBuffer", {
      enumerable: true,
      get: function () {
        return messageBuffer_1.AbstractMessageBuffer;
      }
    });
    var connection_1 = require_connection();
    Object.defineProperty(exports, "ConnectionStrategy", {
      enumerable: true,
      get: function () {
        return connection_1.ConnectionStrategy;
      }
    });
    Object.defineProperty(exports, "ConnectionOptions", {
      enumerable: true,
      get: function () {
        return connection_1.ConnectionOptions;
      }
    });
    Object.defineProperty(exports, "NullLogger", {
      enumerable: true,
      get: function () {
        return connection_1.NullLogger;
      }
    });
    Object.defineProperty(exports, "createMessageConnection", {
      enumerable: true,
      get: function () {
        return connection_1.createMessageConnection;
      }
    });
    Object.defineProperty(exports, "ProgressToken", {
      enumerable: true,
      get: function () {
        return connection_1.ProgressToken;
      }
    });
    Object.defineProperty(exports, "ProgressType", {
      enumerable: true,
      get: function () {
        return connection_1.ProgressType;
      }
    });
    Object.defineProperty(exports, "Trace", {
      enumerable: true,
      get: function () {
        return connection_1.Trace;
      }
    });
    Object.defineProperty(exports, "TraceValues", {
      enumerable: true,
      get: function () {
        return connection_1.TraceValues;
      }
    });
    Object.defineProperty(exports, "TraceFormat", {
      enumerable: true,
      get: function () {
        return connection_1.TraceFormat;
      }
    });
    Object.defineProperty(exports, "SetTraceNotification", {
      enumerable: true,
      get: function () {
        return connection_1.SetTraceNotification;
      }
    });
    Object.defineProperty(exports, "LogTraceNotification", {
      enumerable: true,
      get: function () {
        return connection_1.LogTraceNotification;
      }
    });
    Object.defineProperty(exports, "ConnectionErrors", {
      enumerable: true,
      get: function () {
        return connection_1.ConnectionErrors;
      }
    });
    Object.defineProperty(exports, "ConnectionError", {
      enumerable: true,
      get: function () {
        return connection_1.ConnectionError;
      }
    });
    Object.defineProperty(exports, "CancellationReceiverStrategy", {
      enumerable: true,
      get: function () {
        return connection_1.CancellationReceiverStrategy;
      }
    });
    Object.defineProperty(exports, "CancellationSenderStrategy", {
      enumerable: true,
      get: function () {
        return connection_1.CancellationSenderStrategy;
      }
    });
    Object.defineProperty(exports, "CancellationStrategy", {
      enumerable: true,
      get: function () {
        return connection_1.CancellationStrategy;
      }
    });
    Object.defineProperty(exports, "MessageStrategy", {
      enumerable: true,
      get: function () {
        return connection_1.MessageStrategy;
      }
    });
    var ral_1 = require_ral();
    exports.RAL = ral_1.default;
  }
});

// node_modules/vscode-jsonrpc/lib/node/ril.js
var require_ril = __commonJS({
  "node_modules/vscode-jsonrpc/lib/node/ril.js"(exports) {
    "use strict";

    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    var util_1 = __require("util");
    var api_1 = require_api();
    var MessageBuffer = class _MessageBuffer extends api_1.AbstractMessageBuffer {
      constructor(encoding = "utf-8") {
        super(encoding);
      }
      emptyBuffer() {
        return _MessageBuffer.emptyBuffer;
      }
      fromString(value, encoding) {
        return Buffer.from(value, encoding);
      }
      toString(value, encoding) {
        if (value instanceof Buffer) {
          return value.toString(encoding);
        } else {
          return new util_1.TextDecoder(encoding).decode(value);
        }
      }
      asNative(buffer, length) {
        if (length === void 0) {
          return buffer instanceof Buffer ? buffer : Buffer.from(buffer);
        } else {
          return buffer instanceof Buffer ? buffer.slice(0, length) : Buffer.from(buffer, 0, length);
        }
      }
      allocNative(length) {
        return Buffer.allocUnsafe(length);
      }
    };
    MessageBuffer.emptyBuffer = Buffer.allocUnsafe(0);
    var ReadableStreamWrapper = class {
      constructor(stream) {
        this.stream = stream;
      }
      onClose(listener) {
        this.stream.on("close", listener);
        return api_1.Disposable.create(() => this.stream.off("close", listener));
      }
      onError(listener) {
        this.stream.on("error", listener);
        return api_1.Disposable.create(() => this.stream.off("error", listener));
      }
      onEnd(listener) {
        this.stream.on("end", listener);
        return api_1.Disposable.create(() => this.stream.off("end", listener));
      }
      onData(listener) {
        this.stream.on("data", listener);
        return api_1.Disposable.create(() => this.stream.off("data", listener));
      }
    };
    var WritableStreamWrapper = class {
      constructor(stream) {
        this.stream = stream;
      }
      onClose(listener) {
        this.stream.on("close", listener);
        return api_1.Disposable.create(() => this.stream.off("close", listener));
      }
      onError(listener) {
        this.stream.on("error", listener);
        return api_1.Disposable.create(() => this.stream.off("error", listener));
      }
      onEnd(listener) {
        this.stream.on("end", listener);
        return api_1.Disposable.create(() => this.stream.off("end", listener));
      }
      write(data, encoding) {
        return new Promise((resolve2, reject) => {
          const callback = error => {
            if (error === void 0 || error === null) {
              resolve2();
            } else {
              reject(error);
            }
          };
          if (typeof data === "string") {
            this.stream.write(data, encoding, callback);
          } else {
            this.stream.write(data, callback);
          }
        });
      }
      end() {
        this.stream.end();
      }
    };
    var _ril = Object.freeze({
      messageBuffer: Object.freeze({
        create: encoding => new MessageBuffer(encoding)
      }),
      applicationJson: Object.freeze({
        encoder: Object.freeze({
          name: "application/json",
          encode: (msg, options) => {
            try {
              return Promise.resolve(Buffer.from(JSON.stringify(msg, void 0, 0), options.charset));
            } catch (err) {
              return Promise.reject(err);
            }
          }
        }),
        decoder: Object.freeze({
          name: "application/json",
          decode: (buffer, options) => {
            try {
              if (buffer instanceof Buffer) {
                return Promise.resolve(JSON.parse(buffer.toString(options.charset)));
              } else {
                return Promise.resolve(JSON.parse(new util_1.TextDecoder(options.charset).decode(buffer)));
              }
            } catch (err) {
              return Promise.reject(err);
            }
          }
        })
      }),
      stream: Object.freeze({
        asReadableStream: stream => new ReadableStreamWrapper(stream),
        asWritableStream: stream => new WritableStreamWrapper(stream)
      }),
      console,
      timer: Object.freeze({
        setTimeout(callback, ms, ...args) {
          const handle = setTimeout(callback, ms, ...args);
          return {
            dispose: () => clearTimeout(handle)
          };
        },
        setImmediate(callback, ...args) {
          const handle = setImmediate(callback, ...args);
          return {
            dispose: () => clearImmediate(handle)
          };
        },
        setInterval(callback, ms, ...args) {
          const handle = setInterval(callback, ms, ...args);
          return {
            dispose: () => clearInterval(handle)
          };
        }
      })
    });
    function RIL() {
      return _ril;
    }
    (function (RIL2) {
      function install() {
        api_1.RAL.install(_ril);
      }
      RIL2.install = install;
    })(RIL || (RIL = {}));
    exports.default = RIL;
  }
});

// node_modules/vscode-jsonrpc/lib/node/main.js
var require_main2 = __commonJS({
  "node_modules/vscode-jsonrpc/lib/node/main.js"(exports) {
    "use strict";

    var __createBinding = exports && exports.__createBinding || (Object.create ? (function (o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      var desc = Object.getOwnPropertyDescriptor(m, k);
      if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
        desc = {
          enumerable: true,
          get: function () {
            return m[k];
          }
        };
      }
      Object.defineProperty(o, k2, desc);
    }) : (function (o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      o[k2] = m[k];
    }));
    var __exportStar = exports && exports.__exportStar || function (m, exports2) {
      for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports2, p)) __createBinding(exports2, m, p);
    };
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    exports.createMessageConnection = exports.createServerSocketTransport = exports.createClientSocketTransport = exports.createServerPipeTransport = exports.createClientPipeTransport = exports.generateRandomPipeName = exports.StreamMessageWriter = exports.StreamMessageReader = exports.SocketMessageWriter = exports.SocketMessageReader = exports.PortMessageWriter = exports.PortMessageReader = exports.IPCMessageWriter = exports.IPCMessageReader = void 0;
    var ril_1 = require_ril();
    ril_1.default.install();
    var path4 = __require("path");
    var os = __require("os");
    var crypto_1 = __require("crypto");
    var net_1 = __require("net");
    var api_1 = require_api();
    __exportStar(require_api(), exports);
    var IPCMessageReader = class extends api_1.AbstractMessageReader {
      constructor(process2) {
        super();
        this.process = process2;
        let eventEmitter = this.process;
        eventEmitter.on("error", error => this.fireError(error));
        eventEmitter.on("close", () => this.fireClose());
      }
      listen(callback) {
        this.process.on("message", callback);
        return api_1.Disposable.create(() => this.process.off("message", callback));
      }
    };
    exports.IPCMessageReader = IPCMessageReader;
    var IPCMessageWriter = class extends api_1.AbstractMessageWriter {
      constructor(process2) {
        super();
        this.process = process2;
        this.errorCount = 0;
        const eventEmitter = this.process;
        eventEmitter.on("error", error => this.fireError(error));
        eventEmitter.on("close", () => this.fireClose);
      }
      write(msg) {
        try {
          if (typeof this.process.send === "function") {
            this.process.send(msg, void 0, void 0, error => {
              if (error) {
                this.errorCount++;
                this.handleError(error, msg);
              } else {
                this.errorCount = 0;
              }
            });
          }
          return Promise.resolve();
        } catch (error) {
          this.handleError(error, msg);
          return Promise.reject(error);
        }
      }
      handleError(error, msg) {
        this.errorCount++;
        this.fireError(error, msg, this.errorCount);
      }
      end() {}
    };
    exports.IPCMessageWriter = IPCMessageWriter;
    var PortMessageReader = class extends api_1.AbstractMessageReader {
      constructor(port) {
        super();
        this.onData = new api_1.Emitter();
        port.on("close", () => this.fireClose);
        port.on("error", error => this.fireError(error));
        port.on("message", message => {
          this.onData.fire(message);
        });
      }
      listen(callback) {
        return this.onData.event(callback);
      }
    };
    exports.PortMessageReader = PortMessageReader;
    var PortMessageWriter = class extends api_1.AbstractMessageWriter {
      constructor(port) {
        super();
        this.port = port;
        this.errorCount = 0;
        port.on("close", () => this.fireClose());
        port.on("error", error => this.fireError(error));
      }
      write(msg) {
        try {
          this.port.postMessage(msg);
          return Promise.resolve();
        } catch (error) {
          this.handleError(error, msg);
          return Promise.reject(error);
        }
      }
      handleError(error, msg) {
        this.errorCount++;
        this.fireError(error, msg, this.errorCount);
      }
      end() {}
    };
    exports.PortMessageWriter = PortMessageWriter;
    var SocketMessageReader = class extends api_1.ReadableStreamMessageReader {
      constructor(socket, encoding = "utf-8") {
        super((0, ril_1.default)().stream.asReadableStream(socket), encoding);
      }
    };
    exports.SocketMessageReader = SocketMessageReader;
    var SocketMessageWriter = class extends api_1.WriteableStreamMessageWriter {
      constructor(socket, options) {
        super((0, ril_1.default)().stream.asWritableStream(socket), options);
        this.socket = socket;
      }
      dispose() {
        super.dispose();
        this.socket.destroy();
      }
    };
    exports.SocketMessageWriter = SocketMessageWriter;
    var StreamMessageReader = class extends api_1.ReadableStreamMessageReader {
      constructor(readable, encoding) {
        super((0, ril_1.default)().stream.asReadableStream(readable), encoding);
      }
    };
    exports.StreamMessageReader = StreamMessageReader;
    var StreamMessageWriter = class extends api_1.WriteableStreamMessageWriter {
      constructor(writable, options) {
        super((0, ril_1.default)().stream.asWritableStream(writable), options);
      }
    };
    exports.StreamMessageWriter = StreamMessageWriter;
    var XDG_RUNTIME_DIR = process.env["XDG_RUNTIME_DIR"];
    var safeIpcPathLengths = /* @__PURE__ */new Map([["linux", 107], ["darwin", 103]]);
    function generateRandomPipeName() {
      const randomSuffix = (0, crypto_1.randomBytes)(21).toString("hex");
      if (process.platform === "win32") {
        return `\\\\.\\pipe\\vscode-jsonrpc-${randomSuffix}-sock`;
      }
      let result;
      if (XDG_RUNTIME_DIR) {
        result = path4.join(XDG_RUNTIME_DIR, `vscode-ipc-${randomSuffix}.sock`);
      } else {
        result = path4.join(os.tmpdir(), `vscode-${randomSuffix}.sock`);
      }
      const limit = safeIpcPathLengths.get(process.platform);
      if (limit !== void 0 && result.length > limit) {
        (0, ril_1.default)().console.warn(`WARNING: IPC handle "${result}" is longer than ${limit} characters.`);
      }
      return result;
    }
    exports.generateRandomPipeName = generateRandomPipeName;
    function createClientPipeTransport(pipeName, encoding = "utf-8") {
      let connectResolve;
      const connected = new Promise((resolve2, _reject) => {
        connectResolve = resolve2;
      });
      return new Promise((resolve2, reject) => {
        let server = (0, net_1.createServer)(socket => {
          server.close();
          connectResolve([new SocketMessageReader(socket, encoding), new SocketMessageWriter(socket, encoding)]);
        });
        server.on("error", reject);
        server.listen(pipeName, () => {
          server.removeListener("error", reject);
          resolve2({
            onConnected: () => {
              return connected;
            }
          });
        });
      });
    }
    exports.createClientPipeTransport = createClientPipeTransport;
    function createServerPipeTransport(pipeName, encoding = "utf-8") {
      const socket = (0, net_1.createConnection)(pipeName);
      return [new SocketMessageReader(socket, encoding), new SocketMessageWriter(socket, encoding)];
    }
    exports.createServerPipeTransport = createServerPipeTransport;
    function createClientSocketTransport(port, encoding = "utf-8") {
      let connectResolve;
      const connected = new Promise((resolve2, _reject) => {
        connectResolve = resolve2;
      });
      return new Promise((resolve2, reject) => {
        const server = (0, net_1.createServer)(socket => {
          server.close();
          connectResolve([new SocketMessageReader(socket, encoding), new SocketMessageWriter(socket, encoding)]);
        });
        server.on("error", reject);
        server.listen(port, "127.0.0.1", () => {
          server.removeListener("error", reject);
          resolve2({
            onConnected: () => {
              return connected;
            }
          });
        });
      });
    }
    exports.createClientSocketTransport = createClientSocketTransport;
    function createServerSocketTransport(port, encoding = "utf-8") {
      const socket = (0, net_1.createConnection)(port, "127.0.0.1");
      return [new SocketMessageReader(socket, encoding), new SocketMessageWriter(socket, encoding)];
    }
    exports.createServerSocketTransport = createServerSocketTransport;
    function isReadableStream(value) {
      const candidate = value;
      return candidate.read !== void 0 && candidate.addListener !== void 0;
    }
    function isWritableStream(value) {
      const candidate = value;
      return candidate.write !== void 0 && candidate.addListener !== void 0;
    }
    function createMessageConnection(input, output, logger, options) {
      if (!logger) {
        logger = api_1.NullLogger;
      }
      const reader = isReadableStream(input) ? new StreamMessageReader(input) : input;
      const writer = isWritableStream(output) ? new StreamMessageWriter(output) : output;
      if (api_1.ConnectionStrategy.is(options)) {
        options = {
          connectionStrategy: options
        };
      }
      return (0, api_1.createMessageConnection)(reader, writer, logger, options);
    }
    exports.createMessageConnection = createMessageConnection;
  }
});

// node_modules/vscode-jsonrpc/node.js
var require_node = __commonJS({
  "node_modules/vscode-jsonrpc/node.js"(exports, module) {
    "use strict";

    module.exports = require_main2();
  }
});