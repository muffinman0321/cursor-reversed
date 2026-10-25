class JpegImage {
  constructor({
    decodeTransform: e = null,
    colorTransform: t = -1
  } = {}) {
    this._decodeTransform = e;
    this._colorTransform = t;
  }
  static canUseImageDecoder(e, t = -1) {
    let a = null,
      r = 0,
      i = null,
      n = readUint16(e, r);
    r += 2;
    if (65496 !== n) throw new JpegError("SOI not found");
    n = readUint16(e, r);
    r += 2;
    e: for (; 65497 !== n;) {
      switch (n) {
        case 65505:
          const {
            appData: t,
            oldOffset: s,
            newOffset: o
          } = readDataBlock(e, r);
          r = o;
          if (69 === t[0] && 120 === t[1] && 105 === t[2] && 102 === t[3] && 0 === t[4] && 0 === t[5]) {
            if (a) throw new JpegError("Duplicate EXIF-blocks found.");
            a = {
              exifStart: s + 6,
              exifEnd: o
            };
          }
          n = readUint16(e, r);
          r += 2;
          continue;
        case 65472:
        case 65473:
        case 65474:
          i = e[r + 7];
          break e;
        case 65535:
          255 !== e[r] && r--;
      }
      r = skipData(e, r);
      n = readUint16(e, r);
      r += 2;
    }
    return 4 === i || 3 === i && 0 === t ? null : a || {};
  }
  parse(e, {
    dnlScanLines: t = null
  } = {}) {
    let a,
      r,
      i = 0,
      n = null,
      s = null,
      o = 0;
    const c = [],
      l = [],
      h = [];
    let u = readUint16(e, i);
    i += 2;
    if (65496 !== u) throw new JpegError("SOI not found");
    u = readUint16(e, i);
    i += 2;
    e: for (; 65497 !== u;) {
      let d, f, g;
      switch (u) {
        case 65504:
        case 65505:
        case 65506:
        case 65507:
        case 65508:
        case 65509:
        case 65510:
        case 65511:
        case 65512:
        case 65513:
        case 65514:
        case 65515:
        case 65516:
        case 65517:
        case 65518:
        case 65519:
        case 65534:
          const {
            appData: p,
            newOffset: m
          } = readDataBlock(e, i);
          i = m;
          65504 === u && 74 === p[0] && 70 === p[1] && 73 === p[2] && 70 === p[3] && 0 === p[4] && (n = {
            version: {
              major: p[5],
              minor: p[6]
            },
            densityUnits: p[7],
            xDensity: p[8] << 8 | p[9],
            yDensity: p[10] << 8 | p[11],
            thumbWidth: p[12],
            thumbHeight: p[13],
            thumbData: p.subarray(14, 14 + 3 * p[12] * p[13])
          });
          65518 === u && 65 === p[0] && 100 === p[1] && 111 === p[2] && 98 === p[3] && 101 === p[4] && (s = {
            version: p[5] << 8 | p[6],
            flags0: p[7] << 8 | p[8],
            flags1: p[9] << 8 | p[10],
            transformCode: p[11]
          });
          break;
        case 65499:
          const b = readUint16(e, i);
          i += 2;
          const y = b + i - 2;
          let w;
          for (; i < y;) {
            const t = e[i++],
              a = new Uint16Array(64);
            if (t >> 4) {
              if (t >> 4 != 1) throw new JpegError("DQT - invalid table spec");
              for (f = 0; f < 64; f++) {
                w = Sa[f];
                a[w] = readUint16(e, i);
                i += 2;
              }
            } else for (f = 0; f < 64; f++) {
              w = Sa[f];
              a[w] = e[i++];
            }
            c[15 & t] = a;
          }
          break;
        case 65472:
        case 65473:
        case 65474:
          if (a) throw new JpegError("Only single frame JPEGs supported");
          i += 2;
          a = {};
          a.extended = 65473 === u;
          a.progressive = 65474 === u;
          a.precision = e[i++];
          const x = readUint16(e, i);
          i += 2;
          a.scanLines = t || x;
          a.samplesPerLine = readUint16(e, i);
          i += 2;
          a.components = [];
          a.componentIds = {};
          const S = e[i++];
          let k = 0,
            C = 0;
          for (d = 0; d < S; d++) {
            const t = e[i],
              r = e[i + 1] >> 4,
              n = 15 & e[i + 1];
            k < r && (k = r);
            C < n && (C = n);
            const s = e[i + 2];
            g = a.components.push({
              h: r,
              v: n,
              quantizationId: s,
              quantizationTable: null
            });
            a.componentIds[t] = g - 1;
            i += 3;
          }
          a.maxH = k;
          a.maxV = C;
          prepareComponents(a);
          break;
        case 65476:
          const v = readUint16(e, i);
          i += 2;
          for (d = 2; d < v;) {
            const t = e[i++],
              a = new Uint8Array(16);
            let r = 0;
            for (f = 0; f < 16; f++, i++) r += a[f] = e[i];
            const n = new Uint8Array(r);
            for (f = 0; f < r; f++, i++) n[f] = e[i];
            d += 17 + r;
            (t >> 4 ? l : h)[15 & t] = buildHuffmanTable(a, n);
          }
          break;
        case 65501:
          i += 2;
          r = readUint16(e, i);
          i += 2;
          break;
        case 65498:
          const F = 1 === ++o && !t;
          i += 2;
          const T = e[i++],
            O = [];
          for (d = 0; d < T; d++) {
            const t = e[i++],
              r = a.componentIds[t],
              n = a.components[r];
            n.index = t;
            const s = e[i++];
            n.huffmanTableDC = h[s >> 4];
            n.huffmanTableAC = l[15 & s];
            O.push(n);
          }
          const M = e[i++],
            D = e[i++],
            R = e[i++];
          try {
            i += decodeScan(e, i, a, O, r, M, D, R >> 4, 15 & R, F);
          } catch (t) {
            if (t instanceof DNLMarkerError) {
              warn(`${t.message} -- attempting to re-parse the JPEG image.`);
              return this.parse(e, {
                dnlScanLines: t.scanLines
              });
            }
            if (t instanceof EOIMarkerError) {
              warn(`${t.message} -- ignoring the rest of the image data.`);
              break e;
            }
            throw t;
          }
          break;
        case 65500:
          i += 4;
          break;
        case 65535:
          255 !== e[i] && i--;
          break;
        default:
          const N = findNextFileMarker(e, i - 2, i - 3);
          if (N?.invalid) {
            warn("JpegImage.parse - unexpected data, current marker is: " + N.invalid);
            i = N.offset;
            break;
          }
          if (!N || i >= e.length - 1) {
            warn("JpegImage.parse - reached the end of the image data without finding an EOI marker (0xFFD9).");
            break e;
          }
          throw new JpegError("JpegImage.parse - unknown marker: " + u.toString(16));
      }
      u = readUint16(e, i);
      i += 2;
    }
    if (!a) throw new JpegError("JpegImage.parse - no frame data found.");
    this.width = a.samplesPerLine;
    this.height = a.scanLines;
    this.jfif = n;
    this.adobe = s;
    this.components = [];
    for (const e of a.components) {
      const t = c[e.quantizationId];
      t && (e.quantizationTable = t);
      this.components.push({
        index: e.index,
        output: buildComponentData(0, e),
        scaleX: e.h / a.maxH,
        scaleY: e.v / a.maxV,
        blocksPerLine: e.blocksPerLine,
        blocksPerColumn: e.blocksPerColumn
      });
    }
    this.numComponents = this.components.length;
  }
  _getLinearizedBlockData(e, t, a = !1) {
    const r = this.width / e,
      i = this.height / t;
    let n,
      s,
      o,
      c,
      l,
      h,
      u,
      d,
      f,
      g,
      p,
      m = 0;
    const b = this.components.length,
      y = e * t * b,
      w = new Uint8ClampedArray(y),
      x = new Uint32Array(e),
      S = 4294967288;
    let k;
    for (u = 0; u < b; u++) {
      n = this.components[u];
      s = n.scaleX * r;
      o = n.scaleY * i;
      m = u;
      p = n.output;
      c = n.blocksPerLine + 1 << 3;
      if (s !== k) {
        for (l = 0; l < e; l++) {
          d = 0 | l * s;
          x[l] = (d & S) << 3 | 7 & d;
        }
        k = s;
      }
      for (h = 0; h < t; h++) {
        d = 0 | h * o;
        g = c * (d & S) | (7 & d) << 3;
        for (l = 0; l < e; l++) {
          w[m] = p[g + x[l]];
          m += b;
        }
      }
    }
    let C = this._decodeTransform;
    a || 4 !== b || C || (C = new Int32Array([-256, 255, -256, 255, -256, 255, -256, 255]));
    if (C) for (u = 0; u < y;) for (d = 0, f = 0; d < b; d++, u++, f += 2) w[u] = (w[u] * C[f] >> 8) + C[f + 1];
    return w;
  }
  get _isColorConversionNeeded() {
    return this.adobe ? !!this.adobe.transformCode : 3 === this.numComponents ? 0 !== this._colorTransform && (82 !== this.components[0].index || 71 !== this.components[1].index || 66 !== this.components[2].index) : 1 === this._colorTransform;
  }
  _convertYccToRgb(e) {
    let t, a, r;
    for (let i = 0, n = e.length; i < n; i += 3) {
      t = e[i];
      a = e[i + 1];
      r = e[i + 2];
      e[i] = t - 179.456 + 1.402 * r;
      e[i + 1] = t + 135.459 - .344 * a - .714 * r;
      e[i + 2] = t - 226.816 + 1.772 * a;
    }
    return e;
  }
  _convertYccToRgba(e, t) {
    for (let a = 0, r = 0, i = e.length; a < i; a += 3, r += 4) {
      const i = e[a],
        n = e[a + 1],
        s = e[a + 2];
      t[r] = i - 179.456 + 1.402 * s;
      t[r + 1] = i + 135.459 - .344 * n - .714 * s;
      t[r + 2] = i - 226.816 + 1.772 * n;
      t[r + 3] = 255;
    }
    return t;
  }
  _convertYcckToRgb(e) {
    this._convertYcckToCmyk(e);
    return this._convertCmykToRgb(e);
  }
  _convertYcckToRgba(e) {
    this._convertYcckToCmyk(e);
    return this._convertCmykToRgba(e);
  }
  _convertYcckToCmyk(e) {
    let t, a, r;
    for (let i = 0, n = e.length; i < n; i += 4) {
      t = e[i];
      a = e[i + 1];
      r = e[i + 2];
      e[i] = 434.456 - t - 1.402 * r;
      e[i + 1] = 119.541 - t + .344 * a + .714 * r;
      e[i + 2] = 481.816 - t - 1.772 * a;
    }
    return e;
  }
  _convertCmykToRgb(e) {
    const t = e.length / 4;
    ColorSpaceUtils.cmyk.getRgbBuffer(e, 0, t, e, 0, 8, 0);
    return e.subarray(0, 3 * t);
  }
  _convertCmykToRgba(e) {
    ColorSpaceUtils.cmyk.getRgbBuffer(e, 0, e.length / 4, e, 0, 8, 1);
    if (ColorSpaceUtils.cmyk instanceof DeviceCmykCS) for (let t = 3, a = e.length; t < a; t += 4) e[t] = 255;
    return e;
  }
  getData({
    width: e,
    height: t,
    forceRGBA: a = !1,
    forceRGB: r = !1,
    isSourcePDF: i = !1
  }) {
    if (this.numComponents > 4) throw new JpegError("Unsupported color mode");
    const n = this._getLinearizedBlockData(e, t, i);
    if (1 === this.numComponents && (a || r)) {
      const e = n.length * (a ? 4 : 3),
        t = new Uint8ClampedArray(e);
      let r = 0;
      if (a) !function grayToRGBA(e, t) {
        if (FeatureTest.isLittleEndian) for (let a = 0, r = e.length; a < r; a++) t[a] = 65793 * e[a] | 4278190080;else for (let a = 0, r = e.length; a < r; a++) t[a] = 16843008 * e[a] | 255;
      }(n, new Uint32Array(t.buffer));else for (const e of n) {
        t[r++] = e;
        t[r++] = e;
        t[r++] = e;
      }
      return t;
    }
    if (3 === this.numComponents && this._isColorConversionNeeded) {
      if (a) {
        const e = new Uint8ClampedArray(n.length / 3 * 4);
        return this._convertYccToRgba(n, e);
      }
      return this._convertYccToRgb(n);
    }
    if (4 === this.numComponents) {
      if (this._isColorConversionNeeded) return a ? this._convertYcckToRgba(n) : r ? this._convertYcckToRgb(n) : this._convertYcckToCmyk(n);
      if (a) return this._convertCmykToRgba(n);
      if (r) return this._convertCmykToRgb(n);
    }
    return n;
  }
}
class JpegStream extends DecodeStream {
  static #M = FeatureTest.isImageDecoderSupported;
  constructor(e, t, a) {
    super(t);
    this.stream = e;
    this.dict = e.dict;
    this.maybeLength = t;
    this.params = a;
  }
  static get canUseImageDecoder() {
    return shadow(this, "canUseImageDecoder", this.#M ? ImageDecoder.isTypeSupported("image/jpeg") : Promise.resolve(!1));
  }
  static setOptions({
    isImageDecoderSupported: e = !1
  }) {
    this.#M = e;
  }
  get bytes() {
    return shadow(this, "bytes", this.stream.getBytes(this.maybeLength));
  }
  ensureBuffer(e) {}
  readBlock() {
    this.decodeImage();
  }
  get jpegOptions() {
    const e = {
        decodeTransform: void 0,
        colorTransform: void 0
      },
      t = this.dict.getArray("D", "Decode");
    if ((this.forceRGBA || this.forceRGB) && Array.isArray(t)) {
      const a = this.dict.get("BPC", "BitsPerComponent") || 8,
        r = t.length,
        i = new Int32Array(r);
      let n = !1;
      const s = (1 << a) - 1;
      for (let e = 0; e < r; e += 2) {
        i[e] = 256 * (t[e + 1] - t[e]) | 0;
        i[e + 1] = t[e] * s | 0;
        256 === i[e] && 0 === i[e + 1] || (n = !0);
      }
      n && (e.decodeTransform = i);
    }
    if (this.params instanceof Dict) {
      const t = this.params.get("ColorTransform");
      Number.isInteger(t) && (e.colorTransform = t);
    }
    return shadow(this, "jpegOptions", e);
  }
  #N(e) {
    for (let t = 0, a = e.length - 1; t < a; t++) if (255 === e[t] && 216 === e[t + 1]) {
      t > 0 && (e = e.subarray(t));
      break;
    }
    return e;
  }
  decodeImage(e) {
    if (this.eof) return this.buffer;
    e = this.#N(e || this.bytes);
    const t = new JpegImage(this.jpegOptions);
    t.parse(e);
    const a = t.getData({
      width: this.drawWidth,
      height: this.drawHeight,
      forceRGBA: this.forceRGBA,
      forceRGB: this.forceRGB,
      isSourcePDF: !0
    });
    this.buffer = a;
    this.bufferLength = a.length;
    this.eof = !0;
    return this.buffer;
  }
  get canAsyncDecodeImageFromBuffer() {
    return this.stream.isAsync;
  }
  async getTransferableImage() {
    if (!(await JpegStream.canUseImageDecoder)) return null;
    const e = this.jpegOptions;
    if (e.decodeTransform) return null;
    let t;
    try {
      const a = this.canAsyncDecodeImageFromBuffer && (await this.stream.asyncGetBytes()) || this.bytes;
      if (!a) return null;
      let r = this.#N(a);
      const i = JpegImage.canUseImageDecoder(r, e.colorTransform);
      if (!i) return null;
      if (i.exifStart) {
        r = r.slice();
        r.fill(0, i.exifStart, i.exifEnd);
      }
      t = new ImageDecoder({
        data: r,
        type: "image/jpeg",
        preferAnimation: !1
      });
      return (await t.decode()).image;
    } catch (e) {
      warn(`getTransferableImage - failed: "${e}".`);
      return null;
    } finally {
      t?.close();
    }
  }
}
const Ma = async function OpenJPEG(e = {}) {
  var t = e,
    a = "./this.program",
    quit_ = (e, t) => {
      throw t;
    },
    r = import.meta.url;
  try {
    new URL(".", r).href;
  } catch {}
  0;
  var i,
    n,
    s,
    o,
    c,
    l,
    h,
    u,
    d = console.log.bind(console),
    f = console.error.bind(console),
    g = !1,
    p = !1;
  function updateMemoryViews() {
    var e = o.buffer;
    c = new Int8Array(e);
    new Int16Array(e);
    l = new Uint8Array(e);
    new Uint16Array(e);
    h = new Int32Array(e);
    u = new Uint32Array(e);
    new Float32Array(e);
    new Float64Array(e);
    new BigInt64Array(e);
    new BigUint64Array(e);
  }
  class ExitStatus {
    name = "ExitStatus";
    constructor(e) {
      this.message = `Program terminated with exit(${e})`;
      this.status = e;
    }
  }
  var m,
    callRuntimeCallbacks = e => {
      for (; e.length > 0;) e.shift()(t);
    },
    b = [],
    addOnPostRun = e => b.push(e),
    y = [],
    addOnPreRun = e => y.push(e),
    w = !0,
    x = 0,
    S = {},
    handleException = e => {
      if (e instanceof ExitStatus || "unwind" == e) return i;
      quit_(0, e);
    },
    keepRuntimeAlive = () => w || x > 0,
    _proc_exit = e => {
      i = e;
      if (!keepRuntimeAlive()) {
        t.onExit?.(e);
        g = !0;
      }
      quit_(0, new ExitStatus(e));
    },
    _exit = (e, t) => {
      i = e;
      _proc_exit(e);
    },
    callUserCallback = e => {
      if (!g) try {
        e();
        (() => {
          if (!keepRuntimeAlive()) try {
            _exit(i);
          } catch (e) {
            handleException(e);
          }
        })();
      } catch (e) {
        handleException(e);
      }
    },
    alignMemory = (e, t) => Math.ceil(e / t) * t,
    growMemory = e => {
      var t = (e - o.buffer.byteLength + 65535) / 65536 | 0;
      try {
        o.grow(t);
        updateMemoryViews();
        return 1;
      } catch (e) {}
    },
    k = {},
    getEnvStrings = () => {
      if (!getEnvStrings.strings) {
        var e = {
          USER: "web_user",
          LOGNAME: "web_user",
          PATH: "/",
          PWD: "/",
          HOME: "/home/web_user",
          LANG: ("object" == typeof navigator && navigator.language || "C").replace("-", "_") + ".UTF-8",
          _: a || "./this.program"
        };
        for (var t in k) void 0 === k[t] ? delete e[t] : e[t] = k[t];
        var r = [];
        for (var t in e) r.push(`${t}=${e[t]}`);
        getEnvStrings.strings = r;
      }
      return getEnvStrings.strings;
    },
    stringToUTF8 = (e, t, a) => ((e, t, a, r) => {
      if (!(r > 0)) return 0;
      for (var i = a, n = a + r - 1, s = 0; s < e.length; ++s) {
        var o = e.codePointAt(s);
        if (o <= 127) {
          if (a >= n) break;
          t[a++] = o;
        } else if (o <= 2047) {
          if (a + 1 >= n) break;
          t[a++] = 192 | o >> 6;
          t[a++] = 128 | 63 & o;
        } else if (o <= 65535) {
          if (a + 2 >= n) break;
          t[a++] = 224 | o >> 12;
          t[a++] = 128 | o >> 6 & 63;
          t[a++] = 128 | 63 & o;
        } else {
          if (a + 3 >= n) break;
          t[a++] = 240 | o >> 18;
          t[a++] = 128 | o >> 12 & 63;
          t[a++] = 128 | o >> 6 & 63;
          t[a++] = 128 | 63 & o;
          s++;
        }
      }
      t[a] = 0;
      return a - i;
    })(e, l, t, a),
    lengthBytesUTF8 = e => {
      for (var t = 0, a = 0; a < e.length; ++a) {
        var r = e.charCodeAt(a);
        if (r <= 127) t++;else if (r <= 2047) t += 2;else if (r >= 55296 && r <= 57343) {
          t += 4;
          ++a;
        } else t += 3;
      }
      return t;
    },
    C = [null, [], []],
    v = "undefined" != typeof TextDecoder ? new TextDecoder() : void 0,
    UTF8ArrayToString = (e, t = 0, a, r) => {
      var i = ((e, t, a, r) => {
        var i = t + a;
        if (r) return i;
        for (; e[t] && !(t >= i);) ++t;
        return t;
      })(e, t, a, r);
      if (i - t > 16 && e.buffer && v) return v.decode(e.subarray(t, i));
      for (var n = ""; t < i;) {
        var s = e[t++];
        if (128 & s) {
          var o = 63 & e[t++];
          if (192 != (224 & s)) {
            var c = 63 & e[t++];
            if ((s = 224 == (240 & s) ? (15 & s) << 12 | o << 6 | c : (7 & s) << 18 | o << 12 | c << 6 | 63 & e[t++]) < 65536) n += String.fromCharCode(s);else {
              var l = s - 65536;
              n += String.fromCharCode(55296 | l >> 10, 56320 | 1023 & l);
            }
          } else n += String.fromCharCode((31 & s) << 6 | o);
        } else n += String.fromCharCode(s);
      }
      return n;
    },
    printChar = (e, t) => {
      var a = C[e];
      if (0 === t || 10 === t) {
        (1 === e ? d : f)(UTF8ArrayToString(a));
        a.length = 0;
      } else a.push(t);
    },
    UTF8ToString = (e, t, a) => e ? UTF8ArrayToString(l, e, t, a) : "";
  t.noExitRuntime && (w = t.noExitRuntime);
  t.print && (d = t.print);
  t.printErr && (f = t.printErr);
  t.wasmBinary && t.wasmBinary;
  t.arguments && t.arguments;
  t.thisProgram && (a = t.thisProgram);
  if (t.preInit) {
    "function" == typeof t.preInit && (t.preInit = [t.preInit]);
    for (; t.preInit.length > 0;) t.preInit.shift()();
  }
  t.writeArrayToMemory = (e, t) => {
    c.set(e, t);
  };
  var F,
    T = {
      k: () => function abort(e) {
        t.onAbort?.(e);
        f(e = "Aborted(" + e + ")");
        g = !0;
        e += ". Build with -sASSERTIONS for more info.";
        var a = new WebAssembly.RuntimeError(e);
        s?.(a);
        throw a;
      }(""),
      j: () => {
        w = !1;
        x = 0;
      },
      l: (e, t) => {
        if (S[e]) {
          clearTimeout(S[e].id);
          delete S[e];
        }
        if (!t) return 0;
        var a = setTimeout(() => {
          delete S[e];
          callUserCallback(() => m(e, performance.now()));
        }, t);
        S[e] = {
          id: a,
          timeout_ms: t
        };
        return 0;
      },
      f: function _copy_pixels_1(e, a) {
        e >>= 2;
        const r = t.imageData = new Uint8ClampedArray(a),
          i = h.subarray(e, e + a);
        r.set(i);
      },
      e: function _copy_pixels_3(e, a, r, i) {
        e >>= 2;
        a >>= 2;
        r >>= 2;
        const n = t.imageData = new Uint8ClampedArray(3 * i),
          s = h.subarray(e, e + i),
          o = h.subarray(a, a + i),
          c = h.subarray(r, r + i);
        for (let e = 0; e < i; e++) {
          n[3 * e] = s[e];
          n[3 * e + 1] = o[e];
          n[3 * e + 2] = c[e];
        }
      },
      d: function _copy_pixels_4(e, a, r, i, n) {
        e >>= 2;
        a >>= 2;
        r >>= 2;
        i >>= 2;
        const s = t.imageData = new Uint8ClampedArray(4 * n),
          o = h.subarray(e, e + n),
          c = h.subarray(a, a + n),
          l = h.subarray(r, r + n),
          u = h.subarray(i, i + n);
        for (let e = 0; e < n; e++) {
          s[4 * e] = o[e];
          s[4 * e + 1] = c[e];
          s[4 * e + 2] = l[e];
          s[4 * e + 3] = u[e];
        }
      },
      m: e => {
        var t = l.length,
          a = 2147483648;
        if ((e >>>= 0) > a) return !1;
        for (var r = 1; r <= 4; r *= 2) {
          var i = t * (1 + .2 / r);
          i = Math.min(i, e + 100663296);
          var n = Math.min(a, alignMemory(Math.max(e, i), 65536));
          if (growMemory(n)) return !0;
        }
        return !1;
      },
      o: (e, t) => {
        var a = 0,
          r = 0;
        for (var i of getEnvStrings()) {
          var n = t + a;
          u[e + r >> 2] = n;
          a += stringToUTF8(i, n, 1 / 0) + 1;
          r += 4;
        }
        return 0;
      },
      p: (e, t) => {
        var a = getEnvStrings();
        u[e >> 2] = a.length;
        var r = 0;
        for (var i of a) r += lengthBytesUTF8(i) + 1;
        u[t >> 2] = r;
        return 0;
      },
      n: function _fd_seek(e, t, a, r) {
        t = (i = t) < -9007199254740992 || i > 9007199254740992 ? NaN : Number(i);
        var i;
        return 70;
      },
      b: (e, t, a, r) => {
        for (var i = 0, n = 0; n < a; n++) {
          var s = u[t >> 2],
            o = u[t + 4 >> 2];
          t += 8;
          for (var c = 0; c < o; c++) printChar(e, l[s + c]);
          i += o;
        }
        u[r >> 2] = i;
        return 0;
      },
      q: function _gray_to_rgba(e, a) {
        e >>= 2;
        const r = t.imageData = new Uint8ClampedArray(4 * a),
          i = h.subarray(e, e + a);
        for (let e = 0; e < a; e++) {
          r[4 * e] = r[4 * e + 1] = r[4 * e + 2] = i[e];
          r[4 * e + 3] = 255;
        }
      },
      h: function _graya_to_rgba(e, a, r) {
        e >>= 2;
        a >>= 2;
        const i = t.imageData = new Uint8ClampedArray(4 * r),
          n = h.subarray(e, e + r),
          s = h.subarray(a, a + r);
        for (let e = 0; e < r; e++) {
          i[4 * e] = i[4 * e + 1] = i[4 * e + 2] = n[e];
          i[4 * e + 3] = s[e];
        }
      },
      c: function _jsPrintWarning(e) {
        const a = UTF8ToString(e);
        (t.warn || console.warn)(`OpenJPEG: ${a}`);
      },
      i: _proc_exit,
      g: function _rgb_to_rgba(e, a, r, i) {
        e >>= 2;
        a >>= 2;
        r >>= 2;
        const n = t.imageData = new Uint8ClampedArray(4 * i),
          s = h.subarray(e, e + i),
          o = h.subarray(a, a + i),
          c = h.subarray(r, r + i);
        for (let e = 0; e < i; e++) {
          n[4 * e] = s[e];
          n[4 * e + 1] = o[e];
          n[4 * e + 2] = c[e];
          n[4 * e + 3] = 255;
        }
      },
      a: function _storeErrorMessage(e) {
        const a = UTF8ToString(e);
        t.errorMessages ? t.errorMessages += "\n" + a : t.errorMessages = a;
      }
    };
  F = await async function createWasm() {
    function receiveInstance(e, a) {
      F = e.exports;
      o = F.r;
      updateMemoryViews();
      !function assignWasmExports(e) {
        t._malloc = e.t;
        t._free = e.u;
        t._jp2_decode = e.v;
        m = e.w;
      }(F);
      return F;
    }
    var e = function getWasmImports() {
      return {
        a: T
      };
    }();
    return new Promise((a, r) => {
      t.instantiateWasm(e, (e, t) => {
        a(receiveInstance(e));
      });
    });
  }();
  !function run() {
    !function preRun() {
      if (t.preRun) {
        "function" == typeof t.preRun && (t.preRun = [t.preRun]);
        for (; t.preRun.length;) addOnPreRun(t.preRun.shift());
      }
      callRuntimeCallbacks(y);
    }();
    function doRun() {
      t.calledRun = !0;
      if (!g) {
        !function initRuntime() {
          p = !0;
          F.s();
        }();
        n?.(t);
        t.onRuntimeInitialized?.();
        !function postRun() {
          if (t.postRun) {
            "function" == typeof t.postRun && (t.postRun = [t.postRun]);
            for (; t.postRun.length;) addOnPostRun(t.postRun.shift());
          }
          callRuntimeCallbacks(b);
        }();
      }
    }
    if (t.setStatus) {
      t.setStatus("Running...");
      setTimeout(() => {
        setTimeout(() => t.setStatus(""), 1);
        doRun();
      }, 1);
    } else doRun();
  }();
  return p ? t : new Promise((e, t) => {
    n = e;
    s = t;
  });
};
class JpxError extends Jt {
  constructor(e) {
    super(e, "JpxError");
  }
}
class JpxImage {
  static #E = null;
  static #P = null;
  static #L = null;
  static #v = !0;
  static #_ = !0;
  static #F = null;
  static setOptions({
    handler: e,
    useWasm: t,
    useWorkerFetch: a,
    wasmUrl: r
  }) {
    this.#v = t;
    this.#_ = a;
    this.#F = r;
    a || (this.#P = e);
  }
  static async #j(e) {
    const t = `${this.#F}openjpeg_nowasm_fallback.js`;
    let a = null;
    try {
      a = (await import(/*webpackIgnore: true*/
      /*@vite-ignore*/
      t)).default();
    } catch (e) {
      warn(`JpxImage#getJsModule: ${e}`);
    }
    e(a);
  }
  static async #U(e, t, a) {
    const r = "openjpeg.wasm";
    try {
      this.#E || (this.#_ ? this.#E = await fetchBinaryData(`${this.#F}${r}`) : this.#E = await this.#P.sendWithPromise("FetchBinaryData", {
        type: "wasmFactory",
        filename: r
      }));
      return a((await WebAssembly.instantiate(this.#E, t)).instance);
    } catch (t) {
      warn(`JpxImage#instantiateWasm: ${t}`);
      this.#j(e);
      return null;
    } finally {
      this.#P = null;
    }
  }
  static async decode(e, {
    numComponents: t = 4,
    isIndexedColormap: a = !1,
    smaskInData: r = !1,
    reducePower: i = 0
  } = {}) {
    if (!this.#L) {
      const {
          promise: e,
          resolve: t
        } = Promise.withResolvers(),
        a = [e];
      this.#v ? a.push(Ma({
        warn,
        instantiateWasm: this.#U.bind(this, t)
      })) : this.#j(t);
      this.#L = Promise.race(a);
    }
    const n = await this.#L;
    if (!n) throw new JpxError("OpenJPEG failed to initialize");
    let s;
    try {
      const o = e.length;
      s = n._malloc(o);
      n.writeArrayToMemory(e, s);
      if (n._jp2_decode(s, o, t > 0 ? t : 0, !!a, !!r, i)) {
        const {
          errorMessages: e
        } = n;
        if (e) {
          delete n.errorMessages;
          throw new JpxError(e);
        }
        throw new JpxError("Unknown error");
      }
      const {
        imageData: c
      } = n;
      n.imageData = null;
      return c;
    } finally {
      s && n._free(s);
    }
  }
  static cleanup() {
    this.#L = null;
  }
  static parseImageProperties(e) {
    let t = e.getByte();
    for (; t >= 0;) {
      const a = t;
      t = e.getByte();
      if (65361 === (a << 8 | t)) {
        e.skip(4);
        const t = e.getInt32() >>> 0,
          a = e.getInt32() >>> 0,
          r = e.getInt32() >>> 0,
          i = e.getInt32() >>> 0;
        e.skip(16);
        return {
          width: t - r,
          height: a - i,
          bitsPerComponent: 8,
          componentsCount: e.getUint16()
        };
      }
    }
    throw new JpxError("No size marker found in JPX stream");
  }
}
function addState(e, t, a, r, i) {
  let n = e;
  for (let e = 0, a = t.length - 1; e < a; e++) {
    const a = t[e];
    n = n[a] ||= [];
  }
  n[t.at(-1)] = {
    checkFn: a,
    iterateFn: r,
    processFn: i
  };
}
const Da = [];
addState(Da, [pe, be, Nt, me], null, function iterateInlineImageGroup(e, t) {
  const a = e.fnArray,
    r = (t - (e.iCurr - 3)) % 4;
  switch (r) {
    case 0:
      return a[t] === pe;
    case 1:
      return a[t] === be;
    case 2:
      return a[t] === Nt;
    case 3:
      return a[t] === me;
  }
  throw new Error(`iterateInlineImageGroup - invalid pos: ${r}`);
}, function foundInlineImageGroup(e, t) {
  const a = e.fnArray,
    r = e.argsArray,
    i = e.iCurr,
    n = i - 3,
    s = i - 2,
    o = i - 1,
    c = Math.min(Math.floor((t - n) / 4), 200);
  if (c < 10) return t - (t - n) % 4;
  let l = 0;
  const h = [];
  let u = 0,
    d = 1,
    f = 1;
  for (let e = 0; e < c; e++) {
    const t = r[s + (e << 2)],
      a = r[o + (e << 2)][0];
    if (d + a.width > 1e3) {
      l = Math.max(l, d);
      f += u + 2;
      d = 0;
      u = 0;
    }
    h.push({
      transform: t,
      x: d,
      y: f,
      w: a.width,
      h: a.height
    });
    d += a.width + 2;
    u = Math.max(u, a.height);
  }
  const g = Math.max(l, d) + 1,
    p = f + u + 1,
    m = new Uint8Array(g * p * 4),
    b = g << 2;
  for (let e = 0; e < c; e++) {
    const t = r[o + (e << 2)][0].data,
      a = h[e].w << 2;
    let i = 0,
      n = h[e].x + h[e].y * g << 2;
    m.set(t.subarray(0, a), n - b);
    for (let r = 0, s = h[e].h; r < s; r++) {
      m.set(t.subarray(i, i + a), n);
      i += a;
      n += b;
    }
    m.set(t.subarray(i - a, i), n);
    for (; n >= 0;) {
      t[n - 4] = t[n];
      t[n - 3] = t[n + 1];
      t[n - 2] = t[n + 2];
      t[n - 1] = t[n + 3];
      t[n + a] = t[n + a - 4];
      t[n + a + 1] = t[n + a - 3];
      t[n + a + 2] = t[n + a - 2];
      t[n + a + 3] = t[n + a - 1];
      n -= b;
    }
  }
  const y = {
    width: g,
    height: p
  };
  if (e.isOffscreenCanvasSupported) {
    const e = new OffscreenCanvas(g, p);
    e.getContext("2d").putImageData(new ImageData(new Uint8ClampedArray(m.buffer), g, p), 0, 0);
    y.bitmap = e.transferToImageBitmap();
    y.data = null;
  } else {
    y.kind = v;
    y.data = m;
  }
  a.splice(n, 4 * c, Et);
  r.splice(n, 4 * c, [y, h]);
  return n + 1;
});
addState(Da, [pe, be, Dt, me], null, function iterateImageMaskGroup(e, t) {
  const a = e.fnArray,
    r = (t - (e.iCurr - 3)) % 4;
  switch (r) {
    case 0:
      return a[t] === pe;
    case 1:
      return a[t] === be;
    case 2:
      return a[t] === Dt;
    case 3:
      return a[t] === me;
  }
  throw new Error(`iterateImageMaskGroup - invalid pos: ${r}`);
}, function foundImageMaskGroup(e, t) {
  const a = e.fnArray,
    r = e.argsArray,
    i = e.iCurr,
    n = i - 3,
    s = i - 2,
    o = i - 1;
  let c = Math.floor((t - n) / 4);
  if (c < 10) return t - (t - n) % 4;
  let l,
    h,
    u = !1;
  const d = r[o][0],
    f = r[s][0],
    g = r[s][1],
    p = r[s][2],
    m = r[s][3];
  if (g === p) {
    u = !0;
    l = s + 4;
    let e = o + 4;
    for (let t = 1; t < c; t++, l += 4, e += 4) {
      h = r[l];
      if (r[e][0] !== d || h[0] !== f || h[1] !== g || h[2] !== p || h[3] !== m) {
        t < 10 ? u = !1 : c = t;
        break;
      }
    }
  }
  if (u) {
    c = Math.min(c, 1e3);
    const e = new Float32Array(2 * c);
    l = s;
    for (let t = 0; t < c; t++, l += 4) {
      h = r[l];
      e[t << 1] = h[4];
      e[1 + (t << 1)] = h[5];
    }
    a.splice(n, 4 * c, Lt);
    r.splice(n, 4 * c, [d, f, g, p, m, e]);
  } else {
    c = Math.min(c, 100);
    const e = [];
    for (let t = 0; t < c; t++) {
      h = r[s + (t << 2)];
      const a = r[o + (t << 2)][0];
      e.push({
        data: a.data,
        width: a.width,
        height: a.height,
        interpolate: a.interpolate,
        count: a.count,
        transform: h
      });
    }
    a.splice(n, 4 * c, Bt);
    r.splice(n, 4 * c, [e]);
  }
  return n + 1;
});
addState(Da, [pe, be, Rt, me], function (e) {
  const t = e.argsArray,
    a = e.iCurr - 2;
  return 0 === t[a][1] && 0 === t[a][2];
}, function iterateImageGroup(e, t) {
  const a = e.fnArray,
    r = e.argsArray,
    i = (t - (e.iCurr - 3)) % 4;
  switch (i) {
    case 0:
      return a[t] === pe;
    case 1:
      if (a[t] !== be) return !1;
      const i = e.iCurr - 2,
        n = r[i][0],
        s = r[i][3];
      return r[t][0] === n && 0 === r[t][1] && 0 === r[t][2] && r[t][3] === s;
    case 2:
      if (a[t] !== Rt) return !1;
      const o = r[e.iCurr - 1][0];
      return r[t][0] === o;
    case 3:
      return a[t] === me;
  }
  throw new Error(`iterateImageGroup - invalid pos: ${i}`);
}, function (e, t) {
  const a = e.fnArray,
    r = e.argsArray,
    i = e.iCurr,
    n = i - 3,
    s = i - 2,
    o = r[i - 1][0],
    c = r[s][0],
    l = r[s][3],
    h = Math.min(Math.floor((t - n) / 4), 1e3);
  if (h < 3) return t - (t - n) % 4;
  const u = new Float32Array(2 * h);
  let d = s;
  for (let e = 0; e < h; e++, d += 4) {
    const t = r[d];
    u[e << 1] = t[4];
    u[1 + (e << 1)] = t[5];
  }
  const f = [o, c, l, u];
  a.splice(n, 4 * h, Pt);
  r.splice(n, 4 * h, f);
  return n + 1;
});
addState(Da, [Pe, qe, Ge, Ke, Le], null, function iterateShowTextGroup(e, t) {
  const a = e.fnArray,
    r = e.argsArray,
    i = (t - (e.iCurr - 4)) % 5;
  switch (i) {
    case 0:
      return a[t] === Pe;
    case 1:
      return a[t] === qe;
    case 2:
      return a[t] === Ge;
    case 3:
      if (a[t] !== Ke) return !1;
      const i = e.iCurr - 3,
        n = r[i][0],
        s = r[i][1];
      return r[t][0] === n && r[t][1] === s;
    case 4:
      return a[t] === Le;
  }
  throw new Error(`iterateShowTextGroup - invalid pos: ${i}`);
}, function (e, t) {
  const a = e.fnArray,
    r = e.argsArray,
    i = e.iCurr,
    n = i - 4,
    s = i - 3,
    o = i - 2,
    c = i - 1,
    l = i,
    h = r[s][0],
    u = r[s][1];
  let d = Math.min(Math.floor((t - n) / 5), 1e3);
  if (d < 3) return t - (t - n) % 5;
  let f = n;
  if (n >= 4 && a[n - 4] === a[s] && a[n - 3] === a[o] && a[n - 2] === a[c] && a[n - 1] === a[l] && r[n - 4][0] === h && r[n - 4][1] === u) {
    d++;
    f -= 5;
  }
  let g = f + 4;
  for (let e = 1; e < d; e++) {
    a.splice(g, 3);
    r.splice(g, 3);
    g += 2;
  }
  return g + 1;
});
addState(Da, [pe, be, jt, me], e => {
  const t = e.argsArray,
    a = t[e.iCurr - 1][0];
  if (a !== ve && a !== Fe && a !== Oe && a !== Me && a !== De && a !== Be) return !0;
  const r = t[e.iCurr - 2];
  return 1 === r[0] && 0 === r[1] && 0 === r[2] && 1 === r[3];
}, () => !1, (e, t) => {
  const {
      fnArray: a,
      argsArray: r
    } = e,
    i = e.iCurr,
    n = i - 3,
    s = i - 2,
    o = r[i - 1],
    c = r[s],
    [, [l], h] = o;
  if (h) {
    Util.scaleMinMax(c, h);
    for (let e = 0, t = l.length; e < t;) switch (l[e++]) {
      case Ht:
      case Wt:
        Util.applyTransform(l, c, e);
        e += 2;
        break;
      case zt:
        Util.applyTransformToBezier(l, c, e);
        e += 6;
    }
  }
  a.splice(n, 4, jt);
  r.splice(n, 4, o);
  return n + 1;
});
class NullOptimizer {
  constructor(e) {
    this.queue = e;
  }
  _optimize() {}
  push(e, t) {
    this.queue.fnArray.push(e);
    this.queue.argsArray.push(t);
    this._optimize();
  }
  flush() {}
  reset() {}
}