var Mixin = _Mixin,
  ComputeLinesDiffOriginalAndModified = proto3.makeMessageType("aiserver.v1.ComputeLinesDiffOriginalAndModified", () => [{
    no: 1,
    name: "original",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 2,
    name: "modified",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]);
function roundFloat(t, e) {
  const n = Math.pow(10, e);
  return Math.round(t * n) / n;
}
var RGBA = class {
    constructor(t, e, n, r = 1) {
      this._rgbaBrand = void 0, this.r = Math.min(255, Math.max(0, t)) | 0, this.g = Math.min(255, Math.max(0, e)) | 0, this.b = Math.min(255, Math.max(0, n)) | 0, this.a = roundFloat(Math.max(Math.min(1, r), 0), 3);
    }
    static equals(t, e) {
      return t.r === e.r && t.g === e.g && t.b === e.b && t.a === e.a;
    }
  },
  HSLA = class ht {
    constructor(e, n, r, i) {
      this._hslaBrand = void 0, this.h = Math.max(Math.min(360, e), 0) | 0, this.s = roundFloat(Math.max(Math.min(1, n), 0), 3), this.l = roundFloat(Math.max(Math.min(1, r), 0), 3), this.a = roundFloat(Math.max(Math.min(1, i), 0), 3);
    }
    static equals(e, n) {
      return e.h === n.h && e.s === n.s && e.l === n.l && e.a === n.a;
    }
    static fromRGBA(e) {
      const n = e.r / 255,
        r = e.g / 255,
        i = e.b / 255,
        s = e.a,
        o = Math.max(n, r, i),
        a = Math.min(n, r, i);
      let u = 0,
        l = 0;
      const f = (a + o) / 2,
        c = o - a;
      if (c > 0) {
        switch (l = Math.min(f <= .5 ? c / (2 * f) : c / (2 - 2 * f), 1), o) {
          case n:
            u = (r - i) / c + (r < i ? 6 : 0);
            break;
          case r:
            u = (i - n) / c + 2;
            break;
          case i:
            u = (n - r) / c + 4;
            break;
        }
        u *= 60, u = Math.round(u);
      }
      return new ht(u, l, f, s);
    }
    static _hue2rgb(e, n, r) {
      return r < 0 && (r += 1), r > 1 && (r -= 1), r < 1 / 6 ? e + (n - e) * 6 * r : r < 1 / 2 ? n : r < 2 / 3 ? e + (n - e) * (2 / 3 - r) * 6 : e;
    }
    static toRGBA(e) {
      const n = e.h / 360,
        {
          s: r,
          l: i,
          a: s
        } = e;
      let o, a, u;
      if (r === 0) o = a = u = i;else {
        const l = i < .5 ? i * (1 + r) : i + r - i * r,
          f = 2 * i - l;
        o = ht._hue2rgb(f, l, n + 1 / 3), a = ht._hue2rgb(f, l, n), u = ht._hue2rgb(f, l, n - 1 / 3);
      }
      return new RGBA(Math.round(o * 255), Math.round(a * 255), Math.round(u * 255), s);
    }
  },
  HSVA = class Gt {
    constructor(e, n, r, i) {
      this._hsvaBrand = void 0, this.h = Math.max(Math.min(360, e), 0) | 0, this.s = roundFloat(Math.max(Math.min(1, n), 0), 3), this.v = roundFloat(Math.max(Math.min(1, r), 0), 3), this.a = roundFloat(Math.max(Math.min(1, i), 0), 3);
    }
    static equals(e, n) {
      return e.h === n.h && e.s === n.s && e.v === n.v && e.a === n.a;
    }
    static fromRGBA(e) {
      const n = e.r / 255,
        r = e.g / 255,
        i = e.b / 255,
        s = Math.max(n, r, i),
        o = Math.min(n, r, i),
        a = s - o,
        u = s === 0 ? 0 : a / s;
      let l;
      return a === 0 ? l = 0 : s === n ? l = ((r - i) / a % 6 + 6) % 6 : s === r ? l = (i - n) / a + 2 : l = (n - r) / a + 4, new Gt(Math.round(l * 60), u, s, e.a);
    }
    static toRGBA(e) {
      const {
          h: n,
          s: r,
          v: i,
          a: s
        } = e,
        o = i * r,
        a = o * (1 - Math.abs(n / 60 % 2 - 1)),
        u = i - o;
      let [l, f, c] = [0, 0, 0];
      return n < 60 ? (l = o, f = a) : n < 120 ? (l = a, f = o) : n < 180 ? (f = o, c = a) : n < 240 ? (f = a, c = o) : n < 300 ? (l = a, c = o) : n <= 360 && (l = o, c = a), l = Math.round((l + u) * 255), f = Math.round((f + u) * 255), c = Math.round((c + u) * 255), new RGBA(l, f, c, s);
    }
  },
  _Color = class B {
    static fromHex(e) {
      return B.Format.CSS.parseHex(e) || B.red;
    }
    static equals(e, n) {
      return !e && !n ? !0 : !e || !n ? !1 : e.equals(n);
    }
    get hsla() {
      return this._hsla ? this._hsla : HSLA.fromRGBA(this.rgba);
    }
    get hsva() {
      return this._hsva ? this._hsva : HSVA.fromRGBA(this.rgba);
    }
    constructor(e) {
      if (e) {
        if (e instanceof RGBA) this.rgba = e;else if (e instanceof HSLA) this._hsla = e, this.rgba = HSLA.toRGBA(e);else if (e instanceof HSVA) this._hsva = e, this.rgba = HSVA.toRGBA(e);else throw new Error("Invalid color ctor argument");
      } else throw new Error("Color needs a value");
    }
    equals(e) {
      return !!e && RGBA.equals(this.rgba, e.rgba) && HSLA.equals(this.hsla, e.hsla) && HSVA.equals(this.hsva, e.hsva);
    }
    getRelativeLuminance() {
      const e = B._relativeLuminanceForComponent(this.rgba.r),
        n = B._relativeLuminanceForComponent(this.rgba.g),
        r = B._relativeLuminanceForComponent(this.rgba.b),
        i = .2126 * e + .7152 * n + .0722 * r;
      return roundFloat(i, 4);
    }
    reduceRelativeLuminace(e, n) {
      let {
          r,
          g: i,
          b: s
        } = e.rgba,
        o = this.getContrastRatio(e);
      for (; o < n && (r > 0 || i > 0 || s > 0);) r -= Math.max(0, Math.ceil(r * .1)), i -= Math.max(0, Math.ceil(i * .1)), s -= Math.max(0, Math.ceil(s * .1)), o = this.getContrastRatio(new B(new RGBA(r, i, s)));
      return new B(new RGBA(r, i, s));
    }
    increaseRelativeLuminace(e, n) {
      let {
          r,
          g: i,
          b: s
        } = e.rgba,
        o = this.getContrastRatio(e);
      for (; o < n && (r < 255 || i < 255 || s < 255);) r = Math.min(255, r + Math.ceil((255 - r) * .1)), i = Math.min(255, i + Math.ceil((255 - i) * .1)), s = Math.min(255, s + Math.ceil((255 - s) * .1)), o = this.getContrastRatio(new B(new RGBA(r, i, s)));
      return new B(new RGBA(r, i, s));
    }
    static _relativeLuminanceForComponent(e) {
      const n = e / 255;
      return n <= .03928 ? n / 12.92 : Math.pow((n + .055) / 1.055, 2.4);
    }
    getContrastRatio(e) {
      const n = this.getRelativeLuminance(),
        r = e.getRelativeLuminance();
      return n > r ? (n + .05) / (r + .05) : (r + .05) / (n + .05);
    }
    isDarker() {
      return (this.rgba.r * 299 + this.rgba.g * 587 + this.rgba.b * 114) / 1e3 < 128;
    }
    isLighter() {
      return (this.rgba.r * 299 + this.rgba.g * 587 + this.rgba.b * 114) / 1e3 >= 128;
    }
    isLighterThan(e) {
      const n = this.getRelativeLuminance(),
        r = e.getRelativeLuminance();
      return n > r;
    }
    isDarkerThan(e) {
      const n = this.getRelativeLuminance(),
        r = e.getRelativeLuminance();
      return n < r;
    }
    ensureConstrast(e, n) {
      const r = this.getRelativeLuminance(),
        i = e.getRelativeLuminance();
      if (this.getContrastRatio(e) < n) {
        if (i < r) {
          const u = this.reduceRelativeLuminace(e, n),
            l = this.getContrastRatio(u);
          if (l < n) {
            const f = this.increaseRelativeLuminace(e, n),
              c = this.getContrastRatio(f);
            return l > c ? u : f;
          }
          return u;
        }
        const o = this.increaseRelativeLuminace(e, n),
          a = this.getContrastRatio(o);
        if (a < n) {
          const u = this.reduceRelativeLuminace(e, n),
            l = this.getContrastRatio(u);
          return a > l ? o : u;
        }
        return o;
      }
      return e;
    }
    lighten(e) {
      return new B(new HSLA(this.hsla.h, this.hsla.s, this.hsla.l + this.hsla.l * e, this.hsla.a));
    }
    darken(e) {
      return new B(new HSLA(this.hsla.h, this.hsla.s, this.hsla.l - this.hsla.l * e, this.hsla.a));
    }
    transparent(e) {
      const {
        r: n,
        g: r,
        b: i,
        a: s
      } = this.rgba;
      return new B(new RGBA(n, r, i, s * e));
    }
    isTransparent() {
      return this.rgba.a === 0;
    }
    isOpaque() {
      return this.rgba.a === 1;
    }
    opposite() {
      return new B(new RGBA(255 - this.rgba.r, 255 - this.rgba.g, 255 - this.rgba.b, this.rgba.a));
    }
    blend(e) {
      const n = e.rgba,
        r = this.rgba.a,
        i = n.a,
        s = r + i * (1 - r);
      if (s < 1e-6) return B.transparent;
      const o = this.rgba.r * r / s + n.r * i * (1 - r) / s,
        a = this.rgba.g * r / s + n.g * i * (1 - r) / s,
        u = this.rgba.b * r / s + n.b * i * (1 - r) / s;
      return new B(new RGBA(o, a, u, s));
    }
    makeOpaque(e) {
      if (this.isOpaque() || e.rgba.a !== 1) return this;
      const {
        r: n,
        g: r,
        b: i,
        a: s
      } = this.rgba;
      return new B(new RGBA(e.rgba.r - s * (e.rgba.r - n), e.rgba.g - s * (e.rgba.g - r), e.rgba.b - s * (e.rgba.b - i), 1));
    }
    flatten(...e) {
      const n = e.reduceRight((r, i) => B._flatten(i, r));
      return B._flatten(this, n);
    }
    static _flatten(e, n) {
      const r = 1 - e.rgba.a;
      return new B(new RGBA(r * n.rgba.r + e.rgba.a * e.rgba.r, r * n.rgba.g + e.rgba.a * e.rgba.g, r * n.rgba.b + e.rgba.a * e.rgba.b));
    }
    toString() {
      return this._toString || (this._toString = B.Format.CSS.format(this)), this._toString;
    }
    toNumber32Bit() {
      return this._toNumber32Bit || (this._toNumber32Bit = (this.rgba.r << 24 | this.rgba.g << 16 | this.rgba.b << 8 | this.rgba.a * 255 << 0) >>> 0), this._toNumber32Bit;
    }
    static getLighterColor(e, n, r) {
      if (e.isLighterThan(n)) return e;
      r = r || .5;
      const i = e.getRelativeLuminance(),
        s = n.getRelativeLuminance();
      return r = r * (s - i) / s, e.lighten(r);
    }
    static getDarkerColor(e, n, r) {
      if (e.isDarkerThan(n)) return e;
      r = r || .5;
      const i = e.getRelativeLuminance(),
        s = n.getRelativeLuminance();
      return r = r * (i - s) / i, e.darken(r);
    }
  };
_Color.white = new _Color(new RGBA(255, 255, 255, 1)), _Color.black = new _Color(new RGBA(0, 0, 0, 1)), _Color.red = new _Color(new RGBA(255, 0, 0, 1)), _Color.blue = new _Color(new RGBA(0, 0, 255, 1)), _Color.green = new _Color(new RGBA(0, 255, 0, 1)), _Color.cyan = new _Color(new RGBA(0, 255, 255, 1)), _Color.lightgrey = new _Color(new RGBA(211, 211, 211, 1)), _Color.transparent = new _Color(new RGBA(0, 0, 0, 0));
var Color = _Color;
(t => {
  let e;
  (n => {
    let r;
    (i => {
      function s(d) {
        return d.rgba.a === 1 ? `rgb(${d.rgba.r}, ${d.rgba.g}, ${d.rgba.b})` : t.Format.CSS.formatRGBA(d);
      }
      i.formatRGB = s;
      function o(d) {
        return `rgba(${d.rgba.r}, ${d.rgba.g}, ${d.rgba.b}, ${+d.rgba.a.toFixed(2)})`;
      }
      i.formatRGBA = o;
      function a(d) {
        return d.hsla.a === 1 ? `hsl(${d.hsla.h}, ${(d.hsla.s * 100).toFixed(2)}%, ${(d.hsla.l * 100).toFixed(2)}%)` : t.Format.CSS.formatHSLA(d);
      }
      i.formatHSL = a;
      function u(d) {
        return `hsla(${d.hsla.h}, ${(d.hsla.s * 100).toFixed(2)}%, ${(d.hsla.l * 100).toFixed(2)}%, ${d.hsla.a.toFixed(2)})`;
      }
      i.formatHSLA = u;
      function l(d) {
        const w = d.toString(16);
        return w.length !== 2 ? "0" + w : w;
      }
      function f(d) {
        return `#${l(d.rgba.r)}${l(d.rgba.g)}${l(d.rgba.b)}`;
      }
      i.formatHex = f;
      function c(d, w = !1) {
        return w && d.rgba.a === 1 ? t.Format.CSS.formatHex(d) : `#${l(d.rgba.r)}${l(d.rgba.g)}${l(d.rgba.b)}${l(Math.round(d.rgba.a * 255))}`;
      }
      i.formatHexA = c;
      function m(d) {
        return d.isOpaque() ? t.Format.CSS.formatHex(d) : t.Format.CSS.formatRGBA(d);
      }
      i.format = m;
      function h(d) {
        if (d === "transparent") return t.transparent;
        if (d.startsWith("#")) return p(d);
        if (d.startsWith("rgba(")) {
          const w = d.match(/rgba\((?<r>(?:\+|-)?\d+), *(?<g>(?:\+|-)?\d+), *(?<b>(?:\+|-)?\d+), *(?<a>(?:\+|-)?\d+(\.\d+)?)\)/);
          if (!w) throw new Error("Invalid color format " + d);
          const b = parseInt(w.groups?.r ?? "0"),
            N = parseInt(w.groups?.g ?? "0"),
            _ = parseInt(w.groups?.b ?? "0"),
            v = parseFloat(w.groups?.a ?? "0");
          return new t(new RGBA(b, N, _, v));
        }
        if (d.startsWith("rgb(")) {
          const w = d.match(/rgb\((?<r>(?:\+|-)?\d+), *(?<g>(?:\+|-)?\d+), *(?<b>(?:\+|-)?\d+)\)/);
          if (!w) throw new Error("Invalid color format " + d);
          const b = parseInt(w.groups?.r ?? "0"),
            N = parseInt(w.groups?.g ?? "0"),
            _ = parseInt(w.groups?.b ?? "0");
          return new t(new RGBA(b, N, _));
        }
        return g(d);
      }
      i.parse = h;
      function g(d) {
        switch (d) {
          case "aliceblue":
            return new t(new RGBA(240, 248, 255, 1));
          case "antiquewhite":
            return new t(new RGBA(250, 235, 215, 1));
          case "aqua":
            return new t(new RGBA(0, 255, 255, 1));
          case "aquamarine":
            return new t(new RGBA(127, 255, 212, 1));
          case "azure":
            return new t(new RGBA(240, 255, 255, 1));
          case "beige":
            return new t(new RGBA(245, 245, 220, 1));
          case "bisque":
            return new t(new RGBA(255, 228, 196, 1));
          case "black":
            return new t(new RGBA(0, 0, 0, 1));
          case "blanchedalmond":
            return new t(new RGBA(255, 235, 205, 1));
          case "blue":
            return new t(new RGBA(0, 0, 255, 1));
          case "blueviolet":
            return new t(new RGBA(138, 43, 226, 1));
          case "brown":
            return new t(new RGBA(165, 42, 42, 1));
          case "burlywood":
            return new t(new RGBA(222, 184, 135, 1));
          case "cadetblue":
            return new t(new RGBA(95, 158, 160, 1));
          case "chartreuse":
            return new t(new RGBA(127, 255, 0, 1));
          case "chocolate":
            return new t(new RGBA(210, 105, 30, 1));
          case "coral":
            return new t(new RGBA(255, 127, 80, 1));
          case "cornflowerblue":
            return new t(new RGBA(100, 149, 237, 1));
          case "cornsilk":
            return new t(new RGBA(255, 248, 220, 1));
          case "crimson":
            return new t(new RGBA(220, 20, 60, 1));
          case "cyan":
            return new t(new RGBA(0, 255, 255, 1));
          case "darkblue":
            return new t(new RGBA(0, 0, 139, 1));
          case "darkcyan":
            return new t(new RGBA(0, 139, 139, 1));
          case "darkgoldenrod":
            return new t(new RGBA(184, 134, 11, 1));
          case "darkgray":
            return new t(new RGBA(169, 169, 169, 1));
          case "darkgreen":
            return new t(new RGBA(0, 100, 0, 1));
          case "darkgrey":
            return new t(new RGBA(169, 169, 169, 1));
          case "darkkhaki":
            return new t(new RGBA(189, 183, 107, 1));
          case "darkmagenta":
            return new t(new RGBA(139, 0, 139, 1));
          case "darkolivegreen":
            return new t(new RGBA(85, 107, 47, 1));
          case "darkorange":
            return new t(new RGBA(255, 140, 0, 1));
          case "darkorchid":
            return new t(new RGBA(153, 50, 204, 1));
          case "darkred":
            return new t(new RGBA(139, 0, 0, 1));
          case "darksalmon":
            return new t(new RGBA(233, 150, 122, 1));
          case "darkseagreen":
            return new t(new RGBA(143, 188, 143, 1));
          case "darkslateblue":
            return new t(new RGBA(72, 61, 139, 1));
          case "darkslategray":
            return new t(new RGBA(47, 79, 79, 1));
          case "darkslategrey":
            return new t(new RGBA(47, 79, 79, 1));
          case "darkturquoise":
            return new t(new RGBA(0, 206, 209, 1));
          case "darkviolet":
            return new t(new RGBA(148, 0, 211, 1));
          case "deeppink":
            return new t(new RGBA(255, 20, 147, 1));
          case "deepskyblue":
            return new t(new RGBA(0, 191, 255, 1));
          case "dimgray":
            return new t(new RGBA(105, 105, 105, 1));
          case "dimgrey":
            return new t(new RGBA(105, 105, 105, 1));
          case "dodgerblue":
            return new t(new RGBA(30, 144, 255, 1));
          case "firebrick":
            return new t(new RGBA(178, 34, 34, 1));
          case "floralwhite":
            return new t(new RGBA(255, 250, 240, 1));
          case "forestgreen":
            return new t(new RGBA(34, 139, 34, 1));
          case "fuchsia":
            return new t(new RGBA(255, 0, 255, 1));
          case "gainsboro":
            return new t(new RGBA(220, 220, 220, 1));
          case "ghostwhite":
            return new t(new RGBA(248, 248, 255, 1));
          case "gold":
            return new t(new RGBA(255, 215, 0, 1));
          case "goldenrod":
            return new t(new RGBA(218, 165, 32, 1));
          case "gray":
            return new t(new RGBA(128, 128, 128, 1));
          case "green":
            return new t(new RGBA(0, 128, 0, 1));
          case "greenyellow":
            return new t(new RGBA(173, 255, 47, 1));
          case "grey":
            return new t(new RGBA(128, 128, 128, 1));
          case "honeydew":
            return new t(new RGBA(240, 255, 240, 1));
          case "hotpink":
            return new t(new RGBA(255, 105, 180, 1));
          case "indianred":
            return new t(new RGBA(205, 92, 92, 1));
          case "indigo":
            return new t(new RGBA(75, 0, 130, 1));
          case "ivory":
            return new t(new RGBA(255, 255, 240, 1));
          case "khaki":
            return new t(new RGBA(240, 230, 140, 1));
          case "lavender":
            return new t(new RGBA(230, 230, 250, 1));
          case "lavenderblush":
            return new t(new RGBA(255, 240, 245, 1));
          case "lawngreen":
            return new t(new RGBA(124, 252, 0, 1));
          case "lemonchiffon":
            return new t(new RGBA(255, 250, 205, 1));
          case "lightblue":
            return new t(new RGBA(173, 216, 230, 1));
          case "lightcoral":
            return new t(new RGBA(240, 128, 128, 1));
          case "lightcyan":
            return new t(new RGBA(224, 255, 255, 1));
          case "lightgoldenrodyellow":
            return new t(new RGBA(250, 250, 210, 1));
          case "lightgray":
            return new t(new RGBA(211, 211, 211, 1));
          case "lightgreen":
            return new t(new RGBA(144, 238, 144, 1));
          case "lightgrey":
            return new t(new RGBA(211, 211, 211, 1));
          case "lightpink":
            return new t(new RGBA(255, 182, 193, 1));
          case "lightsalmon":
            return new t(new RGBA(255, 160, 122, 1));
          case "lightseagreen":
            return new t(new RGBA(32, 178, 170, 1));
          case "lightskyblue":
            return new t(new RGBA(135, 206, 250, 1));
          case "lightslategray":
            return new t(new RGBA(119, 136, 153, 1));
          case "lightslategrey":
            return new t(new RGBA(119, 136, 153, 1));
          case "lightsteelblue":
            return new t(new RGBA(176, 196, 222, 1));
          case "lightyellow":
            return new t(new RGBA(255, 255, 224, 1));
          case "lime":
            return new t(new RGBA(0, 255, 0, 1));
          case "limegreen":
            return new t(new RGBA(50, 205, 50, 1));
          case "linen":
            return new t(new RGBA(250, 240, 230, 1));
          case "magenta":
            return new t(new RGBA(255, 0, 255, 1));
          case "maroon":
            return new t(new RGBA(128, 0, 0, 1));
          case "mediumaquamarine":
            return new t(new RGBA(102, 205, 170, 1));
          case "mediumblue":
            return new t(new RGBA(0, 0, 205, 1));
          case "mediumorchid":
            return new t(new RGBA(186, 85, 211, 1));
          case "mediumpurple":
            return new t(new RGBA(147, 112, 219, 1));
          case "mediumseagreen":
            return new t(new RGBA(60, 179, 113, 1));
          case "mediumslateblue":
            return new t(new RGBA(123, 104, 238, 1));
          case "mediumspringgreen":
            return new t(new RGBA(0, 250, 154, 1));
          case "mediumturquoise":
            return new t(new RGBA(72, 209, 204, 1));
          case "mediumvioletred":
            return new t(new RGBA(199, 21, 133, 1));
          case "midnightblue":
            return new t(new RGBA(25, 25, 112, 1));
          case "mintcream":
            return new t(new RGBA(245, 255, 250, 1));
          case "mistyrose":
            return new t(new RGBA(255, 228, 225, 1));
          case "moccasin":
            return new t(new RGBA(255, 228, 181, 1));
          case "navajowhite":
            return new t(new RGBA(255, 222, 173, 1));
          case "navy":
            return new t(new RGBA(0, 0, 128, 1));
          case "oldlace":
            return new t(new RGBA(253, 245, 230, 1));
          case "olive":
            return new t(new RGBA(128, 128, 0, 1));
          case "olivedrab":
            return new t(new RGBA(107, 142, 35, 1));
          case "orange":
            return new t(new RGBA(255, 165, 0, 1));
          case "orangered":
            return new t(new RGBA(255, 69, 0, 1));
          case "orchid":
            return new t(new RGBA(218, 112, 214, 1));
          case "palegoldenrod":
            return new t(new RGBA(238, 232, 170, 1));
          case "palegreen":
            return new t(new RGBA(152, 251, 152, 1));
          case "paleturquoise":
            return new t(new RGBA(175, 238, 238, 1));
          case "palevioletred":
            return new t(new RGBA(219, 112, 147, 1));
          case "papayawhip":
            return new t(new RGBA(255, 239, 213, 1));
          case "peachpuff":
            return new t(new RGBA(255, 218, 185, 1));
          case "peru":
            return new t(new RGBA(205, 133, 63, 1));
          case "pink":
            return new t(new RGBA(255, 192, 203, 1));
          case "plum":
            return new t(new RGBA(221, 160, 221, 1));
          case "powderblue":
            return new t(new RGBA(176, 224, 230, 1));
          case "purple":
            return new t(new RGBA(128, 0, 128, 1));
          case "rebeccapurple":
            return new t(new RGBA(102, 51, 153, 1));
          case "red":
            return new t(new RGBA(255, 0, 0, 1));
          case "rosybrown":
            return new t(new RGBA(188, 143, 143, 1));
          case "royalblue":
            return new t(new RGBA(65, 105, 225, 1));
          case "saddlebrown":
            return new t(new RGBA(139, 69, 19, 1));
          case "salmon":
            return new t(new RGBA(250, 128, 114, 1));
          case "sandybrown":
            return new t(new RGBA(244, 164, 96, 1));
          case "seagreen":
            return new t(new RGBA(46, 139, 87, 1));
          case "seashell":
            return new t(new RGBA(255, 245, 238, 1));
          case "sienna":
            return new t(new RGBA(160, 82, 45, 1));
          case "silver":
            return new t(new RGBA(192, 192, 192, 1));
          case "skyblue":
            return new t(new RGBA(135, 206, 235, 1));
          case "slateblue":
            return new t(new RGBA(106, 90, 205, 1));
          case "slategray":
            return new t(new RGBA(112, 128, 144, 1));
          case "slategrey":
            return new t(new RGBA(112, 128, 144, 1));
          case "snow":
            return new t(new RGBA(255, 250, 250, 1));
          case "springgreen":
            return new t(new RGBA(0, 255, 127, 1));
          case "steelblue":
            return new t(new RGBA(70, 130, 180, 1));
          case "tan":
            return new t(new RGBA(210, 180, 140, 1));
          case "teal":
            return new t(new RGBA(0, 128, 128, 1));
          case "thistle":
            return new t(new RGBA(216, 191, 216, 1));
          case "tomato":
            return new t(new RGBA(255, 99, 71, 1));
          case "turquoise":
            return new t(new RGBA(64, 224, 208, 1));
          case "violet":
            return new t(new RGBA(238, 130, 238, 1));
          case "wheat":
            return new t(new RGBA(245, 222, 179, 1));
          case "white":
            return new t(new RGBA(255, 255, 255, 1));
          case "whitesmoke":
            return new t(new RGBA(245, 245, 245, 1));
          case "yellow":
            return new t(new RGBA(255, 255, 0, 1));
          case "yellowgreen":
            return new t(new RGBA(154, 205, 50, 1));
          default:
            return null;
        }
      }
      function p(d) {
        const w = d.length;
        if (w === 0 || d.charCodeAt(0) !== 35) return null;
        if (w === 7) {
          const b = 16 * E(d.charCodeAt(1)) + E(d.charCodeAt(2)),
            N = 16 * E(d.charCodeAt(3)) + E(d.charCodeAt(4)),
            _ = 16 * E(d.charCodeAt(5)) + E(d.charCodeAt(6));
          return new t(new RGBA(b, N, _, 1));
        }
        if (w === 9) {
          const b = 16 * E(d.charCodeAt(1)) + E(d.charCodeAt(2)),
            N = 16 * E(d.charCodeAt(3)) + E(d.charCodeAt(4)),
            _ = 16 * E(d.charCodeAt(5)) + E(d.charCodeAt(6)),
            v = 16 * E(d.charCodeAt(7)) + E(d.charCodeAt(8));
          return new t(new RGBA(b, N, _, v / 255));
        }
        if (w === 4) {
          const b = E(d.charCodeAt(1)),
            N = E(d.charCodeAt(2)),
            _ = E(d.charCodeAt(3));
          return new t(new RGBA(16 * b + b, 16 * N + N, 16 * _ + _));
        }
        if (w === 5) {
          const b = E(d.charCodeAt(1)),
            N = E(d.charCodeAt(2)),
            _ = E(d.charCodeAt(3)),
            v = E(d.charCodeAt(4));
          return new t(new RGBA(16 * b + b, 16 * N + N, 16 * _ + _, (16 * v + v) / 255));
        }
        return null;
      }
      i.parseHex = p;
      function E(d) {
        switch (d) {
          case 48:
            return 0;
          case 49:
            return 1;
          case 50:
            return 2;
          case 51:
            return 3;
          case 52:
            return 4;
          case 53:
            return 5;
          case 54:
            return 6;
          case 55:
            return 7;
          case 56:
            return 8;
          case 57:
            return 9;
          case 97:
            return 10;
          case 65:
            return 10;
          case 98:
            return 11;
          case 66:
            return 11;
          case 99:
            return 12;
          case 67:
            return 12;
          case 100:
            return 13;
          case 68:
            return 13;
          case 101:
            return 14;
          case 69:
            return 14;
          case 102:
            return 15;
          case 70:
            return 15;
        }
        return 0;
      }
    })(r = n.CSS || (n.CSS = {}));
  })(e = t.Format || (t.Format = {}));
})(Color || (Color = {}));
function _parseCaptureGroups(t) {
  const e = [];
  for (const n of t) {
    const r = Number(n);
    (r || r === 0 && n.replace(/\s/g, "") !== "") && e.push(r);
  }
  return e;
}
function _toIColor(t, e, n, r) {
  return {
    red: t / 255,
    blue: n / 255,
    green: e / 255,
    alpha: r
  };
}
function _findRange(t, e) {
  const n = e.index,
    r = e[0].length;
  if (n === void 0) return;
  const i = t.positionAt(n);
  return {
    startLineNumber: i.lineNumber,
    startColumn: i.column,
    endLineNumber: i.lineNumber,
    endColumn: i.column + r
  };
}
function _findHexColorInformation(t, e) {
  if (!t) return;
  const n = Color.Format.CSS.parseHex(e);
  if (n) return {
    range: t,
    color: _toIColor(n.rgba.r, n.rgba.g, n.rgba.b, n.rgba.a)
  };
}
function _findRGBColorInformation(t, e, n) {
  if (!t || e.length !== 1) return;
  const i = e[0].values(),
    s = _parseCaptureGroups(i);
  return {
    range: t,
    color: _toIColor(s[0], s[1], s[2], n ? s[3] : 1)
  };
}
function _findHSLColorInformation(t, e, n) {
  if (!t || e.length !== 1) return;
  const i = e[0].values(),
    s = _parseCaptureGroups(i),
    o = new Color(new HSLA(s[0], s[1] / 100, s[2] / 100, n ? s[3] : 1));
  return {
    range: t,
    color: _toIColor(o.rgba.r, o.rgba.g, o.rgba.b, o.rgba.a)
  };
}
function _findMatches(t, e) {
  return typeof t == "string" ? [...t.matchAll(e)] : t.findMatches(e);
}
function computeColors(t) {
  const e = [],
    r = _findMatches(t, /\b(rgb|rgba|hsl|hsla)(\([0-9\s,.\%]*\))|\s+(#)([A-Fa-f0-9]{6})\b|\s+(#)([A-Fa-f0-9]{8})\b|^(#)([A-Fa-f0-9]{6})\b|^(#)([A-Fa-f0-9]{8})\b/gm);
  if (r.length > 0) for (const i of r) {
    const s = i.filter(l => l !== void 0),
      o = s[1],
      a = s[2];
    if (!a) continue;
    let u;
    if (o === "rgb") {
      const l = /^\(\s*(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9][0-9]|[0-9])\s*,\s*(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9][0-9]|[0-9])\s*,\s*(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9][0-9]|[0-9])\s*\)$/gm;
      u = _findRGBColorInformation(_findRange(t, i), _findMatches(a, l), !1);
    } else if (o === "rgba") {
      const l = /^\(\s*(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9][0-9]|[0-9])\s*,\s*(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9][0-9]|[0-9])\s*,\s*(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9][0-9]|[0-9])\s*,\s*(0[.][0-9]+|[.][0-9]+|[01][.]|[01])\s*\)$/gm;
      u = _findRGBColorInformation(_findRange(t, i), _findMatches(a, l), !0);
    } else if (o === "hsl") {
      const l = /^\(\s*(36[0]|3[0-5][0-9]|[12][0-9][0-9]|[1-9]?[0-9])\s*,\s*(100|\d{1,2}[.]\d*|\d{1,2})%\s*,\s*(100|\d{1,2}[.]\d*|\d{1,2})%\s*\)$/gm;
      u = _findHSLColorInformation(_findRange(t, i), _findMatches(a, l), !1);
    } else if (o === "hsla") {
      const l = /^\(\s*(36[0]|3[0-5][0-9]|[12][0-9][0-9]|[1-9]?[0-9])\s*,\s*(100|\d{1,2}[.]\d*|\d{1,2})%\s*,\s*(100|\d{1,2}[.]\d*|\d{1,2})%\s*,\s*(0[.][0-9]+|[.][0-9]+|[01][.]|[01])\s*\)$/gm;
      u = _findHSLColorInformation(_findRange(t, i), _findMatches(a, l), !0);
    } else o === "#" && (u = _findHexColorInformation(_findRange(t, i), o + a));
    u && e.push(u);
  }
  return e;
}
function computeDefaultDocumentColors(t) {
  return !t || typeof t.getValue != "function" || typeof t.positionAt != "function" ? [] : computeColors(t);
}
var trimDashesRegex = /^-+|-+$/g,
  CHUNK_SIZE = 100,
  MAX_SECTION_LINES = 5;
function findSectionHeaders(t, e) {
  let n = [];
  if (e.findRegionSectionHeaders && e.foldingRules?.markers) {
    const r = collectRegionHeaders(t, e);
    n = n.concat(r);
  }
  if (e.findMarkSectionHeaders) {
    const r = collectMarkHeaders(t, e);
    n = n.concat(r);
  }
  return n;
}
function collectRegionHeaders(t, e) {
  const n = [],
    r = t.getLineCount();
  for (let i = 1; i <= r; i++) {
    const s = t.getLineContent(i),
      o = s.match(e.foldingRules.markers.start);
    if (o) {
      const a = {
        startLineNumber: i,
        startColumn: o[0].length + 1,
        endLineNumber: i,
        endColumn: s.length + 1
      };
      if (a.endColumn > a.startColumn) {
        const u = {
          range: a,
          ...getHeaderText(s.substring(o[0].length)),
          shouldBeInComments: !1
        };
        (u.text || u.hasSeparatorLine) && n.push(u);
      }
    }
  }
  return n;
}
function collectMarkHeaders(t, e) {
  const n = [],
    r = t.getLineCount(),
    i = isMultilineRegexSource(e.markSectionHeaderRegex),
    s = new RegExp(e.markSectionHeaderRegex, `gdm${i ? "s" : ""}`);
  for (let o = 1; o <= r; o += CHUNK_SIZE - MAX_SECTION_LINES) {
    const a = Math.min(o + CHUNK_SIZE - 1, r),
      u = [];
    for (let c = o; c <= a; c++) u.push(t.getLineContent(c));
    const l = u.join(`
`);
    s.lastIndex = 0;
    let f;
    for (; (f = s.exec(l)) !== null;) {
      const c = l.substring(0, f.index),
        m = (c.match(/\n/g) || []).length,
        h = o + m,
        g = f[0].split(`
`),
        p = g.length,
        E = h + p - 1,
        d = c.lastIndexOf(`
`) + 1,
        w = f.index - d + 1,
        b = g[g.length - 1],
        N = p === 1 ? w + f[0].length : b.length + 1,
        _ = {
          startLineNumber: h,
          startColumn: w,
          endLineNumber: E,
          endColumn: N
        },
        v = (f.groups ?? {}).label ?? "",
        S = ((f.groups ?? {}).separator ?? "") !== "",
        L = {
          range: _,
          text: v,
          hasSeparatorLine: S,
          shouldBeInComments: !0
        };
      (L.text || L.hasSeparatorLine) && (n.length === 0 || n[n.length - 1].range.endLineNumber < L.range.startLineNumber) && n.push(L), s.lastIndex = f.index + f[0].length;
    }
  }
  return n;
}
function getHeaderText(t) {
  t = t.trim();
  const e = t.startsWith("-");
  return t = t.replace(trimDashesRegex, ""), {
    text: t,
    hasSeparatorLine: e
  };
}
var safeProcess,
  vscodeGlobal = globalThis.vscode;
if (typeof vscodeGlobal < "u" && typeof vscodeGlobal.process < "u") {
  const t = vscodeGlobal.process;
  safeProcess = {
    get platform() {
      return t.platform;
    },
    get arch() {
      return t.arch;
    },
    get env() {
      return t.env;
    },
    cwd() {
      return t.cwd();
    }
  };
} else typeof process < "u" && typeof process?.versions?.node == "string" ? safeProcess = {
  get platform() {
    return process.platform;
  },
  get arch() {
    return process.arch;
  },
  get env() {
    return process.env;
  },
  cwd() {
    return process.env.VSCODE_CWD || process.cwd();
  }
} : safeProcess = {
  get platform() {
    return isWindows ? "win32" : isMacintosh ? "darwin" : "linux";
  },
  get arch() {},
  get env() {
    return {};
  },
  cwd() {
    return "/";
  }
};
var cwd = safeProcess.cwd,
  env = safeProcess.env,
  platform = safeProcess.platform,
  arch2 = safeProcess.arch,
  CHAR_UPPERCASE_A = 65,
  CHAR_LOWERCASE_A = 97,
  CHAR_UPPERCASE_Z = 90,
  CHAR_LOWERCASE_Z = 122,
  CHAR_DOT = 46,
  CHAR_FORWARD_SLASH = 47,
  CHAR_BACKWARD_SLASH = 92,
  CHAR_COLON = 58,
  CHAR_QUESTION_MARK = 63,
  ErrorInvalidArgType = class extends Error {
    constructor(t, e, n) {
      let r;
      typeof e == "string" && e.indexOf("not ") === 0 ? (r = "must not be", e = e.replace(/^not /, "")) : r = "must be";
      const i = t.indexOf(".") !== -1 ? "property" : "argument";
      let s = `The "${t}" ${i} ${r} of type ${e}`;
      s += `. Received type ${typeof n}`, super(s), this.code = "ERR_INVALID_ARG_TYPE";
    }
  };
function validateObject(t, e) {
  if (t === null || typeof t != "object") throw new ErrorInvalidArgType(e, "Object", t);
}
function validateString(t, e) {
  if (typeof t != "string") throw new ErrorInvalidArgType(e, "string", t);
}
var platformIsWin32 = platform === "win32";
function isPathSeparator(t) {
  return t === CHAR_FORWARD_SLASH || t === CHAR_BACKWARD_SLASH;
}
function isPosixPathSeparator(t) {
  return t === CHAR_FORWARD_SLASH;
}
function isWindowsDeviceRoot(t) {
  return t >= CHAR_UPPERCASE_A && t <= CHAR_UPPERCASE_Z || t >= CHAR_LOWERCASE_A && t <= CHAR_LOWERCASE_Z;
}
function normalizeString(t, e, n, r) {
  let i = "",
    s = 0,
    o = -1,
    a = 0,
    u = 0;
  for (let l = 0; l <= t.length; ++l) {
    if (l < t.length) u = t.charCodeAt(l);else {
      if (r(u)) break;
      u = CHAR_FORWARD_SLASH;
    }
    if (r(u)) {
      if (!(o === l - 1 || a === 1)) if (a === 2) {
        if (i.length < 2 || s !== 2 || i.charCodeAt(i.length - 1) !== CHAR_DOT || i.charCodeAt(i.length - 2) !== CHAR_DOT) {
          if (i.length > 2) {
            const f = i.lastIndexOf(n);
            f === -1 ? (i = "", s = 0) : (i = i.slice(0, f), s = i.length - 1 - i.lastIndexOf(n)), o = l, a = 0;
            continue;
          } else if (i.length !== 0) {
            i = "", s = 0, o = l, a = 0;
            continue;
          }
        }
        e && (i += i.length > 0 ? `${n}..` : "..", s = 2);
      } else i.length > 0 ? i += `${n}${t.slice(o + 1, l)}` : i = t.slice(o + 1, l), s = l - o - 1;
      o = l, a = 0;
    } else u === CHAR_DOT && a !== -1 ? ++a : a = -1;
  }
  return i;
}
function formatExt(t) {
  return t ? `${t[0] === "." ? "" : "."}${t}` : "";
}
function _format(t, e) {
  validateObject(e, "pathObject");
  const n = e.dir || e.root,
    r = e.base || `${e.name || ""}${formatExt(e.ext)}`;
  return n ? n === e.root ? `${n}${r}` : `${n}${t}${r}` : r;
}