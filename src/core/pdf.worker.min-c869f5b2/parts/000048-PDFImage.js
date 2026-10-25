class PDFImage {
  constructor({
    xref: e,
    res: t,
    image: a,
    isInline: r = !1,
    smask: i = null,
    mask: n = null,
    isMask: s = !1,
    pdfFunctionFactory: o,
    globalColorSpaceCache: c,
    localColorSpaceCache: l
  }) {
    this.image = a;
    const h = a.dict,
      u = h.get("F", "Filter");
    let d;
    if (u instanceof Name) d = u.name;else if (Array.isArray(u)) {
      const t = e.fetchIfRef(u[0]);
      t instanceof Name && (d = t.name);
    }
    switch (d) {
      case "JPXDecode":
        ({
          width: a.width,
          height: a.height,
          componentsCount: a.numComps,
          bitsPerComponent: a.bitsPerComponent
        } = JpxImage.parseImageProperties(a.stream));
        a.stream.reset();
        const e = ImageResizer.getReducePowerForJPX(a.width, a.height, a.numComps);
        this.jpxDecoderOptions = {
          numComponents: 0,
          isIndexedColormap: !1,
          smaskInData: h.has("SMaskInData"),
          reducePower: e
        };
        if (e) {
          const t = 2 ** e;
          a.width = Math.ceil(a.width / t);
          a.height = Math.ceil(a.height / t);
        }
        break;
      case "JBIG2Decode":
        a.bitsPerComponent = 1;
        a.numComps = 1;
    }
    let f = h.get("W", "Width"),
      g = h.get("H", "Height");
    if (Number.isInteger(a.width) && a.width > 0 && Number.isInteger(a.height) && a.height > 0 && (a.width !== f || a.height !== g)) {
      warn("PDFImage - using the Width/Height of the image data, rather than the image dictionary.");
      f = a.width;
      g = a.height;
    } else {
      const e = "number" == typeof f && f > 0,
        t = "number" == typeof g && g > 0;
      if (!e || !t) {
        if (!a.fallbackDims) throw new FormatError(`Invalid image width: ${f} or height: ${g}`);
        warn("PDFImage - using the Width/Height of the parent image, for SMask/Mask data.");
        e || (f = a.fallbackDims.width);
        t || (g = a.fallbackDims.height);
      }
    }
    this.width = f;
    this.height = g;
    this.interpolate = h.get("I", "Interpolate");
    this.imageMask = h.get("IM", "ImageMask") || !1;
    this.matte = h.get("Matte") || !1;
    let p = a.bitsPerComponent;
    if (!p) {
      p = h.get("BPC", "BitsPerComponent");
      if (!p) {
        if (!this.imageMask) throw new FormatError(`Bits per component missing in image: ${this.imageMask}`);
        p = 1;
      }
    }
    this.bpc = p;
    if (!this.imageMask) {
      let i = h.getRaw("CS") || h.getRaw("ColorSpace");
      const n = !!i;
      if (n) this.jpxDecoderOptions?.smaskInData && (i = Name.get("DeviceRGBA"));else if (this.jpxDecoderOptions) i = Name.get("DeviceRGBA");else switch (a.numComps) {
        case 1:
          i = Name.get("DeviceGray");
          break;
        case 3:
          i = Name.get("DeviceRGB");
          break;
        case 4:
          i = Name.get("DeviceCMYK");
          break;
        default:
          throw new Error(`Images with ${a.numComps} color components not supported.`);
      }
      this.colorSpace = ColorSpaceUtils.parse({
        cs: i,
        xref: e,
        resources: r ? t : null,
        pdfFunctionFactory: o,
        globalColorSpaceCache: c,
        localColorSpaceCache: l
      });
      this.numComps = this.colorSpace.numComps;
      if (this.jpxDecoderOptions) {
        this.jpxDecoderOptions.numComponents = n ? this.numComps : 0;
        this.jpxDecoderOptions.isIndexedColormap = "Indexed" === this.colorSpace.name;
      }
    }
    this.decode = h.getArray("D", "Decode");
    this.needsDecode = !1;
    if (this.decode && (this.colorSpace && !this.colorSpace.isDefaultDecode(this.decode, p) || s && !ColorSpace.isDefaultDecode(this.decode, 1))) {
      this.needsDecode = !0;
      const e = (1 << p) - 1;
      this.decodeCoefficients = [];
      this.decodeAddends = [];
      const t = "Indexed" === this.colorSpace?.name;
      for (let a = 0, r = 0; a < this.decode.length; a += 2, ++r) {
        const i = this.decode[a],
          n = this.decode[a + 1];
        this.decodeCoefficients[r] = t ? (n - i) / e : n - i;
        this.decodeAddends[r] = t ? i : e * i;
      }
    }
    if (i) {
      i.fallbackDims ??= {
        width: f,
        height: g
      };
      this.smask = new PDFImage({
        xref: e,
        res: t,
        image: i,
        isInline: r,
        pdfFunctionFactory: o,
        globalColorSpaceCache: c,
        localColorSpaceCache: l
      });
    } else if (n) if (n instanceof BaseStream) {
      if (n.dict.get("IM", "ImageMask")) {
        n.fallbackDims ??= {
          width: f,
          height: g
        };
        this.mask = new PDFImage({
          xref: e,
          res: t,
          image: n,
          isInline: r,
          isMask: !0,
          pdfFunctionFactory: o,
          globalColorSpaceCache: c,
          localColorSpaceCache: l
        });
      } else warn("Ignoring /Mask in image without /ImageMask.");
    } else this.mask = n;
  }
  static async buildImage({
    xref: e,
    res: t,
    image: a,
    isInline: r = !1,
    pdfFunctionFactory: i,
    globalColorSpaceCache: n,
    localColorSpaceCache: s
  }) {
    const o = a;
    let c = null,
      l = null;
    const h = a.dict.get("SMask"),
      u = a.dict.get("Mask");
    h ? h instanceof BaseStream ? c = h : warn("Unsupported /SMask format.") : u && (u instanceof BaseStream || Array.isArray(u) ? l = u : warn("Unsupported /Mask format."));
    return new PDFImage({
      xref: e,
      res: t,
      image: o,
      isInline: r,
      smask: c,
      mask: l,
      pdfFunctionFactory: i,
      globalColorSpaceCache: n,
      localColorSpaceCache: s
    });
  }
  static async createMask({
    image: e,
    isOffscreenCanvasSupported: t = !1
  }) {
    const {
        dict: a
      } = e,
      r = a.get("W", "Width"),
      i = a.get("H", "Height"),
      n = a.get("I", "Interpolate"),
      s = a.getArray("D", "Decode"),
      o = s?.[0] > 0,
      c = (r + 7 >> 3) * i,
      l = e.getBytes(c),
      h = 1 === r && 1 === i && o === (0 === l.length || !!(128 & l[0]));
    if (h) return {
      isSingleOpaquePixel: h
    };
    if (t) {
      if (ImageResizer.needsToBeResized(r, i)) {
        const e = new Uint8ClampedArray(r * i * 4);
        convertBlackAndWhiteToRGBA({
          src: l,
          dest: e,
          width: r,
          height: i,
          nonBlackColor: 0,
          inverseDecode: o
        });
        return ImageResizer.createImage({
          kind: v,
          data: e,
          width: r,
          height: i,
          interpolate: n
        });
      }
      const e = new OffscreenCanvas(r, i),
        t = e.getContext("2d"),
        a = t.createImageData(r, i);
      convertBlackAndWhiteToRGBA({
        src: l,
        dest: a.data,
        width: r,
        height: i,
        nonBlackColor: 0,
        inverseDecode: o
      });
      t.putImageData(a, 0, 0);
      return {
        data: null,
        width: r,
        height: i,
        interpolate: n,
        bitmap: e.transferToImageBitmap()
      };
    }
    const u = l.byteLength;
    let d;
    if (e instanceof DecodeStream && (!o || c === u)) d = l;else if (o) {
      d = new Uint8Array(c);
      d.set(l);
      d.fill(255, u);
    } else d = new Uint8Array(l);
    if (o) for (let e = 0; e < u; e++) d[e] ^= 255;
    return {
      data: d,
      width: r,
      height: i,
      interpolate: n
    };
  }
  get drawWidth() {
    return Math.max(this.width, this.smask?.width || 0, this.mask?.width || 0);
  }
  get drawHeight() {
    return Math.max(this.height, this.smask?.height || 0, this.mask?.height || 0);
  }
  decodeBuffer(e) {
    const t = this.bpc,
      a = this.numComps,
      r = this.decodeAddends,
      i = this.decodeCoefficients,
      n = (1 << t) - 1;
    let s, o;
    if (1 === t) {
      for (s = 0, o = e.length; s < o; s++) e[s] = +!e[s];
      return;
    }
    let c = 0;
    for (s = 0, o = this.width * this.height; s < o; s++) for (let t = 0; t < a; t++) {
      e[c] = MathClamp(r[t] + e[c] * i[t], 0, n);
      c++;
    }
  }
  getComponents(e) {
    const t = this.bpc;
    if (8 === t) return e;
    const a = this.width,
      r = this.height,
      i = this.numComps,
      n = a * r * i;
    let s,
      o = 0;
    s = t <= 8 ? new Uint8Array(n) : t <= 16 ? new Uint16Array(n) : new Uint32Array(n);
    const c = a * i,
      l = (1 << t) - 1;
    let h,
      u,
      d = 0;
    if (1 === t) {
      let t, a, i;
      for (let n = 0; n < r; n++) {
        a = d + (-8 & c);
        i = d + c;
        for (; d < a;) {
          u = e[o++];
          s[d] = u >> 7 & 1;
          s[d + 1] = u >> 6 & 1;
          s[d + 2] = u >> 5 & 1;
          s[d + 3] = u >> 4 & 1;
          s[d + 4] = u >> 3 & 1;
          s[d + 5] = u >> 2 & 1;
          s[d + 6] = u >> 1 & 1;
          s[d + 7] = 1 & u;
          d += 8;
        }
        if (d < i) {
          u = e[o++];
          t = 128;
          for (; d < i;) {
            s[d++] = +!!(u & t);
            t >>= 1;
          }
        }
      }
    } else {
      let a = 0;
      u = 0;
      for (d = 0, h = n; d < h; ++d) {
        if (d % c === 0) {
          u = 0;
          a = 0;
        }
        for (; a < t;) {
          u = u << 8 | e[o++];
          a += 8;
        }
        const r = a - t;
        let i = u >> r;
        i < 0 ? i = 0 : i > l && (i = l);
        s[d] = i;
        u &= (1 << r) - 1;
        a = r;
      }
    }
    return s;
  }
  async fillOpacity(e, t, a, r, i) {
    const n = this.smask,
      s = this.mask;
    let o, c, l, h, u, d;
    if (n) {
      c = n.width;
      l = n.height;
      o = new Uint8ClampedArray(c * l);
      await n.fillGrayBuffer(o);
      c === t && l === a || (o = resizeImageMask(o, n.bpc, c, l, t, a));
    } else if (s) if (s instanceof PDFImage) {
      c = s.width;
      l = s.height;
      o = new Uint8ClampedArray(c * l);
      s.numComps = 1;
      await s.fillGrayBuffer(o);
      for (h = 0, u = c * l; h < u; ++h) o[h] = 255 - o[h];
      c === t && l === a || (o = resizeImageMask(o, s.bpc, c, l, t, a));
    } else {
      if (!Array.isArray(s)) throw new FormatError("Unknown mask format.");
      {
        o = new Uint8ClampedArray(t * a);
        const e = this.numComps;
        for (h = 0, u = t * a; h < u; ++h) {
          let t = 0;
          const a = h * e;
          for (d = 0; d < e; ++d) {
            const e = i[a + d],
              r = 2 * d;
            if (e < s[r] || e > s[r + 1]) {
              t = 255;
              break;
            }
          }
          o[h] = t;
        }
      }
    }
    if (o) for (h = 0, d = 3, u = t * r; h < u; ++h, d += 4) e[d] = o[h];else for (h = 0, d = 3, u = t * r; h < u; ++h, d += 4) e[d] = 255;
  }
  undoPreblend(e, t, a) {
    const r = this.smask?.matte;
    if (!r) return;
    const i = this.colorSpace.getRgb(r, 0),
      n = i[0],
      s = i[1],
      o = i[2],
      c = t * a * 4;
    for (let t = 0; t < c; t += 4) {
      const a = e[t + 3];
      if (0 === a) {
        e[t] = 255;
        e[t + 1] = 255;
        e[t + 2] = 255;
        continue;
      }
      const r = 255 / a;
      e[t] = (e[t] - n) * r + n;
      e[t + 1] = (e[t + 1] - s) * r + s;
      e[t + 2] = (e[t + 2] - o) * r + o;
    }
  }
  async createImageData(e = !1, t = !1) {
    const a = this.drawWidth,
      r = this.drawHeight,
      i = {
        width: a,
        height: r,
        interpolate: this.interpolate,
        kind: 0,
        data: null
      },
      n = this.numComps,
      s = this.width,
      o = this.height,
      c = this.bpc,
      l = s * n * c + 7 >> 3,
      h = t && ImageResizer.needsToBeResized(a, r);
    if (!this.smask && !this.mask && "DeviceRGBA" === this.colorSpace.name) {
      i.kind = v;
      const e = i.data = await this.getImageBytes(o * s * 4, {});
      return t ? h ? ImageResizer.createImage(i, !1) : this.createBitmap(v, a, r, e) : i;
    }
    if (!e) {
      let e;
      "DeviceGray" === this.colorSpace.name && 1 === c ? e = k : "DeviceRGB" !== this.colorSpace.name || 8 !== c || this.needsDecode || (e = C);
      if (e && !this.smask && !this.mask && a === s && r === o) {
        const n = await this.#ae(s, o);
        if (n) return n;
        const c = await this.getImageBytes(o * l, {});
        if (t) return h ? ImageResizer.createImage({
          data: c,
          kind: e,
          width: a,
          height: r,
          interpolate: this.interpolate
        }, this.needsDecode) : this.createBitmap(e, s, o, c);
        i.kind = e;
        i.data = c;
        if (this.needsDecode) {
          assert(e === k, "PDFImage.createImageData: The image must be grayscale.");
          const t = i.data;
          for (let e = 0, a = t.length; e < a; e++) t[e] ^= 255;
        }
        return i;
      }
      if (this.image instanceof JpegStream && !this.smask && !this.mask && !this.needsDecode) {
        let e = o * l;
        if (t && !h) {
          let t = !1;
          switch (this.colorSpace.name) {
            case "DeviceGray":
              e *= 4;
              t = !0;
              break;
            case "DeviceRGB":
              e = e / 3 * 4;
              t = !0;
              break;
            case "DeviceCMYK":
              t = !0;
          }
          if (t) {
            const t = await this.#ae(a, r);
            if (t) return t;
            const i = await this.getImageBytes(e, {
              drawWidth: a,
              drawHeight: r,
              forceRGBA: !0
            });
            return this.createBitmap(v, a, r, i);
          }
        } else switch (this.colorSpace.name) {
          case "DeviceGray":
            e *= 3;
          case "DeviceRGB":
          case "DeviceCMYK":
            i.kind = C;
            i.data = await this.getImageBytes(e, {
              drawWidth: a,
              drawHeight: r,
              forceRGB: !0
            });
            return h ? ImageResizer.createImage(i) : i;
        }
      }
    }
    const u = await this.getImageBytes(o * l, {
        internal: !0
      }),
      d = 0 | u.length / l * r / o,
      f = this.getComponents(u);
    let g, p, m, b, y, w;
    if (t && !h) {
      m = new OffscreenCanvas(a, r);
      b = m.getContext("2d");
      y = b.createImageData(a, r);
      w = y.data;
    }
    i.kind = v;
    if (e || this.smask || this.mask) {
      t && !h || (w = new Uint8ClampedArray(a * r * 4));
      g = 1;
      p = !0;
      await this.fillOpacity(w, a, r, d, f);
    } else {
      if (!t || h) {
        i.kind = C;
        w = new Uint8ClampedArray(a * r * 3);
        g = 0;
      } else {
        new Uint32Array(w.buffer).fill(FeatureTest.isLittleEndian ? 4278190080 : 255);
        g = 1;
      }
      p = !1;
    }
    this.needsDecode && this.decodeBuffer(f);
    this.colorSpace.fillRgb(w, s, o, a, r, d, c, f, g);
    p && this.undoPreblend(w, a, d);
    if (t && !h) {
      b.putImageData(y, 0, 0);
      return {
        data: null,
        width: a,
        height: r,
        bitmap: m.transferToImageBitmap(),
        interpolate: this.interpolate
      };
    }
    i.data = w;
    return h ? ImageResizer.createImage(i) : i;
  }
  async fillGrayBuffer(e) {
    const t = this.numComps;
    if (1 !== t) throw new FormatError(`Reading gray scale from a color image: ${t}`);
    const a = this.width,
      r = this.height,
      i = this.bpc,
      n = a * t * i + 7 >> 3,
      s = await this.getImageBytes(r * n, {
        internal: !0
      }),
      o = this.getComponents(s);
    let c, l;
    if (1 === i) {
      l = a * r;
      if (this.needsDecode) for (c = 0; c < l; ++c) e[c] = o[c] - 1 & 255;else for (c = 0; c < l; ++c) e[c] = 255 & -o[c];
      return;
    }
    this.needsDecode && this.decodeBuffer(o);
    l = a * r;
    const h = 255 / ((1 << i) - 1);
    for (c = 0; c < l; ++c) e[c] = h * o[c];
  }
  createBitmap(e, t, a, r) {
    const i = new OffscreenCanvas(t, a),
      n = i.getContext("2d");
    let s;
    if (e === v) s = new ImageData(r, t, a);else {
      s = n.createImageData(t, a);
      convertToRGBA({
        kind: e,
        src: r,
        dest: new Uint32Array(s.data.buffer),
        width: t,
        height: a,
        inverseDecode: this.needsDecode
      });
    }
    n.putImageData(s, 0, 0);
    return {
      data: null,
      width: t,
      height: a,
      bitmap: i.transferToImageBitmap(),
      interpolate: this.interpolate
    };
  }
  async #ae(e, t) {
    const a = await this.image.getTransferableImage();
    return a ? {
      data: null,
      width: e,
      height: t,
      bitmap: a,
      interpolate: this.interpolate
    } : null;
  }
  async getImageBytes(e, {
    drawWidth: t,
    drawHeight: a,
    forceRGBA: r = !1,
    forceRGB: i = !1,
    internal: n = !1
  }) {
    this.image.reset();
    this.image.drawWidth = t || this.width;
    this.image.drawHeight = a || this.height;
    this.image.forceRGBA = !!r;
    this.image.forceRGB = !!i;
    const s = await this.image.getImageData(e, this.jpxDecoderOptions);
    if (n || this.image instanceof DecodeStream) return s;
    assert(s instanceof Uint8Array, 'PDFImage.getImageBytes: Unsupported "imageBytes" type.');
    return new Uint8Array(s);
  }
}
const pn = Object.freeze({
    maxImageSize: -1,
    disableFontFace: !1,
    ignoreErrors: !1,
    isEvalSupported: !0,
    isOffscreenCanvasSupported: !1,
    isImageDecoderSupported: !1,
    canvasMaxAreaInBytes: -1,
    fontExtraProperties: !1,
    useSystemFonts: !0,
    useWasm: !0,
    useWorkerFetch: !0,
    cMapUrl: null,
    iccUrl: null,
    standardFontDataUrl: null,
    wasmUrl: null
  }),
  mn = 1,
  bn = 2,
  yn = Promise.resolve();
function normalizeBlendMode(e, t = !1) {
  if (Array.isArray(e)) {
    for (const t of e) {
      const e = normalizeBlendMode(t, !0);
      if (e) return e;
    }
    warn(`Unsupported blend mode Array: ${e}`);
    return "source-over";
  }
  if (!(e instanceof Name)) return t ? null : "source-over";
  switch (e.name) {
    case "Normal":
    case "Compatible":
      return "source-over";
    case "Multiply":
      return "multiply";
    case "Screen":
      return "screen";
    case "Overlay":
      return "overlay";
    case "Darken":
      return "darken";
    case "Lighten":
      return "lighten";
    case "ColorDodge":
      return "color-dodge";
    case "ColorBurn":
      return "color-burn";
    case "HardLight":
      return "hard-light";
    case "SoftLight":
      return "soft-light";
    case "Difference":
      return "difference";
    case "Exclusion":
      return "exclusion";
    case "Hue":
      return "hue";
    case "Saturation":
      return "saturation";
    case "Color":
      return "color";
    case "Luminosity":
      return "luminosity";
  }
  if (t) return null;
  warn(`Unsupported blend mode: ${e.name}`);
  return "source-over";
}
function addCachedImageOps(e, {
  objId: t,
  fn: a,
  args: r,
  optionalContent: i,
  hasMask: n
}) {
  t && e.addDependency(t);
  e.addImageOps(a, r, i, n);
  a === Dt && r[0]?.count > 0 && r[0].count++;
}
class TimeSlotManager {
  static TIME_SLOT_DURATION_MS = 20;
  static CHECK_TIME_EVERY = 100;
  constructor() {
    this.reset();
  }
  check() {
    if (++this.checked < TimeSlotManager.CHECK_TIME_EVERY) return !1;
    this.checked = 0;
    return this.endTime <= Date.now();
  }
  reset() {
    this.endTime = Date.now() + TimeSlotManager.TIME_SLOT_DURATION_MS;
    this.checked = 0;
  }
}