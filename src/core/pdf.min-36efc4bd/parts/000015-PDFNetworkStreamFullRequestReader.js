class PDFNetworkStreamFullRequestReader {
  constructor(t, e) {
    this._manager = t;
    this._url = e.url;
    this._fullRequestId = t.request({
      onHeadersReceived: this._onHeadersReceived.bind(this),
      onDone: this._onDone.bind(this),
      onError: this._onError.bind(this),
      onProgress: this._onProgress.bind(this)
    });
    this._headersCapability = Promise.withResolvers();
    this._disableRange = e.disableRange || !1;
    this._contentLength = e.length;
    this._rangeChunkSize = e.rangeChunkSize;
    this._rangeChunkSize || this._disableRange || (this._disableRange = !0);
    this._isStreamingSupported = !1;
    this._isRangeSupported = !1;
    this._cachedChunks = [];
    this._requests = [];
    this._done = !1;
    this._storedError = void 0;
    this._filename = null;
    this.onProgress = null;
  }
  _onHeadersReceived() {
    const t = this._fullRequestId,
      e = this._manager.getRequestXhr(t);
    this._manager._responseOrigin = getResponseOrigin(e.responseURL);
    const i = e.getAllResponseHeaders(),
      s = new Headers(i ? i.trimStart().replace(/[^\S ]+$/, "").split(/[\r\n]+/).map(t => {
        const [e, ...i] = t.split(": ");
        return [e, i.join(": ")];
      }) : []),
      {
        allowRangeRequests: n,
        suggestedLength: r
      } = validateRangeRequestCapabilities({
        responseHeaders: s,
        isHttp: this._manager.isHttp,
        rangeChunkSize: this._rangeChunkSize,
        disableRange: this._disableRange
      });
    n && (this._isRangeSupported = !0);
    this._contentLength = r || this._contentLength;
    this._filename = extractFilenameFromHeader(s);
    this._isRangeSupported && this._manager.abortRequest(t);
    this._headersCapability.resolve();
  }
  _onDone(t) {
    if (t) if (this._requests.length > 0) {
      this._requests.shift().resolve({
        value: t.chunk,
        done: !1
      });
    } else this._cachedChunks.push(t.chunk);
    this._done = !0;
    if (!(this._cachedChunks.length > 0)) {
      for (const t of this._requests) t.resolve({
        value: void 0,
        done: !0
      });
      this._requests.length = 0;
    }
  }
  _onError(t) {
    this._storedError = createResponseError(t, this._url);
    this._headersCapability.reject(this._storedError);
    for (const t of this._requests) t.reject(this._storedError);
    this._requests.length = 0;
    this._cachedChunks.length = 0;
  }
  _onProgress(t) {
    this.onProgress?.({
      loaded: t.loaded,
      total: t.lengthComputable ? t.total : this._contentLength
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
    if (this._storedError) throw this._storedError;
    if (this._cachedChunks.length > 0) {
      return {
        value: this._cachedChunks.shift(),
        done: !1
      };
    }
    if (this._done) return {
      value: void 0,
      done: !0
    };
    const t = Promise.withResolvers();
    this._requests.push(t);
    return t.promise;
  }
  cancel(t) {
    this._done = !0;
    this._headersCapability.reject(t);
    for (const t of this._requests) t.resolve({
      value: void 0,
      done: !0
    });
    this._requests.length = 0;
    this._manager.isPendingRequest(this._fullRequestId) && this._manager.abortRequest(this._fullRequestId);
    this._fullRequestReader = null;
  }
}
class PDFNetworkStreamRangeRequestReader {
  constructor(t, e, i) {
    this._manager = t;
    this._url = t.url;
    this._requestId = t.request({
      begin: e,
      end: i,
      onHeadersReceived: this._onHeadersReceived.bind(this),
      onDone: this._onDone.bind(this),
      onError: this._onError.bind(this),
      onProgress: this._onProgress.bind(this)
    });
    this._requests = [];
    this._queuedChunk = null;
    this._done = !1;
    this._storedError = void 0;
    this.onProgress = null;
    this.onClosed = null;
  }
  _onHeadersReceived() {
    const t = getResponseOrigin(this._manager.getRequestXhr(this._requestId)?.responseURL);
    if (t !== this._manager._responseOrigin) {
      this._storedError = new Error(`Expected range response-origin "${t}" to match "${this._manager._responseOrigin}".`);
      this._onError(0);
    }
  }
  _close() {
    this.onClosed?.(this);
  }
  _onDone(t) {
    const e = t.chunk;
    if (this._requests.length > 0) {
      this._requests.shift().resolve({
        value: e,
        done: !1
      });
    } else this._queuedChunk = e;
    this._done = !0;
    for (const t of this._requests) t.resolve({
      value: void 0,
      done: !0
    });
    this._requests.length = 0;
    this._close();
  }
  _onError(t) {
    this._storedError ??= createResponseError(t, this._url);
    for (const t of this._requests) t.reject(this._storedError);
    this._requests.length = 0;
    this._queuedChunk = null;
  }
  _onProgress(t) {
    this.isStreamingSupported || this.onProgress?.({
      loaded: t.loaded
    });
  }
  get isStreamingSupported() {
    return !1;
  }
  async read() {
    if (this._storedError) throw this._storedError;
    if (null !== this._queuedChunk) {
      const t = this._queuedChunk;
      this._queuedChunk = null;
      return {
        value: t,
        done: !1
      };
    }
    if (this._done) return {
      value: void 0,
      done: !0
    };
    const t = Promise.withResolvers();
    this._requests.push(t);
    return t.promise;
  }
  cancel(t) {
    this._done = !0;
    for (const t of this._requests) t.resolve({
      value: void 0,
      done: !0
    });
    this._requests.length = 0;
    this._manager.isPendingRequest(this._requestId) && this._manager.abortRequest(this._requestId);
    this._close();
  }
}
const Pt = /^[a-z][a-z0-9\-+.]+:/i;
class PDFNodeStream {
  constructor(t) {
    this.source = t;
    this.url = function parseUrlOrPath(t) {
      if (Pt.test(t)) return new URL(t);
      const e = process.getBuiltinModule("url");
      return new URL(e.pathToFileURL(t));
    }(t.url);
    assert("file:" === this.url.protocol, "PDFNodeStream only supports file:// URLs.");
    this._fullRequestReader = null;
    this._rangeRequestReaders = [];
  }
  get _progressiveDataLength() {
    return this._fullRequestReader?._loaded ?? 0;
  }
  getFullReader() {
    assert(!this._fullRequestReader, "PDFNodeStream.getFullReader can only be called once.");
    this._fullRequestReader = new PDFNodeStreamFsFullReader(this);
    return this._fullRequestReader;
  }
  getRangeReader(t, e) {
    if (e <= this._progressiveDataLength) return null;
    const i = new PDFNodeStreamFsRangeReader(this, t, e);
    this._rangeRequestReaders.push(i);
    return i;
  }
  cancelAllRequests(t) {
    this._fullRequestReader?.cancel(t);
    for (const e of this._rangeRequestReaders.slice(0)) e.cancel(t);
  }
}
class PDFNodeStreamFsFullReader {
  constructor(t) {
    this._url = t.url;
    this._done = !1;
    this._storedError = null;
    this.onProgress = null;
    const e = t.source;
    this._contentLength = e.length;
    this._loaded = 0;
    this._filename = null;
    this._disableRange = e.disableRange || !1;
    this._rangeChunkSize = e.rangeChunkSize;
    this._rangeChunkSize || this._disableRange || (this._disableRange = !0);
    this._isStreamingSupported = !e.disableStream;
    this._isRangeSupported = !e.disableRange;
    this._readableStream = null;
    this._readCapability = Promise.withResolvers();
    this._headersCapability = Promise.withResolvers();
    const i = process.getBuiltinModule("fs");
    i.promises.lstat(this._url).then(t => {
      this._contentLength = t.size;
      this._setReadableStream(i.createReadStream(this._url));
      this._headersCapability.resolve();
    }, t => {
      "ENOENT" === t.code && (t = createResponseError(0, this._url.href));
      this._storedError = t;
      this._headersCapability.reject(t);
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
    if (this._done) return {
      value: void 0,
      done: !0
    };
    if (this._storedError) throw this._storedError;
    const t = this._readableStream.read();
    if (null === t) {
      this._readCapability = Promise.withResolvers();
      return this.read();
    }
    this._loaded += t.length;
    this.onProgress?.({
      loaded: this._loaded,
      total: this._contentLength
    });
    return {
      value: new Uint8Array(t).buffer,
      done: !1
    };
  }
  cancel(t) {
    this._readableStream ? this._readableStream.destroy(t) : this._error(t);
  }
  _error(t) {
    this._storedError = t;
    this._readCapability.resolve();
  }
  _setReadableStream(t) {
    this._readableStream = t;
    t.on("readable", () => {
      this._readCapability.resolve();
    });
    t.on("end", () => {
      t.destroy();
      this._done = !0;
      this._readCapability.resolve();
    });
    t.on("error", t => {
      this._error(t);
    });
    !this._isStreamingSupported && this._isRangeSupported && this._error(new AbortException("streaming is disabled"));
    this._storedError && this._readableStream.destroy(this._storedError);
  }
}
class PDFNodeStreamFsRangeReader {
  constructor(t, e, i) {
    this._url = t.url;
    this._done = !1;
    this._storedError = null;
    this.onProgress = null;
    this._loaded = 0;
    this._readableStream = null;
    this._readCapability = Promise.withResolvers();
    const s = t.source;
    this._isStreamingSupported = !s.disableStream;
    const n = process.getBuiltinModule("fs");
    this._setReadableStream(n.createReadStream(this._url, {
      start: e,
      end: i - 1
    }));
  }
  get isStreamingSupported() {
    return this._isStreamingSupported;
  }
  async read() {
    await this._readCapability.promise;
    if (this._done) return {
      value: void 0,
      done: !0
    };
    if (this._storedError) throw this._storedError;
    const t = this._readableStream.read();
    if (null === t) {
      this._readCapability = Promise.withResolvers();
      return this.read();
    }
    this._loaded += t.length;
    this.onProgress?.({
      loaded: this._loaded
    });
    return {
      value: new Uint8Array(t).buffer,
      done: !1
    };
  }
  cancel(t) {
    this._readableStream ? this._readableStream.destroy(t) : this._error(t);
  }
  _error(t) {
    this._storedError = t;
    this._readCapability.resolve();
  }
  _setReadableStream(t) {
    this._readableStream = t;
    t.on("readable", () => {
      this._readCapability.resolve();
    });
    t.on("end", () => {
      t.destroy();
      this._done = !0;
      this._readCapability.resolve();
    });
    t.on("error", t => {
      this._error(t);
    });
    this._storedError && this._readableStream.destroy(this._storedError);
  }
}
const It = Symbol("INITIAL_DATA");
class PDFObjects {
  #js = Object.create(null);
  #qs(t) {
    return this.#js[t] ||= {
      ...Promise.withResolvers(),
      data: It
    };
  }
  get(t, e = null) {
    if (e) {
      const i = this.#qs(t);
      i.promise.then(() => e(i.data));
      return null;
    }
    const i = this.#js[t];
    if (!i || i.data === It) throw new Error(`Requesting object that isn't resolved yet ${t}.`);
    return i.data;
  }
  has(t) {
    const e = this.#js[t];
    return !!e && e.data !== It;
  }
  delete(t) {
    const e = this.#js[t];
    if (!e || e.data === It) return !1;
    delete this.#js[t];
    return !0;
  }
  resolve(t, e = null) {
    const i = this.#qs(t);
    i.data = e;
    i.resolve();
  }
  clear() {
    for (const t in this.#js) {
      const {
        data: e
      } = this.#js[t];
      e?.bitmap?.close();
    }
    this.#js = Object.create(null);
  }
  *[Symbol.iterator]() {
    for (const t in this.#js) {
      const {
        data: e
      } = this.#js[t];
      e !== It && (yield [t, e]);
    }
  }
}
class TextLayer {
  #Xs = Promise.withResolvers();
  #vt = null;
  #Ks = !1;
  #Ys = !!globalThis.FontInspector?.enabled;
  #Qs = null;
  #Js = null;
  #Zs = 0;
  #tn = 0;
  #en = null;
  #in = null;
  #sn = 0;
  #nn = 0;
  #rn = Object.create(null);
  #an = [];
  #on = null;
  #ln = [];
  #hn = new WeakMap();
  #dn = null;
  static #cn = new Map();
  static #un = new Map();
  static #pn = new WeakMap();
  static #gn = null;
  static #mn = new Set();
  constructor({
    textContentSource: t,
    container: e,
    viewport: i
  }) {
    if (t instanceof ReadableStream) this.#on = t;else {
      if ("object" != typeof t) throw new Error('No "textContentSource" parameter specified.');
      this.#on = new ReadableStream({
        start(e) {
          e.enqueue(t);
          e.close();
        }
      });
    }
    this.#vt = this.#in = e;
    this.#nn = i.scale * OutputScale.pixelRatio;
    this.#sn = i.rotation;
    this.#Js = {
      div: null,
      properties: null,
      ctx: null
    };
    const {
      pageWidth: s,
      pageHeight: n,
      pageX: r,
      pageY: a
    } = i.rawDims;
    this.#dn = [1, 0, 0, -1, -r, a + n];
    this.#tn = s;
    this.#Zs = n;
    TextLayer.#fn();
    setLayerDimensions(e, i);
    this.#Xs.promise.finally(() => {
      TextLayer.#mn.delete(this);
      this.#Js = null;
      this.#rn = null;
    }).catch(() => {});
  }
  static get fontFamilyMap() {
    const {
      isWindows: t,
      isFirefox: e
    } = util_FeatureTest.platform;
    return shadow(this, "fontFamilyMap", new Map([["sans-serif", (t && e ? "Calibri, " : "") + "sans-serif"], ["monospace", (t && e ? "Lucida Console, " : "") + "monospace"]]));
  }
  render() {
    const pump = () => {
      this.#en.read().then(({
        value: t,
        done: e
      }) => {
        if (e) this.#Xs.resolve();else {
          this.#Qs ??= t.lang;
          Object.assign(this.#rn, t.styles);
          this.#bn(t.items);
          pump();
        }
      }, this.#Xs.reject);
    };
    this.#en = this.#on.getReader();
    TextLayer.#mn.add(this);
    pump();
    return this.#Xs.promise;
  }
  update({
    viewport: t,
    onBefore: e = null
  }) {
    const i = t.scale * OutputScale.pixelRatio,
      s = t.rotation;
    if (s !== this.#sn) {
      e?.();
      this.#sn = s;
      setLayerDimensions(this.#in, {
        rotation: s
      });
    }
    if (i !== this.#nn) {
      e?.();
      this.#nn = i;
      const t = {
        div: null,
        properties: null,
        ctx: TextLayer.#wn(this.#Qs)
      };
      for (const e of this.#ln) {
        t.properties = this.#hn.get(e);
        t.div = e;
        this.#yn(t);
      }
    }
  }
  cancel() {
    const t = new AbortException("TextLayer task cancelled.");
    this.#en?.cancel(t).catch(() => {});
    this.#en = null;
    this.#Xs.reject(t);
  }
  get textDivs() {
    return this.#ln;
  }
  get textContentItemsStr() {
    return this.#an;
  }
  #bn(t) {
    if (this.#Ks) return;
    this.#Js.ctx ??= TextLayer.#wn(this.#Qs);
    const e = this.#ln,
      i = this.#an;
    for (const s of t) {
      if (e.length > 1e5) {
        warn("Ignoring additional textDivs for performance reasons.");
        this.#Ks = !0;
        return;
      }
      if (void 0 !== s.str) {
        i.push(s.str);
        this.#An(s);
      } else if ("beginMarkedContentProps" === s.type || "beginMarkedContent" === s.type) {
        const t = this.#vt;
        this.#vt = document.createElement("span");
        this.#vt.classList.add("markedContent");
        s.id && this.#vt.setAttribute("id", `${s.id}`);
        t.append(this.#vt);
      } else "endMarkedContent" === s.type && (this.#vt = this.#vt.parentNode);
    }
  }
  #An(t) {
    const e = document.createElement("span"),
      i = {
        angle: 0,
        canvasWidth: 0,
        hasText: "" !== t.str,
        hasEOL: t.hasEOL,
        fontSize: 0
      };
    this.#ln.push(e);
    const s = Util.transform(this.#dn, t.transform);
    let n = Math.atan2(s[1], s[0]);
    const r = this.#rn[t.fontName];
    r.vertical && (n += Math.PI / 2);
    let a = this.#Ys && r.fontSubstitution || r.fontFamily;
    a = TextLayer.fontFamilyMap.get(a) || a;
    const o = Math.hypot(s[2], s[3]),
      l = o * TextLayer.#vn(a, r, this.#Qs);
    let h, d;
    if (0 === n) {
      h = s[4];
      d = s[5] - l;
    } else {
      h = s[4] + l * Math.sin(n);
      d = s[5] - l * Math.cos(n);
    }
    const c = "calc(var(--total-scale-factor) *",
      u = e.style;
    if (this.#vt === this.#in) {
      u.left = `${(100 * h / this.#tn).toFixed(2)}%`;
      u.top = `${(100 * d / this.#Zs).toFixed(2)}%`;
    } else {
      u.left = `${c}${h.toFixed(2)}px)`;
      u.top = `${c}${d.toFixed(2)}px)`;
    }
    u.fontSize = `${c}${(TextLayer.#gn * o).toFixed(2)}px)`;
    u.fontFamily = a;
    i.fontSize = o;
    e.setAttribute("role", "presentation");
    e.textContent = t.str;
    e.dir = t.dir;
    this.#Ys && (e.dataset.fontName = r.fontSubstitutionLoadedName || t.fontName);
    0 !== n && (i.angle = n * (180 / Math.PI));
    let p = !1;
    if (t.str.length > 1) p = !0;else if (" " !== t.str && t.transform[0] !== t.transform[3]) {
      const e = Math.abs(t.transform[0]),
        i = Math.abs(t.transform[3]);
      e !== i && Math.max(e, i) / Math.min(e, i) > 1.5 && (p = !0);
    }
    p && (i.canvasWidth = r.vertical ? t.height : t.width);
    this.#hn.set(e, i);
    this.#Js.div = e;
    this.#Js.properties = i;
    this.#yn(this.#Js);
    i.hasText && this.#vt.append(e);
    if (i.hasEOL) {
      const t = document.createElement("br");
      t.setAttribute("role", "presentation");
      this.#vt.append(t);
    }
  }
  #yn(t) {
    const {
        div: e,
        properties: i,
        ctx: s
      } = t,
      {
        style: n
      } = e;
    let r = "";
    TextLayer.#gn > 1 && (r = `scale(${1 / TextLayer.#gn})`);
    if (0 !== i.canvasWidth && i.hasText) {
      const {
          fontFamily: t
        } = n,
        {
          canvasWidth: a,
          fontSize: o
        } = i;
      TextLayer.#xn(s, o * this.#nn, t);
      const {
        width: l
      } = s.measureText(e.textContent);
      l > 0 && (r = `scaleX(${a * this.#nn / l}) ${r}`);
    }
    0 !== i.angle && (r = `rotate(${i.angle}deg) ${r}`);
    r.length > 0 && (n.transform = r);
  }
  static cleanup() {
    if (!(this.#mn.size > 0)) {
      this.#cn.clear();
      for (const {
        canvas: t
      } of this.#un.values()) t.remove();
      this.#un.clear();
    }
  }
  static #wn(t = null) {
    let e = this.#un.get(t ||= "");
    if (!e) {
      const i = document.createElement("canvas");
      i.className = "hiddenCanvasElement";
      i.lang = t;
      document.body.append(i);
      e = i.getContext("2d", {
        alpha: !1,
        willReadFrequently: !0
      });
      this.#un.set(t, e);
      this.#pn.set(e, {
        size: 0,
        family: ""
      });
    }
    return e;
  }
  static #xn(t, e, i) {
    const s = this.#pn.get(t);
    if (e !== s.size || i !== s.family) {
      t.font = `${e}px ${i}`;
      s.size = e;
      s.family = i;
    }
  }
  static #fn() {
    if (null !== this.#gn) return;
    const t = document.createElement("div");
    t.style.opacity = 0;
    t.style.lineHeight = 1;
    t.style.fontSize = "1px";
    t.style.position = "absolute";
    t.textContent = "X";
    document.body.append(t);
    this.#gn = t.getBoundingClientRect().height;
    t.remove();
  }
  static #vn(t, e, i) {
    const s = this.#cn.get(t);
    if (s) return s;
    const n = this.#wn(i);
    n.canvas.width = n.canvas.height = 30;
    this.#xn(n, 30, t);
    const r = n.measureText(""),
      a = r.fontBoundingBoxAscent,
      o = Math.abs(r.fontBoundingBoxDescent);
    n.canvas.width = n.canvas.height = 0;
    let l = .8;
    if (a) l = a / (a + o);else {
      util_FeatureTest.platform.isFirefox && warn("Enable the `dom.textMetrics.fontBoundingBox.enabled` preference in `about:config` to improve TextLayer rendering.");
      e.ascent ? l = e.ascent : e.descent && (l = 1 + e.descent);
    }
    this.#cn.set(t, l);
    return l;
  }
}
function getDocument(e = {}) {
  "string" == typeof e || e instanceof URL ? e = {
    url: e
  } : (e instanceof ArrayBuffer || ArrayBuffer.isView(e)) && (e = {
    data: e
  });
  const i = new PDFDocumentLoadingTask(),
    {
      docId: s
    } = i,
    n = e.url ? function getUrlProp(e) {
      if (e instanceof URL) return e.href;
      if ("string" == typeof e) {
        if (t) return e;
        const i = URL.parse(e, window.location);
        if (i) return i.href;
      }
      throw new Error("Invalid PDF url data: either string or URL-object is expected in the url property.");
    }(e.url) : null,
    r = e.data ? function getDataProp(e) {
      if (t && "undefined" != typeof Buffer && e instanceof Buffer) throw new Error("Please provide binary data as `Uint8Array`, rather than `Buffer`.");
      if (e instanceof Uint8Array && e.byteLength === e.buffer.byteLength) return e;
      if ("string" == typeof e) return stringToBytes(e);
      if (e instanceof ArrayBuffer || ArrayBuffer.isView(e) || "object" == typeof e && !isNaN(e?.length)) return new Uint8Array(e);
      throw new Error("Invalid PDF binary data: either TypedArray, string, or array-like object is expected in the data property.");
    }(e.data) : null,
    a = e.httpHeaders || null,
    o = !0 === e.withCredentials,
    l = e.password ?? null,
    h = e.range instanceof PDFDataRangeTransport ? e.range : null,
    d = Number.isInteger(e.rangeChunkSize) && e.rangeChunkSize > 0 ? e.rangeChunkSize : 65536;
  let c = e.worker instanceof PDFWorker ? e.worker : null;
  const u = e.verbosity,
    p = "string" != typeof e.docBaseUrl || isDataScheme(e.docBaseUrl) ? null : e.docBaseUrl,
    g = getFactoryUrlProp(e.cMapUrl),
    m = !1 !== e.cMapPacked,
    f = e.CMapReaderFactory || (t ? NodeCMapReaderFactory : DOMCMapReaderFactory),
    b = getFactoryUrlProp(e.iccUrl),
    w = getFactoryUrlProp(e.standardFontDataUrl),
    y = e.StandardFontDataFactory || (t ? NodeStandardFontDataFactory : DOMStandardFontDataFactory),
    A = getFactoryUrlProp(e.wasmUrl),
    v = e.WasmFactory || (t ? NodeWasmFactory : DOMWasmFactory),
    x = !0 !== e.stopAtErrors,
    E = Number.isInteger(e.maxImageSize) && e.maxImageSize > -1 ? e.maxImageSize : -1,
    C = !1 !== e.isEvalSupported,
    _ = "boolean" == typeof e.isOffscreenCanvasSupported ? e.isOffscreenCanvasSupported : !t,
    S = "boolean" == typeof e.isImageDecoderSupported ? e.isImageDecoderSupported : !t && (util_FeatureTest.platform.isFirefox || !globalThis.chrome),
    T = Number.isInteger(e.canvasMaxAreaInBytes) ? e.canvasMaxAreaInBytes : -1,
    D = "boolean" == typeof e.disableFontFace ? e.disableFontFace : t,
    M = !0 === e.fontExtraProperties,
    k = !0 === e.enableXfa,
    P = e.ownerDocument || globalThis.document,
    I = !0 === e.disableRange,
    F = !0 === e.disableStream,
    R = !0 === e.disableAutoFetch,
    L = !0 === e.pdfBug,
    B = e.CanvasFactory || (t ? NodeCanvasFactory : DOMCanvasFactory),
    O = e.FilterFactory || (t ? NodeFilterFactory : DOMFilterFactory),
    N = !0 === e.enableHWA,
    U = !1 !== e.useWasm,
    H = h ? h.length : e.length ?? NaN,
    z = "boolean" == typeof e.useSystemFonts ? e.useSystemFonts : !t && !D,
    G = "boolean" == typeof e.useWorkerFetch ? e.useWorkerFetch : !!(f === DOMCMapReaderFactory && y === DOMStandardFontDataFactory && v === DOMWasmFactory && g && w && A && isValidFetchUrl(g, document.baseURI) && isValidFetchUrl(w, document.baseURI) && isValidFetchUrl(A, document.baseURI));
  setVerbosityLevel(u);
  const W = {
    canvasFactory: new B({
      ownerDocument: P,
      enableHWA: N
    }),
    filterFactory: new O({
      docId: s,
      ownerDocument: P
    }),
    cMapReaderFactory: G ? null : new f({
      baseUrl: g,
      isCompressed: m
    }),
    standardFontDataFactory: G ? null : new y({
      baseUrl: w
    }),
    wasmFactory: G ? null : new v({
      baseUrl: A
    })
  };
  if (!c) {
    c = PDFWorker.create({
      verbosity: u,
      port: GlobalWorkerOptions.workerPort
    });
    i._worker = c;
  }
  const V = {
      docId: s,
      apiVersion: "5.4.296",
      data: r,
      password: l,
      disableAutoFetch: R,
      rangeChunkSize: d,
      length: H,
      docBaseUrl: p,
      enableXfa: k,
      evaluatorOptions: {
        maxImageSize: E,
        disableFontFace: D,
        ignoreErrors: x,
        isEvalSupported: C,
        isOffscreenCanvasSupported: _,
        isImageDecoderSupported: S,
        canvasMaxAreaInBytes: T,
        fontExtraProperties: M,
        useSystemFonts: z,
        useWasm: U,
        useWorkerFetch: G,
        cMapUrl: g,
        iccUrl: b,
        standardFontDataUrl: w,
        wasmUrl: A
      }
    },
    $ = {
      ownerDocument: P,
      pdfBug: L,
      styleElement: null,
      loadingParams: {
        disableAutoFetch: R,
        enableXfa: k
      }
    };
  c.promise.then(function () {
    if (i.destroyed) throw new Error("Loading aborted");
    if (c.destroyed) throw new Error("Worker was destroyed");
    const e = c.messageHandler.sendWithPromise("GetDocRequest", V, r ? [r.buffer] : null);
    let l;
    if (h) l = new PDFDataTransportStream(h, {
      disableRange: I,
      disableStream: F
    });else if (!r) {
      if (!n) throw new Error("getDocument - no `url` parameter provided.");
      const e = isValidFetchUrl(n) ? PDFFetchStream : t ? PDFNodeStream : PDFNetworkStream;
      l = new e({
        url: n,
        length: H,
        httpHeaders: a,
        withCredentials: o,
        rangeChunkSize: d,
        disableRange: I,
        disableStream: F
      });
    }
    return e.then(t => {
      if (i.destroyed) throw new Error("Loading aborted");
      if (c.destroyed) throw new Error("Worker was destroyed");
      const e = new MessageHandler(s, t, c.port),
        n = new WorkerTransport(e, i, l, $, W, N);
      i._transport = n;
      e.send("Ready", null);
    });
  }).catch(i._capability.reject);
  return i;
}
class PDFDocumentLoadingTask {
  static #Li = 0;
  _capability = Promise.withResolvers();
  _transport = null;
  _worker = null;
  docId = "d" + PDFDocumentLoadingTask.#Li++;
  destroyed = !1;
  onPassword = null;
  onProgress = null;
  get promise() {
    return this._capability.promise;
  }
  async destroy() {
    this.destroyed = !0;
    try {
      this._worker?.port && (this._worker._pendingDestroy = !0);
      await this._transport?.destroy();
    } catch (t) {
      this._worker?.port && delete this._worker._pendingDestroy;
      throw t;
    }
    this._transport = null;
    this._worker?.destroy();
    this._worker = null;
  }
  async getData() {
    return this._transport.getData();
  }
}
class PDFDataRangeTransport {
  #Xs = Promise.withResolvers();
  #En = [];
  #Cn = [];
  #_n = [];
  #Sn = [];
  constructor(t, e, i = !1, s = null) {
    this.length = t;
    this.initialData = e;
    this.progressiveDone = i;
    this.contentDispositionFilename = s;
  }
  addRangeListener(t) {
    this.#Sn.push(t);
  }
  addProgressListener(t) {
    this.#_n.push(t);
  }
  addProgressiveReadListener(t) {
    this.#Cn.push(t);
  }
  addProgressiveDoneListener(t) {
    this.#En.push(t);
  }
  onDataRange(t, e) {
    for (const i of this.#Sn) i(t, e);
  }
  onDataProgress(t, e) {
    this.#Xs.promise.then(() => {
      for (const i of this.#_n) i(t, e);
    });
  }
  onDataProgressiveRead(t) {
    this.#Xs.promise.then(() => {
      for (const e of this.#Cn) e(t);
    });
  }
  onDataProgressiveDone() {
    this.#Xs.promise.then(() => {
      for (const t of this.#En) t();
    });
  }
  transportReady() {
    this.#Xs.resolve();
  }
  requestDataRange(t, e) {
    unreachable("Abstract method PDFDataRangeTransport.requestDataRange");
  }
  abort() {}
}
class PDFDocumentProxy {
  constructor(t, e) {
    this._pdfInfo = t;
    this._transport = e;
  }
  get annotationStorage() {
    return this._transport.annotationStorage;
  }
  get canvasFactory() {
    return this._transport.canvasFactory;
  }
  get filterFactory() {
    return this._transport.filterFactory;
  }
  get numPages() {
    return this._pdfInfo.numPages;
  }
  get fingerprints() {
    return this._pdfInfo.fingerprints;
  }
  get isPureXfa() {
    return shadow(this, "isPureXfa", !!this._transport._htmlForXfa);
  }
  get allXfaHtml() {
    return this._transport._htmlForXfa;
  }
  getPage(t) {
    return this._transport.getPage(t);
  }
  getPageIndex(t) {
    return this._transport.getPageIndex(t);
  }
  getDestinations() {
    return this._transport.getDestinations();
  }
  getDestination(t) {
    return this._transport.getDestination(t);
  }
  getPageLabels() {
    return this._transport.getPageLabels();
  }
  getPageLayout() {
    return this._transport.getPageLayout();
  }
  getPageMode() {
    return this._transport.getPageMode();
  }
  getViewerPreferences() {
    return this._transport.getViewerPreferences();
  }
  getOpenAction() {
    return this._transport.getOpenAction();
  }
  getAttachments() {
    return this._transport.getAttachments();
  }
  getAnnotationsByType(t, e) {
    return this._transport.getAnnotationsByType(t, e);
  }
  getJSActions() {
    return this._transport.getDocJSActions();
  }
  getOutline() {
    return this._transport.getOutline();
  }
  getOptionalContentConfig({
    intent: t = "display"
  } = {}) {
    const {
      renderingIntent: e
    } = this._transport.getRenderingIntent(t);
    return this._transport.getOptionalContentConfig(e);
  }
  getPermissions() {
    return this._transport.getPermissions();
  }
  getMetadata() {
    return this._transport.getMetadata();
  }
  getMarkInfo() {
    return this._transport.getMarkInfo();
  }
  getData() {
    return this._transport.getData();
  }
  saveDocument() {
    return this._transport.saveDocument();
  }
  getDownloadInfo() {
    return this._transport.downloadInfoCapability.promise;
  }
  cleanup(t = !1) {
    return this._transport.startCleanup(t || this.isPureXfa);
  }
  destroy() {
    return this.loadingTask.destroy();
  }
  cachedPageNumber(t) {
    return this._transport.cachedPageNumber(t);
  }
  get loadingParams() {
    return this._transport.loadingParams;
  }
  get loadingTask() {
    return this._transport.loadingTask;
  }
  getFieldObjects() {
    return this._transport.getFieldObjects();
  }
  hasJSActions() {
    return this._transport.hasJSActions();
  }
  getCalculationOrderIds() {
    return this._transport.getCalculationOrderIds();
  }
}