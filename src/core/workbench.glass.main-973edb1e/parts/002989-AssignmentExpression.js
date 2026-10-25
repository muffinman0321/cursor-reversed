Z0c = class qso {
        #e;
        #t;
        #i;
        static strings = ["fontFamily", "fontWeight", "italicAngle"];
        static write(e) {
          const n = new TextEncoder(),
            i = {};
          let r = 0;
          for (const c of qso.strings) {
            const u = n.encode(e[c]);
            i[c] = u, r += 4 + u.length;
          }
          const s = new ArrayBuffer(r),
            o = new Uint8Array(s),
            a = new DataView(s);
          let l = 0;
          for (const c of qso.strings) {
            const u = i[c],
              d = u.length;
            a.setUint32(l, d), o.set(u, l + 4), l += 4 + d;
          }
          return FR(l === s.byteLength, "CssFontInfo.write: Buffer overflow"), s;
        }
        constructor(e) {
          this.#e = e, this.#t = new DataView(this.#e), this.#i = new TextDecoder();
        }
        #n(e) {
          FR(e < qso.strings.length, "Invalid string index");
          let n = 0;
          for (let r = 0; r < e; r++) n += this.#t.getUint32(n) + 4;
          const i = this.#t.getUint32(n);
          return this.#i.decode(new Uint8Array(this.#e, n + 4, i));
        }
        get fontFamily() {
          return this.#n(0);
        }
        get fontWeight() {
          return this.#n(1);
        }
        get italicAngle() {
          return this.#n(2);
        }
      }, J0c = class zso {
        #e;
        #t;
        #i;
        static strings = ["css", "loadedName", "baseFontName", "src"];
        static write(e) {
          const n = new TextEncoder(),
            i = {};
          let r = 0;
          for (const h of zso.strings) {
            const p = n.encode(e[h]);
            i[h] = p, r += 4 + p.length;
          }
          r += 4;
          let s,
            o,
            a = 1 + r;
          e.style && (s = n.encode(e.style.style), o = n.encode(e.style.weight), a += 4 + s.length + 4 + o.length);
          const l = new ArrayBuffer(a),
            c = new Uint8Array(l),
            u = new DataView(l);
          let d = 0;
          u.setUint8(d++, e.guessFallback ? 1 : 0), u.setUint32(d, 0), d += 4, r = 0;
          for (const h of zso.strings) {
            const p = i[h],
              f = p.length;
            r += 4 + f, u.setUint32(d, f), c.set(p, d + 4), d += 4 + f;
          }
          return u.setUint32(d - r - 4, r), e.style && (u.setUint32(d, s.length), c.set(s, d + 4), d += 4 + s.length, u.setUint32(d, o.length), c.set(o, d + 4), d += 4 + o.length), FR(d <= l.byteLength, "SubstitionInfo.write: Buffer overflow"), l.transferToFixedLength(d);
        }
        constructor(e) {
          this.#e = e, this.#t = new DataView(this.#e), this.#i = new TextDecoder();
        }
        get guessFallback() {
          return this.#t.getUint8(0) !== 0;
        }
        #n(e) {
          FR(e < zso.strings.length, "Invalid string index");
          let n = 5;
          for (let r = 0; r < e; r++) n += this.#t.getUint32(n) + 4;
          const i = this.#t.getUint32(n);
          return this.#i.decode(new Uint8Array(this.#e, n + 4, i));
        }
        get css() {
          return this.#n(0);
        }
        get loadedName() {
          return this.#n(1);
        }
        get baseFontName() {
          return this.#n(2);
        }
        get src() {
          return this.#n(3);
        }
        get style() {
          let e = 1;
          e += 4 + this.#t.getUint32(e);
          const n = this.#t.getUint32(e),
            i = this.#i.decode(new Uint8Array(this.#e, e + 4, n));
          e += 4 + n;
          const r = this.#t.getUint32(e);
          return {
            style: i,
            weight: this.#i.decode(new Uint8Array(this.#e, e + 4, r))
          };
        }
      }, yk_ = class O5 {
        static bools = ["black", "bold", "disableFontFace", "fontExtraProperties", "isInvalidPDFjsFont", "isType3Font", "italic", "missingFile", "remeasure", "vertical"];
        static numbers = ["ascent", "defaultWidth", "descent"];
        static strings = ["fallbackName", "loadedName", "mimetype", "name"];
        static #e = Math.ceil(2 * this.bools.length / 8);
        static #t = this.#e + 8 * this.numbers.length;
        static #i = this.#t + 1 + 8;
        static #n = this.#i + 1 + 48;
        static #r = this.#n + 1 + 6;
        #s;
        #o;
        #a;
        constructor({
          data: e,
          extra: n
        }) {
          this.#s = e, this.#o = new TextDecoder(), this.#a = new DataView(this.#s), n && Object.assign(this, n);
        }
        #c(e) {
          FR(e < O5.bools.length, "Invalid boolean index");
          const n = Math.floor(e / 4),
            i = 2 * e % 8,
            r = this.#a.getUint8(n) >> i & 3;
          return r === 0 ? void 0 : r === 2;
        }
        get black() {
          return this.#c(0);
        }
        get bold() {
          return this.#c(1);
        }
        get disableFontFace() {
          return this.#c(2);
        }
        get fontExtraProperties() {
          return this.#c(3);
        }
        get isInvalidPDFjsFont() {
          return this.#c(4);
        }
        get isType3Font() {
          return this.#c(5);
        }
        get italic() {
          return this.#c(6);
        }
        get missingFile() {
          return this.#c(7);
        }
        get remeasure() {
          return this.#c(8);
        }
        get vertical() {
          return this.#c(9);
        }
        #l(e) {
          return FR(e < O5.numbers.length, "Invalid number index"), this.#a.getFloat64(O5.#e + 8 * e);
        }
        get ascent() {
          return this.#l(0);
        }
        get defaultWidth() {
          return this.#l(1);
        }
        get descent() {
          return this.#l(2);
        }
        get bbox() {
          let e = O5.#t;
          if (this.#a.getUint8(e) === 0) return;
          e += 1;
          const n = [];
          for (let i = 0; i < 4; i++) n.push(this.#a.getInt16(e, !0)), e += 2;
          return n;
        }
        get fontMatrix() {
          let e = O5.#i;
          if (this.#a.getUint8(e) === 0) return;
          e += 1;
          const n = [];
          for (let i = 0; i < 6; i++) n.push(this.#a.getFloat64(e, !0)), e += 8;
          return n;
        }
        get defaultVMetrics() {
          let e = O5.#n;
          if (this.#a.getUint8(e) === 0) return;
          e += 1;
          const n = [];
          for (let i = 0; i < 3; i++) n.push(this.#a.getInt16(e, !0)), e += 2;
          return n;
        }
        #h(e) {
          FR(e < O5.strings.length, "Invalid string index");
          let n = O5.#r + 4;
          for (let s = 0; s < e; s++) n += this.#a.getUint32(n) + 4;
          const i = this.#a.getUint32(n),
            r = new Uint8Array(i);
          return r.set(new Uint8Array(this.#s, n + 4, i)), this.#o.decode(r);
        }
        get fallbackName() {
          return this.#h(0);
        }
        get loadedName() {
          return this.#h(1);
        }
        get mimetype() {
          return this.#h(2);
        }
        get name() {
          return this.#h(3);
        }
        get data() {
          let e = O5.#r;
          e += 4 + this.#a.getUint32(e), e += 4 + this.#a.getUint32(e), e += 4 + this.#a.getUint32(e);
          const n = this.#a.getUint32(e);
          if (n !== 0) return new Uint8Array(this.#s, e + 4, n);
        }
        clearData() {
          let e = O5.#r;
          e += 4 + this.#a.getUint32(e), e += 4 + this.#a.getUint32(e), e += 4 + this.#a.getUint32(e);
          const n = this.#a.getUint32(e);
          new Uint8Array(this.#s, e + 4, n).fill(0), this.#a.setUint32(e, 0);
        }
        get cssFontInfo() {
          let e = O5.#r;
          e += 4 + this.#a.getUint32(e), e += 4 + this.#a.getUint32(e);
          const n = this.#a.getUint32(e);
          if (n === 0) return null;
          const i = new Uint8Array(n);
          return i.set(new Uint8Array(this.#s, e + 4, n)), new Z0c(i.buffer);
        }
        get systemFontInfo() {
          let e = O5.#r;
          e += 4 + this.#a.getUint32(e);
          const n = this.#a.getUint32(e);
          if (n === 0) return null;
          const i = new Uint8Array(n);
          return i.set(new Uint8Array(this.#s, e + 4, n)), new J0c(i.buffer);
        }
        static write(e) {
          const n = e.systemFontInfo ? J0c.write(e.systemFontInfo) : null,
            i = e.cssFontInfo ? Z0c.write(e.cssFontInfo) : null,
            r = new TextEncoder(),
            s = {};
          let o = 0;
          for (const g of O5.strings) s[g] = r.encode(e[g]), o += 4 + s[g].length;
          const a = O5.#r + 4 + o + 4 + (n ? n.byteLength : 0) + 4 + (i ? i.byteLength : 0) + 4 + (e.data ? e.data.length : 0),
            l = new ArrayBuffer(a),
            c = new Uint8Array(l),
            u = new DataView(l);
          let d = 0;
          const h = O5.bools.length;
          let p = 0,
            f = 0;
          for (let g = 0; g < h; g++) {
            const _ = e[O5.bools[g]];
            p |= (_ === void 0 ? 0 : _ ? 2 : 1) << f, f += 2, (f === 8 || g === h - 1) && (u.setUint8(d++, p), p = 0, f = 0);
          }
          FR(d === O5.#e, "FontInfo.write: Boolean properties offset mismatch");
          for (const g of O5.numbers) u.setFloat64(d, e[g]), d += 8;
          if (FR(d === O5.#t, "FontInfo.write: Number properties offset mismatch"), e.bbox) {
            u.setUint8(d++, 4);
            for (const g of e.bbox) u.setInt16(d, g, !0), d += 2;
          } else u.setUint8(d++, 0), d += 8;
          if (FR(d === O5.#i, "FontInfo.write: BBox properties offset mismatch"), e.fontMatrix) {
            u.setUint8(d++, 6);
            for (const g of e.fontMatrix) u.setFloat64(d, g, !0), d += 8;
          } else u.setUint8(d++, 0), d += 48;
          if (FR(d === O5.#n, "FontInfo.write: FontMatrix properties offset mismatch"), e.defaultVMetrics) {
            u.setUint8(d++, 1);
            for (const g of e.defaultVMetrics) u.setInt16(d, g, !0), d += 2;
          } else u.setUint8(d++, 0), d += 6;
          FR(d === O5.#r, "FontInfo.write: DefaultVMetrics properties offset mismatch"), u.setUint32(O5.#r, 0), d += 4;
          for (const g of O5.strings) {
            const _ = s[g],
              b = _.length;
            u.setUint32(d, b), c.set(_, d + 4), d += 4 + b;
          }
          if (u.setUint32(O5.#r, d - O5.#r - 4), n) {
            const g = n.byteLength;
            u.setUint32(d, g), FR(d + 4 + g <= l.byteLength, "FontInfo.write: Buffer overflow at systemFontInfo"), c.set(new Uint8Array(n), d + 4), d += 4 + g;
          } else u.setUint32(d, 0), d += 4;
          if (i) {
            const g = i.byteLength;
            u.setUint32(d, g), FR(d + 4 + g <= l.byteLength, "FontInfo.write: Buffer overflow at cssFontInfo"), c.set(new Uint8Array(i), d + 4), d += 4 + g;
          } else u.setUint32(d, 0), d += 4;
          return e.data === void 0 ? (u.setUint32(d, 0), d += 4) : (u.setUint32(d, e.data.length), c.set(e.data, d + 4), d += 4 + e.data.length), FR(d <= l.byteLength, "FontInfo.write: Buffer overflow"), l.transferToFixedLength(d);
        }
      }, knn = class {
        static #e = null;
        static #t = "";
        static get workerPort() {
          return this.#e;
        }
        static set workerPort(t) {
          if (!(typeof Worker < "u" && t instanceof Worker) && t !== null) throw new Error("Invalid `workerPort` type.");
          this.#e = t;
        }
        static get workerSrc() {
          return this.#t;
        }
        static set workerSrc(t) {
          if (typeof t != "string") throw new Error("Invalid `workerSrc` type.");
          this.#t = t;
        }
      }, Sk_ = class {
        #e;
        #t;
        constructor({
          parsedData: t,
          rawData: e
        }) {
          this.#e = t, this.#t = e;
        }
        getRaw() {
          return this.#t;
        }
        get(t) {
          return this.#e.get(t) ?? null;
        }
        [Symbol.iterator]() {
          return this.#e.entries();
        }
      }, wnn = Symbol("INTERNAL"), kk_ = class {
        #e = !1;
        #t = !1;
        #i = !1;
        #n = !0;
        constructor(t, {
          name: e,
          intent: n,
          usage: i,
          rbGroups: r
        }) {
          this.#e = !!(t & xBs), this.#t = !!(t & xji), this.name = e, this.intent = n, this.usage = i, this.rbGroups = r;
        }
        get visible() {
          if (this.#i) return this.#n;
          if (!this.#n) return !1;
          const {
            print: t,
            view: e
          } = this.usage;
          return this.#e ? e?.viewState !== "OFF" : !this.#t || t?.printState !== "OFF";
        }
        _setVisible(t, e, n = !1) {
          t !== wnn && E5("Internal method `_setVisible` called."), this.#i = n, this.#n = e;
        }
      }, wk_ = class {
        #e = null;
        #t = new Map();
        #i = null;
        #n = null;
        constructor(t, e = xBs) {
          if (this.renderingIntent = e, this.name = null, this.creator = null, t !== null) {
            this.name = t.name, this.creator = t.creator, this.#n = t.order;
            for (const n of t.groups) this.#t.set(n.id, new kk_(e, n));
            if (t.baseState === "OFF") for (const n of this.#t.values()) n._setVisible(wnn, !1);
            for (const n of t.on) this.#t.get(n)._setVisible(wnn, !0);
            for (const n of t.off) this.#t.get(n)._setVisible(wnn, !1);
            this.#i = this.getHash();
          }
        }
        #r(t) {
          const e = t.length;
          if (e < 2) return !0;
          const n = t[0];
          for (let i = 1; i < e; i++) {
            const r = t[i];
            let s;
            if (Array.isArray(r)) s = this.#r(r);else {
              if (!this.#t.has(r)) return SC(`Optional content group not found: ${r}`), !0;
              s = this.#t.get(r).visible;
            }
            switch (n) {
              case "And":
                if (!s) return !1;
                break;
              case "Or":
                if (s) return !0;
                break;
              case "Not":
                return !s;
              default:
                return !0;
            }
          }
          return n === "And";
        }
        isVisible(t) {
          if (this.#t.size === 0) return !0;
          if (!t) return bBs("Optional content group not defined."), !0;
          if (t.type === "OCG") return this.#t.has(t.id) ? this.#t.get(t.id).visible : (SC(`Optional content group not found: ${t.id}`), !0);
          if (t.type === "OCMD") {
            if (t.expression) return this.#r(t.expression);
            if (!t.policy || t.policy === "AnyOn") {
              for (const e of t.ids) {
                if (!this.#t.has(e)) return SC(`Optional content group not found: ${e}`), !0;
                if (this.#t.get(e).visible) return !0;
              }
              return !1;
            }
            if (t.policy === "AllOn") {
              for (const e of t.ids) {
                if (!this.#t.has(e)) return SC(`Optional content group not found: ${e}`), !0;
                if (!this.#t.get(e).visible) return !1;
              }
              return !0;
            }
            if (t.policy === "AnyOff") {
              for (const e of t.ids) {
                if (!this.#t.has(e)) return SC(`Optional content group not found: ${e}`), !0;
                if (!this.#t.get(e).visible) return !0;
              }
              return !1;
            }
            if (t.policy === "AllOff") {
              for (const e of t.ids) {
                if (!this.#t.has(e)) return SC(`Optional content group not found: ${e}`), !0;
                if (this.#t.get(e).visible) return !1;
              }
              return !0;
            }
            return SC(`Unknown optional content policy ${t.policy}.`), !0;
          }
          return SC(`Unknown group type ${t.type}.`), !0;
        }
        setVisibility(t, e = !0, n = !0) {
          const i = this.#t.get(t);
          if (i) {
            if (n && e && i.rbGroups.length) for (const r of i.rbGroups) for (const s of r) s !== t && this.#t.get(s)?._setVisible(wnn, !1, !0);
            i._setVisible(wnn, !!e, !0), this.#e = null;
          } else SC(`Optional content group not found: ${t}`);
        }
        setOCGState({
          state: t,
          preserveRB: e
        }) {
          let n;
          for (const i of t) {
            switch (i) {
              case "ON":
              case "OFF":
              case "Toggle":
                n = i;
                continue;
            }
            const r = this.#t.get(i);
            if (r) switch (n) {
              case "ON":
                this.setVisibility(i, !0, e);
                break;
              case "OFF":
                this.setVisibility(i, !1, e);
                break;
              case "Toggle":
                this.setVisibility(i, !r.visible, e);
            }
          }
          this.#e = null;
        }
        get hasInitialVisibility() {
          return this.#i === null || this.getHash() === this.#i;
        }
        getOrder() {
          return this.#t.size ? this.#n ? this.#n.slice() : [...this.#t.keys()] : null;
        }
        getGroup(t) {
          return this.#t.get(t) || null;
        }
        getHash() {
          if (this.#e !== null) return this.#e;
          const t = new x0c();
          for (const [e, n] of this.#t) t.update(`${e}:${n.visible}`);
          return this.#e = t.hexdigest();
        }
        [Symbol.iterator]() {
          return this.#t.entries();
        }
      }, Ck_ = class {
        constructor(t, {
          disableRange: e = !1,
          disableStream: n = !1
        }) {
          FR(t, 'PDFDataTransportStream - missing required "pdfDataRangeTransport" argument.');
          const {
            length: i,
            initialData: r,
            progressiveDone: s,
            contentDispositionFilename: o
          } = t;
          if (this._queuedChunks = [], this._progressiveDone = s, this._contentDispositionFilename = o, r?.length > 0) {
            const a = r instanceof Uint8Array && r.byteLength === r.buffer.byteLength ? r.buffer : new Uint8Array(r).buffer;
            this._queuedChunks.push(a);
          }
          this._pdfDataRangeTransport = t, this._isStreamingSupported = !n, this._isRangeSupported = !e, this._contentLength = i, this._fullRequestReader = null, this._rangeReaders = [], t.addRangeListener((a, l) => {
            this._onReceiveData({
              begin: a,
              chunk: l
            });
          }), t.addProgressListener((a, l) => {
            this._onProgress({
              loaded: a,
              total: l
            });
          }), t.addProgressiveReadListener(a => {
            this._onReceiveData({
              chunk: a
            });
          }), t.addProgressiveDoneListener(() => {
            this._onProgressiveDone();
          }), t.transportReady();
        }
        _onReceiveData({
          begin: t,
          chunk: e
        }) {
          const n = e instanceof Uint8Array && e.byteLength === e.buffer.byteLength ? e.buffer : new Uint8Array(e).buffer;
          t === void 0 ? this._fullRequestReader ? this._fullRequestReader._enqueue(n) : this._queuedChunks.push(n) : FR(this._rangeReaders.some(function (i) {
            return i._begin !== t ? !1 : (i._enqueue(n), !0);
          }), "_onReceiveData - no `PDFDataTransportStreamRangeReader` instance found.");
        }
        get _progressiveDataLength() {
          return this._fullRequestReader?._loaded ?? 0;
        }
        _onProgress(t) {
          t.total === void 0 ? this._rangeReaders[0]?.onProgress?.({
            loaded: t.loaded
          }) : this._fullRequestReader?.onProgress?.({
            loaded: t.loaded,
            total: t.total
          });
        }
        _onProgressiveDone() {
          this._fullRequestReader?.progressiveDone(), this._progressiveDone = !0;
        }
        _removeRangeReader(t) {
          const e = this._rangeReaders.indexOf(t);
          e >= 0 && this._rangeReaders.splice(e, 1);
        }
        getFullReader() {
          FR(!this._fullRequestReader, "PDFDataTransportStream.getFullReader can only be called once.");
          const t = this._queuedChunks;
          return this._queuedChunks = null, new Tk_(this, t, this._progressiveDone, this._contentDispositionFilename);
        }
        getRangeReader(t, e) {
          if (e <= this._progressiveDataLength) return null;
          const n = new Ek_(this, t, e);
          return this._pdfDataRangeTransport.requestDataRange(t, e), this._rangeReaders.push(n), n;
        }
        cancelAllRequests(t) {
          this._fullRequestReader?.cancel(t);
          for (const e of this._rangeReaders.slice(0)) e.cancel(t);
          this._pdfDataRangeTransport.abort();
        }
      }, Tk_ = class {
        constructor(t, e, n = !1, i = null) {
          this._stream = t, this._done = n || !1, this._filename = yBs(i) ? i : null, this._queuedChunks = e || [], this._loaded = 0;
          for (const r of this._queuedChunks) this._loaded += r.byteLength;
          this._requests = [], this._headersReady = Promise.resolve(), t._fullRequestReader = this, this.onProgress = null;
        }
        _enqueue(t) {
          this._done || (this._requests.length > 0 ? this._requests.shift().resolve({
            value: t,
            done: !1
          }) : this._queuedChunks.push(t), this._loaded += t.byteLength);
        }
        get headersReady() {
          return this._headersReady;
        }
        get filename() {
          return this._filename;
        }
        get isRangeSupported() {
          return this._stream._isRangeSupported;
        }
        get isStreamingSupported() {
          return this._stream._isStreamingSupported;
        }
        get contentLength() {
          return this._stream._contentLength;
        }
        async read() {
          if (this._queuedChunks.length > 0) return {
            value: this._queuedChunks.shift(),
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
          this._done = !0;
          for (const e of this._requests) e.resolve({
            value: void 0,
            done: !0
          });
          this._requests.length = 0;
        }
        progressiveDone() {
          this._done || (this._done = !0);
        }
      }, Ek_ = class {
        constructor(t, e, n) {
          this._stream = t, this._begin = e, this._end = n, this._queuedChunk = null, this._requests = [], this._done = !1, this.onProgress = null;
        }
        _enqueue(t) {
          if (!this._done) {
            if (this._requests.length === 0) this._queuedChunk = t;else {
              this._requests.shift().resolve({
                value: t,
                done: !1
              });
              for (const e of this._requests) e.resolve({
                value: void 0,
                done: !0
              });
              this._requests.length = 0;
            }
            this._done = !0, this._stream._removeRangeReader(this);
          }
        }
        get isStreamingSupported() {
          return !1;
        }
        async read() {
          if (this._queuedChunk) {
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
          this._requests.length = 0, this._stream._removeRangeReader(this);
        }
      }, Ik_ = class {
        _responseOrigin = null;
        constructor(t) {
          this.source = t, this.isHttp = /^https?:/i.test(t.url), this.headers = gS_(this.isHttp, t.httpHeaders), this._fullRequestReader = null, this._rangeRequestReaders = [];
        }
        get _progressiveDataLength() {
          return this._fullRequestReader?._loaded ?? 0;
        }
        getFullReader() {
          return FR(!this._fullRequestReader, "PDFFetchStream.getFullReader can only be called once."), this._fullRequestReader = new xk_(this), this._fullRequestReader;
        }
        getRangeReader(t, e) {
          if (e <= this._progressiveDataLength) return null;
          const n = new Ak_(this, t, e);
          return this._rangeRequestReaders.push(n), n;
        }
        cancelAllRequests(t) {
          this._fullRequestReader?.cancel(t);
          for (const e of this._rangeRequestReaders.slice(0)) e.cancel(t);
        }
      }, xk_ = class {
        constructor(t) {
          this._stream = t, this._reader = null, this._loaded = 0, this._filename = null;
          const e = t.source;
          this._withCredentials = e.withCredentials || !1, this._contentLength = e.length, this._headersCapability = Promise.withResolvers(), this._disableRange = e.disableRange || !1, this._rangeChunkSize = e.rangeChunkSize, this._rangeChunkSize || this._disableRange || (this._disableRange = !0), this._abortController = new AbortController(), this._isStreamingSupported = !e.disableStream, this._isRangeSupported = !e.disableRange;
          const n = new Headers(t.headers),
            i = e.url;
          fetch(i, yS_(n, this._withCredentials, this._abortController)).then(r => {
            if (t._responseOrigin = TBs(r.url), !bS_(r.status)) throw Eji(r.status, i);
            this._reader = r.body.getReader(), this._headersCapability.resolve();
            const s = r.headers,
              {
                allowRangeRequests: o,
                suggestedLength: a
              } = vS_({
                responseHeaders: s,
                isHttp: t.isHttp,
                rangeChunkSize: this._rangeChunkSize,
                disableRange: this._disableRange
              });
            this._isRangeSupported = o, this._contentLength = a || this._contentLength, this._filename = _S_(s), !this._isStreamingSupported && this._isRangeSupported && this.cancel(new fXe("Streaming is disabled."));
          }).catch(this._headersCapability.reject), this.onProgress = null;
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
            value: t,
            done: e
          } = await this._reader.read();
          return e ? {
            value: t,
            done: e
          } : (this._loaded += t.byteLength, this.onProgress?.({
            loaded: this._loaded,
            total: this._contentLength
          }), {
            value: SS_(t),
            done: !1
          });
        }
        cancel(t) {
          this._reader?.cancel(t), this._abortController.abort();
        }
      }, Ak_ = class {
        constructor(t, e, n) {
          this._stream = t, this._reader = null, this._loaded = 0;
          const i = t.source;
          this._withCredentials = i.withCredentials || !1, this._readCapability = Promise.withResolvers(), this._isStreamingSupported = !i.disableStream, this._abortController = new AbortController();
          const r = new Headers(t.headers);
          r.append("Range", `bytes=${e}-${n - 1}`);
          const s = i.url;
          fetch(s, yS_(r, this._withCredentials, this._abortController)).then(o => {
            const a = TBs(o.url);
            if (a !== t._responseOrigin) throw new Error(`Expected range response-origin "${a}" to match "${t._responseOrigin}".`);
            if (!bS_(o.status)) throw Eji(o.status, s);
            this._readCapability.resolve(), this._reader = o.body.getReader();
          }).catch(this._readCapability.reject), this.onProgress = null;
        }
        get isStreamingSupported() {
          return this._isStreamingSupported;
        }
        async read() {
          await this._readCapability.promise;
          const {
            value: t,
            done: e
          } = await this._reader.read();
          return e ? {
            value: t,
            done: e
          } : (this._loaded += t.byteLength, this.onProgress?.({
            loaded: this._loaded
          }), {
            value: SS_(t),
            done: !1
          });
        }
        cancel(t) {
          this._reader?.cancel(t), this._abortController.abort();
        }
      }, Rk_ = class {
        _responseOrigin = null;
        constructor({
          url: t,
          httpHeaders: e,
          withCredentials: n
        }) {
          this.url = t, this.isHttp = /^https?:/i.test(t), this.headers = gS_(this.isHttp, e), this.withCredentials = n || !1, this.currXhrId = 0, this.pendingRequests = Object.create(null);
        }
        request(t) {
          const e = new XMLHttpRequest(),
            n = this.currXhrId++,
            i = this.pendingRequests[n] = {
              xhr: e
            };
          e.open("GET", this.url), e.withCredentials = this.withCredentials;
          for (const [r, s] of this.headers) e.setRequestHeader(r, s);
          return this.isHttp && "begin" in t && "end" in t ? (e.setRequestHeader("Range", `bytes=${t.begin}-${t.end - 1}`), i.expectedStatus = 206) : i.expectedStatus = 200, e.responseType = "arraybuffer", FR(t.onError, "Expected `onError` callback to be provided."), e.onerror = () => {
            t.onError(e.status);
          }, e.onreadystatechange = this.onStateChange.bind(this, n), e.onprogress = this.onProgress.bind(this, n), i.onHeadersReceived = t.onHeadersReceived, i.onDone = t.onDone, i.onError = t.onError, i.onProgress = t.onProgress, e.send(null), n;
        }
        onProgress(t, e) {
          const n = this.pendingRequests[t];
          n && n.onProgress?.(e);
        }
        onStateChange(t, e) {
          const n = this.pendingRequests[t];
          if (!n) return;
          const i = n.xhr;
          if (i.readyState >= 2 && n.onHeadersReceived && (n.onHeadersReceived(), delete n.onHeadersReceived), i.readyState !== 4 || !(t in this.pendingRequests)) return;
          if (delete this.pendingRequests[t], i.status === 0 && this.isHttp) {
            n.onError(i.status);
            return;
          }
          const r = i.status || 200;
          if (!(r === 200 && n.expectedStatus === 206) && r !== n.expectedStatus) {
            n.onError(i.status);
            return;
          }
          const s = (function (a) {
            const l = a.response;
            return typeof l != "string" ? l : kji(l).buffer;
          })(i);
          if (r === 206) {
            const o = i.getResponseHeader("Content-Range"),
              a = /bytes (\d+)-(\d+)\/(\d+)/.exec(o);
            a ? n.onDone({
              begin: parseInt(a[1], 10),
              chunk: s
            }) : (SC('Missing or invalid "Content-Range" header.'), n.onError(0));
          } else s ? n.onDone({
            begin: 0,
            chunk: s
          }) : n.onError(i.status);
        }
        getRequestXhr(t) {
          return this.pendingRequests[t].xhr;
        }
        isPendingRequest(t) {
          return t in this.pendingRequests;
        }
        abortRequest(t) {
          const e = this.pendingRequests[t].xhr;
          delete this.pendingRequests[t], e.abort();
        }
      }, Pk_ = class {
        constructor(t) {
          this._source = t, this._manager = new Rk_(t), this._rangeChunkSize = t.rangeChunkSize, this._fullRequestReader = null, this._rangeRequestReaders = [];
        }
        _onRangeRequestReaderClosed(t) {
          const e = this._rangeRequestReaders.indexOf(t);
          e >= 0 && this._rangeRequestReaders.splice(e, 1);
        }
        getFullReader() {
          return FR(!this._fullRequestReader, "PDFNetworkStream.getFullReader can only be called once."), this._fullRequestReader = new Mk_(this._manager, this._source), this._fullRequestReader;
        }
        getRangeReader(t, e) {
          const n = new Dk_(this._manager, t, e);
          return n.onClosed = this._onRangeRequestReaderClosed.bind(this), this._rangeRequestReaders.push(n), n;
        }
        cancelAllRequests(t) {
          this._fullRequestReader?.cancel(t);
          for (const e of this._rangeRequestReaders.slice(0)) e.cancel(t);
        }
      }