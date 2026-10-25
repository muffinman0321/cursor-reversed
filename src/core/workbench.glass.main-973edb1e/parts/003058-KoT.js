function KoT() {
  return oM_ || (oM_ = 1, (function (t) {
    Object.defineProperty(t, "__esModule", {
      value: !0
    }), t.default = void 0;
    var e = i(jMt());
    function n(u) {
      if (typeof WeakMap != "function") return null;
      var d = new WeakMap(),
        h = new WeakMap();
      return (n = function (p) {
        return p ? h : d;
      })(u);
    }
    function i(u, d) {
      if (u && u.__esModule) return u;
      if (u === null || r(u) != "object" && typeof u != "function") return {
        default: u
      };
      var h = n(d);
      if (h && h.has(u)) return h.get(u);
      var p = {
          __proto__: null
        },
        f = Object.defineProperty && Object.getOwnPropertyDescriptor;
      for (var g in u) if (g !== "default" && {}.hasOwnProperty.call(u, g)) {
        var _ = f ? Object.getOwnPropertyDescriptor(u, g) : null;
        _ && (_.get || _.set) ? Object.defineProperty(p, g, _) : p[g] = u[g];
      }
      return p.default = u, h && h.set(u, p), p;
    }
    function r(u) {
      "@babel/helpers - typeof";

      return r = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function (d) {
        return typeof d;
      } : function (d) {
        return d && typeof Symbol == "function" && d.constructor === Symbol && d !== Symbol.prototype ? "symbol" : typeof d;
      }, r(u);
    }
    function s(u, d) {
      if (!(u instanceof d)) throw new TypeError("Cannot call a class as a function");
    }
    function o(u, d) {
      for (var h = 0; h < d.length; h++) {
        var p = d[h];
        p.enumerable = p.enumerable || !1, p.configurable = !0, "value" in p && (p.writable = !0), Object.defineProperty(u, l(p.key), p);
      }
    }
    function a(u, d, h) {
      return d && o(u.prototype, d), Object.defineProperty(u, "prototype", {
        writable: !1
      }), u;
    }
    function l(u) {
      var d = c(u, "string");
      return r(d) == "symbol" ? d : d + "";
    }
    function c(u, d) {
      if (r(u) != "object" || !u) return u;
      var h = u[Symbol.toPrimitive];
      if (h !== void 0) {
        var p = h.call(u, d);
        if (r(p) != "object") return p;
        throw new TypeError("@@toPrimitive must return a primitive value.");
      }
      return String(u);
    }
    t.default = (function () {
      function u() {
        s(this, u), this._tiles = 0, this._lastsubencoding = 0, this._tileBuffer = new Uint8Array(256 * 4);
      }
      return a(u, [{
        key: "decodeRect",
        value: function (d, h, p, f, g, _, b) {
          for (this._tiles === 0 && (this._tilesX = Math.ceil(p / 16), this._tilesY = Math.ceil(f / 16), this._totalTiles = this._tilesX * this._tilesY, this._tiles = this._totalTiles); this._tiles > 0;) {
            var y = 1;
            if (g.rQwait("HEXTILE", y)) return !1;
            var S = g.rQpeek8();
            if (S > 30) throw new Error("Illegal hextile subencoding (subencoding: " + S + ")");
            var k = this._totalTiles - this._tiles,
              w = k % this._tilesX,
              T = Math.floor(k / this._tilesX),
              I = d + w * 16,
              A = h + T * 16,
              P = Math.min(16, d + p - I),
              M = Math.min(16, h + f - A);
            if (S & 1) y += P * M * 4;else if (S & 2 && (y += 4), S & 4 && (y += 4), S & 8) {
              if (y++, g.rQwait("HEXTILE", y)) return !1;
              var N = g.rQpeekBytes(y).at(-1);
              S & 16 ? y += N * 6 : y += N * 2;
            }
            if (g.rQwait("HEXTILE", y)) return !1;
            if (g.rQshift8(), S === 0) this._lastsubencoding & 1 ? e.Debug("     Ignoring blank after RAW") : _.fillRect(I, A, P, M, this._background);else if (S & 1) {
              for (var O = P * M, U = g.rQshiftBytes(O * 4, !1), j = 0; j < O; j++) U[j * 4 + 3] = 255;
              _.blitImage(I, A, P, M, U, 0);
            } else {
              if (S & 2 && (this._background = new Uint8Array(g.rQshiftBytes(4))), S & 4 && (this._foreground = new Uint8Array(g.rQshiftBytes(4))), this._startTile(I, A, P, M, this._background), S & 8) for (var $ = g.rQshift8(), H = 0; H < $; H++) {
                var W = void 0;
                S & 16 ? W = g.rQshiftBytes(4) : W = this._foreground;
                var z = g.rQshift8(),
                  K = z >> 4,
                  G = z & 15,
                  Y = g.rQshift8(),
                  Q = (Y >> 4) + 1,
                  X = (Y & 15) + 1;
                this._subTile(K, G, Q, X, W);
              }
              this._finishTile(_);
            }
            this._lastsubencoding = S, this._tiles--;
          }
          return !0;
        }
      }, {
        key: "_startTile",
        value: function (d, h, p, f, g) {
          this._tileX = d, this._tileY = h, this._tileW = p, this._tileH = f;
          for (var _ = g[0], b = g[1], y = g[2], S = this._tileBuffer, k = 0; k < p * f * 4; k += 4) S[k] = _, S[k + 1] = b, S[k + 2] = y, S[k + 3] = 255;
        }
      }, {
        key: "_subTile",
        value: function (d, h, p, f, g) {
          for (var _ = g[0], b = g[1], y = g[2], S = d + p, k = h + f, w = this._tileBuffer, T = this._tileW, I = h; I < k; I++) for (var A = d; A < S; A++) {
            var P = (A + I * T) * 4;
            w[P] = _, w[P + 1] = b, w[P + 2] = y, w[P + 3] = 255;
          }
        }
      }, {
        key: "_finishTile",
        value: function (d) {
          d.blitImage(this._tileX, this._tileY, this._tileW, this._tileH, this._tileBuffer, 0);
        }
      }]);
    })();
  })(EEc)), EEc;
}
function fP_() {
  return aM_ || (aM_ = 1, (function (t) {
    Object.defineProperty(t, "__esModule", {
      value: !0
    }), t.default = void 0;
    var e = s(jMt()),
      n = i(ZTc());
    function i(h) {
      return h && h.__esModule ? h : {
        default: h
      };
    }
    function r(h) {
      if (typeof WeakMap != "function") return null;
      var p = new WeakMap(),
        f = new WeakMap();
      return (r = function (g) {
        return g ? f : p;
      })(h);
    }
    function s(h, p) {
      if (h && h.__esModule) return h;
      if (h === null || o(h) != "object" && typeof h != "function") return {
        default: h
      };
      var f = r(p);
      if (f && f.has(h)) return f.get(h);
      var g = {
          __proto__: null
        },
        _ = Object.defineProperty && Object.getOwnPropertyDescriptor;
      for (var b in h) if (b !== "default" && {}.hasOwnProperty.call(h, b)) {
        var y = _ ? Object.getOwnPropertyDescriptor(h, b) : null;
        y && (y.get || y.set) ? Object.defineProperty(g, b, y) : g[b] = h[b];
      }
      return g.default = h, f && f.set(h, g), g;
    }
    function o(h) {
      "@babel/helpers - typeof";

      return o = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function (p) {
        return typeof p;
      } : function (p) {
        return p && typeof Symbol == "function" && p.constructor === Symbol && p !== Symbol.prototype ? "symbol" : typeof p;
      }, o(h);
    }
    function a(h, p) {
      if (!(h instanceof p)) throw new TypeError("Cannot call a class as a function");
    }
    function l(h, p) {
      for (var f = 0; f < p.length; f++) {
        var g = p[f];
        g.enumerable = g.enumerable || !1, g.configurable = !0, "value" in g && (g.writable = !0), Object.defineProperty(h, u(g.key), g);
      }
    }
    function c(h, p, f) {
      return p && l(h.prototype, p), Object.defineProperty(h, "prototype", {
        writable: !1
      }), h;
    }
    function u(h) {
      var p = d(h, "string");
      return o(p) == "symbol" ? p : p + "";
    }
    function d(h, p) {
      if (o(h) != "object" || !h) return h;
      var f = h[Symbol.toPrimitive];
      if (f !== void 0) {
        var g = f.call(h, p);
        if (o(g) != "object") return g;
        throw new TypeError("@@toPrimitive must return a primitive value.");
      }
      return String(h);
    }
    t.default = (function () {
      function h() {
        a(this, h), this._ctl = null, this._filter = null, this._numColors = 0, this._palette = new Uint8Array(1024), this._len = 0, this._zlibs = [];
        for (var p = 0; p < 4; p++) this._zlibs[p] = new n.default();
      }
      return c(h, [{
        key: "decodeRect",
        value: function (p, f, g, _, b, y, S) {
          if (this._ctl === null) {
            if (b.rQwait("TIGHT compression-control", 1)) return !1;
            this._ctl = b.rQshift8();
            for (var k = 0; k < 4; k++) this._ctl >> k & 1 && (this._zlibs[k].reset(), e.Info("Reset zlib stream " + k));
            this._ctl = this._ctl >> 4;
          }
          var w;
          if (this._ctl === 8) w = this._fillRect(p, f, g, _, b, y, S);else if (this._ctl === 9) w = this._jpegRect(p, f, g, _, b, y, S);else if (this._ctl === 10) w = this._pngRect(p, f, g, _, b, y, S);else if ((this._ctl & 8) == 0) w = this._basicRect(this._ctl, p, f, g, _, b, y, S);else throw new Error("Illegal tight compression received (ctl: " + this._ctl + ")");
          return w && (this._ctl = null), w;
        }
      }, {
        key: "_fillRect",
        value: function (p, f, g, _, b, y, S) {
          if (b.rQwait("TIGHT", 3)) return !1;
          var k = b.rQshiftBytes(3);
          return y.fillRect(p, f, g, _, k, !1), !0;
        }
      }, {
        key: "_jpegRect",
        value: function (p, f, g, _, b, y, S) {
          var k = this._readData(b);
          return k === null ? !1 : (y.imageRect(p, f, g, _, "image/jpeg", k), !0);
        }
      }, {
        key: "_pngRect",
        value: function (p, f, g, _, b, y, S) {
          throw new Error("PNG received in standard Tight rect");
        }
      }, {
        key: "_basicRect",
        value: function (p, f, g, _, b, y, S, k) {
          if (this._filter === null) if (p & 4) {
            if (y.rQwait("TIGHT", 1)) return !1;
            this._filter = y.rQshift8();
          } else this._filter = 0;
          var w = p & 3,
            T;
          switch (this._filter) {
            case 0:
              T = this._copyFilter(w, f, g, _, b, y, S, k);
              break;
            case 1:
              T = this._paletteFilter(w, f, g, _, b, y, S, k);
              break;
            case 2:
              T = this._gradientFilter(w, f, g, _, b, y, S, k);
              break;
            default:
              throw new Error("Illegal tight filter received (ctl: " + this._filter + ")");
          }
          return T && (this._filter = null), T;
        }
      }, {
        key: "_copyFilter",
        value: function (p, f, g, _, b, y, S, k) {
          var w = _ * b * 3,
            T;
          if (w === 0) return !0;
          if (w < 12) {
            if (y.rQwait("TIGHT", w)) return !1;
            T = y.rQshiftBytes(w);
          } else {
            if (T = this._readData(y), T === null) return !1;
            this._zlibs[p].setInput(T), T = this._zlibs[p].inflate(w), this._zlibs[p].setInput(null);
          }
          for (var I = new Uint8Array(_ * b * 4), A = 0, P = 0; A < _ * b * 4; A += 4, P += 3) I[A] = T[P], I[A + 1] = T[P + 1], I[A + 2] = T[P + 2], I[A + 3] = 255;
          return S.blitImage(f, g, _, b, I, 0, !1), !0;
        }
      }, {
        key: "_paletteFilter",
        value: function (p, f, g, _, b, y, S, k) {
          if (this._numColors === 0) {
            if (y.rQwait("TIGHT palette", 1)) return !1;
            var w = y.rQpeek8() + 1,
              T = w * 3;
            if (y.rQwait("TIGHT palette", 1 + T)) return !1;
            this._numColors = w, y.rQskipBytes(1), y.rQshiftTo(this._palette, T);
          }
          var I = this._numColors <= 2 ? 1 : 8,
            A = Math.floor((_ * I + 7) / 8),
            P = A * b,
            M;
          if (P === 0) return !0;
          if (P < 12) {
            if (y.rQwait("TIGHT", P)) return !1;
            M = y.rQshiftBytes(P);
          } else {
            if (M = this._readData(y), M === null) return !1;
            this._zlibs[p].setInput(M), M = this._zlibs[p].inflate(P), this._zlibs[p].setInput(null);
          }
          return this._numColors == 2 ? this._monoRect(f, g, _, b, M, this._palette, S) : this._paletteRect(f, g, _, b, M, this._palette, S), this._numColors = 0, !0;
        }
      }, {
        key: "_monoRect",
        value: function (p, f, g, _, b, y, S) {
          for (var k = this._getScratchBuffer(g * _ * 4), w = Math.floor((g + 7) / 8), T = Math.floor(g / 8), I = 0; I < _; I++) {
            var A = void 0,
              P = void 0,
              M = void 0;
            for (M = 0; M < T; M++) for (var N = 7; N >= 0; N--) A = (I * g + M * 8 + 7 - N) * 4, P = (b[I * w + M] >> N & 1) * 3, k[A] = y[P], k[A + 1] = y[P + 1], k[A + 2] = y[P + 2], k[A + 3] = 255;
            for (var O = 7; O >= 8 - g % 8; O--) A = (I * g + M * 8 + 7 - O) * 4, P = (b[I * w + M] >> O & 1) * 3, k[A] = y[P], k[A + 1] = y[P + 1], k[A + 2] = y[P + 2], k[A + 3] = 255;
          }
          S.blitImage(p, f, g, _, k, 0, !1);
        }
      }, {
        key: "_paletteRect",
        value: function (p, f, g, _, b, y, S) {
          for (var k = this._getScratchBuffer(g * _ * 4), w = g * _ * 4, T = 0, I = 0; T < w; T += 4, I++) {
            var A = b[I] * 3;
            k[T] = y[A], k[T + 1] = y[A + 1], k[T + 2] = y[A + 2], k[T + 3] = 255;
          }
          S.blitImage(p, f, g, _, k, 0, !1);
        }
      }, {
        key: "_gradientFilter",
        value: function (p, f, g, _, b, y, S, k) {
          var w = _ * b * 3,
            T;
          if (w === 0) return !0;
          if (w < 12) {
            if (y.rQwait("TIGHT", w)) return !1;
            T = y.rQshiftBytes(w);
          } else {
            if (T = this._readData(y), T === null) return !1;
            this._zlibs[p].setInput(T), T = this._zlibs[p].inflate(w), this._zlibs[p].setInput(null);
          }
          for (var I = new Uint8Array(4 * _ * b), A = 0, P = 0, M = new Uint8Array(3), N = 0; N < _; N++) {
            for (var O = 0; O < 3; O++) {
              var U = M[O],
                j = T[P++] + U;
              I[A++] = j, M[O] = j;
            }
            I[A++] = 255;
          }
          for (var $ = 0, H = new Uint8Array(3), W = new Uint8Array(3), z = 1; z < b; z++) {
            M.fill(0), W.fill(0);
            for (var K = 0; K < _; K++) {
              for (var G = 0; G < 3; G++) {
                H[G] = I[$++];
                var Y = M[G] + H[G] - W[G];
                Y < 0 ? Y = 0 : Y > 255 && (Y = 255);
                var Q = T[P++] + Y;
                I[A++] = Q, W[G] = H[G], M[G] = Q;
              }
              I[A++] = 255, $++;
            }
          }
          return S.blitImage(f, g, _, b, I, 0, !1), !0;
        }
      }, {
        key: "_readData",
        value: function (p) {
          if (this._len === 0) {
            if (p.rQwait("TIGHT", 3)) return null;
            var f;
            f = p.rQshift8(), this._len = f & 127, f & 128 && (f = p.rQshift8(), this._len |= (f & 127) << 7, f & 128 && (f = p.rQshift8(), this._len |= f << 14));
          }
          if (p.rQwait("TIGHT", this._len)) return null;
          var g = p.rQshiftBytes(this._len, !1);
          return this._len = 0, g;
        }
      }, {
        key: "_getScratchBuffer",
        value: function (p) {
          return (!this._scratchBuffer || this._scratchBuffer.length < p) && (this._scratchBuffer = new Uint8Array(p)), this._scratchBuffer;
        }
      }]);
    })();
  })(IEc)), IEc;
}
function YoT() {
  return lM_ || (lM_ = 1, (function (t) {
    function e(_) {
      "@babel/helpers - typeof";

      return e = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function (b) {
        return typeof b;
      } : function (b) {
        return b && typeof Symbol == "function" && b.constructor === Symbol && b !== Symbol.prototype ? "symbol" : typeof b;
      }, e(_);
    }
    Object.defineProperty(t, "__esModule", {
      value: !0
    }), t.default = void 0;
    var n = i(fP_());
    function i(_) {
      return _ && _.__esModule ? _ : {
        default: _
      };
    }
    function r(_, b) {
      if (!(_ instanceof b)) throw new TypeError("Cannot call a class as a function");
    }
    function s(_, b) {
      for (var y = 0; y < b.length; y++) {
        var S = b[y];
        S.enumerable = S.enumerable || !1, S.configurable = !0, "value" in S && (S.writable = !0), Object.defineProperty(_, a(S.key), S);
      }
    }
    function o(_, b, y) {
      return b && s(_.prototype, b), Object.defineProperty(_, "prototype", {
        writable: !1
      }), _;
    }
    function a(_) {
      var b = l(_, "string");
      return e(b) == "symbol" ? b : b + "";
    }
    function l(_, b) {
      if (e(_) != "object" || !_) return _;
      var y = _[Symbol.toPrimitive];
      if (y !== void 0) {
        var S = y.call(_, b);
        if (e(S) != "object") return S;
        throw new TypeError("@@toPrimitive must return a primitive value.");
      }
      return String(_);
    }
    function c(_, b, y) {
      return b = p(b), u(_, h() ? Reflect.construct(b, y || [], p(_).constructor) : b.apply(_, y));
    }
    function u(_, b) {
      if (b && (e(b) == "object" || typeof b == "function")) return b;
      if (b !== void 0) throw new TypeError("Derived constructors may only return object or undefined");
      return d(_);
    }
    function d(_) {
      if (_ === void 0) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return _;
    }
    function h() {
      try {
        var _ = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {}));
      } catch {}
      return (h = function () {
        return !!_;
      })();
    }
    function p(_) {
      return p = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (b) {
        return b.__proto__ || Object.getPrototypeOf(b);
      }, p(_);
    }
    function f(_, b) {
      if (typeof b != "function" && b !== null) throw new TypeError("Super expression must either be null or a function");
      _.prototype = Object.create(b && b.prototype, {
        constructor: {
          value: _,
          writable: !0,
          configurable: !0
        }
      }), Object.defineProperty(_, "prototype", {
        writable: !1
      }), b && g(_, b);
    }
    function g(_, b) {
      return g = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (y, S) {
        return y.__proto__ = S, y;
      }, g(_, b);
    }
    t.default = (function (_) {
      function b() {
        return r(this, b), c(this, b, arguments);
      }
      return f(b, _), o(b, [{
        key: "_pngRect",
        value: function (y, S, k, w, T, I, A) {
          var P = this._readData(T);
          return P === null ? !1 : (I.imageRect(y, S, k, w, "image/png", P), !0);
        }
      }, {
        key: "_basicRect",
        value: function (y, S, k, w, T, I, A, P) {
          throw new Error("BasicCompression received in TightPNG rect");
        }
      }]);
    })(n.default);
  })(xEc)), xEc;
}
function XoT() {
  return cM_ || (cM_ = 1, (function (t) {
    Object.defineProperty(t, "__esModule", {
      value: !0
    }), t.default = void 0;
    var e = n(ZTc());
    function n(d) {
      return d && d.__esModule ? d : {
        default: d
      };
    }
    function i(d) {
      "@babel/helpers - typeof";

      return i = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function (h) {
        return typeof h;
      } : function (h) {
        return h && typeof Symbol == "function" && h.constructor === Symbol && h !== Symbol.prototype ? "symbol" : typeof h;
      }, i(d);
    }
    function r(d, h) {
      if (!(d instanceof h)) throw new TypeError("Cannot call a class as a function");
    }
    function s(d, h) {
      for (var p = 0; p < h.length; p++) {
        var f = h[p];
        f.enumerable = f.enumerable || !1, f.configurable = !0, "value" in f && (f.writable = !0), Object.defineProperty(d, a(f.key), f);
      }
    }
    function o(d, h, p) {
      return h && s(d.prototype, h), Object.defineProperty(d, "prototype", {
        writable: !1
      }), d;
    }
    function a(d) {
      var h = l(d, "string");
      return i(h) == "symbol" ? h : h + "";
    }
    function l(d, h) {
      if (i(d) != "object" || !d) return d;
      var p = d[Symbol.toPrimitive];
      if (p !== void 0) {
        var f = p.call(d, h);
        if (i(f) != "object") return f;
        throw new TypeError("@@toPrimitive must return a primitive value.");
      }
      return String(d);
    }
    var c = 64,
      u = 64;
    t.default = (function () {
      function d() {
        r(this, d), this._length = 0, this._inflator = new e.default(), this._pixelBuffer = new Uint8Array(c * u * 4), this._tileBuffer = new Uint8Array(c * u * 4);
      }
      return o(d, [{
        key: "decodeRect",
        value: function (h, p, f, g, _, b, y) {
          if (this._length === 0) {
            if (_.rQwait("ZLib data length", 4)) return !1;
            this._length = _.rQshift32();
          }
          if (_.rQwait("Zlib data", this._length)) return !1;
          var S = _.rQshiftBytes(this._length, !1);
          this._inflator.setInput(S);
          for (var k = p; k < p + g; k += u) for (var w = Math.min(u, p + g - k), T = h; T < h + f; T += c) {
            var I = Math.min(c, h + f - T),
              A = I * w,
              P = this._inflator.inflate(1)[0];
            if (P === 0) {
              var M = this._readPixels(A);
              b.blitImage(T, k, I, w, M, 0, !1);
            } else if (P === 1) {
              var N = this._readPixels(1);
              b.fillRect(T, k, I, w, [N[0], N[1], N[2]]);
            } else if (P >= 2 && P <= 16) {
              var O = this._decodePaletteTile(P, A, I, w);
              b.blitImage(T, k, I, w, O, 0, !1);
            } else if (P === 128) {
              var U = this._decodeRLETile(A);
              b.blitImage(T, k, I, w, U, 0, !1);
            } else if (P >= 130 && P <= 255) {
              var j = this._decodeRLEPaletteTile(P - 128, A);
              b.blitImage(T, k, I, w, j, 0, !1);
            } else throw new Error("Unknown subencoding: " + P);
          }
          return this._length = 0, !0;
        }
      }, {
        key: "_getBitsPerPixelInPalette",
        value: function (h) {
          if (h <= 2) return 1;
          if (h <= 4) return 2;
          if (h <= 16) return 4;
        }
      }, {
        key: "_readPixels",
        value: function (h) {
          for (var p = this._pixelBuffer, f = this._inflator.inflate(3 * h), g = 0, _ = 0; g < h * 4; g += 4, _ += 3) p[g] = f[_], p[g + 1] = f[_ + 1], p[g + 2] = f[_ + 2], p[g + 3] = 255;
          return p;
        }
      }, {
        key: "_decodePaletteTile",
        value: function (h, p, f, g) {
          for (var _ = this._tileBuffer, b = this._readPixels(h), y = this._getBitsPerPixelInPalette(h), S = (1 << y) - 1, k = 0, w = this._inflator.inflate(1)[0], T = 0; T < g; T++) {
            for (var I = 8 - y, A = 0; A < f; A++) {
              I < 0 && (I = 8 - y, w = this._inflator.inflate(1)[0]);
              var P = w >> I & S;
              _[k] = b[P * 4], _[k + 1] = b[P * 4 + 1], _[k + 2] = b[P * 4 + 2], _[k + 3] = b[P * 4 + 3], k += 4, I -= y;
            }
            I < 8 - y && T < g - 1 && (w = this._inflator.inflate(1)[0]);
          }
          return _;
        }
      }, {
        key: "_decodeRLETile",
        value: function (h) {
          for (var p = this._tileBuffer, f = 0; f < h;) for (var g = this._readPixels(1), _ = this._readRLELength(), b = 0; b < _; b++) p[f * 4] = g[0], p[f * 4 + 1] = g[1], p[f * 4 + 2] = g[2], p[f * 4 + 3] = g[3], f++;
          return p;
        }
      }, {
        key: "_decodeRLEPaletteTile",
        value: function (h, p) {
          for (var f = this._tileBuffer, g = this._readPixels(h), _ = 0; _ < p;) {
            var b = this._inflator.inflate(1)[0],
              y = 1;
            if (b >= 128 && (b -= 128, y = this._readRLELength()), b > h) throw new Error("Too big index in palette: " + b + ", palette size: " + h);
            if (_ + y > p) throw new Error("Too big rle length in palette mode: " + y + ", allowed length is: " + (p - _));
            for (var S = 0; S < y; S++) f[_ * 4] = g[b * 4], f[_ * 4 + 1] = g[b * 4 + 1], f[_ * 4 + 2] = g[b * 4 + 2], f[_ * 4 + 3] = g[b * 4 + 3], _++;
          }
          return f;
        }
      }, {
        key: "_readRLELength",
        value: function () {
          var h = 0,
            p = 0;
          do p = this._inflator.inflate(1)[0], h += p; while (p === 255);
          return h + 1;
        }
      }]);
    })();
  })(AEc)), AEc;
}
function QoT() {
  return uM_ || (uM_ = 1, (function (t) {
    Object.defineProperty(t, "__esModule", {
      value: !0
    }), t.default = void 0;
    function e(f) {
      "@babel/helpers - typeof";

      return e = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function (g) {
        return typeof g;
      } : function (g) {
        return g && typeof Symbol == "function" && g.constructor === Symbol && g !== Symbol.prototype ? "symbol" : typeof g;
      }, e(f);
    }
    function n(f) {
      return s(f) || r(f) || a(f) || i();
    }
    function i() {
      throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
    }
    function r(f) {
      if (typeof Symbol < "u" && f[Symbol.iterator] != null || f["@@iterator"] != null) return Array.from(f);
    }
    function s(f) {
      if (Array.isArray(f)) return l(f);
    }
    function o(f, g) {
      var _ = typeof Symbol < "u" && f[Symbol.iterator] || f["@@iterator"];
      if (!_) {
        if (Array.isArray(f) || (_ = a(f)) || g) {
          _ && (f = _);
          var b = 0,
            y = function () {};
          return {
            s: y,
            n: function () {
              return b >= f.length ? {
                done: !0
              } : {
                done: !1,
                value: f[b++]
              };
            },
            e: function (T) {
              throw T;
            },
            f: y
          };
        }
        throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
      }
      var S,
        k = !0,
        w = !1;
      return {
        s: function () {
          _ = _.call(f);
        },
        n: function () {
          var T = _.next();
          return k = T.done, T;
        },
        e: function (T) {
          w = !0, S = T;
        },
        f: function () {
          try {
            k || _.return == null || _.return();
          } finally {
            if (w) throw S;
          }
        }
      };
    }
    function a(f, g) {
      if (f) {
        if (typeof f == "string") return l(f, g);
        var _ = {}.toString.call(f).slice(8, -1);
        return _ === "Object" && f.constructor && (_ = f.constructor.name), _ === "Map" || _ === "Set" ? Array.from(f) : _ === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(_) ? l(f, g) : void 0;
      }
    }
    function l(f, g) {
      (g == null || g > f.length) && (g = f.length);
      for (var _ = 0, b = Array(g); _ < g; _++) b[_] = f[_];
      return b;
    }
    function c(f, g) {
      if (!(f instanceof g)) throw new TypeError("Cannot call a class as a function");
    }
    function u(f, g) {
      for (var _ = 0; _ < g.length; _++) {
        var b = g[_];
        b.enumerable = b.enumerable || !1, b.configurable = !0, "value" in b && (b.writable = !0), Object.defineProperty(f, h(b.key), b);
      }
    }
    function d(f, g, _) {
      return g && u(f.prototype, g), Object.defineProperty(f, "prototype", {
        writable: !1
      }), f;
    }
    function h(f) {
      var g = p(f, "string");
      return e(g) == "symbol" ? g : g + "";
    }
    function p(f, g) {
      if (e(f) != "object" || !f) return f;
      var _ = f[Symbol.toPrimitive];
      if (_ !== void 0) {
        var b = _.call(f, g);
        if (e(b) != "object") return b;
        throw new TypeError("@@toPrimitive must return a primitive value.");
      }
      return String(f);
    }
    t.default = (function () {
      function f() {
        c(this, f), this._cachedQuantTables = [], this._cachedHuffmanTables = [], this._segments = [];
      }
      return d(f, [{
        key: "decodeRect",
        value: function (g, _, b, y, S, k, w) {
          for (;;) {
            var T = this._readSegment(S);
            if (T === null) return !1;
            if (this._segments.push(T), T[1] === 217) break;
          }
          var I = [],
            A = [],
            P = o(this._segments),
            M;
          try {
            for (P.s(); !(M = P.n()).done;) {
              var N = M.value,
                O = N[1];
              O === 196 ? I.push(N) : O === 219 && A.push(N);
            }
          } catch (ee) {
            P.e(ee);
          } finally {
            P.f();
          }
          var U = this._segments.findIndex(function (ee) {
            return ee[1] == 192 || ee[1] == 194;
          });
          if (U == -1) throw new Error("Illegal JPEG image without SOF");
          if (A.length === 0) {
            var j;
            (j = this._segments).splice.apply(j, [U + 1, 0].concat(n(this._cachedQuantTables)));
          }
          if (I.length === 0) {
            var $;
            ($ = this._segments).splice.apply($, [U + 1, 0].concat(n(this._cachedHuffmanTables)));
          }
          var H = 0,
            W = o(this._segments),
            z;
          try {
            for (W.s(); !(z = W.n()).done;) {
              var K = z.value;
              H += K.length;
            }
          } catch (ee) {
            W.e(ee);
          } finally {
            W.f();
          }
          var G = new Uint8Array(H);
          H = 0;
          var Y = o(this._segments),
            Q;
          try {
            for (Y.s(); !(Q = Y.n()).done;) {
              var X = Q.value;
              G.set(X, H), H += X.length;
            }
          } catch (ee) {
            Y.e(ee);
          } finally {
            Y.f();
          }
          return k.imageRect(g, _, b, y, "image/jpeg", G), I.length !== 0 && (this._cachedHuffmanTables = I), A.length !== 0 && (this._cachedQuantTables = A), this._segments = [], !0;
        }
      }, {
        key: "_readSegment",
        value: function (g) {
          if (g.rQwait("JPEG", 2)) return null;
          var _ = g.rQshift8();
          if (_ != 255) throw new Error("Illegal JPEG marker received (byte: " + _ + ")");
          var b = g.rQshift8();
          if (b >= 208 && b <= 217 || b == 1) return new Uint8Array([_, b]);
          if (g.rQwait("JPEG", 2, 2)) return null;
          var y = g.rQshift16();
          if (y < 2) throw new Error("Illegal JPEG length received (length: " + y + ")");
          if (g.rQwait("JPEG", y - 2, 4)) return null;
          var S = 0;
          if (b === 218) for (S += 2;;) {
            if (g.rQwait("JPEG", y - 2 + S, 4)) return null;
            var k = g.rQpeekBytes(y - 2 + S, !1);
            if (k.at(-2) === 255 && k.at(-1) !== 0 && !(k.at(-1) >= 208 && k.at(-1) <= 215)) {
              S -= 2;
              break;
            }
            S++;
          }
          var w = new Uint8Array(2 + y + S);
          return w[0] = _, w[1] = b, w[2] = y >> 8, w[3] = y, w.set(g.rQshiftBytes(y - 2 + S, !1), 4), w;
        }
      }]);
    })();
  })(REc)), REc;
}