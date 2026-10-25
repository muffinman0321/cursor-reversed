function createClientStreamingFn(transport, service, method) {
  return async function (request3, options2) {
    var _a18, e_1, _b2, _c;
    var _d, _e2;
    const response = await transport.stream(service, method, options2 === null || options2 === void 0 ? void 0 : options2.signal, options2 === null || options2 === void 0 ? void 0 : options2.timeoutMs, options2 === null || options2 === void 0 ? void 0 : options2.headers, request3, options2 === null || options2 === void 0 ? void 0 : options2.contextValues);
    (_d = options2 === null || options2 === void 0 ? void 0 : options2.onHeader) === null || _d === void 0 ? void 0 : _d.call(options2, response.header);
    let singleMessage;
    let count2 = 0;
    try {
      for (var _f = true, _g = __asyncValues2(response.message), _h; _h = await _g.next(), _a18 = _h.done, !_a18; _f = true) {
        _c = _h.value;
        _f = false;
        const message = _c;
        singleMessage = message;
        count2++;
      }
    } catch (e_1_1) {
      e_1 = {
        error: e_1_1
      };
    } finally {
      try {
        if (!_f && !_a18 && (_b2 = _g.return)) await _b2.call(_g);
      } finally {
        if (e_1) throw e_1.error;
      }
    }
    if (!singleMessage) {
      throw new ConnectError("protocol error: missing response message", Code.Unimplemented);
    }
    if (count2 > 1) {
      throw new ConnectError("protocol error: received extra messages for client streaming method", Code.Unimplemented);
    }
    (_e2 = options2 === null || options2 === void 0 ? void 0 : options2.onTrailer) === null || _e2 === void 0 ? void 0 : _e2.call(options2, response.trailer);
    return singleMessage;
  };
}
function createBiDiStreamingFn(transport, service, method) {
  return function (request3, options2) {
    return handleStreamResponse(transport.stream(service, method, options2 === null || options2 === void 0 ? void 0 : options2.signal, options2 === null || options2 === void 0 ? void 0 : options2.timeoutMs, options2 === null || options2 === void 0 ? void 0 : options2.headers, request3, options2 === null || options2 === void 0 ? void 0 : options2.contextValues), options2);
  };
}
function handleStreamResponse(stream3, options2) {
  const it2 = (function () {
    return __asyncGenerator2(this, arguments, function* () {
      var _a18, _b2;
      const response = yield __await2(stream3);
      (_a18 = options2 === null || options2 === void 0 ? void 0 : options2.onHeader) === null || _a18 === void 0 ? void 0 : _a18.call(options2, response.header);
      yield __await2(yield* __asyncDelegator2(__asyncValues2(response.message)));
      (_b2 = options2 === null || options2 === void 0 ? void 0 : options2.onTrailer) === null || _b2 === void 0 ? void 0 : _b2.call(options2, response.trailer);
    });
  })()[Symbol.asyncIterator]();
  return {
    [Symbol.asyncIterator]: () => ({
      next: () => it2.next()
    })
  };
}
var __asyncValues2, __await2, __asyncDelegator2, __asyncGenerator2;
var init_promise_client = __esm({
  "../../node_modules/.pnpm/@connectrpc+connect@1.6.1_p_c9bdc997d82622067cc922804d7b4f50/node_modules/@connectrpc/connect/dist/esm/promise-client.js"() {
    init_esm2();
    init_any_client();
    init_connect_error();
    init_code();
    init_async_iterable();
    __asyncValues2 = function (o) {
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
    __await2 = function (v2) {
      return this instanceof __await2 ? (this.v = v2, this) : new __await2(v2);
    };
    __asyncDelegator2 = function (o) {
      var i, p2;
      return i = {}, verb("next"), verb("throw", function (e) {
        throw e;
      }), verb("return"), i[Symbol.iterator] = function () {
        return this;
      }, i;
      function verb(n, f2) {
        i[n] = o[n] ? function (v2) {
          return (p2 = !p2) ? {
            value: __await2(o[n](v2)),
            done: false
          } : f2 ? f2(v2) : v2;
        } : f2;
      }
    };
    __asyncGenerator2 = function (thisArg, _arguments, generator) {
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
        r.value instanceof __await2 ? Promise.resolve(r.value.v).then(fulfill, reject2) : settle2(q2[0][2], r);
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
function createLinkedAbortController(...signals) {
  const controller = new AbortController();
  const sa = signals.filter(s3 => s3 !== void 0).concat(controller.signal);
  for (const signal of sa) {
    if (signal.aborted) {
      onAbort.apply(signal);
      break;
    }
    signal.addEventListener("abort", onAbort);
  }
  function onAbort() {
    if (!controller.signal.aborted) {
      controller.abort(getAbortSignalReason(this));
    }
    for (const signal of sa) {
      signal.removeEventListener("abort", onAbort);
    }
  }
  return controller;
}
function createDeadlineSignal(timeoutMs) {
  const controller = new AbortController();
  const listener = () => {
    controller.abort(new ConnectError("the operation timed out", Code.DeadlineExceeded));
  };
  let timeoutId;
  if (timeoutMs !== void 0) {
    if (timeoutMs <= 0) listener();else timeoutId = setTimeout(listener, timeoutMs);
  }
  return {
    signal: controller.signal,
    cleanup: () => clearTimeout(timeoutId)
  };
}
function getAbortSignalReason(signal) {
  if (!signal.aborted) {
    return void 0;
  }
  if (signal.reason !== void 0) {
    return signal.reason;
  }
  const e = new Error("This operation was aborted");
  e.name = "AbortError";
  return e;
}
var init_signals = __esm({
  "../../node_modules/.pnpm/@connectrpc+connect@1.6.1_p_c9bdc997d82622067cc922804d7b4f50/node_modules/@connectrpc/connect/dist/esm/protocol/signals.js"() {
    init_connect_error();
    init_code();
  }
});
function createContextValues() {
  return {
    get(key) {
      return key.id in this ? this[key.id] : key.defaultValue;
    },
    set(key, value) {
      this[key.id] = value;
      return this;
    },
    delete(key) {
      delete this[key.id];
      return this;
    }
  };
}
function createContextKey2(defaultValue, options2) {
  return {
    id: Symbol(options2 === null || options2 === void 0 ? void 0 : options2.description),
    defaultValue
  };
}
var init_context_values = __esm({
  "../../node_modules/.pnpm/@connectrpc+connect@1.6.1_p_c9bdc997d82622067cc922804d7b4f50/node_modules/@connectrpc/connect/dist/esm/context-values.js"() {}
});
function createHandlerContext(init) {
  var _a18;
  let timeoutMs;
  if (init.timeoutMs !== void 0) {
    const date4 = new Date(Date.now() + init.timeoutMs);
    timeoutMs = () => date4.getTime() - Date.now();
  } else {
    timeoutMs = () => void 0;
  }
  const deadline = createDeadlineSignal(init.timeoutMs);
  const abortController = createLinkedAbortController(deadline.signal, init.requestSignal, init.shutdownSignal);
  return Object.assign(Object.assign({}, init), {
    signal: abortController.signal,
    timeoutMs,
    requestHeader: new Headers(init.requestHeader),
    responseHeader: new Headers(init.responseHeader),
    responseTrailer: new Headers(init.responseTrailer),
    abort(reason) {
      deadline.cleanup();
      abortController.abort(reason);
    },
    values: (_a18 = init.contextValues) !== null && _a18 !== void 0 ? _a18 : createContextValues()
  });
}
function createMethodImplSpec(service, method, impl) {
  return {
    kind: method.kind,
    service,
    method,
    impl
  };
}
function createServiceImplSpec(service, impl) {
  const s3 = {
    service,
    methods: {}
  };
  for (const [localName, methodInfo] of Object.entries(service.methods)) {
    let fn = impl[localName];
    if (typeof fn == "function") {
      fn = fn.bind(impl);
    } else {
      const message = `${service.typeName}.${methodInfo.name} is not implemented`;
      fn = function unimplemented() {
        throw new ConnectError(message, Code.Unimplemented);
      };
    }
    s3.methods[localName] = createMethodImplSpec(service, methodInfo, fn);
  }
  return s3;
}
var init_implementation = __esm({
  "../../node_modules/.pnpm/@connectrpc+connect@1.6.1_p_c9bdc997d82622067cc922804d7b4f50/node_modules/@connectrpc/connect/dist/esm/implementation.js"() {
    init_connect_error();
    init_code();
    init_signals();
    init_context_values();
  }
});
function trailerParse(data) {
  const headers = new Headers();
  const lines2 = new TextDecoder().decode(data).split("\r\n");
  for (const line of lines2) {
    if (line === "") {
      continue;
    }
    const i = line.indexOf(":");
    if (i > 0) {
      const name17 = line.substring(0, i).trim();
      const value = line.substring(i + 1).trim();
      headers.append(name17, value);
    }
  }
  return headers;
}
function trailerSerialize(trailer) {
  const lines2 = [];
  trailer.forEach((value, key) => {
    lines2.push(`${key}: ${value}\r
`);
  });
  return new TextEncoder().encode(lines2.join(""));
}
function createTrailerSerialization() {
  return {
    serialize: trailerSerialize,
    parse: trailerParse
  };
}
var trailerFlag;
var init_trailer = __esm({
  "../../node_modules/.pnpm/@connectrpc+connect@1.6.1_p_c9bdc997d82622067cc922804d7b4f50/node_modules/@connectrpc/connect/dist/esm/protocol-grpc-web/trailer.js"() {
    trailerFlag = 128;
  }
});
var headerContentType, headerEncoding, headerAcceptEncoding, headerTimeout, headerGrpcStatus, headerGrpcMessage, headerStatusDetailsBin;
var init_headers = __esm({
  "../../node_modules/.pnpm/@connectrpc+connect@1.6.1_p_c9bdc997d82622067cc922804d7b4f50/node_modules/@connectrpc/connect/dist/esm/protocol-grpc/headers.js"() {
    headerContentType = "Content-Type";
    headerEncoding = "Grpc-Encoding";
    headerAcceptEncoding = "Grpc-Accept-Encoding";
    headerTimeout = "Grpc-Timeout";
    headerGrpcStatus = "Grpc-Status";
    headerGrpcMessage = "Grpc-Message";
    headerStatusDetailsBin = "Grpc-Status-Details-Bin";
  }
});
var init_headers2 = __esm({
  "../../node_modules/.pnpm/@connectrpc+connect@1.6.1_p_c9bdc997d82622067cc922804d7b4f50/node_modules/@connectrpc/connect/dist/esm/protocol-grpc-web/headers.js"() {
    init_headers();
  }
});
function parseContentType(contentType) {
  const match2 = contentType === null || contentType === void 0 ? void 0 : contentType.match(contentTypeRegExp);
  if (!match2) {
    return void 0;
  }
  const text4 = !!match2[1];
  const binary2 = !match2[2];
  return {
    text: text4,
    binary: binary2
  };
}
var contentTypeRegExp, contentTypeProto, contentTypeJson;
var init_content_type = __esm({
  "../../node_modules/.pnpm/@connectrpc+connect@1.6.1_p_c9bdc997d82622067cc922804d7b4f50/node_modules/@connectrpc/connect/dist/esm/protocol-grpc-web/content-type.js"() {
    contentTypeRegExp = /^application\/grpc-web(-text)?(?:\+(?:(json)(?:; ?charset=utf-?8)?|proto))?$/i;
    contentTypeProto = "application/grpc-web+proto";
    contentTypeJson = "application/grpc-web+json";
  }
});
function parseTimeout(value, maxTimeoutMs) {
  if (value === null) {
    return {};
  }
  const results = /^(\d{1,8})([HMSmun])$/.exec(value);
  if (results === null) {
    return {
      error: new ConnectError(`protocol error: invalid grpc timeout value: ${value}`, Code.InvalidArgument)
    };
  }
  const unitToMultiplicand = {
    H: 60 * 60 * 1e3,
    M: 60 * 1e3,
    S: 1e3,
    m: 1,
    u: .001,
    n: 1e-6
  };
  const timeoutMs = unitToMultiplicand[results[2]] * parseInt(results[1]);
  if (timeoutMs > maxTimeoutMs) {
    return {
      timeoutMs,
      error: new ConnectError(`timeout ${timeoutMs}ms must be <= ${maxTimeoutMs}`, Code.InvalidArgument)
    };
  }
  return {
    timeoutMs
  };
}
var init_parse_timeout = __esm({
  "../../node_modules/.pnpm/@connectrpc+connect@1.6.1_p_c9bdc997d82622067cc922804d7b4f50/node_modules/@connectrpc/connect/dist/esm/protocol-grpc/parse-timeout.js"() {
    init_code();
    init_connect_error();
  }
});
var Status;
var init_status_pb = __esm({
  "../../node_modules/.pnpm/@connectrpc+connect@1.6.1_p_c9bdc997d82622067cc922804d7b4f50/node_modules/@connectrpc/connect/dist/esm/protocol-grpc/gen/status_pb.js"() {
    init_esm2();
    Status = class _Status extends Message {
      constructor(data) {
        super();
        this.code = 0;
        this.message = "";
        this.details = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _Status().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _Status().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _Status().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_Status, a, b2);
      }
    };
    Status.runtime = proto3;
    Status.typeName = "google.rpc.Status";
    Status.fields = proto3.util.newFieldList(() => [{
      no: 1,
      name: "code",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "message",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "details",
      kind: "message",
      T: Any,
      repeated: true
    }]);
  }
});
function setTrailerStatus(target, error3) {
  if (error3) {
    target.set(headerGrpcStatus, error3.code.toString(10));
    target.set(headerGrpcMessage, encodeURIComponent(error3.rawMessage));
    if (error3.details.length > 0) {
      const status = new Status({
        code: error3.code,
        message: error3.rawMessage,
        details: error3.details.map(value => "getType" in value ? Any.pack(value) : new Any({
          typeUrl: `type.googleapis.com/${value.type}`,
          value: value.value
        }))
      });
      target.set(headerStatusDetailsBin, encodeBinaryHeader(status));
    }
  } else {
    target.set(headerGrpcStatus, grpcStatusOk.toString());
  }
  return target;
}
var grpcStatusOk;
var init_trailer_status = __esm({
  "../../node_modules/.pnpm/@connectrpc+connect@1.6.1_p_c9bdc997d82622067cc922804d7b4f50/node_modules/@connectrpc/connect/dist/esm/protocol-grpc/trailer-status.js"() {
    init_esm2();
    init_status_pb();
    init_http_headers();
    init_headers();
    grpcStatusOk = "0";
  }
});
function contentTypeMatcher(...supported2) {
  const cache2 = new Map();
  const source = supported2.reduce((previousValue, currentValue) => previousValue.concat("supported" in currentValue ? currentValue.supported : currentValue), []);
  function match2(contentType) {
    if (contentType === null || contentType.length == 0) {
      return false;
    }
    const cached2 = cache2.get(contentType);
    if (cached2 !== void 0) {
      return cached2;
    }
    const ok = source.some(re3 => re3.test(contentType));
    if (cache2.size < contentTypeMatcherCacheSize) {
      cache2.set(contentType, ok);
    }
    return ok;
  }
  match2.supported = source;
  return match2;
}
var contentTypeMatcherCacheSize;
var init_content_type_matcher = __esm({
  "../../node_modules/.pnpm/@connectrpc+connect@1.6.1_p_c9bdc997d82622067cc922804d7b4f50/node_modules/@connectrpc/connect/dist/esm/protocol/content-type-matcher.js"() {
    contentTypeMatcherCacheSize = 1024;
  }
});
function createMethodUrl(baseUrl, service, method) {
  const s3 = typeof service == "string" ? service : service.typeName;
  const m2 = typeof method == "string" ? method : method.name;
  return baseUrl.toString().replace(/\/?$/, `/${s3}/${m2}`);
}
var init_create_method_url = __esm({
  "../../node_modules/.pnpm/@connectrpc+connect@1.6.1_p_c9bdc997d82622067cc922804d7b4f50/node_modules/@connectrpc/connect/dist/esm/protocol/create-method-url.js"() {}
});
function normalize2(type2, message) {
  return message instanceof type2 ? message : new type2(message);
}
function normalizeIterable(messageType, input) {
  function transform2(result) {
    if (result.done === true) {
      return result;
    }
    return {
      done: result.done,
      value: normalize2(messageType, result.value)
    };
  }
  return {
    [Symbol.asyncIterator]() {
      const it2 = input[Symbol.asyncIterator]();
      const res = {
        next: () => it2.next().then(transform2)
      };
      if (it2.throw !== void 0) {
        res.throw = e => it2.throw(e).then(transform2);
      }
      if (it2.return !== void 0) {
        res.return = v2 => it2.return(v2).then(transform2);
      }
      return res;
    }
  };
}
var init_normalize2 = __esm({
  "../../node_modules/.pnpm/@connectrpc+connect@1.6.1_p_c9bdc997d82622067cc922804d7b4f50/node_modules/@connectrpc/connect/dist/esm/protocol/normalize.js"() {}
});
function applyInterceptors(next, interceptors) {
  var _a18;
  return (_a18 = interceptors === null || interceptors === void 0 ? void 0 : interceptors.concat().reverse().reduce((n, i) => i(n), next)) !== null && _a18 !== void 0 ? _a18 : next;
}
var init_interceptor = __esm({
  "../../node_modules/.pnpm/@connectrpc+connect@1.6.1_p_c9bdc997d82622067cc922804d7b4f50/node_modules/@connectrpc/connect/dist/esm/interceptor.js"() {}
});
async function invokeUnaryImplementation(spec, context2, input, interceptors) {
  const anyFn = async req => {
    return {
      message: normalize2(spec.method.O, await spec.impl(req.message, Object.assign(Object.assign({}, context2), {
        service: req.service,
        method: req.method,
        requestHeader: req.header,
        values: req.contextValues,
        signal: req.signal
      }))),
      stream: false,
      service: req.service,
      method: req.method,
      header: context2.responseHeader,
      trailer: context2.responseTrailer
    };
  };
  const next = applyInterceptors(anyFn, interceptors);
  const {
    message
  } = await next({
    init: {
      method: context2.requestMethod
    },
    message: input,
    url: context2.url,
    signal: context2.signal,
    service: spec.service,
    method: spec.method,
    header: context2.requestHeader,
    contextValues: context2.values,
    stream: false
  });
  return message;
}
function transformInvokeImplementation(spec, context2, interceptors) {
  switch (spec.kind) {
    case MethodKind.Unary:
      return function unary(input) {
        return __asyncGenerator3(this, arguments, function* unary_1() {
          const inputIt = input[Symbol.asyncIterator]();
          const input1 = yield __await3(inputIt.next());
          if (input1.done === true) {
            throw new ConnectError("protocol error: missing input message for unary method", Code.Unimplemented);
          }
          const anyFn = async req => {
            return {
              message: normalize2(spec.method.O, await spec.impl(req.message, Object.assign(Object.assign({}, context2), {
                service: req.service,
                method: req.method,
                requestHeader: req.header,
                values: req.contextValues,
                signal: req.signal
              }))),
              stream: false,
              service: req.service,
              method: req.method,
              header: context2.responseHeader,
              trailer: context2.responseTrailer
            };
          };
          const next = applyInterceptors(anyFn, interceptors);
          const {
            message,
            header,
            trailer
          } = yield __await3(next({
            init: {
              method: context2.requestMethod
            },
            message: input1.value,
            url: context2.url,
            signal: context2.signal,
            service: spec.service,
            method: spec.method,
            header: context2.requestHeader,
            contextValues: context2.values,
            stream: false
          }));
          copyHeaders(header, context2.responseHeader);
          copyHeaders(trailer, context2.responseTrailer);
          yield yield __await3(message);
          const input2 = yield __await3(inputIt.next());
          if (input2.done !== true) {
            throw new ConnectError("protocol error: received extra input message for unary method", Code.Unimplemented);
          }
        });
      };
    case MethodKind.ServerStreaming:
      {
        return function serverStreaming(input) {
          return __asyncGenerator3(this, arguments, function* serverStreaming_1() {
            const inputIt = input[Symbol.asyncIterator]();
            const input1 = yield __await3(inputIt.next());
            if (input1.done === true) {
              throw new ConnectError("protocol error: missing input message for server-streaming method", Code.Unimplemented);
            }
            const anyFn = async req => {
              return {
                message: normalizeIterable(spec.method.O, spec.impl(req.message, Object.assign(Object.assign({}, context2), {
                  service: req.service,
                  method: req.method,
                  requestHeader: req.header,
                  values: req.contextValues,
                  signal: req.signal
                }))),
                stream: true,
                service: req.service,
                method: req.method,
                header: context2.responseHeader,
                trailer: context2.responseTrailer
              };
            };
            const next = applyInterceptors(anyFn, interceptors);
            const {
              message,
              header,
              trailer
            } = yield __await3(next({
              init: {
                method: context2.requestMethod
              },
              message: input1.value,
              url: context2.url,
              signal: context2.signal,
              service: spec.service,
              method: spec.method,
              header: context2.requestHeader,
              contextValues: context2.values,
              stream: false
            }));
            copyHeaders(header, context2.responseHeader);
            copyHeaders(trailer, context2.responseTrailer);
            yield __await3(yield* __asyncDelegator3(__asyncValues3(message)));
            const input2 = yield __await3(inputIt.next());
            if (input2.done !== true) {
              throw new ConnectError("protocol error: received extra input message for server-streaming method", Code.Unimplemented);
            }
          });
        };
      }
    case MethodKind.ClientStreaming:
      {
        return function clientStreaming(input) {
          return __asyncGenerator3(this, arguments, function* clientStreaming_1() {
            const anyFn = async req => {
              return {
                message: normalize2(spec.method.O, await spec.impl(req.message, Object.assign(Object.assign({}, context2), {
                  service: req.service,
                  method: req.method,
                  requestHeader: req.header,
                  values: req.contextValues,
                  signal: req.signal
                }))),
                stream: false,
                service: req.service,
                method: req.method,
                header: context2.responseHeader,
                trailer: context2.responseTrailer
              };
            };
            const next = applyInterceptors(anyFn, interceptors);
            const {
              message,
              header,
              trailer
            } = yield __await3(next({
              init: {
                method: context2.requestMethod
              },
              message: input,
              url: context2.url,
              signal: context2.signal,
              service: spec.service,
              method: spec.method,
              header: context2.requestHeader,
              contextValues: context2.values,
              stream: true
            }));
            copyHeaders(header, context2.responseHeader);
            copyHeaders(trailer, context2.responseTrailer);
            yield yield __await3(message);
          });
        };
      }
    case MethodKind.BiDiStreaming:
      return function biDiStreaming(input) {
        return __asyncGenerator3(this, arguments, function* biDiStreaming_1() {
          const anyFn = async req => {
            return {
              message: normalizeIterable(spec.method.O, spec.impl(req.message, Object.assign(Object.assign({}, context2), {
                service: req.service,
                method: req.method,
                requestHeader: req.header,
                values: req.contextValues,
                signal: req.signal
              }))),
              stream: true,
              service: req.service,
              method: req.method,
              header: context2.responseHeader,
              trailer: context2.responseTrailer
            };
          };
          const next = applyInterceptors(anyFn, interceptors);
          const {
            message,
            header,
            trailer
          } = yield __await3(next({
            init: {
              method: context2.requestMethod
            },
            message: input,
            url: context2.url,
            signal: context2.signal,
            service: spec.service,
            method: spec.method,
            header: context2.requestHeader,
            contextValues: context2.values,
            stream: true
          }));
          copyHeaders(header, context2.responseHeader);
          copyHeaders(trailer, context2.responseTrailer);
          yield __await3(yield* __asyncDelegator3(__asyncValues3(message)));
        });
      };
  }
}
function copyHeaders(from2, to3) {
  if (from2 === to3) {
    return;
  }
  to3.forEach((_2, key) => {
    to3.delete(key);
  });
  from2.forEach((value, key) => {
    to3.set(key, value);
  });
}
var __await3, __asyncGenerator3, __asyncValues3, __asyncDelegator3;
var init_invoke_implementation = __esm({
  "../../node_modules/.pnpm/@connectrpc+connect@1.6.1_p_c9bdc997d82622067cc922804d7b4f50/node_modules/@connectrpc/connect/dist/esm/protocol/invoke-implementation.js"() {
    init_esm2();
    init_connect_error();
    init_code();
    init_normalize2();
    init_interceptor();
    __await3 = function (v2) {
      return this instanceof __await3 ? (this.v = v2, this) : new __await3(v2);
    };
    __asyncGenerator3 = function (thisArg, _arguments, generator) {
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
        r.value instanceof __await3 ? Promise.resolve(r.value.v).then(fulfill, reject2) : settle2(q2[0][2], r);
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
    __asyncValues3 = function (o) {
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
    __asyncDelegator3 = function (o) {
      var i, p2;
      return i = {}, verb("next"), verb("throw", function (e) {
        throw e;
      }), verb("return"), i[Symbol.iterator] = function () {
        return this;
      }, i;
      function verb(n, f2) {
        i[n] = o[n] ? function (v2) {
          return (p2 = !p2) ? {
            value: __await3(o[n](v2)),
            done: false
          } : f2 ? f2(v2) : v2;
        } : f2;
      }
    };
  }
});
function getJsonOptions(options2) {
  var _a18;
  const o = Object.assign({}, options2);
  (_a18 = o.ignoreUnknownFields) !== null && _a18 !== void 0 ? _a18 : o.ignoreUnknownFields = true;
  return o;
}
function createMethodSerializationLookup(method, binaryOptions, jsonOptions, limitOptions) {
  const inputBinary = limitSerialization(createBinarySerialization(method.I, binaryOptions), limitOptions);
  const inputJson = limitSerialization(createJsonSerialization(method.I, jsonOptions), limitOptions);
  const outputBinary = limitSerialization(createBinarySerialization(method.O, binaryOptions), limitOptions);
  const outputJson = limitSerialization(createJsonSerialization(method.O, jsonOptions), limitOptions);
  return {
    getI(useBinaryFormat) {
      return useBinaryFormat ? inputBinary : inputJson;
    },
    getO(useBinaryFormat) {
      return useBinaryFormat ? outputBinary : outputJson;
    }
  };
}
function limitSerialization(serialization, limitOptions) {
  return {
    serialize(data) {
      const bytes = serialization.serialize(data);
      assertWriteMaxBytes(limitOptions.writeMaxBytes, bytes.byteLength);
      return bytes;
    },
    parse(data) {
      assertReadMaxBytes(limitOptions.readMaxBytes, data.byteLength, true);
      return serialization.parse(data);
    }
  };
}
function createBinarySerialization(messageType, options2) {
  return {
    parse(data) {
      try {
        return messageType.fromBinary(data, options2);
      } catch (e) {
        const m2 = e instanceof Error ? e.message : String(e);
        throw new ConnectError(`parse binary: ${m2}`, Code.Internal);
      }
    },
    serialize(data) {
      try {
        return data.toBinary(options2);
      } catch (e) {
        const m2 = e instanceof Error ? e.message : String(e);
        throw new ConnectError(`serialize binary: ${m2}`, Code.Internal);
      }
    }
  };
}
function createJsonSerialization(messageType, options2) {
  var _a18, _b2;
  const textEncoder2 = (_a18 = options2 === null || options2 === void 0 ? void 0 : options2.textEncoder) !== null && _a18 !== void 0 ? _a18 : new TextEncoder();
  const textDecoder3 = (_b2 = options2 === null || options2 === void 0 ? void 0 : options2.textDecoder) !== null && _b2 !== void 0 ? _b2 : new TextDecoder();
  const o = getJsonOptions(options2);
  return {
    parse(data) {
      try {
        const json2 = textDecoder3.decode(data);
        return messageType.fromJsonString(json2, o);
      } catch (e) {
        throw ConnectError.from(e, Code.InvalidArgument);
      }
    },
    serialize(data) {
      try {
        const json2 = data.toJsonString(o);
        return textEncoder2.encode(json2);
      } catch (e) {
        throw ConnectError.from(e, Code.Internal);
      }
    }
  };
}
var init_serialization2 = __esm({
  "../../node_modules/.pnpm/@connectrpc+connect@1.6.1_p_c9bdc997d82622067cc922804d7b4f50/node_modules/@connectrpc/connect/dist/esm/protocol/serialization.js"() {
    init_connect_error();
    init_code();
    init_limit_io();
  }
});
function assertByteStreamRequest(req) {
  if (typeof req.body == "object" && req.body !== null && Symbol.asyncIterator in req.body) {
    return;
  }
  throw new Error("byte stream required, but received JSON");
}
var uResponseOk, uResponseNotFound, uResponseUnsupportedMediaType, uResponseMethodNotAllowed, uResponseVersionNotSupported;
var init_universal = __esm({
  "../../node_modules/.pnpm/@connectrpc+connect@1.6.1_p_c9bdc997d82622067cc922804d7b4f50/node_modules/@connectrpc/connect/dist/esm/protocol/universal.js"() {
    uResponseOk = {
      status: 200
    };
    uResponseNotFound = {
      status: 404
    };
    uResponseUnsupportedMediaType = {
      status: 415
    };
    uResponseMethodNotAllowed = {
      status: 405
    };
    uResponseVersionNotSupported = {
      status: 505
    };
  }
});
function validateUniversalHandlerOptions(opt) {
  var _a18, _b2, _c;
  opt !== null && opt !== void 0 ? opt : opt = {};
  const acceptCompression = opt.acceptCompression ? [...opt.acceptCompression] : [];
  const requireConnectProtocolHeader = (_a18 = opt.requireConnectProtocolHeader) !== null && _a18 !== void 0 ? _a18 : false;
  const maxTimeoutMs = (_b2 = opt.maxTimeoutMs) !== null && _b2 !== void 0 ? _b2 : Number.MAX_SAFE_INTEGER;
  return Object.assign(Object.assign({
    acceptCompression
  }, validateReadWriteMaxBytes(opt.readMaxBytes, opt.writeMaxBytes, opt.compressMinBytes)), {
    jsonOptions: opt.jsonOptions,
    binaryOptions: opt.binaryOptions,
    maxTimeoutMs,
    shutdownSignal: opt.shutdownSignal,
    requireConnectProtocolHeader,
    interceptors: (_c = opt.interceptors) !== null && _c !== void 0 ? _c : []
  });
}
function createUniversalServiceHandlers(spec, protocols) {
  return Object.entries(spec.methods).map(([, implSpec]) => createUniversalMethodHandler(implSpec, protocols));
}
function createUniversalMethodHandler(spec, protocols) {
  return negotiateProtocol(protocols.map(f2 => f2(spec)));
}