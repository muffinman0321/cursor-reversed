16950(t) {
    class i {
      constructor(...t) {
        if (0 === t.length) throw new Error("constructor requires parameters");
        const e = t[0];
        if (null !== e && "object" == typeof e) {
          if (e instanceof i) {
            const t = e.bitmap;
            this.bitmap = {
              width: t.width,
              height: t.height,
              data: new Buffer(t.width * t.height * 4)
            }, t.data.copy(this.bitmap.data);
          } else {
            if (!(e.width && e.height && e.data)) throw new Error("unrecognized constructor parameters");
            this.bitmap = e;
          }
        } else {
          if ("number" != typeof e || "number" != typeof t[1]) throw new Error("unrecognized constructor parameters");
          {
            const i = e,
              s = t[1],
              r = t[2];
            this.bitmap = {
              width: i,
              height: s
            }, Buffer.isBuffer(r) ? this.bitmap.data = r : (this.bitmap.data = new Buffer(i * s * 4), "number" == typeof r && this.fillRGBA(r));
          }
        }
      }
      blit(t, i, e, s, r, a, n) {
        if (s + a > this.bitmap.width) throw new Error("copy exceeds width of source bitmap");
        if (i + a > t.bitmap.width) throw new Error("copy exceeds width of target bitmap");
        if (r + n > this.bitmap.height) throw new Error("copy exceeds height of source bitmap");
        if (e + n > t.bitmap.height) throw new Erro("copy exceeds height of target bitmap");
        const h = this.bitmap.data,
          o = t.bitmap.data,
          l = 4 * this.bitmap.width,
          m = 4 * t.bitmap.width,
          u = 4 * a;
        let c = r * l + 4 * s,
          _ = e * m + 4 * i;
        for (; --n >= 0;) h.copy(o, _, c, c + u), c += l, _ += m;
        return this;
      }
      fillRGBA(t) {
        const i = this.bitmap.data,
          e = 4 * this.bitmap.height;
        let s = 0;
        for (; s < e;) i.writeUInt32BE(t, s), s += 4;
        for (; s < i.length;) i.copy(i, s, 0, e), s += e;
        return this;
      }
      getRGBA(t, i) {
        const e = 4 * (i * this.bitmap.width + t);
        return this.bitmap.data.readUInt32BE(e);
      }
      getRGBASet() {
        const t = new Set(),
          i = this.bitmap.data;
        for (let e = 0; e < i.length; e += 4) t.add(i.readUInt32BE(e, !0));
        return t;
      }
      greyscale() {
        const t = this.bitmap.data;
        return this.scan(0, 0, this.bitmap.width, this.bitmap.height, (i, e, s) => {
          const r = Math.round(.299 * t[s] + .587 * t[s + 1] + .114 * t[s + 2]);
          t[s] = r, t[s + 1] = r, t[s + 2] = r;
        }), this;
      }
      reframe(t, e, s, r, a) {
        const n = t < 0 ? 0 : t,
          h = e < 0 ? 0 : e,
          o = s + n > this.bitmap.width ? this.bitmap.width - n : s,
          l = r + h > this.bitmap.height ? this.bitmap.height - h : r,
          m = t < 0 ? -t : 0,
          u = e < 0 ? -e : 0;
        let c;
        if (void 0 === a) {
          if (n !== t || h != e || o !== s || l !== r) throw new GifError("fillRGBA required for this reframing");
          c = new i(s, r);
        } else c = new i(s, r, a);
        return this.blit(c, m, u, n, h, o, l), this.bitmap = c.bitmap, this;
      }
      scale(t) {
        if (1 === t) return;
        if (!Number.isInteger(t) || t < 1) throw new Error("the scale must be an integer >= 1");
        const i = this.bitmap.width,
          e = this.bitmap.height,
          s = i * t * 4,
          r = this.bitmap.data,
          a = new Buffer(e * s * t);
        let n,
          h = 0,
          o = 0;
        for (let l = 0; l < e; ++l) {
          n = o;
          for (let e = 0; e < i; ++e) {
            const i = r.readUInt32BE(h, !0);
            for (let e = 0; e < t; ++e) a.writeUInt32BE(i, o), o += 4;
            h += 4;
          }
          for (let i = 1; i < t; ++i) a.copy(a, o, n, o), o += s, n += s;
        }
        return this.bitmap = {
          width: i * t,
          height: e * t,
          data: a
        }, this;
      }
      scanAllCoords(t) {
        const i = this.bitmap.width,
          e = this.bitmap.data.length;
        let s = 0,
          r = 0;
        for (let a = 0; a < e; a += 4) t(s, r, a), ++s === i && (s = 0, ++r);
      }
      scanAllIndexes(t) {
        const i = this.bitmap.data.length;
        for (let e = 0; e < i; e += 4) t(e);
      }
    }
    t.exports = i;
  },
  22104(t, i) {
    class e {
      constructor(t, i, e) {
        this.width = e.width, this.height = e.height, this.loops = e.loops, this.usesTransparency = e.usesTransparency, this.colorScope = e.colorScope, this.frames = i, this.buffer = t;
      }
    }
    e.GlobalColorsPreferred = 0, e.GlobalColorsOnly = 1, e.LocalColorsOnly = 2;
    class s extends Error {
      constructor(t) {
        super(t), t instanceof Error && (this.stack = "Gif" + t.stack);
      }
    }
    i.Gif = e, i.GifError = s;
  },
  33424(t, i, e) {
    const s = e(33058),
      {
        Gif: r,
        GifError: a
      } = e(22104);
    function n() {
      const t = e(67884);
      return n = function () {
        return t;
      }, t;
    }
    const {
      GifFrame: h
    } = e(70727);
    function o(t, i) {
      const e = t.indexOf(i);
      return -1 === e ? null : e;
    }
    function l(t, i) {
      for (var e, s = 0, r = t.length - 1; s <= r;) if (t[e = Math.floor((s + r) / 2)] > i) r = e - 1;else {
        if (!(t[e] < i)) return e;
        s = e + 1;
      }
      return null;
    }
    function m(t) {
      const i = t.colors;
      t.usesTransparency && i.push(0);
      const e = i.length;
      let s = 2;
      for (; e > s;) s <<= 1;
      i.length = s, i.fill(0, e);
    }
    function u(t, i) {
      let e = t.bitmap.width * t.bitmap.height;
      return e = Math.ceil(e * i / 8), e += Math.ceil(e / 255), 100 + e + 768;
    }
    function c(t) {
      let i = t.indexCount,
        e = 0;
      for (--i; i;) ++e, i >>= 1;
      return e > 0 ? e : 1;
    }
    function _(t, i, e, s, r) {
      if (e.interlaced) throw new a("writing interlaced GIFs is not supported");
      const n = function (t, i, e) {
          const s = e.colors,
            r = s.length <= 8 ? o : l,
            n = i.bitmap.data,
            h = new Buffer(n.length / 4);
          let m = s.length,
            u = 0,
            c = 0;
          for (; u < n.length;) {
            if (0 !== n[u + 3]) {
              const t = n.readUInt32BE(u, !0) >> 8 & 16777215;
              h[c] = r(s, t);
            } else h[c] = m;
            u += 4, ++c;
          }
          if (e.usesTransparency) {
            if (256 === m) throw new a(`Frame ${t} already has 256 colorsand so can't use transparency`);
          } else m = null;
          return {
            buffer: h,
            transparentIndex: m
          };
        }(i, e, s),
        h = {
          delay: e.delayCentisecs,
          disposal: e.disposalMethod,
          transparent: n.transparentIndex
        };
      r && (m(s), h.palette = s.colors);
      try {
        let i,
          s = t.getOutputBuffer(),
          r = t.getOutputBufferPosition(),
          a = !0;
        for (; a;) if (i = t.addFrame(e.xOffset, e.yOffset, e.bitmap.width, e.bitmap.height, n.buffer, h), a = !1, i >= s.length - 1) {
          const i = new Buffer(1.5 * s.length);
          s.copy(i), t.setOutputBuffer(i), t.setOutputBufferPosition(r), s = i, a = !0;
        }
        return s;
      } catch (t) {
        throw new a(t);
      }
    }
    i.GifCodec = class {
      constructor(t = {}) {
        this._transparentRGB = null, "number" == typeof t.transparentRGB && 0 !== t.transparentRGB && (this._transparentRGBA = 256 * t.transparentRGB), this._testInitialBufferSize = 0;
      }
      decodeGif(t) {
        try {
          let i;
          try {
            i = new s.GifReader(t);
          } catch (t) {
            throw new a(t);
          }
          const e = i.numFrames(),
            n = [],
            h = {
              width: i.width,
              height: i.height,
              loops: i.loopCount(),
              usesTransparency: !1
            };
          for (let t = 0; t < e; ++t) {
            const e = this._decodeFrame(i, t, h.usesTransparency);
            n.push(e.frame), e.usesTransparency && (h.usesTransparency = !0);
          }
          return Promise.resolve(new r(t, n, h));
        } catch (t) {
          return Promise.reject(t);
        }
      }
      encodeGif(t, i = {}) {
        try {
          if (null === t || 0 === t.length) throw new a("there are no frames");
          const e = n().getMaxDimensions(t);
          return (i = Object.assign({}, i)).width = e.maxWidth, i.height = e.maxHeight, void 0 === i.loops && (i.loops = 0), i.colorScope = i.colorScope || r.GlobalColorsPreferred, Promise.resolve(this._encodeGif(t, i));
        } catch (t) {
          return Promise.reject(t);
        }
      }
      _decodeFrame(t, i, e) {
        let s, r;
        try {
          if (s = t.frameInfo(i), r = new Buffer(t.width * t.height * 4), t.decodeAndBlitFrameRGBA(i, r), s.width !== t.width || s.height !== t.height) {
            if (s.y && (r = r.slice(s.y * t.width * 4)), t.width > s.width) for (let i = 0; i < s.height; ++i) r.copy(r, i * s.width * 4, 4 * (s.x + i * t.width), 4 * (s.x + i * t.width) + 4 * s.width);
            r = r.slice(0, s.width * s.height * 4);
          }
        } catch (t) {
          throw new a(t);
        }
        let n = !1;
        if (null === this._transparentRGBA) {
          if (!e) for (let t = 3; t < r.length; t += 4) 0 === r[t] && (n = !0, t = r.length);
        } else for (let t = 3; t < r.length; t += 4) 0 === r[t] && (r.writeUInt32BE(this._transparentRGBA, t - 3), n = !0);
        return {
          frame: new h(s.width, s.height, r, {
            xOffset: s.x,
            yOffset: s.y,
            disposalMethod: s.disposal,
            interlaced: s.interlaced,
            delayCentisecs: s.delay
          }),
          usesTransparency: n
        };
      }
      _encodeGif(t, i) {
        let e;
        if (i.colorScope === r.LocalColorsOnly) e = n().getColorInfo(t, 0);else if (e = n().getColorInfo(t, 256), !e.colors) {
          if (i.colorScope === r.GlobalColorsOnly) throw new a("Too many color indexes for global color table");
          i.colorScope = r.LocalColorsOnly;
        }
        i.usesTransparency = e.usesTransparency;
        const h = e.palettes;
        if (i.colorScope === r.LocalColorsOnly) {
          return function (t, i, e, n) {
            const h = {
              loop: i.loops
            };
            let o,
              l = new Buffer(e);
            try {
              o = new s.GifWriter(l, i.width, i.height, h);
            } catch (t) {
              throw new a(t);
            }
            for (let i = 0; i < t.length; ++i) l = _(o, i, t[i], n[i], !0);
            return new r(l.slice(0, o.end()), t, i);
          }(t, i, 2e3, h);
        }
        return function (t, i, e, n) {
          const h = {
            colors: n.colors.slice(),
            usesTransparency: n.usesTransparency
          };
          m(h);
          const o = {
            palette: h.colors,
            loop: i.loops
          };
          let l,
            u = new Buffer(e);
          try {
            l = new s.GifWriter(u, i.width, i.height, o);
          } catch (t) {
            throw new a(t);
          }
          for (let i = 0; i < t.length; ++i) u = _(l, i, t[i], n, !1);
          return new r(u.slice(0, l.end()), t, i);
        }(t, i, 2e3, e);
      }
      _getSizeEstimateGlobal(t, i) {
        if (this._testInitialBufferSize > 0) return this._testInitialBufferSize;
        let e = 968;
        const s = c(t);
        return i.forEach(t => {
          e += u(t, s);
        }), e;
      }
      _getSizeEstimateLocal(t, i) {
        if (this._testInitialBufferSize > 0) return this._testInitialBufferSize;
        let e = 200;
        for (let s = 0; s < i.length; ++s) {
          const r = c(t[s]);
          e += u(i[s], r);
        }
        return e;
      }
    };
  },
  70727(t, i, e) {
    const s = e(16950),
      {
        GifError: r
      } = e(22104);
    class a extends s {
      constructor(...t) {
        if (super(...t), t[0] instanceof a) {
          const i = t[0];
          this.xOffset = i.xOffset, this.yOffset = i.yOffset, this.disposalMethod = i.disposalMethod, this.delayCentisecs = i.delayCentisecs, this.interlaced = i.interlaced;
        } else {
          const i = t[t.length - 1];
          let e = {};
          "object" != typeof i || i instanceof s || (e = i), this.xOffset = e.xOffset || 0, this.yOffset = e.yOffset || 0, this.disposalMethod = void 0 !== e.disposalMethod ? e.disposalMethod : a.DisposeToBackgroundColor, this.delayCentisecs = e.delayCentisecs || 8, this.interlaced = e.interlaced || !1;
        }
      }
      getPalette() {
        const t = new Set(),
          i = this.bitmap.data;
        let e = 0,
          s = !1;
        for (; e < i.length;) {
          if (0 === i[e + 3]) s = !0;else {
            const s = i.readUInt32BE(e, !0) >> 8 & 16777215;
            t.add(s);
          }
          e += 4;
        }
        const r = new Array(t.size),
          a = t.values();
        for (e = 0; e < r.length; ++e) r[e] = a.next().value;
        r.sort((t, i) => t - i);
        let n = r.length;
        return s && ++n, {
          colors: r,
          usesTransparency: s,
          indexCount: n
        };
      }
    }
    a.DisposeToAnything = 0, a.DisposeNothing = 1, a.DisposeToBackgroundColor = 2, a.DisposeToPrevious = 3, i.GifFrame = a;
  },
  67884(t, i, e) {
    const s = e(79896),
      r = e(6267),
      a = e(16950),
      {
        GifFrame: n
      } = e(70727),
      {
        GifError: h
      } = e(22104),
      {
        GifCodec: o
      } = e(33424),
      l = [".jpg", ".jpeg", ".png", ".bmp"],
      m = new o();
    function u(t, i, e, s, a) {
      const n = Array.isArray(t) ? t : [t];
      if (a) {
        if (["FloydSteinberg", "FalseFloydSteinberg", "Stucki", "Atkinson", "Jarvis", "Burkes", "Sierra", "TwoSierra", "SierraLite"].indexOf(a.ditherAlgorithm) < 0) throw new Error(`Invalid ditherAlgorithm '${a.ditherAlgorithm}'`);
        void 0 === a.serpentine && (a.serpentine = !0), void 0 === a.minimumColorDistanceToDither && (a.minimumColorDistanceToDither = 0), void 0 === a.calculateErrorLikeGIMP && (a.calculateErrorLikeGIMP = !1);
      }
      const h = new r.distance.Euclidean(),
        o = new r.palette[i](h, e, s);
      let l;
      l = a ? new r.image.ErrorDiffusionArray(h, r.image.ErrorDiffusionArrayKernel[a.ditherAlgorithm], a.serpentine, a.minimumColorDistanceToDither, a.calculateErrorLikeGIMP) : new r.image.NearestColor(h);
      const m = [];
      n.forEach(t => {
        const i = t.bitmap.data,
          e = new ArrayBuffer(i.length),
          s = new Uint32Array(e);
        for (let t = 0, e = 0; t < i.length; t += 4, ++e) s[e] = i.readUInt32LE(t, !0);
        const a = r.utils.PointContainer.fromUint32Array(s, t.bitmap.width, t.bitmap.height);
        o.sample(a), m.push(a);
      });
      const u = o.quantizeSync();
      for (let t = 0; t < n.length; ++t) {
        const i = n[t].bitmap.data,
          e = l.quantizeSync(m[t], u).toUint32Array();
        for (let t = 0, s = 0; t < i.length; t += 4, ++s) i.writeUInt32LE(e[s], t);
      }
    }
    i.cloneFrames = function (t) {
      let i = [];
      return t.forEach(t => {
        i.push(new n(t));
      }), i;
    }, i.getColorInfo = function (t, i) {
      let e = !1;
      const s = [];
      for (let i = 0; i < t.length; ++i) {
        let r = t[i].getPalette();
        if (r.usesTransparency && (e = !0), r.indexCount > 256) throw new h(`Frame ${i} uses more than 256 color indexes`);
        s.push(r);
      }
      if (0 === i) return {
        usesTransparency: e,
        palettes: s
      };
      const r = new Set();
      s.forEach(t => {
        t.colors.forEach(t => {
          r.add(t);
        });
      });
      let a = r.size;
      if (e && ++a, i && a > i) return {
        usesTransparency: e,
        palettes: s
      };
      const n = new Array(r.size),
        o = r.values();
      for (let t = 0; t < n.length; ++t) n[t] = o.next().value;
      return n.sort((t, i) => t - i), {
        colors: n,
        indexCount: a,
        usesTransparency: e,
        palettes: s
      };
    }, i.copyAsJimp = function (t, e) {
      return i.shareAsJimp(t, new a(e));
    }, i.getMaxDimensions = function (t) {
      let i = 0,
        e = 0;
      return t.forEach(t => {
        const s = t.xOffset + t.bitmap.width;
        s > i && (i = s);
        const r = t.yOffset + t.bitmap.height;
        r > e && (e = r);
      }), {
        maxWidth: i,
        maxHeight: e
      };
    }, i.quantizeDekker = function (t, i, e) {
      u(t, "NeuQuantFloat", i = i || 256, 0, e);
    }, i.quantizeSorokin = function (t, i, e, s) {
      let r;
      switch (i = i || 256, e = e || "min-pop") {
        case "min-pop":
          r = 2;
          break;
        case "top-pop":
          r = 1;
          break;
        default:
          throw new Error(`Invalid quantizeSorokin histogram '${e}'`);
      }
      u(t, "RGBQuant", i, r, s);
    }, i.quantizeWu = function (t, i, e, s) {
      if (i = i || 256, (e = e || 5) < 1 || e > 8) throw new Error("Invalid quantization quality");
      u(t, "WuQuant", i, e, s);
    }, i.read = function (t, i) {
      return i = i || m, Buffer.isBuffer(t) ? i.decodeGif(t) : (e = t, new Promise((t, i) => {
        s.readFile(e, (e, s) => e ? i(e) : t(s));
      })).then(t => i.decodeGif(t));
      var e;
    }, i.shareAsJimp = function (t, i) {
      const e = new t(i.bitmap.width, i.bitmap.height, 0);
      return e.bitmap.data = i.bitmap.data, e;
    }, i.write = function (t, i, e, r) {
      r = r || m;
      const a = t.match(/\.[a-zA-Z]+$/);
      if (null !== a && l.includes(a[0].toLowerCase())) throw new Error(`GIF '${t}' has an unexpected suffix`);
      return r.encodeGif(i, e).then(i => function (t, i) {
        return new Promise((e, r) => {
          s.writeFile(t, i, t => t ? r(t) : e());
        });
      }(t, i.buffer).then(() => i));
    };
  },
  36274(t, i, e) {
    const s = e(16950),
      {
        Gif: r,
        GifError: a
      } = e(22104),
      {
        GifCodec: n
      } = e(33424),
      {
        GifFrame: h
      } = e(70727),
      o = e(67884);
    t.exports = {
      BitmapImage: s,
      Gif: r,
      GifCodec: n,
      GifFrame: h,
      GifUtil: o,
      GifError: a
    };
  },
  33058(t, i) {
    function e(t, i, e, s) {
      for (var r = t[i++], a = 1 << r, n = a + 1, h = n + 1, o = r + 1, l = (1 << o) - 1, m = 0, u = 0, c = 0, _ = t[i++], d = new Int32Array(4096), f = null;;) {
        for (; m < 16 && 0 !== _;) u |= t[i++] << m, m += 8, 1 === _ ? _ = t[i++] : --_;
        if (m < o) break;
        var p = u & l;
        if (u >>= o, m -= o, p !== a) {
          if (p === n) break;
          for (var g = p < h ? p : f, b = 0, M = g; M > a;) M = d[M] >> 8, ++b;
          var w = M;
          if (c + b + (g !== p ? 1 : 0) > s) return void console.log("Warning, gif stream longer than expected.");
          e[c++] = w;
          var x = c += b;
          for (g !== p && (e[c++] = w), M = g; b--;) M = d[M], e[--x] = 255 & M, M >>= 8;
          null !== f && h < 4096 && (d[h++] = f << 8 | w, h >= l + 1 && o < 12 && (++o, l = l << 1 | 1)), f = p;
        } else h = n + 1, l = (1 << (o = r + 1)) - 1, f = null;
      }
      return c !== s && console.log("Warning, gif stream shorter than expected."), e;
    }
    try {
      i.GifWriter = function (t, i, e, s) {
        var r = 0,
          a = void 0 === (s = void 0 === s ? {} : s).loop ? null : s.loop,
          n = void 0 === s.palette ? null : s.palette;
        if (i <= 0 || e <= 0 || i > 65535 || e > 65535) throw new Error("Width/Height invalid.");
        function h(t) {
          var i = t.length;
          if (i < 2 || i > 256 || i & i - 1) throw new Error("Invalid code/color length, must be power of 2 and 2 .. 256.");
          return i;
        }
        t[r++] = 71, t[r++] = 73, t[r++] = 70, t[r++] = 56, t[r++] = 57, t[r++] = 97;
        var o = 0,
          l = 0;
        if (null !== n) {
          for (var m = h(n); m >>= 1;) ++o;
          if (m = 1 << o, --o, void 0 !== s.background) {
            if ((l = s.background) >= m) throw new Error("Background index out of range.");
            if (0 === l) throw new Error("Background index explicitly passed as 0.");
          }
        }
        if (t[r++] = 255 & i, t[r++] = i >> 8 & 255, t[r++] = 255 & e, t[r++] = e >> 8 & 255, t[r++] = (null !== n ? 128 : 0) | o, t[r++] = l, t[r++] = 0, null !== n) for (var u = 0, c = n.length; u < c; ++u) {
          var _ = n[u];
          t[r++] = _ >> 16 & 255, t[r++] = _ >> 8 & 255, t[r++] = 255 & _;
        }
        if (null !== a) {
          if (a < 0 || a > 65535) throw new Error("Loop count invalid.");
          t[r++] = 33, t[r++] = 255, t[r++] = 11, t[r++] = 78, t[r++] = 69, t[r++] = 84, t[r++] = 83, t[r++] = 67, t[r++] = 65, t[r++] = 80, t[r++] = 69, t[r++] = 50, t[r++] = 46, t[r++] = 48, t[r++] = 3, t[r++] = 1, t[r++] = 255 & a, t[r++] = a >> 8 & 255, t[r++] = 0;
        }
        var d = !1;
        this.addFrame = function (i, e, s, a, o, l) {
          if (!0 === d && (--r, d = !1), l = void 0 === l ? {} : l, i < 0 || e < 0 || i > 65535 || e > 65535) throw new Error("x/y invalid.");
          if (s <= 0 || a <= 0 || s > 65535 || a > 65535) throw new Error("Width/Height invalid.");
          if (o.length < s * a) throw new Error("Not enough pixels for the frame size.");
          var m = !0,
            u = l.palette;
          if (null == u && (m = !1, u = n), null == u) throw new Error("Must supply either a local or global palette.");
          for (var c = h(u), _ = 0; c >>= 1;) ++_;
          c = 1 << _;
          var f = void 0 === l.delay ? 0 : l.delay,
            p = void 0 === l.disposal ? 0 : l.disposal;
          if (p < 0 || p > 3) throw new Error("Disposal out of range.");
          var g = !1,
            b = 0;
          if (void 0 !== l.transparent && null !== l.transparent && (g = !0, (b = l.transparent) < 0 || b >= c)) throw new Error("Transparent color index.");
          if ((0 !== p || g || 0 !== f) && (t[r++] = 33, t[r++] = 249, t[r++] = 4, t[r++] = p << 2 | (!0 === g ? 1 : 0), t[r++] = 255 & f, t[r++] = f >> 8 & 255, t[r++] = b, t[r++] = 0), t[r++] = 44, t[r++] = 255 & i, t[r++] = i >> 8 & 255, t[r++] = 255 & e, t[r++] = e >> 8 & 255, t[r++] = 255 & s, t[r++] = s >> 8 & 255, t[r++] = 255 & a, t[r++] = a >> 8 & 255, t[r++] = !0 === m ? 128 | _ - 1 : 0, !0 === m) for (var M = 0, w = u.length; M < w; ++M) {
            var x = u[M];
            t[r++] = x >> 16 & 255, t[r++] = x >> 8 & 255, t[r++] = 255 & x;
          }
          return r = function (t, i, e, s) {
            t[i++] = e;
            var r = i++,
              a = 1 << e,
              n = a - 1,
              h = a + 1,
              o = h + 1,
              l = e + 1,
              m = 0,
              u = 0;
            function c(e) {
              for (; m >= e;) t[i++] = 255 & u, u >>= 8, m -= 8, i === r + 256 && (t[r] = 255, r = i++);
            }
            function _(t) {
              u |= t << m, m += l, c(8);
            }
            var d = s[0] & n,
              f = {};
            _(a);
            for (var p = 1, g = s.length; p < g; ++p) {
              var b = s[p] & n,
                M = d << 8 | b,
                w = f[M];
              if (void 0 === w) {
                for (u |= d << m, m += l; m >= 8;) t[i++] = 255 & u, u >>= 8, m -= 8, i === r + 256 && (t[r] = 255, r = i++);
                4096 === o ? (_(a), o = h + 1, l = e + 1, f = {}) : (o >= 1 << l && ++l, f[M] = o++), d = b;
              } else d = w;
            }
            return _(d), _(h), c(1), r + 1 === i ? t[r] = 0 : (t[r] = i - r - 1, t[i++] = 0), i;
          }(t, r, _ < 2 ? 2 : _, o), r;
        }, this.end = function () {
          return !1 === d && (t[r++] = 59, d = !0), r;
        }, this.getOutputBuffer = function () {
          return t;
        }, this.setOutputBuffer = function (i) {
          t = i;
        }, this.getOutputBufferPosition = function () {
          return r;
        }, this.setOutputBufferPosition = function (t) {
          r = t;
        };
      }, i.GifReader = function (t) {
        var i = 0;
        if (71 !== t[i++] || 73 !== t[i++] || 70 !== t[i++] || 56 !== t[i++] || 56 != (t[i++] + 1 & 253) || 97 !== t[i++]) throw new Error("Invalid GIF 87a/89a header.");
        var s = t[i++] | t[i++] << 8,
          r = t[i++] | t[i++] << 8,
          a = t[i++],
          n = a >> 7,
          h = 1 << 1 + (7 & a);
        t[i++], t[i++];
        var o = null,
          l = null;
        n && (o = i, l = h, i += 3 * h);
        var m = !0,
          u = [],
          c = 0,
          _ = null,
          d = 0,
          f = null;
        for (this.width = s, this.height = r; m && i < t.length;) switch (t[i++]) {
          case 33:
            switch (t[i++]) {
              case 255:
                if (11 !== t[i] || 78 == t[i + 1] && 69 == t[i + 2] && 84 == t[i + 3] && 83 == t[i + 4] && 67 == t[i + 5] && 65 == t[i + 6] && 80 == t[i + 7] && 69 == t[i + 8] && 50 == t[i + 9] && 46 == t[i + 10] && 48 == t[i + 11] && 3 == t[i + 12] && 1 == t[i + 13] && 0 == t[i + 16]) i += 14, f = t[i++] | t[i++] << 8, i++;else for (i += 12;;) {
                  if (!((v = t[i++]) >= 0)) throw Error("Invalid block size");
                  if (0 === v) break;
                  i += v;
                }
                break;
              case 249:
                if (4 !== t[i++] || 0 !== t[i + 4]) throw new Error("Invalid graphics extension block.");
                var p = t[i++];
                c = t[i++] | t[i++] << 8, _ = t[i++], 1 & p || (_ = null), d = p >> 2 & 7, i++;
                break;
              case 254:
                for (;;) {
                  if (!((v = t[i++]) >= 0)) throw Error("Invalid block size");
                  if (0 === v) break;
                  i += v;
                }
                break;
              default:
                throw new Error("Unknown graphic control label: 0x" + t[i - 1].toString(16));
            }
            break;
          case 44:
            var g = t[i++] | t[i++] << 8,
              b = t[i++] | t[i++] << 8,
              M = t[i++] | t[i++] << 8,
              w = t[i++] | t[i++] << 8,
              x = t[i++],
              y = x >> 6 & 1,
              S = 1 << 1 + (7 & x),
              k = o,
              B = l,
              A = !1;
            x >> 7 && (A = !0, k = i, B = S, i += 3 * S);
            var z = i;
            for (i++;;) {
              var v;
              if (!((v = t[i++]) >= 0)) throw Error("Invalid block size");
              if (0 === v) break;
              i += v;
            }
            u.push({
              x: g,
              y: b,
              width: M,
              height: w,
              has_local_palette: A,
              palette_offset: k,
              palette_size: B,
              data_offset: z,
              data_length: i - z,
              transparent_index: _,
              interlaced: !!y,
              delay: c,
              disposal: d
            });
            break;
          case 59:
            m = !1;
            break;
          default:
            throw new Error("Unknown gif block: 0x" + t[i - 1].toString(16));
        }
        this.numFrames = function () {
          return u.length;
        }, this.loopCount = function () {
          return f;
        }, this.frameInfo = function (t) {
          if (t < 0 || t >= u.length) throw new Error("Frame index out of range.");
          return u[t];
        }, this.decodeAndBlitFrameBGRA = function (i, r) {
          var a = this.frameInfo(i),
            n = a.width * a.height,
            h = new Uint8Array(n);
          e(t, a.data_offset, h, n);
          var o = a.palette_offset,
            l = a.transparent_index;
          null === l && (l = 256);
          var m = a.width,
            u = s - m,
            c = m,
            _ = 4 * (a.y * s + a.x),
            d = 4 * ((a.y + a.height) * s + a.x),
            f = _,
            p = 4 * u;
          !0 === a.interlaced && (p += 4 * s * 7);
          for (var g = 8, b = 0, M = h.length; b < M; ++b) {
            var w = h[b];
            if (0 === c && (c = m, (f += p) >= d && (p = 4 * u + 4 * s * (g - 1), f = _ + (m + u) * (g << 1), g >>= 1)), w === l) f += 4;else {
              var x = t[o + 3 * w],
                y = t[o + 3 * w + 1],
                S = t[o + 3 * w + 2];
              r[f++] = S, r[f++] = y, r[f++] = x, r[f++] = 255;
            }
            --c;
          }
        }, this.decodeAndBlitFrameRGBA = function (i, r) {
          var a = this.frameInfo(i),
            n = a.width * a.height,
            h = new Uint8Array(n);
          e(t, a.data_offset, h, n);
          var o = a.palette_offset,
            l = a.transparent_index;
          null === l && (l = 256);
          var m = a.width,
            u = s - m,
            c = m,
            _ = 4 * (a.y * s + a.x),
            d = 4 * ((a.y + a.height) * s + a.x),
            f = _,
            p = 4 * u;
          !0 === a.interlaced && (p += 4 * s * 7);
          for (var g = 8, b = 0, M = h.length; b < M; ++b) {
            var w = h[b];
            if (0 === c && (c = m, (f += p) >= d && (p = 4 * u + 4 * s * (g - 1), f = _ + (m + u) * (g << 1), g >>= 1)), w === l) f += 4;else {
              var x = t[o + 3 * w],
                y = t[o + 3 * w + 1],
                S = t[o + 3 * w + 2];
              r[f++] = x, r[f++] = y, r[f++] = S, r[f++] = 255;
            }
            --c;
          }
        };
      };
    } catch (t) {}
  },
  93046(t, i, e) {
    e.r(i), e.d(i, {
      default: () => a
    });
    var s = e(33058),
      r = e(36274);
    function a() {
      return {
        mime: "image/gif",
        encode: async t => {
          const i = new r.BitmapImage(t);
          r.GifUtil.quantizeDekker(i, 256);
          const e = new r.GifFrame(t),
            s = new r.GifCodec();
          return (await s.encodeGif([e], {})).buffer;
        },
        decode: t => {
          const i = new s.GifReader(t),
            e = Buffer.alloc(i.width * i.height * 4);
          return i.decodeAndBlitFrameRGBA(0, e), {
            data: e,
            width: i.width,
            height: i.height
          };
        }
      };
    }
  }