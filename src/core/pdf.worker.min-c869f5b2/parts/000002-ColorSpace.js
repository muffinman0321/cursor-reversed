class ColorSpace {
  static #r = new Uint8ClampedArray(3);
  constructor(e, t) {
    this.name = e;
    this.numComps = t;
  }
  getRgb(e, t, a = new Uint8ClampedArray(3)) {
    this.getRgbItem(e, t, a, 0);
    return a;
  }
  getRgbHex(e, t) {
    const a = this.getRgb(e, t, ColorSpace.#r);
    return Util.makeHexColor(a[0], a[1], a[2]);
  }
  getRgbItem(e, t, a, r) {
    unreachable("Should not call ColorSpace.getRgbItem");
  }
  getRgbBuffer(e, t, a, r, i, n, s) {
    unreachable("Should not call ColorSpace.getRgbBuffer");
  }
  getOutputLength(e, t) {
    unreachable("Should not call ColorSpace.getOutputLength");
  }
  isPassthrough(e) {
    return !1;
  }
  isDefaultDecode(e, t) {
    return ColorSpace.isDefaultDecode(e, this.numComps);
  }
  fillRgb(e, t, a, r, i, n, s, o, c) {
    const l = t * a;
    let h = null;
    const u = 1 << s,
      d = a !== i || t !== r;
    if (this.isPassthrough(s)) h = o;else if (1 === this.numComps && l > u && "DeviceGray" !== this.name && "DeviceRGB" !== this.name) {
      const t = s <= 8 ? new Uint8Array(u) : new Uint16Array(u);
      for (let e = 0; e < u; e++) t[e] = e;
      const a = new Uint8ClampedArray(3 * u);
      this.getRgbBuffer(t, 0, u, a, 0, s, 0);
      if (d) {
        h = new Uint8Array(3 * l);
        let e = 0;
        for (let t = 0; t < l; ++t) {
          const r = 3 * o[t];
          h[e++] = a[r];
          h[e++] = a[r + 1];
          h[e++] = a[r + 2];
        }
      } else {
        let t = 0;
        for (let r = 0; r < l; ++r) {
          const i = 3 * o[r];
          e[t++] = a[i];
          e[t++] = a[i + 1];
          e[t++] = a[i + 2];
          t += c;
        }
      }
    } else if (d) {
      h = new Uint8ClampedArray(3 * l);
      this.getRgbBuffer(o, 0, l, h, 0, s, 0);
    } else this.getRgbBuffer(o, 0, r * n, e, 0, s, c);
    if (h) if (d) !function resizeRgbImage(e, t, a, r, i, n, s) {
      s = 1 !== s ? 0 : s;
      const o = a / i,
        c = r / n;
      let l,
        h = 0;
      const u = new Uint16Array(i),
        d = 3 * a;
      for (let e = 0; e < i; e++) u[e] = 3 * Math.floor(e * o);
      for (let a = 0; a < n; a++) {
        const r = Math.floor(a * c) * d;
        for (let a = 0; a < i; a++) {
          l = r + u[a];
          t[h++] = e[l++];
          t[h++] = e[l++];
          t[h++] = e[l++];
          h += s;
        }
      }
    }(h, e, t, a, r, i, c);else {
      let t = 0,
        a = 0;
      for (let i = 0, s = r * n; i < s; i++) {
        e[t++] = h[a++];
        e[t++] = h[a++];
        e[t++] = h[a++];
        t += c;
      }
    }
  }
  get usesZeroToOneRange() {
    return shadow(this, "usesZeroToOneRange", !0);
  }
  static isDefaultDecode(e, t) {
    if (!Array.isArray(e)) return !0;
    if (2 * t !== e.length) {
      warn("The decode map is not the correct length");
      return !0;
    }
    for (let t = 0, a = e.length; t < a; t += 2) if (0 !== e[t] || 1 !== e[t + 1]) return !1;
    return !0;
  }
}
class AlternateCS extends ColorSpace {
  constructor(e, t, a) {
    super("Alternate", e);
    this.base = t;
    this.tintFn = a;
    this.tmpBuf = new Float32Array(t.numComps);
  }
  getRgbItem(e, t, a, r) {
    const i = this.tmpBuf;
    this.tintFn(e, t, i, 0);
    this.base.getRgbItem(i, 0, a, r);
  }
  getRgbBuffer(e, t, a, r, i, n, s) {
    const o = this.tintFn,
      c = this.base,
      l = 1 / ((1 << n) - 1),
      h = c.numComps,
      u = c.usesZeroToOneRange,
      d = (c.isPassthrough(8) || !u) && 0 === s;
    let f = d ? i : 0;
    const g = d ? r : new Uint8ClampedArray(h * a),
      p = this.numComps,
      m = new Float32Array(p),
      b = new Float32Array(h);
    let y, w;
    for (y = 0; y < a; y++) {
      for (w = 0; w < p; w++) m[w] = e[t++] * l;
      o(m, 0, b, 0);
      if (u) for (w = 0; w < h; w++) g[f++] = 255 * b[w];else {
        c.getRgbItem(b, 0, g, f);
        f += h;
      }
    }
    d || c.getRgbBuffer(g, 0, a, r, i, 8, s);
  }
  getOutputLength(e, t) {
    return this.base.getOutputLength(e * this.base.numComps / this.numComps, t);
  }
}
class PatternCS extends ColorSpace {
  constructor(e) {
    super("Pattern", null);
    this.base = e;
  }
  isDefaultDecode(e, t) {
    unreachable("Should not call PatternCS.isDefaultDecode");
  }
}
class IndexedCS extends ColorSpace {
  constructor(e, t, a) {
    super("Indexed", 1);
    this.base = e;
    this.highVal = t;
    const r = e.numComps * (t + 1);
    this.lookup = new Uint8Array(r);
    if (a instanceof BaseStream) {
      const e = a.getBytes(r);
      this.lookup.set(e);
    } else {
      if ("string" != typeof a) throw new FormatError(`IndexedCS - unrecognized lookup table: ${a}`);
      for (let e = 0; e < r; ++e) this.lookup[e] = 255 & a.charCodeAt(e);
    }
  }
  getRgbItem(e, t, a, r) {
    const {
        base: i,
        highVal: n,
        lookup: s
      } = this,
      o = MathClamp(Math.round(e[t]), 0, n) * i.numComps;
    i.getRgbBuffer(s, o, 1, a, r, 8, 0);
  }
  getRgbBuffer(e, t, a, r, i, n, s) {
    const {
        base: o,
        highVal: c,
        lookup: l
      } = this,
      {
        numComps: h
      } = o,
      u = o.getOutputLength(h, s);
    for (let n = 0; n < a; ++n) {
      const a = MathClamp(Math.round(e[t++]), 0, c) * h;
      o.getRgbBuffer(l, a, 1, r, i, 8, s);
      i += u;
    }
  }
  getOutputLength(e, t) {
    return this.base.getOutputLength(e * this.base.numComps, t);
  }
  isDefaultDecode(e, t) {
    if (!Array.isArray(e)) return !0;
    if (2 !== e.length) {
      warn("Decode map length is not correct");
      return !0;
    }
    if (!Number.isInteger(t) || t < 1) {
      warn("Bits per component is not correct");
      return !0;
    }
    return 0 === e[0] && e[1] === (1 << t) - 1;
  }
}
class DeviceGrayCS extends ColorSpace {
  constructor() {
    super("DeviceGray", 1);
  }
  getRgbItem(e, t, a, r) {
    const i = 255 * e[t];
    a[r] = a[r + 1] = a[r + 2] = i;
  }
  getRgbBuffer(e, t, a, r, i, n, s) {
    const o = 255 / ((1 << n) - 1);
    let c = t,
      l = i;
    for (let t = 0; t < a; ++t) {
      const t = o * e[c++];
      r[l++] = t;
      r[l++] = t;
      r[l++] = t;
      l += s;
    }
  }
  getOutputLength(e, t) {
    return e * (3 + t);
  }
}
class DeviceRgbCS extends ColorSpace {
  constructor() {
    super("DeviceRGB", 3);
  }
  getRgbItem(e, t, a, r) {
    a[r] = 255 * e[t];
    a[r + 1] = 255 * e[t + 1];
    a[r + 2] = 255 * e[t + 2];
  }
  getRgbBuffer(e, t, a, r, i, n, s) {
    if (8 === n && 0 === s) {
      r.set(e.subarray(t, t + 3 * a), i);
      return;
    }
    const o = 255 / ((1 << n) - 1);
    let c = t,
      l = i;
    for (let t = 0; t < a; ++t) {
      r[l++] = o * e[c++];
      r[l++] = o * e[c++];
      r[l++] = o * e[c++];
      l += s;
    }
  }
  getOutputLength(e, t) {
    return e * (3 + t) / 3 | 0;
  }
  isPassthrough(e) {
    return 8 === e;
  }
}
class DeviceRgbaCS extends ColorSpace {
  constructor() {
    super("DeviceRGBA", 4);
  }
  getOutputLength(e, t) {
    return 4 * e;
  }
  isPassthrough(e) {
    return 8 === e;
  }
  fillRgb(e, t, a, r, i, n, s, o, c) {
    a !== i || t !== r ? function resizeRgbaImage(e, t, a, r, i, n, s) {
      const o = a / i,
        c = r / n;
      let l = 0;
      const h = new Uint16Array(i);
      if (1 === s) {
        for (let e = 0; e < i; e++) h[e] = Math.floor(e * o);
        const r = new Uint32Array(e.buffer),
          s = new Uint32Array(t.buffer),
          u = FeatureTest.isLittleEndian ? 16777215 : 4294967040;
        for (let e = 0; e < n; e++) {
          const t = r.subarray(Math.floor(e * c) * a);
          for (let e = 0; e < i; e++) s[l++] |= t[h[e]] & u;
        }
      } else {
        const r = 4,
          s = a * r;
        for (let e = 0; e < i; e++) h[e] = Math.floor(e * o) * r;
        for (let a = 0; a < n; a++) {
          const r = e.subarray(Math.floor(a * c) * s);
          for (let e = 0; e < i; e++) {
            const a = h[e];
            t[l++] = r[a];
            t[l++] = r[a + 1];
            t[l++] = r[a + 2];
          }
        }
      }
    }(o, e, t, a, r, i, c) : function copyRgbaImage(e, t, a) {
      if (1 === a) {
        const a = new Uint32Array(e.buffer),
          r = new Uint32Array(t.buffer),
          i = FeatureTest.isLittleEndian ? 16777215 : 4294967040;
        for (let e = 0, t = a.length; e < t; e++) r[e] |= a[e] & i;
      } else {
        let a = 0;
        for (let r = 0, i = e.length; r < i; r += 4) {
          t[a++] = e[r];
          t[a++] = e[r + 1];
          t[a++] = e[r + 2];
        }
      }
    }(o, e, c);
  }
}
class DeviceCmykCS extends ColorSpace {
  constructor() {
    super("DeviceCMYK", 4);
  }
  #i(e, t, a, r, i) {
    const n = e[t] * a,
      s = e[t + 1] * a,
      o = e[t + 2] * a,
      c = e[t + 3] * a;
    r[i] = 255 + n * (-4.387332384609988 * n + 54.48615194189176 * s + 18.82290502165302 * o + 212.25662451639585 * c - 285.2331026137004) + s * (1.7149763477362134 * s - 5.6096736904047315 * o + -17.873870861415444 * c - 5.497006427196366) + o * (-2.5217340131683033 * o - 21.248923337353073 * c + 17.5119270841813) + c * (-21.86122147463605 * c - 189.48180835922747);
    r[i + 1] = 255 + n * (8.841041422036149 * n + 60.118027045597366 * s + 6.871425592049007 * o + 31.159100130055922 * c - 79.2970844816548) + s * (-15.310361306967817 * s + 17.575251261109482 * o + 131.35250912493976 * c - 190.9453302588951) + o * (4.444339102852739 * o + 9.8632861493405 * c - 24.86741582555878) + c * (-20.737325471181034 * c - 187.80453709719578);
    r[i + 2] = 255 + n * (.8842522430003296 * n + 8.078677503112928 * s + 30.89978309703729 * o - .23883238689178934 * c - 14.183576799673286) + s * (10.49593273432072 * s + 63.02378494754052 * o + 50.606957656360734 * c - 112.23884253719248) + o * (.03296041114873217 * o + 115.60384449646641 * c - 193.58209356861505) + c * (-22.33816807309886 * c - 180.12613974708367);
  }
  getRgbItem(e, t, a, r) {
    this.#i(e, t, 1, a, r);
  }
  getRgbBuffer(e, t, a, r, i, n, s) {
    const o = 1 / ((1 << n) - 1);
    for (let n = 0; n < a; n++) {
      this.#i(e, t, o, r, i);
      t += 4;
      i += 3 + s;
    }
  }
  getOutputLength(e, t) {
    return e / 4 * (3 + t) | 0;
  }
}
class CalGrayCS extends ColorSpace {
  constructor(e, t, a) {
    super("CalGray", 1);
    if (!e) throw new FormatError("WhitePoint missing - required for color space CalGray");
    [this.XW, this.YW, this.ZW] = e;
    [this.XB, this.YB, this.ZB] = t || [0, 0, 0];
    this.G = a || 1;
    if (this.XW < 0 || this.ZW < 0 || 1 !== this.YW) throw new FormatError(`Invalid WhitePoint components for ${this.name}, no fallback available`);
    if (this.XB < 0 || this.YB < 0 || this.ZB < 0) {
      info(`Invalid BlackPoint for ${this.name}, falling back to default.`);
      this.XB = this.YB = this.ZB = 0;
    }
    0 === this.XB && 0 === this.YB && 0 === this.ZB || warn(`${this.name}, BlackPoint: XB: ${this.XB}, YB: ${this.YB}, ZB: ${this.ZB}, only default values are supported.`);
    if (this.G < 1) {
      info(`Invalid Gamma: ${this.G} for ${this.name}, falling back to default.`);
      this.G = 1;
    }
  }
  #i(e, t, a, r, i) {
    const n = (e[t] * i) ** this.G,
      s = this.YW * n,
      o = Math.max(295.8 * s ** .3333333333333333 - 40.8, 0);
    a[r] = o;
    a[r + 1] = o;
    a[r + 2] = o;
  }
  getRgbItem(e, t, a, r) {
    this.#i(e, t, a, r, 1);
  }
  getRgbBuffer(e, t, a, r, i, n, s) {
    const o = 1 / ((1 << n) - 1);
    for (let n = 0; n < a; ++n) {
      this.#i(e, t, r, i, o);
      t += 1;
      i += 3 + s;
    }
  }
  getOutputLength(e, t) {
    return e * (3 + t);
  }
}
class CalRGBCS extends ColorSpace {
  static #n = new Float32Array([.8951, .2664, -.1614, -.7502, 1.7135, .0367, .0389, -.0685, 1.0296]);
  static #s = new Float32Array([.9869929, -.1470543, .1599627, .4323053, .5183603, .0492912, -.0085287, .0400428, .9684867]);
  static #o = new Float32Array([3.2404542, -1.5371385, -.4985314, -.969266, 1.8760108, .041556, .0556434, -.2040259, 1.0572252]);
  static #c = new Float32Array([1, 1, 1]);
  static #l = new Float32Array(3);
  static #h = new Float32Array(3);
  static #u = new Float32Array(3);
  static #d = (24 / 116) ** 3 / 8;
  constructor(e, t, a, r) {
    super("CalRGB", 3);
    if (!e) throw new FormatError("WhitePoint missing - required for color space CalRGB");
    const [i, n, s] = this.whitePoint = e,
      [o, c, l] = this.blackPoint = t || new Float32Array(3);
    [this.GR, this.GG, this.GB] = a || new Float32Array([1, 1, 1]);
    [this.MXA, this.MYA, this.MZA, this.MXB, this.MYB, this.MZB, this.MXC, this.MYC, this.MZC] = r || new Float32Array([1, 0, 0, 0, 1, 0, 0, 0, 1]);
    if (i < 0 || s < 0 || 1 !== n) throw new FormatError(`Invalid WhitePoint components for ${this.name}, no fallback available`);
    if (o < 0 || c < 0 || l < 0) {
      info(`Invalid BlackPoint for ${this.name} [${o}, ${c}, ${l}], falling back to default.`);
      this.blackPoint = new Float32Array(3);
    }
    if (this.GR < 0 || this.GG < 0 || this.GB < 0) {
      info(`Invalid Gamma [${this.GR}, ${this.GG}, ${this.GB}] for ${this.name}, falling back to default.`);
      this.GR = this.GG = this.GB = 1;
    }
  }
  #f(e, t, a) {
    a[0] = e[0] * t[0] + e[1] * t[1] + e[2] * t[2];
    a[1] = e[3] * t[0] + e[4] * t[1] + e[5] * t[2];
    a[2] = e[6] * t[0] + e[7] * t[1] + e[8] * t[2];
  }
  #g(e, t, a) {
    a[0] = 1 * t[0] / e[0];
    a[1] = 1 * t[1] / e[1];
    a[2] = 1 * t[2] / e[2];
  }
  #p(e, t, a) {
    a[0] = .95047 * t[0] / e[0];
    a[1] = 1 * t[1] / e[1];
    a[2] = 1.08883 * t[2] / e[2];
  }
  #m(e) {
    return e <= .0031308 ? MathClamp(12.92 * e, 0, 1) : e >= .99554525 ? 1 : MathClamp(1.055 * e ** (1 / 2.4) - .055, 0, 1);
  }
  #b(e) {
    return e < 0 ? -this.#b(-e) : e > 8 ? ((e + 16) / 116) ** 3 : e * CalRGBCS.#d;
  }
  #y(e, t, a) {
    if (0 === e[0] && 0 === e[1] && 0 === e[2]) {
      a[0] = t[0];
      a[1] = t[1];
      a[2] = t[2];
      return;
    }
    const r = this.#b(0),
      i = (1 - r) / (1 - this.#b(e[0])),
      n = 1 - i,
      s = (1 - r) / (1 - this.#b(e[1])),
      o = 1 - s,
      c = (1 - r) / (1 - this.#b(e[2])),
      l = 1 - c;
    a[0] = t[0] * i + n;
    a[1] = t[1] * s + o;
    a[2] = t[2] * c + l;
  }
  #w(e, t, a) {
    if (1 === e[0] && 1 === e[2]) {
      a[0] = t[0];
      a[1] = t[1];
      a[2] = t[2];
      return;
    }
    const r = a;
    this.#f(CalRGBCS.#n, t, r);
    const i = CalRGBCS.#l;
    this.#g(e, r, i);
    this.#f(CalRGBCS.#s, i, a);
  }
  #x(e, t, a) {
    const r = a;
    this.#f(CalRGBCS.#n, t, r);
    const i = CalRGBCS.#l;
    this.#p(e, r, i);
    this.#f(CalRGBCS.#s, i, a);
  }
  #i(e, t, a, r, i) {
    const n = MathClamp(e[t] * i, 0, 1),
      s = MathClamp(e[t + 1] * i, 0, 1),
      o = MathClamp(e[t + 2] * i, 0, 1),
      c = 1 === n ? 1 : n ** this.GR,
      l = 1 === s ? 1 : s ** this.GG,
      h = 1 === o ? 1 : o ** this.GB,
      u = this.MXA * c + this.MXB * l + this.MXC * h,
      d = this.MYA * c + this.MYB * l + this.MYC * h,
      f = this.MZA * c + this.MZB * l + this.MZC * h,
      g = CalRGBCS.#h;
    g[0] = u;
    g[1] = d;
    g[2] = f;
    const p = CalRGBCS.#u;
    this.#w(this.whitePoint, g, p);
    const m = CalRGBCS.#h;
    this.#y(this.blackPoint, p, m);
    const b = CalRGBCS.#u;
    this.#x(CalRGBCS.#c, m, b);
    const y = CalRGBCS.#h;
    this.#f(CalRGBCS.#o, b, y);
    a[r] = 255 * this.#m(y[0]);
    a[r + 1] = 255 * this.#m(y[1]);
    a[r + 2] = 255 * this.#m(y[2]);
  }
  getRgbItem(e, t, a, r) {
    this.#i(e, t, a, r, 1);
  }
  getRgbBuffer(e, t, a, r, i, n, s) {
    const o = 1 / ((1 << n) - 1);
    for (let n = 0; n < a; ++n) {
      this.#i(e, t, r, i, o);
      t += 3;
      i += 3 + s;
    }
  }
  getOutputLength(e, t) {
    return e * (3 + t) / 3 | 0;
  }
}
class LabCS extends ColorSpace {
  constructor(e, t, a) {
    super("Lab", 3);
    if (!e) throw new FormatError("WhitePoint missing - required for color space Lab");
    [this.XW, this.YW, this.ZW] = e;
    [this.amin, this.amax, this.bmin, this.bmax] = a || [-100, 100, -100, 100];
    [this.XB, this.YB, this.ZB] = t || [0, 0, 0];
    if (this.XW < 0 || this.ZW < 0 || 1 !== this.YW) throw new FormatError("Invalid WhitePoint components, no fallback available");
    if (this.XB < 0 || this.YB < 0 || this.ZB < 0) {
      info("Invalid BlackPoint, falling back to default");
      this.XB = this.YB = this.ZB = 0;
    }
    if (this.amin > this.amax || this.bmin > this.bmax) {
      info("Invalid Range, falling back to defaults");
      this.amin = -100;
      this.amax = 100;
      this.bmin = -100;
      this.bmax = 100;
    }
  }
  #S(e) {
    return e >= 6 / 29 ? e ** 3 : 108 / 841 * (e - 4 / 29);
  }
  #A(e, t, a, r) {
    return a + e * (r - a) / t;
  }
  #i(e, t, a, r, i) {
    let n = e[t],
      s = e[t + 1],
      o = e[t + 2];
    if (!1 !== a) {
      n = this.#A(n, a, 0, 100);
      s = this.#A(s, a, this.amin, this.amax);
      o = this.#A(o, a, this.bmin, this.bmax);
    }
    s > this.amax ? s = this.amax : s < this.amin && (s = this.amin);
    o > this.bmax ? o = this.bmax : o < this.bmin && (o = this.bmin);
    const c = (n + 16) / 116,
      l = c + s / 500,
      h = c - o / 200,
      u = this.XW * this.#S(l),
      d = this.YW * this.#S(c),
      f = this.ZW * this.#S(h);
    let g, p, m;
    if (this.ZW < 1) {
      g = 3.1339 * u + -1.617 * d + -.4906 * f;
      p = -.9785 * u + 1.916 * d + .0333 * f;
      m = .072 * u + -.229 * d + 1.4057 * f;
    } else {
      g = 3.2406 * u + -1.5372 * d + -.4986 * f;
      p = -.9689 * u + 1.8758 * d + .0415 * f;
      m = .0557 * u + -.204 * d + 1.057 * f;
    }
    r[i] = 255 * Math.sqrt(g);
    r[i + 1] = 255 * Math.sqrt(p);
    r[i + 2] = 255 * Math.sqrt(m);
  }
  getRgbItem(e, t, a, r) {
    this.#i(e, t, !1, a, r);
  }
  getRgbBuffer(e, t, a, r, i, n, s) {
    const o = (1 << n) - 1;
    for (let n = 0; n < a; n++) {
      this.#i(e, t, o, r, i);
      t += 3;
      i += 3 + s;
    }
  }
  getOutputLength(e, t) {
    return e * (3 + t) / 3 | 0;
  }
  isDefaultDecode(e, t) {
    return !0;
  }
  get usesZeroToOneRange() {
    return shadow(this, "usesZeroToOneRange", !1);
  }
}
function fetchSync(e) {
  const t = new XMLHttpRequest();
  t.open("GET", e, !1);
  t.responseType = "arraybuffer";
  t.send(null);
  return t.response;
}
class IccColorSpace extends ColorSpace {
  #k;
  #C;
  static #v = !0;
  static #F = null;
  static #I = null;
  constructor(e, t, a) {
    if (!IccColorSpace.isUsable) throw new Error("No ICC color space support");
    super(t, a);
    let r;
    switch (a) {
      case 1:
        r = ya.Gray8;
        this.#C = (e, t, a) => function qcms_convert_one(e, t, a) {
          ga.qcms_convert_one(e, t, a);
        }(this.#k, 255 * e[t], a);
        break;
      case 3:
        r = ya.RGB8;
        this.#C = (e, t, a) => function qcms_convert_three(e, t, a, r, i) {
          ga.qcms_convert_three(e, t, a, r, i);
        }(this.#k, 255 * e[t], 255 * e[t + 1], 255 * e[t + 2], a);
        break;
      case 4:
        r = ya.CMYK;
        this.#C = (e, t, a) => function qcms_convert_four(e, t, a, r, i, n) {
          ga.qcms_convert_four(e, t, a, r, i, n);
        }(this.#k, 255 * e[t], 255 * e[t + 1], 255 * e[t + 2], 255 * e[t + 3], a);
        break;
      default:
        throw new Error(`Unsupported number of components: ${a}`);
    }
    this.#k = function qcms_transformer_from_memory(e, t, a) {
      const r = passArray8ToWasm0(e, ga.__wbindgen_malloc),
        i = ba;
      return ga.qcms_transformer_from_memory(r, i, t, a) >>> 0;
    }(e, r, wa.Perceptual);
    if (!this.#k) throw new Error("Failed to create ICC color space");
    IccColorSpace.#I ||= new FinalizationRegistry(e => {
      !function qcms_drop_transformer(e) {
        ga.qcms_drop_transformer(e);
      }(e);
    });
    IccColorSpace.#I.register(this, this.#k);
  }
  getRgbHex(e, t) {
    this.#C(e, t, !0);
    return QCMS._cssColor;
  }
  getRgbItem(e, t, a, r) {
    QCMS._destBuffer = a;
    QCMS._destOffset = r;
    QCMS._destLength = 3;
    this.#C(e, t, !1);
    QCMS._destBuffer = null;
  }
  getRgbBuffer(e, t, a, r, i, n, s) {
    e = e.subarray(t, t + a * this.numComps);
    if (8 !== n) {
      const t = 255 / ((1 << n) - 1);
      for (let a = 0, r = e.length; a < r; a++) e[a] *= t;
    }
    QCMS._mustAddAlpha = s && r.buffer === e.buffer;
    QCMS._destBuffer = r;
    QCMS._destOffset = i;
    QCMS._destLength = a * (3 + s);
    !function qcms_convert_array(e, t) {
      const a = passArray8ToWasm0(t, ga.__wbindgen_malloc),
        r = ba;
      ga.qcms_convert_array(e, a, r);
    }(this.#k, e);
    QCMS._mustAddAlpha = !1;
    QCMS._destBuffer = null;
  }
  getOutputLength(e, t) {
    return e / this.numComps * (3 + t) | 0;
  }
  static setOptions({
    useWasm: e,
    useWorkerFetch: t,
    wasmUrl: a
  }) {
    if (t) {
      this.#v = e;
      this.#F = a;
    } else this.#v = !1;
  }
  static get isUsable() {
    let e = !1;
    if (this.#v) if (this.#F) try {
      this._module = function initSync(e) {
        if (void 0 !== ga) return ga;
        void 0 !== e && (Object.getPrototypeOf(e) === Object.prototype ? {
          module: e
        } = e : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
        const t = __wbg_get_imports();
        e instanceof WebAssembly.Module || (e = new WebAssembly.Module(e));
        return __wbg_finalize_init(new WebAssembly.Instance(e, t), e);
      }({
        module: fetchSync(`${this.#F}qcms_bg.wasm`)
      });
      e = !!this._module;
      QCMS._memory = this._module.memory;
      QCMS._makeHexColor = Util.makeHexColor;
    } catch (e) {
      warn(`ICCBased color space: "${e}".`);
    } else warn("No ICC color space support due to missing `wasmUrl` API option");
    return shadow(this, "isUsable", e);
  }
}
class CmykICCBasedCS extends IccColorSpace {
  static #T;
  constructor() {
    super(new Uint8Array(fetchSync(`${CmykICCBasedCS.#T}CGATS001Compat-v2-micro.icc`)), "DeviceCMYK", 4);
  }
  static setOptions({
    iccUrl: e
  }) {
    this.#T = e;
  }
  static get isUsable() {
    let e = !1;
    IccColorSpace.isUsable && (this.#T ? e = !0 : warn("No CMYK ICC profile support due to missing `iccUrl` API option"));
    return shadow(this, "isUsable", e);
  }
}
class Stream extends BaseStream {
  constructor(e, t, a, r) {
    super();
    this.bytes = e instanceof Uint8Array ? e : new Uint8Array(e);
    this.start = t || 0;
    this.pos = this.start;
    this.end = t + a || this.bytes.length;
    this.dict = r;
  }
  get length() {
    return this.end - this.start;
  }
  get isEmpty() {
    return 0 === this.length;
  }
  getByte() {
    return this.pos >= this.end ? -1 : this.bytes[this.pos++];
  }
  getBytes(e) {
    const t = this.bytes,
      a = this.pos,
      r = this.end;
    if (!e) return t.subarray(a, r);
    let i = a + e;
    i > r && (i = r);
    this.pos = i;
    return t.subarray(a, i);
  }
  getByteRange(e, t) {
    e < 0 && (e = 0);
    t > this.end && (t = this.end);
    return this.bytes.subarray(e, t);
  }
  reset() {
    this.pos = this.start;
  }
  moveStart() {
    this.start = this.pos;
  }
  makeSubStream(e, t, a = null) {
    return new Stream(this.bytes.buffer, e, t, a);
  }
}
class StringStream extends Stream {
  constructor(e) {
    super(stringToBytes(e));
  }
}
class NullStream extends Stream {
  constructor() {
    super(new Uint8Array(0));
  }
}
class ChunkedStream extends Stream {
  constructor(e, t, a) {
    super(new Uint8Array(e), 0, e, null);
    this.chunkSize = t;
    this._loadedChunks = new Set();
    this.numChunks = Math.ceil(e / t);
    this.manager = a;
    this.progressiveDataLength = 0;
    this.lastSuccessfulEnsureByteChunk = -1;
  }
  getMissingChunks() {
    const e = [];
    for (let t = 0, a = this.numChunks; t < a; ++t) this._loadedChunks.has(t) || e.push(t);
    return e;
  }
  get numChunksLoaded() {
    return this._loadedChunks.size;
  }
  get isDataLoaded() {
    return this.numChunksLoaded === this.numChunks;
  }
  onReceiveData(e, t) {
    const a = this.chunkSize;
    if (e % a !== 0) throw new Error(`Bad begin offset: ${e}`);
    const r = e + t.byteLength;
    if (r % a !== 0 && r !== this.bytes.length) throw new Error(`Bad end offset: ${r}`);
    this.bytes.set(new Uint8Array(t), e);
    const i = Math.floor(e / a),
      n = Math.floor((r - 1) / a) + 1;
    for (let e = i; e < n; ++e) this._loadedChunks.add(e);
  }
  onReceiveProgressiveData(e) {
    let t = this.progressiveDataLength;
    const a = Math.floor(t / this.chunkSize);
    this.bytes.set(new Uint8Array(e), t);
    t += e.byteLength;
    this.progressiveDataLength = t;
    const r = t >= this.end ? this.numChunks : Math.floor(t / this.chunkSize);
    for (let e = a; e < r; ++e) this._loadedChunks.add(e);
  }
  ensureByte(e) {
    if (e < this.progressiveDataLength) return;
    const t = Math.floor(e / this.chunkSize);
    if (!(t > this.numChunks) && t !== this.lastSuccessfulEnsureByteChunk) {
      if (!this._loadedChunks.has(t)) throw new MissingDataException(e, e + 1);
      this.lastSuccessfulEnsureByteChunk = t;
    }
  }
  ensureRange(e, t) {
    if (e >= t) return;
    if (t <= this.progressiveDataLength) return;
    const a = Math.floor(e / this.chunkSize);
    if (a > this.numChunks) return;
    const r = Math.min(Math.floor((t - 1) / this.chunkSize) + 1, this.numChunks);
    for (let i = a; i < r; ++i) if (!this._loadedChunks.has(i)) throw new MissingDataException(e, t);
  }
  nextEmptyChunk(e) {
    const t = this.numChunks;
    for (let a = 0; a < t; ++a) {
      const r = (e + a) % t;
      if (!this._loadedChunks.has(r)) return r;
    }
    return null;
  }
  hasChunk(e) {
    return this._loadedChunks.has(e);
  }
  getByte() {
    const e = this.pos;
    if (e >= this.end) return -1;
    e >= this.progressiveDataLength && this.ensureByte(e);
    return this.bytes[this.pos++];
  }
  getBytes(e) {
    const t = this.bytes,
      a = this.pos,
      r = this.end;
    if (!e) {
      r > this.progressiveDataLength && this.ensureRange(a, r);
      return t.subarray(a, r);
    }
    let i = a + e;
    i > r && (i = r);
    i > this.progressiveDataLength && this.ensureRange(a, i);
    this.pos = i;
    return t.subarray(a, i);
  }
  getByteRange(e, t) {
    e < 0 && (e = 0);
    t > this.end && (t = this.end);
    t > this.progressiveDataLength && this.ensureRange(e, t);
    return this.bytes.subarray(e, t);
  }
  makeSubStream(e, t, a = null) {
    t ? e + t > this.progressiveDataLength && this.ensureRange(e, e + t) : e >= this.progressiveDataLength && this.ensureByte(e);
    function ChunkedStreamSubstream() {}
    ChunkedStreamSubstream.prototype = Object.create(this);
    ChunkedStreamSubstream.prototype.getMissingChunks = function () {
      const e = this.chunkSize,
        t = Math.floor(this.start / e),
        a = Math.floor((this.end - 1) / e) + 1,
        r = [];
      for (let e = t; e < a; ++e) this._loadedChunks.has(e) || r.push(e);
      return r;
    };
    Object.defineProperty(ChunkedStreamSubstream.prototype, "isDataLoaded", {
      get() {
        return this.numChunksLoaded === this.numChunks || 0 === this.getMissingChunks().length;
      },
      configurable: !0
    });
    const r = new ChunkedStreamSubstream();
    r.pos = r.start = e;
    r.end = e + t || this.end;
    r.dict = a;
    return r;
  }
  getBaseStreams() {
    return [this];
  }
}
class ChunkedStreamManager {
  constructor(e, t) {
    this.length = t.length;
    this.chunkSize = t.rangeChunkSize;
    this.stream = new ChunkedStream(this.length, this.chunkSize, this);
    this.pdfNetworkStream = e;
    this.disableAutoFetch = t.disableAutoFetch;
    this.msgHandler = t.msgHandler;
    this.currRequestId = 0;
    this._chunksNeededByRequest = new Map();
    this._requestsByChunk = new Map();
    this._promisesByRequest = new Map();
    this.progressiveDataLength = 0;
    this.aborted = !1;
    this._loadedStreamCapability = Promise.withResolvers();
  }
  sendRequest(e, t) {
    const a = this.pdfNetworkStream.getRangeReader(e, t);
    a.isStreamingSupported || (a.onProgress = this.onProgress.bind(this));
    let r = [],
      i = 0;
    return new Promise((e, t) => {
      const readChunk = ({
        value: n,
        done: s
      }) => {
        try {
          if (s) {
            const t = arrayBuffersToBytes(r);
            r = null;
            e(t);
            return;
          }
          i += n.byteLength;
          a.isStreamingSupported && this.onProgress({
            loaded: i
          });
          r.push(n);
          a.read().then(readChunk, t);
        } catch (e) {
          t(e);
        }
      };
      a.read().then(readChunk, t);
    }).then(t => {
      this.aborted || this.onReceiveData({
        chunk: t,
        begin: e
      });
    });
  }
  requestAllChunks(e = !1) {
    if (!e) {
      const e = this.stream.getMissingChunks();
      this._requestChunks(e);
    }
    return this._loadedStreamCapability.promise;
  }
  _requestChunks(e) {
    const t = this.currRequestId++,
      a = new Set();
    this._chunksNeededByRequest.set(t, a);
    for (const t of e) this.stream.hasChunk(t) || a.add(t);
    if (0 === a.size) return Promise.resolve();
    const r = Promise.withResolvers();
    this._promisesByRequest.set(t, r);
    const i = [];
    for (const e of a) {
      let a = this._requestsByChunk.get(e);
      if (!a) {
        a = [];
        this._requestsByChunk.set(e, a);
        i.push(e);
      }
      a.push(t);
    }
    if (i.length > 0) {
      const e = this.groupChunks(i);
      for (const t of e) {
        const e = t.beginChunk * this.chunkSize,
          a = Math.min(t.endChunk * this.chunkSize, this.length);
        this.sendRequest(e, a).catch(r.reject);
      }
    }
    return r.promise.catch(e => {
      if (!this.aborted) throw e;
    });
  }
  getStream() {
    return this.stream;
  }
  requestRange(e, t) {
    t = Math.min(t, this.length);
    const a = this.getBeginChunk(e),
      r = this.getEndChunk(t),
      i = [];
    for (let e = a; e < r; ++e) i.push(e);
    return this._requestChunks(i);
  }
  requestRanges(e = []) {
    const t = [];
    for (const a of e) {
      const e = this.getBeginChunk(a.begin),
        r = this.getEndChunk(a.end);
      for (let a = e; a < r; ++a) t.includes(a) || t.push(a);
    }
    t.sort((e, t) => e - t);
    return this._requestChunks(t);
  }
  groupChunks(e) {
    const t = [];
    let a = -1,
      r = -1;
    for (let i = 0, n = e.length; i < n; ++i) {
      const n = e[i];
      a < 0 && (a = n);
      if (r >= 0 && r + 1 !== n) {
        t.push({
          beginChunk: a,
          endChunk: r + 1
        });
        a = n;
      }
      i + 1 === e.length && t.push({
        beginChunk: a,
        endChunk: n + 1
      });
      r = n;
    }
    return t;
  }
  onProgress(e) {
    this.msgHandler.send("DocProgress", {
      loaded: this.stream.numChunksLoaded * this.chunkSize + e.loaded,
      total: this.length
    });
  }
  onReceiveData(e) {
    const t = e.chunk,
      a = void 0 === e.begin,
      r = a ? this.progressiveDataLength : e.begin,
      i = r + t.byteLength,
      n = Math.floor(r / this.chunkSize),
      s = i < this.length ? Math.floor(i / this.chunkSize) : Math.ceil(i / this.chunkSize);
    if (a) {
      this.stream.onReceiveProgressiveData(t);
      this.progressiveDataLength = i;
    } else this.stream.onReceiveData(r, t);
    this.stream.isDataLoaded && this._loadedStreamCapability.resolve(this.stream);
    const o = [];
    for (let e = n; e < s; ++e) {
      const t = this._requestsByChunk.get(e);
      if (t) {
        this._requestsByChunk.delete(e);
        for (const a of t) {
          const t = this._chunksNeededByRequest.get(a);
          t.has(e) && t.delete(e);
          t.size > 0 || o.push(a);
        }
      }
    }
    if (!this.disableAutoFetch && 0 === this._requestsByChunk.size) {
      let e;
      if (1 === this.stream.numChunksLoaded) {
        const t = this.stream.numChunks - 1;
        this.stream.hasChunk(t) || (e = t);
      } else e = this.stream.nextEmptyChunk(s);
      Number.isInteger(e) && this._requestChunks([e]);
    }
    for (const e of o) {
      const t = this._promisesByRequest.get(e);
      this._promisesByRequest.delete(e);
      t.resolve();
    }
    this.msgHandler.send("DocProgress", {
      loaded: this.stream.numChunksLoaded * this.chunkSize,
      total: this.length
    });
  }
  onError(e) {
    this._loadedStreamCapability.reject(e);
  }
  getBeginChunk(e) {
    return Math.floor(e / this.chunkSize);
  }
  getEndChunk(e) {
    return Math.floor((e - 1) / this.chunkSize) + 1;
  }
  abort(e) {
    this.aborted = !0;
    this.pdfNetworkStream?.cancelAllRequests(e);
    for (const t of this._promisesByRequest.values()) t.reject(e);
  }
}
function convertToRGBA(e) {
  switch (e.kind) {
    case k:
      return convertBlackAndWhiteToRGBA(e);
    case C:
      return function convertRGBToRGBA({
        src: e,
        srcPos: t = 0,
        dest: a,
        destPos: r = 0,
        width: i,
        height: n
      }) {
        let s = 0;
        const o = i * n * 3,
          c = o >> 2,
          l = new Uint32Array(e.buffer, t, c);
        if (FeatureTest.isLittleEndian) {
          for (; s < c - 2; s += 3, r += 4) {
            const e = l[s],
              t = l[s + 1],
              i = l[s + 2];
            a[r] = 4278190080 | e;
            a[r + 1] = e >>> 24 | t << 8 | 4278190080;
            a[r + 2] = t >>> 16 | i << 16 | 4278190080;
            a[r + 3] = i >>> 8 | 4278190080;
          }
          for (let i = 4 * s, n = t + o; i < n; i += 3) a[r++] = e[i] | e[i + 1] << 8 | e[i + 2] << 16 | 4278190080;
        } else {
          for (; s < c - 2; s += 3, r += 4) {
            const e = l[s],
              t = l[s + 1],
              i = l[s + 2];
            a[r] = 255 | e;
            a[r + 1] = e << 24 | t >>> 8 | 255;
            a[r + 2] = t << 16 | i >>> 16 | 255;
            a[r + 3] = i << 8 | 255;
          }
          for (let i = 4 * s, n = t + o; i < n; i += 3) a[r++] = e[i] << 24 | e[i + 1] << 16 | e[i + 2] << 8 | 255;
        }
        return {
          srcPos: t + o,
          destPos: r
        };
      }(e);
  }
  return null;
}
function convertBlackAndWhiteToRGBA({
  src: e,
  srcPos: t = 0,
  dest: a,
  width: r,
  height: i,
  nonBlackColor: n = 4294967295,
  inverseDecode: s = !1
}) {
  const o = FeatureTest.isLittleEndian ? 4278190080 : 255,
    [c, l] = s ? [n, o] : [o, n],
    h = r >> 3,
    u = 7 & r,
    d = e.length;
  a = new Uint32Array(a.buffer);
  let f = 0;
  for (let r = 0; r < i; r++) {
    for (const r = t + h; t < r; t++) {
      const r = t < d ? e[t] : 255;
      a[f++] = 128 & r ? l : c;
      a[f++] = 64 & r ? l : c;
      a[f++] = 32 & r ? l : c;
      a[f++] = 16 & r ? l : c;
      a[f++] = 8 & r ? l : c;
      a[f++] = 4 & r ? l : c;
      a[f++] = 2 & r ? l : c;
      a[f++] = 1 & r ? l : c;
    }
    if (0 === u) continue;
    const r = t < d ? e[t++] : 255;
    for (let e = 0; e < u; e++) a[f++] = r & 1 << 7 - e ? l : c;
  }
  return {
    srcPos: t,
    destPos: f
  };
}