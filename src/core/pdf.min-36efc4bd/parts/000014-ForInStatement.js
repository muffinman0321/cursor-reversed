for (const t in k) void 0 !== CanvasGraphics.prototype[t] && (CanvasGraphics.prototype[k[t]] = CanvasGraphics.prototype[t]);
class CssFontInfo {
  #xs;
  #Es;
  #Cs;
  static strings = ["fontFamily", "fontWeight", "italicAngle"];
  static write(t) {
    const e = new TextEncoder(),
      i = {};
    let s = 0;
    for (const n of CssFontInfo.strings) {
      const r = e.encode(t[n]);
      i[n] = r;
      s += 4 + r.length;
    }
    const n = new ArrayBuffer(s),
      r = new Uint8Array(n),
      a = new DataView(n);
    let o = 0;
    for (const t of CssFontInfo.strings) {
      const e = i[t],
        s = e.length;
      a.setUint32(o, s);
      r.set(e, o + 4);
      o += 4 + s;
    }
    assert(o === n.byteLength, "CssFontInfo.write: Buffer overflow");
    return n;
  }
  constructor(t) {
    this.#xs = t;
    this.#Es = new DataView(this.#xs);
    this.#Cs = new TextDecoder();
  }
  #_s(t) {
    assert(t < CssFontInfo.strings.length, "Invalid string index");
    let e = 0;
    for (let i = 0; i < t; i++) e += this.#Es.getUint32(e) + 4;
    const i = this.#Es.getUint32(e);
    return this.#Cs.decode(new Uint8Array(this.#xs, e + 4, i));
  }
  get fontFamily() {
    return this.#_s(0);
  }
  get fontWeight() {
    return this.#_s(1);
  }
  get italicAngle() {
    return this.#_s(2);
  }
}
class SystemFontInfo {
  #xs;
  #Es;
  #Cs;
  static strings = ["css", "loadedName", "baseFontName", "src"];
  static write(t) {
    const e = new TextEncoder(),
      i = {};
    let s = 0;
    for (const n of SystemFontInfo.strings) {
      const r = e.encode(t[n]);
      i[n] = r;
      s += 4 + r.length;
    }
    s += 4;
    let n,
      r,
      a = 1 + s;
    if (t.style) {
      n = e.encode(t.style.style);
      r = e.encode(t.style.weight);
      a += 4 + n.length + 4 + r.length;
    }
    const o = new ArrayBuffer(a),
      l = new Uint8Array(o),
      h = new DataView(o);
    let d = 0;
    h.setUint8(d++, t.guessFallback ? 1 : 0);
    h.setUint32(d, 0);
    d += 4;
    s = 0;
    for (const t of SystemFontInfo.strings) {
      const e = i[t],
        n = e.length;
      s += 4 + n;
      h.setUint32(d, n);
      l.set(e, d + 4);
      d += 4 + n;
    }
    h.setUint32(d - s - 4, s);
    if (t.style) {
      h.setUint32(d, n.length);
      l.set(n, d + 4);
      d += 4 + n.length;
      h.setUint32(d, r.length);
      l.set(r, d + 4);
      d += 4 + r.length;
    }
    assert(d <= o.byteLength, "SubstitionInfo.write: Buffer overflow");
    return o.transferToFixedLength(d);
  }
  constructor(t) {
    this.#xs = t;
    this.#Es = new DataView(this.#xs);
    this.#Cs = new TextDecoder();
  }
  get guessFallback() {
    return 0 !== this.#Es.getUint8(0);
  }
  #_s(t) {
    assert(t < SystemFontInfo.strings.length, "Invalid string index");
    let e = 5;
    for (let i = 0; i < t; i++) e += this.#Es.getUint32(e) + 4;
    const i = this.#Es.getUint32(e);
    return this.#Cs.decode(new Uint8Array(this.#xs, e + 4, i));
  }
  get css() {
    return this.#_s(0);
  }
  get loadedName() {
    return this.#_s(1);
  }
  get baseFontName() {
    return this.#_s(2);
  }
  get src() {
    return this.#_s(3);
  }
  get style() {
    let t = 1;
    t += 4 + this.#Es.getUint32(t);
    const e = this.#Es.getUint32(t),
      i = this.#Cs.decode(new Uint8Array(this.#xs, t + 4, e));
    t += 4 + e;
    const s = this.#Es.getUint32(t);
    return {
      style: i,
      weight: this.#Cs.decode(new Uint8Array(this.#xs, t + 4, s))
    };
  }
}
class FontInfo {
  static bools = ["black", "bold", "disableFontFace", "fontExtraProperties", "isInvalidPDFjsFont", "isType3Font", "italic", "missingFile", "remeasure", "vertical"];
  static numbers = ["ascent", "defaultWidth", "descent"];
  static strings = ["fallbackName", "loadedName", "mimetype", "name"];
  static #Ss = Math.ceil(2 * this.bools.length / 8);
  static #Ts = this.#Ss + 8 * this.numbers.length;
  static #Ds = this.#Ts + 1 + 8;
  static #Ms = this.#Ds + 1 + 48;
  static #ks = this.#Ms + 1 + 6;
  #xs;
  #Cs;
  #Es;
  constructor({
    data: t,
    extra: e
  }) {
    this.#xs = t;
    this.#Cs = new TextDecoder();
    this.#Es = new DataView(this.#xs);
    e && Object.assign(this, e);
  }
  #Ps(t) {
    assert(t < FontInfo.bools.length, "Invalid boolean index");
    const e = Math.floor(t / 4),
      i = 2 * t % 8,
      s = this.#Es.getUint8(e) >> i & 3;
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
    assert(t < FontInfo.numbers.length, "Invalid number index");
    return this.#Es.getFloat64(FontInfo.#Ss + 8 * t);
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
    let t = FontInfo.#Ts;
    if (0 === this.#Es.getUint8(t)) return;
    t += 1;
    const e = [];
    for (let i = 0; i < 4; i++) {
      e.push(this.#Es.getInt16(t, !0));
      t += 2;
    }
    return e;
  }
  get fontMatrix() {
    let t = FontInfo.#Ds;
    if (0 === this.#Es.getUint8(t)) return;
    t += 1;
    const e = [];
    for (let i = 0; i < 6; i++) {
      e.push(this.#Es.getFloat64(t, !0));
      t += 8;
    }
    return e;
  }
  get defaultVMetrics() {
    let t = FontInfo.#Ms;
    if (0 === this.#Es.getUint8(t)) return;
    t += 1;
    const e = [];
    for (let i = 0; i < 3; i++) {
      e.push(this.#Es.getInt16(t, !0));
      t += 2;
    }
    return e;
  }
  #_s(t) {
    assert(t < FontInfo.strings.length, "Invalid string index");
    let e = FontInfo.#ks + 4;
    for (let i = 0; i < t; i++) e += this.#Es.getUint32(e) + 4;
    const i = this.#Es.getUint32(e),
      s = new Uint8Array(i);
    s.set(new Uint8Array(this.#xs, e + 4, i));
    return this.#Cs.decode(s);
  }
  get fallbackName() {
    return this.#_s(0);
  }
  get loadedName() {
    return this.#_s(1);
  }
  get mimetype() {
    return this.#_s(2);
  }
  get name() {
    return this.#_s(3);
  }
  get data() {
    let t = FontInfo.#ks;
    t += 4 + this.#Es.getUint32(t);
    t += 4 + this.#Es.getUint32(t);
    t += 4 + this.#Es.getUint32(t);
    const e = this.#Es.getUint32(t);
    if (0 !== e) return new Uint8Array(this.#xs, t + 4, e);
  }
  clearData() {
    let t = FontInfo.#ks;
    t += 4 + this.#Es.getUint32(t);
    t += 4 + this.#Es.getUint32(t);
    t += 4 + this.#Es.getUint32(t);
    const e = this.#Es.getUint32(t);
    new Uint8Array(this.#xs, t + 4, e).fill(0);
    this.#Es.setUint32(t, 0);
  }
  get cssFontInfo() {
    let t = FontInfo.#ks;
    t += 4 + this.#Es.getUint32(t);
    t += 4 + this.#Es.getUint32(t);
    const e = this.#Es.getUint32(t);
    if (0 === e) return null;
    const i = new Uint8Array(e);
    i.set(new Uint8Array(this.#xs, t + 4, e));
    return new CssFontInfo(i.buffer);
  }
  get systemFontInfo() {
    let t = FontInfo.#ks;
    t += 4 + this.#Es.getUint32(t);
    const e = this.#Es.getUint32(t);
    if (0 === e) return null;
    const i = new Uint8Array(e);
    i.set(new Uint8Array(this.#xs, t + 4, e));
    return new SystemFontInfo(i.buffer);
  }
  static write(t) {
    const e = t.systemFontInfo ? SystemFontInfo.write(t.systemFontInfo) : null,
      i = t.cssFontInfo ? CssFontInfo.write(t.cssFontInfo) : null,
      s = new TextEncoder(),
      n = {};
    let r = 0;
    for (const e of FontInfo.strings) {
      n[e] = s.encode(t[e]);
      r += 4 + n[e].length;
    }
    const a = FontInfo.#ks + 4 + r + 4 + (e ? e.byteLength : 0) + 4 + (i ? i.byteLength : 0) + 4 + (t.data ? t.data.length : 0),
      o = new ArrayBuffer(a),
      l = new Uint8Array(o),
      h = new DataView(o);
    let d = 0;
    const c = FontInfo.bools.length;
    let u = 0,
      p = 0;
    for (let e = 0; e < c; e++) {
      const i = t[FontInfo.bools[e]];
      u |= (void 0 === i ? 0 : i ? 2 : 1) << p;
      p += 2;
      if (8 === p || e === c - 1) {
        h.setUint8(d++, u);
        u = 0;
        p = 0;
      }
    }
    assert(d === FontInfo.#Ss, "FontInfo.write: Boolean properties offset mismatch");
    for (const e of FontInfo.numbers) {
      h.setFloat64(d, t[e]);
      d += 8;
    }
    assert(d === FontInfo.#Ts, "FontInfo.write: Number properties offset mismatch");
    if (t.bbox) {
      h.setUint8(d++, 4);
      for (const e of t.bbox) {
        h.setInt16(d, e, !0);
        d += 2;
      }
    } else {
      h.setUint8(d++, 0);
      d += 8;
    }
    assert(d === FontInfo.#Ds, "FontInfo.write: BBox properties offset mismatch");
    if (t.fontMatrix) {
      h.setUint8(d++, 6);
      for (const e of t.fontMatrix) {
        h.setFloat64(d, e, !0);
        d += 8;
      }
    } else {
      h.setUint8(d++, 0);
      d += 48;
    }
    assert(d === FontInfo.#Ms, "FontInfo.write: FontMatrix properties offset mismatch");
    if (t.defaultVMetrics) {
      h.setUint8(d++, 1);
      for (const e of t.defaultVMetrics) {
        h.setInt16(d, e, !0);
        d += 2;
      }
    } else {
      h.setUint8(d++, 0);
      d += 6;
    }
    assert(d === FontInfo.#ks, "FontInfo.write: DefaultVMetrics properties offset mismatch");
    h.setUint32(FontInfo.#ks, 0);
    d += 4;
    for (const t of FontInfo.strings) {
      const e = n[t],
        i = e.length;
      h.setUint32(d, i);
      l.set(e, d + 4);
      d += 4 + i;
    }
    h.setUint32(FontInfo.#ks, d - FontInfo.#ks - 4);
    if (e) {
      const t = e.byteLength;
      h.setUint32(d, t);
      assert(d + 4 + t <= o.byteLength, "FontInfo.write: Buffer overflow at systemFontInfo");
      l.set(new Uint8Array(e), d + 4);
      d += 4 + t;
    } else {
      h.setUint32(d, 0);
      d += 4;
    }
    if (i) {
      const t = i.byteLength;
      h.setUint32(d, t);
      assert(d + 4 + t <= o.byteLength, "FontInfo.write: Buffer overflow at cssFontInfo");
      l.set(new Uint8Array(i), d + 4);
      d += 4 + t;
    } else {
      h.setUint32(d, 0);
      d += 4;
    }
    if (void 0 === t.data) {
      h.setUint32(d, 0);
      d += 4;
    } else {
      h.setUint32(d, t.data.length);
      l.set(t.data, d + 4);
      d += 4 + t.data.length;
    }
    assert(d <= o.byteLength, "FontInfo.write: Buffer overflow");
    return o.transferToFixedLength(d);
  }
}
class GlobalWorkerOptions {
  static #Fs = null;
  static #Rs = "";
  static get workerPort() {
    return this.#Fs;
  }
  static set workerPort(t) {
    if (!("undefined" != typeof Worker && t instanceof Worker) && null !== t) throw new Error("Invalid `workerPort` type.");
    this.#Fs = t;
  }
  static get workerSrc() {
    return this.#Rs;
  }
  static set workerSrc(t) {
    if ("string" != typeof t) throw new Error("Invalid `workerSrc` type.");
    this.#Rs = t;
  }
}
class Metadata {
  #Ls;
  #Bs;
  constructor({
    parsedData: t,
    rawData: e
  }) {
    this.#Ls = t;
    this.#Bs = e;
  }
  getRaw() {
    return this.#Bs;
  }
  get(t) {
    return this.#Ls.get(t) ?? null;
  }
  [Symbol.iterator]() {
    return this.#Ls.entries();
  }
}
const kt = Symbol("INTERNAL");
class OptionalContentGroup {
  #Os = !1;
  #Ns = !1;
  #Us = !1;
  #Hs = !0;
  constructor(t, {
    name: e,
    intent: i,
    usage: s,
    rbGroups: a
  }) {
    this.#Os = !!(t & n);
    this.#Ns = !!(t & r);
    this.name = e;
    this.intent = i;
    this.usage = s;
    this.rbGroups = a;
  }
  get visible() {
    if (this.#Us) return this.#Hs;
    if (!this.#Hs) return !1;
    const {
      print: t,
      view: e
    } = this.usage;
    return this.#Os ? "OFF" !== e?.viewState : !this.#Ns || "OFF" !== t?.printState;
  }
  _setVisible(t, e, i = !1) {
    t !== kt && unreachable("Internal method `_setVisible` called.");
    this.#Us = i;
    this.#Hs = e;
  }
}
class OptionalContentConfig {
  #zs = null;
  #Gs = new Map();
  #Ws = null;
  #Vs = null;
  constructor(t, e = n) {
    this.renderingIntent = e;
    this.name = null;
    this.creator = null;
    if (null !== t) {
      this.name = t.name;
      this.creator = t.creator;
      this.#Vs = t.order;
      for (const i of t.groups) this.#Gs.set(i.id, new OptionalContentGroup(e, i));
      if ("OFF" === t.baseState) for (const t of this.#Gs.values()) t._setVisible(kt, !1);
      for (const e of t.on) this.#Gs.get(e)._setVisible(kt, !0);
      for (const e of t.off) this.#Gs.get(e)._setVisible(kt, !1);
      this.#Ws = this.getHash();
    }
  }
  #$s(t) {
    const e = t.length;
    if (e < 2) return !0;
    const i = t[0];
    for (let s = 1; s < e; s++) {
      const e = t[s];
      let n;
      if (Array.isArray(e)) n = this.#$s(e);else {
        if (!this.#Gs.has(e)) {
          warn(`Optional content group not found: ${e}`);
          return !0;
        }
        n = this.#Gs.get(e).visible;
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
    if (0 === this.#Gs.size) return !0;
    if (!t) {
      info("Optional content group not defined.");
      return !0;
    }
    if ("OCG" === t.type) {
      if (!this.#Gs.has(t.id)) {
        warn(`Optional content group not found: ${t.id}`);
        return !0;
      }
      return this.#Gs.get(t.id).visible;
    }
    if ("OCMD" === t.type) {
      if (t.expression) return this.#$s(t.expression);
      if (!t.policy || "AnyOn" === t.policy) {
        for (const e of t.ids) {
          if (!this.#Gs.has(e)) {
            warn(`Optional content group not found: ${e}`);
            return !0;
          }
          if (this.#Gs.get(e).visible) return !0;
        }
        return !1;
      }
      if ("AllOn" === t.policy) {
        for (const e of t.ids) {
          if (!this.#Gs.has(e)) {
            warn(`Optional content group not found: ${e}`);
            return !0;
          }
          if (!this.#Gs.get(e).visible) return !1;
        }
        return !0;
      }
      if ("AnyOff" === t.policy) {
        for (const e of t.ids) {
          if (!this.#Gs.has(e)) {
            warn(`Optional content group not found: ${e}`);
            return !0;
          }
          if (!this.#Gs.get(e).visible) return !0;
        }
        return !1;
      }
      if ("AllOff" === t.policy) {
        for (const e of t.ids) {
          if (!this.#Gs.has(e)) {
            warn(`Optional content group not found: ${e}`);
            return !0;
          }
          if (this.#Gs.get(e).visible) return !1;
        }
        return !0;
      }
      warn(`Unknown optional content policy ${t.policy}.`);
      return !0;
    }
    warn(`Unknown group type ${t.type}.`);
    return !0;
  }
  setVisibility(t, e = !0, i = !0) {
    const s = this.#Gs.get(t);
    if (s) {
      if (i && e && s.rbGroups.length) for (const e of s.rbGroups) for (const i of e) i !== t && this.#Gs.get(i)?._setVisible(kt, !1, !0);
      s._setVisible(kt, !!e, !0);
      this.#zs = null;
    } else warn(`Optional content group not found: ${t}`);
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
      const t = this.#Gs.get(s);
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
    this.#zs = null;
  }
  get hasInitialVisibility() {
    return null === this.#Ws || this.getHash() === this.#Ws;
  }
  getOrder() {
    return this.#Gs.size ? this.#Vs ? this.#Vs.slice() : [...this.#Gs.keys()] : null;
  }
  getGroup(t) {
    return this.#Gs.get(t) || null;
  }
  getHash() {
    if (null !== this.#zs) return this.#zs;
    const t = new MurmurHash3_64();
    for (const [e, i] of this.#Gs) t.update(`${e}:${i.visible}`);
    return this.#zs = t.hexdigest();
  }
  [Symbol.iterator]() {
    return this.#Gs.entries();
  }
}
class PDFDataTransportStream {
  constructor(t, {
    disableRange: e = !1,
    disableStream: i = !1
  }) {
    assert(t, 'PDFDataTransportStream - missing required "pdfDataRangeTransport" argument.');
    const {
      length: s,
      initialData: n,
      progressiveDone: r,
      contentDispositionFilename: a
    } = t;
    this._queuedChunks = [];
    this._progressiveDone = r;
    this._contentDispositionFilename = a;
    if (n?.length > 0) {
      const t = n instanceof Uint8Array && n.byteLength === n.buffer.byteLength ? n.buffer : new Uint8Array(n).buffer;
      this._queuedChunks.push(t);
    }
    this._pdfDataRangeTransport = t;
    this._isStreamingSupported = !i;
    this._isRangeSupported = !e;
    this._contentLength = s;
    this._fullRequestReader = null;
    this._rangeReaders = [];
    t.addRangeListener((t, e) => {
      this._onReceiveData({
        begin: t,
        chunk: e
      });
    });
    t.addProgressListener((t, e) => {
      this._onProgress({
        loaded: t,
        total: e
      });
    });
    t.addProgressiveReadListener(t => {
      this._onReceiveData({
        chunk: t
      });
    });
    t.addProgressiveDoneListener(() => {
      this._onProgressiveDone();
    });
    t.transportReady();
  }
  _onReceiveData({
    begin: t,
    chunk: e
  }) {
    const i = e instanceof Uint8Array && e.byteLength === e.buffer.byteLength ? e.buffer : new Uint8Array(e).buffer;
    if (void 0 === t) this._fullRequestReader ? this._fullRequestReader._enqueue(i) : this._queuedChunks.push(i);else {
      assert(this._rangeReaders.some(function (e) {
        if (e._begin !== t) return !1;
        e._enqueue(i);
        return !0;
      }), "_onReceiveData - no `PDFDataTransportStreamRangeReader` instance found.");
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
    this._fullRequestReader?.progressiveDone();
    this._progressiveDone = !0;
  }
  _removeRangeReader(t) {
    const e = this._rangeReaders.indexOf(t);
    e >= 0 && this._rangeReaders.splice(e, 1);
  }
  getFullReader() {
    assert(!this._fullRequestReader, "PDFDataTransportStream.getFullReader can only be called once.");
    const t = this._queuedChunks;
    this._queuedChunks = null;
    return new PDFDataTransportStreamReader(this, t, this._progressiveDone, this._contentDispositionFilename);
  }
  getRangeReader(t, e) {
    if (e <= this._progressiveDataLength) return null;
    const i = new PDFDataTransportStreamRangeReader(this, t, e);
    this._pdfDataRangeTransport.requestDataRange(t, e);
    this._rangeReaders.push(i);
    return i;
  }
  cancelAllRequests(t) {
    this._fullRequestReader?.cancel(t);
    for (const e of this._rangeReaders.slice(0)) e.cancel(t);
    this._pdfDataRangeTransport.abort();
  }
}
class PDFDataTransportStreamReader {
  constructor(t, e, i = !1, s = null) {
    this._stream = t;
    this._done = i || !1;
    this._filename = isPdfFile(s) ? s : null;
    this._queuedChunks = e || [];
    this._loaded = 0;
    for (const t of this._queuedChunks) this._loaded += t.byteLength;
    this._requests = [];
    this._headersReady = Promise.resolve();
    t._fullRequestReader = this;
    this.onProgress = null;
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
  }
  progressiveDone() {
    this._done || (this._done = !0);
  }
}
class PDFDataTransportStreamRangeReader {
  constructor(t, e, i) {
    this._stream = t;
    this._begin = e;
    this._end = i;
    this._queuedChunk = null;
    this._requests = [];
    this._done = !1;
    this.onProgress = null;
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
      this._done = !0;
      this._stream._removeRangeReader(this);
    }
  }
  get isStreamingSupported() {
    return !1;
  }
  async read() {
    if (this._queuedChunk) {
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
    this._stream._removeRangeReader(this);
  }
}
function createHeaders(t, e) {
  const i = new Headers();
  if (!t || !e || "object" != typeof e) return i;
  for (const t in e) {
    const s = e[t];
    void 0 !== s && i.append(t, s);
  }
  return i;
}
function getResponseOrigin(t) {
  return URL.parse(t)?.origin ?? null;
}
function validateRangeRequestCapabilities({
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
  n.suggestedLength = r;
  if (r <= 2 * i) return n;
  if (s || !e) return n;
  if ("bytes" !== t.get("Accept-Ranges")) return n;
  if ("identity" !== (t.get("Content-Encoding") || "identity")) return n;
  n.allowRangeRequests = !0;
  return n;
}
function extractFilenameFromHeader(t) {
  const e = t.get("Content-Disposition");
  if (e) {
    let t = function getFilenameFromContentDispositionHeader(t) {
      let e = !0,
        i = toParamRegExp("filename\\*", "i").exec(t);
      if (i) {
        i = i[1];
        let t = rfc2616unquote(i);
        t = unescape(t);
        t = rfc5987decode(t);
        t = rfc2047decode(t);
        return fixupEncoding(t);
      }
      i = function rfc2231getparam(t) {
        const e = [];
        let i;
        const s = toParamRegExp("filename\\*((?!0\\d)\\d+)(\\*?)", "ig");
        for (; null !== (i = s.exec(t));) {
          let [, t, s, n] = i;
          t = parseInt(t, 10);
          if (t in e) {
            if (0 === t) break;
          } else e[t] = [s, n];
        }
        const n = [];
        for (let t = 0; t < e.length && t in e; ++t) {
          let [i, s] = e[t];
          s = rfc2616unquote(s);
          if (i) {
            s = unescape(s);
            0 === t && (s = rfc5987decode(s));
          }
          n.push(s);
        }
        return n.join("");
      }(t);
      if (i) return fixupEncoding(rfc2047decode(i));
      i = toParamRegExp("filename", "i").exec(t);
      if (i) {
        i = i[1];
        let t = rfc2616unquote(i);
        t = rfc2047decode(t);
        return fixupEncoding(t);
      }
      function toParamRegExp(t, e) {
        return new RegExp("(?:^|;)\\s*" + t + '\\s*=\\s*([^";\\s][^;\\s]*|"(?:[^"\\\\]|\\\\"?)+"?)', e);
      }
      function textdecode(t, i) {
        if (t) {
          if (!/^[\x00-\xFF]+$/.test(i)) return i;
          try {
            const s = new TextDecoder(t, {
                fatal: !0
              }),
              n = stringToBytes(i);
            i = s.decode(n);
            e = !1;
          } catch {}
        }
        return i;
      }
      function fixupEncoding(t) {
        if (e && /[\x80-\xff]/.test(t)) {
          t = textdecode("utf-8", t);
          e && (t = textdecode("iso-8859-1", t));
        }
        return t;
      }
      function rfc2616unquote(t) {
        if (t.startsWith('"')) {
          const e = t.slice(1).split('\\"');
          for (let t = 0; t < e.length; ++t) {
            const i = e[t].indexOf('"');
            if (-1 !== i) {
              e[t] = e[t].slice(0, i);
              e.length = t + 1;
            }
            e[t] = e[t].replaceAll(/\\(.)/g, "$1");
          }
          t = e.join('"');
        }
        return t;
      }
      function rfc5987decode(t) {
        const e = t.indexOf("'");
        return -1 === e ? t : textdecode(t.slice(0, e), t.slice(e + 1).replace(/^[^']*'/, ""));
      }
      function rfc2047decode(t) {
        return !t.startsWith("=?") || /[\x00-\x19\x80-\xff]/.test(t) ? t : t.replaceAll(/=\?([\w-]*)\?([QqBb])\?((?:[^?]|\?(?!=))*)\?=/g, function (t, e, i, s) {
          if ("q" === i || "Q" === i) return textdecode(e, s = (s = s.replaceAll("_", " ")).replaceAll(/=([0-9a-fA-F]{2})/g, function (t, e) {
            return String.fromCharCode(parseInt(e, 16));
          }));
          try {
            s = atob(s);
          } catch {}
          return textdecode(e, s);
        });
      }
      return "";
    }(e);
    if (t.includes("%")) try {
      t = decodeURIComponent(t);
    } catch {}
    if (isPdfFile(t)) return t;
  }
  return null;
}
function createResponseError(t, e) {
  return new ResponseException(`Unexpected server response (${t}) while retrieving PDF "${e}".`, t, 404 === t || 0 === t && e.startsWith("file:"));
}
function validateResponseStatus(t) {
  return 200 === t || 206 === t;
}
function createFetchOptions(t, e, i) {
  return {
    method: "GET",
    headers: t,
    signal: i.signal,
    mode: "cors",
    credentials: e ? "include" : "same-origin",
    redirect: "follow"
  };
}
function getArrayBuffer(t) {
  if (t instanceof Uint8Array) return t.buffer;
  if (t instanceof ArrayBuffer) return t;
  warn(`getArrayBuffer - unexpected data format: ${t}`);
  return new Uint8Array(t).buffer;
}
class PDFFetchStream {
  _responseOrigin = null;
  constructor(t) {
    this.source = t;
    this.isHttp = /^https?:/i.test(t.url);
    this.headers = createHeaders(this.isHttp, t.httpHeaders);
    this._fullRequestReader = null;
    this._rangeRequestReaders = [];
  }
  get _progressiveDataLength() {
    return this._fullRequestReader?._loaded ?? 0;
  }
  getFullReader() {
    assert(!this._fullRequestReader, "PDFFetchStream.getFullReader can only be called once.");
    this._fullRequestReader = new PDFFetchStreamReader(this);
    return this._fullRequestReader;
  }
  getRangeReader(t, e) {
    if (e <= this._progressiveDataLength) return null;
    const i = new PDFFetchStreamRangeReader(this, t, e);
    this._rangeRequestReaders.push(i);
    return i;
  }
  cancelAllRequests(t) {
    this._fullRequestReader?.cancel(t);
    for (const e of this._rangeRequestReaders.slice(0)) e.cancel(t);
  }
}
class PDFFetchStreamReader {
  constructor(t) {
    this._stream = t;
    this._reader = null;
    this._loaded = 0;
    this._filename = null;
    const e = t.source;
    this._withCredentials = e.withCredentials || !1;
    this._contentLength = e.length;
    this._headersCapability = Promise.withResolvers();
    this._disableRange = e.disableRange || !1;
    this._rangeChunkSize = e.rangeChunkSize;
    this._rangeChunkSize || this._disableRange || (this._disableRange = !0);
    this._abortController = new AbortController();
    this._isStreamingSupported = !e.disableStream;
    this._isRangeSupported = !e.disableRange;
    const i = new Headers(t.headers),
      s = e.url;
    fetch(s, createFetchOptions(i, this._withCredentials, this._abortController)).then(e => {
      t._responseOrigin = getResponseOrigin(e.url);
      if (!validateResponseStatus(e.status)) throw createResponseError(e.status, s);
      this._reader = e.body.getReader();
      this._headersCapability.resolve();
      const i = e.headers,
        {
          allowRangeRequests: n,
          suggestedLength: r
        } = validateRangeRequestCapabilities({
          responseHeaders: i,
          isHttp: t.isHttp,
          rangeChunkSize: this._rangeChunkSize,
          disableRange: this._disableRange
        });
      this._isRangeSupported = n;
      this._contentLength = r || this._contentLength;
      this._filename = extractFilenameFromHeader(i);
      !this._isStreamingSupported && this._isRangeSupported && this.cancel(new AbortException("Streaming is disabled."));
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
      value: t,
      done: e
    } = await this._reader.read();
    if (e) return {
      value: t,
      done: e
    };
    this._loaded += t.byteLength;
    this.onProgress?.({
      loaded: this._loaded,
      total: this._contentLength
    });
    return {
      value: getArrayBuffer(t),
      done: !1
    };
  }
  cancel(t) {
    this._reader?.cancel(t);
    this._abortController.abort();
  }
}
class PDFFetchStreamRangeReader {
  constructor(t, e, i) {
    this._stream = t;
    this._reader = null;
    this._loaded = 0;
    const s = t.source;
    this._withCredentials = s.withCredentials || !1;
    this._readCapability = Promise.withResolvers();
    this._isStreamingSupported = !s.disableStream;
    this._abortController = new AbortController();
    const n = new Headers(t.headers);
    n.append("Range", `bytes=${e}-${i - 1}`);
    const r = s.url;
    fetch(r, createFetchOptions(n, this._withCredentials, this._abortController)).then(e => {
      const i = getResponseOrigin(e.url);
      if (i !== t._responseOrigin) throw new Error(`Expected range response-origin "${i}" to match "${t._responseOrigin}".`);
      if (!validateResponseStatus(e.status)) throw createResponseError(e.status, r);
      this._readCapability.resolve();
      this._reader = e.body.getReader();
    }).catch(this._readCapability.reject);
    this.onProgress = null;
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
    if (e) return {
      value: t,
      done: e
    };
    this._loaded += t.byteLength;
    this.onProgress?.({
      loaded: this._loaded
    });
    return {
      value: getArrayBuffer(t),
      done: !1
    };
  }
  cancel(t) {
    this._reader?.cancel(t);
    this._abortController.abort();
  }
}
class NetworkManager {
  _responseOrigin = null;
  constructor({
    url: t,
    httpHeaders: e,
    withCredentials: i
  }) {
    this.url = t;
    this.isHttp = /^https?:/i.test(t);
    this.headers = createHeaders(this.isHttp, e);
    this.withCredentials = i || !1;
    this.currXhrId = 0;
    this.pendingRequests = Object.create(null);
  }
  request(t) {
    const e = new XMLHttpRequest(),
      i = this.currXhrId++,
      s = this.pendingRequests[i] = {
        xhr: e
      };
    e.open("GET", this.url);
    e.withCredentials = this.withCredentials;
    for (const [t, i] of this.headers) e.setRequestHeader(t, i);
    if (this.isHttp && "begin" in t && "end" in t) {
      e.setRequestHeader("Range", `bytes=${t.begin}-${t.end - 1}`);
      s.expectedStatus = 206;
    } else s.expectedStatus = 200;
    e.responseType = "arraybuffer";
    assert(t.onError, "Expected `onError` callback to be provided.");
    e.onerror = () => {
      t.onError(e.status);
    };
    e.onreadystatechange = this.onStateChange.bind(this, i);
    e.onprogress = this.onProgress.bind(this, i);
    s.onHeadersReceived = t.onHeadersReceived;
    s.onDone = t.onDone;
    s.onError = t.onError;
    s.onProgress = t.onProgress;
    e.send(null);
    return i;
  }
  onProgress(t, e) {
    const i = this.pendingRequests[t];
    i && i.onProgress?.(e);
  }
  onStateChange(t, e) {
    const i = this.pendingRequests[t];
    if (!i) return;
    const s = i.xhr;
    if (s.readyState >= 2 && i.onHeadersReceived) {
      i.onHeadersReceived();
      delete i.onHeadersReceived;
    }
    if (4 !== s.readyState) return;
    if (!(t in this.pendingRequests)) return;
    delete this.pendingRequests[t];
    if (0 === s.status && this.isHttp) {
      i.onError(s.status);
      return;
    }
    const n = s.status || 200;
    if (!(200 === n && 206 === i.expectedStatus) && n !== i.expectedStatus) {
      i.onError(s.status);
      return;
    }
    const r = function network_getArrayBuffer(t) {
      const e = t.response;
      return "string" != typeof e ? e : stringToBytes(e).buffer;
    }(s);
    if (206 === n) {
      const t = s.getResponseHeader("Content-Range"),
        e = /bytes (\d+)-(\d+)\/(\d+)/.exec(t);
      if (e) i.onDone({
        begin: parseInt(e[1], 10),
        chunk: r
      });else {
        warn('Missing or invalid "Content-Range" header.');
        i.onError(0);
      }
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
    delete this.pendingRequests[t];
    e.abort();
  }
}
class PDFNetworkStream {
  constructor(t) {
    this._source = t;
    this._manager = new NetworkManager(t);
    this._rangeChunkSize = t.rangeChunkSize;
    this._fullRequestReader = null;
    this._rangeRequestReaders = [];
  }
  _onRangeRequestReaderClosed(t) {
    const e = this._rangeRequestReaders.indexOf(t);
    e >= 0 && this._rangeRequestReaders.splice(e, 1);
  }
  getFullReader() {
    assert(!this._fullRequestReader, "PDFNetworkStream.getFullReader can only be called once.");
    this._fullRequestReader = new PDFNetworkStreamFullRequestReader(this._manager, this._source);
    return this._fullRequestReader;
  }
  getRangeReader(t, e) {
    const i = new PDFNetworkStreamRangeRequestReader(this._manager, t, e);
    i.onClosed = this._onRangeRequestReaderClosed.bind(this);
    this._rangeRequestReaders.push(i);
    return i;
  }
  cancelAllRequests(t) {
    this._fullRequestReader?.cancel(t);
    for (const e of this._rangeRequestReaders.slice(0)) e.cancel(t);
  }
}