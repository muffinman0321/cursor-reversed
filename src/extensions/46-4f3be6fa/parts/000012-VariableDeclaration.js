var ut = class {
        constructor(t, i, e) {
          a(this, "index"), a(this, "color"), a(this, "distance"), this.index = t, this.color = i, this.distance = e;
        }
      },
      ct = class extends K {
        constructor(t, i = 256, e = 2) {
          super(), a(this, "_colors"), a(this, "_initialDistance"), a(this, "_distanceIncrement"), a(this, "_histogram"), a(this, "_distance"), this._distance = t, this._colors = i, this._histogram = new mt(e, i), this._initialDistance = .01, this._distanceIncrement = .005;
        }
        sample(t) {
          this._histogram.sample(t);
        }
        *quantize() {
          const t = this._histogram.getImportanceSortedColorsIDXI32();
          if (0 === t.length) throw new Error("No colors in image");
          yield* this._buildPalette(t);
        }
        *_buildPalette(t) {
          const i = new X(),
            e = i.getPointContainer().getPointArray(),
            s = new Array(t.length);
          for (let i = 0; i < t.length; i++) e.push($.createByUint32(t[i])), s[i] = 1;
          const r = e.length,
            a = [];
          let n = r,
            h = this._initialDistance;
          const o = new et(n - this._colors, 99);
          for (; n > this._colors;) {
            a.length = 0;
            for (let t = 0; t < r; t++) {
              if (o.shouldNotify(r - n) && (yield {
                progress: o.progress
              }), 0 === s[t]) continue;
              const i = e[t];
              for (let o = t + 1; o < r; o++) {
                if (0 === s[o]) continue;
                const t = e[o],
                  r = this._distance.calculateNormalized(i, t);
                r < h && (a.push(new ut(o, t, r)), s[o] = 0, n--);
              }
            }
            h += n > 3 * this._colors ? this._initialDistance : this._distanceIncrement;
          }
          if (n < this._colors) {
            M(a, (t, i) => i.distance - t.distance);
            let t = 0;
            for (; n < this._colors && t < a.length;) {
              s[a[t].index] = 1, n++, t++;
            }
          }
          let l = e.length;
          for (let t = l - 1; t >= 0; t--) 0 === s[t] && (t !== l - 1 && (e[t] = e[l - 1]), --l);
          e.length = l, i.sort(), yield {
            palette: i,
            progress: 100
          };
        }
      };
    function _t(t) {
      const i = [];
      for (let e = 0; e < t; e++) i[e] = 0;
      return i;
    }
    function dt(t, i, e, s) {
      const r = new Array(t);
      for (let a = 0; a < t; a++) {
        r[a] = new Array(i);
        for (let t = 0; t < i; t++) {
          r[a][t] = new Array(e);
          for (let i = 0; i < e; i++) {
            r[a][t][i] = new Array(s);
            for (let e = 0; e < s; e++) r[a][t][i][e] = 0;
          }
        }
      }
      return r;
    }
    function ft(t, i, e) {
      const s = new Array(t);
      for (let r = 0; r < t; r++) {
        s[r] = new Array(i);
        for (let t = 0; t < i; t++) {
          s[r][t] = new Array(e);
          for (let i = 0; i < e; i++) s[r][t][i] = 0;
        }
      }
      return s;
    }
    function pt(t, i, e, s, r) {
      for (let a = 0; a < i; a++) {
        t[a] = [];
        for (let i = 0; i < e; i++) {
          t[a][i] = [];
          for (let e = 0; e < s; e++) t[a][i][e] = r;
        }
      }
    }
    function gt(t, i, e) {
      for (let s = 0; s < i; s++) t[s] = e;
    }
    var bt = class {
        constructor() {
          a(this, "redMinimum"), a(this, "redMaximum"), a(this, "greenMinimum"), a(this, "greenMaximum"), a(this, "blueMinimum"), a(this, "blueMaximum"), a(this, "volume"), a(this, "alphaMinimum"), a(this, "alphaMaximum");
        }
      },
      Mt = class extends K {
        constructor(t, i = 256, e = 5) {
          super(), a(this, "_reds"), a(this, "_greens"), a(this, "_blues"), a(this, "_alphas"), a(this, "_sums"), a(this, "_weights"), a(this, "_momentsRed"), a(this, "_momentsGreen"), a(this, "_momentsBlue"), a(this, "_momentsAlpha"), a(this, "_moments"), a(this, "_table"), a(this, "_pixels"), a(this, "_cubes"), a(this, "_colors"), a(this, "_significantBitsPerChannel"), a(this, "_maxSideIndex"), a(this, "_alphaMaxSideIndex"), a(this, "_sideSize"), a(this, "_alphaSideSize"), a(this, "_distance"), this._distance = t, this._setQuality(e), this._initialize(i);
        }
        sample(t) {
          const i = t.getPointArray();
          for (let t = 0, e = i.length; t < e; t++) this._addColor(i[t]);
          this._pixels = this._pixels.concat(i);
        }
        *quantize() {
          yield* this._preparePalette();
          const t = new X();
          for (let i = 0; i < this._colors; i++) if (this._sums[i] > 0) {
            const e = this._sums[i],
              s = this._reds[i] / e,
              r = this._greens[i] / e,
              a = this._blues[i] / e,
              n = this._alphas[i] / e,
              h = $.createByRGBA(0 | s, 0 | r, 0 | a, 0 | n);
            t.add(h);
          }
          t.sort(), yield {
            palette: t,
            progress: 100
          };
        }
        *_preparePalette() {
          yield* this._calculateMoments();
          let t = 0;
          const i = _t(this._colors);
          for (let e = 1; e < this._colors; ++e) {
            this._cut(this._cubes[t], this._cubes[e]) ? (i[t] = this._cubes[t].volume > 1 ? this._calculateVariance(this._cubes[t]) : 0, i[e] = this._cubes[e].volume > 1 ? this._calculateVariance(this._cubes[e]) : 0) : (i[t] = 0, e--), t = 0;
            let s = i[0];
            for (let r = 1; r <= e; ++r) i[r] > s && (s = i[r], t = r);
            if (s <= 0) {
              this._colors = e + 1;
              break;
            }
          }
          const e = [],
            s = [],
            r = [],
            a = [];
          for (let t = 0; t < this._colors; ++t) {
            const i = Mt._volume(this._cubes[t], this._weights);
            i > 0 ? (e[t] = Mt._volume(this._cubes[t], this._momentsRed) / i | 0, s[t] = Mt._volume(this._cubes[t], this._momentsGreen) / i | 0, r[t] = Mt._volume(this._cubes[t], this._momentsBlue) / i | 0, a[t] = Mt._volume(this._cubes[t], this._momentsAlpha) / i | 0) : (e[t] = 0, s[t] = 0, r[t] = 0, a[t] = 0);
          }
          this._reds = _t(this._colors + 1), this._greens = _t(this._colors + 1), this._blues = _t(this._colors + 1), this._alphas = _t(this._colors + 1), this._sums = _t(this._colors + 1);
          for (let t = 0, i = this._pixels.length; t < i; t++) {
            const i = this._pixels[t];
            let n = -1,
              h = Number.MAX_VALUE;
            for (let t = 0; t < this._colors; t++) {
              const o = e[t],
                l = s[t],
                m = r[t],
                u = a[t],
                c = this._distance.calculateRaw(o, l, m, u, i.r, i.g, i.b, i.a);
              c < h && (h = c, n = t);
            }
            this._reds[n] += i.r, this._greens[n] += i.g, this._blues[n] += i.b, this._alphas[n] += i.a, this._sums[n]++;
          }
        }
        _addColor(t) {
          const i = 8 - this._significantBitsPerChannel,
            e = 1 + (t.r >> i),
            s = 1 + (t.g >> i),
            r = 1 + (t.b >> i),
            a = 1 + (t.a >> i);
          this._weights[a][e][s][r]++, this._momentsRed[a][e][s][r] += t.r, this._momentsGreen[a][e][s][r] += t.g, this._momentsBlue[a][e][s][r] += t.b, this._momentsAlpha[a][e][s][r] += t.a, this._moments[a][e][s][r] += this._table[t.r] + this._table[t.g] + this._table[t.b] + this._table[t.a];
        }
        *_calculateMoments() {
          const t = [],
            i = [],
            e = [],
            s = [],
            r = [],
            a = [],
            n = ft(this._sideSize, this._sideSize, this._sideSize),
            h = ft(this._sideSize, this._sideSize, this._sideSize),
            o = ft(this._sideSize, this._sideSize, this._sideSize),
            l = ft(this._sideSize, this._sideSize, this._sideSize),
            m = ft(this._sideSize, this._sideSize, this._sideSize),
            u = ft(this._sideSize, this._sideSize, this._sideSize);
          let c = 0;
          const _ = new et(this._alphaMaxSideIndex * this._maxSideIndex, 99);
          for (let d = 1; d <= this._alphaMaxSideIndex; ++d) {
            pt(n, this._sideSize, this._sideSize, this._sideSize, 0), pt(h, this._sideSize, this._sideSize, this._sideSize, 0), pt(o, this._sideSize, this._sideSize, this._sideSize, 0), pt(l, this._sideSize, this._sideSize, this._sideSize, 0), pt(m, this._sideSize, this._sideSize, this._sideSize, 0), pt(u, this._sideSize, this._sideSize, this._sideSize, 0);
            for (let f = 1; f <= this._maxSideIndex; ++f, ++c) {
              _.shouldNotify(c) && (yield {
                progress: _.progress
              }), gt(t, this._sideSize, 0), gt(i, this._sideSize, 0), gt(e, this._sideSize, 0), gt(s, this._sideSize, 0), gt(r, this._sideSize, 0), gt(a, this._sideSize, 0);
              for (let c = 1; c <= this._maxSideIndex; ++c) {
                let _ = 0,
                  p = 0,
                  g = 0,
                  b = 0,
                  M = 0,
                  w = 0;
                for (let x = 1; x <= this._maxSideIndex; ++x) _ += this._weights[d][f][c][x], p += this._momentsRed[d][f][c][x], g += this._momentsGreen[d][f][c][x], b += this._momentsBlue[d][f][c][x], M += this._momentsAlpha[d][f][c][x], w += this._moments[d][f][c][x], t[x] += _, i[x] += p, e[x] += g, s[x] += b, r[x] += M, a[x] += w, n[f][c][x] = n[f - 1][c][x] + t[x], h[f][c][x] = h[f - 1][c][x] + i[x], o[f][c][x] = o[f - 1][c][x] + e[x], l[f][c][x] = l[f - 1][c][x] + s[x], m[f][c][x] = m[f - 1][c][x] + r[x], u[f][c][x] = u[f - 1][c][x] + a[x], this._weights[d][f][c][x] = this._weights[d - 1][f][c][x] + n[f][c][x], this._momentsRed[d][f][c][x] = this._momentsRed[d - 1][f][c][x] + h[f][c][x], this._momentsGreen[d][f][c][x] = this._momentsGreen[d - 1][f][c][x] + o[f][c][x], this._momentsBlue[d][f][c][x] = this._momentsBlue[d - 1][f][c][x] + l[f][c][x], this._momentsAlpha[d][f][c][x] = this._momentsAlpha[d - 1][f][c][x] + m[f][c][x], this._moments[d][f][c][x] = this._moments[d - 1][f][c][x] + u[f][c][x];
              }
            }
          }
        }
        static _volumeFloat(t, i) {
          return i[t.alphaMaximum][t.redMaximum][t.greenMaximum][t.blueMaximum] - i[t.alphaMaximum][t.redMaximum][t.greenMinimum][t.blueMaximum] - i[t.alphaMaximum][t.redMinimum][t.greenMaximum][t.blueMaximum] + i[t.alphaMaximum][t.redMinimum][t.greenMinimum][t.blueMaximum] - i[t.alphaMinimum][t.redMaximum][t.greenMaximum][t.blueMaximum] + i[t.alphaMinimum][t.redMaximum][t.greenMinimum][t.blueMaximum] + i[t.alphaMinimum][t.redMinimum][t.greenMaximum][t.blueMaximum] - i[t.alphaMinimum][t.redMinimum][t.greenMinimum][t.blueMaximum] - (i[t.alphaMaximum][t.redMaximum][t.greenMaximum][t.blueMinimum] - i[t.alphaMinimum][t.redMaximum][t.greenMaximum][t.blueMinimum] - i[t.alphaMaximum][t.redMaximum][t.greenMinimum][t.blueMinimum] + i[t.alphaMinimum][t.redMaximum][t.greenMinimum][t.blueMinimum] - i[t.alphaMaximum][t.redMinimum][t.greenMaximum][t.blueMinimum] + i[t.alphaMinimum][t.redMinimum][t.greenMaximum][t.blueMinimum] + i[t.alphaMaximum][t.redMinimum][t.greenMinimum][t.blueMinimum] - i[t.alphaMinimum][t.redMinimum][t.greenMinimum][t.blueMinimum]);
        }
        static _volume(t, i) {
          return 0 | Mt._volumeFloat(t, i);
        }
        static _top(t, i, e, s) {
          let r;
          switch (i) {
            case Mt._alpha:
              r = s[e][t.redMaximum][t.greenMaximum][t.blueMaximum] - s[e][t.redMaximum][t.greenMinimum][t.blueMaximum] - s[e][t.redMinimum][t.greenMaximum][t.blueMaximum] + s[e][t.redMinimum][t.greenMinimum][t.blueMaximum] - (s[e][t.redMaximum][t.greenMaximum][t.blueMinimum] - s[e][t.redMaximum][t.greenMinimum][t.blueMinimum] - s[e][t.redMinimum][t.greenMaximum][t.blueMinimum] + s[e][t.redMinimum][t.greenMinimum][t.blueMinimum]);
              break;
            case Mt._red:
              r = s[t.alphaMaximum][e][t.greenMaximum][t.blueMaximum] - s[t.alphaMaximum][e][t.greenMinimum][t.blueMaximum] - s[t.alphaMinimum][e][t.greenMaximum][t.blueMaximum] + s[t.alphaMinimum][e][t.greenMinimum][t.blueMaximum] - (s[t.alphaMaximum][e][t.greenMaximum][t.blueMinimum] - s[t.alphaMaximum][e][t.greenMinimum][t.blueMinimum] - s[t.alphaMinimum][e][t.greenMaximum][t.blueMinimum] + s[t.alphaMinimum][e][t.greenMinimum][t.blueMinimum]);
              break;
            case Mt._green:
              r = s[t.alphaMaximum][t.redMaximum][e][t.blueMaximum] - s[t.alphaMaximum][t.redMinimum][e][t.blueMaximum] - s[t.alphaMinimum][t.redMaximum][e][t.blueMaximum] + s[t.alphaMinimum][t.redMinimum][e][t.blueMaximum] - (s[t.alphaMaximum][t.redMaximum][e][t.blueMinimum] - s[t.alphaMaximum][t.redMinimum][e][t.blueMinimum] - s[t.alphaMinimum][t.redMaximum][e][t.blueMinimum] + s[t.alphaMinimum][t.redMinimum][e][t.blueMinimum]);
              break;
            case Mt._blue:
              r = s[t.alphaMaximum][t.redMaximum][t.greenMaximum][e] - s[t.alphaMaximum][t.redMaximum][t.greenMinimum][e] - s[t.alphaMaximum][t.redMinimum][t.greenMaximum][e] + s[t.alphaMaximum][t.redMinimum][t.greenMinimum][e] - (s[t.alphaMinimum][t.redMaximum][t.greenMaximum][e] - s[t.alphaMinimum][t.redMaximum][t.greenMinimum][e] - s[t.alphaMinimum][t.redMinimum][t.greenMaximum][e] + s[t.alphaMinimum][t.redMinimum][t.greenMinimum][e]);
              break;
            default:
              throw new Error("impossible");
          }
          return 0 | r;
        }
        static _bottom(t, i, e) {
          switch (i) {
            case Mt._alpha:
              return -e[t.alphaMinimum][t.redMaximum][t.greenMaximum][t.blueMaximum] + e[t.alphaMinimum][t.redMaximum][t.greenMinimum][t.blueMaximum] + e[t.alphaMinimum][t.redMinimum][t.greenMaximum][t.blueMaximum] - e[t.alphaMinimum][t.redMinimum][t.greenMinimum][t.blueMaximum] - (-e[t.alphaMinimum][t.redMaximum][t.greenMaximum][t.blueMinimum] + e[t.alphaMinimum][t.redMaximum][t.greenMinimum][t.blueMinimum] + e[t.alphaMinimum][t.redMinimum][t.greenMaximum][t.blueMinimum] - e[t.alphaMinimum][t.redMinimum][t.greenMinimum][t.blueMinimum]);
            case Mt._red:
              return -e[t.alphaMaximum][t.redMinimum][t.greenMaximum][t.blueMaximum] + e[t.alphaMaximum][t.redMinimum][t.greenMinimum][t.blueMaximum] + e[t.alphaMinimum][t.redMinimum][t.greenMaximum][t.blueMaximum] - e[t.alphaMinimum][t.redMinimum][t.greenMinimum][t.blueMaximum] - (-e[t.alphaMaximum][t.redMinimum][t.greenMaximum][t.blueMinimum] + e[t.alphaMaximum][t.redMinimum][t.greenMinimum][t.blueMinimum] + e[t.alphaMinimum][t.redMinimum][t.greenMaximum][t.blueMinimum] - e[t.alphaMinimum][t.redMinimum][t.greenMinimum][t.blueMinimum]);
            case Mt._green:
              return -e[t.alphaMaximum][t.redMaximum][t.greenMinimum][t.blueMaximum] + e[t.alphaMaximum][t.redMinimum][t.greenMinimum][t.blueMaximum] + e[t.alphaMinimum][t.redMaximum][t.greenMinimum][t.blueMaximum] - e[t.alphaMinimum][t.redMinimum][t.greenMinimum][t.blueMaximum] - (-e[t.alphaMaximum][t.redMaximum][t.greenMinimum][t.blueMinimum] + e[t.alphaMaximum][t.redMinimum][t.greenMinimum][t.blueMinimum] + e[t.alphaMinimum][t.redMaximum][t.greenMinimum][t.blueMinimum] - e[t.alphaMinimum][t.redMinimum][t.greenMinimum][t.blueMinimum]);
            case Mt._blue:
              return -e[t.alphaMaximum][t.redMaximum][t.greenMaximum][t.blueMinimum] + e[t.alphaMaximum][t.redMaximum][t.greenMinimum][t.blueMinimum] + e[t.alphaMaximum][t.redMinimum][t.greenMaximum][t.blueMinimum] - e[t.alphaMaximum][t.redMinimum][t.greenMinimum][t.blueMinimum] - (-e[t.alphaMinimum][t.redMaximum][t.greenMaximum][t.blueMinimum] + e[t.alphaMinimum][t.redMaximum][t.greenMinimum][t.blueMinimum] + e[t.alphaMinimum][t.redMinimum][t.greenMaximum][t.blueMinimum] - e[t.alphaMinimum][t.redMinimum][t.greenMinimum][t.blueMinimum]);
            default:
              return 0;
          }
        }
        _calculateVariance(t) {
          const i = Mt._volume(t, this._momentsRed),
            e = Mt._volume(t, this._momentsGreen),
            s = Mt._volume(t, this._momentsBlue),
            r = Mt._volume(t, this._momentsAlpha);
          return Mt._volumeFloat(t, this._moments) - (i * i + e * e + s * s + r * r) / Mt._volume(t, this._weights);
        }
        _maximize(t, i, e, s, r, a, n, h, o) {
          const l = 0 | Mt._bottom(t, i, this._momentsRed),
            m = 0 | Mt._bottom(t, i, this._momentsGreen),
            u = 0 | Mt._bottom(t, i, this._momentsBlue),
            c = 0 | Mt._bottom(t, i, this._momentsAlpha),
            _ = 0 | Mt._bottom(t, i, this._weights);
          let d = 0,
            f = -1;
          for (let p = e; p < s; ++p) {
            let e = l + Mt._top(t, i, p, this._momentsRed),
              s = m + Mt._top(t, i, p, this._momentsGreen),
              g = u + Mt._top(t, i, p, this._momentsBlue),
              b = c + Mt._top(t, i, p, this._momentsAlpha),
              M = _ + Mt._top(t, i, p, this._weights);
            if (0 !== M) {
              let t = e * e + s * s + g * g + b * b,
                i = t / M;
              e = r - e, s = a - s, g = n - g, b = h - b, M = o - M, 0 !== M && (t = e * e + s * s + g * g + b * b, i += t / M, i > d && (d = i, f = p));
            }
          }
          return {
            max: d,
            position: f
          };
        }
        _cut(t, i) {
          let e;
          const s = Mt._volume(t, this._momentsRed),
            r = Mt._volume(t, this._momentsGreen),
            a = Mt._volume(t, this._momentsBlue),
            n = Mt._volume(t, this._momentsAlpha),
            h = Mt._volume(t, this._weights),
            o = this._maximize(t, Mt._red, t.redMinimum + 1, t.redMaximum, s, r, a, n, h),
            l = this._maximize(t, Mt._green, t.greenMinimum + 1, t.greenMaximum, s, r, a, n, h),
            m = this._maximize(t, Mt._blue, t.blueMinimum + 1, t.blueMaximum, s, r, a, n, h),
            u = this._maximize(t, Mt._alpha, t.alphaMinimum + 1, t.alphaMaximum, s, r, a, n, h);
          if (u.max >= o.max && u.max >= l.max && u.max >= m.max) {
            if (e = Mt._alpha, u.position < 0) return !1;
          } else e = o.max >= u.max && o.max >= l.max && o.max >= m.max ? Mt._red : l.max >= u.max && l.max >= o.max && l.max >= m.max ? Mt._green : Mt._blue;
          switch (i.redMaximum = t.redMaximum, i.greenMaximum = t.greenMaximum, i.blueMaximum = t.blueMaximum, i.alphaMaximum = t.alphaMaximum, e) {
            case Mt._red:
              i.redMinimum = t.redMaximum = o.position, i.greenMinimum = t.greenMinimum, i.blueMinimum = t.blueMinimum, i.alphaMinimum = t.alphaMinimum;
              break;
            case Mt._green:
              i.greenMinimum = t.greenMaximum = l.position, i.redMinimum = t.redMinimum, i.blueMinimum = t.blueMinimum, i.alphaMinimum = t.alphaMinimum;
              break;
            case Mt._blue:
              i.blueMinimum = t.blueMaximum = m.position, i.redMinimum = t.redMinimum, i.greenMinimum = t.greenMinimum, i.alphaMinimum = t.alphaMinimum;
              break;
            case Mt._alpha:
              i.alphaMinimum = t.alphaMaximum = u.position, i.blueMinimum = t.blueMinimum, i.redMinimum = t.redMinimum, i.greenMinimum = t.greenMinimum;
          }
          return t.volume = (t.redMaximum - t.redMinimum) * (t.greenMaximum - t.greenMinimum) * (t.blueMaximum - t.blueMinimum) * (t.alphaMaximum - t.alphaMinimum), i.volume = (i.redMaximum - i.redMinimum) * (i.greenMaximum - i.greenMinimum) * (i.blueMaximum - i.blueMinimum) * (i.alphaMaximum - i.alphaMinimum), !0;
        }
        _initialize(t) {
          this._colors = t, this._cubes = [];
          for (let i = 0; i < t; i++) this._cubes[i] = new bt();
          this._cubes[0].redMinimum = 0, this._cubes[0].greenMinimum = 0, this._cubes[0].blueMinimum = 0, this._cubes[0].alphaMinimum = 0, this._cubes[0].redMaximum = this._maxSideIndex, this._cubes[0].greenMaximum = this._maxSideIndex, this._cubes[0].blueMaximum = this._maxSideIndex, this._cubes[0].alphaMaximum = this._alphaMaxSideIndex, this._weights = dt(this._alphaSideSize, this._sideSize, this._sideSize, this._sideSize), this._momentsRed = dt(this._alphaSideSize, this._sideSize, this._sideSize, this._sideSize), this._momentsGreen = dt(this._alphaSideSize, this._sideSize, this._sideSize, this._sideSize), this._momentsBlue = dt(this._alphaSideSize, this._sideSize, this._sideSize, this._sideSize), this._momentsAlpha = dt(this._alphaSideSize, this._sideSize, this._sideSize, this._sideSize), this._moments = dt(this._alphaSideSize, this._sideSize, this._sideSize, this._sideSize), this._table = [];
          for (let t = 0; t < 256; ++t) this._table[t] = t * t;
          this._pixels = [];
        }
        _setQuality(t = 5) {
          this._significantBitsPerChannel = t, this._maxSideIndex = 1 << this._significantBitsPerChannel, this._alphaMaxSideIndex = this._maxSideIndex, this._sideSize = this._maxSideIndex + 1, this._alphaSideSize = this._alphaMaxSideIndex + 1;
        }
      },
      wt = Mt;
    a(wt, "_alpha", 3), a(wt, "_red", 2), a(wt, "_green", 1), a(wt, "_blue", 0);
    var xt = {};
    r(xt, {
      AbstractImageQuantizer: () => yt,
      ErrorDiffusionArray: () => Bt,
      ErrorDiffusionArrayKernel: () => kt,
      ErrorDiffusionRiemersma: () => Et,
      NearestColor: () => St
    });
    var yt = class {
        quantizeSync(t, i) {
          for (const e of this.quantize(t, i)) if (e.pointContainer) return e.pointContainer;
          throw new Error("unreachable");
        }
      },
      St = class extends yt {
        constructor(t) {
          super(), a(this, "_distance"), this._distance = t;
        }
        *quantize(t, i) {
          const e = t.getPointArray(),
            s = t.getWidth(),
            r = t.getHeight(),
            a = new et(r, 99);
          for (let t = 0; t < r; t++) {
            a.shouldNotify(t) && (yield {
              progress: a.progress
            });
            for (let r = 0, a = t * s; r < s; r++, a++) {
              const t = e[a];
              t.from(i.getNearestColor(this._distance, t));
            }
          }
          yield {
            pointContainer: t,
            progress: 100
          };
        }
      },
      kt = (t => (t[t.FloydSteinberg = 0] = "FloydSteinberg", t[t.FalseFloydSteinberg = 1] = "FalseFloydSteinberg", t[t.Stucki = 2] = "Stucki", t[t.Atkinson = 3] = "Atkinson", t[t.Jarvis = 4] = "Jarvis", t[t.Burkes = 5] = "Burkes", t[t.Sierra = 6] = "Sierra", t[t.TwoSierra = 7] = "TwoSierra", t[t.SierraLite = 8] = "SierraLite", t))(kt || {}),
      Bt = class extends yt {
        constructor(t, i, e = !0, s = 0, r = !1) {
          super(), a(this, "_minColorDistance"), a(this, "_serpentine"), a(this, "_kernel"), a(this, "_calculateErrorLikeGIMP"), a(this, "_distance"), this._setKernel(i), this._distance = t, this._minColorDistance = s, this._serpentine = e, this._calculateErrorLikeGIMP = r;
        }
        *quantize(t, i) {
          const e = t.getPointArray(),
            s = new $(),
            r = t.getWidth(),
            a = t.getHeight(),
            n = [];
          let h = 1,
            o = 1;
          for (const t of this._kernel) {
            const i = t[2] + 1;
            o < i && (o = i);
          }
          for (let t = 0; t < o; t++) this._fillErrorLine(n[t] = [], r);
          const l = new et(a, 99);
          for (let t = 0; t < a; t++) {
            l.shouldNotify(t) && (yield {
              progress: l.progress
            }), this._serpentine && (h *= -1);
            const o = t * r,
              m = 1 === h ? 0 : r - 1,
              u = 1 === h ? r : -1;
            this._fillErrorLine(n[0], r), n.push(n.shift());
            const c = n[0];
            for (let l = m, _ = o + m; l !== u; l += h, _ += h) {
              const o = e[_],
                m = c[l];
              s.from(o);
              const u = $.createByRGBA(g(o.r + m[0]), g(o.g + m[1]), g(o.b + m[2]), g(o.a + m[3])),
                d = i.getNearestColor(this._distance, u);
              if (o.from(d), this._minColorDistance) {
                if (this._distance.calculateNormalized(s, d) < this._minColorDistance) continue;
              }
              let f, p, b, M;
              this._calculateErrorLikeGIMP ? (f = u.r - d.r, p = u.g - d.g, b = u.b - d.b, M = u.a - d.a) : (f = s.r - d.r, p = s.g - d.g, b = s.b - d.b, M = s.a - d.a);
              const w = 1 === h ? 0 : this._kernel.length - 1,
                x = 1 === h ? this._kernel.length : -1;
              for (let i = w; i !== x; i += h) {
                const e = this._kernel[i][1] * h,
                  s = this._kernel[i][2];
                if (e + l >= 0 && e + l < r && s + t >= 0 && s + t < a) {
                  const t = this._kernel[i][0],
                    r = n[s][e + l];
                  r[0] += f * t, r[1] += p * t, r[2] += b * t, r[3] += M * t;
                }
              }
            }
          }
          yield {
            pointContainer: t,
            progress: 100
          };
        }
        _fillErrorLine(t, i) {
          t.length > i && (t.length = i);
          const e = t.length;
          for (let i = 0; i < e; i++) {
            const e = t[i];
            e[0] = e[1] = e[2] = e[3] = 0;
          }
          for (let s = e; s < i; s++) t[s] = [0, 0, 0, 0];
        }
        _setKernel(t) {
          switch (t) {
            case 0:
              this._kernel = [[7 / 16, 1, 0], [3 / 16, -1, 1], [5 / 16, 0, 1], [1 / 16, 1, 1]];
              break;
            case 1:
              this._kernel = [[3 / 8, 1, 0], [3 / 8, 0, 1], [2 / 8, 1, 1]];
              break;
            case 2:
              this._kernel = [[8 / 42, 1, 0], [4 / 42, 2, 0], [2 / 42, -2, 1], [4 / 42, -1, 1], [8 / 42, 0, 1], [4 / 42, 1, 1], [2 / 42, 2, 1], [1 / 42, -2, 2], [2 / 42, -1, 2], [4 / 42, 0, 2], [2 / 42, 1, 2], [1 / 42, 2, 2]];
              break;
            case 3:
              this._kernel = [[1 / 8, 1, 0], [1 / 8, 2, 0], [1 / 8, -1, 1], [1 / 8, 0, 1], [1 / 8, 1, 1], [1 / 8, 0, 2]];
              break;
            case 4:
              this._kernel = [[7 / 48, 1, 0], [5 / 48, 2, 0], [3 / 48, -2, 1], [5 / 48, -1, 1], [7 / 48, 0, 1], [5 / 48, 1, 1], [3 / 48, 2, 1], [1 / 48, -2, 2], [3 / 48, -1, 2], [5 / 48, 0, 2], [3 / 48, 1, 2], [1 / 48, 2, 2]];
              break;
            case 5:
              this._kernel = [[.25, 1, 0], [4 / 32, 2, 0], [2 / 32, -2, 1], [4 / 32, -1, 1], [.25, 0, 1], [4 / 32, 1, 1], [2 / 32, 2, 1]];
              break;
            case 6:
              this._kernel = [[5 / 32, 1, 0], [3 / 32, 2, 0], [2 / 32, -2, 1], [4 / 32, -1, 1], [5 / 32, 0, 1], [4 / 32, 1, 1], [2 / 32, 2, 1], [2 / 32, -1, 2], [3 / 32, 0, 2], [2 / 32, 1, 2]];
              break;
            case 7:
              this._kernel = [[.25, 1, 0], [3 / 16, 2, 0], [1 / 16, -2, 1], [2 / 16, -1, 1], [3 / 16, 0, 1], [2 / 16, 1, 1], [1 / 16, 2, 1]];
              break;
            case 8:
              this._kernel = [[.5, 1, 0], [1 / 4, -1, 1], [1 / 4, 0, 1]];
              break;
            default:
              throw new Error(`ErrorDiffusionArray: unknown kernel = ${t}`);
          }
        }
      };
    function* At(t, i, e) {
      const s = Math.max(t, i),
        r = {
          width: t,
          height: i,
          level: Math.floor(Math.log(s) / Math.log(2) + 1),
          callback: e,
          tracker: new et(t * i, 99),
          index: 0,
          x: 0,
          y: 0
        };
      yield* zt(r, 1), vt(r, 0);
    }
    function* zt(t, i) {
      if (!(t.level < 1)) {
        switch (t.tracker.shouldNotify(t.index) && (yield {
          progress: t.tracker.progress
        }), t.level--, i) {
          case 2:
            yield* zt(t, 1), vt(t, 3), yield* zt(t, 2), vt(t, 4), yield* zt(t, 2), vt(t, 2), yield* zt(t, 4);
            break;
          case 3:
            yield* zt(t, 4), vt(t, 2), yield* zt(t, 3), vt(t, 1), yield* zt(t, 3), vt(t, 3), yield* zt(t, 1);
            break;
          case 1:
            yield* zt(t, 2), vt(t, 4), yield* zt(t, 1), vt(t, 3), yield* zt(t, 1), vt(t, 1), yield* zt(t, 3);
            break;
          case 4:
            yield* zt(t, 3), vt(t, 1), yield* zt(t, 4), vt(t, 2), yield* zt(t, 4), vt(t, 4), yield* zt(t, 2);
        }
        t.level++;
      }
    }
    function vt(t, i) {
      switch (t.x >= 0 && t.x < t.width && t.y >= 0 && t.y < t.height && (t.callback(t.x, t.y), t.index++), i) {
        case 2:
          t.x--;
          break;
        case 3:
          t.x++;
          break;
        case 1:
          t.y--;
          break;
        case 4:
          t.y++;
      }
    }
    var Et = class extends yt {
      constructor(t, i = 16, e = 1) {
        super(), a(this, "_distance"), a(this, "_weights"), a(this, "_errorQueueSize"), this._distance = t, this._errorQueueSize = i, this._weights = Et._createWeights(e, i);
      }
      *quantize(t, i) {
        const e = t.getPointArray(),
          s = t.getWidth(),
          r = t.getHeight(),
          a = [];
        let n = 0;
        for (let t = 0; t < this._errorQueueSize; t++) a[t] = {
          r: 0,
          g: 0,
          b: 0,
          a: 0
        };
        yield* At(s, r, (t, r) => {
          const h = e[t + r * s];
          let {
            r: o,
            g: l,
            b: m,
            a: u
          } = h;
          for (let t = 0; t < this._errorQueueSize; t++) {
            const i = this._weights[t],
              e = a[(t + n) % this._errorQueueSize];
            o += e.r * i, l += e.g * i, m += e.b * i, u += e.a * i;
          }
          const c = $.createByRGBA(g(o), g(l), g(m), g(u)),
            _ = i.getNearestColor(this._distance, c);
          n = (n + 1) % this._errorQueueSize;
          const d = (n + this._errorQueueSize - 1) % this._errorQueueSize;
          a[d].r = h.r - _.r, a[d].g = h.g - _.g, a[d].b = h.b - _.b, a[d].a = h.a - _.a, h.from(_);
        }), yield {
          pointContainer: t,
          progress: 100
        };
      }
      static _createWeights(t, i) {
        const e = [],
          s = Math.exp(Math.log(i) / (i - 1));
        for (let r = 0, a = 1; r < i; r++) e[r] = (a + .5 | 0) / i * t, a *= s;
        return e;
      }
    };
    r({}, {
      ssim: () => It
    });
    function It(t, i) {
      if (t.getHeight() !== i.getHeight() || t.getWidth() !== i.getWidth()) throw new Error("Images have different sizes!");
      const e = (.01 * 255) ** 2,
        s = (.03 * 255) ** 2;
      let r = 0,
        a = 0;
      return function (t, i, e) {
        const s = 8,
          r = t.getWidth(),
          a = t.getHeight();
        for (let n = 0; n < a; n += s) for (let h = 0; h < r; h += s) {
          const o = Math.min(s, r - h),
            l = Math.min(s, a - n),
            m = Gt(t, h, n, o, l),
            u = Gt(i, h, n, o, l);
          e(m, u, Rt(m), Rt(u));
        }
      }(t, i, (t, i, n, h) => {
        let o = 0,
          l = 0,
          m = 0;
        for (let e = 0; e < t.length; e++) l += (t[e] - n) ** 2, m += (i[e] - h) ** 2, o += (t[e] - n) * (i[e] - h);
        const u = t.length - 1;
        l /= u, m /= u, o /= u;
        a += (2 * n * h + e) * (2 * o + s) / ((n ** 2 + h ** 2 + e) * (l + m + s)), r++;
      }), a / r;
    }
    function Gt(t, i, e, s, r) {
      const a = t.getPointArray(),
        n = [];
      let h = 0;
      for (let o = e; o < e + r; o++) {
        const e = o * t.getWidth();
        for (let t = i; t < i + s; t++) {
          const i = a[e + t];
          n[h] = .2126 * i.r + .7152 * i.g + .0722 * i.b, h++;
        }
      }
      return n;
    }
    function Rt(t) {
      let i = 0;
      for (const e of t) i += e;
      return i / t.length;
    }
    "function" == typeof setImmediate ? setImmediate : "undefined" != typeof process && (null == process || process.nextTick);