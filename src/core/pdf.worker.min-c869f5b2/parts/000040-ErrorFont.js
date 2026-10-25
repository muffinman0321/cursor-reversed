class ErrorFont {
  constructor(e) {
    this.error = e;
    this.loadedName = "g_font_error";
    this.missingFile = !0;
  }
  charsToGlyphs() {
    return [];
  }
  encodeString(e) {
    return [e];
  }
  exportData() {
    return {
      error: this.error
    };
  }
}
const ii = 2,
  ni = 3,
  si = 4,
  oi = 5,
  ci = 6,
  li = 7;
class Pattern {
  constructor() {
    unreachable("Cannot initialize Pattern.");
  }
  static parseShading(e, t, a, r, i, n) {
    const s = e instanceof BaseStream ? e.dict : e,
      o = s.get("ShadingType");
    try {
      switch (o) {
        case ii:
        case ni:
          return new RadialAxialShading(s, t, a, r, i, n);
        case si:
        case oi:
        case ci:
        case li:
          return new MeshShading(e, t, a, r, i, n);
        default:
          throw new FormatError("Unsupported ShadingType: " + o);
      }
    } catch (e) {
      if (e instanceof MissingDataException) throw e;
      warn(e);
      return new DummyShading();
    }
  }
}
class BaseShading {
  static SMALL_NUMBER = 1e-6;
  getIR() {
    unreachable("Abstract method `getIR` called.");
  }
}
class RadialAxialShading extends BaseShading {
  constructor(e, t, a, r, i, n) {
    super();
    this.shadingType = e.get("ShadingType");
    let s = 0;
    this.shadingType === ii ? s = 4 : this.shadingType === ni && (s = 6);
    this.coordsArr = e.getArray("Coords");
    if (!isNumberArray(this.coordsArr, s)) throw new FormatError("RadialAxialShading: Invalid /Coords array.");
    const o = ColorSpaceUtils.parse({
      cs: e.getRaw("CS") || e.getRaw("ColorSpace"),
      xref: t,
      resources: a,
      pdfFunctionFactory: r,
      globalColorSpaceCache: i,
      localColorSpaceCache: n
    });
    this.bbox = lookupNormalRect(e.getArray("BBox"), null);
    let c = 0,
      l = 1;
    const h = e.getArray("Domain");
    isNumberArray(h, 2) && ([c, l] = h);
    let u = !1,
      d = !1;
    const f = e.getArray("Extend");
    (function isBooleanArray(e, t) {
      return Array.isArray(e) && (null === t || e.length === t) && e.every(e => "boolean" == typeof e);
    })(f, 2) && ([u, d] = f);
    if (!(this.shadingType !== ni || u && d)) {
      const [e, t, a, r, i, n] = this.coordsArr,
        s = Math.hypot(e - r, t - i);
      a <= n + s && n <= a + s && warn("Unsupported radial gradient.");
    }
    this.extendStart = u;
    this.extendEnd = d;
    const g = e.getRaw("Function"),
      p = r.create(g, !0),
      m = (l - c) / 840,
      b = this.colorStops = [];
    if (c >= l || m <= 0) {
      info("Bad shading domain.");
      return;
    }
    const y = new Float32Array(o.numComps),
      w = new Float32Array(1);
    let x = 0;
    w[0] = c;
    p(w, 0, y, 0);
    const S = new Uint8ClampedArray(3);
    o.getRgb(y, 0, S);
    let [k, C, v] = S;
    b.push([0, Util.makeHexColor(k, C, v)]);
    let F = 1;
    w[0] = c + m;
    p(w, 0, y, 0);
    o.getRgb(y, 0, S);
    let [T, O, M] = S,
      D = T - k + 1,
      R = O - C + 1,
      N = M - v + 1,
      E = T - k - 1,
      L = O - C - 1,
      _ = M - v - 1;
    for (let e = 2; e < 840; e++) {
      w[0] = c + e * m;
      p(w, 0, y, 0);
      o.getRgb(y, 0, S);
      const [t, a, r] = S,
        i = e - x;
      D = Math.min(D, (t - k + 1) / i);
      R = Math.min(R, (a - C + 1) / i);
      N = Math.min(N, (r - v + 1) / i);
      E = Math.max(E, (t - k - 1) / i);
      L = Math.max(L, (a - C - 1) / i);
      _ = Math.max(_, (r - v - 1) / i);
      if (!(E <= D && L <= R && _ <= N)) {
        const e = Util.makeHexColor(T, O, M);
        b.push([F / 840, e]);
        D = t - T + 1;
        R = a - O + 1;
        N = r - M + 1;
        E = t - T - 1;
        L = a - O - 1;
        _ = r - M - 1;
        x = F;
        k = T;
        C = O;
        v = M;
      }
      F = e;
      T = t;
      O = a;
      M = r;
    }
    b.push([1, Util.makeHexColor(T, O, M)]);
    let j = "transparent";
    e.has("Background") && (j = o.getRgbHex(e.get("Background"), 0));
    if (!u) {
      b.unshift([0, j]);
      b[1][0] += BaseShading.SMALL_NUMBER;
    }
    if (!d) {
      b.at(-1)[0] -= BaseShading.SMALL_NUMBER;
      b.push([1, j]);
    }
    this.colorStops = b;
  }
  getIR() {
    const {
      coordsArr: e,
      shadingType: t
    } = this;
    let a, r, i, n, s;
    if (t === ii) {
      r = [e[0], e[1]];
      i = [e[2], e[3]];
      n = null;
      s = null;
      a = "axial";
    } else if (t === ni) {
      r = [e[0], e[1]];
      i = [e[3], e[4]];
      n = e[2];
      s = e[5];
      a = "radial";
    } else unreachable(`getPattern type unknown: ${t}`);
    return ["RadialAxial", a, this.bbox, this.colorStops, r, i, n, s];
  }
}
class MeshStreamReader {
  constructor(e, t) {
    this.stream = e;
    this.context = t;
    this.buffer = 0;
    this.bufferLength = 0;
    const a = t.numComps;
    this.tmpCompsBuf = new Float32Array(a);
    const r = t.colorSpace.numComps;
    this.tmpCsCompsBuf = t.colorFn ? new Float32Array(r) : this.tmpCompsBuf;
  }
  get hasData() {
    if (this.stream.end) return this.stream.pos < this.stream.end;
    if (this.bufferLength > 0) return !0;
    const e = this.stream.getByte();
    if (e < 0) return !1;
    this.buffer = e;
    this.bufferLength = 8;
    return !0;
  }
  readBits(e) {
    const {
      stream: t
    } = this;
    let {
      buffer: a,
      bufferLength: r
    } = this;
    if (32 === e) {
      if (0 === r) return t.getInt32() >>> 0;
      a = a << 24 | t.getByte() << 16 | t.getByte() << 8 | t.getByte();
      const e = t.getByte();
      this.buffer = e & (1 << r) - 1;
      return (a << 8 - r | (255 & e) >> r) >>> 0;
    }
    if (8 === e && 0 === r) return t.getByte();
    for (; r < e;) {
      a = a << 8 | t.getByte();
      r += 8;
    }
    r -= e;
    this.bufferLength = r;
    this.buffer = a & (1 << r) - 1;
    return a >> r;
  }
  align() {
    this.buffer = 0;
    this.bufferLength = 0;
  }
  readFlag() {
    return this.readBits(this.context.bitsPerFlag);
  }
  readCoordinate() {
    const {
        bitsPerCoordinate: e,
        decode: t
      } = this.context,
      a = this.readBits(e),
      r = this.readBits(e),
      i = e < 32 ? 1 / ((1 << e) - 1) : 2.3283064365386963e-10;
    return [a * i * (t[1] - t[0]) + t[0], r * i * (t[3] - t[2]) + t[2]];
  }
  readComponents() {
    const {
        bitsPerComponent: e,
        colorFn: t,
        colorSpace: a,
        decode: r,
        numComps: i
      } = this.context,
      n = e < 32 ? 1 / ((1 << e) - 1) : 2.3283064365386963e-10,
      s = this.tmpCompsBuf;
    for (let t = 0, a = 4; t < i; t++, a += 2) {
      const i = this.readBits(e);
      s[t] = i * n * (r[a + 1] - r[a]) + r[a];
    }
    const o = this.tmpCsCompsBuf;
    t?.(s, 0, o, 0);
    return a.getRgb(o, 0);
  }
}
let hi = Object.create(null);
function getB(e) {
  return hi[e] ||= function buildB(e) {
    const t = [];
    for (let a = 0; a <= e; a++) {
      const r = a / e,
        i = 1 - r;
      t.push(new Float32Array([i ** 3, 3 * r * i ** 2, 3 * r ** 2 * i, r ** 3]));
    }
    return t;
  }(e);
}
class MeshShading extends BaseShading {
  static MIN_SPLIT_PATCH_CHUNKS_AMOUNT = 3;
  static MAX_SPLIT_PATCH_CHUNKS_AMOUNT = 20;
  static TRIANGLE_DENSITY = 20;
  constructor(e, t, a, r, i, n) {
    super();
    if (!(e instanceof BaseStream)) throw new FormatError("Mesh data is not a stream");
    const s = e.dict;
    this.shadingType = s.get("ShadingType");
    this.bbox = lookupNormalRect(s.getArray("BBox"), null);
    const o = ColorSpaceUtils.parse({
      cs: s.getRaw("CS") || s.getRaw("ColorSpace"),
      xref: t,
      resources: a,
      pdfFunctionFactory: r,
      globalColorSpaceCache: i,
      localColorSpaceCache: n
    });
    this.background = s.has("Background") ? o.getRgb(s.get("Background"), 0) : null;
    const c = s.getRaw("Function"),
      l = c ? r.create(c, !0) : null;
    this.coords = [];
    this.colors = [];
    this.figures = [];
    const h = {
        bitsPerCoordinate: s.get("BitsPerCoordinate"),
        bitsPerComponent: s.get("BitsPerComponent"),
        bitsPerFlag: s.get("BitsPerFlag"),
        decode: s.getArray("Decode"),
        colorFn: l,
        colorSpace: o,
        numComps: l ? 1 : o.numComps
      },
      u = new MeshStreamReader(e, h);
    let d = !1;
    switch (this.shadingType) {
      case si:
        this._decodeType4Shading(u);
        break;
      case oi:
        const e = 0 | s.get("VerticesPerRow");
        if (e < 2) throw new FormatError("Invalid VerticesPerRow");
        this._decodeType5Shading(u, e);
        break;
      case ci:
        this._decodeType6Shading(u);
        d = !0;
        break;
      case li:
        this._decodeType7Shading(u);
        d = !0;
        break;
      default:
        unreachable("Unsupported mesh type.");
    }
    if (d) {
      this._updateBounds();
      for (let e = 0, t = this.figures.length; e < t; e++) this._buildFigureFromPatch(e);
    }
    this._updateBounds();
    this._packData();
  }
  _decodeType4Shading(e) {
    const t = this.coords,
      a = this.colors,
      r = [],
      i = [];
    let n = 0;
    for (; e.hasData;) {
      const s = e.readFlag(),
        o = e.readCoordinate(),
        c = e.readComponents();
      if (0 === n) {
        if (!(0 <= s && s <= 2)) throw new FormatError("Unknown type4 flag");
        switch (s) {
          case 0:
            n = 3;
            break;
          case 1:
            i.push(i.at(-2), i.at(-1));
            n = 1;
            break;
          case 2:
            i.push(i.at(-3), i.at(-1));
            n = 1;
        }
        r.push(s);
      }
      i.push(t.length);
      t.push(o);
      a.push(c);
      n--;
      e.align();
    }
    this.figures.push({
      type: "triangles",
      coords: new Int32Array(i),
      colors: new Int32Array(i)
    });
  }
  _decodeType5Shading(e, t) {
    const a = this.coords,
      r = this.colors,
      i = [];
    for (; e.hasData;) {
      const t = e.readCoordinate(),
        n = e.readComponents();
      i.push(a.length);
      a.push(t);
      r.push(n);
    }
    this.figures.push({
      type: "lattice",
      coords: new Int32Array(i),
      colors: new Int32Array(i),
      verticesPerRow: t
    });
  }
  _decodeType6Shading(e) {
    const t = this.coords,
      a = this.colors,
      r = new Int32Array(16),
      i = new Int32Array(4);
    for (; e.hasData;) {
      const n = e.readFlag();
      if (!(0 <= n && n <= 3)) throw new FormatError("Unknown type6 flag");
      const s = t.length;
      for (let a = 0, r = 0 !== n ? 8 : 12; a < r; a++) t.push(e.readCoordinate());
      const o = a.length;
      for (let t = 0, r = 0 !== n ? 2 : 4; t < r; t++) a.push(e.readComponents());
      let c, l, h, u;
      switch (n) {
        case 0:
          r[12] = s + 3;
          r[13] = s + 4;
          r[14] = s + 5;
          r[15] = s + 6;
          r[8] = s + 2;
          r[11] = s + 7;
          r[4] = s + 1;
          r[7] = s + 8;
          r[0] = s;
          r[1] = s + 11;
          r[2] = s + 10;
          r[3] = s + 9;
          i[2] = o + 1;
          i[3] = o + 2;
          i[0] = o;
          i[1] = o + 3;
          break;
        case 1:
          c = r[12];
          l = r[13];
          h = r[14];
          u = r[15];
          r[12] = u;
          r[13] = s + 0;
          r[14] = s + 1;
          r[15] = s + 2;
          r[8] = h;
          r[11] = s + 3;
          r[4] = l;
          r[7] = s + 4;
          r[0] = c;
          r[1] = s + 7;
          r[2] = s + 6;
          r[3] = s + 5;
          c = i[2];
          l = i[3];
          i[2] = l;
          i[3] = o;
          i[0] = c;
          i[1] = o + 1;
          break;
        case 2:
          c = r[15];
          l = r[11];
          r[12] = r[3];
          r[13] = s + 0;
          r[14] = s + 1;
          r[15] = s + 2;
          r[8] = r[7];
          r[11] = s + 3;
          r[4] = l;
          r[7] = s + 4;
          r[0] = c;
          r[1] = s + 7;
          r[2] = s + 6;
          r[3] = s + 5;
          c = i[3];
          i[2] = i[1];
          i[3] = o;
          i[0] = c;
          i[1] = o + 1;
          break;
        case 3:
          r[12] = r[0];
          r[13] = s + 0;
          r[14] = s + 1;
          r[15] = s + 2;
          r[8] = r[1];
          r[11] = s + 3;
          r[4] = r[2];
          r[7] = s + 4;
          r[0] = r[3];
          r[1] = s + 7;
          r[2] = s + 6;
          r[3] = s + 5;
          i[2] = i[0];
          i[3] = o;
          i[0] = i[1];
          i[1] = o + 1;
      }
      r[5] = t.length;
      t.push([(-4 * t[r[0]][0] - t[r[15]][0] + 6 * (t[r[4]][0] + t[r[1]][0]) - 2 * (t[r[12]][0] + t[r[3]][0]) + 3 * (t[r[13]][0] + t[r[7]][0])) / 9, (-4 * t[r[0]][1] - t[r[15]][1] + 6 * (t[r[4]][1] + t[r[1]][1]) - 2 * (t[r[12]][1] + t[r[3]][1]) + 3 * (t[r[13]][1] + t[r[7]][1])) / 9]);
      r[6] = t.length;
      t.push([(-4 * t[r[3]][0] - t[r[12]][0] + 6 * (t[r[2]][0] + t[r[7]][0]) - 2 * (t[r[0]][0] + t[r[15]][0]) + 3 * (t[r[4]][0] + t[r[14]][0])) / 9, (-4 * t[r[3]][1] - t[r[12]][1] + 6 * (t[r[2]][1] + t[r[7]][1]) - 2 * (t[r[0]][1] + t[r[15]][1]) + 3 * (t[r[4]][1] + t[r[14]][1])) / 9]);
      r[9] = t.length;
      t.push([(-4 * t[r[12]][0] - t[r[3]][0] + 6 * (t[r[8]][0] + t[r[13]][0]) - 2 * (t[r[0]][0] + t[r[15]][0]) + 3 * (t[r[11]][0] + t[r[1]][0])) / 9, (-4 * t[r[12]][1] - t[r[3]][1] + 6 * (t[r[8]][1] + t[r[13]][1]) - 2 * (t[r[0]][1] + t[r[15]][1]) + 3 * (t[r[11]][1] + t[r[1]][1])) / 9]);
      r[10] = t.length;
      t.push([(-4 * t[r[15]][0] - t[r[0]][0] + 6 * (t[r[11]][0] + t[r[14]][0]) - 2 * (t[r[12]][0] + t[r[3]][0]) + 3 * (t[r[2]][0] + t[r[8]][0])) / 9, (-4 * t[r[15]][1] - t[r[0]][1] + 6 * (t[r[11]][1] + t[r[14]][1]) - 2 * (t[r[12]][1] + t[r[3]][1]) + 3 * (t[r[2]][1] + t[r[8]][1])) / 9]);
      this.figures.push({
        type: "patch",
        coords: new Int32Array(r),
        colors: new Int32Array(i)
      });
    }
  }
  _decodeType7Shading(e) {
    const t = this.coords,
      a = this.colors,
      r = new Int32Array(16),
      i = new Int32Array(4);
    for (; e.hasData;) {
      const n = e.readFlag();
      if (!(0 <= n && n <= 3)) throw new FormatError("Unknown type7 flag");
      const s = t.length;
      for (let a = 0, r = 0 !== n ? 12 : 16; a < r; a++) t.push(e.readCoordinate());
      const o = a.length;
      for (let t = 0, r = 0 !== n ? 2 : 4; t < r; t++) a.push(e.readComponents());
      let c, l, h, u;
      switch (n) {
        case 0:
          r[12] = s + 3;
          r[13] = s + 4;
          r[14] = s + 5;
          r[15] = s + 6;
          r[8] = s + 2;
          r[9] = s + 13;
          r[10] = s + 14;
          r[11] = s + 7;
          r[4] = s + 1;
          r[5] = s + 12;
          r[6] = s + 15;
          r[7] = s + 8;
          r[0] = s;
          r[1] = s + 11;
          r[2] = s + 10;
          r[3] = s + 9;
          i[2] = o + 1;
          i[3] = o + 2;
          i[0] = o;
          i[1] = o + 3;
          break;
        case 1:
          c = r[12];
          l = r[13];
          h = r[14];
          u = r[15];
          r[12] = u;
          r[13] = s + 0;
          r[14] = s + 1;
          r[15] = s + 2;
          r[8] = h;
          r[9] = s + 9;
          r[10] = s + 10;
          r[11] = s + 3;
          r[4] = l;
          r[5] = s + 8;
          r[6] = s + 11;
          r[7] = s + 4;
          r[0] = c;
          r[1] = s + 7;
          r[2] = s + 6;
          r[3] = s + 5;
          c = i[2];
          l = i[3];
          i[2] = l;
          i[3] = o;
          i[0] = c;
          i[1] = o + 1;
          break;
        case 2:
          c = r[15];
          l = r[11];
          r[12] = r[3];
          r[13] = s + 0;
          r[14] = s + 1;
          r[15] = s + 2;
          r[8] = r[7];
          r[9] = s + 9;
          r[10] = s + 10;
          r[11] = s + 3;
          r[4] = l;
          r[5] = s + 8;
          r[6] = s + 11;
          r[7] = s + 4;
          r[0] = c;
          r[1] = s + 7;
          r[2] = s + 6;
          r[3] = s + 5;
          c = i[3];
          i[2] = i[1];
          i[3] = o;
          i[0] = c;
          i[1] = o + 1;
          break;
        case 3:
          r[12] = r[0];
          r[13] = s + 0;
          r[14] = s + 1;
          r[15] = s + 2;
          r[8] = r[1];
          r[9] = s + 9;
          r[10] = s + 10;
          r[11] = s + 3;
          r[4] = r[2];
          r[5] = s + 8;
          r[6] = s + 11;
          r[7] = s + 4;
          r[0] = r[3];
          r[1] = s + 7;
          r[2] = s + 6;
          r[3] = s + 5;
          i[2] = i[0];
          i[3] = o;
          i[0] = i[1];
          i[1] = o + 1;
      }
      this.figures.push({
        type: "patch",
        coords: new Int32Array(r),
        colors: new Int32Array(i)
      });
    }
  }
  _buildFigureFromPatch(e) {
    const t = this.figures[e];
    assert("patch" === t.type, "Unexpected patch mesh figure");
    const a = this.coords,
      r = this.colors,
      i = t.coords,
      n = t.colors,
      s = Math.min(a[i[0]][0], a[i[3]][0], a[i[12]][0], a[i[15]][0]),
      o = Math.min(a[i[0]][1], a[i[3]][1], a[i[12]][1], a[i[15]][1]),
      c = Math.max(a[i[0]][0], a[i[3]][0], a[i[12]][0], a[i[15]][0]),
      l = Math.max(a[i[0]][1], a[i[3]][1], a[i[12]][1], a[i[15]][1]);
    let h = Math.ceil((c - s) * MeshShading.TRIANGLE_DENSITY / (this.bounds[2] - this.bounds[0]));
    h = MathClamp(h, MeshShading.MIN_SPLIT_PATCH_CHUNKS_AMOUNT, MeshShading.MAX_SPLIT_PATCH_CHUNKS_AMOUNT);
    let u = Math.ceil((l - o) * MeshShading.TRIANGLE_DENSITY / (this.bounds[3] - this.bounds[1]));
    u = MathClamp(u, MeshShading.MIN_SPLIT_PATCH_CHUNKS_AMOUNT, MeshShading.MAX_SPLIT_PATCH_CHUNKS_AMOUNT);
    const d = h + 1,
      f = new Int32Array((u + 1) * d),
      g = new Int32Array((u + 1) * d);
    let p = 0;
    const m = new Uint8Array(3),
      b = new Uint8Array(3),
      y = r[n[0]],
      w = r[n[1]],
      x = r[n[2]],
      S = r[n[3]],
      k = getB(u),
      C = getB(h);
    for (let e = 0; e <= u; e++) {
      m[0] = (y[0] * (u - e) + x[0] * e) / u | 0;
      m[1] = (y[1] * (u - e) + x[1] * e) / u | 0;
      m[2] = (y[2] * (u - e) + x[2] * e) / u | 0;
      b[0] = (w[0] * (u - e) + S[0] * e) / u | 0;
      b[1] = (w[1] * (u - e) + S[1] * e) / u | 0;
      b[2] = (w[2] * (u - e) + S[2] * e) / u | 0;
      for (let t = 0; t <= h; t++, p++) {
        if (!(0 !== e && e !== u || 0 !== t && t !== h)) continue;
        let n = 0,
          s = 0,
          o = 0;
        for (let r = 0; r <= 3; r++) for (let c = 0; c <= 3; c++, o++) {
          const l = k[e][r] * C[t][c];
          n += a[i[o]][0] * l;
          s += a[i[o]][1] * l;
        }
        f[p] = a.length;
        a.push([n, s]);
        g[p] = r.length;
        const c = new Uint8Array(3);
        c[0] = (m[0] * (h - t) + b[0] * t) / h | 0;
        c[1] = (m[1] * (h - t) + b[1] * t) / h | 0;
        c[2] = (m[2] * (h - t) + b[2] * t) / h | 0;
        r.push(c);
      }
    }
    f[0] = i[0];
    g[0] = n[0];
    f[h] = i[3];
    g[h] = n[1];
    f[d * u] = i[12];
    g[d * u] = n[2];
    f[d * u + h] = i[15];
    g[d * u + h] = n[3];
    this.figures[e] = {
      type: "lattice",
      coords: f,
      colors: g,
      verticesPerRow: d
    };
  }
  _updateBounds() {
    let e = this.coords[0][0],
      t = this.coords[0][1],
      a = e,
      r = t;
    for (let i = 1, n = this.coords.length; i < n; i++) {
      const n = this.coords[i][0],
        s = this.coords[i][1];
      e = e > n ? n : e;
      t = t > s ? s : t;
      a = a < n ? n : a;
      r = r < s ? s : r;
    }
    this.bounds = [e, t, a, r];
  }
  _packData() {
    let e, t, a, r;
    const i = this.coords,
      n = new Float32Array(2 * i.length);
    for (e = 0, a = 0, t = i.length; e < t; e++) {
      const t = i[e];
      n[a++] = t[0];
      n[a++] = t[1];
    }
    this.coords = n;
    const s = this.colors,
      o = new Uint8Array(3 * s.length);
    for (e = 0, a = 0, t = s.length; e < t; e++) {
      const t = s[e];
      o[a++] = t[0];
      o[a++] = t[1];
      o[a++] = t[2];
    }
    this.colors = o;
    const c = this.figures;
    for (e = 0, t = c.length; e < t; e++) {
      const t = c[e],
        i = t.coords,
        n = t.colors;
      for (a = 0, r = i.length; a < r; a++) {
        i[a] *= 2;
        n[a] *= 3;
      }
    }
  }
  getIR() {
    const {
      bounds: e
    } = this;
    if (e[2] - e[0] === 0 || e[3] - e[1] === 0) throw new FormatError(`Invalid MeshShading bounds: [${e}].`);
    return ["Mesh", this.shadingType, this.coords, this.colors, this.figures, e, this.bbox, this.background];
  }
}
class DummyShading extends BaseShading {
  getIR() {
    return ["Dummy"];
  }
}
function getTilingPatternIR(e, t, a) {
  const r = lookupMatrix(t.getArray("Matrix"), la),
    i = lookupNormalRect(t.getArray("BBox"), null);
  if (!i || i[2] - i[0] === 0 || i[3] - i[1] === 0) throw new FormatError("Invalid getTilingPatternIR /BBox array.");
  const n = t.get("XStep");
  if ("number" != typeof n) throw new FormatError("Invalid getTilingPatternIR /XStep value.");
  const s = t.get("YStep");
  if ("number" != typeof s) throw new FormatError("Invalid getTilingPatternIR /YStep value.");
  const o = t.get("PaintType");
  if (!Number.isInteger(o)) throw new FormatError("Invalid getTilingPatternIR /PaintType value.");
  const c = t.get("TilingType");
  if (!Number.isInteger(c)) throw new FormatError("Invalid getTilingPatternIR /TilingType value.");
  return ["TilingPattern", a, e, r, i, n, s, o, c];
}