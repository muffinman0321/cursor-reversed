UTIF2.LosslessJpegDecode = (function () {
          var b2, O2;
          function l() {
            return b2[O2++];
          }
          function m2() {
            return b2[O2++] << 8 | b2[O2++];
          }
          function a0(h) {
            var V2 = l(),
              I2 = [0, 0, 0, 255],
              f2 = [],
              G2 = 8;
            for (var w2 = 0; w2 < 16; w2++) f2[w2] = l();
            for (var w2 = 0; w2 < 16; w2++) {
              for (var x = 0; x < f2[w2]; x++) {
                var T = z2(I2, 0, w2 + 1, 1);
                I2[T + 3] = l();
              }
            }
            var E = new Uint8Array(1 << G2);
            h[V2] = [new Uint8Array(I2), E];
            for (var w2 = 0; w2 < 1 << G2; w2++) {
              var s3 = G2,
                _2 = w2,
                Y2 = 0,
                F2 = 0;
              while (I2[Y2 + 3] == 255 && s3 != 0) {
                F2 = _2 >> --s3 & 1;
                Y2 = I2[Y2 + F2];
              }
              E[w2] = Y2;
            }
          }
          function z2(h, V2, I2, f2) {
            if (h[V2 + 3] != 255) return 0;
            if (I2 == 0) return V2;
            for (var w2 = 0; w2 < 2; w2++) {
              if (h[V2 + w2] == 0) {
                h[V2 + w2] = h.length;
                h.push(0, 0, f2, 255);
              }
              var x = z2(h, h[V2 + w2], I2 - 1, f2 + 1);
              if (x != 0) return x;
            }
            return 0;
          }
          function i(h) {
            var V2 = h.b,
              I2 = h.f;
            while (V2 < 25 && h.a < h.d) {
              var f2 = h.data[h.a++];
              if (f2 == 255 && !h.c) h.a++;
              I2 = I2 << 8 | f2;
              V2 += 8;
            }
            if (V2 < 0) throw "e";
            h.b = V2;
            h.f = I2;
          }
          function H2(h, V2) {
            if (V2.b < h) i(V2);
            return V2.f >> (V2.b -= h) & 65535 >> 16 - h;
          }
          function g2(h, V2) {
            var I2 = h[0],
              f2 = 0,
              w2 = 255,
              x = 0;
            if (V2.b < 16) i(V2);
            var T = V2.f >> V2.b - 8 & 255;
            f2 = h[1][T];
            w2 = I2[f2 + 3];
            V2.b -= I2[f2 + 2];
            while (w2 == 255) {
              x = V2.f >> --V2.b & 1;
              f2 = I2[f2 + x];
              w2 = I2[f2 + 3];
            }
            return w2;
          }
          function P2(h, V2) {
            if (h < 32768 >> 16 - V2) h += -(1 << V2) + 1;
            return h;
          }
          function a2(h, V2) {
            var I2 = g2(h, V2);
            if (I2 == 0) return 0;
            if (I2 == 16) return -32768;
            var f2 = H2(I2, V2);
            return P2(f2, I2);
          }
          function X2(h, V2, I2, f2, w2, x) {
            var T = 0;
            for (var G2 = 0; G2 < x; G2++) {
              var s3 = G2 * V2;
              for (var _2 = 0; _2 < V2; _2 += w2) {
                T++;
                for (var Y2 = 0; Y2 < w2; Y2++) h[s3 + _2 + Y2] = a2(f2[Y2], I2);
              }
              if (I2.e != 0 && T % I2.e == 0 && G2 != 0) {
                var F2 = I2.a,
                  t = I2.data;
                while (t[F2] != 255 || !(208 <= t[F2 + 1] && t[F2 + 1] <= 215)) F2--;
                I2.a = F2 + 2;
                I2.f = 0;
                I2.b = 0;
              }
            }
          }
          function o(h, V2) {
            return P2(H2(h, V2), h);
          }
          function a1(h, V2, I2, f2, w2) {
            var x = b2.length - O2;
            for (var T = 0; T < x; T += 4) {
              var G2 = b2[O2 + T];
              b2[O2 + T] = b2[O2 + T + 3];
              b2[O2 + T + 3] = G2;
              var G2 = b2[O2 + T + 1];
              b2[O2 + T + 1] = b2[O2 + T + 2];
              b2[O2 + T + 2] = G2;
            }
            for (var E = 0; E < w2; E++) {
              var s3 = 32768,
                _2 = 32768;
              for (var Y2 = 0; Y2 < V2; Y2 += 2) {
                var F2 = g2(f2, I2),
                  t = g2(f2, I2);
                if (F2 != 0) s3 += o(F2, I2);
                if (t != 0) _2 += o(t, I2);
                h[E * V2 + Y2] = s3 & 65535;
                h[E * V2 + Y2 + 1] = _2 & 65535;
              }
            }
          }
          function C2(h) {
            b2 = h;
            O2 = 0;
            if (m2() != 65496) throw "e";
            var V2 = [],
              I2 = 0,
              f2 = 0,
              w2 = 0,
              x = [],
              T = [],
              G2 = [],
              E = 0,
              s3 = 0,
              _2 = 0;
            while (true) {
              var Y2 = m2();
              if (Y2 == 65535) {
                O2--;
                continue;
              }
              var F2 = m2();
              if (Y2 == 65475) {
                f2 = l();
                s3 = m2();
                _2 = m2();
                E = l();
                for (var t = 0; t < E; t++) {
                  var a = l(),
                    J2 = l(),
                    r = l();
                  if (r != 0) throw "e";
                  V2[a] = [t, J2 >> 4, J2 & 15];
                }
              } else if (Y2 == 65476) {
                var a3 = O2 + F2 - 2;
                while (O2 < a3) a0(T);
              } else if (Y2 == 65498) {
                O2++;
                for (var t = 0; t < E; t++) {
                  var a5 = l(),
                    v2 = V2[a5];
                  G2[v2[0]] = T[l() >>> 4];
                  x[v2[0]] = v2.slice(1);
                }
                I2 = l();
                O2 += 2;
                break;
              } else if (Y2 == 65501) {
                w2 = m2();
              } else {
                O2 += F2 - 2;
              }
            }
            var a4 = f2 > 8 ? Uint16Array : Uint8Array,
              $2 = new a4(s3 * _2 * E),
              M2 = {
                b: 0,
                f: 0,
                c: I2 == 8,
                a: O2,
                data: b2,
                d: b2.length,
                e: w2
              };
            if (M2.c) a1($2, _2 * E, M2, G2[0], s3);else {
              var c = [],
                p2 = 0,
                D = 0;
              for (var t = 0; t < E; t++) {
                var N2 = x[t],
                  S2 = N2[0],
                  K2 = N2[1];
                if (S2 > p2) p2 = S2;
                if (K2 > D) D = K2;
                c.push(S2 * K2);
              }
              if (p2 != 1 || D != 1) {
                if (E != 3 || c[1] != 1 || c[2] != 1) throw "e";
                if (p2 != 2 || D != 1 && D != 2) throw "e";
                var u2 = [],
                  Z2 = 0;
                for (var t = 0; t < E; t++) {
                  for (var R2 = 0; R2 < c[t]; R2++) u2.push(G2[t]);
                  Z2 += c[t];
                }
                var B2 = _2 / p2,
                  e = s3 / D,
                  d = B2 * e;
                X2($2, B2 * Z2, M2, u2, Z2, e);
                j2($2, I2, B2, e, Z2 - 2, Z2, Z2, f2);
                var A2 = new Uint16Array(d * c[0]);
                if (p2 == 2 && D == 2) {
                  for (var t = 0; t < d; t++) {
                    A2[4 * t] = $2[6 * t];
                    A2[4 * t + 1] = $2[6 * t + 1];
                    A2[4 * t + 2] = $2[6 * t + 2];
                    A2[4 * t + 3] = $2[6 * t + 3];
                  }
                  j2(A2, I2, B2 * 4, e, 0, 1, 1, f2);
                  for (var t = 0; t < d; t++) {
                    $2[6 * t] = A2[4 * t];
                    $2[6 * t + 1] = A2[4 * t + 1];
                    $2[6 * t + 2] = A2[4 * t + 2];
                    $2[6 * t + 3] = A2[4 * t + 3];
                  }
                }
                if (p2 == 2 && D == 1) {
                  for (var t = 0; t < d; t++) {
                    A2[2 * t] = $2[4 * t];
                    A2[2 * t + 1] = $2[4 * t + 1];
                  }
                  j2(A2, I2, B2 * 2, e, 0, 1, 1, f2);
                  for (var t = 0; t < d; t++) {
                    $2[4 * t] = A2[2 * t];
                    $2[4 * t + 1] = A2[2 * t + 1];
                  }
                }
                var n = $2.slice(0);
                for (var K2 = 0; K2 < s3; K2++) {
                  if (D == 2) for (var S2 = 0; S2 < _2; S2++) {
                    var q2 = (K2 * _2 + S2) * E,
                      k2 = ((K2 >>> 1) * B2 + (S2 >>> 1)) * Z2,
                      y = (K2 & 1) * 2 + (S2 & 1);
                    $2[q2] = n[k2 + y];
                    $2[q2 + 1] = n[k2 + 4];
                    $2[q2 + 2] = n[k2 + 5];
                  } else for (var S2 = 0; S2 < _2; S2++) {
                    var q2 = (K2 * _2 + S2) * E,
                      k2 = (K2 * B2 + (S2 >>> 1)) * Z2,
                      y = S2 & 1;
                    $2[q2] = n[k2 + y];
                    $2[q2 + 1] = n[k2 + 2];
                    $2[q2 + 2] = n[k2 + 3];
                  }
                }
              } else {
                X2($2, _2 * E, M2, G2, E, s3);
                if (w2 == 0) j2($2, I2, _2, s3, 0, E, E, f2);else {
                  var U2 = Math.floor(w2 / _2);
                  for (var K2 = 0; K2 < s3; K2 += U2) {
                    var L2 = $2.slice(K2 * _2 * E, (K2 + U2) * _2 * E);
                    j2(L2, I2, _2, U2, 0, E, E, f2);
                    $2.set(L2, K2 * _2 * E);
                  }
                }
              }
            }
            return $2;
          }
          function j2(h, V2, I2, f2, w2, x, G2, E) {
            var s3 = I2 * G2;
            for (var _2 = w2; _2 < x; _2++) h[_2] += 1 << E - 1;
            for (var Y2 = G2; Y2 < s3; Y2 += G2) for (var _2 = w2; _2 < x; _2++) h[Y2 + _2] += h[Y2 + _2 - G2];
            for (var F2 = 1; F2 < f2; F2++) {
              var t = F2 * s3;
              for (var _2 = w2; _2 < x; _2++) h[t + _2] += h[t + _2 - s3];
              for (var Y2 = G2; Y2 < s3; Y2 += G2) {
                for (var _2 = w2; _2 < x; _2++) {
                  var a = t + Y2 + _2,
                    J2 = a - s3,
                    r = h[a - G2],
                    Q2 = 0;
                  if (V2 == 0) Q2 = 0;else if (V2 == 1) Q2 = r;else if (V2 == 2) Q2 = h[J2];else if (V2 == 3) Q2 = h[J2 - G2];else if (V2 == 4) Q2 = r + (h[J2] - h[J2 - G2]);else if (V2 == 5) Q2 = r + (h[J2] - h[J2 - G2] >>> 1);else if (V2 == 6) Q2 = h[J2] + (r - h[J2 - G2] >>> 1);else if (V2 == 7) Q2 = r + h[J2] >>> 1;else throw V2;
                  h[a] += Q2;
                }
              }
            }
          }
          return C2;
        })();
        (function () {
          var G2 = 0,
            F2 = 1,
            i = 2,
            b2 = 3,
            J2 = 4,
            N2 = 5,
            E = 6,
            s3 = 7,
            c = 8,
            T = 9,
            a3 = 10,
            f2 = 11,
            q2 = 12,
            M2 = 13,
            m2 = 14,
            x = 15,
            L2 = 16,
            $2 = 17,
            p2 = 18;
          function a5(t) {
            var Z2 = UTIF2._binBE.readUshort,
              u2 = {
                b: Z2(t, 0),
                i: t[2],
                C: t[3],
                u: t[4],
                q: Z2(t, 5),
                k: Z2(t, 7),
                e: Z2(t, 9),
                l: Z2(t, 11),
                s: t[13],
                d: Z2(t, 14)
              };
            if (u2.b != 18771 || u2.i > 1 || u2.q < 6 || u2.q % 6 || u2.e < 768 || u2.e % 24 || u2.l != 768 || u2.k < u2.l || u2.k % u2.l || u2.k - u2.e >= u2.l || u2.s > 16 || u2.s != u2.k / u2.l || u2.s != Math.ceil(u2.e / u2.l) || u2.d != u2.q / 6 || u2.u != 12 && u2.u != 14 && u2.u != 16 || u2.C != 16 && u2.C != 0) {
              throw "Invalid data";
            }
            if (u2.i == 0) {
              throw "Not implemented. We need this file!";
            }
            u2.h = u2.C == 16;
            u2.m = (u2.h ? u2.l * 2 / 3 : u2.l >>> 1) | 0;
            u2.A = u2.m + 2;
            u2.f = 64;
            u2.g = (1 << u2.u) - 1;
            u2.n = 4 * u2.u;
            return u2;
          }
          function a7(t, Z2) {
            var u2 = new Array(Z2.s),
              e = 4 * Z2.s,
              Q2 = 16 + e;
            if (e & 12) Q2 += 16 - (e & 12);
            for (var V2 = 0, O2 = 16; V2 < Z2.s; O2 += 4) {
              var o = UTIF2._binBE.readUint(t, O2);
              u2[V2] = t.slice(Q2, Q2 + o);
              u2[V2].j = 0;
              u2[V2].a = 0;
              Q2 += o;
              V2++;
            }
            if (Q2 != t.length) throw "Invalid data";
            return u2;
          }
          function a6(t, Z2) {
            for (var u2 = -Z2[4], e = 0; u2 <= Z2[4]; e++, u2++) {
              t[e] = u2 <= -Z2[3] ? -4 : u2 <= -Z2[2] ? -3 : u2 <= -Z2[1] ? -2 : u2 < -Z2[0] ? -1 : u2 <= Z2[0] ? 0 : u2 < Z2[1] ? 1 : u2 < Z2[2] ? 2 : u2 < Z2[3] ? 3 : 4;
            }
          }
          function a1(t, Z2, u2) {
            var e = [Z2, 3 * Z2 + 18, 5 * Z2 + 67, 7 * Z2 + 276, u2];
            t.o = Z2;
            t.w = (e[4] + 2 * Z2) / (2 * Z2 + 1) + 1 | 0;
            t.v = Math.ceil(Math.log2(t.w));
            t.t = 9;
            a6(t.c, e);
          }
          function a2(t) {
            var Z2 = {
              c: new Int8Array(2 << t.u)
            };
            a1(Z2, 0, t.g);
            return Z2;
          }
          function D(t) {
            var Z2 = [[], [], []],
              u2 = Math.max(2, t.w + 32 >>> 6);
            for (var e = 0; e < 3; e++) {
              for (var Q2 = 0; Q2 < 41; Q2++) {
                Z2[e][Q2] = [u2, 1];
              }
            }
            return Z2;
          }
          function a4(t) {
            for (var Z2 = -1, u2 = 0; !u2; Z2++) {
              u2 = t[t.j] >>> 7 - t.a & 1;
              t.a++;
              t.a &= 7;
              if (!t.a) t.j++;
            }
            return Z2;
          }
          function K2(t, Z2) {
            var u2 = 0,
              e = 8 - t.a,
              Q2 = t.j,
              V2 = t.a;
            if (Z2) {
              if (Z2 >= e) {
                do {
                  u2 <<= e;
                  Z2 -= e;
                  u2 |= t[t.j] & (1 << e) - 1;
                  t.j++;
                  e = 8;
                } while (Z2 >= 8);
              }
              if (Z2) {
                u2 <<= Z2;
                e -= Z2;
                u2 |= t[t.j] >>> e & (1 << Z2) - 1;
              }
              t.a = 8 - e;
            }
            return u2;
          }
          function a0(t, Z2) {
            var u2 = 0;
            if (Z2 < t) {
              while (u2 <= 14 && Z2 << ++u2 < t);
            }
            return u2;
          }
          function r(t, Z2, u2, e, Q2, V2, O2, o) {
            if (o == null) o = 0;
            var X2 = V2 + 1,
              k2 = X2 % 2,
              j2 = 0,
              I2 = 0,
              a = 0,
              l,
              R2,
              w2 = e[Q2],
              S2 = e[Q2 - 1],
              H2 = e[Q2 - 2][X2],
              g2 = S2[X2 - 1],
              Y2 = S2[X2],
              P2 = S2[X2 + 1],
              A2 = w2[X2 - 1],
              v2 = w2[X2 + 1],
              y = Math.abs,
              d,
              C2,
              n,
              h;
            if (k2) {
              d = y(P2 - Y2);
              C2 = y(H2 - Y2);
              n = y(g2 - Y2);
            }
            if (k2) {
              h = d > n && C2 < d ? H2 + g2 : d < n && C2 < n ? H2 + P2 : P2 + g2;
              h = h + 2 * Y2 >>> 2;
              if (o) {
                w2[X2] = h;
                return;
              }
              l = Z2.t * Z2.c[t.g + Y2 - H2] + Z2.c[t.g + g2 - Y2];
            } else {
              h = Y2 > g2 && Y2 > P2 || Y2 < g2 && Y2 < P2 ? v2 + A2 + 2 * Y2 >>> 2 : A2 + v2 >>> 1;
              l = Z2.t * Z2.c[t.g + Y2 - g2] + Z2.c[t.g + g2 - A2];
            }
            R2 = y(l);
            var W2 = a4(u2);
            if (W2 < t.n - Z2.v - 1) {
              var z2 = a0(O2[R2][0], O2[R2][1]);
              a = K2(u2, z2) + (W2 << z2);
            } else {
              a = K2(u2, Z2.v) + 1;
            }
            a = a & 1 ? -1 - (a >>> 1) : a >>> 1;
            O2[R2][0] += y(a);
            if (O2[R2][1] == t.f) {
              O2[R2][0] >>>= 1;
              O2[R2][1] >>>= 1;
            }
            O2[R2][1]++;
            h = l < 0 ? h - a : h + a;
            if (t.i) {
              if (h < 0) h += Z2.w;else if (h > t.g) h -= Z2.w;
            }
            w2[X2] = h >= 0 ? Math.min(h, t.g) : 0;
          }
          function U2(t, Z2, u2) {
            var e = t[0].length;
            for (var Q2 = Z2; Q2 <= u2; Q2++) {
              t[Q2][0] = t[Q2 - 1][1];
              t[Q2][e - 1] = t[Q2 - 1][e - 2];
            }
          }
          function B2(t) {
            U2(t, s3, q2);
            U2(t, i, J2);
            U2(t, x, $2);
          }
          function _2(t, Z2, u2, e, Q2, V2, O2, o, X2, k2, j2, I2, a) {
            var l = 0,
              R2 = 1,
              w2 = Q2 < M2 && Q2 > J2;
            while (R2 < t.m) {
              if (l < t.m) {
                r(t, Z2, u2, e, Q2, l, O2[X2], t.h && (w2 && k2 || !w2 && (j2 || (l & I2) == a)));
                r(t, Z2, u2, e, V2, l, O2[X2], t.h && (!w2 && k2 || w2 && (j2 || (l & I2) == a)));
                l += 2;
              }
              if (l > 8) {
                r(t, Z2, u2, e, Q2, R2, o[X2]);
                r(t, Z2, u2, e, V2, R2, o[X2]);
                R2 += 2;
              }
            }
            B2(e);
          }
          function a8(t, Z2, u2, e, Q2, V2) {
            _2(t, Z2, u2, e, i, s3, Q2, V2, 0, 0, 1, 0, 8);
            _2(t, Z2, u2, e, c, x, Q2, V2, 1, 0, 1, 0, 8);
            _2(t, Z2, u2, e, b2, T, Q2, V2, 2, 1, 0, 3, 0);
            _2(t, Z2, u2, e, a3, L2, Q2, V2, 0, 0, 0, 3, 2);
            _2(t, Z2, u2, e, J2, f2, Q2, V2, 1, 0, 0, 3, 2);
            _2(t, Z2, u2, e, q2, $2, Q2, V2, 2, 1, 0, 3, 0);
          }
          function a9(t, Z2, u2, e, Q2, V2) {
            var O2 = V2.length,
              o = t.l;
            if (Q2 + 1 == t.s) o = t.e - Q2 * t.l;
            var X2 = 6 * t.e * e + Q2 * t.l;
            for (var k2 = 0; k2 < 6; k2++) {
              for (var j2 = 0; j2 < o; j2++) {
                var I2 = V2[k2 % O2][j2 % O2],
                  a;
                if (I2 == 0) {
                  a = i + (k2 >>> 1);
                } else if (I2 == 2) {
                  a = x + (k2 >>> 1);
                } else {
                  a = s3 + k2;
                }
                var l = t.h ? (j2 * 2 / 3 & 2147483646 | j2 % 3 & 1) + (j2 % 3 >>> 1) : j2 >>> 1;
                Z2[X2 + j2] = u2[a][l + 1];
              }
              X2 += t.e;
            }
          }
          UTIF2._decompressRAF = function (t, Z2) {
            var u2 = a5(t),
              e = a7(t, u2),
              Q2 = a2(u2),
              V2 = new Int16Array(u2.e * u2.q);
            if (Z2 == null) {
              Z2 = u2.h ? [[1, 1, 0, 1, 1, 2], [1, 1, 2, 1, 1, 0], [2, 0, 1, 0, 2, 1], [1, 1, 2, 1, 1, 0], [1, 1, 0, 1, 1, 2], [0, 2, 1, 2, 0, 1]] : [[0, 1], [3, 2]];
            }
            var O2 = [[G2, b2], [F2, J2], [N2, f2], [E, q2], [M2, L2], [m2, $2]],
              o = [];
            for (var X2 = 0; X2 < p2; X2++) {
              o[X2] = new Uint16Array(u2.A);
            }
            for (var k2 = 0; k2 < u2.s; k2++) {
              var j2 = D(Q2),
                I2 = D(Q2);
              for (var X2 = 0; X2 < p2; X2++) {
                for (var a = 0; a < u2.A; a++) {
                  o[X2][a] = 0;
                }
              }
              for (var l = 0; l < u2.d; l++) {
                a8(u2, Q2, e[k2], o, j2, I2);
                for (var X2 = 0; X2 < 6; X2++) {
                  for (var a = 0; a < u2.A; a++) {
                    o[O2[X2][0]][a] = o[O2[X2][1]][a];
                  }
                }
                a9(u2, V2, o, l, k2, Z2);
                for (var X2 = i; X2 < p2; X2++) {
                  if ([N2, E, M2, m2].indexOf(X2) == -1) {
                    for (var a = 0; a < u2.A; a++) {
                      o[X2][a] = 0;
                    }
                  }
                }
                B2(o);
              }
            }
            return V2;
          };
        })();