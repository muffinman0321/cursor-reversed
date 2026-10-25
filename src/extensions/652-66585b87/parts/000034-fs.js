class fs {
      constructor(t, e) {
        this._manager = t, this._url = e.url, this._fullRequestId = t.request({
          onHeadersReceived: this._onHeadersReceived.bind(this),
          onDone: this._onDone.bind(this),
          onError: this._onError.bind(this),
          onProgress: this._onProgress.bind(this)
        }), this._headersCapability = Promise.withResolvers(), this._disableRange = e.disableRange || !1, this._contentLength = e.length, this._rangeChunkSize = e.rangeChunkSize, this._rangeChunkSize || this._disableRange || (this._disableRange = !0), this._isStreamingSupported = !1, this._isRangeSupported = !1, this._cachedChunks = [], this._requests = [], this._done = !1, this._storedError = void 0, this._filename = null, this.onProgress = null;
      }
      _onHeadersReceived() {
        const t = this._fullRequestId,
          e = this._manager.getRequestXhr(t);
        this._manager._responseOrigin = ns(e.responseURL);
        const i = e.getAllResponseHeaders(),
          s = new Headers(i ? i.trimStart().replace(/[^\S ]+$/, "").split(/[\r\n]+/).map(t => {
            const [e, ...i] = t.split(": ");
            return [e, i.join(": ")];
          }) : []),
          {
            allowRangeRequests: n,
            suggestedLength: r
          } = rs({
            responseHeaders: s,
            isHttp: this._manager.isHttp,
            rangeChunkSize: this._rangeChunkSize,
            disableRange: this._disableRange
          });
        n && (this._isRangeSupported = !0), this._contentLength = r || this._contentLength, this._filename = as(s), this._isRangeSupported && this._manager.abortRequest(t), this._headersCapability.resolve();
      }
      _onDone(t) {
        if (t) if (this._requests.length > 0) {
          this._requests.shift().resolve({
            value: t.chunk,
            done: !1
          });
        } else this._cachedChunks.push(t.chunk);
        if (this._done = !0, !(this._cachedChunks.length > 0)) {
          for (const t of this._requests) t.resolve({
            value: void 0,
            done: !0
          });
          this._requests.length = 0;
        }
      }
      _onError(t) {
        this._storedError = os(t, this._url), this._headersCapability.reject(this._storedError);
        for (const t of this._requests) t.reject(this._storedError);
        this._requests.length = 0, this._cachedChunks.length = 0;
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
        if (await this._headersCapability.promise, this._storedError) throw this._storedError;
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
        return this._requests.push(t), t.promise;
      }
      cancel(t) {
        this._done = !0, this._headersCapability.reject(t);
        for (const t of this._requests) t.resolve({
          value: void 0,
          done: !0
        });
        this._requests.length = 0, this._manager.isPendingRequest(this._fullRequestId) && this._manager.abortRequest(this._fullRequestId), this._fullRequestReader = null;
      }
    }
    class bs {
      constructor(t, e, i) {
        this._manager = t, this._url = t.url, this._requestId = t.request({
          begin: e,
          end: i,
          onHeadersReceived: this._onHeadersReceived.bind(this),
          onDone: this._onDone.bind(this),
          onError: this._onError.bind(this),
          onProgress: this._onProgress.bind(this)
        }), this._requests = [], this._queuedChunk = null, this._done = !1, this._storedError = void 0, this.onProgress = null, this.onClosed = null;
      }
      _onHeadersReceived() {
        const t = ns(this._manager.getRequestXhr(this._requestId)?.responseURL);
        t !== this._manager._responseOrigin && (this._storedError = new Error(`Expected range response-origin "${t}" to match "${this._manager._responseOrigin}".`), this._onError(0));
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
        this._requests.length = 0, this._close();
      }
      _onError(t) {
        this._storedError ??= os(t, this._url);
        for (const t of this._requests) t.reject(this._storedError);
        this._requests.length = 0, this._queuedChunk = null;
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
          return this._queuedChunk = null, {
            value: t,
            done: !1
          };
        }
        if (this._done) return {
          value: void 0,
          done: !0
        };
        const t = Promise.withResolvers();
        return this._requests.push(t), t.promise;
      }
      cancel(t) {
        this._done = !0;
        for (const t of this._requests) t.resolve({
          value: void 0,
          done: !0
        });
        this._requests.length = 0, this._manager.isPendingRequest(this._requestId) && this._manager.abortRequest(this._requestId), this._close();
      }
    }
    const vs = /^[a-z][a-z0-9\-+.]+:/i;
    class ys {
      constructor(t) {
        this.source = t, this.url = function (t) {
          if (vs.test(t)) return new URL(t);
          const e = process.getBuiltinModule("url");
          return new URL(e.pathToFileURL(t));
        }(t.url), Y("file:" === this.url.protocol, "PDFNodeStream only supports file:// URLs."), this._fullRequestReader = null, this._rangeRequestReaders = [];
      }
      get _progressiveDataLength() {
        return this._fullRequestReader?._loaded ?? 0;
      }
      getFullReader() {
        return Y(!this._fullRequestReader, "PDFNodeStream.getFullReader can only be called once."), this._fullRequestReader = new ws(this), this._fullRequestReader;
      }
      getRangeReader(t, e) {
        if (e <= this._progressiveDataLength) return null;
        const i = new xs(this, t, e);
        return this._rangeRequestReaders.push(i), i;
      }
      cancelAllRequests(t) {
        this._fullRequestReader?.cancel(t);
        for (const e of this._rangeRequestReaders.slice(0)) e.cancel(t);
      }
    }
    class ws {
      constructor(t) {
        this._url = t.url, this._done = !1, this._storedError = null, this.onProgress = null;
        const e = t.source;
        this._contentLength = e.length, this._loaded = 0, this._filename = null, this._disableRange = e.disableRange || !1, this._rangeChunkSize = e.rangeChunkSize, this._rangeChunkSize || this._disableRange || (this._disableRange = !0), this._isStreamingSupported = !e.disableStream, this._isRangeSupported = !e.disableRange, this._readableStream = null, this._readCapability = Promise.withResolvers(), this._headersCapability = Promise.withResolvers();
        const i = process.getBuiltinModule("fs");
        i.promises.lstat(this._url).then(t => {
          this._contentLength = t.size, this._setReadableStream(i.createReadStream(this._url)), this._headersCapability.resolve();
        }, t => {
          "ENOENT" === t.code && (t = os(0, this._url.href)), this._storedError = t, this._headersCapability.reject(t);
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
        if (await this._readCapability.promise, this._done) return {
          value: void 0,
          done: !0
        };
        if (this._storedError) throw this._storedError;
        const t = this._readableStream.read();
        if (null === t) return this._readCapability = Promise.withResolvers(), this.read();
        this._loaded += t.length, this.onProgress?.({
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
        this._storedError = t, this._readCapability.resolve();
      }
      _setReadableStream(t) {
        this._readableStream = t, t.on("readable", () => {
          this._readCapability.resolve();
        }), t.on("end", () => {
          t.destroy(), this._done = !0, this._readCapability.resolve();
        }), t.on("error", t => {
          this._error(t);
        }), !this._isStreamingSupported && this._isRangeSupported && this._error(new rt("streaming is disabled")), this._storedError && this._readableStream.destroy(this._storedError);
      }
    }
    class xs {
      constructor(t, e, i) {
        this._url = t.url, this._done = !1, this._storedError = null, this.onProgress = null, this._loaded = 0, this._readableStream = null, this._readCapability = Promise.withResolvers();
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
        if (await this._readCapability.promise, this._done) return {
          value: void 0,
          done: !0
        };
        if (this._storedError) throw this._storedError;
        const t = this._readableStream.read();
        if (null === t) return this._readCapability = Promise.withResolvers(), this.read();
        this._loaded += t.length, this.onProgress?.({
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
        this._storedError = t, this._readCapability.resolve();
      }
      _setReadableStream(t) {
        this._readableStream = t, t.on("readable", () => {
          this._readCapability.resolve();
        }), t.on("end", () => {
          t.destroy(), this._done = !0, this._readCapability.resolve();
        }), t.on("error", t => {
          this._error(t);
        }), this._storedError && this._readableStream.destroy(this._storedError);
      }
    }
    const As = Symbol("INITIAL_DATA");
    class _s {
      #Ws = Object.create(null);
      #qs(t) {
        return this.#Ws[t] ||= {
          ...Promise.withResolvers(),
          data: As
        };
      }
      get(t, e = null) {
        if (e) {
          const i = this.#qs(t);
          return i.promise.then(() => e(i.data)), null;
        }
        const i = this.#Ws[t];
        if (!i || i.data === As) throw new Error(`Requesting object that isn't resolved yet ${t}.`);
        return i.data;
      }
      has(t) {
        const e = this.#Ws[t];
        return !!e && e.data !== As;
      }
      delete(t) {
        const e = this.#Ws[t];
        return !(!e || e.data === As) && (delete this.#Ws[t], !0);
      }
      resolve(t, e = null) {
        const i = this.#qs(t);
        i.data = e, i.resolve();
      }
      clear() {
        for (const t in this.#Ws) {
          const {
            data: e
          } = this.#Ws[t];
          e?.bitmap?.close();
        }
        this.#Ws = Object.create(null);
      }
      *[Symbol.iterator]() {
        for (const t in this.#Ws) {
          const {
            data: e
          } = this.#Ws[t];
          e !== As && (yield [t, e]);
        }
      }
    }
    class Ss {
      #Xs = Promise.withResolvers();
      #xt = null;
      #Ys = !1;
      #Ks = !!globalThis.FontInspector?.enabled;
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
      #cn = null;
      static #dn = new Map();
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
              e.enqueue(t), e.close();
            }
          });
        }
        this.#xt = this.#in = e, this.#nn = i.scale * Ut.pixelRatio, this.#sn = i.rotation, this.#Js = {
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
        this.#cn = [1, 0, 0, -1, -r, a + n], this.#tn = s, this.#Zs = n, Ss.#fn(), Nt(e, i), this.#Xs.promise.finally(() => {
          Ss.#mn.delete(this), this.#Js = null, this.#rn = null;
        }).catch(() => {});
      }
      static get fontFamilyMap() {
        const {
          isWindows: t,
          isFirefox: e
        } = lt.platform;
        return J(this, "fontFamilyMap", new Map([["sans-serif", (t && e ? "Calibri, " : "") + "sans-serif"], ["monospace", (t && e ? "Lucida Console, " : "") + "monospace"]]));
      }
      render() {
        const t = () => {
          this.#en.read().then(({
            value: e,
            done: i
          }) => {
            i ? this.#Xs.resolve() : (this.#Qs ??= e.lang, Object.assign(this.#rn, e.styles), this.#bn(e.items), t());
          }, this.#Xs.reject);
        };
        return this.#en = this.#on.getReader(), Ss.#mn.add(this), t(), this.#Xs.promise;
      }
      update({
        viewport: t,
        onBefore: e = null
      }) {
        const i = t.scale * Ut.pixelRatio,
          s = t.rotation;
        if (s !== this.#sn && (e?.(), this.#sn = s, Nt(this.#in, {
          rotation: s
        })), i !== this.#nn) {
          e?.(), this.#nn = i;
          const t = {
            div: null,
            properties: null,
            ctx: Ss.#vn(this.#Qs)
          };
          for (const e of this.#ln) t.properties = this.#hn.get(e), t.div = e, this.#yn(t);
        }
      }
      cancel() {
        const t = new rt("TextLayer task cancelled.");
        this.#en?.cancel(t).catch(() => {}), this.#en = null, this.#Xs.reject(t);
      }
      get textDivs() {
        return this.#ln;
      }
      get textContentItemsStr() {
        return this.#an;
      }
      #bn(t) {
        if (this.#Ys) return;
        this.#Js.ctx ??= Ss.#vn(this.#Qs);
        const e = this.#ln,
          i = this.#an;
        for (const s of t) {
          if (e.length > 1e5) return q("Ignoring additional textDivs for performance reasons."), void (this.#Ys = !0);
          if (void 0 !== s.str) i.push(s.str), this.#wn(s);else if ("beginMarkedContentProps" === s.type || "beginMarkedContent" === s.type) {
            const t = this.#xt;
            this.#xt = document.createElement("span"), this.#xt.classList.add("markedContent"), s.id && this.#xt.setAttribute("id", `${s.id}`), t.append(this.#xt);
          } else "endMarkedContent" === s.type && (this.#xt = this.#xt.parentNode);
        }
      }
      #wn(t) {
        const e = document.createElement("span"),
          i = {
            angle: 0,
            canvasWidth: 0,
            hasText: "" !== t.str,
            hasEOL: t.hasEOL,
            fontSize: 0
          };
        this.#ln.push(e);
        const s = ct.transform(this.#cn, t.transform);
        let n = Math.atan2(s[1], s[0]);
        const r = this.#rn[t.fontName];
        r.vertical && (n += Math.PI / 2);
        let a = this.#Ks && r.fontSubstitution || r.fontFamily;
        a = Ss.fontFamilyMap.get(a) || a;
        const o = Math.hypot(s[2], s[3]),
          l = o * Ss.#xn(a, r, this.#Qs);
        let h, c;
        0 === n ? (h = s[4], c = s[5] - l) : (h = s[4] + l * Math.sin(n), c = s[5] - l * Math.cos(n));
        const d = "calc(var(--total-scale-factor) *",
          u = e.style;
        this.#xt === this.#in ? (u.left = `${(100 * h / this.#tn).toFixed(2)}%`, u.top = `${(100 * c / this.#Zs).toFixed(2)}%`) : (u.left = `${d}${h.toFixed(2)}px)`, u.top = `${d}${c.toFixed(2)}px)`), u.fontSize = `${d}${(Ss.#gn * o).toFixed(2)}px)`, u.fontFamily = a, i.fontSize = o, e.setAttribute("role", "presentation"), e.textContent = t.str, e.dir = t.dir, this.#Ks && (e.dataset.fontName = r.fontSubstitutionLoadedName || t.fontName), 0 !== n && (i.angle = n * (180 / Math.PI));
        let p = !1;
        if (t.str.length > 1) p = !0;else if (" " !== t.str && t.transform[0] !== t.transform[3]) {
          const e = Math.abs(t.transform[0]),
            i = Math.abs(t.transform[3]);
          e !== i && Math.max(e, i) / Math.min(e, i) > 1.5 && (p = !0);
        }
        if (p && (i.canvasWidth = r.vertical ? t.height : t.width), this.#hn.set(e, i), this.#Js.div = e, this.#Js.properties = i, this.#yn(this.#Js), i.hasText && this.#xt.append(e), i.hasEOL) {
          const t = document.createElement("br");
          t.setAttribute("role", "presentation"), this.#xt.append(t);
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
        if (Ss.#gn > 1 && (r = `scale(${1 / Ss.#gn})`), 0 !== i.canvasWidth && i.hasText) {
          const {
              fontFamily: t
            } = n,
            {
              canvasWidth: a,
              fontSize: o
            } = i;
          Ss.#An(s, o * this.#nn, t);
          const {
            width: l
          } = s.measureText(e.textContent);
          l > 0 && (r = `scaleX(${a * this.#nn / l}) ${r}`);
        }
        0 !== i.angle && (r = `rotate(${i.angle}deg) ${r}`), r.length > 0 && (n.transform = r);
      }
      static cleanup() {
        if (!(this.#mn.size > 0)) {
          this.#dn.clear();
          for (const {
            canvas: t
          } of this.#un.values()) t.remove();
          this.#un.clear();
        }
      }
      static #vn(t = null) {
        let e = this.#un.get(t ||= "");
        if (!e) {
          const i = document.createElement("canvas");
          i.className = "hiddenCanvasElement", i.lang = t, document.body.append(i), e = i.getContext("2d", {
            alpha: !1,
            willReadFrequently: !0
          }), this.#un.set(t, e), this.#pn.set(e, {
            size: 0,
            family: ""
          });
        }
        return e;
      }
      static #An(t, e, i) {
        const s = this.#pn.get(t);
        e === s.size && i === s.family || (t.font = `${e}px ${i}`, s.size = e, s.family = i);
      }
      static #fn() {
        if (null !== this.#gn) return;
        const t = document.createElement("div");
        t.style.opacity = 0, t.style.lineHeight = 1, t.style.fontSize = "1px", t.style.position = "absolute", t.textContent = "X", document.body.append(t), this.#gn = t.getBoundingClientRect().height, t.remove();
      }
      static #xn(t, e, i) {
        const s = this.#dn.get(t);
        if (s) return s;
        const n = this.#vn(i);
        n.canvas.width = n.canvas.height = 30, this.#An(n, 30, t);
        const r = n.measureText(""),
          a = r.fontBoundingBoxAscent,
          o = Math.abs(r.fontBoundingBoxDescent);
        n.canvas.width = n.canvas.height = 0;
        let l = .8;
        return a ? l = a / (a + o) : (lt.platform.isFirefox && q("Enable the `dom.textMetrics.fontBoundingBox.enabled` preference in `about:config` to improve TextLayer rendering."), e.ascent ? l = e.ascent : e.descent && (l = 1 + e.descent)), this.#dn.set(t, l), l;
      }
    }
    function Es(t = {}) {
      "string" == typeof t || t instanceof URL ? t = {
        url: t
      } : (t instanceof ArrayBuffer || ArrayBuffer.isView(t)) && (t = {
        data: t
      });
      const e = new Cs(),
        {
          docId: i
        } = e,
        s = t.url ? function (t) {
          if (t instanceof URL) return t.href;
          if ("string" == typeof t) {
            if (o) return t;
            const e = URL.parse(t, window.location);
            if (e) return e.href;
          }
          throw new Error("Invalid PDF url data: either string or URL-object is expected in the url property.");
        }(t.url) : null,
        n = t.data ? function (t) {
          if (o && "undefined" != typeof Buffer && t instanceof Buffer) throw new Error("Please provide binary data as `Uint8Array`, rather than `Buffer`.");
          if (t instanceof Uint8Array && t.byteLength === t.buffer.byteLength) return t;
          if ("string" == typeof t) return ot(t);
          if (t instanceof ArrayBuffer || ArrayBuffer.isView(t) || "object" == typeof t && !isNaN(t?.length)) return new Uint8Array(t);
          throw new Error("Invalid PDF binary data: either TypedArray, string, or array-like object is expected in the data property.");
        }(t.data) : null,
        r = t.httpHeaders || null,
        a = !0 === t.withCredentials,
        l = t.password ?? null,
        h = t.range instanceof Ts ? t.range : null,
        c = Number.isInteger(t.rangeChunkSize) && t.rangeChunkSize > 0 ? t.rangeChunkSize : 65536;
      let d = t.worker instanceof Ds ? t.worker : null;
      const u = t.verbosity,
        p = "string" != typeof t.docBaseUrl || Et(t.docBaseUrl) ? null : t.docBaseUrl,
        g = we(t.cMapUrl),
        m = !1 !== t.cMapPacked,
        f = t.CMapReaderFactory || (o ? Ke : ze),
        b = we(t.iccUrl),
        v = we(t.standardFontDataUrl),
        y = t.StandardFontDataFactory || (o ? Qe : Ve),
        w = we(t.wasmUrl),
        x = t.WasmFactory || (o ? Je : We),
        A = !0 !== t.stopAtErrors,
        _ = Number.isInteger(t.maxImageSize) && t.maxImageSize > -1 ? t.maxImageSize : -1,
        S = !1 !== t.isEvalSupported,
        E = "boolean" == typeof t.isOffscreenCanvasSupported ? t.isOffscreenCanvasSupported : !o,
        C = "boolean" == typeof t.isImageDecoderSupported ? t.isImageDecoderSupported : !o && (lt.platform.isFirefox || !globalThis.chrome),
        T = Number.isInteger(t.canvasMaxAreaInBytes) ? t.canvasMaxAreaInBytes : -1,
        M = "boolean" == typeof t.disableFontFace ? t.disableFontFace : o,
        k = !0 === t.fontExtraProperties,
        D = !0 === t.enableXfa,
        P = t.ownerDocument || globalThis.document,
        I = !0 === t.disableRange,
        R = !0 === t.disableStream,
        L = !0 === t.disableAutoFetch,
        B = !0 === t.pdfBug,
        F = t.CanvasFactory || (o ? Ye : Ne),
        O = t.FilterFactory || (o ? Xe : je),
        N = !0 === t.enableHWA,
        U = !1 !== t.useWasm,
        z = h ? h.length : t.length ?? NaN,
        H = "boolean" == typeof t.useSystemFonts ? t.useSystemFonts : !o && !M,
        j = "boolean" == typeof t.useWorkerFetch ? t.useWorkerFetch : !!(f === ze && y === Ve && x === We && g && v && w && Dt(g, document.baseURI) && Dt(v, document.baseURI) && Dt(w, document.baseURI));
      V(u);
      const $ = {
        canvasFactory: new F({
          ownerDocument: P,
          enableHWA: N
        }),
        filterFactory: new O({
          docId: i,
          ownerDocument: P
        }),
        cMapReaderFactory: j ? null : new f({
          baseUrl: g,
          isCompressed: m
        }),
        standardFontDataFactory: j ? null : new y({
          baseUrl: v
        }),
        wasmFactory: j ? null : new x({
          baseUrl: w
        })
      };
      d || (d = Ds.create({
        verbosity: u,
        port: Yi.workerPort
      }), e._worker = d);
      const G = {
          docId: i,
          apiVersion: "5.4.296",
          data: n,
          password: l,
          disableAutoFetch: L,
          rangeChunkSize: c,
          length: z,
          docBaseUrl: p,
          enableXfa: D,
          evaluatorOptions: {
            maxImageSize: _,
            disableFontFace: M,
            ignoreErrors: A,
            isEvalSupported: S,
            isOffscreenCanvasSupported: E,
            isImageDecoderSupported: C,
            canvasMaxAreaInBytes: T,
            fontExtraProperties: k,
            useSystemFonts: H,
            useWasm: U,
            useWorkerFetch: j,
            cMapUrl: g,
            iccUrl: b,
            standardFontDataUrl: v,
            wasmUrl: w
          }
        },
        W = {
          ownerDocument: P,
          pdfBug: B,
          styleElement: null,
          loadingParams: {
            disableAutoFetch: L,
            enableXfa: D
          }
        };
      return d.promise.then((function () {
        if (e.destroyed) throw new Error("Loading aborted");
        if (d.destroyed) throw new Error("Worker was destroyed");
        const t = d.messageHandler.sendWithPromise("GetDocRequest", G, n ? [n.buffer] : null);
        let l;
        if (h) l = new ts(h, {
          disableRange: I,
          disableStream: R
        });else if (!n) {
          if (!s) throw new Error("getDocument - no `url` parameter provided.");
          const t = Dt(s) ? ds : o ? ys : ms;
          l = new t({
            url: s,
            length: z,
            httpHeaders: r,
            withCredentials: a,
            rangeChunkSize: c,
            disableRange: I,
            disableStream: R
          });
        }
        return t.then(t => {
          if (e.destroyed) throw new Error("Loading aborted");
          if (d.destroyed) throw new Error("Worker was destroyed");
          const s = new Fe(i, t, d.port),
            n = new Ps(s, e, l, W, $, N);
          e._transport = n, s.send("Ready", null);
        });
      })).catch(e._capability.reject), e;
    }
    class Cs {
      static #Bi = 0;
      _capability = Promise.withResolvers();
      _transport = null;
      _worker = null;
      docId = "d" + Cs.#Bi++;
      destroyed = !1;
      onPassword = null;
      onProgress = null;
      get promise() {
        return this._capability.promise;
      }
      async destroy() {
        this.destroyed = !0;
        try {
          this._worker?.port && (this._worker._pendingDestroy = !0), await this._transport?.destroy();
        } catch (t) {
          throw this._worker?.port && delete this._worker._pendingDestroy, t;
        }
        this._transport = null, this._worker?.destroy(), this._worker = null;
      }
      async getData() {
        return this._transport.getData();
      }
    }
    class Ts {
      #Xs = Promise.withResolvers();
      #_n = [];
      #Sn = [];
      #En = [];
      #Cn = [];
      constructor(t, e, i = !1, s = null) {
        this.length = t, this.initialData = e, this.progressiveDone = i, this.contentDispositionFilename = s;
      }
      addRangeListener(t) {
        this.#Cn.push(t);
      }
      addProgressListener(t) {
        this.#En.push(t);
      }
      addProgressiveReadListener(t) {
        this.#Sn.push(t);
      }
      addProgressiveDoneListener(t) {
        this.#_n.push(t);
      }
      onDataRange(t, e) {
        for (const i of this.#Cn) i(t, e);
      }
      onDataProgress(t, e) {
        this.#Xs.promise.then(() => {
          for (const i of this.#En) i(t, e);
        });
      }
      onDataProgressiveRead(t) {
        this.#Xs.promise.then(() => {
          for (const e of this.#Sn) e(t);
        });
      }
      onDataProgressiveDone() {
        this.#Xs.promise.then(() => {
          for (const t of this.#_n) t();
        });
      }
      transportReady() {
        this.#Xs.resolve();
      }
      requestDataRange(t, e) {
        X("Abstract method PDFDataRangeTransport.requestDataRange");
      }
      abort() {}
    }
    class Ms {
      constructor(t, e) {
        this._pdfInfo = t, this._transport = e;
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
        return J(this, "isPureXfa", !!this._transport._htmlForXfa);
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