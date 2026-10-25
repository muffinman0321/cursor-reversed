class ImageResizer {
  static #O = 2048;
  static #M = FeatureTest.isImageDecoderSupported;
  constructor(e, t) {
    this._imgData = e;
    this._isMask = t;
  }
  static get canUseImageDecoder() {
    return shadow(this, "canUseImageDecoder", this.#M ? ImageDecoder.isTypeSupported("image/bmp") : Promise.resolve(!1));
  }
  static needsToBeResized(e, t) {
    if (e <= this.#O && t <= this.#O) return !1;
    const {
      MAX_DIM: a
    } = this;
    if (e > a || t > a) return !0;
    const r = e * t;
    if (this._hasMaxArea) return r > this.MAX_AREA;
    if (r < this.#O ** 2) return !1;
    if (this._areGoodDims(e, t)) {
      this.#O = Math.max(this.#O, Math.floor(Math.sqrt(e * t)));
      return !1;
    }
    this.#O = this._guessMax(this.#O, a, 128, 0);
    return r > (this.MAX_AREA = this.#O ** 2);
  }
  static getReducePowerForJPX(e, t, a) {
    const r = e * t,
      i = 2 ** 30 / (4 * a);
    if (!this.needsToBeResized(e, t)) return r > i ? Math.ceil(Math.log2(r / i)) : 0;
    const {
        MAX_DIM: n,
        MAX_AREA: s
      } = this,
      o = Math.max(e / n, t / n, Math.sqrt(r / Math.min(i, s)));
    return Math.ceil(Math.log2(o));
  }
  static get MAX_DIM() {
    return shadow(this, "MAX_DIM", this._guessMax(2048, 65537, 0, 1));
  }
  static get MAX_AREA() {
    this._hasMaxArea = !0;
    return shadow(this, "MAX_AREA", this._guessMax(this.#O, this.MAX_DIM, 128, 0) ** 2);
  }
  static set MAX_AREA(e) {
    if (e >= 0) {
      this._hasMaxArea = !0;
      shadow(this, "MAX_AREA", e);
    }
  }
  static setOptions({
    canvasMaxAreaInBytes: e = -1,
    isImageDecoderSupported: t = !1
  }) {
    this._hasMaxArea || (this.MAX_AREA = e >> 2);
    this.#M = t;
  }
  static _areGoodDims(e, t) {
    try {
      const a = new OffscreenCanvas(e, t),
        r = a.getContext("2d");
      r.fillRect(0, 0, 1, 1);
      const i = r.getImageData(0, 0, 1, 1).data[3];
      a.width = a.height = 1;
      return 0 !== i;
    } catch {
      return !1;
    }
  }
  static _guessMax(e, t, a, r) {
    for (; e + a + 1 < t;) {
      const a = Math.floor((e + t) / 2),
        i = r || a;
      this._areGoodDims(a, i) ? e = a : t = a;
    }
    return e;
  }
  static async createImage(e, t = !1) {
    return new ImageResizer(e, t)._createImage();
  }
  async _createImage() {
    const {
        _imgData: e
      } = this,
      {
        width: t,
        height: a
      } = e;
    if (t * a * 4 > ca) {
      const e = this.#D();
      if (e) return e;
    }
    const r = this._encodeBMP();
    let i, n;
    if (await ImageResizer.canUseImageDecoder) {
      i = new ImageDecoder({
        data: r,
        type: "image/bmp",
        preferAnimation: !1,
        transfer: [r.buffer]
      });
      n = i.decode().catch(e => {
        warn(`BMP image decoding failed: ${e}`);
        return createImageBitmap(new Blob([this._encodeBMP().buffer], {
          type: "image/bmp"
        }));
      }).finally(() => {
        i.close();
      });
    } else n = createImageBitmap(new Blob([r.buffer], {
      type: "image/bmp"
    }));
    const {
        MAX_AREA: s,
        MAX_DIM: o
      } = ImageResizer,
      c = Math.max(t / o, a / o, Math.sqrt(t * a / s)),
      l = Math.max(c, 2),
      h = Math.round(10 * (c + 1.25)) / 10 / l,
      u = Math.floor(Math.log2(h)),
      d = new Array(u + 2).fill(2);
    d[0] = l;
    d.splice(-1, 1, h / (1 << u));
    let f = t,
      g = a;
    const p = await n;
    let m = p.image || p;
    for (const e of d) {
      const t = f,
        a = g;
      f = Math.floor(f / e) - 1;
      g = Math.floor(g / e) - 1;
      const r = new OffscreenCanvas(f, g);
      r.getContext("2d").drawImage(m, 0, 0, t, a, 0, 0, f, g);
      m.close();
      m = r.transferToImageBitmap();
    }
    e.data = null;
    e.bitmap = m;
    e.width = f;
    e.height = g;
    return e;
  }
  #D() {
    const {
        _imgData: e
      } = this,
      {
        data: t,
        width: a,
        height: r,
        kind: i
      } = e,
      n = a * r * 4,
      s = Math.ceil(Math.log2(n / ca)),
      o = a >> s,
      c = r >> s;
    let l,
      h = r;
    try {
      l = new Uint8Array(n);
    } catch {
      let e = Math.floor(Math.log2(n + 1));
      for (;;) try {
        l = new Uint8Array(2 ** e - 1);
        break;
      } catch {
        e -= 1;
      }
      h = Math.floor((2 ** e - 1) / (4 * a));
      const t = a * h * 4;
      t < l.length && (l = new Uint8Array(t));
    }
    const u = new Uint32Array(l.buffer),
      d = new Uint32Array(o * c);
    let f = 0,
      g = 0;
    const p = Math.ceil(r / h),
      m = r % h === 0 ? r : r % h;
    for (let e = 0; e < p; e++) {
      const r = e < p - 1 ? h : m;
      ({
        srcPos: f
      } = convertToRGBA({
        kind: i,
        src: t,
        dest: u,
        width: a,
        height: r,
        inverseDecode: this._isMask,
        srcPos: f
      }));
      for (let e = 0, t = r >> s; e < t; e++) {
        const t = u.subarray((e << s) * a);
        for (let e = 0; e < o; e++) d[g++] = t[e << s];
      }
    }
    if (ImageResizer.needsToBeResized(o, c)) {
      e.data = d;
      e.width = o;
      e.height = c;
      e.kind = v;
      return null;
    }
    const b = new OffscreenCanvas(o, c);
    b.getContext("2d", {
      willReadFrequently: !0
    }).putImageData(new ImageData(new Uint8ClampedArray(d.buffer), o, c), 0, 0);
    e.data = null;
    e.bitmap = b.transferToImageBitmap();
    e.width = o;
    e.height = c;
    return e;
  }
  _encodeBMP() {
    const {
      width: e,
      height: t,
      kind: a
    } = this._imgData;
    let r,
      i = this._imgData.data,
      n = new Uint8Array(0),
      s = n,
      o = 0;
    switch (a) {
      case k:
        {
          r = 1;
          n = new Uint8Array(this._isMask ? [255, 255, 255, 255, 0, 0, 0, 0] : [0, 0, 0, 0, 255, 255, 255, 255]);
          const a = e + 7 >> 3,
            s = a + 3 & -4;
          if (a !== s) {
            const e = new Uint8Array(s * t);
            let r = 0;
            for (let n = 0, o = t * a; n < o; n += a, r += s) e.set(i.subarray(n, n + a), r);
            i = e;
          }
          break;
        }
      case C:
        r = 24;
        if (3 & e) {
          const a = 3 * e,
            r = a + 3 & -4,
            n = r - a,
            s = new Uint8Array(r * t);
          let o = 0;
          for (let e = 0, r = t * a; e < r; e += a) {
            const t = i.subarray(e, e + a);
            for (let e = 0; e < a; e += 3) {
              s[o++] = t[e + 2];
              s[o++] = t[e + 1];
              s[o++] = t[e];
            }
            o += n;
          }
          i = s;
        } else for (let e = 0, t = i.length; e < t; e += 3) {
          const t = i[e];
          i[e] = i[e + 2];
          i[e + 2] = t;
        }
        break;
      case v:
        r = 32;
        o = 3;
        s = new Uint8Array(68);
        const a = new DataView(s.buffer);
        if (FeatureTest.isLittleEndian) {
          a.setUint32(0, 255, !0);
          a.setUint32(4, 65280, !0);
          a.setUint32(8, 16711680, !0);
          a.setUint32(12, 4278190080, !0);
        } else {
          a.setUint32(0, 4278190080, !0);
          a.setUint32(4, 16711680, !0);
          a.setUint32(8, 65280, !0);
          a.setUint32(12, 255, !0);
        }
        break;
      default:
        throw new Error("invalid format");
    }
    let c = 0;
    const l = 40 + s.length,
      h = 14 + l + n.length + i.length,
      u = new Uint8Array(h),
      d = new DataView(u.buffer);
    d.setUint16(c, 19778, !0);
    c += 2;
    d.setUint32(c, h, !0);
    c += 4;
    d.setUint32(c, 0, !0);
    c += 4;
    d.setUint32(c, 14 + l + n.length, !0);
    c += 4;
    d.setUint32(c, l, !0);
    c += 4;
    d.setInt32(c, e, !0);
    c += 4;
    d.setInt32(c, -t, !0);
    c += 4;
    d.setUint16(c, 1, !0);
    c += 2;
    d.setUint16(c, r, !0);
    c += 2;
    d.setUint32(c, o, !0);
    c += 4;
    d.setUint32(c, 0, !0);
    c += 4;
    d.setInt32(c, 0, !0);
    c += 4;
    d.setInt32(c, 0, !0);
    c += 4;
    d.setUint32(c, n.length / 4, !0);
    c += 4;
    d.setUint32(c, 0, !0);
    c += 4;
    u.set(s, c);
    c += s.length;
    u.set(n, c);
    c += n.length;
    u.set(i, c);
    return u;
  }
}
const xa = new Uint8Array(0);
class DecodeStream extends BaseStream {
  constructor(e) {
    super();
    this._rawMinBufferLength = e || 0;
    this.pos = 0;
    this.bufferLength = 0;
    this.eof = !1;
    this.buffer = xa;
    this.minBufferLength = 512;
    if (e) for (; this.minBufferLength < e;) this.minBufferLength *= 2;
  }
  get isEmpty() {
    for (; !this.eof && 0 === this.bufferLength;) this.readBlock();
    return 0 === this.bufferLength;
  }
  ensureBuffer(e) {
    const t = this.buffer;
    if (e <= t.byteLength) return t;
    let a = this.minBufferLength;
    for (; a < e;) a *= 2;
    const r = new Uint8Array(a);
    r.set(t);
    return this.buffer = r;
  }
  getByte() {
    const e = this.pos;
    for (; this.bufferLength <= e;) {
      if (this.eof) return -1;
      this.readBlock();
    }
    return this.buffer[this.pos++];
  }
  getBytes(e, t = null) {
    const a = this.pos;
    let r;
    if (e) {
      this.ensureBuffer(a + e);
      r = a + e;
      for (; !this.eof && this.bufferLength < r;) this.readBlock(t);
      const i = this.bufferLength;
      r > i && (r = i);
    } else {
      for (; !this.eof;) this.readBlock(t);
      r = this.bufferLength;
    }
    this.pos = r;
    return this.buffer.subarray(a, r);
  }
  async getImageData(e, t) {
    if (!this.canAsyncDecodeImageFromBuffer) return this.isAsyncDecoder ? this.decodeImage(null, t) : this.getBytes(e, t);
    const a = await this.stream.asyncGetBytes();
    return this.decodeImage(a, t);
  }
  reset() {
    this.pos = 0;
  }
  makeSubStream(e, t, a = null) {
    if (void 0 === t) for (; !this.eof;) this.readBlock();else {
      const a = e + t;
      for (; this.bufferLength <= a && !this.eof;) this.readBlock();
    }
    return new Stream(this.buffer, e, t, a);
  }
  getBaseStreams() {
    return this.str ? this.str.getBaseStreams() : null;
  }
}
class StreamsSequenceStream extends DecodeStream {
  constructor(e, t = null) {
    e = e.filter(e => e instanceof BaseStream);
    let a = 0;
    for (const t of e) a += t instanceof DecodeStream ? t._rawMinBufferLength : t.length;
    super(a);
    this.streams = e;
    this._onError = t;
  }
  readBlock() {
    const e = this.streams;
    if (0 === e.length) {
      this.eof = !0;
      return;
    }
    const t = e.shift();
    let a;
    try {
      a = t.getBytes();
    } catch (e) {
      if (this._onError) {
        this._onError(e, t.dict?.objId);
        return;
      }
      throw e;
    }
    const r = this.bufferLength,
      i = r + a.length;
    this.ensureBuffer(i).set(a, r);
    this.bufferLength = i;
  }
  getBaseStreams() {
    const e = [];
    for (const t of this.streams) {
      const a = t.getBaseStreams();
      a && e.push(...a);
    }
    return e.length > 0 ? e : null;
  }
}
class ColorSpaceUtils {
  static parse({
    cs: e,
    xref: t,
    resources: a = null,
    pdfFunctionFactory: r,
    globalColorSpaceCache: i,
    localColorSpaceCache: n,
    asyncIfNotCached: s = !1
  }) {
    const o = {
      xref: t,
      resources: a,
      pdfFunctionFactory: r,
      globalColorSpaceCache: i,
      localColorSpaceCache: n
    };
    let c, l, h;
    if (e instanceof Ref) {
      l = e;
      const a = i.getByRef(l) || n.getByRef(l);
      if (a) return a;
      e = t.fetch(e);
    }
    if (e instanceof Name) {
      c = e.name;
      const t = n.getByName(c);
      if (t) return t;
    }
    try {
      h = this.#B(e, o);
    } catch (e) {
      if (s && !(e instanceof MissingDataException)) return Promise.reject(e);
      throw e;
    }
    if (c || l) {
      n.set(c, l, h);
      l && i.set(null, l, h);
    }
    return s ? Promise.resolve(h) : h;
  }
  static #R(e, t) {
    const {
      globalColorSpaceCache: a
    } = t;
    let r;
    if (e instanceof Ref) {
      r = e;
      const t = a.getByRef(r);
      if (t) return t;
    }
    const i = this.#B(e, t);
    r && a.set(null, r, i);
    return i;
  }
  static #B(e, t) {
    const {
      xref: a,
      resources: r,
      pdfFunctionFactory: i,
      globalColorSpaceCache: n
    } = t;
    if ((e = a.fetchIfRef(e)) instanceof Name) switch (e.name) {
      case "G":
      case "DeviceGray":
        return this.gray;
      case "RGB":
      case "DeviceRGB":
        return this.rgb;
      case "DeviceRGBA":
        return this.rgba;
      case "CMYK":
      case "DeviceCMYK":
        return this.cmyk;
      case "Pattern":
        return new PatternCS(null);
      default:
        if (r instanceof Dict) {
          const a = r.get("ColorSpace");
          if (a instanceof Dict) {
            const r = a.get(e.name);
            if (r) {
              if (r instanceof Name) return this.#B(r, t);
              e = r;
              break;
            }
          }
        }
        warn(`Unrecognized ColorSpace: ${e.name}`);
        return this.gray;
    }
    if (Array.isArray(e)) {
      const r = a.fetchIfRef(e[0]).name;
      let s, o, c, l, h, u;
      switch (r) {
        case "G":
        case "DeviceGray":
          return this.gray;
        case "RGB":
        case "DeviceRGB":
          return this.rgb;
        case "CMYK":
        case "DeviceCMYK":
          return this.cmyk;
        case "CalGray":
          s = a.fetchIfRef(e[1]);
          l = s.getArray("WhitePoint");
          h = s.getArray("BlackPoint");
          u = s.get("Gamma");
          return new CalGrayCS(l, h, u);
        case "CalRGB":
          s = a.fetchIfRef(e[1]);
          l = s.getArray("WhitePoint");
          h = s.getArray("BlackPoint");
          u = s.getArray("Gamma");
          const d = s.getArray("Matrix");
          return new CalRGBCS(l, h, u, d);
        case "ICCBased":
          const f = e[1] instanceof Ref;
          if (f) {
            const t = n.getByRef(e[1]);
            if (t) return t;
          }
          const g = a.fetchIfRef(e[1]),
            p = g.dict;
          o = p.get("N");
          if (IccColorSpace.isUsable) try {
            const t = new IccColorSpace(g.getBytes(), "ICCBased", o);
            f && n.set(null, e[1], t);
            return t;
          } catch (t) {
            if (t instanceof MissingDataException) throw t;
            warn(`ICCBased color space (${e[1]}): "${t}".`);
          }
          const m = p.getRaw("Alternate");
          if (m) {
            const e = this.#R(m, t);
            if (e.numComps === o) return e;
            warn("ICCBased color space: Ignoring incorrect /Alternate entry.");
          }
          if (1 === o) return this.gray;
          if (3 === o) return this.rgb;
          if (4 === o) return this.cmyk;
          break;
        case "Pattern":
          c = e[1] || null;
          c && (c = this.#R(c, t));
          return new PatternCS(c);
        case "I":
        case "Indexed":
          c = this.#R(e[1], t);
          const b = MathClamp(a.fetchIfRef(e[2]), 0, 255),
            y = a.fetchIfRef(e[3]);
          return new IndexedCS(c, b, y);
        case "Separation":
        case "DeviceN":
          const w = a.fetchIfRef(e[1]);
          o = Array.isArray(w) ? w.length : 1;
          c = this.#R(e[2], t);
          const x = i.create(e[3]);
          return new AlternateCS(o, c, x);
        case "Lab":
          s = a.fetchIfRef(e[1]);
          l = s.getArray("WhitePoint");
          h = s.getArray("BlackPoint");
          const S = s.getArray("Range");
          return new LabCS(l, h, S);
        default:
          warn(`Unimplemented ColorSpace object: ${r}`);
          return this.gray;
      }
    }
    warn(`Unrecognized ColorSpace object: ${e}`);
    return this.gray;
  }
  static get gray() {
    return shadow(this, "gray", new DeviceGrayCS());
  }
  static get rgb() {
    return shadow(this, "rgb", new DeviceRgbCS());
  }
  static get rgba() {
    return shadow(this, "rgba", new DeviceRgbaCS());
  }
  static get cmyk() {
    if (CmykICCBasedCS.isUsable) try {
      return shadow(this, "cmyk", new CmykICCBasedCS());
    } catch {
      warn("CMYK fallback: DeviceCMYK");
    }
    return shadow(this, "cmyk", new DeviceCmykCS());
  }
}
class JpegError extends Jt {
  constructor(e) {
    super(e, "JpegError");
  }
}
class DNLMarkerError extends Jt {
  constructor(e, t) {
    super(e, "DNLMarkerError");
    this.scanLines = t;
  }
}
class EOIMarkerError extends Jt {
  constructor(e) {
    super(e, "EOIMarkerError");
  }
}
const Sa = new Uint8Array([0, 1, 8, 16, 9, 2, 3, 10, 17, 24, 32, 25, 18, 11, 4, 5, 12, 19, 26, 33, 40, 48, 41, 34, 27, 20, 13, 6, 7, 14, 21, 28, 35, 42, 49, 56, 57, 50, 43, 36, 29, 22, 15, 23, 30, 37, 44, 51, 58, 59, 52, 45, 38, 31, 39, 46, 53, 60, 61, 54, 47, 55, 62, 63]),
  Aa = 4017,
  ka = 799,
  Ca = 3406,
  va = 2276,
  Fa = 1567,
  Ia = 3784,
  Ta = 5793,
  Oa = 2896;
function buildHuffmanTable(e, t) {
  let a,
    r,
    i = 0,
    n = 16;
  for (; n > 0 && !e[n - 1];) n--;
  const s = [{
    children: [],
    index: 0
  }];
  let o,
    c = s[0];
  for (a = 0; a < n; a++) {
    for (r = 0; r < e[a]; r++) {
      c = s.pop();
      c.children[c.index] = t[i];
      for (; c.index > 0;) c = s.pop();
      c.index++;
      s.push(c);
      for (; s.length <= a;) {
        s.push(o = {
          children: [],
          index: 0
        });
        c.children[c.index] = o.children;
        c = o;
      }
      i++;
    }
    if (a + 1 < n) {
      s.push(o = {
        children: [],
        index: 0
      });
      c.children[c.index] = o.children;
      c = o;
    }
  }
  return s[0].children;
}
function getBlockBufferOffset(e, t, a) {
  return 64 * ((e.blocksPerLine + 1) * t + a);
}
function decodeScan(e, t, a, r, i, n, s, o, c, l = !1) {
  const h = a.mcusPerLine,
    u = a.progressive,
    d = t;
  let f = 0,
    g = 0;
  function readBit() {
    if (g > 0) {
      g--;
      return f >> g & 1;
    }
    f = e[t++];
    if (255 === f) {
      const r = e[t++];
      if (r) {
        if (220 === r && l) {
          const r = readUint16(e, t += 2);
          t += 2;
          if (r > 0 && r !== a.scanLines) throw new DNLMarkerError("Found DNL marker (0xFFDC) while parsing scan data", r);
        } else if (217 === r) {
          if (l) {
            const e = y * (8 === a.precision ? 8 : 0);
            if (e > 0 && Math.round(a.scanLines / e) >= 5) throw new DNLMarkerError("Found EOI marker (0xFFD9) while parsing scan data, possibly caused by incorrect `scanLines` parameter", e);
          }
          throw new EOIMarkerError("Found EOI marker (0xFFD9) while parsing scan data");
        }
        throw new JpegError(`unexpected marker ${(f << 8 | r).toString(16)}`);
      }
    }
    g = 7;
    return f >>> 7;
  }
  function decodeHuffman(e) {
    let t = e;
    for (;;) {
      t = t[readBit()];
      switch (typeof t) {
        case "number":
          return t;
        case "object":
          continue;
      }
      throw new JpegError("invalid huffman sequence");
    }
  }
  function receive(e) {
    let t = 0;
    for (; e > 0;) {
      t = t << 1 | readBit();
      e--;
    }
    return t;
  }
  function receiveAndExtend(e) {
    if (1 === e) return 1 === readBit() ? 1 : -1;
    const t = receive(e);
    return t >= 1 << e - 1 ? t : t + (-1 << e) + 1;
  }
  let p = 0;
  let m,
    b = 0;
  let y = 0;
  function decodeMcu(e, t, a, r, i) {
    const n = a % h;
    y = (a / h | 0) * e.v + r;
    const s = n * e.h + i;
    t(e, getBlockBufferOffset(e, y, s));
  }
  function decodeBlock(e, t, a) {
    y = a / e.blocksPerLine | 0;
    const r = a % e.blocksPerLine;
    t(e, getBlockBufferOffset(e, y, r));
  }
  const w = r.length;
  let x, S, k, C, v, F;
  F = u ? 0 === n ? 0 === o ? function decodeDCFirst(e, t) {
    const a = decodeHuffman(e.huffmanTableDC),
      r = 0 === a ? 0 : receiveAndExtend(a) << c;
    e.blockData[t] = e.pred += r;
  } : function decodeDCSuccessive(e, t) {
    e.blockData[t] |= readBit() << c;
  } : 0 === o ? function decodeACFirst(e, t) {
    if (p > 0) {
      p--;
      return;
    }
    let a = n;
    const r = s;
    for (; a <= r;) {
      const r = decodeHuffman(e.huffmanTableAC),
        i = 15 & r,
        n = r >> 4;
      if (0 === i) {
        if (n < 15) {
          p = receive(n) + (1 << n) - 1;
          break;
        }
        a += 16;
        continue;
      }
      a += n;
      const s = Sa[a];
      e.blockData[t + s] = receiveAndExtend(i) * (1 << c);
      a++;
    }
  } : function decodeACSuccessive(e, t) {
    let a = n;
    const r = s;
    let i,
      o,
      l = 0;
    for (; a <= r;) {
      const r = t + Sa[a],
        n = e.blockData[r] < 0 ? -1 : 1;
      switch (b) {
        case 0:
          o = decodeHuffman(e.huffmanTableAC);
          i = 15 & o;
          l = o >> 4;
          if (0 === i) {
            if (l < 15) {
              p = receive(l) + (1 << l);
              b = 4;
            } else {
              l = 16;
              b = 1;
            }
          } else {
            if (1 !== i) throw new JpegError("invalid ACn encoding");
            m = receiveAndExtend(i);
            b = l ? 2 : 3;
          }
          continue;
        case 1:
        case 2:
          if (e.blockData[r]) e.blockData[r] += n * (readBit() << c);else {
            l--;
            0 === l && (b = 2 === b ? 3 : 0);
          }
          break;
        case 3:
          if (e.blockData[r]) e.blockData[r] += n * (readBit() << c);else {
            e.blockData[r] = m << c;
            b = 0;
          }
          break;
        case 4:
          e.blockData[r] && (e.blockData[r] += n * (readBit() << c));
      }
      a++;
    }
    if (4 === b) {
      p--;
      0 === p && (b = 0);
    }
  } : function decodeBaseline(e, t) {
    const a = decodeHuffman(e.huffmanTableDC),
      r = 0 === a ? 0 : receiveAndExtend(a);
    e.blockData[t] = e.pred += r;
    let i = 1;
    for (; i < 64;) {
      const a = decodeHuffman(e.huffmanTableAC),
        r = 15 & a,
        n = a >> 4;
      if (0 === r) {
        if (n < 15) break;
        i += 16;
        continue;
      }
      i += n;
      const s = Sa[i];
      e.blockData[t + s] = receiveAndExtend(r);
      i++;
    }
  };
  let T,
    O = 0;
  const M = 1 === w ? r[0].blocksPerLine * r[0].blocksPerColumn : h * a.mcusPerColumn;
  let D, R;
  for (; O <= M;) {
    const a = i ? Math.min(M - O, i) : M;
    if (a > 0) {
      for (S = 0; S < w; S++) r[S].pred = 0;
      p = 0;
      if (1 === w) {
        x = r[0];
        for (v = 0; v < a; v++) {
          decodeBlock(x, F, O);
          O++;
        }
      } else for (v = 0; v < a; v++) {
        for (S = 0; S < w; S++) {
          x = r[S];
          D = x.h;
          R = x.v;
          for (k = 0; k < R; k++) for (C = 0; C < D; C++) decodeMcu(x, F, O, k, C);
        }
        O++;
      }
    }
    g = 0;
    T = findNextFileMarker(e, t);
    if (!T) break;
    if (T.invalid) {
      warn(`decodeScan - ${a > 0 ? "unexpected" : "excessive"} MCU data, current marker is: ${T.invalid}`);
      t = T.offset;
    }
    if (!(T.marker >= 65488 && T.marker <= 65495)) break;
    t += 2;
  }
  return t - d;
}
function quantizeAndInverse(e, t, a) {
  const r = e.quantizationTable,
    i = e.blockData;
  let n, s, o, c, l, h, u, d, f, g, p, m, b, y, w, x, S;
  if (!r) throw new JpegError("missing required Quantization Table.");
  for (let e = 0; e < 64; e += 8) {
    f = i[t + e];
    g = i[t + e + 1];
    p = i[t + e + 2];
    m = i[t + e + 3];
    b = i[t + e + 4];
    y = i[t + e + 5];
    w = i[t + e + 6];
    x = i[t + e + 7];
    f *= r[e];
    if (0 !== (g | p | m | b | y | w | x)) {
      g *= r[e + 1];
      p *= r[e + 2];
      m *= r[e + 3];
      b *= r[e + 4];
      y *= r[e + 5];
      w *= r[e + 6];
      x *= r[e + 7];
      n = Ta * f + 128 >> 8;
      s = Ta * b + 128 >> 8;
      o = p;
      c = w;
      l = Oa * (g - x) + 128 >> 8;
      d = Oa * (g + x) + 128 >> 8;
      h = m << 4;
      u = y << 4;
      n = n + s + 1 >> 1;
      s = n - s;
      S = o * Ia + c * Fa + 128 >> 8;
      o = o * Fa - c * Ia + 128 >> 8;
      c = S;
      l = l + u + 1 >> 1;
      u = l - u;
      d = d + h + 1 >> 1;
      h = d - h;
      n = n + c + 1 >> 1;
      c = n - c;
      s = s + o + 1 >> 1;
      o = s - o;
      S = l * va + d * Ca + 2048 >> 12;
      l = l * Ca - d * va + 2048 >> 12;
      d = S;
      S = h * ka + u * Aa + 2048 >> 12;
      h = h * Aa - u * ka + 2048 >> 12;
      u = S;
      a[e] = n + d;
      a[e + 7] = n - d;
      a[e + 1] = s + u;
      a[e + 6] = s - u;
      a[e + 2] = o + h;
      a[e + 5] = o - h;
      a[e + 3] = c + l;
      a[e + 4] = c - l;
    } else {
      S = Ta * f + 512 >> 10;
      a[e] = S;
      a[e + 1] = S;
      a[e + 2] = S;
      a[e + 3] = S;
      a[e + 4] = S;
      a[e + 5] = S;
      a[e + 6] = S;
      a[e + 7] = S;
    }
  }
  for (let e = 0; e < 8; ++e) {
    f = a[e];
    g = a[e + 8];
    p = a[e + 16];
    m = a[e + 24];
    b = a[e + 32];
    y = a[e + 40];
    w = a[e + 48];
    x = a[e + 56];
    if (0 !== (g | p | m | b | y | w | x)) {
      n = Ta * f + 2048 >> 12;
      s = Ta * b + 2048 >> 12;
      o = p;
      c = w;
      l = Oa * (g - x) + 2048 >> 12;
      d = Oa * (g + x) + 2048 >> 12;
      h = m;
      u = y;
      n = 4112 + (n + s + 1 >> 1);
      s = n - s;
      S = o * Ia + c * Fa + 2048 >> 12;
      o = o * Fa - c * Ia + 2048 >> 12;
      c = S;
      l = l + u + 1 >> 1;
      u = l - u;
      d = d + h + 1 >> 1;
      h = d - h;
      n = n + c + 1 >> 1;
      c = n - c;
      s = s + o + 1 >> 1;
      o = s - o;
      S = l * va + d * Ca + 2048 >> 12;
      l = l * Ca - d * va + 2048 >> 12;
      d = S;
      S = h * ka + u * Aa + 2048 >> 12;
      h = h * Aa - u * ka + 2048 >> 12;
      u = S;
      f = n + d;
      x = n - d;
      g = s + u;
      w = s - u;
      p = o + h;
      y = o - h;
      m = c + l;
      b = c - l;
      f < 16 ? f = 0 : f >= 4080 ? f = 255 : f >>= 4;
      g < 16 ? g = 0 : g >= 4080 ? g = 255 : g >>= 4;
      p < 16 ? p = 0 : p >= 4080 ? p = 255 : p >>= 4;
      m < 16 ? m = 0 : m >= 4080 ? m = 255 : m >>= 4;
      b < 16 ? b = 0 : b >= 4080 ? b = 255 : b >>= 4;
      y < 16 ? y = 0 : y >= 4080 ? y = 255 : y >>= 4;
      w < 16 ? w = 0 : w >= 4080 ? w = 255 : w >>= 4;
      x < 16 ? x = 0 : x >= 4080 ? x = 255 : x >>= 4;
      i[t + e] = f;
      i[t + e + 8] = g;
      i[t + e + 16] = p;
      i[t + e + 24] = m;
      i[t + e + 32] = b;
      i[t + e + 40] = y;
      i[t + e + 48] = w;
      i[t + e + 56] = x;
    } else {
      S = Ta * f + 8192 >> 14;
      S = S < -2040 ? 0 : S >= 2024 ? 255 : S + 2056 >> 4;
      i[t + e] = S;
      i[t + e + 8] = S;
      i[t + e + 16] = S;
      i[t + e + 24] = S;
      i[t + e + 32] = S;
      i[t + e + 40] = S;
      i[t + e + 48] = S;
      i[t + e + 56] = S;
    }
  }
}
function buildComponentData(e, t) {
  const a = t.blocksPerLine,
    r = t.blocksPerColumn,
    i = new Int16Array(64);
  for (let e = 0; e < r; e++) for (let r = 0; r < a; r++) {
    quantizeAndInverse(t, getBlockBufferOffset(t, e, r), i);
  }
  return t.blockData;
}
function findNextFileMarker(e, t, a = t) {
  const r = e.length - 1;
  let i = a < t ? a : t;
  if (t >= r) return null;
  const n = readUint16(e, t);
  if (n >= 65472 && n <= 65534) return {
    invalid: null,
    marker: n,
    offset: t
  };
  let s = readUint16(e, i);
  for (; !(s >= 65472 && s <= 65534);) {
    if (++i >= r) return null;
    s = readUint16(e, i);
  }
  return {
    invalid: n.toString(16),
    marker: s,
    offset: i
  };
}
function prepareComponents(e) {
  const t = Math.ceil(e.samplesPerLine / 8 / e.maxH),
    a = Math.ceil(e.scanLines / 8 / e.maxV);
  for (const r of e.components) {
    const i = Math.ceil(Math.ceil(e.samplesPerLine / 8) * r.h / e.maxH),
      n = Math.ceil(Math.ceil(e.scanLines / 8) * r.v / e.maxV),
      s = t * r.h,
      o = 64 * (a * r.v) * (s + 1);
    r.blockData = new Int16Array(o);
    r.blocksPerLine = i;
    r.blocksPerColumn = n;
  }
  e.mcusPerLine = t;
  e.mcusPerColumn = a;
}
function readDataBlock(e, t) {
  const a = readUint16(e, t);
  let r = (t += 2) + a - 2;
  const i = findNextFileMarker(e, r, t);
  if (i?.invalid) {
    warn("readDataBlock - incorrect length, current marker is: " + i.invalid);
    r = i.offset;
  }
  const n = e.subarray(t, r);
  return {
    appData: n,
    oldOffset: t,
    newOffset: t + n.length
  };
}
function skipData(e, t) {
  const a = readUint16(e, t),
    r = (t += 2) + a - 2,
    i = findNextFileMarker(e, r, t);
  return i?.invalid ? i.offset : r;
}