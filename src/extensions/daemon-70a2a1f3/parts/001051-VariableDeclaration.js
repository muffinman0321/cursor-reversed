var require_formdata = __commonJS({
  "../../node_modules/.pnpm/undici@6.28.0/node_modules/undici/lib/web/fetch/formdata.js"(exports2, module2) {
    "use strict";

    var {
      isBlobLike,
      iteratorMixin
    } = require_util4();
    var {
      kState
    } = require_symbols2();
    var {
      kEnumerableProperty
    } = require_util3();
    var {
      FileLike,
      isFileLike
    } = require_file();
    var {
      webidl
    } = require_webidl();
    var {
      File: NativeFile
    } = require("node:buffer");
    var nodeUtil = require("node:util");
    var File3 = globalThis.File ?? NativeFile;
    var FormData2 = class _FormData {
      constructor(form) {
        webidl.util.markAsUncloneable(this);
        if (form !== void 0) {
          throw webidl.errors.conversionFailed({
            prefix: "FormData constructor",
            argument: "Argument 1",
            types: ["undefined"]
          });
        }
        this[kState] = [];
      }
      append(name17, value, filename = void 0) {
        webidl.brandCheck(this, _FormData);
        const prefix = "FormData.append";
        webidl.argumentLengthCheck(arguments, 2, prefix);
        if (arguments.length === 3 && !isBlobLike(value)) {
          throw new TypeError("Failed to execute 'append' on 'FormData': parameter 2 is not of type 'Blob'");
        }
        name17 = webidl.converters.USVString(name17, prefix, "name");
        value = isBlobLike(value) ? webidl.converters.Blob(value, prefix, "value", {
          strict: false
        }) : webidl.converters.USVString(value, prefix, "value");
        filename = arguments.length === 3 ? webidl.converters.USVString(filename, prefix, "filename") : void 0;
        const entry = makeEntry(name17, value, filename);
        this[kState].push(entry);
      }
      delete(name17) {
        webidl.brandCheck(this, _FormData);
        const prefix = "FormData.delete";
        webidl.argumentLengthCheck(arguments, 1, prefix);
        name17 = webidl.converters.USVString(name17, prefix, "name");
        this[kState] = this[kState].filter(entry => entry.name !== name17);
      }
      get(name17) {
        webidl.brandCheck(this, _FormData);
        const prefix = "FormData.get";
        webidl.argumentLengthCheck(arguments, 1, prefix);
        name17 = webidl.converters.USVString(name17, prefix, "name");
        const idx = this[kState].findIndex(entry => entry.name === name17);
        if (idx === -1) {
          return null;
        }
        return this[kState][idx].value;
      }
      getAll(name17) {
        webidl.brandCheck(this, _FormData);
        const prefix = "FormData.getAll";
        webidl.argumentLengthCheck(arguments, 1, prefix);
        name17 = webidl.converters.USVString(name17, prefix, "name");
        return this[kState].filter(entry => entry.name === name17).map(entry => entry.value);
      }
      has(name17) {
        webidl.brandCheck(this, _FormData);
        const prefix = "FormData.has";
        webidl.argumentLengthCheck(arguments, 1, prefix);
        name17 = webidl.converters.USVString(name17, prefix, "name");
        return this[kState].findIndex(entry => entry.name === name17) !== -1;
      }
      set(name17, value, filename = void 0) {
        webidl.brandCheck(this, _FormData);
        const prefix = "FormData.set";
        webidl.argumentLengthCheck(arguments, 2, prefix);
        if (arguments.length === 3 && !isBlobLike(value)) {
          throw new TypeError("Failed to execute 'set' on 'FormData': parameter 2 is not of type 'Blob'");
        }
        name17 = webidl.converters.USVString(name17, prefix, "name");
        value = isBlobLike(value) ? webidl.converters.Blob(value, prefix, "name", {
          strict: false
        }) : webidl.converters.USVString(value, prefix, "name");
        filename = arguments.length === 3 ? webidl.converters.USVString(filename, prefix, "name") : void 0;
        const entry = makeEntry(name17, value, filename);
        const idx = this[kState].findIndex(entry2 => entry2.name === name17);
        if (idx !== -1) {
          this[kState] = [...this[kState].slice(0, idx), entry, ...this[kState].slice(idx + 1).filter(entry2 => entry2.name !== name17)];
        } else {
          this[kState].push(entry);
        }
      }
      [nodeUtil.inspect.custom](depth, options2) {
        const state = this[kState].reduce((a, b2) => {
          if (a[b2.name]) {
            if (Array.isArray(a[b2.name])) {
              a[b2.name].push(b2.value);
            } else {
              a[b2.name] = [a[b2.name], b2.value];
            }
          } else {
            a[b2.name] = b2.value;
          }
          return a;
        }, {
          __proto__: null
        });
        options2.depth ??= depth;
        options2.colors ??= true;
        const output = nodeUtil.formatWithOptions(options2, state);
        return `FormData ${output.slice(output.indexOf("]") + 2)}`;
      }
    };
    iteratorMixin("FormData", FormData2, kState, "name", "value");
    Object.defineProperties(FormData2.prototype, {
      append: kEnumerableProperty,
      delete: kEnumerableProperty,
      get: kEnumerableProperty,
      getAll: kEnumerableProperty,
      has: kEnumerableProperty,
      set: kEnumerableProperty,
      [Symbol.toStringTag]: {
        value: "FormData",
        configurable: true
      }
    });
    function makeEntry(name17, value, filename) {
      if (typeof value === "string") {} else {
        if (!isFileLike(value)) {
          value = value instanceof Blob ? new File3([value], "blob", {
            type: value.type
          }) : new FileLike(value, "blob", {
            type: value.type
          });
        }
        if (filename !== void 0) {
          const options2 = {
            type: value.type,
            lastModified: value.lastModified
          };
          value = value instanceof NativeFile ? new File3([value], filename, options2) : new FileLike(value, filename, options2);
        }
      }
      return {
        name: name17,
        value
      };
    }
    module2.exports = {
      FormData: FormData2,
      makeEntry
    };
  }
});
var require_formdata_parser = __commonJS({
  "../../node_modules/.pnpm/undici@6.28.0/node_modules/undici/lib/web/fetch/formdata-parser.js"(exports2, module2) {
    "use strict";

    var {
      isUSVString,
      bufferToLowerCasedHeaderName
    } = require_util3();
    var {
      utf8DecodeBytes
    } = require_util4();
    var {
      HTTP_TOKEN_CODEPOINTS,
      isomorphicDecode
    } = require_data_url();
    var {
      isFileLike
    } = require_file();
    var {
      makeEntry
    } = require_formdata();
    var assert4 = require("node:assert");
    var {
      File: NodeFile
    } = require("node:buffer");
    var File3 = globalThis.File ?? NodeFile;
    var formDataNameBuffer = Buffer.from('form-data; name="');
    var filenameBuffer = Buffer.from("; filename");
    var dd = Buffer.from("--");
    var ddcrlf = Buffer.from("--\r\n");
    function isAsciiString(chars) {
      for (let i = 0; i < chars.length; ++i) {
        if ((chars.charCodeAt(i) & ~127) !== 0) {
          return false;
        }
      }
      return true;
    }
    function validateBoundary(boundary) {
      const length = boundary.length;
      if (length < 27 || length > 70) {
        return false;
      }
      for (let i = 0; i < length; ++i) {
        const cp2 = boundary.charCodeAt(i);
        if (!(cp2 >= 48 && cp2 <= 57 || cp2 >= 65 && cp2 <= 90 || cp2 >= 97 && cp2 <= 122 || cp2 === 39 || cp2 === 45 || cp2 === 95)) {
          return false;
        }
      }
      return true;
    }
    function multipartFormDataParser(input, mimeType) {
      assert4(mimeType !== "failure" && mimeType.essence === "multipart/form-data");
      const boundaryString = mimeType.parameters.get("boundary");
      if (boundaryString === void 0) {
        return "failure";
      }
      const boundary = Buffer.from(`--${boundaryString}`, "utf8");
      const entryList = [];
      const position = {
        position: 0
      };
      while (input[position.position] === 13 && input[position.position + 1] === 10) {
        position.position += 2;
      }
      let trailing = input.length;
      while (input[trailing - 1] === 10 && input[trailing - 2] === 13) {
        trailing -= 2;
      }
      if (trailing !== input.length) {
        input = input.subarray(0, trailing);
      }
      while (true) {
        if (input.subarray(position.position, position.position + boundary.length).equals(boundary)) {
          position.position += boundary.length;
        } else {
          return "failure";
        }
        if (position.position === input.length - 2 && bufferStartsWith2(input, dd, position) || position.position === input.length - 4 && bufferStartsWith2(input, ddcrlf, position)) {
          return entryList;
        }
        if (input[position.position] !== 13 || input[position.position + 1] !== 10) {
          return "failure";
        }
        position.position += 2;
        const result = parseMultipartFormDataHeaders(input, position);
        if (result === "failure") {
          return "failure";
        }
        let {
          name: name17,
          filename,
          contentType,
          encoding
        } = result;
        position.position += 2;
        let body;
        {
          const boundaryIndex = input.indexOf(boundary.subarray(2), position.position);
          if (boundaryIndex === -1) {
            return "failure";
          }
          body = input.subarray(position.position, boundaryIndex - 4);
          position.position += body.length;
          if (encoding === "base64") {
            body = Buffer.from(body.toString(), "base64");
          }
        }
        if (input[position.position] !== 13 || input[position.position + 1] !== 10) {
          return "failure";
        } else {
          position.position += 2;
        }
        let value;
        if (filename !== null) {
          contentType ??= "text/plain";
          if (!isAsciiString(contentType)) {
            contentType = "";
          }
          value = new File3([body], filename, {
            type: contentType
          });
        } else {
          value = utf8DecodeBytes(Buffer.from(body));
        }
        assert4(isUSVString(name17));
        assert4(typeof value === "string" && isUSVString(value) || isFileLike(value));
        entryList.push(makeEntry(name17, value, filename));
      }
    }
    function parseMultipartFormDataHeaders(input, position) {
      let name17 = null;
      let filename = null;
      let contentType = null;
      let encoding = null;
      while (true) {
        if (input[position.position] === 13 && input[position.position + 1] === 10) {
          if (name17 === null) {
            return "failure";
          }
          return {
            name: name17,
            filename,
            contentType,
            encoding
          };
        }
        let headerName = collectASequenceOfBytes(char => char !== 10 && char !== 13 && char !== 58, input, position);
        headerName = removeChars(headerName, true, true, char => char === 9 || char === 32);
        if (!HTTP_TOKEN_CODEPOINTS.test(headerName.toString())) {
          return "failure";
        }
        if (input[position.position] !== 58) {
          return "failure";
        }
        position.position++;
        collectASequenceOfBytes(char => char === 32 || char === 9, input, position);
        switch (bufferToLowerCasedHeaderName(headerName)) {
          case "content-disposition":
            {
              name17 = filename = null;
              if (!bufferStartsWith2(input, formDataNameBuffer, position)) {
                return "failure";
              }
              position.position += 17;
              name17 = parseMultipartFormDataName(input, position);
              if (name17 === null) {
                return "failure";
              }
              if (bufferStartsWith2(input, filenameBuffer, position)) {
                let check2 = position.position + filenameBuffer.length;
                if (input[check2] === 42) {
                  position.position += 1;
                  check2 += 1;
                }
                if (input[check2] !== 61 || input[check2 + 1] !== 34) {
                  return "failure";
                }
                position.position += 12;
                filename = parseMultipartFormDataName(input, position);
                if (filename === null) {
                  return "failure";
                }
              }
              break;
            }
          case "content-type":
            {
              let headerValue2 = collectASequenceOfBytes(char => char !== 10 && char !== 13, input, position);
              headerValue2 = removeChars(headerValue2, false, true, char => char === 9 || char === 32);
              contentType = isomorphicDecode(headerValue2);
              break;
            }
          case "content-transfer-encoding":
            {
              let headerValue2 = collectASequenceOfBytes(char => char !== 10 && char !== 13, input, position);
              headerValue2 = removeChars(headerValue2, false, true, char => char === 9 || char === 32);
              encoding = isomorphicDecode(headerValue2);
              break;
            }
          default:
            {
              collectASequenceOfBytes(char => char !== 10 && char !== 13, input, position);
            }
        }
        if (input[position.position] !== 13 && input[position.position + 1] !== 10) {
          return "failure";
        } else {
          position.position += 2;
        }
      }
    }
    function parseMultipartFormDataName(input, position) {
      assert4(input[position.position - 1] === 34);
      let name17 = collectASequenceOfBytes(char => char !== 10 && char !== 13 && char !== 34, input, position);
      if (input[position.position] !== 34) {
        return null;
      } else {
        position.position++;
      }
      name17 = new TextDecoder().decode(name17).replace(/%0A/ig, "\n").replace(/%0D/ig, "\r").replace(/%22/g, '"');
      return name17;
    }
    function collectASequenceOfBytes(condition, input, position) {
      let start = position.position;
      while (start < input.length && condition(input[start])) {
        ++start;
      }
      return input.subarray(position.position, position.position = start);
    }
    function removeChars(buf, leading, trailing, predicate) {
      let lead = 0;
      let trail = buf.length - 1;
      if (leading) {
        while (lead < buf.length && predicate(buf[lead])) lead++;
      }
      if (trailing) {
        while (trail > 0 && predicate(buf[trail])) trail--;
      }
      return lead === 0 && trail === buf.length - 1 ? buf : buf.subarray(lead, trail + 1);
    }
    function bufferStartsWith2(buffer, start, position) {
      if (buffer.length < start.length) {
        return false;
      }
      for (let i = 0; i < start.length; i++) {
        if (start[i] !== buffer[position.position + i]) {
          return false;
        }
      }
      return true;
    }
    module2.exports = {
      multipartFormDataParser,
      validateBoundary
    };
  }
});
var require_body = __commonJS({
  "../../node_modules/.pnpm/undici@6.28.0/node_modules/undici/lib/web/fetch/body.js"(exports2, module2) {
    "use strict";

    var util2 = require_util3();
    var {
      ReadableStreamFrom,
      isBlobLike,
      isReadableStreamLike,
      readableStreamClose,
      createDeferredPromise,
      fullyReadBody,
      extractMimeType,
      utf8DecodeBytes
    } = require_util4();
    var {
      FormData: FormData2
    } = require_formdata();
    var {
      kState
    } = require_symbols2();
    var {
      webidl
    } = require_webidl();
    var {
      Blob: Blob2
    } = require("node:buffer");
    var assert4 = require("node:assert");
    var {
      isErrored,
      isDisturbed
    } = require("node:stream");
    var {
      isArrayBuffer
    } = require("node:util/types");
    var {
      serializeAMimeType
    } = require_data_url();
    var {
      multipartFormDataParser
    } = require_formdata_parser();
    var random2;
    try {
      const crypto9 = require("node:crypto");
      random2 = max => crypto9.randomInt(0, max);
    } catch {
      random2 = max => Math.floor(Math.random(max));
    }
    var textEncoder2 = new TextEncoder();
    function noop2() {}
    var hasFinalizationRegistry = globalThis.FinalizationRegistry && process.version.indexOf("v18") !== 0;
    var streamRegistry;
    if (hasFinalizationRegistry) {
      streamRegistry = new FinalizationRegistry(weakRef => {
        const stream3 = weakRef.deref();
        if (stream3 && !stream3.locked && !isDisturbed(stream3) && !isErrored(stream3)) {
          stream3.cancel("Response object has been garbage collected").catch(noop2);
        }
      });
    }
    function extractBody(object4, keepalive = false) {
      let stream3 = null;
      if (object4 instanceof ReadableStream) {
        stream3 = object4;
      } else if (isBlobLike(object4)) {
        stream3 = object4.stream();
      } else {
        stream3 = new ReadableStream({
          async pull(controller) {
            const buffer = typeof source === "string" ? textEncoder2.encode(source) : source;
            if (buffer.byteLength) {
              controller.enqueue(buffer);
            }
            queueMicrotask(() => readableStreamClose(controller));
          },
          start() {},
          type: "bytes"
        });
      }
      assert4(isReadableStreamLike(stream3));
      let action = null;
      let source = null;
      let length = null;
      let type2 = null;
      if (typeof object4 === "string") {
        source = object4;
        type2 = "text/plain;charset=UTF-8";
      } else if (object4 instanceof URLSearchParams) {
        source = object4.toString();
        type2 = "application/x-www-form-urlencoded;charset=UTF-8";
      } else if (isArrayBuffer(object4)) {
        source = new Uint8Array(object4.slice());
      } else if (ArrayBuffer.isView(object4)) {
        source = new Uint8Array(object4.buffer.slice(object4.byteOffset, object4.byteOffset + object4.byteLength));
      } else if (util2.isFormDataLike(object4)) {
        const boundary = `----formdata-undici-0${`${random2(1e11)}`.padStart(11, "0")}`;
        const prefix = `--${boundary}\r
Content-Disposition: form-data`;
        const escape3 = str3 => str3.replace(/\n/g, "%0A").replace(/\r/g, "%0D").replace(/"/g, "%22");
        const normalizeLinefeeds = value => value.replace(/\r?\n|\r/g, "\r\n");
        const blobParts = [];
        const rn2 = new Uint8Array([13, 10]);
        length = 0;
        let hasUnknownSizeValue = false;
        for (const [name17, value] of object4) {
          if (typeof value === "string") {
            const chunk2 = textEncoder2.encode(prefix + `; name="${escape3(normalizeLinefeeds(name17))}"\r
\r
${normalizeLinefeeds(value)}\r
`);
            blobParts.push(chunk2);
            length += chunk2.byteLength;
          } else {
            const chunk2 = textEncoder2.encode(`${prefix}; name="${escape3(normalizeLinefeeds(name17))}"` + (value.name ? `; filename="${escape3(value.name)}"` : "") + `\r
Content-Type: ${value.type || "application/octet-stream"}\r
\r
`);
            blobParts.push(chunk2, value, rn2);
            if (typeof value.size === "number") {
              length += chunk2.byteLength + value.size + rn2.byteLength;
            } else {
              hasUnknownSizeValue = true;
            }
          }
        }
        const chunk = textEncoder2.encode(`--${boundary}--\r
`);
        blobParts.push(chunk);
        length += chunk.byteLength;
        if (hasUnknownSizeValue) {
          length = null;
        }
        source = object4;
        action = async function* () {
          for (const part of blobParts) {
            if (part.stream) {
              yield* part.stream();
            } else {
              yield part;
            }
          }
        };
        type2 = `multipart/form-data; boundary=${boundary}`;
      } else if (isBlobLike(object4)) {
        source = object4;
        length = object4.size;
        if (object4.type) {
          type2 = object4.type;
        }
      } else if (typeof object4[Symbol.asyncIterator] === "function") {
        if (keepalive) {
          throw new TypeError("keepalive");
        }
        if (util2.isDisturbed(object4) || object4.locked) {
          throw new TypeError("Response body object should not be disturbed or locked");
        }
        stream3 = object4 instanceof ReadableStream ? object4 : ReadableStreamFrom(object4);
      }
      if (typeof source === "string" || util2.isBuffer(source)) {
        length = Buffer.byteLength(source);
      }
      if (action != null) {
        let iterator;
        stream3 = new ReadableStream({
          async start() {
            iterator = action(object4)[Symbol.asyncIterator]();
          },
          async pull(controller) {
            const {
              value,
              done
            } = await iterator.next();
            if (done) {
              queueMicrotask(() => {
                controller.close();
                controller.byobRequest?.respond(0);
              });
            } else {
              if (!isErrored(stream3)) {
                const buffer = new Uint8Array(value);
                if (buffer.byteLength) {
                  controller.enqueue(buffer);
                }
              }
            }
            return controller.desiredSize > 0;
          },
          async cancel(reason) {
            await iterator.return();
          },
          type: "bytes"
        });
      }
      const body = {
        stream: stream3,
        source,
        length
      };
      return [body, type2];
    }
    function safelyExtractBody(object4, keepalive = false) {
      if (object4 instanceof ReadableStream) {
        assert4(!util2.isDisturbed(object4), "The body has already been consumed.");
        assert4(!object4.locked, "The stream is locked.");
      }
      return extractBody(object4, keepalive);
    }
    function cloneBody(instance, body) {
      const [out1, out2] = body.stream.tee();
      body.stream = out1;
      return {
        stream: out2,
        length: body.length,
        source: body.source
      };
    }
    function throwIfAborted2(state) {
      if (state.aborted) {
        throw new DOMException("The operation was aborted.", "AbortError");
      }
    }
    function bodyMixinMethods(instance) {
      const methods2 = {
        blob() {
          return consumeBody(this, bytes => {
            let mimeType = bodyMimeType(this);
            if (mimeType === null) {
              mimeType = "";
            } else if (mimeType) {
              mimeType = serializeAMimeType(mimeType);
            }
            return new Blob2([bytes], {
              type: mimeType
            });
          }, instance);
        },
        arrayBuffer() {
          return consumeBody(this, bytes => {
            return new Uint8Array(bytes).buffer;
          }, instance);
        },
        text() {
          return consumeBody(this, utf8DecodeBytes, instance);
        },
        json() {
          return consumeBody(this, parseJSONFromBytes, instance);
        },
        formData() {
          return consumeBody(this, value => {
            const mimeType = bodyMimeType(this);
            if (mimeType !== null) {
              switch (mimeType.essence) {
                case "multipart/form-data":
                  {
                    const parsed = multipartFormDataParser(value, mimeType);
                    if (parsed === "failure") {
                      throw new TypeError("Failed to parse body as FormData.");
                    }
                    const fd = new FormData2();
                    fd[kState] = parsed;
                    return fd;
                  }
                case "application/x-www-form-urlencoded":
                  {
                    const entries = new URLSearchParams(value.toString());
                    const fd = new FormData2();
                    for (const [name17, value2] of entries) {
                      fd.append(name17, value2);
                    }
                    return fd;
                  }
              }
            }
            throw new TypeError('Content-Type was not one of "multipart/form-data" or "application/x-www-form-urlencoded".');
          }, instance);
        },
        bytes() {
          return consumeBody(this, bytes => {
            return new Uint8Array(bytes);
          }, instance);
        }
      };
      return methods2;
    }
    function mixinBody(prototype) {
      Object.assign(prototype.prototype, bodyMixinMethods(prototype));
    }
    async function consumeBody(object4, convertBytesToJSValue, instance) {
      webidl.brandCheck(object4, instance);
      if (bodyUnusable(object4)) {
        throw new TypeError("Body is unusable: Body has already been read");
      }
      throwIfAborted2(object4[kState]);
      const promise = createDeferredPromise();
      const errorSteps = error3 => promise.reject(error3);
      const successSteps = data => {
        try {
          promise.resolve(convertBytesToJSValue(data));
        } catch (e) {
          errorSteps(e);
        }
      };
      if (object4[kState].body == null) {
        successSteps(Buffer.allocUnsafe(0));
        return promise.promise;
      }
      await fullyReadBody(object4[kState].body, successSteps, errorSteps);
      return promise.promise;
    }
    function bodyUnusable(object4) {
      const body = object4[kState].body;
      return body != null && (body.stream.locked || util2.isDisturbed(body.stream));
    }
    function parseJSONFromBytes(bytes) {
      return JSON.parse(utf8DecodeBytes(bytes));
    }
    function bodyMimeType(requestOrResponse) {
      const headers = requestOrResponse[kState].headersList;
      const mimeType = extractMimeType(headers);
      if (mimeType === "failure") {
        return null;
      }
      return mimeType;
    }
    module2.exports = {
      extractBody,
      safelyExtractBody,
      cloneBody,
      mixinBody,
      streamRegistry,
      hasFinalizationRegistry,
      bodyUnusable
    };
  }
});