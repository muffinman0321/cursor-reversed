!function () {
          "use strict";

          var t = function () {
              function e(e) {
                this.message = "JPEG error: " + e;
              }
              return e.prototype = new Error(), e.prototype.name = "JpegError", e.constructor = e, e;
            }(),
            r = function () {
              var e = new Uint8Array([0, 1, 8, 16, 9, 2, 3, 10, 17, 24, 32, 25, 18, 11, 4, 5, 12, 19, 26, 33, 40, 48, 41, 34, 27, 20, 13, 6, 7, 14, 21, 28, 35, 42, 49, 56, 57, 50, 43, 36, 29, 22, 15, 23, 30, 37, 44, 51, 58, 59, 52, 45, 38, 31, 39, 46, 53, 60, 61, 54, 47, 55, 62, 63]),
                r = 4017,
                n = 799,
                i = 3406,
                o = 2276,
                s = 1567,
                f = 3784,
                l = 5793,
                h = 2896;
              function d(e) {
                null == e && (e = {}), null == e.w && (e.w = -1), this.V = e.n, this.N = e.w;
              }
              function u(e, t) {
                for (var r, a, n, i = 0, o = [], s = 16; s > 0 && !e[s - 1];) s--;
                o.push({
                  children: [],
                  index: 0
                });
                var f = o[0];
                for (r = 0; r < s; r++) {
                  for (a = 0; a < e[r]; a++) {
                    for ((f = o.pop()).children[f.index] = t[i]; f.index > 0;) f = o.pop();
                    for (f.index++, o.push(f); o.length <= r;) o.push(n = {
                      children: [],
                      index: 0
                    }), f.children[f.index] = n.children, f = n;
                    i++;
                  }
                  r + 1 < s && (o.push(n = {
                    children: [],
                    index: 0
                  }), f.children[f.index] = n.children, f = n);
                }
                return o[0].children;
              }
              function c(e, t, r) {
                return 64 * ((e.P + 1) * t + r);
              }
              function _(r, n, i, o, s, f, l, h, d, u) {
                null == u && (u = !1);
                var _,
                  v,
                  w,
                  b,
                  p,
                  m,
                  k,
                  y,
                  x,
                  A,
                  E,
                  I = i.m,
                  B = i.Z,
                  U = n,
                  z = 0,
                  D = 0,
                  S = 0,
                  M = 0,
                  F = 0,
                  C = 0;
                function N() {
                  if (D > 0) return D--, z >> D & 1;
                  if (255 === (z = r[n++])) {
                    var e = r[n++];
                    if (e) {
                      if (220 === e && u) {
                        var o = a(r, n += 2);
                        if (n += 2, o > 0 && o !== i.s) throw new DNLMarkerError("Found DNL marker (0xFFDC) while parsing scan data", o);
                      } else if (217 === e) {
                        if (u) {
                          var s = 8 * F;
                          if (s > 0 && s < i.s / 10) throw new DNLMarkerError("Found EOI marker (0xFFD9) while parsing scan data, possibly caused by incorrect `scanLines` parameter", s);
                        }
                        throw new EOIMarkerError("Found EOI marker (0xFFD9) while parsing scan data");
                      }
                      throw new t("unexpected marker");
                    }
                  }
                  return D = 7, z >>> 7;
                }
                function O(e) {
                  for (var r = e;;) {
                    switch (typeof (r = r[N()])) {
                      case "number":
                        return r;
                      case "object":
                        continue;
                    }
                    throw new t("invalid huffman sequence");
                  }
                }
                function L(e) {
                  for (var t = 0; e > 0;) t = t << 1 | N(), e--;
                  return t;
                }
                function Z(e) {
                  if (1 === e) return 1 === N() ? 1 : -1;
                  var t = L(e);
                  return t >= 1 << e - 1 ? t : t + (-1 << e) + 1;
                }
                function R(e, t, r, a, n) {
                  var i = r % I;
                  F = (r / I | 0) * e.A + a;
                  var o = i * e.h + n;
                  t(e, c(e, F, o));
                }
                function P(e, t, r) {
                  F = r / e.P | 0;
                  var a = r % e.P;
                  t(e, c(e, F, a));
                }
                var T = o.length;
                for (k = B ? 0 === f ? 0 === h ? function (e, t) {
                  var r = O(e.J),
                    a = 0 === r ? 0 : Z(r) << d;
                  e.D[t] = e.Q += a;
                } : function (e, t) {
                  e.D[t] |= N() << d;
                } : 0 === h ? function (t, r) {
                  if (S > 0) S--;else for (var a = f, n = l; a <= n;) {
                    var i = O(t.i),
                      o = 15 & i,
                      s = i >> 4;
                    if (0 !== o) {
                      var h = e[a += s];
                      t.D[r + h] = Z(o) * (1 << d), a++;
                    } else {
                      if (s < 15) {
                        S = L(s) + (1 << s) - 1;
                        break;
                      }
                      a += 16;
                    }
                  }
                } : function (r, a) {
                  for (var n, i, o = f, s = l, h = 0; o <= s;) {
                    var u = a + e[o],
                      c = r.D[u] < 0 ? -1 : 1;
                    switch (M) {
                      case 0:
                        if (h = (i = O(r.i)) >> 4, 0 == (n = 15 & i)) h < 15 ? (S = L(h) + (1 << h), M = 4) : (h = 16, M = 1);else {
                          if (1 !== n) throw new t("invalid ACn encoding");
                          _ = Z(n), M = h ? 2 : 3;
                        }
                        continue;
                      case 1:
                      case 2:
                        r.D[u] ? r.D[u] += c * (N() << d) : 0 == --h && (M = 2 === M ? 3 : 0);
                        break;
                      case 3:
                        r.D[u] ? r.D[u] += c * (N() << d) : (r.D[u] = _ << d, M = 0);
                        break;
                      case 4:
                        r.D[u] && (r.D[u] += c * (N() << d));
                    }
                    o++;
                  }
                  4 === M && 0 == --S && (M = 0);
                } : function (t, r) {
                  var a = O(t.J),
                    n = 0 === a ? 0 : Z(a),
                    i = 1;
                  for (t.D[r] = t.Q += n; i < 64;) {
                    var o = O(t.i),
                      s = 15 & o,
                      f = o >> 4;
                    if (0 !== s) {
                      var l = e[i += f];
                      t.D[r + l] = Z(s), i++;
                    } else {
                      if (f < 15) break;
                      i += 16;
                    }
                  }
                }, x = 1 === T ? o[0].P * o[0].c : I * i.R; C <= x;) {
                  var G = s ? Math.min(x - C, s) : x;
                  if (G > 0) {
                    for (w = 0; w < T; w++) o[w].Q = 0;
                    if (S = 0, 1 === T) for (v = o[0], m = 0; m < G; m++) P(v, k, C), C++;else for (m = 0; m < G; m++) {
                      for (w = 0; w < T; w++) for (A = (v = o[w]).h, E = v.A, b = 0; b < E; b++) for (p = 0; p < A; p++) R(v, k, C, b, p);
                      C++;
                    }
                  }
                  if (D = 0, !(y = g(r, n))) break;
                  if (y.u) {
                    n = y.offset;
                  }
                  if (!(y.M >= 65488 && y.M <= 65495)) break;
                  n += 2;
                }
                return n - U;
              }
              function v(e, a, d) {
                var u,
                  c,
                  _,
                  v,
                  w,
                  g,
                  b,
                  p,
                  m,
                  k,
                  y,
                  x,
                  A,
                  E,
                  I,
                  B,
                  U,
                  z = e.$,
                  D = e.D;
                if (!z) throw new t("missing required Quantization Table.");
                for (var S = 0; S < 64; S += 8) m = D[a + S], k = D[a + S + 1], y = D[a + S + 2], x = D[a + S + 3], A = D[a + S + 4], E = D[a + S + 5], I = D[a + S + 6], B = D[a + S + 7], m *= z[S], k | y | x | A | E | I | B ? (k *= z[S + 1], y *= z[S + 2], x *= z[S + 3], A *= z[S + 4], E *= z[S + 5], I *= z[S + 6], B *= z[S + 7], c = (u = (u = l * m + 128 >> 8) + (c = l * A + 128 >> 8) + 1 >> 1) - c, U = (_ = y) * f + (v = I) * s + 128 >> 8, _ = _ * s - v * f + 128 >> 8, b = (w = (w = h * (k - B) + 128 >> 8) + (b = E << 4) + 1 >> 1) - b, g = (p = (p = h * (k + B) + 128 >> 8) + (g = x << 4) + 1 >> 1) - g, v = (u = u + (v = U) + 1 >> 1) - v, _ = (c = c + _ + 1 >> 1) - _, U = w * o + p * i + 2048 >> 12, w = w * i - p * o + 2048 >> 12, p = U, U = g * n + b * r + 2048 >> 12, g = g * r - b * n + 2048 >> 12, b = U, d[S] = u + p, d[S + 7] = u - p, d[S + 1] = c + b, d[S + 6] = c - b, d[S + 2] = _ + g, d[S + 5] = _ - g, d[S + 3] = v + w, d[S + 4] = v - w) : (U = l * m + 512 >> 10, d[S] = U, d[S + 1] = U, d[S + 2] = U, d[S + 3] = U, d[S + 4] = U, d[S + 5] = U, d[S + 6] = U, d[S + 7] = U);
                for (var M = 0; M < 8; ++M) m = d[M], (k = d[M + 8]) | (y = d[M + 16]) | (x = d[M + 24]) | (A = d[M + 32]) | (E = d[M + 40]) | (I = d[M + 48]) | (B = d[M + 56]) ? (c = (u = 4112 + ((u = l * m + 2048 >> 12) + (c = l * A + 2048 >> 12) + 1 >> 1)) - c, U = (_ = y) * f + (v = I) * s + 2048 >> 12, _ = _ * s - v * f + 2048 >> 12, v = U, b = (w = (w = h * (k - B) + 2048 >> 12) + (b = E) + 1 >> 1) - b, g = (p = (p = h * (k + B) + 2048 >> 12) + (g = x) + 1 >> 1) - g, U = w * o + p * i + 2048 >> 12, w = w * i - p * o + 2048 >> 12, p = U, U = g * n + b * r + 2048 >> 12, g = g * r - b * n + 2048 >> 12, (m = (u = u + v + 1 >> 1) + p) < 16 ? m = 0 : m >= 4080 ? m = 255 : m >>= 4, (k = (c = c + _ + 1 >> 1) + (b = U)) < 16 ? k = 0 : k >= 4080 ? k = 255 : k >>= 4, (y = (_ = c - _) + g) < 16 ? y = 0 : y >= 4080 ? y = 255 : y >>= 4, (x = (v = u - v) + w) < 16 ? x = 0 : x >= 4080 ? x = 255 : x >>= 4, (A = v - w) < 16 ? A = 0 : A >= 4080 ? A = 255 : A >>= 4, (E = _ - g) < 16 ? E = 0 : E >= 4080 ? E = 255 : E >>= 4, (I = c - b) < 16 ? I = 0 : I >= 4080 ? I = 255 : I >>= 4, (B = u - p) < 16 ? B = 0 : B >= 4080 ? B = 255 : B >>= 4, D[a + M] = m, D[a + M + 8] = k, D[a + M + 16] = y, D[a + M + 24] = x, D[a + M + 32] = A, D[a + M + 40] = E, D[a + M + 48] = I, D[a + M + 56] = B) : (U = (U = l * m + 8192 >> 14) < -2040 ? 0 : U >= 2024 ? 255 : U + 2056 >> 4, D[a + M] = U, D[a + M + 8] = U, D[a + M + 16] = U, D[a + M + 24] = U, D[a + M + 32] = U, D[a + M + 40] = U, D[a + M + 48] = U, D[a + M + 56] = U);
              }
              function w(e, t) {
                for (var r = t.P, a = t.c, n = new Int16Array(64), i = 0; i < a; i++) for (var o = 0; o < r; o++) {
                  v(t, c(t, i, o), n);
                }
                return t.D;
              }
              function g(e, t, r) {
                null == r && (r = t);
                var n = e.length - 1,
                  i = r < t ? r : t;
                if (t >= n) return null;
                var o = a(e, t);
                if (o >= 65472 && o <= 65534) return {
                  u: null,
                  M: o,
                  offset: t
                };
                for (var s = a(e, i); !(s >= 65472 && s <= 65534);) {
                  if (++i >= n) return null;
                  s = a(e, i);
                }
                return {
                  u: o.toString(16),
                  M: s,
                  offset: i
                };
              }
              return d.prototype = {
                parse(r, n) {
                  null == n && (n = {});
                  var i,
                    o,
                    s = n.F,
                    f = 0,
                    l = null,
                    h = null,
                    d = 0;
                  function c() {
                    var e = a(r, f),
                      t = (f += 2) + e - 2,
                      n = g(r, t, f);
                    n && n.u && (t = n.offset);
                    var i = r.subarray(f, t);
                    return f += i.length, i;
                  }
                  function v(e) {
                    for (var t = Math.ceil(e.o / 8 / e.X), r = Math.ceil(e.s / 8 / e.B), a = 0; a < e.W.length; a++) {
                      G = e.W[a];
                      var n = Math.ceil(Math.ceil(e.o / 8) * G.h / e.X),
                        i = Math.ceil(Math.ceil(e.s / 8) * G.A / e.B),
                        o = t * G.h,
                        s = 64 * (r * G.A) * (o + 1);
                      G.D = new Int16Array(s), G.P = n, G.c = i;
                    }
                    e.m = t, e.R = r;
                  }
                  var b = [],
                    p = [],
                    m = [],
                    k = a(r, f);
                  if (f += 2, 65496 !== k) throw new t("SOI not found");
                  k = a(r, f), f += 2;
                  e: for (; 65497 !== k;) {
                    var y, x, A;
                    switch (k) {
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
                        var E = c();
                        65504 === k && 74 === E[0] && 70 === E[1] && 73 === E[2] && 70 === E[3] && 0 === E[4] && (l = {
                          version: {
                            d: E[5],
                            T: E[6]
                          },
                          K: E[7],
                          j: E[8] << 8 | E[9],
                          H: E[10] << 8 | E[11],
                          S: E[12],
                          I: E[13],
                          C: E.subarray(14, 14 + 3 * E[12] * E[13])
                        }), 65518 === k && 65 === E[0] && 100 === E[1] && 111 === E[2] && 98 === E[3] && 101 === E[4] && (h = {
                          version: E[5] << 8 | E[6],
                          k: E[7] << 8 | E[8],
                          q: E[9] << 8 | E[10],
                          a: E[11]
                        });
                        break;
                      case 65499:
                        for (var I = a(r, f) + (f += 2) - 2; f < I;) {
                          var B = r[f++],
                            U = new Uint16Array(64);
                          if (B >> 4) {
                            if (B >> 4 != 1) throw new t("DQT - invalid table spec");
                            for (x = 0; x < 64; x++) U[e[x]] = a(r, f), f += 2;
                          } else for (x = 0; x < 64; x++) U[e[x]] = r[f++];
                          b[15 & B] = U;
                        }
                        break;
                      case 65472:
                      case 65473:
                      case 65474:
                        if (i) throw new t("Only single frame JPEGs supported");
                        f += 2, (i = {}).G = 65473 === k, i.Z = 65474 === k, i.precision = r[f++];
                        var z,
                          D = a(r, f),
                          S = 0,
                          M = 0;
                        f += 2, i.s = s || D, i.o = a(r, f), f += 2, i.W = [], i._ = {};
                        var F = r[f++];
                        for (y = 0; y < F; y++) {
                          z = r[f];
                          var C = r[f + 1] >> 4,
                            N = 15 & r[f + 1];
                          S < C && (S = C), M < N && (M = N);
                          var O = r[f + 2];
                          A = i.W.push({
                            h: C,
                            A: N,
                            L: O,
                            $: null
                          }), i._[z] = A - 1, f += 3;
                        }
                        i.X = S, i.B = M, v(i);
                        break;
                      case 65476:
                        var L = a(r, f);
                        for (f += 2, y = 2; y < L;) {
                          var Z = r[f++],
                            R = new Uint8Array(16),
                            P = 0;
                          for (x = 0; x < 16; x++, f++) P += R[x] = r[f];
                          var T = new Uint8Array(P);
                          for (x = 0; x < P; x++, f++) T[x] = r[f];
                          y += 17 + P, (Z >> 4 ? p : m)[15 & Z] = u(R, T);
                        }
                        break;
                      case 65501:
                        o = a(r, f += 2), f += 2;
                        break;
                      case 65498:
                        var G,
                          j = 1 == ++d && !s;
                        f += 2;
                        var J = r[f++],
                          H = [];
                        for (y = 0; y < J; y++) {
                          var W = r[f++],
                            K = i._[W];
                          (G = i.W[K]).index = W;
                          var Y = r[f++];
                          G.J = m[Y >> 4], G.i = p[15 & Y], H.push(G);
                        }
                        var q = r[f++],
                          X = r[f++],
                          Q = r[f++];
                        try {
                          var V = _(r, f, i, H, o, q, X, Q >> 4, 15 & Q, j);
                          f += V;
                        } catch (e) {
                          if (e instanceof DNLMarkerError) return this.parse(r, {
                            F: e.s
                          });
                          if (e instanceof EOIMarkerError) break e;
                          throw e;
                        }
                        break;
                      case 65500:
                        f += 4;
                        break;
                      case 65535:
                        255 !== r[f] && f--;
                        break;
                      default:
                        var $ = g(r, f - 2, f - 3);
                        if ($ && $.u) {
                          f = $.offset;
                          break;
                        }
                        if (f >= r.length - 1) break e;
                        throw new t("JpegImage.parse - unknown marker: " + k.toString(16));
                    }
                    k = a(r, f), f += 2;
                  }
                  for (this.width = i.o, this.height = i.s, this.g = l, this.b = h, this.W = [], y = 0; y < i.W.length; y++) {
                    var ee = b[(G = i.W[y]).L];
                    ee && (G.$ = ee), this.W.push({
                      index: G.index,
                      e: w(0, G),
                      l: G.h / i.X,
                      t: G.A / i.B,
                      P: G.P,
                      c: G.c
                    });
                  }
                  this.p = this.W.length;
                },
                Y(e, t, r) {
                  null == r && (r = !1);
                  var a,
                    n,
                    i,
                    o,
                    s,
                    f,
                    l,
                    h,
                    d,
                    u,
                    c,
                    _,
                    v = this.width / e,
                    w = this.height / t,
                    g = 0,
                    b = this.W.length,
                    p = e * t * b,
                    m = new Uint8ClampedArray(p),
                    k = new Uint32Array(e),
                    y = 4294967288;
                  for (l = 0; l < b; l++) {
                    if (n = (a = this.W[l]).l * v, i = a.t * w, g = l, c = a.e, o = a.P + 1 << 3, n !== _) {
                      for (s = 0; s < e; s++) h = 0 | s * n, k[s] = (h & y) << 3 | 7 & h;
                      _ = n;
                    }
                    for (f = 0; f < t; f++) for (u = o * ((h = 0 | f * i) & y) | (7 & h) << 3, s = 0; s < e; s++) m[g] = c[u + k[s]], g += b;
                  }
                  var x = this.V;
                  if (r || 4 !== b || x || (x = new Int32Array([-256, 255, -256, 255, -256, 255, -256, 255])), x) for (l = 0; l < p;) for (h = 0, d = 0; h < b; h++, l++, d += 2) m[l] = (m[l] * x[d] >> 8) + x[d + 1];
                  return m;
                },
                get f() {
                  return this.b ? !!this.b.a : 3 === this.p ? 0 !== this.N && (82 !== this.W[0].index || 71 !== this.W[1].index || 66 !== this.W[2].index) : 1 === this.N;
                },
                z: function (e) {
                  for (var t, r, a, n = 0, i = e.length; n < i; n += 3) t = e[n], r = e[n + 1], a = e[n + 2], e[n] = t - 179.456 + 1.402 * a, e[n + 1] = t + 135.459 - .344 * r - .714 * a, e[n + 2] = t - 226.816 + 1.772 * r;
                  return e;
                },
                O: function (e) {
                  for (var t, r, a, n, i = 0, o = 0, s = e.length; o < s; o += 4) t = e[o], r = e[o + 1], a = e[o + 2], n = e[o + 3], e[i++] = r * (-660635669420364e-19 * r + .000437130475926232 * a - 54080610064599e-18 * t + .00048449797120281 * n - .154362151871126) - 122.67195406894 + a * (-.000957964378445773 * a + .000817076911346625 * t - .00477271405408747 * n + 1.53380253221734) + t * (.000961250184130688 * t - .00266257332283933 * n + .48357088451265) + n * (-.000336197177618394 * n + .484791561490776), e[i++] = 107.268039397724 + r * (219927104525741e-19 * r - .000640992018297945 * a + .000659397001245577 * t + .000426105652938837 * n - .176491792462875) + a * (-.000778269941513683 * a + .00130872261408275 * t + .000770482631801132 * n - .151051492775562) + t * (.00126935368114843 * t - .00265090189010898 * n + .25802910206845) + n * (-.000318913117588328 * n - .213742400323665), e[i++] = r * (-.000570115196973677 * r - 263409051004589e-19 * a + .0020741088115012 * t - .00288260236853442 * n + .814272968359295) - 20.810012546947 + a * (-153496057440975e-19 * a - .000132689043961446 * t + .000560833691242812 * n - .195152027534049) + t * (.00174418132927582 * t - .00255243321439347 * n + .116935020465145) + n * (-.000343531996510555 * n + .24165260232407);
                  return e.subarray(0, i);
                },
                r: function (e) {
                  for (var t, r, a, n = 0, i = e.length; n < i; n += 4) t = e[n], r = e[n + 1], a = e[n + 2], e[n] = 434.456 - t - 1.402 * a, e[n + 1] = 119.541 - t + .344 * r + .714 * a, e[n + 2] = 481.816 - t - 1.772 * r;
                  return e;
                },
                U: function (e) {
                  for (var t, r, a, n, i = 0, o = 0, s = e.length; o < s; o += 4) t = e[o], r = e[o + 1], a = e[o + 2], n = e[o + 3], e[i++] = 255 + t * (-6747147073602441e-20 * t + .0008379262121013727 * r + .0002894718188643294 * a + .003264231057537806 * n - 1.1185611867203937) + r * (26374107616089405e-21 * r - 8626949158638572e-20 * a - .0002748769067499491 * n - .02155688794978967) + a * (-3878099212869363e-20 * a - .0003267808279485286 * n + .0686742238595345) - n * (.0003361971776183937 * n + .7430659151342254), e[i++] = 255 + t * (.00013596372813588848 * t + .000924537132573585 * r + .00010567359618683593 * a + .0004791864687436512 * n - .3109689587515875) + r * (-.00023545346108370344 * r + .0002702845253534714 * a + .0020200308977307156 * n - .7488052167015494) + a * (6834815998235662e-20 * a + .00015168452363460973 * n - .09751927774728933) - n * (.0003189131175883281 * n + .7364883807733168), e[i++] = 255 + t * (13598650411385307e-21 * t + .00012423956175490851 * r + .0004751985097583589 * a - 36729317476630422e-22 * n - .05562186980264034) + r * (.00016141380598724676 * r + .0009692239130725186 * a + .0007782692450036253 * n - .44015232367526463) + a * (5.068882914068769e-7 * a + .0017778369011375071 * n - .7591454649749609) - n * (.0003435319965105553 * n + .7063770186160144);
                  return e.subarray(0, i);
                },
                getData: function (e) {
                  var r = e.width,
                    a = e.height,
                    n = e.forceRGB,
                    i = e.isSourcePDF;
                  if (this.p > 4) throw new t("Unsupported color mode");
                  var o = this.Y(r, a, i);
                  if (1 === this.p && n) {
                    for (var s = o.length, f = new Uint8ClampedArray(3 * s), l = 0, h = 0; h < s; h++) {
                      var d = o[h];
                      f[l++] = d, f[l++] = d, f[l++] = d;
                    }
                    return f;
                  }
                  if (3 === this.p && this.f) return this.z(o);
                  if (4 === this.p) {
                    if (this.f) return n ? this.O(o) : this.r(o);
                    if (n) return this.U(o);
                  }
                  return o;
                }
              }, d;
            }();
          function a(e, t) {
            return e[t] << 8 | e[t + 1];
          }
          e.JpegDecoder = r;
        }(), e.encodeImage = function (t, r, a, n) {
          var i = {
            t256: [r],
            t257: [a],
            t258: [8, 8, 8, 8],
            t259: [1],
            t262: [2],
            t273: [1e3],
            t277: [4],
            t278: [a],
            t279: [r * a * 4],
            t282: [[72, 1]],
            t283: [[72, 1]],
            t284: [1],
            t286: [[0, 1]],
            t287: [[0, 1]],
            t296: [1],
            t305: ["Photopea (UTIF.js)"],
            t338: [1]
          };
          if (n) for (var o in n) i[o] = n[o];
          var s = new Uint8Array(e.encode([i])),
            f = new Uint8Array(t),
            l = new Uint8Array(1e3 + r * a * 4);
          for (o = 0; o < s.length; o++) l[o] = s[o];
          for (o = 0; o < f.length; o++) l[1e3 + o] = f[o];
          return l.buffer;
        }, e.encode = function (t) {
          var r = new Uint8Array(2e4),
            a = 4,
            n = e._binBE;
          r[0] = r[1] = 77, n.writeUshort(r, 2, 42);
          var i = 8;
          n.writeUint(r, a, i), a += 4;
          for (var o = 0; o < t.length; o++) {
            var s = e._writeIFD(n, e._types.basic, r, i, t[o]);
            i = s[1], o < t.length - 1 && (3 & i && (i += 4 - (3 & i)), n.writeUint(r, s[0], i));
          }
          return r.slice(0, i).buffer;
        }, e.decode = function (t, r) {
          null == r && (r = {
            parseMN: !0,
            debug: !1
          });
          var n = new Uint8Array(t),
            i = 0,
            o = e._binBE.readASCII(n, i, 2);
          i += 2;
          var s = "II" == o ? e._binLE : e._binBE;
          s.readUshort(n, i);
          i += 2;
          var f = s.readUint(n, i);
          i += 4;
          for (var l = [];;) {
            var h = s.readUshort(n, f),
              d = s.readUshort(n, f + 4);
            if (0 != h && (d < 1 || 13 < d)) {
              a("error in TIFF");
              break;
            }
            if (e._readIFD(s, n, f, l, 0, r), 0 == (f = s.readUint(n, f + 2 + 12 * h))) break;
          }
          return l;
        }, e.decodeImage = function (t, r, n) {
          if (!r.data) {
            var i = new Uint8Array(t),
              o = e._binBE.readASCII(i, 0, 2);
            if (null != r.t256) {
              r.isLE = "II" == o, r.width = r.t256[0], r.height = r.t257[0];
              var s = r.t259 ? r.t259[0] : 1,
                f = r.t266 ? r.t266[0] : 1;
              r.t284 && 2 == r.t284[0] && a("PlanarConfiguration 2 should not be used!"), 7 == s && r.t258 && r.t258.length > 3 && (r.t258 = r.t258.slice(0, 3));
              var l = r.t277 ? r.t277[0] : 1,
                h = (r.t258 ? r.t258[0] : 1) * l;
              1 == s && null != r.t279 && r.t278 && 32803 == r.t262[0] && (h = Math.round(8 * r.t279[0] / (r.width * r.t278[0]))), r.t50885 && 4 == r.t50885[0] && (h = 3 * r.t258[0]);
              var d = 8 * Math.ceil(r.width * h / 8),
                u = r.t273;
              (null == u || r.t322) && (u = r.t324);
              var c = r.t279;
              1 == s && 1 == u.length && (c = [r.height * (d >>> 3)]), (null == c || r.t322) && (c = r.t325);
              var _ = new Uint8Array(r.height * (d >>> 3)),
                v = 0;
              if (null != r.t322) {
                var w = r.t322[0],
                  g = r.t323[0],
                  b = Math.floor((r.width + w - 1) / w),
                  p = Math.floor((r.height + g - 1) / g),
                  m = new Uint8Array(0 | Math.ceil(w * g * h / 8));
                console.log("====", b, p);
                for (var k = 0; k < p; k++) for (var y = 0; y < b; y++) {
                  var x = k * b + y;
                  m.fill(0), e.decode._decompress(r, n, i, u[x], c[x], s, m, 0, f, w, g), 6 == s ? _ = m : e._copyTile(m, 0 | Math.ceil(w * h / 8), g, _, 0 | Math.ceil(r.width * h / 8), r.height, 0 | Math.ceil(y * w * h / 8), k * g);
                }
                v = 8 * _.length;
              } else {
                if (null == u) return;
                var A = r.t278 ? r.t278[0] : r.height;
                A = Math.min(A, r.height);
                for (x = 0; x < u.length; x++) e.decode._decompress(r, n, i, u[x], c[x], s, _, 0 | Math.ceil(v / 8), f, r.width, A), v += d * A;
                v = Math.min(v, 8 * _.length);
              }
              r.data = new Uint8Array(_.buffer, 0, 0 | Math.ceil(v / 8));
            }
          }
        }, e.decode._decompress = function (r, n, i, o, s, f, l, h, d, u, c) {
          if (r.t271 && "Panasonic" == r.t271[0] && r.t45 && 6 == r.t45[0] && (f = 34316), 1 == f) for (var _ = 0; _ < s; _++) l[h + _] = i[o + _];else if (2 == f) e.decode._decodeG2(i, o, s, l, h, u, d);else if (3 == f) e.decode._decodeG3(i, o, s, l, h, u, d, !!r.t292 && !(1 & ~r.t292[0]));else if (4 == f) e.decode._decodeG4(i, o, s, l, h, u, d);else if (5 == f) e.decode._decodeLZW(i, o, s, l, h, 8);else if (6 == f) e.decode._decodeOldJPEG(r, i, o, s, l, h);else if (7 == f || 34892 == f) e.decode._decodeNewJPEG(r, i, o, s, l, h);else if (8 == f || 32946 == f) {
            var v = new Uint8Array(i.buffer, o + 2, s - 6),
              w = t.inflateRaw(v);
            h + w.length <= l.length && l.set(w, h);
          } else 9 == f ? e.decode._decodeVC5(i, o, s, l, h, r.t33422) : 32767 == f ? e.decode._decodeARW(r, i, o, s, l, h) : 32773 == f ? e.decode._decodePackBits(i, o, s, l, h) : 32809 == f ? e.decode._decodeThunder(i, o, s, l, h) : 34316 == f ? e.decode._decodePanasonic(r, i, o, s, l, h) : 34713 == f ? e.decode._decodeNikon(r, n, i, o, s, l, h) : 34676 == f ? e.decode._decodeLogLuv32(r, i, o, s, l, h) : a("Unknown compression", f);
          var g = r.t258 ? Math.min(32, r.t258[0]) : 1,
            b = r.t277 ? r.t277[0] : 1,
            p = g * b >>> 3,
            m = Math.ceil(g * b * u / 8);
          if (16 == g && !r.isLE && null == r.t33422) for (var k = 0; k < c; k++) for (var y = h + k * m, x = 1; x < m; x += 2) {
            var A = l[y + x];
            l[y + x] = l[y + x - 1], l[y + x - 1] = A;
          }
          if (r.t317 && 2 == r.t317[0]) for (k = 0; k < c; k++) {
            var E = h + k * m;
            if (16 == g) for (_ = p; _ < m; _ += 2) {
              var I = (l[E + _ + 1] << 8 | l[E + _]) + (l[E + _ - p + 1] << 8 | l[E + _ - p]);
              l[E + _] = 255 & I, l[E + _ + 1] = I >>> 8 & 255;
            } else if (3 == b) for (_ = 3; _ < m; _ += 3) l[E + _] = l[E + _] + l[E + _ - 3] & 255, l[E + _ + 1] = l[E + _ + 1] + l[E + _ - 2] & 255, l[E + _ + 2] = l[E + _ + 2] + l[E + _ - 1] & 255;else for (_ = p; _ < m; _++) l[E + _] = l[E + _] + l[E + _ - p] & 255;
          }
        }