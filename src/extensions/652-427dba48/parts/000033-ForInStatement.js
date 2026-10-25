for (const t in O) void 0 !== Gi.prototype[t] && (Gi.prototype[O[t]] = Gi.prototype[t]);
    class Wi {
      #As;
      #_s;
      #Ss;
      static strings = ["fontFamily", "fontWeight", "italicAngle"];
      static write(t) {
        const e = new TextEncoder(),
          i = {};
        let s = 0;
        for (const n of Wi.strings) {
          const r = e.encode(t[n]);
          i[n] = r, s += 4 + r.length;
        }
        const n = new ArrayBuffer(s),
          r = new Uint8Array(n),
          a = new DataView(n);
        let o = 0;
        for (const t of Wi.strings) {
          const e = i[t],
            s = e.length;
          a.setUint32(o, s), r.set(e, o + 4), o += 4 + s;
        }
        return Y(o === n.byteLength, "CssFontInfo.write: Buffer overflow"), n;
      }
      constructor(t) {
        this.#As = t, this.#_s = new DataView(this.#As), this.#Ss = new TextDecoder();
      }
      #Es(t) {
        Y(t < Wi.strings.length, "Invalid string index");
        let e = 0;
        for (let i = 0; i < t; i++) e += this.#_s.getUint32(e) + 4;
        const i = this.#_s.getUint32(e);
        return this.#Ss.decode(new Uint8Array(this.#As, e + 4, i));
      }
      get fontFamily() {
        return this.#Es(0);
      }
      get fontWeight() {
        return this.#Es(1);
      }
      get italicAngle() {
        return this.#Es(2);
      }
    }
    class qi {
      #As;
      #_s;
      #Ss;
      static strings = ["css", "loadedName", "baseFontName", "src"];
      static write(t) {
        const e = new TextEncoder(),
          i = {};
        let s = 0;
        for (const n of qi.strings) {
          const r = e.encode(t[n]);
          i[n] = r, s += 4 + r.length;
        }
        s += 4;
        let n,
          r,
          a = 1 + s;
        t.style && (n = e.encode(t.style.style), r = e.encode(t.style.weight), a += 4 + n.length + 4 + r.length);
        const o = new ArrayBuffer(a),
          l = new Uint8Array(o),
          h = new DataView(o);
        let c = 0;
        h.setUint8(c++, t.guessFallback ? 1 : 0), h.setUint32(c, 0), c += 4, s = 0;
        for (const t of qi.strings) {
          const e = i[t],
            n = e.length;
          s += 4 + n, h.setUint32(c, n), l.set(e, c + 4), c += 4 + n;
        }
        return h.setUint32(c - s - 4, s), t.style && (h.setUint32(c, n.length), l.set(n, c + 4), c += 4 + n.length, h.setUint32(c, r.length), l.set(r, c + 4), c += 4 + r.length), Y(c <= o.byteLength, "SubstitionInfo.write: Buffer overflow"), o.transferToFixedLength(c);
      }
      constructor(t) {
        this.#As = t, this.#_s = new DataView(this.#As), this.#Ss = new TextDecoder();
      }
      get guessFallback() {
        return 0 !== this.#_s.getUint8(0);
      }
      #Es(t) {
        Y(t < qi.strings.length, "Invalid string index");
        let e = 5;
        for (let i = 0; i < t; i++) e += this.#_s.getUint32(e) + 4;
        const i = this.#_s.getUint32(e);
        return this.#Ss.decode(new Uint8Array(this.#As, e + 4, i));
      }
      get css() {
        return this.#Es(0);
      }
      get loadedName() {
        return this.#Es(1);
      }
      get baseFontName() {
        return this.#Es(2);
      }
      get src() {
        return this.#Es(3);
      }
      get style() {
        let t = 1;
        t += 4 + this.#_s.getUint32(t);
        const e = this.#_s.getUint32(t),
          i = this.#Ss.decode(new Uint8Array(this.#As, t + 4, e));
        t += 4 + e;
        const s = this.#_s.getUint32(t);
        return {
          style: i,
          weight: this.#Ss.decode(new Uint8Array(this.#As, t + 4, s))
        };
      }
    }
    class Xi {
      static bools = ["black", "bold", "disableFontFace", "fontExtraProperties", "isInvalidPDFjsFont", "isType3Font", "italic", "missingFile", "remeasure", "vertical"];
      static numbers = ["ascent", "defaultWidth", "descent"];
      static strings = ["fallbackName", "loadedName", "mimetype", "name"];
      static #Cs = Math.ceil(2 * this.bools.length / 8);
      static #Ts = this.#Cs + 8 * this.numbers.length;
      static #Ms = this.#Ts + 1 + 8;
      static #ks = this.#Ms + 1 + 48;
      static #Ds = this.#ks + 1 + 6;
      #As;
      #Ss;
      #_s;
      constructor({
        data: t,
        extra: e
      }) {
        this.#As = t, this.#Ss = new TextDecoder(), this.#_s = new DataView(this.#As), e && Object.assign(this, e);
      }
      #Ps(t) {
        Y(t < Xi.bools.length, "Invalid boolean index");
        const e = Math.floor(t / 4),
          i = 2 * t % 8,
          s = this.#_s.getUint8(e) >> i & 3;
        return 0 === s ? void 0 : 2 === s;
      }
      get black() {
        return this.#Ps(0);
      }
      get bold() {
        return this.#Ps(1);
      }
      get disableFontFace() {
        return this.#Ps(2);
      }
      get fontExtraProperties() {
        return this.#Ps(3);
      }
      get isInvalidPDFjsFont() {
        return this.#Ps(4);
      }
      get isType3Font() {
        return this.#Ps(5);
      }
      get italic() {
        return this.#Ps(6);
      }
      get missingFile() {
        return this.#Ps(7);
      }
      get remeasure() {
        return this.#Ps(8);
      }
      get vertical() {
        return this.#Ps(9);
      }
      #Is(t) {
        return Y(t < Xi.numbers.length, "Invalid number index"), this.#_s.getFloat64(Xi.#Cs + 8 * t);
      }
      get ascent() {
        return this.#Is(0);
      }
      get defaultWidth() {
        return this.#Is(1);
      }
      get descent() {
        return this.#Is(2);
      }
      get bbox() {
        let t = Xi.#Ts;
        if (0 === this.#_s.getUint8(t)) return;
        t += 1;
        const e = [];
        for (let i = 0; i < 4; i++) e.push(this.#_s.getInt16(t, !0)), t += 2;
        return e;
      }
      get fontMatrix() {
        let t = Xi.#Ms;
        if (0 === this.#_s.getUint8(t)) return;
        t += 1;
        const e = [];
        for (let i = 0; i < 6; i++) e.push(this.#_s.getFloat64(t, !0)), t += 8;
        return e;
      }
      get defaultVMetrics() {
        let t = Xi.#ks;
        if (0 === this.#_s.getUint8(t)) return;
        t += 1;
        const e = [];
        for (let i = 0; i < 3; i++) e.push(this.#_s.getInt16(t, !0)), t += 2;
        return e;
      }
      #Es(t) {
        Y(t < Xi.strings.length, "Invalid string index");
        let e = Xi.#Ds + 4;
        for (let i = 0; i < t; i++) e += this.#_s.getUint32(e) + 4;
        const i = this.#_s.getUint32(e),
          s = new Uint8Array(i);
        return s.set(new Uint8Array(this.#As, e + 4, i)), this.#Ss.decode(s);
      }
      get fallbackName() {
        return this.#Es(0);
      }
      get loadedName() {
        return this.#Es(1);
      }
      get mimetype() {
        return this.#Es(2);
      }
      get name() {
        return this.#Es(3);
      }
      get data() {
        let t = Xi.#Ds;
        t += 4 + this.#_s.getUint32(t);
        t += 4 + this.#_s.getUint32(t);
        t += 4 + this.#_s.getUint32(t);
        const e = this.#_s.getUint32(t);
        if (0 !== e) return new Uint8Array(this.#As, t + 4, e);
      }
      clearData() {
        let t = Xi.#Ds;
        t += 4 + this.#_s.getUint32(t);
        t += 4 + this.#_s.getUint32(t);
        t += 4 + this.#_s.getUint32(t);
        const e = this.#_s.getUint32(t);
        new Uint8Array(this.#As, t + 4, e).fill(0), this.#_s.setUint32(t, 0);
      }
      get cssFontInfo() {
        let t = Xi.#Ds;
        t += 4 + this.#_s.getUint32(t);
        t += 4 + this.#_s.getUint32(t);
        const e = this.#_s.getUint32(t);
        if (0 === e) return null;
        const i = new Uint8Array(e);
        return i.set(new Uint8Array(this.#As, t + 4, e)), new Wi(i.buffer);
      }
      get systemFontInfo() {
        let t = Xi.#Ds;
        t += 4 + this.#_s.getUint32(t);
        const e = this.#_s.getUint32(t);
        if (0 === e) return null;
        const i = new Uint8Array(e);
        return i.set(new Uint8Array(this.#As, t + 4, e)), new qi(i.buffer);
      }
      static write(t) {
        const e = t.systemFontInfo ? qi.write(t.systemFontInfo) : null,
          i = t.cssFontInfo ? Wi.write(t.cssFontInfo) : null,
          s = new TextEncoder(),
          n = {};
        let r = 0;
        for (const e of Xi.strings) n[e] = s.encode(t[e]), r += 4 + n[e].length;
        const a = Xi.#Ds + 4 + r + 4 + (e ? e.byteLength : 0) + 4 + (i ? i.byteLength : 0) + 4 + (t.data ? t.data.length : 0),
          o = new ArrayBuffer(a),
          l = new Uint8Array(o),
          h = new DataView(o);
        let c = 0;
        const d = Xi.bools.length;
        let u = 0,
          p = 0;
        for (let e = 0; e < d; e++) {
          const i = t[Xi.bools[e]];
          u |= (void 0 === i ? 0 : i ? 2 : 1) << p, p += 2, 8 !== p && e !== d - 1 || (h.setUint8(c++, u), u = 0, p = 0);
        }
        Y(c === Xi.#Cs, "FontInfo.write: Boolean properties offset mismatch");
        for (const e of Xi.numbers) h.setFloat64(c, t[e]), c += 8;
        if (Y(c === Xi.#Ts, "FontInfo.write: Number properties offset mismatch"), t.bbox) {
          h.setUint8(c++, 4);
          for (const e of t.bbox) h.setInt16(c, e, !0), c += 2;
        } else h.setUint8(c++, 0), c += 8;
        if (Y(c === Xi.#Ms, "FontInfo.write: BBox properties offset mismatch"), t.fontMatrix) {
          h.setUint8(c++, 6);
          for (const e of t.fontMatrix) h.setFloat64(c, e, !0), c += 8;
        } else h.setUint8(c++, 0), c += 48;
        if (Y(c === Xi.#ks, "FontInfo.write: FontMatrix properties offset mismatch"), t.defaultVMetrics) {
          h.setUint8(c++, 1);
          for (const e of t.defaultVMetrics) h.setInt16(c, e, !0), c += 2;
        } else h.setUint8(c++, 0), c += 6;
        Y(c === Xi.#Ds, "FontInfo.write: DefaultVMetrics properties offset mismatch"), h.setUint32(Xi.#Ds, 0), c += 4;
        for (const t of Xi.strings) {
          const e = n[t],
            i = e.length;
          h.setUint32(c, i), l.set(e, c + 4), c += 4 + i;
        }
        if (h.setUint32(Xi.#Ds, c - Xi.#Ds - 4), e) {
          const t = e.byteLength;
          h.setUint32(c, t), Y(c + 4 + t <= o.byteLength, "FontInfo.write: Buffer overflow at systemFontInfo"), l.set(new Uint8Array(e), c + 4), c += 4 + t;
        } else h.setUint32(c, 0), c += 4;
        if (i) {
          const t = i.byteLength;
          h.setUint32(c, t), Y(c + 4 + t <= o.byteLength, "FontInfo.write: Buffer overflow at cssFontInfo"), l.set(new Uint8Array(i), c + 4), c += 4 + t;
        } else h.setUint32(c, 0), c += 4;
        return void 0 === t.data ? (h.setUint32(c, 0), c += 4) : (h.setUint32(c, t.data.length), l.set(t.data, c + 4), c += 4 + t.data.length), Y(c <= o.byteLength, "FontInfo.write: Buffer overflow"), o.transferToFixedLength(c);
      }
    }
    class Yi {
      static #Rs = null;
      static #Ls = "";
      static get workerPort() {
        return this.#Rs;
      }
      static set workerPort(t) {
        if (!("undefined" != typeof Worker && t instanceof Worker) && null !== t) throw new Error("Invalid `workerPort` type.");
        this.#Rs = t;
      }
      static get workerSrc() {
        return this.#Ls;
      }
      static set workerSrc(t) {
        if ("string" != typeof t) throw new Error("Invalid `workerSrc` type.");
        this.#Ls = t;
      }
    }
    class Ki {
      #Bs;
      #Fs;
      constructor({
        parsedData: t,
        rawData: e
      }) {
        this.#Bs = t, this.#Fs = e;
      }
      getRaw() {
        return this.#Fs;
      }
      get(t) {
        return this.#Bs.get(t) ?? null;
      }
      [Symbol.iterator]() {
        return this.#Bs.entries();
      }
    }
    const Qi = Symbol("INTERNAL");
    class Ji {
      #Os = !1;
      #Ns = !1;
      #Us = !1;
      #zs = !0;
      constructor(t, {
        name: e,
        intent: i,
        usage: s,
        rbGroups: n
      }) {
        this.#Os = !!(t & d), this.#Ns = !!(t & u), this.name = e, this.intent = i, this.usage = s, this.rbGroups = n;
      }
      get visible() {
        if (this.#Us) return this.#zs;
        if (!this.#zs) return !1;
        const {
          print: t,
          view: e
        } = this.usage;
        return this.#Os ? "OFF" !== e?.viewState : !this.#Ns || "OFF" !== t?.printState;
      }
      _setVisible(t, e, i = !1) {
        t !== Qi && X("Internal method `_setVisible` called."), this.#Us = i, this.#zs = e;
      }
    }
    class Zi {
      #Hs = null;
      #js = new Map();
      #$s = null;
      #Vs = null;
      constructor(t, e = d) {
        if (this.renderingIntent = e, this.name = null, this.creator = null, null !== t) {
          this.name = t.name, this.creator = t.creator, this.#Vs = t.order;
          for (const i of t.groups) this.#js.set(i.id, new Ji(e, i));
          if ("OFF" === t.baseState) for (const t of this.#js.values()) t._setVisible(Qi, !1);
          for (const e of t.on) this.#js.get(e)._setVisible(Qi, !0);
          for (const e of t.off) this.#js.get(e)._setVisible(Qi, !1);
          this.#$s = this.getHash();
        }
      }
      #Gs(t) {
        const e = t.length;
        if (e < 2) return !0;
        const i = t[0];
        for (let s = 1; s < e; s++) {
          const e = t[s];
          let n;
          if (Array.isArray(e)) n = this.#Gs(e);else {
            if (!this.#js.has(e)) return q(`Optional content group not found: ${e}`), !0;
            n = this.#js.get(e).visible;
          }
          switch (i) {
            case "And":
              if (!n) return !1;
              break;
            case "Or":
              if (n) return !0;
              break;
            case "Not":
              return !n;
            default:
              return !0;
          }
        }
        return "And" === i;
      }
      isVisible(t) {
        if (0 === this.#js.size) return !0;
        if (!t) return W("Optional content group not defined."), !0;
        if ("OCG" === t.type) return this.#js.has(t.id) ? this.#js.get(t.id).visible : (q(`Optional content group not found: ${t.id}`), !0);
        if ("OCMD" === t.type) {
          if (t.expression) return this.#Gs(t.expression);
          if (!t.policy || "AnyOn" === t.policy) {
            for (const e of t.ids) {
              if (!this.#js.has(e)) return q(`Optional content group not found: ${e}`), !0;
              if (this.#js.get(e).visible) return !0;
            }
            return !1;
          }
          if ("AllOn" === t.policy) {
            for (const e of t.ids) {
              if (!this.#js.has(e)) return q(`Optional content group not found: ${e}`), !0;
              if (!this.#js.get(e).visible) return !1;
            }
            return !0;
          }
          if ("AnyOff" === t.policy) {
            for (const e of t.ids) {
              if (!this.#js.has(e)) return q(`Optional content group not found: ${e}`), !0;
              if (!this.#js.get(e).visible) return !0;
            }
            return !1;
          }
          if ("AllOff" === t.policy) {
            for (const e of t.ids) {
              if (!this.#js.has(e)) return q(`Optional content group not found: ${e}`), !0;
              if (this.#js.get(e).visible) return !1;
            }
            return !0;
          }
          return q(`Unknown optional content policy ${t.policy}.`), !0;
        }
        return q(`Unknown group type ${t.type}.`), !0;
      }
      setVisibility(t, e = !0, i = !0) {
        const s = this.#js.get(t);
        if (s) {
          if (i && e && s.rbGroups.length) for (const e of s.rbGroups) for (const i of e) i !== t && this.#js.get(i)?._setVisible(Qi, !1, !0);
          s._setVisible(Qi, !!e, !0), this.#Hs = null;
        } else q(`Optional content group not found: ${t}`);
      }
      setOCGState({
        state: t,
        preserveRB: e
      }) {
        let i;
        for (const s of t) {
          switch (s) {
            case "ON":
            case "OFF":
            case "Toggle":
              i = s;
              continue;
          }
          const t = this.#js.get(s);
          if (t) switch (i) {
            case "ON":
              this.setVisibility(s, !0, e);
              break;
            case "OFF":
              this.setVisibility(s, !1, e);
              break;
            case "Toggle":
              this.setVisibility(s, !t.visible, e);
          }
        }
        this.#Hs = null;
      }
      get hasInitialVisibility() {
        return null === this.#$s || this.getHash() === this.#$s;
      }
      getOrder() {
        return this.#js.size ? this.#Vs ? this.#Vs.slice() : [...this.#js.keys()] : null;
      }
      getGroup(t) {
        return this.#js.get(t) || null;
      }
      getHash() {
        if (null !== this.#Hs) return this.#Hs;
        const t = new ge();
        for (const [e, i] of this.#js) t.update(`${e}:${i.visible}`);
        return this.#Hs = t.hexdigest();
      }
      [Symbol.iterator]() {
        return this.#js.entries();
      }
    }
    class ts {
      constructor(t, {
        disableRange: e = !1,
        disableStream: i = !1
      }) {
        Y(t, 'PDFDataTransportStream - missing required "pdfDataRangeTransport" argument.');
        const {
          length: s,
          initialData: n,
          progressiveDone: r,
          contentDispositionFilename: a
        } = t;
        if (this._queuedChunks = [], this._progressiveDone = r, this._contentDispositionFilename = a, n?.length > 0) {
          const t = n instanceof Uint8Array && n.byteLength === n.buffer.byteLength ? n.buffer : new Uint8Array(n).buffer;
          this._queuedChunks.push(t);
        }
        this._pdfDataRangeTransport = t, this._isStreamingSupported = !i, this._isRangeSupported = !e, this._contentLength = s, this._fullRequestReader = null, this._rangeReaders = [], t.addRangeListener((t, e) => {
          this._onReceiveData({
            begin: t,
            chunk: e
          });
        }), t.addProgressListener((t, e) => {
          this._onProgress({
            loaded: t,
            total: e
          });
        }), t.addProgressiveReadListener(t => {
          this._onReceiveData({
            chunk: t
          });
        }), t.addProgressiveDoneListener(() => {
          this._onProgressiveDone();
        }), t.transportReady();
      }
      _onReceiveData({
        begin: t,
        chunk: e
      }) {
        const i = e instanceof Uint8Array && e.byteLength === e.buffer.byteLength ? e.buffer : new Uint8Array(e).buffer;
        if (void 0 === t) this._fullRequestReader ? this._fullRequestReader._enqueue(i) : this._queuedChunks.push(i);else {
          Y(this._rangeReaders.some((function (e) {
            return e._begin === t && (e._enqueue(i), !0);
          })), "_onReceiveData - no `PDFDataTransportStreamRangeReader` instance found.");
        }
      }
      get _progressiveDataLength() {
        return this._fullRequestReader?._loaded ?? 0;
      }
      _onProgress(t) {
        void 0 === t.total ? this._rangeReaders[0]?.onProgress?.({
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
        Y(!this._fullRequestReader, "PDFDataTransportStream.getFullReader can only be called once.");
        const t = this._queuedChunks;
        return this._queuedChunks = null, new es(this, t, this._progressiveDone, this._contentDispositionFilename);
      }
      getRangeReader(t, e) {
        if (e <= this._progressiveDataLength) return null;
        const i = new is(this, t, e);
        return this._pdfDataRangeTransport.requestDataRange(t, e), this._rangeReaders.push(i), i;
      }
      cancelAllRequests(t) {
        this._fullRequestReader?.cancel(t);
        for (const e of this._rangeReaders.slice(0)) e.cancel(t);
        this._pdfDataRangeTransport.abort();
      }
    }
    class es {
      constructor(t, e, i = !1, s = null) {
        this._stream = t, this._done = i || !1, this._filename = Ct(s) ? s : null, this._queuedChunks = e || [], this._loaded = 0;
        for (const t of this._queuedChunks) this._loaded += t.byteLength;
        this._requests = [], this._headersReady = Promise.resolve(), t._fullRequestReader = this, this.onProgress = null;
      }
      _enqueue(t) {
        if (!this._done) {
          if (this._requests.length > 0) {
            this._requests.shift().resolve({
              value: t,
              done: !1
            });
          } else this._queuedChunks.push(t);
          this._loaded += t.byteLength;
        }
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
        if (this._queuedChunks.length > 0) {
          return {
            value: this._queuedChunks.shift(),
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
        this._requests.length = 0;
      }
      progressiveDone() {
        this._done || (this._done = !0);
      }
    }
    class is {
      constructor(t, e, i) {
        this._stream = t, this._begin = e, this._end = i, this._queuedChunk = null, this._requests = [], this._done = !1, this.onProgress = null;
      }
      _enqueue(t) {
        if (!this._done) {
          if (0 === this._requests.length) this._queuedChunk = t;else {
            this._requests.shift().resolve({
              value: t,
              done: !1
            });
            for (const t of this._requests) t.resolve({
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
        this._requests.length = 0, this._stream._removeRangeReader(this);
      }
    }
    function ss(t, e) {
      const i = new Headers();
      if (!t || !e || "object" != typeof e) return i;
      for (const t in e) {
        const s = e[t];
        void 0 !== s && i.append(t, s);
      }
      return i;
    }
    function ns(t) {
      return URL.parse(t)?.origin ?? null;
    }
    function rs({
      responseHeaders: t,
      isHttp: e,
      rangeChunkSize: i,
      disableRange: s
    }) {
      const n = {
          allowRangeRequests: !1,
          suggestedLength: void 0
        },
        r = parseInt(t.get("Content-Length"), 10);
      if (!Number.isInteger(r)) return n;
      if (n.suggestedLength = r, r <= 2 * i) return n;
      if (s || !e) return n;
      if ("bytes" !== t.get("Accept-Ranges")) return n;
      return "identity" !== (t.get("Content-Encoding") || "identity") || (n.allowRangeRequests = !0), n;
    }
    function as(t) {
      const e = t.get("Content-Disposition");
      if (e) {
        let t = function (t) {
          let e = !0,
            i = s("filename\\*", "i").exec(t);
          if (i) {
            i = i[1];
            let t = a(i);
            return t = unescape(t), t = o(t), t = l(t), r(t);
          }
          if (i = function (t) {
            const e = [];
            let i;
            const n = s("filename\\*((?!0\\d)\\d+)(\\*?)", "ig");
            for (; null !== (i = n.exec(t));) {
              let [, t, s, n] = i;
              if (t = parseInt(t, 10), t in e) {
                if (0 === t) break;
              } else e[t] = [s, n];
            }
            const r = [];
            for (let t = 0; t < e.length && t in e; ++t) {
              let [i, s] = e[t];
              s = a(s), i && (s = unescape(s), 0 === t && (s = o(s))), r.push(s);
            }
            return r.join("");
          }(t), i) return r(l(i));
          if (i = s("filename", "i").exec(t), i) {
            i = i[1];
            let t = a(i);
            return t = l(t), r(t);
          }
          function s(t, e) {
            return new RegExp("(?:^|;)\\s*" + t + '\\s*=\\s*([^";\\s][^;\\s]*|"(?:[^"\\\\]|\\\\"?)+"?)', e);
          }
          function n(t, i) {
            if (t) {
              if (!/^[\x00-\xFF]+$/.test(i)) return i;
              try {
                const s = new TextDecoder(t, {
                    fatal: !0
                  }),
                  n = ot(i);
                i = s.decode(n), e = !1;
              } catch {}
            }
            return i;
          }
          function r(t) {
            return e && /[\x80-\xff]/.test(t) && (t = n("utf-8", t), e && (t = n("iso-8859-1", t))), t;
          }
          function a(t) {
            if (t.startsWith('"')) {
              const e = t.slice(1).split('\\"');
              for (let t = 0; t < e.length; ++t) {
                const i = e[t].indexOf('"');
                -1 !== i && (e[t] = e[t].slice(0, i), e.length = t + 1), e[t] = e[t].replaceAll(/\\(.)/g, "$1");
              }
              t = e.join('"');
            }
            return t;
          }
          function o(t) {
            const e = t.indexOf("'");
            return -1 === e ? t : n(t.slice(0, e), t.slice(e + 1).replace(/^[^']*'/, ""));
          }
          function l(t) {
            return !t.startsWith("=?") || /[\x00-\x19\x80-\xff]/.test(t) ? t : t.replaceAll(/=\?([\w-]*)\?([QqBb])\?((?:[^?]|\?(?!=))*)\?=/g, (function (t, e, i, s) {
              if ("q" === i || "Q" === i) return n(e, s = (s = s.replaceAll("_", " ")).replaceAll(/=([0-9a-fA-F]{2})/g, (function (t, e) {
                return String.fromCharCode(parseInt(e, 16));
              })));
              try {
                s = atob(s);
              } catch {}
              return n(e, s);
            }));
          }
          return "";
        }(e);
        if (t.includes("%")) try {
          t = decodeURIComponent(t);
        } catch {}
        if (Ct(t)) return t;
      }
      return null;
    }
    function os(t, e) {
      return new st(`Unexpected server response (${t}) while retrieving PDF "${e}".`, t, 404 === t || 0 === t && e.startsWith("file:"));
    }
    function ls(t) {
      return 200 === t || 206 === t;
    }
    function hs(t, e, i) {
      return {
        method: "GET",
        headers: t,
        signal: i.signal,
        mode: "cors",
        credentials: e ? "include" : "same-origin",
        redirect: "follow"
      };
    }
    function cs(t) {
      return t instanceof Uint8Array ? t.buffer : t instanceof ArrayBuffer ? t : (q(`getArrayBuffer - unexpected data format: ${t}`), new Uint8Array(t).buffer);
    }
    class ds {
      _responseOrigin = null;
      constructor(t) {
        this.source = t, this.isHttp = /^https?:/i.test(t.url), this.headers = ss(this.isHttp, t.httpHeaders), this._fullRequestReader = null, this._rangeRequestReaders = [];
      }
      get _progressiveDataLength() {
        return this._fullRequestReader?._loaded ?? 0;
      }
      getFullReader() {
        return Y(!this._fullRequestReader, "PDFFetchStream.getFullReader can only be called once."), this._fullRequestReader = new us(this), this._fullRequestReader;
      }
      getRangeReader(t, e) {
        if (e <= this._progressiveDataLength) return null;
        const i = new ps(this, t, e);
        return this._rangeRequestReaders.push(i), i;
      }
      cancelAllRequests(t) {
        this._fullRequestReader?.cancel(t);
        for (const e of this._rangeRequestReaders.slice(0)) e.cancel(t);
      }
    }
    class us {
      constructor(t) {
        this._stream = t, this._reader = null, this._loaded = 0, this._filename = null;
        const e = t.source;
        this._withCredentials = e.withCredentials || !1, this._contentLength = e.length, this._headersCapability = Promise.withResolvers(), this._disableRange = e.disableRange || !1, this._rangeChunkSize = e.rangeChunkSize, this._rangeChunkSize || this._disableRange || (this._disableRange = !0), this._abortController = new AbortController(), this._isStreamingSupported = !e.disableStream, this._isRangeSupported = !e.disableRange;
        const i = new Headers(t.headers),
          s = e.url;
        fetch(s, hs(i, this._withCredentials, this._abortController)).then(e => {
          if (t._responseOrigin = ns(e.url), !ls(e.status)) throw os(e.status, s);
          this._reader = e.body.getReader(), this._headersCapability.resolve();
          const i = e.headers,
            {
              allowRangeRequests: n,
              suggestedLength: r
            } = rs({
              responseHeaders: i,
              isHttp: t.isHttp,
              rangeChunkSize: this._rangeChunkSize,
              disableRange: this._disableRange
            });
          this._isRangeSupported = n, this._contentLength = r || this._contentLength, this._filename = as(i), !this._isStreamingSupported && this._isRangeSupported && this.cancel(new rt("Streaming is disabled."));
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
          value: cs(t),
          done: !1
        });
      }
      cancel(t) {
        this._reader?.cancel(t), this._abortController.abort();
      }
    }
    class ps {
      constructor(t, e, i) {
        this._stream = t, this._reader = null, this._loaded = 0;
        const s = t.source;
        this._withCredentials = s.withCredentials || !1, this._readCapability = Promise.withResolvers(), this._isStreamingSupported = !s.disableStream, this._abortController = new AbortController();
        const n = new Headers(t.headers);
        n.append("Range", `bytes=${e}-${i - 1}`);
        const r = s.url;
        fetch(r, hs(n, this._withCredentials, this._abortController)).then(e => {
          const i = ns(e.url);
          if (i !== t._responseOrigin) throw new Error(`Expected range response-origin "${i}" to match "${t._responseOrigin}".`);
          if (!ls(e.status)) throw os(e.status, r);
          this._readCapability.resolve(), this._reader = e.body.getReader();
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
          value: cs(t),
          done: !1
        });
      }
      cancel(t) {
        this._reader?.cancel(t), this._abortController.abort();
      }
    }
    class gs {
      _responseOrigin = null;
      constructor({
        url: t,
        httpHeaders: e,
        withCredentials: i
      }) {
        this.url = t, this.isHttp = /^https?:/i.test(t), this.headers = ss(this.isHttp, e), this.withCredentials = i || !1, this.currXhrId = 0, this.pendingRequests = Object.create(null);
      }
      request(t) {
        const e = new XMLHttpRequest(),
          i = this.currXhrId++,
          s = this.pendingRequests[i] = {
            xhr: e
          };
        e.open("GET", this.url), e.withCredentials = this.withCredentials;
        for (const [t, i] of this.headers) e.setRequestHeader(t, i);
        return this.isHttp && "begin" in t && "end" in t ? (e.setRequestHeader("Range", `bytes=${t.begin}-${t.end - 1}`), s.expectedStatus = 206) : s.expectedStatus = 200, e.responseType = "arraybuffer", Y(t.onError, "Expected `onError` callback to be provided."), e.onerror = () => {
          t.onError(e.status);
        }, e.onreadystatechange = this.onStateChange.bind(this, i), e.onprogress = this.onProgress.bind(this, i), s.onHeadersReceived = t.onHeadersReceived, s.onDone = t.onDone, s.onError = t.onError, s.onProgress = t.onProgress, e.send(null), i;
      }
      onProgress(t, e) {
        const i = this.pendingRequests[t];
        i && i.onProgress?.(e);
      }
      onStateChange(t, e) {
        const i = this.pendingRequests[t];
        if (!i) return;
        const s = i.xhr;
        if (s.readyState >= 2 && i.onHeadersReceived && (i.onHeadersReceived(), delete i.onHeadersReceived), 4 !== s.readyState) return;
        if (!(t in this.pendingRequests)) return;
        if (delete this.pendingRequests[t], 0 === s.status && this.isHttp) return void i.onError(s.status);
        const n = s.status || 200;
        if (!(200 === n && 206 === i.expectedStatus) && n !== i.expectedStatus) return void i.onError(s.status);
        const r = function (t) {
          const e = t.response;
          return "string" != typeof e ? e : ot(e).buffer;
        }(s);
        if (206 === n) {
          const t = s.getResponseHeader("Content-Range"),
            e = /bytes (\d+)-(\d+)\/(\d+)/.exec(t);
          e ? i.onDone({
            begin: parseInt(e[1], 10),
            chunk: r
          }) : (q('Missing or invalid "Content-Range" header.'), i.onError(0));
        } else r ? i.onDone({
          begin: 0,
          chunk: r
        }) : i.onError(s.status);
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
    }
    class ms {
      constructor(t) {
        this._source = t, this._manager = new gs(t), this._rangeChunkSize = t.rangeChunkSize, this._fullRequestReader = null, this._rangeRequestReaders = [];
      }
      _onRangeRequestReaderClosed(t) {
        const e = this._rangeRequestReaders.indexOf(t);
        e >= 0 && this._rangeRequestReaders.splice(e, 1);
      }
      getFullReader() {
        return Y(!this._fullRequestReader, "PDFNetworkStream.getFullReader can only be called once."), this._fullRequestReader = new fs(this._manager, this._source), this._fullRequestReader;
      }
      getRangeReader(t, e) {
        const i = new bs(this._manager, t, e);
        return i.onClosed = this._onRangeRequestReaderClosed.bind(this), this._rangeRequestReaders.push(i), i;
      }
      cancelAllRequests(t) {
        this._fullRequestReader?.cancel(t);
        for (const e of this._rangeRequestReaders.slice(0)) e.cancel(t);
      }
    }