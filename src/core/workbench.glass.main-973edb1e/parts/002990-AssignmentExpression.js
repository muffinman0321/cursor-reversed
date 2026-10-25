Mk_ = class {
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
          this._manager._responseOrigin = TBs(e.responseURL);
          const n = e.getAllResponseHeaders(),
            i = new Headers(n ? n.trimStart().replace(/[^\S ]+$/, "").split(/[\r\n]+/).map(o => {
              const [a, ...l] = o.split(": ");
              return [a, l.join(": ")];
            }) : []),
            {
              allowRangeRequests: r,
              suggestedLength: s
            } = vS_({
              responseHeaders: i,
              isHttp: this._manager.isHttp,
              rangeChunkSize: this._rangeChunkSize,
              disableRange: this._disableRange
            });
          r && (this._isRangeSupported = !0), this._contentLength = s || this._contentLength, this._filename = _S_(i), this._isRangeSupported && this._manager.abortRequest(t), this._headersCapability.resolve();
        }
        _onDone(t) {
          if (t && (this._requests.length > 0 ? this._requests.shift().resolve({
            value: t.chunk,
            done: !1
          }) : this._cachedChunks.push(t.chunk)), this._done = !0, !(this._cachedChunks.length > 0)) {
            for (const e of this._requests) e.resolve({
              value: void 0,
              done: !0
            });
            this._requests.length = 0;
          }
        }
        _onError(t) {
          this._storedError = Eji(t, this._url), this._headersCapability.reject(this._storedError);
          for (const e of this._requests) e.reject(this._storedError);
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
          if (this._cachedChunks.length > 0) return {
            value: this._cachedChunks.shift(),
            done: !1
          };
          if (this._done) return {
            value: void 0,
            done: !0
          };
          const t = Promise.withResolvers();
          return this._requests.push(t), t.promise;
        }
        cancel(t) {
          this._done = !0, this._headersCapability.reject(t);
          for (const e of this._requests) e.resolve({
            value: void 0,
            done: !0
          });
          this._requests.length = 0, this._manager.isPendingRequest(this._fullRequestId) && this._manager.abortRequest(this._fullRequestId), this._fullRequestReader = null;
        }
      }, Dk_ = class {
        constructor(t, e, n) {
          this._manager = t, this._url = t.url, this._requestId = t.request({
            begin: e,
            end: n,
            onHeadersReceived: this._onHeadersReceived.bind(this),
            onDone: this._onDone.bind(this),
            onError: this._onError.bind(this),
            onProgress: this._onProgress.bind(this)
          }), this._requests = [], this._queuedChunk = null, this._done = !1, this._storedError = void 0, this.onProgress = null, this.onClosed = null;
        }
        _onHeadersReceived() {
          const t = TBs(this._manager.getRequestXhr(this._requestId)?.responseURL);
          t !== this._manager._responseOrigin && (this._storedError = new Error(`Expected range response-origin "${t}" to match "${this._manager._responseOrigin}".`), this._onError(0));
        }
        _close() {
          this.onClosed?.(this);
        }
        _onDone(t) {
          const e = t.chunk;
          this._requests.length > 0 ? this._requests.shift().resolve({
            value: e,
            done: !1
          }) : this._queuedChunk = e, this._done = !0;
          for (const n of this._requests) n.resolve({
            value: void 0,
            done: !0
          });
          this._requests.length = 0, this._close();
        }
        _onError(t) {
          this._storedError ??= Eji(t, this._url);
          for (const e of this._requests) e.reject(this._storedError);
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
          if (this._queuedChunk !== null) {
            const e = this._queuedChunk;
            return this._queuedChunk = null, {
              value: e,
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
          for (const e of this._requests) e.resolve({
            value: void 0,
            done: !0
          });
          this._requests.length = 0, this._manager.isPendingRequest(this._requestId) && this._manager.abortRequest(this._requestId), this._close();
        }
      }, Nk_ = /^[a-z][a-z0-9\-+.]+:/i, Lk_ = class {
        constructor(t) {
          this.source = t, this.url = (function (n) {
            if (Nk_.test(n)) return new URL(n);
            const i = process.getBuiltinModule("url");
            return new URL(i.pathToFileURL(n));
          })(t.url), FR(this.url.protocol === "file:", "PDFNodeStream only supports file:// URLs."), this._fullRequestReader = null, this._rangeRequestReaders = [];
        }
        get _progressiveDataLength() {
          return this._fullRequestReader?._loaded ?? 0;
        }
        getFullReader() {
          return FR(!this._fullRequestReader, "PDFNodeStream.getFullReader can only be called once."), this._fullRequestReader = new Ok_(this), this._fullRequestReader;
        }
        getRangeReader(t, e) {
          if (e <= this._progressiveDataLength) return null;
          const n = new Fk_(this, t, e);
          return this._rangeRequestReaders.push(n), n;
        }
        cancelAllRequests(t) {
          this._fullRequestReader?.cancel(t);
          for (const e of this._rangeRequestReaders.slice(0)) e.cancel(t);
        }
      }, Ok_ = class {
        constructor(t) {
          this._url = t.url, this._done = !1, this._storedError = null, this.onProgress = null;
          const e = t.source;
          this._contentLength = e.length, this._loaded = 0, this._filename = null, this._disableRange = e.disableRange || !1, this._rangeChunkSize = e.rangeChunkSize, this._rangeChunkSize || this._disableRange || (this._disableRange = !0), this._isStreamingSupported = !e.disableStream, this._isRangeSupported = !e.disableRange, this._readableStream = null, this._readCapability = Promise.withResolvers(), this._headersCapability = Promise.withResolvers();
          const n = process.getBuiltinModule("fs");
          n.promises.lstat(this._url).then(i => {
            this._contentLength = i.size, this._setReadableStream(n.createReadStream(this._url)), this._headersCapability.resolve();
          }, i => {
            i.code === "ENOENT" && (i = Eji(0, this._url.href)), this._storedError = i, this._headersCapability.reject(i);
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
          return t === null ? (this._readCapability = Promise.withResolvers(), this.read()) : (this._loaded += t.length, this.onProgress?.({
            loaded: this._loaded,
            total: this._contentLength
          }), {
            value: new Uint8Array(t).buffer,
            done: !1
          });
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
          }), t.on("error", e => {
            this._error(e);
          }), !this._isStreamingSupported && this._isRangeSupported && this._error(new fXe("streaming is disabled")), this._storedError && this._readableStream.destroy(this._storedError);
        }
      }, Fk_ = class {
        constructor(t, e, n) {
          this._url = t.url, this._done = !1, this._storedError = null, this.onProgress = null, this._loaded = 0, this._readableStream = null, this._readCapability = Promise.withResolvers();
          const i = t.source;
          this._isStreamingSupported = !i.disableStream;
          const r = process.getBuiltinModule("fs");
          this._setReadableStream(r.createReadStream(this._url, {
            start: e,
            end: n - 1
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
          return t === null ? (this._readCapability = Promise.withResolvers(), this.read()) : (this._loaded += t.length, this.onProgress?.({
            loaded: this._loaded
          }), {
            value: new Uint8Array(t).buffer,
            done: !1
          });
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
          }), t.on("error", e => {
            this._error(e);
          }), this._storedError && this._readableStream.destroy(this._storedError);
        }
      }, P9n = Symbol("INITIAL_DATA"), ewc = class {
        #e = Object.create(null);
        #t(t) {
          return this.#e[t] ||= {
            ...Promise.withResolvers(),
            data: P9n
          };
        }
        get(t, e = null) {
          if (e) {
            const i = this.#t(t);
            return i.promise.then(() => e(i.data)), null;
          }
          const n = this.#e[t];
          if (!n || n.data === P9n) throw new Error(`Requesting object that isn't resolved yet ${t}.`);
          return n.data;
        }
        has(t) {
          const e = this.#e[t];
          return !!e && e.data !== P9n;
        }
        delete(t) {
          const e = this.#e[t];
          return !e || e.data === P9n ? !1 : (delete this.#e[t], !0);
        }
        resolve(t, e = null) {
          const n = this.#t(t);
          n.data = e, n.resolve();
        }
        clear() {
          for (const t in this.#e) {
            const {
              data: e
            } = this.#e[t];
            e?.bitmap?.close();
          }
          this.#e = Object.create(null);
        }
        *[Symbol.iterator]() {
          for (const t in this.#e) {
            const {
              data: e
            } = this.#e[t];
            e !== P9n && (yield [t, e]);
          }
        }
      }, Uji = class ENe {
        #e = Promise.withResolvers();
        #t = null;
        #i = !1;
        #n = !!globalThis.FontInspector?.enabled;
        #r = null;
        #s = null;
        #o = 0;
        #a = 0;
        #c = null;
        #l = null;
        #h = 0;
        #d = 0;
        #p = Object.create(null);
        #g = [];
        #m = null;
        #u = [];
        #f = new WeakMap();
        #v = null;
        static #b = new Map();
        static #_ = new Map();
        static #C = new WeakMap();
        static #k = null;
        static #y = new Set();
        constructor({
          textContentSource: e,
          container: n,
          viewport: i
        }) {
          if (e instanceof ReadableStream) this.#m = e;else {
            if (typeof e != "object") throw new Error('No "textContentSource" parameter specified.');
            this.#m = new ReadableStream({
              start(l) {
                l.enqueue(e), l.close();
              }
            });
          }
          this.#t = this.#l = n, this.#d = i.scale * yht.pixelRatio, this.#h = i.rotation, this.#s = {
            div: null,
            properties: null,
            ctx: null
          };
          const {
            pageWidth: r,
            pageHeight: s,
            pageX: o,
            pageY: a
          } = i.rawDims;
          this.#v = [1, 0, 0, -1, -o, a + s], this.#a = r, this.#o = s, ENe.#A(), SMt(n, i), this.#e.promise.finally(() => {
            ENe.#y.delete(this), this.#s = null, this.#p = null;
          }).catch(() => {});
        }
        static get fontFamilyMap() {
          const {
            isWindows: e,
            isFirefox: n
          } = sQ.platform;
          return nE(this, "fontFamilyMap", new Map([["sans-serif", (e && n ? "Calibri, " : "") + "sans-serif"], ["monospace", (e && n ? "Lucida Console, " : "") + "monospace"]]));
        }
        render() {
          const e = () => {
            this.#c.read().then(({
              value: n,
              done: i
            }) => {
              i ? this.#e.resolve() : (this.#r ??= n.lang, Object.assign(this.#p, n.styles), this.#E(n.items), e());
            }, this.#e.reject);
          };
          return this.#c = this.#m.getReader(), ENe.#y.add(this), e(), this.#e.promise;
        }
        update({
          viewport: e,
          onBefore: n = null
        }) {
          const i = e.scale * yht.pixelRatio,
            r = e.rotation;
          if (r !== this.#h && (n?.(), this.#h = r, SMt(this.#l, {
            rotation: r
          })), i !== this.#d) {
            n?.(), this.#d = i;
            const s = {
              div: null,
              properties: null,
              ctx: ENe.#R(this.#r)
            };
            for (const o of this.#u) s.properties = this.#f.get(o), s.div = o, this.#T(s);
          }
        }
        cancel() {
          const e = new fXe("TextLayer task cancelled.");
          this.#c?.cancel(e).catch(() => {}), this.#c = null, this.#e.reject(e);
        }
        get textDivs() {
          return this.#u;
        }
        get textContentItemsStr() {
          return this.#g;
        }
        #E(e) {
          if (this.#i) return;
          this.#s.ctx ??= ENe.#R(this.#r);
          const n = this.#u,
            i = this.#g;
          for (const r of e) {
            if (n.length > 1e5) {
              SC("Ignoring additional textDivs for performance reasons."), this.#i = !0;
              return;
            }
            if (r.str !== void 0) i.push(r.str), this.#w(r);else if (r.type === "beginMarkedContentProps" || r.type === "beginMarkedContent") {
              const s = this.#t;
              this.#t = document.createElement("span"), this.#t.classList.add("markedContent"), r.id && this.#t.setAttribute("id", `${r.id}`), s.append(this.#t);
            } else r.type === "endMarkedContent" && (this.#t = this.#t.parentNode);
          }
        }
        #w(e) {
          const n = document.createElement("span"),
            i = {
              angle: 0,
              canvasWidth: 0,
              hasText: e.str !== "",
              hasEOL: e.hasEOL,
              fontSize: 0
            };
          this.#u.push(n);
          const r = u_.transform(this.#v, e.transform);
          let s = Math.atan2(r[1], r[0]);
          const o = this.#p[e.fontName];
          o.vertical && (s += Math.PI / 2);
          let a = this.#n && o.fontSubstitution || o.fontFamily;
          a = ENe.fontFamilyMap.get(a) || a;
          const l = Math.hypot(r[2], r[3]),
            c = l * ENe.#F(a, o, this.#r);
          let u, d;
          s === 0 ? (u = r[4], d = r[5] - c) : (u = r[4] + c * Math.sin(s), d = r[5] - c * Math.cos(s));
          const h = "calc(var(--total-scale-factor) *",
            p = n.style;
          this.#t === this.#l ? (p.left = `${(100 * u / this.#a).toFixed(2)}%`, p.top = `${(100 * d / this.#o).toFixed(2)}%`) : (p.left = `${h}${u.toFixed(2)}px)`, p.top = `${h}${d.toFixed(2)}px)`), p.fontSize = `${h}${(ENe.#k * l).toFixed(2)}px)`, p.fontFamily = a, i.fontSize = l, n.setAttribute("role", "presentation"), n.textContent = e.str, n.dir = e.dir, this.#n && (n.dataset.fontName = o.fontSubstitutionLoadedName || e.fontName), s !== 0 && (i.angle = s * (180 / Math.PI));
          let f = !1;
          if (e.str.length > 1) f = !0;else if (e.str !== " " && e.transform[0] !== e.transform[3]) {
            const g = Math.abs(e.transform[0]),
              _ = Math.abs(e.transform[3]);
            g !== _ && Math.max(g, _) / Math.min(g, _) > 1.5 && (f = !0);
          }
          if (f && (i.canvasWidth = o.vertical ? e.height : e.width), this.#f.set(n, i), this.#s.div = n, this.#s.properties = i, this.#T(this.#s), i.hasText && this.#t.append(n), i.hasEOL) {
            const g = document.createElement("br");
            g.setAttribute("role", "presentation"), this.#t.append(g);
          }
        }
        #T(e) {
          const {
              div: n,
              properties: i,
              ctx: r
            } = e,
            {
              style: s
            } = n;
          let o = "";
          if (ENe.#k > 1 && (o = `scale(${1 / ENe.#k})`), i.canvasWidth !== 0 && i.hasText) {
            const {
                fontFamily: a
              } = s,
              {
                canvasWidth: l,
                fontSize: c
              } = i;
            ENe.#x(r, c * this.#d, a);
            const {
              width: u
            } = r.measureText(n.textContent);
            u > 0 && (o = `scaleX(${l * this.#d / u}) ${o}`);
          }
          i.angle !== 0 && (o = `rotate(${i.angle}deg) ${o}`), o.length > 0 && (s.transform = o);
        }
        static cleanup() {
          if (!(this.#y.size > 0)) {
            this.#b.clear();
            for (const {
              canvas: e
            } of this.#_.values()) e.remove();
            this.#_.clear();
          }
        }
        static #R(e = null) {
          let n = this.#_.get(e ||= "");
          if (!n) {
            const i = document.createElement("canvas");
            i.className = "hiddenCanvasElement", i.lang = e, document.body.append(i), n = i.getContext("2d", {
              alpha: !1,
              willReadFrequently: !0
            }), this.#_.set(e, n), this.#C.set(n, {
              size: 0,
              family: ""
            });
          }
          return n;
        }
        static #x(e, n, i) {
          const r = this.#C.get(e);
          (n !== r.size || i !== r.family) && (e.font = `${n}px ${i}`, r.size = n, r.family = i);
        }
        static #A() {
          if (this.#k !== null) return;
          const e = document.createElement("div");
          e.style.opacity = 0, e.style.lineHeight = 1, e.style.fontSize = "1px", e.style.position = "absolute", e.textContent = "X", document.body.append(e), this.#k = e.getBoundingClientRect().height, e.remove();
        }
        static #F(e, n, i) {
          const r = this.#b.get(e);
          if (r) return r;
          const s = this.#R(i);
          s.canvas.width = s.canvas.height = 30, this.#x(s, 30, e);
          const o = s.measureText(""),
            a = o.fontBoundingBoxAscent,
            l = Math.abs(o.fontBoundingBoxDescent);
          s.canvas.width = s.canvas.height = 0;
          let c = .8;
          return a ? c = a / (a + l) : (sQ.platform.isFirefox && SC("Enable the `dom.textMetrics.fontBoundingBox.enabled` preference in `about:config` to improve TextLayer rendering."), n.ascent ? c = n.ascent : n.descent && (c = 1 + n.descent)), this.#b.set(e, c), c;
        }
      }, Bk_ = class apy {
        static #e = 0;
        _capability = Promise.withResolvers();
        _transport = null;
        _worker = null;
        docId = "d" + apy.#e++;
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
          } catch (e) {
            throw this._worker?.port && delete this._worker._pendingDestroy, e;
          }
          this._transport = null, this._worker?.destroy(), this._worker = null;
        }
        async getData() {
          return this._transport.getData();
        }
      }, KBs = class {
        #e = Promise.withResolvers();
        #t = [];
        #i = [];
        #n = [];
        #r = [];
        constructor(t, e, n = !1, i = null) {
          this.length = t, this.initialData = e, this.progressiveDone = n, this.contentDispositionFilename = i;
        }
        addRangeListener(t) {
          this.#r.push(t);
        }
        addProgressListener(t) {
          this.#n.push(t);
        }
        addProgressiveReadListener(t) {
          this.#i.push(t);
        }
        addProgressiveDoneListener(t) {
          this.#t.push(t);
        }
        onDataRange(t, e) {
          for (const n of this.#r) n(t, e);
        }
        onDataProgress(t, e) {
          this.#e.promise.then(() => {
            for (const n of this.#n) n(t, e);
          });
        }
        onDataProgressiveRead(t) {
          this.#e.promise.then(() => {
            for (const e of this.#i) e(t);
          });
        }
        onDataProgressiveDone() {
          this.#e.promise.then(() => {
            for (const t of this.#t) t();
          });
        }
        transportReady() {
          this.#e.resolve();
        }
        requestDataRange(t, e) {
          E5("Abstract method PDFDataRangeTransport.requestDataRange");
        }
        abort() {}
      }, Uk_ = class {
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
          return nE(this, "isPureXfa", !!this._transport._htmlForXfa);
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