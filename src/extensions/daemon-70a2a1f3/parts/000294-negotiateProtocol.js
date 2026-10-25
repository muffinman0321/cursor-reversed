function negotiateProtocol(protocolHandlers) {
  if (protocolHandlers.length == 0) {
    throw new ConnectError("at least one protocol is required", Code.Internal);
  }
  const service = protocolHandlers[0].service;
  const method = protocolHandlers[0].method;
  const requestPath = protocolHandlers[0].requestPath;
  if (protocolHandlers.some(h => h.service !== service || h.method !== method)) {
    throw new ConnectError("cannot negotiate protocol for different RPCs", Code.Internal);
  }
  if (protocolHandlers.some(h => h.requestPath !== requestPath)) {
    throw new ConnectError("cannot negotiate protocol for different requestPaths", Code.Internal);
  }
  async function protocolNegotiatingHandler(request3) {
    var _a18;
    if (method.kind == MethodKind.BiDiStreaming && request3.httpVersion.startsWith("1.")) {
      return Object.assign(Object.assign({}, uResponseVersionNotSupported), {
        header: new Headers({
          Connection: "close"
        })
      });
    }
    const contentType = (_a18 = request3.header.get("Content-Type")) !== null && _a18 !== void 0 ? _a18 : "";
    const matchingMethod = protocolHandlers.filter(h => h.allowedMethods.includes(request3.method));
    if (matchingMethod.length == 0) {
      return uResponseMethodNotAllowed;
    }
    if (matchingMethod.length == 1 && contentType === "") {
      const onlyMatch = matchingMethod[0];
      return onlyMatch(request3);
    }
    const matchingContentTypes = matchingMethod.filter(h => h.supportedContentType(contentType));
    if (matchingContentTypes.length == 0) {
      return uResponseUnsupportedMediaType;
    }
    const firstMatch = matchingContentTypes[0];
    return firstMatch(request3);
  }
  return Object.assign(protocolNegotiatingHandler, {
    service,
    method,
    requestPath,
    supportedContentType: contentTypeMatcher(...protocolHandlers.map(h => h.supportedContentType)),
    protocolNames: protocolHandlers.flatMap(h => h.protocolNames).filter((value, index, array3) => array3.indexOf(value) === index),
    allowedMethods: protocolHandlers.flatMap(h => h.allowedMethods).filter((value, index, array3) => array3.indexOf(value) === index)
  });
}
var init_universal_handler = __esm({
  "../../node_modules/.pnpm/@connectrpc+connect@1.6.1_p_c9bdc997d82622067cc922804d7b4f50/node_modules/@connectrpc/connect/dist/esm/protocol/universal-handler.js"() {
    init_esm2();
    init_universal();
    init_content_type_matcher();
    init_limit_io();
    init_connect_error();
    init_code();
  }
});
function createHandlerFactory(options2) {
  const opt = validateUniversalHandlerOptions(options2);
  const trailerSerialization = createTrailerSerialization();
  function fact(spec) {
    const h = createHandler(opt, trailerSerialization, spec);
    return Object.assign(h, {
      protocolNames: [protocolName],
      allowedMethods: [methodPost],
      supportedContentType: contentTypeMatcher(contentTypeRegExp),
      requestPath: createMethodUrl("/", spec.service, spec.method),
      service: spec.service,
      method: spec.method
    });
  }
  fact.protocolName = protocolName;
  return fact;
}
function createHandler(opt, trailerSerialization, spec) {
  const serialization = createMethodSerializationLookup(spec.method, opt.binaryOptions, opt.jsonOptions, opt);
  return async function handle(req) {
    assertByteStreamRequest(req);
    const type2 = parseContentType(req.header.get(headerContentType));
    if (type2 == void 0 || type2.text) {
      return uResponseUnsupportedMediaType;
    }
    if (req.method !== methodPost) {
      return uResponseMethodNotAllowed;
    }
    const timeout2 = parseTimeout(req.header.get(headerTimeout), opt.maxTimeoutMs);
    const context2 = createHandlerContext(Object.assign(Object.assign({}, spec), {
      requestMethod: req.method,
      protocolName,
      timeoutMs: timeout2.timeoutMs,
      shutdownSignal: opt.shutdownSignal,
      requestSignal: req.signal,
      requestHeader: req.header,
      url: req.url,
      responseHeader: {
        [headerContentType]: type2.binary ? contentTypeProto : contentTypeJson
      },
      responseTrailer: {
        [headerGrpcStatus]: grpcStatusOk
      },
      contextValues: req.contextValues
    }));
    const compression = compressionNegotiate(opt.acceptCompression, req.header.get(headerEncoding), req.header.get(headerAcceptEncoding), headerAcceptEncoding);
    if (compression.response) {
      context2.responseHeader.set(headerEncoding, compression.response.name);
    }
    const inputIt = pipe(req.body, transformPrepend(() => {
      if (compression.error) throw compression.error;
      if (timeout2.error) throw timeout2.error;
      return void 0;
    }), transformSplitEnvelope(opt.readMaxBytes), transformDecompressEnvelope(compression.request, opt.readMaxBytes), transformParseEnvelope(serialization.getI(type2.binary), trailerFlag));
    const it2 = transformInvokeImplementation(spec, context2, opt.interceptors)(inputIt)[Symbol.asyncIterator]();
    const outputIt = pipe({
      [Symbol.asyncIterator]() {
        return {
          next: () => it2.next(),
          throw: e => {
            var _a18, _b2;
            context2.abort(e);
            return (_b2 = (_a18 = it2.throw) === null || _a18 === void 0 ? void 0 : _a18.call(it2, e)) !== null && _b2 !== void 0 ? _b2 : Promise.reject({
              done: true
            });
          },
          return: v2 => {
            var _a18, _b2;
            context2.abort();
            return (_b2 = (_a18 = it2.return) === null || _a18 === void 0 ? void 0 : _a18.call(it2, v2)) !== null && _b2 !== void 0 ? _b2 : Promise.resolve({
              done: true,
              value: v2
            });
          }
        };
      }
    }, transformSerializeEnvelope(serialization.getO(type2.binary)), transformCatchFinally(e => {
      context2.abort();
      if (e instanceof ConnectError) {
        setTrailerStatus(context2.responseTrailer, e);
      } else if (e !== void 0) {
        setTrailerStatus(context2.responseTrailer, new ConnectError("internal error", Code.Internal, void 0, void 0, e));
      }
      return {
        flags: trailerFlag,
        data: trailerSerialization.serialize(context2.responseTrailer)
      };
    }), transformCompressEnvelope(compression.response, opt.compressMinBytes), transformJoinEnvelopes(), {
      propagateDownStreamError: true
    });
    return Object.assign(Object.assign({}, uResponseOk), {
      body: await untilFirst(outputIt),
      header: context2.responseHeader
    });
  };
}
var protocolName, methodPost;
var init_handler_factory = __esm({
  "../../node_modules/.pnpm/@connectrpc+connect@1.6.1_p_c9bdc997d82622067cc922804d7b4f50/node_modules/@connectrpc/connect/dist/esm/protocol-grpc-web/handler-factory.js"() {
    init_connect_error();
    init_code();
    init_implementation();
    init_trailer();
    init_headers2();
    init_content_type();
    init_parse_timeout();
    init_trailer_status();
    init_async_iterable();
    init_compression();
    init_content_type_matcher();
    init_create_method_url();
    init_invoke_implementation();
    init_serialization2();
    init_universal_handler();
    init_universal();
    protocolName = "grpc-web";
    methodPost = "POST";
  }
});
function parseContentType2(contentType) {
  const match2 = contentType === null || contentType === void 0 ? void 0 : contentType.match(contentTypeRegExp2);
  if (!match2) {
    return void 0;
  }
  const binary2 = !match2[1];
  return {
    binary: binary2
  };
}
var contentTypeRegExp2, contentTypeProto2, contentTypeJson2;
var init_content_type2 = __esm({
  "../../node_modules/.pnpm/@connectrpc+connect@1.6.1_p_c9bdc997d82622067cc922804d7b4f50/node_modules/@connectrpc/connect/dist/esm/protocol-grpc/content-type.js"() {
    contentTypeRegExp2 = /^application\/grpc(?:\+(?:(json)(?:; ?charset=utf-?8)?|proto))?$/i;
    contentTypeProto2 = "application/grpc+proto";
    contentTypeJson2 = "application/grpc+json";
  }
});
function createHandlerFactory2(options2) {
  const opt = validateUniversalHandlerOptions(options2);
  function fact(spec) {
    const h = createHandler2(opt, spec);
    return Object.assign(h, {
      protocolNames: [protocolName2],
      allowedMethods: [methodPost2],
      supportedContentType: contentTypeMatcher(contentTypeRegExp2),
      requestPath: createMethodUrl("/", spec.service, spec.method),
      service: spec.service,
      method: spec.method
    });
  }
  fact.protocolName = protocolName2;
  return fact;
}
function createHandler2(opt, spec) {
  const serialization = createMethodSerializationLookup(spec.method, opt.binaryOptions, opt.jsonOptions, opt);
  return async function handle(req) {
    assertByteStreamRequest(req);
    const type2 = parseContentType2(req.header.get(headerContentType));
    if (type2 == void 0) {
      return uResponseUnsupportedMediaType;
    }
    if (req.method !== methodPost2) {
      return uResponseMethodNotAllowed;
    }
    const timeout2 = parseTimeout(req.header.get(headerTimeout), opt.maxTimeoutMs);
    const context2 = createHandlerContext(Object.assign(Object.assign({}, spec), {
      requestMethod: req.method,
      protocolName: protocolName2,
      timeoutMs: timeout2.timeoutMs,
      shutdownSignal: opt.shutdownSignal,
      requestSignal: req.signal,
      requestHeader: req.header,
      url: req.url,
      responseHeader: {
        [headerContentType]: type2.binary ? contentTypeProto2 : contentTypeJson2
      },
      responseTrailer: {
        [headerGrpcStatus]: grpcStatusOk
      },
      contextValues: req.contextValues
    }));
    const compression = compressionNegotiate(opt.acceptCompression, req.header.get(headerEncoding), req.header.get(headerAcceptEncoding), headerAcceptEncoding);
    if (compression.response) {
      context2.responseHeader.set(headerEncoding, compression.response.name);
    }
    const inputIt = pipe(req.body, transformPrepend(() => {
      if (compression.error) throw compression.error;
      if (timeout2.error) throw timeout2.error;
      return void 0;
    }), transformSplitEnvelope(opt.readMaxBytes), transformDecompressEnvelope(compression.request, opt.readMaxBytes), transformParseEnvelope(serialization.getI(type2.binary)));
    const it2 = transformInvokeImplementation(spec, context2, opt.interceptors)(inputIt)[Symbol.asyncIterator]();
    const outputIt = pipe({
      [Symbol.asyncIterator]() {
        return {
          next: () => it2.next(),
          throw: e => {
            var _a18, _b2;
            context2.abort(e);
            return (_b2 = (_a18 = it2.throw) === null || _a18 === void 0 ? void 0 : _a18.call(it2, e)) !== null && _b2 !== void 0 ? _b2 : Promise.reject({
              done: true
            });
          },
          return: v2 => {
            var _a18, _b2;
            context2.abort();
            return (_b2 = (_a18 = it2.return) === null || _a18 === void 0 ? void 0 : _a18.call(it2, v2)) !== null && _b2 !== void 0 ? _b2 : Promise.resolve({
              done: true,
              value: v2
            });
          }
        };
      }
    }, transformSerializeEnvelope(serialization.getO(type2.binary)), transformCompressEnvelope(compression.response, opt.compressMinBytes), transformJoinEnvelopes(), transformCatchFinally(e => {
      context2.abort();
      if (e instanceof ConnectError) {
        setTrailerStatus(context2.responseTrailer, e);
      } else if (e !== void 0) {
        setTrailerStatus(context2.responseTrailer, new ConnectError("internal error", Code.Internal, void 0, void 0, e));
      }
    }), {
      propagateDownStreamError: true
    });
    return Object.assign(Object.assign({}, uResponseOk), {
      body: await untilFirst(outputIt),
      header: context2.responseHeader,
      trailer: context2.responseTrailer
    });
  };
}
var protocolName2, methodPost2;
var init_handler_factory2 = __esm({
  "../../node_modules/.pnpm/@connectrpc+connect@1.6.1_p_c9bdc997d82622067cc922804d7b4f50/node_modules/@connectrpc/connect/dist/esm/protocol-grpc/handler-factory.js"() {
    init_implementation();
    init_connect_error();
    init_code();
    init_content_type2();
    init_headers();
    init_trailer_status();
    init_parse_timeout();
    init_async_iterable();
    init_compression();
    init_content_type_matcher();
    init_create_method_url();
    init_invoke_implementation();
    init_serialization2();
    init_universal_handler();
    init_universal();
    protocolName2 = "grpc";
    methodPost2 = "POST";
  }
});
function parseContentType3(contentType) {
  if (contentType === "text/event-stream") return {
    stream: true,
    binary: true
  };
  const match2 = contentType === null || contentType === void 0 ? void 0 : contentType.match(contentTypeRegExp3);
  if (!match2) {
    return void 0;
  }
  const stream3 = !!match2[1];
  const binary2 = !!match2[3];
  return {
    stream: stream3,
    binary: binary2
  };
}
function parseEncodingQuery(encoding) {
  switch (encoding) {
    case encodingProto:
      return {
        stream: false,
        binary: true
      };
    case encodingJson:
      return {
        stream: false,
        binary: false
      };
    default:
      return void 0;
  }
}
var contentTypeRegExp3, contentTypeUnaryRegExp, contentTypeStreamRegExp, contentTypeUnaryProto, contentTypeUnaryJson, contentTypeStreamProto, contentTypeStreamJson, encodingProto, encodingJson;
var init_content_type3 = __esm({
  "../../node_modules/.pnpm/@connectrpc+connect@1.6.1_p_c9bdc997d82622067cc922804d7b4f50/node_modules/@connectrpc/connect/dist/esm/protocol-connect/content-type.js"() {
    contentTypeRegExp3 = /^application\/(connect\+)?(?:(json)(?:; ?charset=utf-?8)?|(proto))$|^text\/event-stream$/i;
    contentTypeUnaryRegExp = /^application\/(?:json(?:; ?charset=utf-?8)?|proto)$/i;
    contentTypeStreamRegExp = /^application\/connect\+?(?:json(?:; ?charset=utf-?8)?|proto)$|^text\/event-stream$/i;
    contentTypeUnaryProto = "application/proto";
    contentTypeUnaryJson = "application/json";
    contentTypeStreamProto = "application/connect+proto";
    contentTypeStreamJson = "application/connect+json";
    encodingProto = "proto";
    encodingJson = "json";
  }
});
function errorFromJson(jsonValue, metadata, fallback3) {
  var _a18;
  if (metadata) {
    new Headers(metadata).forEach((value, key) => fallback3.metadata.append(key, value));
  }
  if (typeof jsonValue !== "object" || jsonValue == null || Array.isArray(jsonValue)) {
    throw fallback3;
  }
  let code = fallback3.code;
  if ("code" in jsonValue && typeof jsonValue.code === "string") {
    code = (_a18 = codeFromString(jsonValue.code)) !== null && _a18 !== void 0 ? _a18 : code;
  }
  const message = jsonValue.message;
  if (message != null && typeof message !== "string") {
    throw fallback3;
  }
  const error3 = new ConnectError(message !== null && message !== void 0 ? message : "", code, metadata);
  if ("details" in jsonValue && Array.isArray(jsonValue.details)) {
    for (const detail of jsonValue.details) {
      if (detail === null || typeof detail != "object" || Array.isArray(detail) || typeof detail.type != "string" || typeof detail.value != "string") {
        throw fallback3;
      }
      try {
        error3.details.push({
          type: detail.type,
          value: protoBase64.dec(detail.value),
          debug: detail.debug
        });
      } catch (e) {
        throw fallback3;
      }
    }
  }
  return error3;
}
function errorFromJsonBytes(bytes, metadata, fallback3) {
  let jsonValue;
  try {
    jsonValue = JSON.parse(new TextDecoder().decode(bytes));
  } catch (e) {
    throw fallback3;
  }
  return errorFromJson(jsonValue, metadata, fallback3);
}
function errorToJson(error3, jsonWriteOptions) {
  const o = {
    code: codeToString(error3.code)
  };
  if (error3.rawMessage.length > 0) {
    o.message = error3.rawMessage;
  }
  if (error3.details.length > 0) {
    o.details = error3.details.map(value => {
      if ("getType" in value) {
        const i = {
          type: value.getType().typeName,
          value: value.toBinary()
        };
        try {
          i.debug = value.toJson(jsonWriteOptions);
        } catch (e) {}
        return i;
      }
      return value;
    }).map(_a18 => {
      var {
          value
        } = _a18,
        rest = __rest(_a18, ["value"]);
      return Object.assign(Object.assign({}, rest), {
        value: protoBase64.enc(value).replace(/=+$/, "")
      });
    });
  }
  return o;
}
function errorToJsonBytes(error3, jsonWriteOptions) {
  const textEncoder2 = new TextEncoder();
  try {
    const jsonObject = errorToJson(error3, jsonWriteOptions);
    const jsonString = JSON.stringify(jsonObject);
    return textEncoder2.encode(jsonString);
  } catch (e) {
    const m2 = e instanceof Error ? e.message : String(e);
    throw new ConnectError(`failed to serialize Connect Error: ${m2}`, Code.Internal);
  }
}
var __rest;
var init_error_json = __esm({
  "../../node_modules/.pnpm/@connectrpc+connect@1.6.1_p_c9bdc997d82622067cc922804d7b4f50/node_modules/@connectrpc/connect/dist/esm/protocol-connect/error-json.js"() {
    init_esm2();
    init_code();
    init_connect_error();
    init_code_string();
    __rest = function (s3, e) {
      var t = {};
      for (var p2 in s3) if (Object.prototype.hasOwnProperty.call(s3, p2) && e.indexOf(p2) < 0) t[p2] = s3[p2];
      if (s3 != null && typeof Object.getOwnPropertySymbols === "function") for (var i = 0, p2 = Object.getOwnPropertySymbols(s3); i < p2.length; i++) {
        if (e.indexOf(p2[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s3, p2[i])) t[p2[i]] = s3[p2[i]];
      }
      return t;
    };
  }
});
function endStreamFromJson(data) {
  const parseErr = new ConnectError("invalid end stream", Code.Unknown);
  let jsonValue;
  try {
    jsonValue = JSON.parse(typeof data == "string" ? data : new TextDecoder().decode(data));
  } catch (e) {
    throw parseErr;
  }
  if (typeof jsonValue != "object" || jsonValue == null || Array.isArray(jsonValue)) {
    throw parseErr;
  }
  const metadata = new Headers();
  if ("metadata" in jsonValue) {
    if (typeof jsonValue.metadata != "object" || jsonValue.metadata == null || Array.isArray(jsonValue.metadata)) {
      throw parseErr;
    }
    for (const [key, values] of Object.entries(jsonValue.metadata)) {
      if (!Array.isArray(values) || values.some(value => typeof value != "string")) {
        throw parseErr;
      }
      for (const value of values) {
        metadata.append(key, value);
      }
    }
  }
  const error3 = "error" in jsonValue && jsonValue.error != null ? errorFromJson(jsonValue.error, metadata, parseErr) : void 0;
  return {
    metadata,
    error: error3
  };
}
function endStreamToJson(metadata, error3, jsonWriteOptions) {
  const es2 = {};
  if (error3 !== void 0) {
    es2.error = errorToJson(error3, jsonWriteOptions);
    metadata = appendHeaders(metadata, error3.metadata);
  }
  let hasMetadata = false;
  const md = {};
  metadata.forEach((value, key) => {
    hasMetadata = true;
    md[key] = [value];
  });
  if (hasMetadata) {
    es2.metadata = md;
  }
  return es2;
}
function createEndStreamSerialization(options2) {
  const textEncoder2 = new TextEncoder();
  return {
    serialize(data) {
      try {
        const jsonObject = endStreamToJson(data.metadata, data.error, options2);
        const jsonString = JSON.stringify(jsonObject);
        return textEncoder2.encode(jsonString);
      } catch (e) {
        const m2 = e instanceof Error ? e.message : String(e);
        throw new ConnectError(`failed to serialize EndStreamResponse: ${m2}`, Code.Internal);
      }
    },
    parse(data) {
      try {
        return endStreamFromJson(data);
      } catch (e) {
        const m2 = e instanceof Error ? e.message : String(e);
        throw new ConnectError(`failed to parse EndStreamResponse: ${m2}`, Code.InvalidArgument);
      }
    }
  };
}
var endStreamFlag;
var init_end_stream = __esm({
  "../../node_modules/.pnpm/@connectrpc+connect@1.6.1_p_c9bdc997d82622067cc922804d7b4f50/node_modules/@connectrpc/connect/dist/esm/protocol-connect/end-stream.js"() {
    init_error_json();
    init_http_headers();
    init_connect_error();
    init_code();
    endStreamFlag = 2;
  }
});
var headerContentType2, headerUnaryContentLength, headerUnaryEncoding, headerStreamEncoding, headerUnaryAcceptEncoding, headerStreamAcceptEncoding, headerTimeout2, headerProtocolVersion, headerUserAgent2;
var init_headers3 = __esm({
  "../../node_modules/.pnpm/@connectrpc+connect@1.6.1_p_c9bdc997d82622067cc922804d7b4f50/node_modules/@connectrpc/connect/dist/esm/protocol-connect/headers.js"() {
    headerContentType2 = "Content-Type";
    headerUnaryContentLength = "Content-Length";
    headerUnaryEncoding = "Content-Encoding";
    headerStreamEncoding = "Connect-Content-Encoding";
    headerUnaryAcceptEncoding = "Accept-Encoding";
    headerStreamAcceptEncoding = "Connect-Accept-Encoding";
    headerTimeout2 = "Connect-Timeout-Ms";
    headerProtocolVersion = "Connect-Protocol-Version";
    headerUserAgent2 = "User-Agent";
  }
});
function codeFromHttpStatus(httpStatus) {
  switch (httpStatus) {
    case 400:
      return Code.Internal;
    case 401:
      return Code.Unauthenticated;
    case 403:
      return Code.PermissionDenied;
    case 404:
      return Code.Unimplemented;
    case 429:
      return Code.Unavailable;
    case 502:
      return Code.Unavailable;
    case 503:
      return Code.Unavailable;
    case 504:
      return Code.Unavailable;
    default:
      return Code.Unknown;
  }
}
function codeToHttpStatus(code) {
  switch (code) {
    case Code.Canceled:
      return 499;
    case Code.Unknown:
      return 500;
    case Code.InvalidArgument:
      return 400;
    case Code.DeadlineExceeded:
      return 504;
    case Code.NotFound:
      return 404;
    case Code.AlreadyExists:
      return 409;
    case Code.PermissionDenied:
      return 403;
    case Code.ResourceExhausted:
      return 429;
    case Code.FailedPrecondition:
      return 400;
    case Code.Aborted:
      return 409;
    case Code.OutOfRange:
      return 400;
    case Code.Unimplemented:
      return 501;
    case Code.Internal:
      return 500;
    case Code.Unavailable:
      return 503;
    case Code.DataLoss:
      return 500;
    case Code.Unauthenticated:
      return 401;
    default:
      return 500;
  }
}
var init_http_status = __esm({
  "../../node_modules/.pnpm/@connectrpc+connect@1.6.1_p_c9bdc997d82622067cc922804d7b4f50/node_modules/@connectrpc/connect/dist/esm/protocol-connect/http-status.js"() {
    init_code();
  }
});
function parseTimeout2(value, maxTimeoutMs) {
  if (value === null) {
    return {};
  }
  const results = /^\d{1,10}$/.exec(value);
  if (results === null) {
    return {
      error: new ConnectError(`protocol error: invalid connect timeout value: ${value}`, Code.InvalidArgument)
    };
  }
  const timeoutMs = parseInt(results[0]);
  if (timeoutMs > maxTimeoutMs) {
    return {
      timeoutMs,
      error: new ConnectError(`timeout ${timeoutMs}ms must be <= ${maxTimeoutMs}`, Code.InvalidArgument)
    };
  }
  return {
    timeoutMs: parseInt(results[0])
  };
}
var init_parse_timeout2 = __esm({
  "../../node_modules/.pnpm/@connectrpc+connect@1.6.1_p_c9bdc997d82622067cc922804d7b4f50/node_modules/@connectrpc/connect/dist/esm/protocol-connect/parse-timeout.js"() {
    init_code();
    init_connect_error();
  }
});
var paramConnectVersion, paramEncoding, paramCompression, paramBase64, paramMessage;
var init_query_params = __esm({
  "../../node_modules/.pnpm/@connectrpc+connect@1.6.1_p_c9bdc997d82622067cc922804d7b4f50/node_modules/@connectrpc/connect/dist/esm/protocol-connect/query-params.js"() {
    paramConnectVersion = "connect";
    paramEncoding = "encoding";
    paramCompression = "compression";
    paramBase64 = "base64";
    paramMessage = "message";
  }
});
function trailerDemux(header) {
  const h = new Headers(),
    t = new Headers();
  header.forEach((value, key) => {
    if (key.toLowerCase().startsWith("trailer-")) {
      t.append(key.substring(8), value);
    } else {
      h.append(key, value);
    }
  });
  return [h, t];
}
function trailerMux(header, trailer) {
  const h = new Headers(header);
  trailer.forEach((value, key) => {
    h.append(`trailer-${key}`, value);
  });
  return h;
}
var init_trailer_mux = __esm({
  "../../node_modules/.pnpm/@connectrpc+connect@1.6.1_p_c9bdc997d82622067cc922804d7b4f50/node_modules/@connectrpc/connect/dist/esm/protocol-connect/trailer-mux.js"() {}
});
function requireProtocolVersionHeader(requestHeader2) {
  const v2 = requestHeader2.get(headerProtocolVersion);
  if (v2 === null) {
    throw new ConnectError(`missing required header: set ${headerProtocolVersion} to "${protocolVersion}"`, Code.InvalidArgument);
  } else if (v2 !== protocolVersion) {
    throw new ConnectError(`${headerProtocolVersion} must be "${protocolVersion}": got "${v2}"`, Code.InvalidArgument);
  }
}
function requireProtocolVersionParam(queryParams) {
  const v2 = queryParams.get(paramConnectVersion);
  if (v2 === null) {
    throw new ConnectError(`missing required parameter: set ${paramConnectVersion} to "v${protocolVersion}"`, Code.InvalidArgument);
  } else if (v2 !== `v${protocolVersion}`) {
    throw new ConnectError(`${paramConnectVersion} must be "v${protocolVersion}": got "${v2}"`, Code.InvalidArgument);
  }
}
var protocolVersion;
var init_version2 = __esm({
  "../../node_modules/.pnpm/@connectrpc+connect@1.6.1_p_c9bdc997d82622067cc922804d7b4f50/node_modules/@connectrpc/connect/dist/esm/protocol-connect/version.js"() {
    init_headers3();
    init_query_params();
    init_connect_error();
    init_code();
    protocolVersion = "1";
  }
});
function createHandlerFactory3(options2) {
  const opt = validateUniversalHandlerOptions(options2);
  const endStreamSerialization = createEndStreamSerialization(opt.jsonOptions);
  function fact(spec) {
    let h;
    let contentTypeRegExp4;
    const serialization = createMethodSerializationLookup(spec.method, opt.binaryOptions, opt.jsonOptions, opt);
    switch (spec.kind) {
      case MethodKind.Unary:
        contentTypeRegExp4 = contentTypeUnaryRegExp;
        h = createUnaryHandler(opt, spec, serialization);
        break;
      default:
        contentTypeRegExp4 = contentTypeStreamRegExp;
        h = createStreamHandler(opt, spec, serialization, endStreamSerialization);
        break;
    }
    const allowedMethods = [methodPost3];
    if (spec.method.idempotency === MethodIdempotency.NoSideEffects) {
      allowedMethods.push(methodGet);
    }
    return Object.assign(h, {
      protocolNames: [protocolName3],
      supportedContentType: contentTypeMatcher(contentTypeRegExp4),
      allowedMethods,
      requestPath: createMethodUrl("/", spec.service, spec.method),
      service: spec.service,
      method: spec.method
    });
  }
  fact.protocolName = protocolName3;
  return fact;
}
function createUnaryHandler(opt, spec, serialization) {
  return async function handle(req) {
    const isGet = req.method == methodGet;
    if (isGet && spec.method.idempotency != MethodIdempotency.NoSideEffects) {
      return uResponseMethodNotAllowed;
    }
    const queryParams = new URL(req.url).searchParams;
    const compressionRequested = isGet ? queryParams.get(paramCompression) : req.header.get(headerUnaryEncoding);
    const type2 = isGet ? parseEncodingQuery(queryParams.get(paramEncoding)) : parseContentType3(req.header.get(headerContentType2));
    if (type2 == void 0 || type2.stream) {
      return uResponseUnsupportedMediaType;
    }
    const timeout2 = parseTimeout2(req.header.get(headerTimeout2), opt.maxTimeoutMs);
    const context2 = createHandlerContext(Object.assign(Object.assign({}, spec), {
      requestMethod: req.method,
      protocolName: protocolName3,
      timeoutMs: timeout2.timeoutMs,
      shutdownSignal: opt.shutdownSignal,
      requestSignal: req.signal,
      requestHeader: req.header,
      url: req.url,
      responseHeader: {
        [headerContentType2]: type2.binary ? contentTypeUnaryProto : contentTypeUnaryJson
      },
      contextValues: req.contextValues
    }));
    const compression = compressionNegotiate(opt.acceptCompression, compressionRequested, req.header.get(headerUnaryAcceptEncoding), headerUnaryAcceptEncoding);
    let status = uResponseOk.status;
    let body;
    try {
      if (opt.requireConnectProtocolHeader) {
        if (isGet) {
          requireProtocolVersionParam(queryParams);
        } else {
          requireProtocolVersionHeader(req.header);
        }
      }
      if (compression.error) {
        throw compression.error;
      }
      if (timeout2.error) {
        throw timeout2.error;
      }
      let reqBody;
      if (isGet) {
        reqBody = await readUnaryMessageFromQuery(opt.readMaxBytes, compression.request, queryParams);
      } else {
        reqBody = await readUnaryMessageFromBody(opt.readMaxBytes, compression.request, req);
      }
      const input = parseUnaryMessage(spec.method, type2.binary, serialization, reqBody);
      const output = await invokeUnaryImplementation(spec, context2, input, opt.interceptors);
      body = serialization.getO(type2.binary).serialize(output);
    } catch (e) {
      let error3;
      if (e instanceof ConnectError) {
        error3 = e;
      } else {
        error3 = new ConnectError("internal error", Code.Internal, void 0, void 0, e);
      }
      status = codeToHttpStatus(error3.code);
      context2.responseHeader.set(headerContentType2, contentTypeUnaryJson);
      error3.metadata.forEach((value, key) => {
        context2.responseHeader.set(key, value);
      });
      body = errorToJsonBytes(error3, opt.jsonOptions);
    } finally {
      context2.abort();
    }
    if (compression.response && body.byteLength >= opt.compressMinBytes) {
      body = await compression.response.compress(body);
      context2.responseHeader.set(headerUnaryEncoding, compression.response.name);
    }
    const header = trailerMux(context2.responseHeader, context2.responseTrailer);
    header.set(headerUnaryContentLength, body.byteLength.toString(10));
    return {
      status,
      body: createAsyncIterable([body]),
      header
    };
  };
}
async function readUnaryMessageFromBody(readMaxBytes, compression, request3) {
  if (typeof request3.body == "object" && request3.body !== null && Symbol.asyncIterator in request3.body) {
    let reqBytes = await readAllBytes(request3.body, readMaxBytes, request3.header.get(headerUnaryContentLength));
    if (compression) {
      reqBytes = await compression.decompress(reqBytes, readMaxBytes);
    }
    return reqBytes;
  }
  return request3.body;
}
async function readUnaryMessageFromQuery(readMaxBytes, compression, queryParams) {
  var _a18;
  const base642 = queryParams.get(paramBase64);
  const message = (_a18 = queryParams.get(paramMessage)) !== null && _a18 !== void 0 ? _a18 : "";
  let decoded;
  if (base642 === "1") {
    decoded = protoBase64.dec(message);
  } else {
    decoded = new TextEncoder().encode(message);
  }
  if (compression) {
    decoded = await compression.decompress(decoded, readMaxBytes);
  }
  return decoded;
}
function parseUnaryMessage(method, useBinaryFormat, serialization, input) {
  if (input instanceof Uint8Array) {
    return serialization.getI(useBinaryFormat).parse(input);
  }
  if (useBinaryFormat) {
    throw new ConnectError("received parsed JSON request body, but content-type indicates binary format", Code.Internal);
  }
  try {
    return method.I.fromJson(input);
  } catch (e) {
    throw ConnectError.from(e, Code.InvalidArgument);
  }
}
function createStreamHandler(opt, spec, serialization, endStreamSerialization) {
  return async function handle(req) {
    assertByteStreamRequest(req);
    const type2 = parseContentType3(req.header.get(headerContentType2));
    if (type2 == void 0 || !type2.stream) {
      return uResponseUnsupportedMediaType;
    }
    if (req.method !== methodPost3) {
      return uResponseMethodNotAllowed;
    }
    const timeout2 = parseTimeout2(req.header.get(headerTimeout2), opt.maxTimeoutMs);
    const context2 = createHandlerContext(Object.assign(Object.assign({}, spec), {
      requestMethod: req.method,
      protocolName: protocolName3,
      timeoutMs: timeout2.timeoutMs,
      shutdownSignal: opt.shutdownSignal,
      requestSignal: req.signal,
      requestHeader: req.header,
      url: req.url,
      responseHeader: {
        [headerContentType2]: type2.binary ? contentTypeStreamProto : contentTypeStreamJson
      },
      contextValues: req.contextValues
    }));
    const compression = compressionNegotiate(opt.acceptCompression, req.header.get(headerStreamEncoding), req.header.get(headerStreamAcceptEncoding), headerStreamAcceptEncoding);
    if (compression.response) {
      context2.responseHeader.set(headerStreamEncoding, compression.response.name);
    }
    const inputIt = pipe(req.body, transformPrepend(() => {
      if (opt.requireConnectProtocolHeader) {
        requireProtocolVersionHeader(req.header);
      }
      if (compression.error) throw compression.error;
      if (timeout2.error) throw timeout2.error;
      return void 0;
    }), transformSplitEnvelope(opt.readMaxBytes), transformDecompressEnvelope(compression.request, opt.readMaxBytes), transformParseEnvelope(serialization.getI(type2.binary), endStreamFlag));
    const it2 = transformInvokeImplementation(spec, context2, opt.interceptors)(inputIt)[Symbol.asyncIterator]();
    const outputIt = pipe({
      [Symbol.asyncIterator]() {
        return {
          next: () => it2.next(),
          throw: e => {
            var _a18, _b2;
            context2.abort(e);
            return (_b2 = (_a18 = it2.throw) === null || _a18 === void 0 ? void 0 : _a18.call(it2, e)) !== null && _b2 !== void 0 ? _b2 : Promise.reject({
              done: true
            });
          },
          return: v2 => {
            var _a18, _b2;
            context2.abort();
            return (_b2 = (_a18 = it2.return) === null || _a18 === void 0 ? void 0 : _a18.call(it2, v2)) !== null && _b2 !== void 0 ? _b2 : Promise.resolve({
              done: true,
              value: v2
            });
          }
        };
      }
    }, transformSerializeEnvelope(serialization.getO(type2.binary)), transformCatchFinally(e => {
      context2.abort();
      const end = {
        metadata: context2.responseTrailer
      };
      if (e instanceof ConnectError) {
        end.error = e;
      } else if (e !== void 0) {
        end.error = new ConnectError("internal error", Code.Internal, void 0, void 0, e);
      }
      return {
        flags: endStreamFlag,
        data: endStreamSerialization.serialize(end)
      };
    }), transformCompressEnvelope(compression.response, opt.compressMinBytes), transformJoinEnvelopes(), {
      propagateDownStreamError: true
    });
    return Object.assign(Object.assign({}, uResponseOk), {
      body: await untilFirst(outputIt),
      header: context2.responseHeader
    });
  };
}
var protocolName3, methodPost3, methodGet;
var init_handler_factory3 = __esm({
  "../../node_modules/.pnpm/@connectrpc+connect@1.6.1_p_c9bdc997d82622067cc922804d7b4f50/node_modules/@connectrpc/connect/dist/esm/protocol-connect/handler-factory.js"() {
    init_esm2();
    init_code();
    init_connect_error();
    init_implementation();
    init_content_type3();
    init_end_stream();
    init_error_json();
    init_headers3();
    init_http_status();
    init_parse_timeout2();
    init_query_params();
    init_trailer_mux();
    init_version2();
    init_compression();
    init_serialization2();
    init_universal_handler();
    init_universal();
    init_async_iterable();
    init_content_type_matcher();
    init_create_method_url();
    init_invoke_implementation();
    protocolName3 = "connect";
    methodPost3 = "POST";
    methodGet = "GET";
  }
});