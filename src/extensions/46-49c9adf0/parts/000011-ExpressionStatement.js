e.d(i, {
      distance: () => E,
      image: () => xt,
      palette: () => j,
      utils: () => Y
    });
    var s = Object.defineProperty,
      r = (t, i) => {
        for (var e in i) s(t, e, {
          get: i[e],
          enumerable: !0
        });
      },
      a = (t, i, e) => (((t, i, e) => {
        i in t ? s(t, i, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: e
        }) : t[i] = e;
      })(t, "symbol" != typeof i ? i + "" : i, e), e);
    r({}, {
      bt709: () => n
    });
    var n = {};
    r(n, {
      Y: () => h,
      x: () => o,
      y: () => l
    });
    var h = (t => (t[t.RED = .2126] = "RED", t[t.GREEN = .7152] = "GREEN", t[t.BLUE = .0722] = "BLUE", t[t.WHITE = 1] = "WHITE", t))(h || {}),
      o = (t => (t[t.RED = .64] = "RED", t[t.GREEN = .3] = "GREEN", t[t.BLUE = .15] = "BLUE", t[t.WHITE = .3127] = "WHITE", t))(o || {}),
      l = (t => (t[t.RED = .33] = "RED", t[t.GREEN = .6] = "GREEN", t[t.BLUE = .06] = "BLUE", t[t.WHITE = .329] = "WHITE", t))(l || {});
    function m(t) {
      return t > .04045 ? ((t + .055) / 1.055) ** 2.4 : t / 12.92;
    }
    function u(t, i, e) {
      return {
        x: .4124 * (t = m(t / 255)) + .3576 * (i = m(i / 255)) + .1805 * (e = m(e / 255)),
        y: .2126 * t + .7152 * i + .0722 * e,
        z: .0193 * t + .1192 * i + .9505 * e
      };
    }
    r({}, {
      lab2rgb: () => v,
      lab2xyz: () => B,
      rgb2hsl: () => w,
      rgb2lab: () => S,
      rgb2xyz: () => u,
      xyz2lab: () => y,
      xyz2rgb: () => z
    });
    var c = {};
    function _(t) {
      return t * (Math.PI / 180);
    }
    function d(t, i, e) {
      let s = t;
      return s < i && (s = i), s < e && (s = e), s;
    }
    function f(t, i, e) {
      let s = t;
      return s > i && (s = i), s > e && (s = e), s;
    }
    function p(t, i, e) {
      return t > e && (t = e), t < i && (t = i), 0 | t;
    }
    function g(t) {
      return (t = Math.round(t)) > 255 ? t = 255 : t < 0 && (t = 0), t;
    }
    function b(t) {
      return t > 255 ? t = 255 : t < 0 && (t = 0), t;
    }
    function M(t, i) {
      const e = typeof t[0];
      let s;
      if ("number" === e || "string" === e) {
        const e = Object.create(null);
        for (let i = 0, s = t.length; i < s; i++) {
          const s = t[i];
          e[s] || 0 === e[s] || (e[s] = i);
        }
        s = t.sort((t, s) => i(t, s) || e[t] - e[s]);
      } else {
        const e = t.slice(0);
        s = t.sort((t, s) => i(t, s) || e.indexOf(t) - e.indexOf(s));
      }
      return s;
    }
    function w(t, i, e) {
      const s = f(t, i, e),
        r = d(t, i, e),
        a = r - s,
        n = (s + r) / 510;
      let h = 0;
      n > 0 && n < 1 && (h = a / (n < .5 ? r + s : 510 - r - s));
      let o = 0;
      return a > 0 && (o = r === t ? (i - e) / a : r === i ? 2 + (e - t) / a : 4 + (t - i) / a, o *= 60, o < 0 && (o += 360)), {
        h: o,
        s: h,
        l: n
      };
    }
    r(c, {
      degrees2radians: () => _,
      inRange0to255: () => b,
      inRange0to255Rounded: () => g,
      intInRange: () => p,
      max3: () => d,
      min3: () => f,
      stableSort: () => M
    });
    function x(t) {
      return t > .008856 ? t ** (1 / 3) : 7.787 * t + 16 / 116;
    }
    function y(t, i, e) {
      if (t = x(t / .95047), i = x(i / 1), e = x(e / 1.08883), 116 * i - 16 < 0) throw new Error("xxx");
      return {
        L: Math.max(0, 116 * i - 16),
        a: 500 * (t - i),
        b: 200 * (i - e)
      };
    }
    function S(t, i, e) {
      const s = u(t, i, e);
      return y(s.x, s.y, s.z);
    }
    function k(t) {
      return t > .206893034 ? t ** 3 : (t - 16 / 116) / 7.787;
    }
    function B(t, i, e) {
      const s = (t + 16) / 116,
        r = s - e / 200;
      return {
        x: .95047 * k(i / 500 + s),
        y: 1 * k(s),
        z: 1.08883 * k(r)
      };
    }
    function A(t) {
      return t > .0031308 ? 1.055 * t ** (1 / 2.4) - .055 : 12.92 * t;
    }
    function z(t, i, e) {
      const s = A(3.2406 * t + -1.5372 * i + -.4986 * e),
        r = A(-.9689 * t + 1.8758 * i + .0415 * e),
        a = A(.0557 * t + -.204 * i + 1.057 * e);
      return {
        r: g(255 * s),
        g: g(255 * r),
        b: g(255 * a)
      };
    }
    function v(t, i, e) {
      const s = B(t, i, e);
      return z(s.x, s.y, s.z);
    }
    var E = {};
    r(E, {
      AbstractDistanceCalculator: () => I,
      AbstractEuclidean: () => F,
      AbstractManhattan: () => L,
      CIE94GraphicArts: () => P,
      CIE94Textiles: () => R,
      CIEDE2000: () => D,
      CMetric: () => T,
      Euclidean: () => U,
      EuclideanBT709: () => q,
      EuclideanBT709NoAlpha: () => N,
      Manhattan: () => O,
      ManhattanBT709: () => H,
      ManhattanNommyde: () => W,
      PNGQuant: () => Q
    });
    var I = class {
        constructor() {
          a(this, "_maxDistance"), a(this, "_whitePoint"), this._setDefaults(), this.setWhitePoint(255, 255, 255, 255);
        }
        setWhitePoint(t, i, e, s) {
          this._whitePoint = {
            r: t > 0 ? 255 / t : 0,
            g: i > 0 ? 255 / i : 0,
            b: e > 0 ? 255 / e : 0,
            a: s > 0 ? 255 / s : 0
          }, this._maxDistance = this.calculateRaw(t, i, e, s, 0, 0, 0, 0);
        }
        calculateNormalized(t, i) {
          return this.calculateRaw(t.r, t.g, t.b, t.a, i.r, i.g, i.b, i.a) / this._maxDistance;
        }
      },
      G = class extends I {
        calculateRaw(t, i, e, s, r, a, n, h) {
          const o = S(b(t * this._whitePoint.r), b(i * this._whitePoint.g), b(e * this._whitePoint.b)),
            l = S(b(r * this._whitePoint.r), b(a * this._whitePoint.g), b(n * this._whitePoint.b)),
            m = o.L - l.L,
            u = o.a - l.a,
            c = o.b - l.b,
            _ = Math.sqrt(o.a * o.a + o.b * o.b),
            d = _ - Math.sqrt(l.a * l.a + l.b * l.b);
          let f = u * u + c * c - d * d;
          f = f < 0 ? 0 : Math.sqrt(f);
          const p = (h - s) * this._whitePoint.a * this._kA;
          return Math.sqrt((m / this._Kl) ** 2 + (d / (1 + this._K1 * _)) ** 2 + (f / (1 + this._K2 * _)) ** 2 + p ** 2);
        }
      },
      R = class extends G {
        _setDefaults() {
          this._Kl = 2, this._K1 = .048, this._K2 = .014, this._kA = 12.5 / 255;
        }
      },
      P = class extends G {
        _setDefaults() {
          this._Kl = 1, this._K1 = .045, this._K2 = .015, this._kA = 25 / 255;
        }
      },
      C = class extends I {
        _setDefaults() {}
        static _calculatehp(t, i) {
          const e = Math.atan2(t, i);
          return e >= 0 ? e : e + C._deg360InRad;
        }
        static _calculateRT(t, i) {
          const e = i ** 7,
            s = 2 * Math.sqrt(e / (e + C._pow25to7)),
            r = C._deg30InRad * Math.exp(-(((t - C._deg275InRad) / C._deg25InRad) ** 2));
          return -Math.sin(2 * r) * s;
        }
        static _calculateT(t) {
          return 1 - .17 * Math.cos(t - C._deg30InRad) + .24 * Math.cos(2 * t) + .32 * Math.cos(3 * t + C._deg6InRad) - .2 * Math.cos(4 * t - C._deg63InRad);
        }
        static _calculate_ahp(t, i, e, s) {
          const r = e + s;
          return 0 === t ? r : i <= C._deg180InRad ? r / 2 : r < C._deg360InRad ? (r + C._deg360InRad) / 2 : (r - C._deg360InRad) / 2;
        }
        static _calculate_dHp(t, i, e, s) {
          let r;
          return r = 0 === t ? 0 : i <= C._deg180InRad ? e - s : e <= s ? e - s + C._deg360InRad : e - s - C._deg360InRad, 2 * Math.sqrt(t) * Math.sin(r / 2);
        }
        calculateRaw(t, i, e, s, r, a, n, h) {
          const o = S(b(t * this._whitePoint.r), b(i * this._whitePoint.g), b(e * this._whitePoint.b)),
            l = S(b(r * this._whitePoint.r), b(a * this._whitePoint.g), b(n * this._whitePoint.b)),
            m = (h - s) * this._whitePoint.a * C._kA,
            u = this.calculateRawInLab(o, l);
          return Math.sqrt(u + m * m);
        }
        calculateRawInLab(t, i) {
          const e = t.L,
            s = t.a,
            r = t.b,
            a = i.L,
            n = i.a,
            h = i.b,
            o = ((Math.sqrt(s * s + r * r) + Math.sqrt(n * n + h * h)) / 2) ** 7,
            l = .5 * (1 - Math.sqrt(o / (o + C._pow25to7))),
            m = (1 + l) * s,
            u = (1 + l) * n,
            c = Math.sqrt(m * m + r * r),
            _ = Math.sqrt(u * u + h * h),
            d = c * _,
            f = C._calculatehp(r, m),
            p = C._calculatehp(h, u),
            g = Math.abs(f - p),
            b = a - e,
            M = _ - c,
            w = C._calculate_dHp(d, g, p, f),
            x = C._calculate_ahp(d, g, f, p),
            y = (c + _) / 2,
            S = ((e + a) / 2 - 50) ** 2,
            k = M / (1 + .045 * y),
            B = w / (1 + .015 * C._calculateT(x) * y);
          return (b / (1 + .015 * S / Math.sqrt(20 + S))) ** 2 + k ** 2 + B ** 2 + C._calculateRT(x, y) * k * B;
        }
      },
      D = C;
    a(D, "_kA", 25 / 255), a(D, "_pow25to7", 25 ** 7), a(D, "_deg360InRad", _(360)), a(D, "_deg180InRad", _(180)), a(D, "_deg30InRad", _(30)), a(D, "_deg6InRad", _(6)), a(D, "_deg63InRad", _(63)), a(D, "_deg275InRad", _(275)), a(D, "_deg25InRad", _(25));
    var T = class extends I {
        calculateRaw(t, i, e, s, r, a, n, h) {
          const o = (t + r) / 2 * this._whitePoint.r,
            l = (t - r) * this._whitePoint.r,
            m = (i - a) * this._whitePoint.g,
            u = (e - n) * this._whitePoint.b,
            c = ((512 + o) * l * l >> 8) + 4 * m * m + ((767 - o) * u * u >> 8),
            _ = (h - s) * this._whitePoint.a;
          return Math.sqrt(c + _ * _);
        }
        _setDefaults() {}
      },
      F = class extends I {
        calculateRaw(t, i, e, s, r, a, n, h) {
          const o = r - t,
            l = a - i,
            m = n - e,
            u = h - s;
          return Math.sqrt(this._kR * o * o + this._kG * l * l + this._kB * m * m + this._kA * u * u);
        }
      },
      U = class extends F {
        _setDefaults() {
          this._kR = 1, this._kG = 1, this._kB = 1, this._kA = 1;
        }
      },
      q = class extends F {
        _setDefaults() {
          this._kR = .2126, this._kG = .7152, this._kB = .0722, this._kA = 1;
        }
      },
      N = class extends F {
        _setDefaults() {
          this._kR = .2126, this._kG = .7152, this._kB = .0722, this._kA = 0;
        }
      },
      L = class extends I {
        calculateRaw(t, i, e, s, r, a, n, h) {
          let o = r - t,
            l = a - i,
            m = n - e,
            u = h - s;
          return o < 0 && (o = 0 - o), l < 0 && (l = 0 - l), m < 0 && (m = 0 - m), u < 0 && (u = 0 - u), this._kR * o + this._kG * l + this._kB * m + this._kA * u;
        }
      },
      O = class extends L {
        _setDefaults() {
          this._kR = 1, this._kG = 1, this._kB = 1, this._kA = 1;
        }
      },
      W = class extends L {
        _setDefaults() {
          this._kR = .4984, this._kG = .8625, this._kB = .2979, this._kA = 1;
        }
      },
      H = class extends L {
        _setDefaults() {
          this._kR = .2126, this._kG = .7152, this._kB = .0722, this._kA = 1;
        }
      },
      Q = class extends I {
        calculateRaw(t, i, e, s, r, a, n, h) {
          const o = (h - s) * this._whitePoint.a;
          return this._colordifferenceCh(t * this._whitePoint.r, r * this._whitePoint.r, o) + this._colordifferenceCh(i * this._whitePoint.g, a * this._whitePoint.g, o) + this._colordifferenceCh(e * this._whitePoint.b, n * this._whitePoint.b, o);
        }
        _colordifferenceCh(t, i, e) {
          const s = t - i,
            r = s + e;
          return s * s + r * r;
        }
        _setDefaults() {}
      },
      j = {};
    r(j, {
      AbstractPaletteQuantizer: () => K,
      ColorHistogram: () => mt,
      NeuQuant: () => at,
      NeuQuantFloat: () => ot,
      RGBQuant: () => ct,
      WuColorCube: () => bt,
      WuQuant: () => wt
    });
    var K = class {
        quantizeSync() {
          for (const t of this.quantize()) if (t.palette) return t.palette;
          throw new Error("unreachable");
        }
      },
      $ = class {
        constructor() {
          a(this, "r"), a(this, "g"), a(this, "b"), a(this, "a"), a(this, "uint32"), a(this, "rgba"), this.uint32 = -1 >>> 0, this.r = this.g = this.b = this.a = 0, this.rgba = new Array(4), this.rgba[0] = 0, this.rgba[1] = 0, this.rgba[2] = 0, this.rgba[3] = 0;
        }
        static createByQuadruplet(t) {
          const i = new $();
          return i.r = 0 | t[0], i.g = 0 | t[1], i.b = 0 | t[2], i.a = 0 | t[3], i._loadUINT32(), i._loadQuadruplet(), i;
        }
        static createByRGBA(t, i, e, s) {
          const r = new $();
          return r.r = 0 | t, r.g = 0 | i, r.b = 0 | e, r.a = 0 | s, r._loadUINT32(), r._loadQuadruplet(), r;
        }
        static createByUint32(t) {
          const i = new $();
          return i.uint32 = t >>> 0, i._loadRGBA(), i._loadQuadruplet(), i;
        }
        from(t) {
          this.r = t.r, this.g = t.g, this.b = t.b, this.a = t.a, this.uint32 = t.uint32, this.rgba[0] = t.r, this.rgba[1] = t.g, this.rgba[2] = t.b, this.rgba[3] = t.a;
        }
        getLuminosity(t) {
          let i = this.r,
            e = this.g,
            s = this.b;
          return t && (i = Math.min(255, 255 - this.a + this.a * i / 255), e = Math.min(255, 255 - this.a + this.a * e / 255), s = Math.min(255, 255 - this.a + this.a * s / 255)), .2126 * i + .7152 * e + .0722 * s;
        }
        _loadUINT32() {
          this.uint32 = (this.a << 24 | this.b << 16 | this.g << 8 | this.r) >>> 0;
        }
        _loadRGBA() {
          this.r = 255 & this.uint32, this.g = this.uint32 >>> 8 & 255, this.b = this.uint32 >>> 16 & 255, this.a = this.uint32 >>> 24 & 255;
        }
        _loadQuadruplet() {
          this.rgba[0] = this.r, this.rgba[1] = this.g, this.rgba[2] = this.b, this.rgba[3] = this.a;
        }
      },
      J = class {
        constructor() {
          a(this, "_pointArray"), a(this, "_width"), a(this, "_height"), this._width = 0, this._height = 0, this._pointArray = [];
        }
        getWidth() {
          return this._width;
        }
        getHeight() {
          return this._height;
        }
        setWidth(t) {
          this._width = t;
        }
        setHeight(t) {
          this._height = t;
        }
        getPointArray() {
          return this._pointArray;
        }
        clone() {
          const t = new J();
          t._width = this._width, t._height = this._height;
          for (let i = 0, e = this._pointArray.length; i < e; i++) t._pointArray[i] = $.createByUint32(0 | this._pointArray[i].uint32);
          return t;
        }
        toUint32Array() {
          const t = this._pointArray.length,
            i = new Uint32Array(t);
          for (let e = 0; e < t; e++) i[e] = this._pointArray[e].uint32;
          return i;
        }
        toUint8Array() {
          return new Uint8Array(this.toUint32Array().buffer);
        }
        static fromHTMLImageElement(t) {
          const i = t.naturalWidth,
            e = t.naturalHeight,
            s = document.createElement("canvas");
          s.width = i, s.height = e;
          return s.getContext("2d").drawImage(t, 0, 0, i, e, 0, 0, i, e), J.fromHTMLCanvasElement(s);
        }
        static fromHTMLCanvasElement(t) {
          const i = t.width,
            e = t.height,
            s = t.getContext("2d").getImageData(0, 0, i, e);
          return J.fromImageData(s);
        }
        static fromImageData(t) {
          const i = t.width,
            e = t.height;
          return J.fromUint8Array(t.data, i, e);
        }
        static fromUint8Array(t, i, e) {
          switch (Object.prototype.toString.call(t)) {
            case "[object Uint8ClampedArray]":
            case "[object Uint8Array]":
              break;
            default:
              t = new Uint8Array(t);
          }
          const s = new Uint32Array(t.buffer);
          return J.fromUint32Array(s, i, e);
        }
        static fromUint32Array(t, i, e) {
          const s = new J();
          s._width = i, s._height = e;
          for (let i = 0, e = t.length; i < e; i++) s._pointArray[i] = $.createByUint32(0 | t[i]);
          return s;
        }
        static fromBuffer(t, i, e) {
          const s = new Uint32Array(t.buffer, t.byteOffset, t.byteLength / Uint32Array.BYTES_PER_ELEMENT);
          return J.fromUint32Array(s, i, e);
        }
      };
    function V(t, i) {
      const e = 360 / i;
      for (let s = 1, r = e - e / 2; s < i; s++, r += e) if (t >= r && t < r + e) return s;
      return 0;
    }
    var X = class {
        constructor() {
          a(this, "_pointContainer"), a(this, "_pointArray", []), a(this, "_i32idx", {}), this._pointContainer = new J(), this._pointContainer.setHeight(1), this._pointArray = this._pointContainer.getPointArray();
        }
        add(t) {
          this._pointArray.push(t), this._pointContainer.setWidth(this._pointArray.length);
        }
        has(t) {
          for (let i = this._pointArray.length - 1; i >= 0; i--) if (t.uint32 === this._pointArray[i].uint32) return !0;
          return !1;
        }
        getNearestColor(t, i) {
          return this._pointArray[0 | this._getNearestIndex(t, i)];
        }
        getPointContainer() {
          return this._pointContainer;
        }
        _nearestPointFromCache(t) {
          return "number" == typeof this._i32idx[t] ? this._i32idx[t] : -1;
        }
        _getNearestIndex(t, i) {
          let e = this._nearestPointFromCache("" + i.uint32);
          if (e >= 0) return e;
          let s = Number.MAX_VALUE;
          e = 0;
          for (let r = 0, a = this._pointArray.length; r < a; r++) {
            const a = this._pointArray[r],
              n = t.calculateRaw(i.r, i.g, i.b, i.a, a.r, a.g, a.b, a.a);
            n < s && (s = n, e = r);
          }
          return this._i32idx[i.uint32] = e, e;
        }
        sort() {
          this._i32idx = {}, this._pointArray.sort((t, i) => {
            const e = w(t.r, t.g, t.b),
              s = w(i.r, i.g, i.b),
              r = t.r === t.g && t.g === t.b ? 0 : 1 + V(e.h, 10),
              a = (i.r === i.g && i.g === i.b ? 0 : 1 + V(s.h, 10)) - r;
            if (a) return -a;
            const n = t.getLuminosity(!0),
              h = i.getLuminosity(!0);
            if (h - n != 0) return h - n;
            const o = (100 * s.s | 0) - (100 * e.s | 0);
            return o ? -o : 0;
          });
        }
      },
      Y = {};
    r(Y, {
      HueStatistics: () => tt,
      Palette: () => X,
      Point: () => $,
      PointContainer: () => J,
      ProgressTracker: () => et,
      arithmetic: () => c
    });
    var Z = class {
        constructor() {
          a(this, "num", 0), a(this, "cols", []);
        }
      },
      tt = class {
        constructor(t, i) {
          a(this, "_numGroups"), a(this, "_minCols"), a(this, "_stats"), a(this, "_groupsFull"), this._numGroups = t, this._minCols = i, this._stats = [];
          for (let i = 0; i <= t; i++) this._stats[i] = new Z();
          this._groupsFull = 0;
        }
        check(t) {
          this._groupsFull === this._numGroups + 1 && (this.check = () => {});
          const i = 255 & t,
            e = t >>> 8 & 255,
            s = t >>> 16 & 255,
            r = i === e && e === s ? 0 : 1 + V(w(i, e, s).h, this._numGroups),
            a = this._stats[r],
            n = this._minCols;
          a.num++, a.num > n || (a.num === n && this._groupsFull++, a.num <= n && this._stats[r].cols.push(t));
        }
        injectIntoDictionary(t) {
          for (let i = 0; i <= this._numGroups; i++) this._stats[i].num <= this._minCols && this._stats[i].cols.forEach(i => {
            t[i] ? t[i]++ : t[i] = 1;
          });
        }
        injectIntoArray(t) {
          for (let i = 0; i <= this._numGroups; i++) this._stats[i].num <= this._minCols && this._stats[i].cols.forEach(i => {
            -1 === t.indexOf(i) && t.push(i);
          });
        }
      },
      it = class {
        constructor(t, i) {
          a(this, "progress"), a(this, "_step"), a(this, "_range"), a(this, "_last"), a(this, "_progressRange"), this._range = t, this._progressRange = i, this._step = Math.max(1, this._range / (it.steps + 1) | 0), this._last = -this._step, this.progress = 0;
        }
        shouldNotify(t) {
          return t - this._last >= this._step && (this._last = t, this.progress = Math.min(this._progressRange * this._last / this._range, this._progressRange), !0);
        }
      },
      et = it;
    a(et, "steps", 100);
    var st = class {
        constructor(t) {
          a(this, "r"), a(this, "g"), a(this, "b"), a(this, "a"), this.r = this.g = this.b = this.a = t;
        }
        toPoint() {
          return $.createByRGBA(this.r >> 3, this.g >> 3, this.b >> 3, this.a >> 3);
        }
        subtract(t, i, e, s) {
          this.r -= 0 | t, this.g -= 0 | i, this.b -= 0 | e, this.a -= 0 | s;
        }
      },
      rt = class extends K {
        constructor(t, i = 256) {
          super(), a(this, "_pointArray"), a(this, "_networkSize"), a(this, "_network"), a(this, "_sampleFactor"), a(this, "_radPower"), a(this, "_freq"), a(this, "_bias"), a(this, "_distance"), this._distance = t, this._pointArray = [], this._sampleFactor = 1, this._networkSize = i, this._distance.setWhitePoint(2040, 2040, 2040, 2040);
        }
        sample(t) {
          this._pointArray = this._pointArray.concat(t.getPointArray());
        }
        *quantize() {
          this._init(), yield* this._learn(), yield {
            palette: this._buildPalette(),
            progress: 100
          };
        }
        _init() {
          this._freq = [], this._bias = [], this._radPower = [], this._network = [];
          for (let t = 0; t < this._networkSize; t++) this._network[t] = new st((t << 11) / this._networkSize | 0), this._freq[t] = rt._initialBias / this._networkSize | 0, this._bias[t] = 0;
        }
        *_learn() {
          let t = this._sampleFactor;
          const i = this._pointArray.length;
          i < rt._minpicturebytes && (t = 1);
          const e = 30 + (t - 1) / 3 | 0,
            s = i / t | 0;
          let r,
            a = s / rt._nCycles | 0,
            n = rt._initAlpha,
            h = (this._networkSize >> 3) * rt._radiusBias,
            o = h >> rt._radiusBiasShift;
          o <= 1 && (o = 0);
          for (let t = 0; t < o; t++) this._radPower[t] = n * ((o * o - t * t) * rt._radBias / (o * o)) >>> 0;
          r = i < rt._minpicturebytes ? 1 : i % rt._prime1 != 0 ? rt._prime1 : i % rt._prime2 != 0 ? rt._prime2 : i % rt._prime3 != 0 ? rt._prime3 : rt._prime4;
          const l = new et(s, 99);
          for (let t = 0, m = 0; t < s;) {
            l.shouldNotify(t) && (yield {
              progress: l.progress
            });
            const s = this._pointArray[m],
              u = s.b << 3,
              c = s.g << 3,
              _ = s.r << 3,
              d = s.a << 3,
              f = this._contest(u, c, _, d);
            if (this._alterSingle(n, f, u, c, _, d), 0 !== o && this._alterNeighbour(o, f, u, c, _, d), m += r, m >= i && (m -= i), t++, 0 === a && (a = 1), t % a == 0) {
              n -= n / e | 0, h -= h / rt._radiusDecrease | 0, o = h >> rt._radiusBiasShift, o <= 1 && (o = 0);
              for (let t = 0; t < o; t++) this._radPower[t] = n * ((o * o - t * t) * rt._radBias / (o * o)) >>> 0;
            }
          }
        }
        _buildPalette() {
          const t = new X();
          return this._network.forEach(i => {
            t.add(i.toPoint());
          }), t.sort(), t;
        }
        _alterNeighbour(t, i, e, s, r, a) {
          let n = i - t;
          n < -1 && (n = -1);
          let h = i + t;
          h > this._networkSize && (h = this._networkSize);
          let o = i + 1,
            l = i - 1,
            m = 1;
          for (; o < h || l > n;) {
            const t = this._radPower[m++] / rt._alphaRadBias;
            if (o < h) {
              const i = this._network[o++];
              i.subtract(t * (i.r - r), t * (i.g - s), t * (i.b - e), t * (i.a - a));
            }
            if (l > n) {
              const i = this._network[l--];
              i.subtract(t * (i.r - r), t * (i.g - s), t * (i.b - e), t * (i.a - a));
            }
          }
        }
        _alterSingle(t, i, e, s, r, a) {
          t /= rt._initAlpha;
          const n = this._network[i];
          n.subtract(t * (n.r - r), t * (n.g - s), t * (n.b - e), t * (n.a - a));
        }
        _contest(t, i, e, s) {
          let r = ~(1 << 31),
            a = r,
            n = -1,
            h = n;
          for (let o = 0; o < this._networkSize; o++) {
            const l = this._network[o],
              m = 8160 * this._distance.calculateNormalized(l, {
                r: e,
                g: i,
                b: t,
                a: s
              }) | 0;
            m < r && (r = m, n = o);
            const u = m - (this._bias[o] >> rt._initialBiasShift - 3);
            u < a && (a = u, h = o);
            const c = this._freq[o] >> rt._betaShift;
            this._freq[o] -= c, this._bias[o] += c << rt._gammaShift;
          }
          return this._freq[n] += rt._beta, this._bias[n] -= rt._betaGamma, h;
        }
      },
      at = rt;
    a(at, "_prime1", 499), a(at, "_prime2", 491), a(at, "_prime3", 487), a(at, "_prime4", 503), a(at, "_minpicturebytes", rt._prime4), a(at, "_nCycles", 100), a(at, "_initialBiasShift", 16), a(at, "_initialBias", 1 << rt._initialBiasShift), a(at, "_gammaShift", 10), a(at, "_betaShift", 10), a(at, "_beta", rt._initialBias >> rt._betaShift), a(at, "_betaGamma", rt._initialBias << rt._gammaShift - rt._betaShift), a(at, "_radiusBiasShift", 6), a(at, "_radiusBias", 1 << rt._radiusBiasShift), a(at, "_radiusDecrease", 30), a(at, "_alphaBiasShift", 10), a(at, "_initAlpha", 1 << rt._alphaBiasShift), a(at, "_radBiasShift", 8), a(at, "_radBias", 1 << rt._radBiasShift), a(at, "_alphaRadBiasShift", rt._alphaBiasShift + rt._radBiasShift), a(at, "_alphaRadBias", 1 << rt._alphaRadBiasShift);
    var nt = class {
        constructor(t) {
          a(this, "r"), a(this, "g"), a(this, "b"), a(this, "a"), this.r = this.g = this.b = this.a = t;
        }
        toPoint() {
          return $.createByRGBA(this.r >> 3, this.g >> 3, this.b >> 3, this.a >> 3);
        }
        subtract(t, i, e, s) {
          this.r -= t, this.g -= i, this.b -= e, this.a -= s;
        }
      },
      ht = class extends K {
        constructor(t, i = 256) {
          super(), a(this, "_pointArray"), a(this, "_networkSize"), a(this, "_network"), a(this, "_sampleFactor"), a(this, "_radPower"), a(this, "_freq"), a(this, "_bias"), a(this, "_distance"), this._distance = t, this._pointArray = [], this._sampleFactor = 1, this._networkSize = i, this._distance.setWhitePoint(2040, 2040, 2040, 2040);
        }
        sample(t) {
          this._pointArray = this._pointArray.concat(t.getPointArray());
        }
        *quantize() {
          this._init(), yield* this._learn(), yield {
            palette: this._buildPalette(),
            progress: 100
          };
        }
        _init() {
          this._freq = [], this._bias = [], this._radPower = [], this._network = [];
          for (let t = 0; t < this._networkSize; t++) this._network[t] = new nt((t << 11) / this._networkSize), this._freq[t] = ht._initialBias / this._networkSize, this._bias[t] = 0;
        }
        *_learn() {
          let t = this._sampleFactor;
          const i = this._pointArray.length;
          i < ht._minpicturebytes && (t = 1);
          const e = 30 + (t - 1) / 3,
            s = i / t;
          let r,
            a = s / ht._nCycles | 0,
            n = ht._initAlpha,
            h = (this._networkSize >> 3) * ht._radiusBias,
            o = h >> ht._radiusBiasShift;
          o <= 1 && (o = 0);
          for (let t = 0; t < o; t++) this._radPower[t] = n * ((o * o - t * t) * ht._radBias / (o * o));
          r = i < ht._minpicturebytes ? 1 : i % ht._prime1 != 0 ? ht._prime1 : i % ht._prime2 != 0 ? ht._prime2 : i % ht._prime3 != 0 ? ht._prime3 : ht._prime4;
          const l = new et(s, 99);
          for (let t = 0, m = 0; t < s;) {
            l.shouldNotify(t) && (yield {
              progress: l.progress
            });
            const s = this._pointArray[m],
              u = s.b << 3,
              c = s.g << 3,
              _ = s.r << 3,
              d = s.a << 3,
              f = this._contest(u, c, _, d);
            if (this._alterSingle(n, f, u, c, _, d), 0 !== o && this._alterNeighbour(o, f, u, c, _, d), m += r, m >= i && (m -= i), t++, 0 === a && (a = 1), t % a == 0) {
              n -= n / e, h -= h / ht._radiusDecrease, o = h >> ht._radiusBiasShift, o <= 1 && (o = 0);
              for (let t = 0; t < o; t++) this._radPower[t] = n * ((o * o - t * t) * ht._radBias / (o * o));
            }
          }
        }
        _buildPalette() {
          const t = new X();
          return this._network.forEach(i => {
            t.add(i.toPoint());
          }), t.sort(), t;
        }
        _alterNeighbour(t, i, e, s, r, a) {
          let n = i - t;
          n < -1 && (n = -1);
          let h = i + t;
          h > this._networkSize && (h = this._networkSize);
          let o = i + 1,
            l = i - 1,
            m = 1;
          for (; o < h || l > n;) {
            const t = this._radPower[m++] / ht._alphaRadBias;
            if (o < h) {
              const i = this._network[o++];
              i.subtract(t * (i.r - r), t * (i.g - s), t * (i.b - e), t * (i.a - a));
            }
            if (l > n) {
              const i = this._network[l--];
              i.subtract(t * (i.r - r), t * (i.g - s), t * (i.b - e), t * (i.a - a));
            }
          }
        }
        _alterSingle(t, i, e, s, r, a) {
          t /= ht._initAlpha;
          const n = this._network[i];
          n.subtract(t * (n.r - r), t * (n.g - s), t * (n.b - e), t * (n.a - a));
        }
        _contest(t, i, e, s) {
          let r = ~(1 << 31),
            a = r,
            n = -1,
            h = n;
          for (let o = 0; o < this._networkSize; o++) {
            const l = this._network[o],
              m = 8160 * this._distance.calculateNormalized(l, {
                r: e,
                g: i,
                b: t,
                a: s
              });
            m < r && (r = m, n = o);
            const u = m - (this._bias[o] >> ht._initialBiasShift - 3);
            u < a && (a = u, h = o);
            const c = this._freq[o] >> ht._betaShift;
            this._freq[o] -= c, this._bias[o] += c << ht._gammaShift;
          }
          return this._freq[n] += ht._beta, this._bias[n] -= ht._betaGamma, h;
        }
      },
      ot = ht;
    a(ot, "_prime1", 499), a(ot, "_prime2", 491), a(ot, "_prime3", 487), a(ot, "_prime4", 503), a(ot, "_minpicturebytes", ht._prime4), a(ot, "_nCycles", 100), a(ot, "_initialBiasShift", 16), a(ot, "_initialBias", 1 << ht._initialBiasShift), a(ot, "_gammaShift", 10), a(ot, "_betaShift", 10), a(ot, "_beta", ht._initialBias >> ht._betaShift), a(ot, "_betaGamma", ht._initialBias << ht._gammaShift - ht._betaShift), a(ot, "_radiusBiasShift", 6), a(ot, "_radiusBias", 1 << ht._radiusBiasShift), a(ot, "_radiusDecrease", 30), a(ot, "_alphaBiasShift", 10), a(ot, "_initAlpha", 1 << ht._alphaBiasShift), a(ot, "_radBiasShift", 8), a(ot, "_radBias", 1 << ht._radBiasShift), a(ot, "_alphaRadBiasShift", ht._alphaBiasShift + ht._radBiasShift), a(ot, "_alphaRadBias", 1 << ht._alphaRadBiasShift);
    var lt = class {
        constructor(t, i) {
          a(this, "_method"), a(this, "_hueStats"), a(this, "_histogram"), a(this, "_initColors"), a(this, "_minHueCols"), this._method = t, this._minHueCols = i << 2, this._initColors = i << 2, this._hueStats = new tt(lt._hueGroups, this._minHueCols), this._histogram = Object.create(null);
        }
        sample(t) {
          switch (this._method) {
            case 1:
              this._colorStats1D(t);
              break;
            case 2:
              this._colorStats2D(t);
          }
        }
        getImportanceSortedColorsIDXI32() {
          const t = M(Object.keys(this._histogram), (t, i) => this._histogram[i] - this._histogram[t]);
          if (0 === t.length) return [];
          let i;
          switch (this._method) {
            case 1:
              const e = Math.min(t.length, this._initColors),
                s = t[e - 1],
                r = this._histogram[s];
              i = t.slice(0, e);
              let a = e;
              const n = t.length;
              for (; a < n && this._histogram[t[a]] === r;) i.push(t[a++]);
              this._hueStats.injectIntoArray(i);
              break;
            case 2:
              i = t;
              break;
            default:
              throw new Error("Incorrect method");
          }
          return i.map(t => +t);
        }
        _colorStats1D(t) {
          const i = this._histogram,
            e = t.getPointArray(),
            s = e.length;
          for (let t = 0; t < s; t++) {
            const s = e[t].uint32;
            this._hueStats.check(s), s in i ? i[s]++ : i[s] = 1;
          }
        }
        _colorStats2D(t) {
          const i = t.getWidth(),
            e = t.getHeight(),
            s = t.getPointArray(),
            r = lt._boxSize[0],
            a = lt._boxSize[1],
            n = r * a,
            h = this._makeBoxes(i, e, r, a),
            o = this._histogram;
          h.forEach(t => {
            let e = Math.round(t.w * t.h / n) * lt._boxPixels;
            e < 2 && (e = 2);
            const r = {};
            this._iterateBox(t, i, t => {
              const i = s[t].uint32;
              this._hueStats.check(i), i in o ? o[i]++ : i in r ? ++r[i] >= e && (o[i] = r[i]) : r[i] = 1;
            });
          }), this._hueStats.injectIntoDictionary(o);
        }
        _iterateBox(t, i, e) {
          const s = t,
            r = s.y * i + s.x,
            a = (s.y + s.h - 1) * i + (s.x + s.w - 1),
            n = i - s.w + 1;
          let h = 0,
            o = r;
          do {
            e.call(this, o), o += ++h % s.w == 0 ? n : 1;
          } while (o <= a);
        }
        _makeBoxes(t, i, e, s) {
          const r = t % e,
            a = i % s,
            n = t - r,
            h = i - a,
            o = [];
          for (let l = 0; l < i; l += s) for (let i = 0; i < t; i += e) o.push({
            x: i,
            y: l,
            w: i === n ? r : e,
            h: l === h ? a : s
          });
          return o;
        }
      },
      mt = lt;
    a(mt, "_boxSize", [64, 64]), a(mt, "_boxPixels", 2), a(mt, "_hueGroups", 10);