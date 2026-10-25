var Code;
var init_code = __esm({
  "../../node_modules/.pnpm/@connectrpc+connect@1.6.1_p_c9bdc997d82622067cc922804d7b4f50/node_modules/@connectrpc/connect/dist/esm/code.js"() {
    (function (Code2) {
      Code2[Code2["Canceled"] = 1] = "Canceled";
      Code2[Code2["Unknown"] = 2] = "Unknown";
      Code2[Code2["InvalidArgument"] = 3] = "InvalidArgument";
      Code2[Code2["DeadlineExceeded"] = 4] = "DeadlineExceeded";
      Code2[Code2["NotFound"] = 5] = "NotFound";
      Code2[Code2["AlreadyExists"] = 6] = "AlreadyExists";
      Code2[Code2["PermissionDenied"] = 7] = "PermissionDenied";
      Code2[Code2["ResourceExhausted"] = 8] = "ResourceExhausted";
      Code2[Code2["FailedPrecondition"] = 9] = "FailedPrecondition";
      Code2[Code2["Aborted"] = 10] = "Aborted";
      Code2[Code2["OutOfRange"] = 11] = "OutOfRange";
      Code2[Code2["Unimplemented"] = 12] = "Unimplemented";
      Code2[Code2["Internal"] = 13] = "Internal";
      Code2[Code2["Unavailable"] = 14] = "Unavailable";
      Code2[Code2["DataLoss"] = 15] = "DataLoss";
      Code2[Code2["Unauthenticated"] = 16] = "Unauthenticated";
    })(Code || (Code = {}));
  }
});
function codeToString(value) {
  const name17 = Code[value];
  if (typeof name17 != "string") {
    return value.toString();
  }
  return name17[0].toLowerCase() + name17.substring(1).replace(/[A-Z]/g, c => "_" + c.toLowerCase());
}
function codeFromString(value) {
  if (!stringToCode) {
    stringToCode = {};
    for (const value2 of Object.values(Code)) {
      if (typeof value2 == "string") {
        continue;
      }
      stringToCode[codeToString(value2)] = value2;
    }
  }
  return stringToCode[value];
}
var stringToCode;
var init_code_string = __esm({
  "../../node_modules/.pnpm/@connectrpc+connect@1.6.1_p_c9bdc997d82622067cc922804d7b4f50/node_modules/@connectrpc/connect/dist/esm/protocol-connect/code-string.js"() {
    init_code();
  }
});
function createMessage(message, code) {
  return message.length ? `[${codeToString(code)}] ${message}` : `[${codeToString(code)}]`;
}
var ConnectError;
var init_connect_error = __esm({
  "../../node_modules/.pnpm/@connectrpc+connect@1.6.1_p_c9bdc997d82622067cc922804d7b4f50/node_modules/@connectrpc/connect/dist/esm/connect-error.js"() {
    init_code();
    init_code_string();
    ConnectError = class _ConnectError extends Error {
      constructor(message, code = Code.Unknown, metadata, outgoingDetails, cause) {
        super(createMessage(message, code));
        this.name = "ConnectError";
        Object.setPrototypeOf(this, new.target.prototype);
        this.rawMessage = message;
        this.code = code;
        this.metadata = new Headers(metadata !== null && metadata !== void 0 ? metadata : {});
        this.details = outgoingDetails !== null && outgoingDetails !== void 0 ? outgoingDetails : [];
        this.cause = cause;
      }
      static from(reason, code = Code.Unknown) {
        if (reason instanceof _ConnectError) {
          return reason;
        }
        if (reason instanceof Error) {
          if (reason.name == "AbortError") {
            return new _ConnectError(reason.message, Code.Canceled);
          }
          return new _ConnectError(reason.message, code, void 0, void 0, reason);
        }
        return new _ConnectError(String(reason), code, void 0, void 0, reason);
      }
      findDetails(typeOrRegistry) {
        const registry2 = "typeName" in typeOrRegistry ? {
          findMessage: typeName => typeName === typeOrRegistry.typeName ? typeOrRegistry : void 0
        } : typeOrRegistry;
        const details = [];
        for (const data of this.details) {
          if ("getType" in data) {
            if (registry2.findMessage(data.getType().typeName)) {
              details.push(data);
            }
            continue;
          }
          const type2 = registry2.findMessage(data.type);
          if (type2) {
            try {
              details.push(type2.fromBinary(data.value));
            } catch (_2) {}
          }
        }
        return details;
      }
    };
  }
});
function encodeBinaryHeader(value) {
  let bytes;
  if (typeof value == "object" && "getType" in value) {
    bytes = value.toBinary();
  } else if (typeof value == "string") {
    bytes = new TextEncoder().encode(value);
  } else {
    bytes = value instanceof Uint8Array ? value : new Uint8Array(value);
  }
  return protoBase64.enc(bytes).replace(/=+$/, "");
}
function appendHeaders(...headers) {
  const h = new Headers();
  for (const e of headers) {
    e.forEach((value, key) => {
      h.append(key, value);
    });
  }
  return h;
}
var init_http_headers = __esm({
  "../../node_modules/.pnpm/@connectrpc+connect@1.6.1_p_c9bdc997d82622067cc922804d7b4f50/node_modules/@connectrpc/connect/dist/esm/http-headers.js"() {
    init_esm2();
  }
});
function makeAnyClient(service, createMethod) {
  const client = {};
  for (const [localName, methodInfo] of Object.entries(service.methods)) {
    const method = createMethod(Object.assign(Object.assign({}, methodInfo), {
      localName,
      service
    }));
    if (method != null) {
      client[localName] = method;
    }
  }
  return client;
}
var init_any_client = __esm({
  "../../node_modules/.pnpm/@connectrpc+connect@1.6.1_p_c9bdc997d82622067cc922804d7b4f50/node_modules/@connectrpc/connect/dist/esm/any-client.js"() {}
});
function compressionNegotiate(available, requested, accepted, headerNameAcceptEncoding) {
  let request3 = null;
  let response = null;
  let error3 = void 0;
  if (requested !== null && requested !== "identity") {
    const found = available.find(c => c.name === requested);
    if (found) {
      request3 = found;
    } else {
      const acceptable = available.map(c => c.name).join(",");
      error3 = new ConnectError(`unknown compression "${requested}": supported encodings are ${acceptable}`, Code.Unimplemented, {
        [headerNameAcceptEncoding]: acceptable
      });
    }
  }
  if (accepted === null || accepted === "") {
    response = request3;
  } else {
    const acceptNames = accepted.split(",").map(n => n.trim());
    for (const name17 of acceptNames) {
      const found = available.find(c => c.name === name17);
      if (found) {
        response = found;
        break;
      }
    }
  }
  return {
    request: request3,
    response,
    error: error3
  };
}
var compressedFlag;
var init_compression = __esm({
  "../../node_modules/.pnpm/@connectrpc+connect@1.6.1_p_c9bdc997d82622067cc922804d7b4f50/node_modules/@connectrpc/connect/dist/esm/protocol/compression.js"() {
    init_connect_error();
    init_code();
    compressedFlag = 1;
  }
});
function validateReadWriteMaxBytes(readMaxBytes, writeMaxBytes, compressMinBytes) {
  writeMaxBytes !== null && writeMaxBytes !== void 0 ? writeMaxBytes : writeMaxBytes = maxWriteMaxBytes;
  readMaxBytes !== null && readMaxBytes !== void 0 ? readMaxBytes : readMaxBytes = maxReadMaxBytes;
  compressMinBytes !== null && compressMinBytes !== void 0 ? compressMinBytes : compressMinBytes = defaultCompressMinBytes;
  if (writeMaxBytes < 1 || writeMaxBytes > maxWriteMaxBytes) {
    throw new ConnectError(`writeMaxBytes ${writeMaxBytes} must be >= 1 and <= ${maxWriteMaxBytes}`, Code.Internal);
  }
  if (readMaxBytes < 1 || readMaxBytes > maxReadMaxBytes) {
    throw new ConnectError(`readMaxBytes ${readMaxBytes} must be >= 1 and <= ${maxReadMaxBytes}`, Code.Internal);
  }
  return {
    readMaxBytes,
    writeMaxBytes,
    compressMinBytes
  };
}
function assertWriteMaxBytes(writeMaxBytes, bytesWritten) {
  if (bytesWritten > writeMaxBytes) {
    throw new ConnectError(`message size ${bytesWritten} is larger than configured writeMaxBytes ${writeMaxBytes}`, Code.ResourceExhausted);
  }
}
function assertReadMaxBytes(readMaxBytes, bytesRead, totalSizeKnown = false) {
  if (bytesRead > readMaxBytes) {
    let message = `message size is larger than configured readMaxBytes ${readMaxBytes}`;
    if (totalSizeKnown) {
      message = `message size ${bytesRead} is larger than configured readMaxBytes ${readMaxBytes}`;
    }
    throw new ConnectError(message, Code.ResourceExhausted);
  }
}
var maxReadMaxBytes, maxWriteMaxBytes, defaultCompressMinBytes;
var init_limit_io = __esm({
  "../../node_modules/.pnpm/@connectrpc+connect@1.6.1_p_c9bdc997d82622067cc922804d7b4f50/node_modules/@connectrpc/connect/dist/esm/protocol/limit-io.js"() {
    init_connect_error();
    init_code();
    maxReadMaxBytes = 4294967295;
    maxWriteMaxBytes = maxReadMaxBytes;
    defaultCompressMinBytes = 1024;
  }
});
function createEnvelopeDecoder(readMaxBytes) {
  return new EnvelopeDecoderImpl(readMaxBytes);
}
async function envelopeCompress(envelope, compression, compressMinBytes) {
  let {
    flags,
    data
  } = envelope;
  if ((flags & compressedFlag) === compressedFlag) {
    throw new ConnectError("invalid envelope, already compressed", Code.Internal);
  }
  if (compression && data.byteLength >= compressMinBytes) {
    data = await compression.compress(data);
    flags = flags | compressedFlag;
  }
  return {
    data,
    flags
  };
}
async function envelopeDecompress(envelope, compression, readMaxBytes) {
  let {
    flags,
    data
  } = envelope;
  if ((flags & compressedFlag) === compressedFlag) {
    if (!compression) {
      throw new ConnectError("received compressed envelope, but do not know how to decompress", Code.Internal);
    }
    data = await compression.decompress(data, readMaxBytes);
    flags = flags ^ compressedFlag;
  }
  return {
    data,
    flags
  };
}
function encodeEnvelope(flags, data) {
  const bytes = new Uint8Array(data.length + 5);
  bytes.set(data, 5);
  const v2 = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  v2.setUint8(0, flags);
  v2.setUint32(1, data.length);
  return bytes;
}
var EnvelopeDecoderImpl;
var init_envelope = __esm({
  "../../node_modules/.pnpm/@connectrpc+connect@1.6.1_p_c9bdc997d82622067cc922804d7b4f50/node_modules/@connectrpc/connect/dist/esm/protocol/envelope.js"() {
    init_connect_error();
    init_code();
    init_compression();
    init_limit_io();
    EnvelopeDecoderImpl = class {
      constructor(readMaxBytes) {
        this.readMaxBytes = readMaxBytes;
        this.header = new Uint8Array(5);
        this.headerView = new DataView(this.header.buffer);
        this.buf = [];
      }
      get byteLength() {
        return this.buf.reduce((a, b2) => a + b2.byteLength, 0);
      }
      decode(chunk) {
        this.buf.push(chunk);
        const envs = [];
        for (;;) {
          let env = this.pop();
          if (!env) {
            break;
          }
          envs.push(env);
        }
        return envs;
      }
      pop() {
        if (!this.env) {
          this.env = this.head();
          if (!this.env) {
            return void 0;
          }
        }
        if (this.cons(this.env.data)) {
          const env = this.env;
          this.env = void 0;
          return env;
        }
        return void 0;
      }
      head() {
        if (!this.cons(this.header)) {
          return void 0;
        }
        const flags = this.headerView.getUint8(0);
        const length = this.headerView.getUint32(1);
        assertReadMaxBytes(this.readMaxBytes, length, true);
        return {
          flags,
          data: new Uint8Array(length)
        };
      }
      cons(target) {
        const wantLength = target.byteLength;
        if (this.byteLength < wantLength) {
          return false;
        }
        let offset = 0;
        while (offset < wantLength) {
          const chunk = this.buf.shift();
          if (chunk.byteLength > wantLength - offset) {
            target.set(chunk.subarray(0, wantLength - offset), offset);
            this.buf.unshift(chunk.subarray(wantLength - offset));
            offset += wantLength - offset;
          } else {
            target.set(chunk, offset);
            offset += chunk.byteLength;
          }
        }
        return true;
      }
    };
  }
});
function pipeTo(source, ...rest) {
  const [transforms, sink, opt] = pickTransformsAndSink(rest);
  let iterable = source;
  let abortable;
  if ((opt === null || opt === void 0 ? void 0 : opt.propagateDownStreamError) === true) {
    iterable = abortable = makeIterableAbortable(iterable);
  }
  iterable = pipe(iterable, ...transforms, {
    propagateDownStreamError: false
  });
  return sink(iterable).catch(reason => {
    if (abortable) {
      return abortable.abort(reason).then(() => Promise.reject(reason));
    }
    return Promise.reject(reason);
  });
}
function pickTransformsAndSink(rest) {
  let opt;
  if (typeof rest[rest.length - 1] != "function") {
    opt = rest.pop();
  }
  const sink = rest.pop();
  return [rest, sink, opt];
}
function sinkAllBytes(readMaxBytes, lengthHint) {
  return async function (iterable) {
    return await readAllBytes(iterable, readMaxBytes, lengthHint);
  };
}
function pipe(source, ...rest) {
  return __asyncGenerator(this, arguments, function* pipe_1() {
    var _a18;
    const [transforms, opt] = pickTransforms(rest);
    let abortable;
    const sourceIt = source[Symbol.asyncIterator]();
    const cachedSource = {
      [Symbol.asyncIterator]() {
        return sourceIt;
      }
    };
    let iterable = cachedSource;
    if ((opt === null || opt === void 0 ? void 0 : opt.propagateDownStreamError) === true) {
      iterable = abortable = makeIterableAbortable(iterable);
    }
    for (const t of transforms) {
      iterable = t(iterable);
    }
    const it2 = iterable[Symbol.asyncIterator]();
    try {
      for (;;) {
        const r = yield __await(it2.next());
        if (r.done === true) {
          break;
        }
        if (!abortable) {
          yield yield __await(r.value);
          continue;
        }
        try {
          yield yield __await(r.value);
        } catch (e) {
          yield __await(abortable.abort(e));
          throw e;
        }
      }
    } finally {
      if ((opt === null || opt === void 0 ? void 0 : opt.propagateDownStreamError) === true) {
        (_a18 = sourceIt.return) === null || _a18 === void 0 ? void 0 : _a18.call(sourceIt).catch(() => {});
      }
    }
  });
}
function pickTransforms(rest) {
  let opt;
  if (typeof rest[rest.length - 1] != "function") {
    opt = rest.pop();
  }
  return [rest, opt];
}
function transformCatchFinally(catchFinally) {
  return function (iterable) {
    return __asyncGenerator(this, arguments, function* () {
      let err;
      const it2 = iterable[Symbol.asyncIterator]();
      for (;;) {
        let r;
        try {
          r = yield __await(it2.next());
        } catch (e) {
          err = e;
          break;
        }
        if (r.done === true) {
          break;
        }
        yield yield __await(r.value);
      }
      const caught = yield __await(catchFinally(err));
      if (caught !== void 0) {
        yield yield __await(caught);
      }
    });
  };
}
function transformPrepend(provide) {
  return function (iterable) {
    return __asyncGenerator(this, arguments, function* () {
      var _a18, e_3, _b2, _c;
      const prepend = yield __await(provide());
      if (prepend !== void 0) {
        yield yield __await(prepend);
      }
      try {
        for (var _d = true, iterable_3 = __asyncValues(iterable), iterable_3_1; iterable_3_1 = yield __await(iterable_3.next()), _a18 = iterable_3_1.done, !_a18; _d = true) {
          _c = iterable_3_1.value;
          _d = false;
          const chunk = _c;
          yield yield __await(chunk);
        }
      } catch (e_3_1) {
        e_3 = {
          error: e_3_1
        };
      } finally {
        try {
          if (!_d && !_a18 && (_b2 = iterable_3.return)) yield __await(_b2.call(iterable_3));
        } finally {
          if (e_3) throw e_3.error;
        }
      }
    });
  };
}
function transformSerializeEnvelope(serialization, endStreamFlag2, endSerialization) {
  if (endStreamFlag2 === void 0 || endSerialization === void 0) {
    return function (iterable) {
      return __asyncGenerator(this, arguments, function* () {
        var _a18, e_4, _b2, _c;
        try {
          for (var _d = true, iterable_4 = __asyncValues(iterable), iterable_4_1; iterable_4_1 = yield __await(iterable_4.next()), _a18 = iterable_4_1.done, !_a18; _d = true) {
            _c = iterable_4_1.value;
            _d = false;
            const chunk = _c;
            const data = serialization.serialize(chunk);
            yield yield __await({
              flags: 0,
              data
            });
          }
        } catch (e_4_1) {
          e_4 = {
            error: e_4_1
          };
        } finally {
          try {
            if (!_d && !_a18 && (_b2 = iterable_4.return)) yield __await(_b2.call(iterable_4));
          } finally {
            if (e_4) throw e_4.error;
          }
        }
      });
    };
  }
  return function (iterable) {
    return __asyncGenerator(this, arguments, function* () {
      var _a18, e_5, _b2, _c;
      try {
        for (var _d = true, iterable_5 = __asyncValues(iterable), iterable_5_1; iterable_5_1 = yield __await(iterable_5.next()), _a18 = iterable_5_1.done, !_a18; _d = true) {
          _c = iterable_5_1.value;
          _d = false;
          const chunk = _c;
          let data;
          let flags = 0;
          if (chunk.end) {
            flags = flags | endStreamFlag2;
            data = endSerialization.serialize(chunk.value);
          } else {
            data = serialization.serialize(chunk.value);
          }
          yield yield __await({
            flags,
            data
          });
        }
      } catch (e_5_1) {
        e_5 = {
          error: e_5_1
        };
      } finally {
        try {
          if (!_d && !_a18 && (_b2 = iterable_5.return)) yield __await(_b2.call(iterable_5));
        } finally {
          if (e_5) throw e_5.error;
        }
      }
    });
  };
}
function transformParseEnvelope(serialization, endStreamFlag2, endSerialization) {
  if (endSerialization && endStreamFlag2 !== void 0) {
    return function (iterable) {
      return __asyncGenerator(this, arguments, function* () {
        var _a18, e_6, _b2, _c;
        try {
          for (var _d = true, iterable_6 = __asyncValues(iterable), iterable_6_1; iterable_6_1 = yield __await(iterable_6.next()), _a18 = iterable_6_1.done, !_a18; _d = true) {
            _c = iterable_6_1.value;
            _d = false;
            const {
              flags,
              data
            } = _c;
            if ((flags & endStreamFlag2) === endStreamFlag2) {
              yield yield __await({
                value: endSerialization.parse(data),
                end: true
              });
            } else {
              yield yield __await({
                value: serialization.parse(data),
                end: false
              });
            }
          }
        } catch (e_6_1) {
          e_6 = {
            error: e_6_1
          };
        } finally {
          try {
            if (!_d && !_a18 && (_b2 = iterable_6.return)) yield __await(_b2.call(iterable_6));
          } finally {
            if (e_6) throw e_6.error;
          }
        }
      });
    };
  }
  return function (iterable) {
    return __asyncGenerator(this, arguments, function* () {
      var _a18, e_7, _b2, _c;
      try {
        for (var _d = true, iterable_7 = __asyncValues(iterable), iterable_7_1; iterable_7_1 = yield __await(iterable_7.next()), _a18 = iterable_7_1.done, !_a18; _d = true) {
          _c = iterable_7_1.value;
          _d = false;
          const {
            flags,
            data
          } = _c;
          if (endStreamFlag2 !== void 0 && (flags & endStreamFlag2) === endStreamFlag2) {
            if (endSerialization === null) {
              throw new ConnectError("unexpected end flag", Code.InvalidArgument);
            }
            continue;
          }
          yield yield __await(serialization.parse(data));
        }
      } catch (e_7_1) {
        e_7 = {
          error: e_7_1
        };
      } finally {
        try {
          if (!_d && !_a18 && (_b2 = iterable_7.return)) yield __await(_b2.call(iterable_7));
        } finally {
          if (e_7) throw e_7.error;
        }
      }
    });
  };
}
function transformCompressEnvelope(compression, compressMinBytes) {
  return function (iterable) {
    return __asyncGenerator(this, arguments, function* () {
      var _a18, e_8, _b2, _c;
      try {
        for (var _d = true, iterable_8 = __asyncValues(iterable), iterable_8_1; iterable_8_1 = yield __await(iterable_8.next()), _a18 = iterable_8_1.done, !_a18; _d = true) {
          _c = iterable_8_1.value;
          _d = false;
          const env = _c;
          yield yield __await(yield __await(envelopeCompress(env, compression, compressMinBytes)));
        }
      } catch (e_8_1) {
        e_8 = {
          error: e_8_1
        };
      } finally {
        try {
          if (!_d && !_a18 && (_b2 = iterable_8.return)) yield __await(_b2.call(iterable_8));
        } finally {
          if (e_8) throw e_8.error;
        }
      }
    });
  };
}
function transformDecompressEnvelope(compression, readMaxBytes) {
  return function (iterable) {
    return __asyncGenerator(this, arguments, function* () {
      var _a18, e_9, _b2, _c;
      try {
        for (var _d = true, iterable_9 = __asyncValues(iterable), iterable_9_1; iterable_9_1 = yield __await(iterable_9.next()), _a18 = iterable_9_1.done, !_a18; _d = true) {
          _c = iterable_9_1.value;
          _d = false;
          const env = _c;
          yield yield __await(yield __await(envelopeDecompress(env, compression, readMaxBytes)));
        }
      } catch (e_9_1) {
        e_9 = {
          error: e_9_1
        };
      } finally {
        try {
          if (!_d && !_a18 && (_b2 = iterable_9.return)) yield __await(_b2.call(iterable_9));
        } finally {
          if (e_9) throw e_9.error;
        }
      }
    });
  };
}
function transformJoinEnvelopes() {
  return function (iterable) {
    return __asyncGenerator(this, arguments, function* () {
      var _a18, e_10, _b2, _c;
      try {
        for (var _d = true, iterable_10 = __asyncValues(iterable), iterable_10_1; iterable_10_1 = yield __await(iterable_10.next()), _a18 = iterable_10_1.done, !_a18; _d = true) {
          _c = iterable_10_1.value;
          _d = false;
          const {
            flags,
            data
          } = _c;
          yield yield __await(encodeEnvelope(flags, data));
        }
      } catch (e_10_1) {
        e_10 = {
          error: e_10_1
        };
      } finally {
        try {
          if (!_d && !_a18 && (_b2 = iterable_10.return)) yield __await(_b2.call(iterable_10));
        } finally {
          if (e_10) throw e_10.error;
        }
      }
    });
  };
}
function transformSplitEnvelope(readMaxBytes) {
  return function (iterable) {
    return __asyncGenerator(this, arguments, function* () {
      var _a18, e_11, _b2, _c;
      const buffer = createEnvelopeDecoder(readMaxBytes);
      try {
        for (var _d = true, iterable_11 = __asyncValues(iterable), iterable_11_1; iterable_11_1 = yield __await(iterable_11.next()), _a18 = iterable_11_1.done, !_a18; _d = true) {
          _c = iterable_11_1.value;
          _d = false;
          const chunk = _c;
          for (const env of buffer.decode(chunk)) {
            yield yield __await(env);
          }
        }
      } catch (e_11_1) {
        e_11 = {
          error: e_11_1
        };
      } finally {
        try {
          if (!_d && !_a18 && (_b2 = iterable_11.return)) yield __await(_b2.call(iterable_11));
        } finally {
          if (e_11) throw e_11.error;
        }
      }
      if (buffer.byteLength > 0) {
        throw new ConnectError("protocol error: incomplete envelope", Code.InvalidArgument);
      }
    });
  };
}
async function readAllBytes(iterable, readMaxBytes, lengthHint) {
  var _a18, e_12, _b2, _c, _d, e_13, _e2, _f;
  const [ok, hint] = parseLengthHint(lengthHint);
  if (ok) {
    if (hint > readMaxBytes) {
      assertReadMaxBytes(readMaxBytes, hint, true);
    }
    const buffer = new Uint8Array(hint);
    let offset2 = 0;
    try {
      for (var _g = true, iterable_12 = __asyncValues(iterable), iterable_12_1; iterable_12_1 = await iterable_12.next(), _a18 = iterable_12_1.done, !_a18; _g = true) {
        _c = iterable_12_1.value;
        _g = false;
        const chunk = _c;
        if (offset2 + chunk.byteLength > hint) {
          throw new ConnectError(`protocol error: promised ${hint} bytes, received ${offset2 + chunk.byteLength}`, Code.InvalidArgument);
        }
        buffer.set(chunk, offset2);
        offset2 += chunk.byteLength;
      }
    } catch (e_12_1) {
      e_12 = {
        error: e_12_1
      };
    } finally {
      try {
        if (!_g && !_a18 && (_b2 = iterable_12.return)) await _b2.call(iterable_12);
      } finally {
        if (e_12) throw e_12.error;
      }
    }
    if (offset2 < hint) {
      throw new ConnectError(`protocol error: promised ${hint} bytes, received ${offset2}`, Code.InvalidArgument);
    }
    return buffer;
  }
  const chunks = [];
  let count2 = 0;
  try {
    for (var _h = true, iterable_13 = __asyncValues(iterable), iterable_13_1; iterable_13_1 = await iterable_13.next(), _d = iterable_13_1.done, !_d; _h = true) {
      _f = iterable_13_1.value;
      _h = false;
      const chunk = _f;
      count2 += chunk.byteLength;
      assertReadMaxBytes(readMaxBytes, count2);
      chunks.push(chunk);
    }
  } catch (e_13_1) {
    e_13 = {
      error: e_13_1
    };
  } finally {
    try {
      if (!_h && !_d && (_e2 = iterable_13.return)) await _e2.call(iterable_13);
    } finally {
      if (e_13) throw e_13.error;
    }
  }
  const all = new Uint8Array(count2);
  let offset = 0;
  for (let chunk = chunks.shift(); chunk; chunk = chunks.shift()) {
    all.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return all;
}
function parseLengthHint(lengthHint) {
  if (lengthHint === void 0 || lengthHint === null) {
    return [false, 0];
  }
  const n = typeof lengthHint == "string" ? parseInt(lengthHint, 10) : lengthHint;
  if (!Number.isSafeInteger(n) || n < 0) {
    return [false, n];
  }
  return [true, n];
}
async function untilFirst(iterable) {
  const it2 = iterable[Symbol.asyncIterator]();
  let first = await it2.next();
  return {
    [Symbol.asyncIterator]() {
      const w2 = {
        async next() {
          if (first !== null) {
            const n = first;
            first = null;
            return n;
          }
          return await it2.next();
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
}
function makeIterableAbortable(iterable) {
  const innerCandidate = iterable[Symbol.asyncIterator]();
  if (innerCandidate.throw === void 0) {
    throw new Error("AsyncIterable does not implement throw");
  }
  const inner = innerCandidate;
  let aborted2;
  let resultPromise;
  let it2 = {
    next() {
      resultPromise = inner.next().finally(() => {
        resultPromise = void 0;
      });
      return resultPromise;
    },
    throw(e) {
      return inner.throw(e);
    }
  };
  if (innerCandidate.return !== void 0) {
    it2 = Object.assign(Object.assign({}, it2), {
      return(value) {
        return inner.return(value);
      }
    });
  }
  let used = false;
  return {
    abort(reason) {
      if (aborted2) {
        return aborted2.state;
      }
      const f2 = () => {
        return inner.throw(reason).then(r => r.done === true ? "completed" : "caught", () => "rethrown");
      };
      if (resultPromise) {
        aborted2 = {
          reason,
          state: resultPromise.then(f2, f2)
        };
        return aborted2.state;
      }
      aborted2 = {
        reason,
        state: f2()
      };
      return aborted2.state;
    },
    [Symbol.asyncIterator]() {
      if (used) {
        throw new Error("AsyncIterable cannot be re-used");
      }
      used = true;
      return it2;
    }
  };
}
function createWritableIterable2() {
  const readQueue = [];
  const writeQueue = [];
  let err = void 0;
  let nextResolve;
  let nextReject;
  let nextPromise = new Promise((resolve31, reject2) => {
    nextResolve = resolve31;
    nextReject = reject2;
  });
  let closed2 = false;
  function drain() {
    for (const next of readQueue.splice(0, readQueue.length)) {
      next({
        done: true,
        value: void 0
      });
    }
  }
  return {
    close() {
      closed2 = true;
      drain();
    },
    async write(payload) {
      if (closed2) {
        throw err !== null && err !== void 0 ? err : new Error("cannot write, WritableIterable already closed");
      }
      const read = readQueue.shift();
      if (read === void 0) {
        writeQueue.push(payload);
      } else {
        read({
          done: false,
          value: payload
        });
        if (readQueue.length > 0) {
          return;
        }
      }
      const limit = writeQueue.length + 1;
      for (let i = 0; i < limit; i++) {
        await nextPromise;
      }
    },
    [Symbol.asyncIterator]() {
      return {
        next() {
          nextResolve();
          nextPromise = new Promise((resolve31, reject2) => {
            nextResolve = resolve31;
            nextReject = reject2;
          });
          const write2 = writeQueue.shift();
          if (write2 !== void 0) {
            return Promise.resolve({
              done: false,
              value: write2
            });
          }
          if (closed2) {
            return Promise.resolve({
              done: true,
              value: void 0
            });
          }
          let readResolve;
          const readPromise = new Promise(resolve31 => readResolve = resolve31);
          readQueue.push(readResolve);
          return readPromise;
        },
        throw(throwErr) {
          err = throwErr;
          closed2 = true;
          writeQueue.splice(0, writeQueue.length);
          nextPromise.catch(() => {});
          nextReject(err);
          drain();
          return Promise.resolve({
            done: true,
            value: void 0
          });
        },
        return() {
          closed2 = true;
          writeQueue.splice(0, writeQueue.length);
          nextResolve();
          nextPromise = Promise.reject(new Error("cannot write, consumer called return"));
          nextPromise.catch(() => {});
          drain();
          return Promise.resolve({
            done: true,
            value: void 0
          });
        }
      };
    }
  };
}
function createAsyncIterable(items) {
  return __asyncGenerator(this, arguments, function* createAsyncIterable_1() {
    yield __await(yield* __asyncDelegator(__asyncValues(items)));
  });
}
var __asyncValues, __await, __asyncGenerator, __asyncDelegator;
var init_async_iterable = __esm({
  "../../node_modules/.pnpm/@connectrpc+connect@1.6.1_p_c9bdc997d82622067cc922804d7b4f50/node_modules/@connectrpc/connect/dist/esm/protocol/async-iterable.js"() {
    init_code();
    init_connect_error();
    init_envelope();
    init_limit_io();
    __asyncValues = function (o) {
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
    __await = function (v2) {
      return this instanceof __await ? (this.v = v2, this) : new __await(v2);
    };
    __asyncGenerator = function (thisArg, _arguments, generator) {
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
        r.value instanceof __await ? Promise.resolve(r.value.v).then(fulfill, reject2) : settle2(q2[0][2], r);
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
    __asyncDelegator = function (o) {
      var i, p2;
      return i = {}, verb("next"), verb("throw", function (e) {
        throw e;
      }), verb("return"), i[Symbol.iterator] = function () {
        return this;
      }, i;
      function verb(n, f2) {
        i[n] = o[n] ? function (v2) {
          return (p2 = !p2) ? {
            value: __await(o[n](v2)),
            done: false
          } : f2 ? f2(v2) : v2;
        } : f2;
      }
    };
  }
});
function createClient(service, transport) {
  return makeAnyClient(service, method => {
    switch (method.kind) {
      case MethodKind.Unary:
        return createUnaryFn(transport, service, method);
      case MethodKind.ServerStreaming:
        return createServerStreamingFn(transport, service, method);
      case MethodKind.ClientStreaming:
        return createClientStreamingFn(transport, service, method);
      case MethodKind.BiDiStreaming:
        return createBiDiStreamingFn(transport, service, method);
      default:
        return null;
    }
  });
}
function createPromiseClient(service, transport) {
  return createClient(service, transport);
}
function createUnaryFn(transport, service, method) {
  return async function (input, options2) {
    var _a18, _b2;
    const response = await transport.unary(service, method, options2 === null || options2 === void 0 ? void 0 : options2.signal, options2 === null || options2 === void 0 ? void 0 : options2.timeoutMs, options2 === null || options2 === void 0 ? void 0 : options2.headers, input, options2 === null || options2 === void 0 ? void 0 : options2.contextValues);
    (_a18 = options2 === null || options2 === void 0 ? void 0 : options2.onHeader) === null || _a18 === void 0 ? void 0 : _a18.call(options2, response.header);
    (_b2 = options2 === null || options2 === void 0 ? void 0 : options2.onTrailer) === null || _b2 === void 0 ? void 0 : _b2.call(options2, response.trailer);
    return response.message;
  };
}
function createServerStreamingFn(transport, service, method) {
  return function (input, options2) {
    return handleStreamResponse(transport.stream(service, method, options2 === null || options2 === void 0 ? void 0 : options2.signal, options2 === null || options2 === void 0 ? void 0 : options2.timeoutMs, options2 === null || options2 === void 0 ? void 0 : options2.headers, createAsyncIterable([input]), options2 === null || options2 === void 0 ? void 0 : options2.contextValues), options2);
  };
}