function () {
          var t = 5,
            r = 6,
            a = 13,
            n = 14;
          function i(e) {
            var t = {
              c: new Int8Array(2 << e.u)
            };
            return function (e, t, r) {
              var a = [t, 3 * t + 18, 5 * t + 67, 7 * t + 276, r];
              e.o = t, e.w = (a[4] + 2 * t) / (2 * t + 1) + 1 | 0, e.v = Math.ceil(Math.log2(e.w)), e.t = 9, function (e, t) {
                for (var r = -t[4], a = 0; r <= t[4]; a++, r++) e[a] = r <= -t[3] ? -4 : r <= -t[2] ? -3 : r <= -t[1] ? -2 : r < -t[0] ? -1 : r <= t[0] ? 0 : r < t[1] ? 1 : r < t[2] ? 2 : r < t[3] ? 3 : 4;
              }(e.c, a);
            }(t, 0, e.g), t;
          }
          function o(e) {
            for (var t = [[], [], []], r = Math.max(2, e.w + 32 >>> 6), a = 0; a < 3; a++) for (var n = 0; n < 41; n++) t[a][n] = [r, 1];
            return t;
          }
          function s(e, t) {
            var r = 0,
              a = 8 - e.a;
            e.j, e.a;
            if (t) {
              if (t >= a) do {
                r <<= a, t -= a, r |= e[e.j] & (1 << a) - 1, e.j++, a = 8;
              } while (t >= 8);
              t && (r <<= t, a -= t, r |= e[e.j] >>> a & (1 << t) - 1), e.a = 8 - a;
            }
            return r;
          }
          function f(e, t, r, a, n, i, o, f) {
            null == f && (f = 0);
            var l,
              h,
              d,
              u,
              c,
              _,
              v = i + 1,
              w = v % 2,
              g = 0,
              b = a[n],
              p = a[n - 1],
              m = a[n - 2][v],
              k = p[v - 1],
              y = p[v],
              x = p[v + 1],
              A = b[v - 1],
              E = b[v + 1],
              I = Math.abs;
            if (w && (d = I(x - y), u = I(m - y), c = I(k - y)), w) {
              if (_ = (_ = d > c && u < d ? m + k : d < c && u < c ? m + x : x + k) + 2 * y >>> 2, f) return void (b[v] = _);
              l = t.t * t.c[e.g + y - m] + t.c[e.g + k - y];
            } else _ = y > k && y > x || y < k && y < x ? E + A + 2 * y >>> 2 : A + E >>> 1, l = t.t * t.c[e.g + y - k] + t.c[e.g + k - A];
            h = I(l);
            var B = function (e) {
              for (var t = -1, r = 0; !r; t++) r = e[e.j] >>> 7 - e.a & 1, e.a++, e.a &= 7, e.a || e.j++;
              return t;
            }(r);
            if (B < e.n - t.v - 1) {
              var U = function (e, t) {
                var r = 0;
                if (t < e) for (; r <= 14 && t << ++r < e;);
                return r;
              }(o[h][0], o[h][1]);
              g = s(r, U) + (B << U);
            } else g = s(r, t.v) + 1;
            g = 1 & g ? -1 - (g >>> 1) : g >>> 1, o[h][0] += I(g), o[h][1] == e.f && (o[h][0] >>>= 1, o[h][1] >>>= 1), o[h][1]++, _ = l < 0 ? _ - g : _ + g, e.i && (_ < 0 ? _ += t.w : _ > e.g && (_ -= t.w)), b[v] = _ >= 0 ? Math.min(_, e.g) : 0;
          }
          function l(e, t, r) {
            for (var a = e[0].length, n = t; n <= r; n++) e[n][0] = e[n - 1][1], e[n][a - 1] = e[n - 1][a - 2];
          }
          function h(e) {
            l(e, 7, 12), l(e, 2, 4), l(e, 15, 17);
          }
          function d(e, t, r, n, i, o, s, l, d, u, c, _, v) {
            for (var w = 0, g = 1, b = i < a && i > 4; g < e.m;) w < e.m && (f(e, t, r, n, i, w, s[d], e.h && (b && u || !b && (c || (w & _) == v))), f(e, t, r, n, o, w, s[d], e.h && (!b && u || b && (c || (w & _) == v))), w += 2), w > 8 && (f(e, t, r, n, i, g, l[d]), f(e, t, r, n, o, g, l[d]), g += 2);
            h(n);
          }
          function u(e, t, r, a, n, i) {
            d(e, t, r, a, 2, 7, n, i, 0, 0, 1, 0, 8), d(e, t, r, a, 8, 15, n, i, 1, 0, 1, 0, 8), d(e, t, r, a, 3, 9, n, i, 2, 1, 0, 3, 0), d(e, t, r, a, 10, 16, n, i, 0, 0, 0, 3, 2), d(e, t, r, a, 4, 11, n, i, 1, 0, 0, 3, 2), d(e, t, r, a, 12, 17, n, i, 2, 1, 0, 3, 0);
          }
          function c(e, t, r, a, n, i) {
            var o = i.length,
              s = e.l;
            n + 1 == e.s && (s = e.e - n * e.l);
            for (var f = 6 * e.e * a + n * e.l, l = 0; l < 6; l++) {
              for (var h = 0; h < s; h++) {
                var d,
                  u = i[l % o][h % o];
                d = 0 == u ? 2 + (l >>> 1) : 2 == u ? 15 + (l >>> 1) : 7 + l;
                var c = e.h ? (2 * h / 3 & 2147483646 | h % 3 & 1) + (h % 3 >>> 1) : h >>> 1;
                t[f + h] = r[d][c + 1];
              }
              f += e.e;
            }
          }
          e._decompressRAF = function (s, f) {
            var l = function (t) {
                var r = e._binBE.readUshort,
                  a = {
                    b: r(t, 0),
                    i: t[2],
                    C: t[3],
                    u: t[4],
                    q: r(t, 5),
                    k: r(t, 7),
                    e: r(t, 9),
                    l: r(t, 11),
                    s: t[13],
                    d: r(t, 14)
                  };
                if (18771 != a.b || a.i > 1 || a.q < 6 || a.q % 6 || a.e < 768 || a.e % 24 || 768 != a.l || a.k < a.l || a.k % a.l || a.k - a.e >= a.l || a.s > 16 || a.s != a.k / a.l || a.s != Math.ceil(a.e / a.l) || a.d != a.q / 6 || 12 != a.u && 14 != a.u && 16 != a.u || 16 != a.C && 0 != a.C) throw "Invalid data";
                if (0 == a.i) throw "Not implemented. We need this file!";
                return a.h = 16 == a.C, a.m = 0 | (a.h ? 2 * a.l / 3 : a.l >>> 1), a.A = a.m + 2, a.f = 64, a.g = (1 << a.u) - 1, a.n = 4 * a.u, a;
              }(s),
              d = function (t, r) {
                var a = new Array(r.s),
                  n = 4 * r.s,
                  i = 16 + n;
                12 & n && (i += 16 - (12 & n));
                for (var o = 0, s = 16; o < r.s; s += 4) {
                  var f = e._binBE.readUint(t, s);
                  a[o] = t.slice(i, i + f), a[o].j = 0, a[o].a = 0, i += f, o++;
                }
                if (i != t.length) throw "Invalid data";
                return a;
              }(s, l),
              _ = i(l),
              v = new Int16Array(l.e * l.q);
            null == f && (f = l.h ? [[1, 1, 0, 1, 1, 2], [1, 1, 2, 1, 1, 0], [2, 0, 1, 0, 2, 1], [1, 1, 2, 1, 1, 0], [1, 1, 0, 1, 1, 2], [0, 2, 1, 2, 0, 1]] : [[0, 1], [3, 2]]);
            for (var w = [[0, 3], [1, 4], [t, 11], [r, 12], [a, 16], [n, 17]], g = [], b = 0; b < 18; b++) g[b] = new Uint16Array(l.A);
            for (var p = 0; p < l.s; p++) {
              var m = o(_),
                k = o(_);
              for (b = 0; b < 18; b++) for (var y = 0; y < l.A; y++) g[b][y] = 0;
              for (var x = 0; x < l.d; x++) {
                u(l, _, d[p], g, m, k);
                for (b = 0; b < 6; b++) for (y = 0; y < l.A; y++) g[w[b][0]][y] = g[w[b][1]][y];
                c(l, v, g, x, p, f);
                for (b = 2; b < 18; b++) if (-1 == [t, r, a, n].indexOf(b)) for (y = 0; y < l.A; y++) g[b][y] = 0;
                h(g);
              }
            }
            return v;
          };
        }()