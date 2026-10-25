function createConnectRouter(routerOptions) {
  const base = whichProtocols(routerOptions);
  const handlers = [];
  return {
    handlers,
    service(service, implementation, options2) {
      const {
        protocols
      } = whichProtocols(options2, base);
      handlers.push(...createUniversalServiceHandlers(createServiceImplSpec(service, implementation), protocols));
      return this;
    },
    rpc(serviceOrMethod, methodOrImpl, implementationOrOptions, options2) {
      let service;
      let method;
      let impl;
      let opt;
      if ("typeName" in serviceOrMethod) {
        service = serviceOrMethod;
        method = methodOrImpl;
        impl = implementationOrOptions;
        opt = options2;
      } else {
        service = Object.assign(Object.assign({}, serviceOrMethod.service), {
          methods: {}
        });
        method = serviceOrMethod;
        impl = methodOrImpl;
        opt = implementationOrOptions;
      }
      const {
        protocols
      } = whichProtocols(opt, base);
      handlers.push(createUniversalMethodHandler(createMethodImplSpec(service, method, impl), protocols));
      return this;
    }
  };
}
function whichProtocols(options2, base) {
  if (base && !options2) {
    return base;
  }
  const opt = base ? Object.assign(Object.assign({}, validateUniversalHandlerOptions(base.options)), options2) : Object.assign(Object.assign({}, options2), validateUniversalHandlerOptions(options2 !== null && options2 !== void 0 ? options2 : {}));
  const protocols = [];
  if ((options2 === null || options2 === void 0 ? void 0 : options2.grpc) !== false) {
    protocols.push(createHandlerFactory2(opt));
  }
  if ((options2 === null || options2 === void 0 ? void 0 : options2.grpcWeb) !== false) {
    protocols.push(createHandlerFactory(opt));
  }
  if ((options2 === null || options2 === void 0 ? void 0 : options2.connect) !== false) {
    protocols.push(createHandlerFactory3(opt));
  }
  if (protocols.length === 0) {
    throw new ConnectError("cannot create handler, all protocols are disabled", Code.InvalidArgument);
  }
  return {
    options: opt,
    protocols
  };
}
var init_router = __esm({
  "../../node_modules/.pnpm/@connectrpc+connect@1.6.1_p_c9bdc997d82622067cc922804d7b4f50/node_modules/@connectrpc/connect/dist/esm/router.js"() {
    init_connect_error();
    init_code();
    init_implementation();
    init_handler_factory();
    init_handler_factory2();
    init_handler_factory3();
    init_universal_handler();
  }
});
function requestHeader(methodKind, useBinaryFormat, timeoutMs, userProvidedHeaders, setUserAgent) {
  const result = new Headers(userProvidedHeaders !== null && userProvidedHeaders !== void 0 ? userProvidedHeaders : {});
  if (timeoutMs !== void 0) {
    result.set(headerTimeout2, `${timeoutMs}`);
  }
  result.set(headerContentType2, methodKind == MethodKind.Unary ? useBinaryFormat ? contentTypeUnaryProto : contentTypeUnaryJson : useBinaryFormat ? contentTypeStreamProto : contentTypeStreamJson);
  result.set(headerProtocolVersion, protocolVersion);
  if (setUserAgent) {
    result.set(headerUserAgent2, "connect-es/1.6.1");
  }
  return result;
}
function requestHeaderWithCompression(methodKind, useBinaryFormat, timeoutMs, userProvidedHeaders, acceptCompression, sendCompression, setUserAgent) {
  const result = requestHeader(methodKind, useBinaryFormat, timeoutMs, userProvidedHeaders, setUserAgent);
  if (sendCompression != null) {
    const name17 = methodKind == MethodKind.Unary ? headerUnaryEncoding : headerStreamEncoding;
    result.set(name17, sendCompression.name);
  }
  if (acceptCompression.length > 0) {
    const name17 = methodKind == MethodKind.Unary ? headerUnaryAcceptEncoding : headerStreamAcceptEncoding;
    result.set(name17, acceptCompression.map(c => c.name).join(","));
  }
  return result;
}
var init_request_header = __esm({
  "../../node_modules/.pnpm/@connectrpc+connect@1.6.1_p_c9bdc997d82622067cc922804d7b4f50/node_modules/@connectrpc/connect/dist/esm/protocol-connect/request-header.js"() {
    init_esm2();
    init_headers3();
    init_version2();
    init_content_type3();
  }
});
function validateResponse(methodKind, useBinaryFormat, status, headers) {
  const mimeType = headers.get(headerContentType2);
  const parsedType2 = parseContentType3(mimeType);
  if (status !== 200) {
    const errorFromStatus = new ConnectError(`HTTP ${status}`, codeFromHttpStatus(status), headers);
    if (methodKind == MethodKind.Unary && parsedType2 && !parsedType2.binary) {
      return {
        isUnaryError: true,
        unaryError: errorFromStatus
      };
    }
    throw errorFromStatus;
  }
  const allowedContentType = {
    binary: useBinaryFormat,
    stream: methodKind !== MethodKind.Unary
  };
  if ((parsedType2 === null || parsedType2 === void 0 ? void 0 : parsedType2.binary) !== allowedContentType.binary || parsedType2.stream !== allowedContentType.stream) {
    throw new ConnectError(`unsupported content type ${mimeType}`, parsedType2 === void 0 ? Code.Unknown : Code.Internal, headers);
  }
  return {
    isUnaryError: false
  };
}
function validateResponseWithCompression(methodKind, acceptCompression, useBinaryFormat, status, headers) {
  let compression;
  const encoding = headers.get(methodKind == MethodKind.Unary ? headerUnaryEncoding : headerStreamEncoding);
  if (encoding != null && encoding.toLowerCase() !== "identity") {
    compression = acceptCompression.find(c => c.name === encoding);
    if (!compression) {
      throw new ConnectError(`unsupported response encoding "${encoding}"`, Code.Internal, headers);
    }
  }
  return Object.assign({
    compression
  }, validateResponse(methodKind, useBinaryFormat, status, headers));
}
var init_validate_response = __esm({
  "../../node_modules/.pnpm/@connectrpc+connect@1.6.1_p_c9bdc997d82622067cc922804d7b4f50/node_modules/@connectrpc/connect/dist/esm/protocol-connect/validate-response.js"() {
    init_esm2();
    init_code();
    init_http_status();
    init_connect_error();
    init_content_type3();
    init_headers3();
  }
});
function encodeMessageForUrl(message, useBase64) {
  if (useBase64) {
    return protoBase64.enc(message).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  } else {
    return encodeURIComponent(new TextDecoder().decode(message));
  }
}
function transformConnectPostToGetRequest(request3, message, useBase64) {
  let query = `?connect=v${protocolVersion}`;
  const contentType = request3.header.get(headerContentType2);
  if ((contentType === null || contentType === void 0 ? void 0 : contentType.indexOf(contentTypePrefix)) === 0) {
    query += "&encoding=" + encodeURIComponent(contentType.slice(contentTypePrefix.length));
  }
  const compression = request3.header.get(headerUnaryEncoding);
  if (compression !== null && compression !== "identity") {
    query += "&compression=" + encodeURIComponent(compression);
    useBase64 = true;
  }
  if (useBase64) {
    query += "&base64=1";
  }
  query += "&message=" + encodeMessageForUrl(message, useBase64);
  const url2 = request3.url + query;
  const header = new Headers(request3.header);
  [headerProtocolVersion, headerContentType2, headerUnaryContentLength, headerUnaryEncoding, headerUnaryAcceptEncoding].forEach(h => header.delete(h));
  return Object.assign(Object.assign({}, request3), {
    init: Object.assign(Object.assign({}, request3.init), {
      method: "GET"
    }),
    url: url2,
    header
  });
}
var contentTypePrefix;
var init_get_request = __esm({
  "../../node_modules/.pnpm/@connectrpc+connect@1.6.1_p_c9bdc997d82622067cc922804d7b4f50/node_modules/@connectrpc/connect/dist/esm/protocol-connect/get-request.js"() {
    init_esm2();
    init_headers3();
    init_version2();
    contentTypePrefix = "application/";
  }
});
function runUnaryCall(opt) {
  const next = applyInterceptors(opt.next, opt.interceptors);
  const [signal, abort, done] = setupSignal(opt);
  const req = Object.assign(Object.assign({}, opt.req), {
    message: normalize2(opt.req.method.I, opt.req.message),
    signal
  });
  return next(req).then(res => {
    done();
    return res;
  }, abort);
}
function runStreamingCall(opt) {
  const next = applyInterceptors(opt.next, opt.interceptors);
  const [signal, abort, done] = setupSignal(opt);
  const req = Object.assign(Object.assign({}, opt.req), {
    message: normalizeIterable(opt.req.method.I, opt.req.message),
    signal
  });
  let doneCalled = false;
  signal.addEventListener("abort", function () {
    var _a18, _b2;
    const it2 = opt.req.message[Symbol.asyncIterator]();
    if (!doneCalled) {
      (_a18 = it2.throw) === null || _a18 === void 0 ? void 0 : _a18.call(it2, this.reason).catch(() => {});
    }
    (_b2 = it2.return) === null || _b2 === void 0 ? void 0 : _b2.call(it2).catch(() => {});
  });
  return next(req).then(res => {
    return Object.assign(Object.assign({}, res), {
      message: {
        [Symbol.asyncIterator]() {
          const it2 = res.message[Symbol.asyncIterator]();
          return {
            next() {
              return it2.next().then(r => {
                if (r.done == true) {
                  doneCalled = true;
                  done();
                }
                return r;
              }, abort);
            }
          };
        }
      }
    });
  }, abort);
}
function setupSignal(opt) {
  const {
    signal,
    cleanup
  } = createDeadlineSignal(opt.timeoutMs);
  const controller = createLinkedAbortController(opt.signal, signal);
  return [controller.signal, function abort(reason) {
    const e = ConnectError.from(signal.aborted ? getAbortSignalReason(signal) : reason);
    controller.abort(e);
    cleanup();
    return Promise.reject(e);
  }, function done() {
    cleanup();
    controller.abort();
  }];
}
var init_run_call = __esm({
  "../../node_modules/.pnpm/@connectrpc+connect@1.6.1_p_c9bdc997d82622067cc922804d7b4f50/node_modules/@connectrpc/connect/dist/esm/protocol/run-call.js"() {
    init_interceptor();
    init_connect_error();
    init_signals();
    init_normalize2();
  }
});
function createTransport(opt) {
  return {
    async unary(service, method, signal, timeoutMs, header, message, contextValues) {
      const serialization = createMethodSerializationLookup(method, opt.binaryOptions, opt.jsonOptions, opt);
      timeoutMs = timeoutMs === void 0 ? opt.defaultTimeoutMs : timeoutMs <= 0 ? void 0 : timeoutMs;
      return await runUnaryCall({
        interceptors: opt.interceptors,
        signal,
        timeoutMs,
        req: {
          stream: false,
          service,
          method,
          url: createMethodUrl(opt.baseUrl, service, method),
          init: {},
          header: requestHeaderWithCompression(method.kind, opt.useBinaryFormat, timeoutMs, header, opt.acceptCompression, opt.sendCompression, true),
          contextValues: contextValues !== null && contextValues !== void 0 ? contextValues : createContextValues(),
          message
        },
        next: async req => {
          var _a18;
          let requestBody = serialization.getI(opt.useBinaryFormat).serialize(req.message);
          if (opt.sendCompression && requestBody.byteLength > opt.compressMinBytes) {
            requestBody = await opt.sendCompression.compress(requestBody);
            req.header.set(headerUnaryEncoding, opt.sendCompression.name);
          } else {
            req.header.delete(headerUnaryEncoding);
          }
          const useGet = opt.useHttpGet === true && method.idempotency === MethodIdempotency.NoSideEffects;
          let body;
          if (useGet) {
            req = transformConnectPostToGetRequest(req, requestBody, opt.useBinaryFormat);
          } else {
            body = createAsyncIterable([requestBody]);
            if (requestBody.length === 0) {
              req.header.set("Content-Length", "0");
            }
          }
          const universalResponse = await opt.httpClient({
            url: req.url,
            method: (_a18 = req.init.method) !== null && _a18 !== void 0 ? _a18 : "POST",
            header: req.header,
            signal: req.signal,
            body
          });
          const {
            compression,
            isUnaryError,
            unaryError
          } = validateResponseWithCompression(method.kind, opt.acceptCompression, opt.useBinaryFormat, universalResponse.status, universalResponse.header);
          const [header2, trailer] = trailerDemux(universalResponse.header);
          let responseBody = await pipeTo(universalResponse.body, sinkAllBytes(opt.readMaxBytes, universalResponse.header.get(headerUnaryContentLength)), {
            propagateDownStreamError: false
          });
          if (compression) {
            responseBody = await compression.decompress(responseBody, opt.readMaxBytes);
          }
          if (isUnaryError) {
            throw errorFromJsonBytes(responseBody, appendHeaders(header2, trailer), unaryError);
          }
          return {
            stream: false,
            service,
            method,
            header: header2,
            message: serialization.getO(opt.useBinaryFormat).parse(responseBody),
            trailer
          };
        }
      });
    },
    async stream(service, method, signal, timeoutMs, header, input, contextValues) {
      const serialization = createMethodSerializationLookup(method, opt.binaryOptions, opt.jsonOptions, opt);
      const endStreamSerialization = createEndStreamSerialization(opt.jsonOptions);
      timeoutMs = timeoutMs === void 0 ? opt.defaultTimeoutMs : timeoutMs <= 0 ? void 0 : timeoutMs;
      return runStreamingCall({
        interceptors: opt.interceptors,
        signal,
        timeoutMs,
        req: {
          stream: true,
          service,
          method,
          url: createMethodUrl(opt.baseUrl, service, method),
          init: {
            method: "POST",
            redirect: "error",
            mode: "cors"
          },
          header: requestHeaderWithCompression(method.kind, opt.useBinaryFormat, timeoutMs, header, opt.acceptCompression, opt.sendCompression, true),
          contextValues: contextValues !== null && contextValues !== void 0 ? contextValues : createContextValues(),
          message: input
        },
        next: async req => {
          const uRes = await opt.httpClient({
            url: req.url,
            method: "POST",
            header: req.header,
            signal: req.signal,
            body: pipe(req.message, transformSerializeEnvelope(serialization.getI(opt.useBinaryFormat)), transformCompressEnvelope(opt.sendCompression, opt.compressMinBytes), transformJoinEnvelopes(), {
              propagateDownStreamError: true
            })
          });
          const {
            compression
          } = validateResponseWithCompression(method.kind, opt.acceptCompression, opt.useBinaryFormat, uRes.status, uRes.header);
          const res = Object.assign(Object.assign({}, req), {
            header: uRes.header,
            trailer: new Headers(),
            message: pipe(uRes.body, transformSplitEnvelope(opt.readMaxBytes), transformDecompressEnvelope(compression !== null && compression !== void 0 ? compression : null, opt.readMaxBytes), transformParseEnvelope(serialization.getO(opt.useBinaryFormat), endStreamFlag, endStreamSerialization), function (iterable) {
              return __asyncGenerator4(this, arguments, function* () {
                var _a18, e_1, _b2, _c;
                let endStreamReceived = false;
                try {
                  for (var _d = true, iterable_1 = __asyncValues4(iterable), iterable_1_1; iterable_1_1 = yield __await4(iterable_1.next()), _a18 = iterable_1_1.done, !_a18; _d = true) {
                    _c = iterable_1_1.value;
                    _d = false;
                    const chunk = _c;
                    if (chunk.end) {
                      if (endStreamReceived) {
                        throw new ConnectError("protocol error: received extra EndStreamResponse", Code.InvalidArgument);
                      }
                      endStreamReceived = true;
                      if (chunk.value.error) {
                        const error3 = chunk.value.error;
                        uRes.header.forEach((value, key) => {
                          error3.metadata.append(key, value);
                        });
                        throw error3;
                      }
                      chunk.value.metadata.forEach((value, key) => res.trailer.set(key, value));
                      continue;
                    }
                    if (endStreamReceived) {
                      throw new ConnectError("protocol error: received extra message after EndStreamResponse", Code.InvalidArgument);
                    }
                    yield yield __await4(chunk.value);
                  }
                } catch (e_1_1) {
                  e_1 = {
                    error: e_1_1
                  };
                } finally {
                  try {
                    if (!_d && !_a18 && (_b2 = iterable_1.return)) yield __await4(_b2.call(iterable_1));
                  } finally {
                    if (e_1) throw e_1.error;
                  }
                }
                if (!endStreamReceived) {
                  throw new ConnectError("protocol error: missing EndStreamResponse", Code.InvalidArgument);
                }
              });
            }, {
              propagateDownStreamError: true
            })
          });
          return res;
        }
      });
    }
  };
}
var __asyncValues4, __await4, __asyncGenerator4;
var init_transport2 = __esm({
  "../../node_modules/.pnpm/@connectrpc+connect@1.6.1_p_c9bdc997d82622067cc922804d7b4f50/node_modules/@connectrpc/connect/dist/esm/protocol-connect/transport.js"() {
    init_esm2();
    init_request_header();
    init_headers3();
    init_validate_response();
    init_trailer_mux();
    init_error_json();
    init_end_stream();
    init_get_request();
    init_code();
    init_connect_error();
    init_http_headers();
    init_async_iterable();
    init_create_method_url();
    init_run_call();
    init_serialization2();
    init_context_values();
    __asyncValues4 = function (o) {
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
    __await4 = function (v2) {
      return this instanceof __await4 ? (this.v = v2, this) : new __await4(v2);
    };
    __asyncGenerator4 = function (thisArg, _arguments, generator) {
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
        r.value instanceof __await4 ? Promise.resolve(r.value.v).then(fulfill, reject2) : settle2(q2[0][2], r);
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
function createUniversalHandlerClient(uHandlers) {
  const handlerMap = new Map();
  for (const handler of uHandlers) {
    handlerMap.set(handler.requestPath, handler);
  }
  return async uClientReq => {
    var _a18, _b2, _c;
    const pathname = new URL(uClientReq.url).pathname;
    const handler = handlerMap.get(pathname);
    if (!handler) {
      throw new ConnectError(`RouterHttpClient: no handler registered for ${pathname}`, Code.Unimplemented);
    }
    const reqSignal = (_a18 = uClientReq.signal) !== null && _a18 !== void 0 ? _a18 : new AbortController().signal;
    const uServerRes = await raceSignal(reqSignal, handler({
      body: (_b2 = uClientReq.body) !== null && _b2 !== void 0 ? _b2 : createAsyncIterable([]),
      httpVersion: "2.0",
      method: uClientReq.method,
      url: uClientReq.url,
      header: uClientReq.header,
      signal: reqSignal
    }));
    const body = (_c = uServerRes.body) !== null && _c !== void 0 ? _c : createAsyncIterable([]);
    return {
      body: pipe(body, iterable => {
        return {
          [Symbol.asyncIterator]() {
            const it2 = iterable[Symbol.asyncIterator]();
            const w2 = {
              next() {
                return raceSignal(reqSignal, it2.next());
              }
            };
            if (it2.throw !== void 0) {
              w2.throw = e => it2.throw(e);
            }
            if (it2.return !== void 0) {
              w2.return = value => it2.return(value);
            }
            return w2;
          }
        };
      }),
      header: new Headers(uServerRes.header),
      status: uServerRes.status,
      trailer: new Headers(uServerRes.trailer)
    };
  };
}
function raceSignal(signal, promise) {
  let cleanup;
  const signalPromise = new Promise((_2, reject2) => {
    const onAbort = () => reject2(getAbortSignalReason(signal));
    if (signal.aborted) {
      return onAbort();
    }
    signal.addEventListener("abort", onAbort);
    cleanup = () => signal.removeEventListener("abort", onAbort);
  });
  return Promise.race([signalPromise, promise]).finally(cleanup);
}
var init_universal_handler_client = __esm({
  "../../node_modules/.pnpm/@connectrpc+connect@1.6.1_p_c9bdc997d82622067cc922804d7b4f50/node_modules/@connectrpc/connect/dist/esm/protocol/universal-handler-client.js"() {
    init_code();
    init_connect_error();
    init_async_iterable();
    init_signals();
  }
});
var init_esm3 = __esm({
  "../../node_modules/.pnpm/@connectrpc+connect@1.6.1_p_c9bdc997d82622067cc922804d7b4f50/node_modules/@connectrpc/connect/dist/esm/index.js"() {
    init_connect_error();
    init_code();
    init_promise_client();
    init_router();
    init_context_values();
  }
});
var init_protocol = __esm({
  "../../node_modules/.pnpm/@connectrpc+connect@1.6.1_p_c9bdc997d82622067cc922804d7b4f50/node_modules/@connectrpc/connect/dist/esm/protocol/index.js"() {
    init_universal_handler_client();
    init_limit_io();
    init_async_iterable();
    init_signals();
    init_universal();
  }
});
function withRelayedAttemptFailure(details, failure2) {
  const relayed = details.clone();
  relayed.details ??= new CustomErrorDetails();
  relayed.details.additionalInfo[RELAYED_ATTEMPT_FAILURE_KEY] = JSON.stringify(failure2);
  return relayed;
}
function withoutRelayedAttemptFailure(details) {
  if (details.details?.additionalInfo[RELAYED_ATTEMPT_FAILURE_KEY] === void 0) {
    return details;
  }
  const sent = details.clone();
  if (sent.details !== void 0) {
    delete sent.details.additionalInfo[RELAYED_ATTEMPT_FAILURE_KEY];
    if (sent.details.equals(new CustomErrorDetails())) {
      sent.details = void 0;
    }
  }
  return sent;
}
function parseRelayedAttemptFailure(details) {
  const relayed = details?.details?.additionalInfo[RELAYED_ATTEMPT_FAILURE_KEY];
  if (relayed === void 0) {
    return void 0;
  }
  try {
    const parsed = relayedAttemptFailureSchema.safeParse(JSON.parse(relayed));
    return parsed.success ? parsed.data : void 0;
  } catch {
    return void 0;
  }
}
var RELAYED_ATTEMPT_FAILURE_KEY, relayedAttemptFailureSchema;
var init_relayed_attempt_failure = __esm({
  "../agent-client/dist/relayed-attempt-failure.js"() {
    "use strict";

    init_utils_pb2();
    init_zod();
    RELAYED_ATTEMPT_FAILURE_KEY = "relayedAttemptFailure";
    relayedAttemptFailureSchema = external_exports.object({
      transport: external_exports.boolean(),
      stallAborted: external_exports.boolean(),
      errorName: external_exports.string(),
      connectCode: external_exports.number().optional(),
      connectCodeName: external_exports.string().optional(),
      connectCause: external_exports.object({
        code: external_exports.union([external_exports.string(), external_exports.number()]).optional(),
        name: external_exports.string().optional()
      }).optional(),
      transportFailureKind: external_exports.string().optional(),
      loop: external_exports.string().optional(),
      transportMode: external_exports.string().optional()
    });
  }
});
function classifyError(error3, options2 = {}) {
  const {
    requestId
  } = options2;
  if (error3 instanceof AgentError) {
    return error3;
  }
  if (isConnectError(error3)) {
    return classifyConnectError(error3, requestId);
  }
  const blobNotFound = findBlobNotFoundError(error3);
  if (blobNotFound !== void 0) {
    return new NonRetriableError(blobNotFound.message, {
      cause: error3 instanceof Error ? error3 : void 0,
      requestId,
      displayInfo: {
        title: "Conversation data missing",
        detail: blobNotFound.message,
        isRetryable: false
      }
    });
  }
  const placeholderRejected = findSummaryPlaceholderRejectedError(error3);
  if (placeholderRejected !== void 0) {
    return new NonRetriableError(placeholderRejected.message, {
      cause: error3 instanceof Error ? error3 : void 0,
      requestId,
      displayInfo: {
        title: "Context summarization failed",
        detail: placeholderRejected.message,
        isRetryable: false
      }
    });
  }
  if (isDiskFullError(error3)) {
    return new NonRetriableError(DISK_FULL_MESSAGE, {
      cause: error3 instanceof Error ? error3 : void 0,
      requestId,
      displayInfo: {
        title: "Out of disk space",
        detail: DISK_FULL_MESSAGE,
        isRetryable: false
      }
    });
  }
  if (error3 instanceof Error) {
    if (error3.name === "AbortError") {
      return new CancelledError(error3.message, {
        cause: error3,
        requestId
      });
    }
    if (error3.name === AGENT_WEBSOCKET_DELIVERY_AMBIGUOUS_ERROR_NAME) {
      return new RetriableError(error3.message, {
        cause: error3,
        requestId,
        isTransport: true
      });
    }
    if (matchesTransportPattern(error3)) {
      return new RetriableError(error3.message, {
        cause: error3,
        requestId
      });
    }
  }
  const message = error3 instanceof Error ? error3.message : String(error3);
  return new RetriableError(message, {
    cause: error3 instanceof Error ? error3 : void 0,
    requestId
  });
}
function isConnectError(error3) {
  if (error3 === null || typeof error3 !== "object" || !("code" in error3) || !("name" in error3)) {
    return false;
  }
  if (error3.name === "ConnectError") {
    return true;
  }
  const candidate = error3;
  return typeof candidate.rawMessage === "string" && Array.isArray(candidate.details) && typeof candidate.findDetails === "function";
}
function classifyConnectError(error3, requestId) {
  const underlying = resolveUnderlyingConnectError(error3);
  const code = underlying.code;
  const wireDetails = getErrorDetails(error3);
  const details = wireDetails === void 0 ? void 0 : withoutRelayedAttemptFailure(wireDetails);
  const displayInfo = {
    title: details?.details?.title,
    detail: details?.details?.detail,
    isRetryable: details?.details?.isRetryable,
    connectCode: code,
    errorCode: details?.error,
    inferenceRequestErrorType: getConnectMetadata(underlying, INFERENCE_REQUEST_ERROR_TYPE_HEADER) ?? getConnectMetadata(error3, INFERENCE_REQUEST_ERROR_TYPE_HEADER),
    errorDetails: details
  };
  const opts = {
    cause: error3,
    requestId,
    displayInfo,
    ...(parseRelayedAttemptFailure(wireDetails)?.transport === true ? {
      isTransport: true
    } : {})
  };
  if (code === Code.Canceled || code === Code.Aborted) {
    if (matchesTransportPattern(error3)) {
      return new RetriableError(error3.message, opts);
    }
    return new CancelledError(error3.message, opts);
  }
  if (details?.error !== void 0) {
    const errorCode3 = details.error;
    if (CANCELLED_CODES.has(errorCode3)) {
      return new CancelledError(extractMessage(error3, details), opts);
    }
    const backendAction = details.details?.analyticsMetadata?.actionRequired;
    if (backendAction !== void 0 && backendAction !== "") {
      return new ActionRequiredError(extractMessage(error3, details), backendAction, opts);
    }
    if (AUTH_CODES.has(errorCode3)) {
      return new ActionRequiredError(extractMessage(error3, details), "login", opts);
    }
    if (UPGRADE_CODES.has(errorCode3)) {
      return new ActionRequiredError(extractMessage(error3, details), "upgrade", opts);
    }
    if (PAYMENT_CODES.has(errorCode3)) {
      return new ActionRequiredError(extractMessage(error3, details), "payment", opts);
    }
    if (CONFIG_CODES.has(errorCode3)) {
      return new ActionRequiredError(extractMessage(error3, details), "config", opts);
    }
    if (TERMINAL_MESSAGE_CODES.has(errorCode3) && details.details?.isRetryable !== true) {
      return new NonRetriableError(extractMessage(error3, details), opts);
    }
    if (details.details?.isRetryable === false) {
      return new NonRetriableError(extractMessage(error3, details), opts);
    }
  }
  if (code === Code.Unauthenticated) {
    return new ActionRequiredError(error3.message, "login", {
      ...opts,
      displayInfo: withStandInTitle(displayInfo, "Sign in required", underlying)
    });
  }
  const terminalTitle = TERMINAL_CONNECT_CODE_TITLES.get(code);
  if (terminalTitle !== void 0 && details?.details?.isRetryable !== true && !matchesTransportPattern(error3)) {
    return new NonRetriableError(extractMessage(error3, details), {
      ...opts,
      displayInfo: withStandInTitle(displayInfo, terminalTitle, underlying)
    });
  }
  return new RetriableError(error3.message, opts);
}
function withStandInTitle(displayInfo, title, underlying) {
  return {
    ...displayInfo,
    title: displayInfo.title || title,
    detail: displayInfo.detail || getConnectRawMessage(underlying),
    isRetryable: displayInfo.isRetryable ?? false
  };
}
function resolveUnderlyingConnectError(error3) {
  let current = error3;
  for (let depth = 0; depth < 10 && current.code === Code.Unknown; depth++) {
    const cause = current.cause;
    if (!isConnectError(cause)) {
      break;
    }
    current = cause;
  }
  return current;
}
function getErrorDetails(error3) {
  let current = error3;
  for (let depth = 0; depth < 10 && isConnectError(current); depth++) {
    try {
      const details = current.findDetails?.(ErrorDetails);
      if (details !== void 0 && details.length > 0) {
        return details[0];
      }
    } catch {}
    current = current.cause;
  }
  return void 0;
}
function getConnectMetadata(error3, name17) {
  const metadata = error3.metadata;
  if (metadata === null || typeof metadata !== "object" || typeof metadata.get !== "function") {
    return void 0;
  }
  return metadata.get(name17) ?? void 0;
}
function nearestConnectError(error3) {
  let current = error3;
  for (let depth = 0; depth < 10 && typeof current === "object" && current !== null; depth++) {
    if (isConnectError(current)) {
      return current;
    }
    current = "cause" in current ? current.cause : void 0;
  }
  return void 0;
}
function underlyingConnectError(error3) {
  const connectError = nearestConnectError(error3);
  return connectError === void 0 ? void 0 : resolveUnderlyingConnectError(connectError);
}
function underlyingConnectCode(error3) {
  return underlyingConnectError(error3)?.code;
}
function relayedAttemptFailure(error3) {
  const connectError = nearestConnectError(error3);
  return connectError === void 0 ? void 0 : parseRelayedAttemptFailure(getErrorDetails(connectError));
}
function underlyingErrorDetailsCode(error3) {
  const connectError = nearestConnectError(error3);
  return connectError === void 0 ? void 0 : getErrorDetails(connectError)?.error;
}
function getConnectRawMessage(error3) {
  const rawMessage = error3.rawMessage;
  if (typeof rawMessage === "string") {
    return rawMessage;
  }
  return error3.message.replace(/^\[[a-z_]+\] /, "");
}
function extractMessage(error3, details) {
  if (details?.details) {
    const {
      title,
      detail
    } = details.details;
    if (title && detail) return `${title} ${detail}`;
    return title || detail || error3.message;
  }
  return error3.message;
}
function findSummaryPlaceholderRejectedError(error3) {
  const seen = new Set();
  let current = error3;
  while (current instanceof Error && !seen.has(current)) {
    if (current.name === SUMMARY_PLACEHOLDER_REJECTED_ERROR_NAME) {
      return current;
    }
    seen.add(current);
    current = current.cause;
  }
  return void 0;
}
function isDiskFullError(error3) {
  const seen = new Set();
  let current = error3;
  while (current instanceof Error && !seen.has(current)) {
    const {
      code,
      errcode
    } = current;
    if (code === "ENOSPC" || code === "ERR_SQLITE_ERROR" && typeof errcode === "number" && (errcode & 255) === SQLITE_FULL) {
      return true;
    }
    seen.add(current);
    current = current.cause;
  }
  return false;
}
function matchesTransportPattern(error3) {
  const seen = new Set();
  let current = error3;
  while (current instanceof Error && !seen.has(current)) {
    seen.add(current);
    const errorString = `${current.name}: ${current.message}`;
    if (TRANSPORT_PATTERNS.some(pattern => errorString.includes(pattern)) || NETWORK_ERRNO_RE.test(errorString)) {
      return true;
    }
    const errorCode3 = current.code;
    if (typeof errorCode3 === "string" && (TRANSPORT_PATTERNS.some(pattern => errorCode3.includes(pattern)) || NETWORK_ERRNO_CODES.has(errorCode3))) {
      return true;
    }
    current = current.cause;
  }
  return false;
}
function matchesTransportText(text4) {
  return TRANSPORT_PATTERNS.some(pattern => text4.includes(pattern)) || NETWORK_ERRNO_RE.test(text4);
}
function isTransportError(error3) {
  if (error3.isTransport === true) {
    return true;
  }
  if (error3.cause instanceof Error) {
    return matchesTransportPattern(error3.cause);
  }
  return matchesTransportText(error3.message);
}
function isRetriableTransportError(error3) {
  const classified = error3 instanceof AgentError ? error3 : classifyError(error3);
  return classified instanceof RetriableError && isTransportError(classified);
}
function hasTransportSignature(error3) {
  if (error3 instanceof AgentError && error3.cause instanceof Error) {
    return matchesTransportPattern(error3.cause);
  }
  if (error3 instanceof Error) {
    return matchesTransportPattern(error3);
  }
  return typeof error3 === "string" && matchesTransportText(error3);
}
function hasTransportRetryCount(transportErrorRetries) {
  return transportErrorRetries !== void 0 && transportErrorRetries > 0;
}
function failedAttempts(retries) {
  return retries + 1;
}
function stampConnectionStalled(error3) {
  Object.defineProperty(error3, "code", {
    value: "connection_stalled",
    enumerable: true,
    configurable: true
  });
  return error3;
}