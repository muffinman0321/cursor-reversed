PDFFetchStreamReader = class {
      constructor(stream3) {
        this._stream = stream3;
        this._reader = null;
        this._loaded = 0;
        this._filename = null;
        const source = stream3.source;
        this._withCredentials = source.withCredentials || false;
        this._contentLength = source.length;
        this._headersCapability = Promise.withResolvers();
        this._disableRange = source.disableRange || false;
        this._rangeChunkSize = source.rangeChunkSize;
        if (!this._rangeChunkSize && !this._disableRange) {
          this._disableRange = true;
        }
        this._abortController = new AbortController();
        this._isStreamingSupported = !source.disableStream;
        this._isRangeSupported = !source.disableRange;
        const headers = new Headers(stream3.headers);
        const url2 = source.url;
        fetch(url2, createFetchOptions(headers, this._withCredentials, this._abortController)).then(response => {
          stream3._responseOrigin = getResponseOrigin(response.url);
          if (!validateResponseStatus(response.status)) {
            throw createResponseError(response.status, url2);
          }
          this._reader = response.body.getReader();
          this._headersCapability.resolve();
          const responseHeaders = response.headers;
          const {
            allowRangeRequests,
            suggestedLength
          } = validateRangeRequestCapabilities({
            responseHeaders,
            isHttp: stream3.isHttp,
            rangeChunkSize: this._rangeChunkSize,
            disableRange: this._disableRange
          });
          this._isRangeSupported = allowRangeRequests;
          this._contentLength = suggestedLength || this._contentLength;
          this._filename = extractFilenameFromHeader(responseHeaders);
          if (!this._isStreamingSupported && this._isRangeSupported) {
            this.cancel(new AbortException("Streaming is disabled."));
          }
        }).catch(this._headersCapability.reject);
        this.onProgress = null;
      }
      get headersReady() {
        return this._headersCapability.promise;
      }
      get filename() {
        return this._filename;
      }
      get contentLength() {
        return this._contentLength;
      }
      get isRangeSupported() {
        return this._isRangeSupported;
      }
      get isStreamingSupported() {
        return this._isStreamingSupported;
      }
      async read() {
        await this._headersCapability.promise;
        const {
          value,
          done
        } = await this._reader.read();
        if (done) {
          return {
            value,
            done
          };
        }
        this._loaded += value.byteLength;
        this.onProgress?.({
          loaded: this._loaded,
          total: this._contentLength
        });
        return {
          value: getArrayBuffer(value),
          done: false
        };
      }
      cancel(reason) {
        this._reader?.cancel(reason);
        this._abortController.abort();
      }
    };
    PDFFetchStreamRangeReader = class {
      constructor(stream3, begin, end) {
        this._stream = stream3;
        this._reader = null;
        this._loaded = 0;
        const source = stream3.source;
        this._withCredentials = source.withCredentials || false;
        this._readCapability = Promise.withResolvers();
        this._isStreamingSupported = !source.disableStream;
        this._abortController = new AbortController();
        const headers = new Headers(stream3.headers);
        headers.append("Range", `bytes=${begin}-${end - 1}`);
        const url2 = source.url;
        fetch(url2, createFetchOptions(headers, this._withCredentials, this._abortController)).then(response => {
          const responseOrigin = getResponseOrigin(response.url);
          if (responseOrigin !== stream3._responseOrigin) {
            throw new Error(`Expected range response-origin "${responseOrigin}" to match "${stream3._responseOrigin}".`);
          }
          if (!validateResponseStatus(response.status)) {
            throw createResponseError(response.status, url2);
          }
          this._readCapability.resolve();
          this._reader = response.body.getReader();
        }).catch(this._readCapability.reject);
        this.onProgress = null;
      }
      get isStreamingSupported() {
        return this._isStreamingSupported;
      }
      async read() {
        await this._readCapability.promise;
        const {
          value,
          done
        } = await this._reader.read();
        if (done) {
          return {
            value,
            done
          };
        }
        this._loaded += value.byteLength;
        this.onProgress?.({
          loaded: this._loaded
        });
        return {
          value: getArrayBuffer(value),
          done: false
        };
      }
      cancel(reason) {
        this._reader?.cancel(reason);
        this._abortController.abort();
      }
    };
    OK_RESPONSE = 200;
    PARTIAL_CONTENT_RESPONSE = 206;
    NetworkManager = class {
      _responseOrigin = null;
      constructor({
        url: url2,
        httpHeaders,
        withCredentials
      }) {
        this.url = url2;
        this.isHttp = /^https?:/i.test(url2);
        this.headers = createHeaders(this.isHttp, httpHeaders);
        this.withCredentials = withCredentials || false;
        this.currXhrId = 0;
        this.pendingRequests = Object.create(null);
      }
      request(args) {
        const xhr = new XMLHttpRequest();
        const xhrId = this.currXhrId++;
        const pendingRequest = this.pendingRequests[xhrId] = {
          xhr
        };
        xhr.open("GET", this.url);
        xhr.withCredentials = this.withCredentials;
        for (const [key, val] of this.headers) {
          xhr.setRequestHeader(key, val);
        }
        if (this.isHttp && "begin" in args && "end" in args) {
          xhr.setRequestHeader("Range", `bytes=${args.begin}-${args.end - 1}`);
          pendingRequest.expectedStatus = PARTIAL_CONTENT_RESPONSE;
        } else {
          pendingRequest.expectedStatus = OK_RESPONSE;
        }
        xhr.responseType = "arraybuffer";
        assert3(args.onError, "Expected `onError` callback to be provided.");
        xhr.onerror = () => {
          args.onError(xhr.status);
        };
        xhr.onreadystatechange = this.onStateChange.bind(this, xhrId);
        xhr.onprogress = this.onProgress.bind(this, xhrId);
        pendingRequest.onHeadersReceived = args.onHeadersReceived;
        pendingRequest.onDone = args.onDone;
        pendingRequest.onError = args.onError;
        pendingRequest.onProgress = args.onProgress;
        xhr.send(null);
        return xhrId;
      }
      onProgress(xhrId, evt) {
        const pendingRequest = this.pendingRequests[xhrId];
        if (!pendingRequest) {
          return;
        }
        pendingRequest.onProgress?.(evt);
      }
      onStateChange(xhrId, evt) {
        const pendingRequest = this.pendingRequests[xhrId];
        if (!pendingRequest) {
          return;
        }
        const xhr = pendingRequest.xhr;
        if (xhr.readyState >= 2 && pendingRequest.onHeadersReceived) {
          pendingRequest.onHeadersReceived();
          delete pendingRequest.onHeadersReceived;
        }
        if (xhr.readyState !== 4) {
          return;
        }
        if (!(xhrId in this.pendingRequests)) {
          return;
        }
        delete this.pendingRequests[xhrId];
        if (xhr.status === 0 && this.isHttp) {
          pendingRequest.onError(xhr.status);
          return;
        }
        const xhrStatus = xhr.status || OK_RESPONSE;
        const ok_response_on_range_request = xhrStatus === OK_RESPONSE && pendingRequest.expectedStatus === PARTIAL_CONTENT_RESPONSE;
        if (!ok_response_on_range_request && xhrStatus !== pendingRequest.expectedStatus) {
          pendingRequest.onError(xhr.status);
          return;
        }
        const chunk = network_getArrayBuffer(xhr);
        if (xhrStatus === PARTIAL_CONTENT_RESPONSE) {
          const rangeHeader = xhr.getResponseHeader("Content-Range");
          const matches = /bytes (\d+)-(\d+)\/(\d+)/.exec(rangeHeader);
          if (matches) {
            pendingRequest.onDone({
              begin: parseInt(matches[1], 10),
              chunk
            });
          } else {
            warn(`Missing or invalid "Content-Range" header.`);
            pendingRequest.onError(0);
          }
        } else if (chunk) {
          pendingRequest.onDone({
            begin: 0,
            chunk
          });
        } else {
          pendingRequest.onError(xhr.status);
        }
      }
      getRequestXhr(xhrId) {
        return this.pendingRequests[xhrId].xhr;
      }
      isPendingRequest(xhrId) {
        return xhrId in this.pendingRequests;
      }
      abortRequest(xhrId) {
        const xhr = this.pendingRequests[xhrId].xhr;
        delete this.pendingRequests[xhrId];
        xhr.abort();
      }
    };
    PDFNetworkStream = class {
      constructor(source) {
        this._source = source;
        this._manager = new NetworkManager(source);
        this._rangeChunkSize = source.rangeChunkSize;
        this._fullRequestReader = null;
        this._rangeRequestReaders = [];
      }
      _onRangeRequestReaderClosed(reader) {
        const i = this._rangeRequestReaders.indexOf(reader);
        if (i >= 0) {
          this._rangeRequestReaders.splice(i, 1);
        }
      }
      getFullReader() {
        assert3(!this._fullRequestReader, "PDFNetworkStream.getFullReader can only be called once.");
        this._fullRequestReader = new PDFNetworkStreamFullRequestReader(this._manager, this._source);
        return this._fullRequestReader;
      }
      getRangeReader(begin, end) {
        const reader = new PDFNetworkStreamRangeRequestReader(this._manager, begin, end);
        reader.onClosed = this._onRangeRequestReaderClosed.bind(this);
        this._rangeRequestReaders.push(reader);
        return reader;
      }
      cancelAllRequests(reason) {
        this._fullRequestReader?.cancel(reason);
        for (const reader of this._rangeRequestReaders.slice(0)) {
          reader.cancel(reason);
        }
      }
    };
    PDFNetworkStreamFullRequestReader = class {
      constructor(manager, source) {
        this._manager = manager;
        this._url = source.url;
        this._fullRequestId = manager.request({
          onHeadersReceived: this._onHeadersReceived.bind(this),
          onDone: this._onDone.bind(this),
          onError: this._onError.bind(this),
          onProgress: this._onProgress.bind(this)
        });
        this._headersCapability = Promise.withResolvers();
        this._disableRange = source.disableRange || false;
        this._contentLength = source.length;
        this._rangeChunkSize = source.rangeChunkSize;
        if (!this._rangeChunkSize && !this._disableRange) {
          this._disableRange = true;
        }
        this._isStreamingSupported = false;
        this._isRangeSupported = false;
        this._cachedChunks = [];
        this._requests = [];
        this._done = false;
        this._storedError = void 0;
        this._filename = null;
        this.onProgress = null;
      }
      _onHeadersReceived() {
        const fullRequestXhrId = this._fullRequestId;
        const fullRequestXhr = this._manager.getRequestXhr(fullRequestXhrId);
        this._manager._responseOrigin = getResponseOrigin(fullRequestXhr.responseURL);
        const rawResponseHeaders = fullRequestXhr.getAllResponseHeaders();
        const responseHeaders = new Headers(rawResponseHeaders ? rawResponseHeaders.trimStart().replace(/[^\S ]+$/, "").split(/[\r\n]+/).map(x => {
          const [key, ...val] = x.split(": ");
          return [key, val.join(": ")];
        }) : []);
        const {
          allowRangeRequests,
          suggestedLength
        } = validateRangeRequestCapabilities({
          responseHeaders,
          isHttp: this._manager.isHttp,
          rangeChunkSize: this._rangeChunkSize,
          disableRange: this._disableRange
        });
        if (allowRangeRequests) {
          this._isRangeSupported = true;
        }
        this._contentLength = suggestedLength || this._contentLength;
        this._filename = extractFilenameFromHeader(responseHeaders);
        if (this._isRangeSupported) {
          this._manager.abortRequest(fullRequestXhrId);
        }
        this._headersCapability.resolve();
      }
      _onDone(data) {
        if (data) {
          if (this._requests.length > 0) {
            const requestCapability = this._requests.shift();
            requestCapability.resolve({
              value: data.chunk,
              done: false
            });
          } else {
            this._cachedChunks.push(data.chunk);
          }
        }
        this._done = true;
        if (this._cachedChunks.length > 0) {
          return;
        }
        for (const requestCapability of this._requests) {
          requestCapability.resolve({
            value: void 0,
            done: true
          });
        }
        this._requests.length = 0;
      }
      _onError(status) {
        this._storedError = createResponseError(status, this._url);
        this._headersCapability.reject(this._storedError);
        for (const requestCapability of this._requests) {
          requestCapability.reject(this._storedError);
        }
        this._requests.length = 0;
        this._cachedChunks.length = 0;
      }
      _onProgress(evt) {
        this.onProgress?.({
          loaded: evt.loaded,
          total: evt.lengthComputable ? evt.total : this._contentLength
        });
      }
      get filename() {
        return this._filename;
      }
      get isRangeSupported() {
        return this._isRangeSupported;
      }
      get isStreamingSupported() {
        return this._isStreamingSupported;
      }
      get contentLength() {
        return this._contentLength;
      }
      get headersReady() {
        return this._headersCapability.promise;
      }
      async read() {
        await this._headersCapability.promise;
        if (this._storedError) {
          throw this._storedError;
        }
        if (this._cachedChunks.length > 0) {
          const chunk = this._cachedChunks.shift();
          return {
            value: chunk,
            done: false
          };
        }
        if (this._done) {
          return {
            value: void 0,
            done: true
          };
        }
        const requestCapability = Promise.withResolvers();
        this._requests.push(requestCapability);
        return requestCapability.promise;
      }
      cancel(reason) {
        this._done = true;
        this._headersCapability.reject(reason);
        for (const requestCapability of this._requests) {
          requestCapability.resolve({
            value: void 0,
            done: true
          });
        }
        this._requests.length = 0;
        if (this._manager.isPendingRequest(this._fullRequestId)) {
          this._manager.abortRequest(this._fullRequestId);
        }
        this._fullRequestReader = null;
      }
    };
    PDFNetworkStreamRangeRequestReader = class {
      constructor(manager, begin, end) {
        this._manager = manager;
        this._url = manager.url;
        this._requestId = manager.request({
          begin,
          end,
          onHeadersReceived: this._onHeadersReceived.bind(this),
          onDone: this._onDone.bind(this),
          onError: this._onError.bind(this),
          onProgress: this._onProgress.bind(this)
        });
        this._requests = [];
        this._queuedChunk = null;
        this._done = false;
        this._storedError = void 0;
        this.onProgress = null;
        this.onClosed = null;
      }
      _onHeadersReceived() {
        const responseOrigin = getResponseOrigin(this._manager.getRequestXhr(this._requestId)?.responseURL);
        if (responseOrigin !== this._manager._responseOrigin) {
          this._storedError = new Error(`Expected range response-origin "${responseOrigin}" to match "${this._manager._responseOrigin}".`);
          this._onError(0);
        }
      }
      _close() {
        this.onClosed?.(this);
      }
      _onDone(data) {
        const chunk = data.chunk;
        if (this._requests.length > 0) {
          const requestCapability = this._requests.shift();
          requestCapability.resolve({
            value: chunk,
            done: false
          });
        } else {
          this._queuedChunk = chunk;
        }
        this._done = true;
        for (const requestCapability of this._requests) {
          requestCapability.resolve({
            value: void 0,
            done: true
          });
        }
        this._requests.length = 0;
        this._close();
      }
      _onError(status) {
        this._storedError ??= createResponseError(status, this._url);
        for (const requestCapability of this._requests) {
          requestCapability.reject(this._storedError);
        }
        this._requests.length = 0;
        this._queuedChunk = null;
      }
      _onProgress(evt) {
        if (!this.isStreamingSupported) {
          this.onProgress?.({
            loaded: evt.loaded
          });
        }
      }
      get isStreamingSupported() {
        return false;
      }
      async read() {
        if (this._storedError) {
          throw this._storedError;
        }
        if (this._queuedChunk !== null) {
          const chunk = this._queuedChunk;
          this._queuedChunk = null;
          return {
            value: chunk,
            done: false
          };
        }
        if (this._done) {
          return {
            value: void 0,
            done: true
          };
        }
        const requestCapability = Promise.withResolvers();
        this._requests.push(requestCapability);
        return requestCapability.promise;
      }
      cancel(reason) {
        this._done = true;
        for (const requestCapability of this._requests) {
          requestCapability.resolve({
            value: void 0,
            done: true
          });
        }
        this._requests.length = 0;
        if (this._manager.isPendingRequest(this._requestId)) {
          this._manager.abortRequest(this._requestId);
        }
        this._close();
      }
    };
    urlRegex = /^[a-z][a-z0-9\-+.]+:/i;
    PDFNodeStream = class {
      constructor(source) {
        this.source = source;
        this.url = parseUrlOrPath(source.url);
        assert3(this.url.protocol === "file:", "PDFNodeStream only supports file:// URLs.");
        this._fullRequestReader = null;
        this._rangeRequestReaders = [];
      }
      get _progressiveDataLength() {
        return this._fullRequestReader?._loaded ?? 0;
      }
      getFullReader() {
        assert3(!this._fullRequestReader, "PDFNodeStream.getFullReader can only be called once.");
        this._fullRequestReader = new PDFNodeStreamFsFullReader(this);
        return this._fullRequestReader;
      }
      getRangeReader(start, end) {
        if (end <= this._progressiveDataLength) {
          return null;
        }
        const rangeReader = new PDFNodeStreamFsRangeReader(this, start, end);
        this._rangeRequestReaders.push(rangeReader);
        return rangeReader;
      }
      cancelAllRequests(reason) {
        this._fullRequestReader?.cancel(reason);
        for (const reader of this._rangeRequestReaders.slice(0)) {
          reader.cancel(reason);
        }
      }
    };
    PDFNodeStreamFsFullReader = class {
      constructor(stream3) {
        this._url = stream3.url;
        this._done = false;
        this._storedError = null;
        this.onProgress = null;
        const source = stream3.source;
        this._contentLength = source.length;
        this._loaded = 0;
        this._filename = null;
        this._disableRange = source.disableRange || false;
        this._rangeChunkSize = source.rangeChunkSize;
        if (!this._rangeChunkSize && !this._disableRange) {
          this._disableRange = true;
        }
        this._isStreamingSupported = !source.disableStream;
        this._isRangeSupported = !source.disableRange;
        this._readableStream = null;
        this._readCapability = Promise.withResolvers();
        this._headersCapability = Promise.withResolvers();
        const fs30 = process.getBuiltinModule("fs");
        fs30.promises.lstat(this._url).then(stat25 => {
          this._contentLength = stat25.size;
          this._setReadableStream(fs30.createReadStream(this._url));
          this._headersCapability.resolve();
        }, error3 => {
          if (error3.code === "ENOENT") {
            error3 = createResponseError(0, this._url.href);
          }
          this._storedError = error3;
          this._headersCapability.reject(error3);
        });
      }
      get headersReady() {
        return this._headersCapability.promise;
      }
      get filename() {
        return this._filename;
      }
      get contentLength() {
        return this._contentLength;
      }
      get isRangeSupported() {
        return this._isRangeSupported;
      }
      get isStreamingSupported() {
        return this._isStreamingSupported;
      }
      async read() {
        await this._readCapability.promise;
        if (this._done) {
          return {
            value: void 0,
            done: true
          };
        }
        if (this._storedError) {
          throw this._storedError;
        }
        const chunk = this._readableStream.read();
        if (chunk === null) {
          this._readCapability = Promise.withResolvers();
          return this.read();
        }
        this._loaded += chunk.length;
        this.onProgress?.({
          loaded: this._loaded,
          total: this._contentLength
        });
        const buffer = new Uint8Array(chunk).buffer;
        return {
          value: buffer,
          done: false
        };
      }
      cancel(reason) {
        if (!this._readableStream) {
          this._error(reason);
          return;
        }
        this._readableStream.destroy(reason);
      }
      _error(reason) {
        this._storedError = reason;
        this._readCapability.resolve();
      }
      _setReadableStream(readableStream2) {
        this._readableStream = readableStream2;
        readableStream2.on("readable", () => {
          this._readCapability.resolve();
        });
        readableStream2.on("end", () => {
          readableStream2.destroy();
          this._done = true;
          this._readCapability.resolve();
        });
        readableStream2.on("error", reason => {
          this._error(reason);
        });
        if (!this._isStreamingSupported && this._isRangeSupported) {
          this._error(new AbortException("streaming is disabled"));
        }
        if (this._storedError) {
          this._readableStream.destroy(this._storedError);
        }
      }
    };
    PDFNodeStreamFsRangeReader = class {
      constructor(stream3, start, end) {
        this._url = stream3.url;
        this._done = false;
        this._storedError = null;
        this.onProgress = null;
        this._loaded = 0;
        this._readableStream = null;
        this._readCapability = Promise.withResolvers();
        const source = stream3.source;
        this._isStreamingSupported = !source.disableStream;
        const fs30 = process.getBuiltinModule("fs");
        this._setReadableStream(fs30.createReadStream(this._url, {
          start,
          end: end - 1
        }));
      }
      get isStreamingSupported() {
        return this._isStreamingSupported;
      }
      async read() {
        await this._readCapability.promise;
        if (this._done) {
          return {
            value: void 0,
            done: true
          };
        }
        if (this._storedError) {
          throw this._storedError;
        }
        const chunk = this._readableStream.read();
        if (chunk === null) {
          this._readCapability = Promise.withResolvers();
          return this.read();
        }
        this._loaded += chunk.length;
        this.onProgress?.({
          loaded: this._loaded
        });
        const buffer = new Uint8Array(chunk).buffer;
        return {
          value: buffer,
          done: false
        };
      }
      cancel(reason) {
        if (!this._readableStream) {
          this._error(reason);
          return;
        }
        this._readableStream.destroy(reason);
      }
      _error(reason) {
        this._storedError = reason;
        this._readCapability.resolve();
      }
      _setReadableStream(readableStream2) {
        this._readableStream = readableStream2;
        readableStream2.on("readable", () => {
          this._readCapability.resolve();
        });
        readableStream2.on("end", () => {
          readableStream2.destroy();
          this._done = true;
          this._readCapability.resolve();
        });
        readableStream2.on("error", reason => {
          this._error(reason);
        });
        if (this._storedError) {
          this._readableStream.destroy(this._storedError);
        }
      }
    };
    INITIAL_DATA = Symbol("INITIAL_DATA");
    PDFObjects = class {
      #objs = Object.create(null);
      #ensureObj(objId) {
        return this.#objs[objId] ||= {
          ...Promise.withResolvers(),
          data: INITIAL_DATA
        };
      }
      get(objId, callback = null) {
        if (callback) {
          const obj2 = this.#ensureObj(objId);
          obj2.promise.then(() => callback(obj2.data));
          return null;
        }
        const obj = this.#objs[objId];
        if (!obj || obj.data === INITIAL_DATA) {
          throw new Error(`Requesting object that isn't resolved yet ${objId}.`);
        }
        return obj.data;
      }
      has(objId) {
        const obj = this.#objs[objId];
        return !!obj && obj.data !== INITIAL_DATA;
      }
      delete(objId) {
        const obj = this.#objs[objId];
        if (!obj || obj.data === INITIAL_DATA) {
          return false;
        }
        delete this.#objs[objId];
        return true;
      }
      resolve(objId, data = null) {
        const obj = this.#ensureObj(objId);
        obj.data = data;
        obj.resolve();
      }
      clear() {
        for (const objId in this.#objs) {
          const {
            data
          } = this.#objs[objId];
          data?.bitmap?.close();
        }
        this.#objs = Object.create(null);
      }
      *[Symbol.iterator]() {
        for (const objId in this.#objs) {
          const {
            data
          } = this.#objs[objId];
          if (data === INITIAL_DATA) {
            continue;
          }
          yield [objId, data];
        }
      }
    };
    MAX_TEXT_DIVS_TO_RENDER = 1e5;
    DEFAULT_FONT_SIZE = 30;