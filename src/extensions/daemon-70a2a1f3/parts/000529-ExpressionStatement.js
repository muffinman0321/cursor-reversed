(function () {
          "use strict";

          var W2 = (function a1() {
              function W3(p2) {
                this.message = "JPEG error: " + p2;
              }
              W3.prototype = new Error();
              W3.prototype.name = "JpegError";
              W3.constructor = W3;
              return W3;
            })(),
            ak = (function ag() {
              var p2 = new Uint8Array([0, 1, 8, 16, 9, 2, 3, 10, 17, 24, 32, 25, 18, 11, 4, 5, 12, 19, 26, 33, 40, 48, 41, 34, 27, 20, 13, 6, 7, 14, 21, 28, 35, 42, 49, 56, 57, 50, 43, 36, 29, 22, 15, 23, 30, 37, 44, 51, 58, 59, 52, 45, 38, 31, 39, 46, 53, 60, 61, 54, 47, 55, 62, 63]),
                t = 4017,
                ac = 799,
                ah = 3406,
                ao2 = 2276,
                ar2 = 1567,
                ai2 = 3784,
                s3 = 5793,
                ad = 2896;
              function ak2(Q2) {
                if (Q2 == null) Q2 = {};
                if (Q2.w == null) Q2.w = -1;
                this.V = Q2.n;
                this.N = Q2.w;
              }
              function a5(Q2, h) {
                var f2 = 0,
                  G2 = [],
                  n,
                  E,
                  a = 16,
                  F2;
                while (a > 0 && !Q2[a - 1]) {
                  a--;
                }
                G2.push({
                  children: [],
                  index: 0
                });
                var C2 = G2[0];
                for (n = 0; n < a; n++) {
                  for (E = 0; E < Q2[n]; E++) {
                    C2 = G2.pop();
                    C2.children[C2.index] = h[f2];
                    while (C2.index > 0) {
                      C2 = G2.pop();
                    }
                    C2.index++;
                    G2.push(C2);
                    while (G2.length <= n) {
                      G2.push(F2 = {
                        children: [],
                        index: 0
                      });
                      C2.children[C2.index] = F2.children;
                      C2 = F2;
                    }
                    f2++;
                  }
                  if (n + 1 < a) {
                    G2.push(F2 = {
                      children: [],
                      index: 0
                    });
                    C2.children[C2.index] = F2.children;
                    C2 = F2;
                  }
                }
                return G2[0].children;
              }
              function a2(Q2, h, f2) {
                return 64 * ((Q2.P + 1) * h + f2);
              }
              function a7(Q2, h, f2, G2, n, E, a, C2, F2, d) {
                if (d == null) d = false;
                var T = f2.m,
                  U2 = f2.Z,
                  z2 = h,
                  J2 = 0,
                  V2 = 0,
                  r = 0,
                  D = 0,
                  a8,
                  q2 = 0,
                  X2,
                  O2,
                  _2,
                  N2,
                  e,
                  K2,
                  x = 0,
                  k2,
                  g2,
                  R2,
                  c;
                function Y2() {
                  if (V2 > 0) {
                    V2--;
                    return J2 >> V2 & 1;
                  }
                  J2 = Q2[h++];
                  if (J2 === 255) {
                    var I2 = Q2[h++];
                    if (I2) {
                      if (I2 === 220 && d) {
                        h += 2;
                        var l = Z2(Q2, h);
                        h += 2;
                        if (l > 0 && l !== f2.s) {
                          throw new DNLMarkerError("Found DNL marker (0xFFDC) while parsing scan data", l);
                        }
                      } else if (I2 === 217) {
                        if (d) {
                          var M2 = q2 * 8;
                          if (M2 > 0 && M2 < f2.s / 10) {
                            throw new DNLMarkerError("Found EOI marker (0xFFD9) while parsing scan data, possibly caused by incorrect `scanLines` parameter", M2);
                          }
                        }
                        throw new EOIMarkerError("Found EOI marker (0xFFD9) while parsing scan data");
                      }
                      throw new W2("unexpected marker");
                    }
                  }
                  V2 = 7;
                  return J2 >>> 7;
                }
                function u2(I2) {
                  var l = I2;
                  while (true) {
                    l = l[Y2()];
                    switch (typeof l) {
                      case "number":
                        return l;
                      case "object":
                        continue;
                    }
                    throw new W2("invalid huffman sequence");
                  }
                }
                function m2(I2) {
                  var e2 = 0;
                  while (I2 > 0) {
                    e2 = e2 << 1 | Y2();
                    I2--;
                  }
                  return e2;
                }
                function j2(I2) {
                  if (I2 === 1) {
                    return Y2() === 1 ? 1 : -1;
                  }
                  var e2 = m2(I2);
                  if (e2 >= 1 << I2 - 1) {
                    return e2;
                  }
                  return e2 + (-1 << I2) + 1;
                }
                function v2(X3, I2) {
                  var l = u2(X3.J),
                    M2 = l === 0 ? 0 : j2(l),
                    N3 = 1;
                  X3.D[I2] = X3.Q += M2;
                  while (N3 < 64) {
                    var S2 = u2(X3.i),
                      i = S2 & 15,
                      A2 = S2 >> 4;
                    if (i === 0) {
                      if (A2 < 15) {
                        break;
                      }
                      N3 += 16;
                      continue;
                    }
                    N3 += A2;
                    var o = p2[N3];
                    X3.D[I2 + o] = j2(i);
                    N3++;
                  }
                }
                function $2(X3, I2) {
                  var l = u2(X3.J),
                    M2 = l === 0 ? 0 : j2(l) << F2;
                  X3.D[I2] = X3.Q += M2;
                }
                function b2(X3, I2) {
                  X3.D[I2] |= Y2() << F2;
                }
                function P2(X3, I2) {
                  if (r > 0) {
                    r--;
                    return;
                  }
                  var N3 = E,
                    l = a;
                  while (N3 <= l) {
                    var M2 = u2(X3.i),
                      S2 = M2 & 15,
                      i = M2 >> 4;
                    if (S2 === 0) {
                      if (i < 15) {
                        r = m2(i) + (1 << i) - 1;
                        break;
                      }
                      N3 += 16;
                      continue;
                    }
                    N3 += i;
                    var A2 = p2[N3];
                    X3.D[I2 + A2] = j2(S2) * (1 << F2);
                    N3++;
                  }
                }
                function a4(X3, I2) {
                  var N3 = E,
                    l = a,
                    M2 = 0,
                    S2,
                    i;
                  while (N3 <= l) {
                    var A2 = I2 + p2[N3],
                      o = X3.D[A2] < 0 ? -1 : 1;
                    switch (D) {
                      case 0:
                        i = u2(X3.i);
                        S2 = i & 15;
                        M2 = i >> 4;
                        if (S2 === 0) {
                          if (M2 < 15) {
                            r = m2(M2) + (1 << M2);
                            D = 4;
                          } else {
                            M2 = 16;
                            D = 1;
                          }
                        } else {
                          if (S2 !== 1) {
                            throw new W2("invalid ACn encoding");
                          }
                          a8 = j2(S2);
                          D = M2 ? 2 : 3;
                        }
                        continue;
                      case 1:
                      case 2:
                        if (X3.D[A2]) {
                          X3.D[A2] += o * (Y2() << F2);
                        } else {
                          M2--;
                          if (M2 === 0) {
                            D = D === 2 ? 3 : 0;
                          }
                        }
                        break;
                      case 3:
                        if (X3.D[A2]) {
                          X3.D[A2] += o * (Y2() << F2);
                        } else {
                          X3.D[A2] = a8 << F2;
                          D = 0;
                        }
                        break;
                      case 4:
                        if (X3.D[A2]) {
                          X3.D[A2] += o * (Y2() << F2);
                        }
                        break;
                    }
                    N3++;
                  }
                  if (D === 4) {
                    r--;
                    if (r === 0) {
                      D = 0;
                    }
                  }
                }
                function H2(X3, I2, x2, l, M2) {
                  var S2 = x2 / T | 0,
                    i = x2 % T;
                  q2 = S2 * X3.A + l;
                  var A2 = i * X3.h + M2,
                    o = a2(X3, q2, A2);
                  I2(X3, o);
                }
                function w2(X3, I2, x2) {
                  q2 = x2 / X3.P | 0;
                  var l = x2 % X3.P,
                    M2 = a2(X3, q2, l);
                  I2(X3, M2);
                }
                var y = G2.length;
                if (U2) {
                  if (E === 0) {
                    K2 = C2 === 0 ? $2 : b2;
                  } else {
                    K2 = C2 === 0 ? P2 : a4;
                  }
                } else {
                  K2 = v2;
                }
                if (y === 1) {
                  g2 = G2[0].P * G2[0].c;
                } else {
                  g2 = T * f2.R;
                }
                while (x <= g2) {
                  var L2 = n ? Math.min(g2 - x, n) : g2;
                  if (L2 > 0) {
                    for (O2 = 0; O2 < y; O2++) {
                      G2[O2].Q = 0;
                    }
                    r = 0;
                    if (y === 1) {
                      X2 = G2[0];
                      for (e = 0; e < L2; e++) {
                        w2(X2, K2, x);
                        x++;
                      }
                    } else {
                      for (e = 0; e < L2; e++) {
                        for (O2 = 0; O2 < y; O2++) {
                          X2 = G2[O2];
                          R2 = X2.h;
                          c = X2.A;
                          for (_2 = 0; _2 < c; _2++) {
                            for (N2 = 0; N2 < R2; N2++) {
                              H2(X2, K2, x, _2, N2);
                            }
                          }
                        }
                        x++;
                      }
                    }
                  }
                  V2 = 0;
                  k2 = an2(Q2, h);
                  if (!k2) {
                    break;
                  }
                  if (k2.u) {
                    var a6 = L2 > 0 ? "unexpected" : "excessive";
                    h = k2.offset;
                  }
                  if (k2.M >= 65488 && k2.M <= 65495) {
                    h += 2;
                  } else {
                    break;
                  }
                }
                return h - z2;
              }
              function al(Q2, h, f2) {
                var G2 = Q2.$,
                  n = Q2.D,
                  E,
                  a,
                  C2,
                  F2,
                  d,
                  T,
                  U2,
                  z2,
                  J2,
                  V2,
                  Y2,
                  u2,
                  m2,
                  j2,
                  v2,
                  $2,
                  b2;
                if (!G2) {
                  throw new W2("missing required Quantization Table.");
                }
                for (var r = 0; r < 64; r += 8) {
                  J2 = n[h + r];
                  V2 = n[h + r + 1];
                  Y2 = n[h + r + 2];
                  u2 = n[h + r + 3];
                  m2 = n[h + r + 4];
                  j2 = n[h + r + 5];
                  v2 = n[h + r + 6];
                  $2 = n[h + r + 7];
                  J2 *= G2[r];
                  if ((V2 | Y2 | u2 | m2 | j2 | v2 | $2) === 0) {
                    b2 = s3 * J2 + 512 >> 10;
                    f2[r] = b2;
                    f2[r + 1] = b2;
                    f2[r + 2] = b2;
                    f2[r + 3] = b2;
                    f2[r + 4] = b2;
                    f2[r + 5] = b2;
                    f2[r + 6] = b2;
                    f2[r + 7] = b2;
                    continue;
                  }
                  V2 *= G2[r + 1];
                  Y2 *= G2[r + 2];
                  u2 *= G2[r + 3];
                  m2 *= G2[r + 4];
                  j2 *= G2[r + 5];
                  v2 *= G2[r + 6];
                  $2 *= G2[r + 7];
                  E = s3 * J2 + 128 >> 8;
                  a = s3 * m2 + 128 >> 8;
                  C2 = Y2;
                  F2 = v2;
                  d = ad * (V2 - $2) + 128 >> 8;
                  z2 = ad * (V2 + $2) + 128 >> 8;
                  T = u2 << 4;
                  U2 = j2 << 4;
                  E = E + a + 1 >> 1;
                  a = E - a;
                  b2 = C2 * ai2 + F2 * ar2 + 128 >> 8;
                  C2 = C2 * ar2 - F2 * ai2 + 128 >> 8;
                  F2 = b2;
                  d = d + U2 + 1 >> 1;
                  U2 = d - U2;
                  z2 = z2 + T + 1 >> 1;
                  T = z2 - T;
                  E = E + F2 + 1 >> 1;
                  F2 = E - F2;
                  a = a + C2 + 1 >> 1;
                  C2 = a - C2;
                  b2 = d * ao2 + z2 * ah + 2048 >> 12;
                  d = d * ah - z2 * ao2 + 2048 >> 12;
                  z2 = b2;
                  b2 = T * ac + U2 * t + 2048 >> 12;
                  T = T * t - U2 * ac + 2048 >> 12;
                  U2 = b2;
                  f2[r] = E + z2;
                  f2[r + 7] = E - z2;
                  f2[r + 1] = a + U2;
                  f2[r + 6] = a - U2;
                  f2[r + 2] = C2 + T;
                  f2[r + 5] = C2 - T;
                  f2[r + 3] = F2 + d;
                  f2[r + 4] = F2 - d;
                }
                for (var P2 = 0; P2 < 8; ++P2) {
                  J2 = f2[P2];
                  V2 = f2[P2 + 8];
                  Y2 = f2[P2 + 16];
                  u2 = f2[P2 + 24];
                  m2 = f2[P2 + 32];
                  j2 = f2[P2 + 40];
                  v2 = f2[P2 + 48];
                  $2 = f2[P2 + 56];
                  if ((V2 | Y2 | u2 | m2 | j2 | v2 | $2) === 0) {
                    b2 = s3 * J2 + 8192 >> 14;
                    if (b2 < -2040) {
                      b2 = 0;
                    } else if (b2 >= 2024) {
                      b2 = 255;
                    } else {
                      b2 = b2 + 2056 >> 4;
                    }
                    n[h + P2] = b2;
                    n[h + P2 + 8] = b2;
                    n[h + P2 + 16] = b2;
                    n[h + P2 + 24] = b2;
                    n[h + P2 + 32] = b2;
                    n[h + P2 + 40] = b2;
                    n[h + P2 + 48] = b2;
                    n[h + P2 + 56] = b2;
                    continue;
                  }
                  E = s3 * J2 + 2048 >> 12;
                  a = s3 * m2 + 2048 >> 12;
                  C2 = Y2;
                  F2 = v2;
                  d = ad * (V2 - $2) + 2048 >> 12;
                  z2 = ad * (V2 + $2) + 2048 >> 12;
                  T = u2;
                  U2 = j2;
                  E = (E + a + 1 >> 1) + 4112;
                  a = E - a;
                  b2 = C2 * ai2 + F2 * ar2 + 2048 >> 12;
                  C2 = C2 * ar2 - F2 * ai2 + 2048 >> 12;
                  F2 = b2;
                  d = d + U2 + 1 >> 1;
                  U2 = d - U2;
                  z2 = z2 + T + 1 >> 1;
                  T = z2 - T;
                  E = E + F2 + 1 >> 1;
                  F2 = E - F2;
                  a = a + C2 + 1 >> 1;
                  C2 = a - C2;
                  b2 = d * ao2 + z2 * ah + 2048 >> 12;
                  d = d * ah - z2 * ao2 + 2048 >> 12;
                  z2 = b2;
                  b2 = T * ac + U2 * t + 2048 >> 12;
                  T = T * t - U2 * ac + 2048 >> 12;
                  U2 = b2;
                  J2 = E + z2;
                  $2 = E - z2;
                  V2 = a + U2;
                  v2 = a - U2;
                  Y2 = C2 + T;
                  j2 = C2 - T;
                  u2 = F2 + d;
                  m2 = F2 - d;
                  if (J2 < 16) {
                    J2 = 0;
                  } else if (J2 >= 4080) {
                    J2 = 255;
                  } else {
                    J2 >>= 4;
                  }
                  if (V2 < 16) {
                    V2 = 0;
                  } else if (V2 >= 4080) {
                    V2 = 255;
                  } else {
                    V2 >>= 4;
                  }
                  if (Y2 < 16) {
                    Y2 = 0;
                  } else if (Y2 >= 4080) {
                    Y2 = 255;
                  } else {
                    Y2 >>= 4;
                  }
                  if (u2 < 16) {
                    u2 = 0;
                  } else if (u2 >= 4080) {
                    u2 = 255;
                  } else {
                    u2 >>= 4;
                  }
                  if (m2 < 16) {
                    m2 = 0;
                  } else if (m2 >= 4080) {
                    m2 = 255;
                  } else {
                    m2 >>= 4;
                  }
                  if (j2 < 16) {
                    j2 = 0;
                  } else if (j2 >= 4080) {
                    j2 = 255;
                  } else {
                    j2 >>= 4;
                  }
                  if (v2 < 16) {
                    v2 = 0;
                  } else if (v2 >= 4080) {
                    v2 = 255;
                  } else {
                    v2 >>= 4;
                  }
                  if ($2 < 16) {
                    $2 = 0;
                  } else if ($2 >= 4080) {
                    $2 = 255;
                  } else {
                    $2 >>= 4;
                  }
                  n[h + P2] = J2;
                  n[h + P2 + 8] = V2;
                  n[h + P2 + 16] = Y2;
                  n[h + P2 + 24] = u2;
                  n[h + P2 + 32] = m2;
                  n[h + P2 + 40] = j2;
                  n[h + P2 + 48] = v2;
                  n[h + P2 + 56] = $2;
                }
              }
              function a0(Q2, h) {
                var f2 = h.P,
                  G2 = h.c,
                  n = new Int16Array(64);
                for (var E = 0; E < G2; E++) {
                  for (var a = 0; a < f2; a++) {
                    var C2 = a2(h, E, a);
                    al(h, C2, n);
                  }
                }
                return h.D;
              }
              function an2(Q2, h, f2) {
                if (f2 == null) f2 = h;
                var G2 = Q2.length - 1,
                  n = f2 < h ? f2 : h;
                if (h >= G2) {
                  return null;
                }
                var E = Z2(Q2, h);
                if (E >= 65472 && E <= 65534) {
                  return {
                    u: null,
                    M: E,
                    offset: h
                  };
                }
                var a = Z2(Q2, n);
                while (!(a >= 65472 && a <= 65534)) {
                  if (++n >= G2) {
                    return null;
                  }
                  a = Z2(Q2, n);
                }
                return {
                  u: E.toString(16),
                  M: a,
                  offset: n
                };
              }
              ak2.prototype = {
                parse(Q2, h) {
                  if (h == null) h = {};
                  var f2 = h.F,
                    E = 0,
                    a = null,
                    C2 = null,
                    F2,
                    d,
                    T = 0;
                  function G2() {
                    var o = Z2(Q2, E);
                    E += 2;
                    var B2 = E + o - 2,
                      V3 = an2(Q2, B2, E);
                    if (V3 && V3.u) {
                      B2 = V3.offset;
                    }
                    var ab = Q2.subarray(E, B2);
                    E += ab.length;
                    return ab;
                  }
                  function n(F3) {
                    var o = Math.ceil(F3.o / 8 / F3.X),
                      B2 = Math.ceil(F3.s / 8 / F3.B);
                    for (var Y3 = 0; Y3 < F3.W.length; Y3++) {
                      R2 = F3.W[Y3];
                      var ab = Math.ceil(Math.ceil(F3.o / 8) * R2.h / F3.X),
                        af = Math.ceil(Math.ceil(F3.s / 8) * R2.A / F3.B),
                        ap = o * R2.h,
                        aq = B2 * R2.A,
                        ae2 = 64 * aq * (ap + 1);
                      R2.D = new Int16Array(ae2);
                      R2.P = ab;
                      R2.c = af;
                    }
                    F3.m = o;
                    F3.R = B2;
                  }
                  var U2 = [],
                    z2 = [],
                    J2 = [],
                    V2 = Z2(Q2, E);
                  E += 2;
                  if (V2 !== 65496) {
                    throw new W2("SOI not found");
                  }
                  V2 = Z2(Q2, E);
                  E += 2;
                  markerLoop: while (V2 !== 65497) {
                    var Y2, u2, m2;
                    switch (V2) {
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
                        var j2 = G2();
                        if (V2 === 65504) {
                          if (j2[0] === 74 && j2[1] === 70 && j2[2] === 73 && j2[3] === 70 && j2[4] === 0) {
                            a = {
                              version: {
                                d: j2[5],
                                T: j2[6]
                              },
                              K: j2[7],
                              j: j2[8] << 8 | j2[9],
                              H: j2[10] << 8 | j2[11],
                              S: j2[12],
                              I: j2[13],
                              C: j2.subarray(14, 14 + 3 * j2[12] * j2[13])
                            };
                          }
                        }
                        if (V2 === 65518) {
                          if (j2[0] === 65 && j2[1] === 100 && j2[2] === 111 && j2[3] === 98 && j2[4] === 101) {
                            C2 = {
                              version: j2[5] << 8 | j2[6],
                              k: j2[7] << 8 | j2[8],
                              q: j2[9] << 8 | j2[10],
                              a: j2[11]
                            };
                          }
                        }
                        break;
                      case 65499:
                        var v2 = Z2(Q2, E),
                          b2;
                        E += 2;
                        var $2 = v2 + E - 2;
                        while (E < $2) {
                          var r = Q2[E++],
                            P2 = new Uint16Array(64);
                          if (r >> 4 === 0) {
                            for (u2 = 0; u2 < 64; u2++) {
                              b2 = p2[u2];
                              P2[b2] = Q2[E++];
                            }
                          } else if (r >> 4 === 1) {
                            for (u2 = 0; u2 < 64; u2++) {
                              b2 = p2[u2];
                              P2[b2] = Z2(Q2, E);
                              E += 2;
                            }
                          } else {
                            throw new W2("DQT - invalid table spec");
                          }
                          U2[r & 15] = P2;
                        }
                        break;
                      case 65472:
                      case 65473:
                      case 65474:
                        if (F2) {
                          throw new W2("Only single frame JPEGs supported");
                        }
                        E += 2;
                        F2 = {};
                        F2.G = V2 === 65473;
                        F2.Z = V2 === 65474;
                        F2.precision = Q2[E++];
                        var D = Z2(Q2, E),
                          a4,
                          q2 = 0,
                          H2 = 0;
                        E += 2;
                        F2.s = f2 || D;
                        F2.o = Z2(Q2, E);
                        E += 2;
                        F2.W = [];
                        F2._ = {};
                        var a8 = Q2[E++];
                        for (Y2 = 0; Y2 < a8; Y2++) {
                          a4 = Q2[E];
                          var w2 = Q2[E + 1] >> 4,
                            y = Q2[E + 1] & 15;
                          if (q2 < w2) {
                            q2 = w2;
                          }
                          if (H2 < y) {
                            H2 = y;
                          }
                          var X2 = Q2[E + 2];
                          m2 = F2.W.push({
                            h: w2,
                            A: y,
                            L: X2,
                            $: null
                          });
                          F2._[a4] = m2 - 1;
                          E += 3;
                        }
                        F2.X = q2;
                        F2.B = H2;
                        n(F2);
                        break;
                      case 65476:
                        var O2 = Z2(Q2, E);
                        E += 2;
                        for (Y2 = 2; Y2 < O2;) {
                          var _2 = Q2[E++],
                            N2 = new Uint8Array(16),
                            e = 0;
                          for (u2 = 0; u2 < 16; u2++, E++) {
                            e += N2[u2] = Q2[E];
                          }
                          var K2 = new Uint8Array(e);
                          for (u2 = 0; u2 < e; u2++, E++) {
                            K2[u2] = Q2[E];
                          }
                          Y2 += 17 + e;
                          (_2 >> 4 === 0 ? J2 : z2)[_2 & 15] = a5(N2, K2);
                        }
                        break;
                      case 65501:
                        E += 2;
                        d = Z2(Q2, E);
                        E += 2;
                        break;
                      case 65498:
                        var x = ++T === 1 && !f2,
                          R2;
                        E += 2;
                        var k2 = Q2[E++],
                          g2 = [];
                        for (Y2 = 0; Y2 < k2; Y2++) {
                          var c = Q2[E++],
                            L2 = F2._[c];
                          R2 = F2.W[L2];
                          R2.index = c;
                          var a6 = Q2[E++];
                          R2.J = J2[a6 >> 4];
                          R2.i = z2[a6 & 15];
                          g2.push(R2);
                        }
                        var I2 = Q2[E++],
                          l = Q2[E++],
                          M2 = Q2[E++];
                        try {
                          var S2 = a7(Q2, E, F2, g2, d, I2, l, M2 >> 4, M2 & 15, x);
                          E += S2;
                        } catch (ex) {
                          if (ex instanceof DNLMarkerError) {
                            return this.parse(Q2, {
                              F: ex.s
                            });
                          } else if (ex instanceof EOIMarkerError) {
                            break markerLoop;
                          }
                          throw ex;
                        }
                        break;
                      case 65500:
                        E += 4;
                        break;
                      case 65535:
                        if (Q2[E] !== 255) {
                          E--;
                        }
                        break;
                      default:
                        var i = an2(Q2, E - 2, E - 3);
                        if (i && i.u) {
                          E = i.offset;
                          break;
                        }
                        if (E >= Q2.length - 1) {
                          break markerLoop;
                        }
                        throw new W2("JpegImage.parse - unknown marker: " + V2.toString(16));
                    }
                    V2 = Z2(Q2, E);
                    E += 2;
                  }
                  this.width = F2.o;
                  this.height = F2.s;
                  this.g = a;
                  this.b = C2;
                  this.W = [];
                  for (Y2 = 0; Y2 < F2.W.length; Y2++) {
                    R2 = F2.W[Y2];
                    var A2 = U2[R2.L];
                    if (A2) {
                      R2.$ = A2;
                    }
                    this.W.push({
                      index: R2.index,
                      e: a0(F2, R2),
                      l: R2.h / F2.X,
                      t: R2.A / F2.B,
                      P: R2.P,
                      c: R2.c
                    });
                  }
                  this.p = this.W.length;
                  return void 0;
                },
                Y(Q2, h, f2) {
                  if (f2 == null) f2 = false;
                  var G2 = this.width / Q2,
                    n = this.height / h,
                    E,
                    a,
                    C2,
                    F2,
                    d,
                    T,
                    U2,
                    z2,
                    J2,
                    V2,
                    Y2 = 0,
                    u2,
                    m2 = this.W.length,
                    j2 = Q2 * h * m2,
                    v2 = new Uint8ClampedArray(j2),
                    $2 = new Uint32Array(Q2),
                    b2 = 4294967288,
                    r;
                  for (U2 = 0; U2 < m2; U2++) {
                    E = this.W[U2];
                    a = E.l * G2;
                    C2 = E.t * n;
                    Y2 = U2;
                    u2 = E.e;
                    F2 = E.P + 1 << 3;
                    if (a !== r) {
                      for (d = 0; d < Q2; d++) {
                        z2 = 0 | d * a;
                        $2[d] = (z2 & b2) << 3 | z2 & 7;
                      }
                      r = a;
                    }
                    for (T = 0; T < h; T++) {
                      z2 = 0 | T * C2;
                      V2 = F2 * (z2 & b2) | (z2 & 7) << 3;
                      for (d = 0; d < Q2; d++) {
                        v2[Y2] = u2[V2 + $2[d]];
                        Y2 += m2;
                      }
                    }
                  }
                  var P2 = this.V;
                  if (!f2 && m2 === 4 && !P2) {
                    P2 = new Int32Array([-256, 255, -256, 255, -256, 255, -256, 255]);
                  }
                  if (P2) {
                    for (U2 = 0; U2 < j2;) {
                      for (z2 = 0, J2 = 0; z2 < m2; z2++, U2++, J2 += 2) {
                        v2[U2] = (v2[U2] * P2[J2] >> 8) + P2[J2 + 1];
                      }
                    }
                  }
                  return v2;
                },
                get f() {
                  if (this.b) {
                    return !!this.b.a;
                  }
                  if (this.p === 3) {
                    if (this.N === 0) {
                      return false;
                    } else if (this.W[0].index === 82 && this.W[1].index === 71 && this.W[2].index === 66) {
                      return false;
                    }
                    return true;
                  }
                  if (this.N === 1) {
                    return true;
                  }
                  return false;
                },
                z: function aj(Q2) {
                  var h, f2, G2;
                  for (var n = 0, E = Q2.length; n < E; n += 3) {
                    h = Q2[n];
                    f2 = Q2[n + 1];
                    G2 = Q2[n + 2];
                    Q2[n] = h - 179.456 + 1.402 * G2;
                    Q2[n + 1] = h + 135.459 - .344 * f2 - .714 * G2;
                    Q2[n + 2] = h - 226.816 + 1.772 * f2;
                  }
                  return Q2;
                },
                O: function aa(Q2) {
                  var h,
                    f2,
                    G2,
                    n,
                    E = 0;
                  for (var a = 0, C2 = Q2.length; a < C2; a += 4) {
                    h = Q2[a];
                    f2 = Q2[a + 1];
                    G2 = Q2[a + 2];
                    n = Q2[a + 3];
                    Q2[E++] = -122.67195406894 + f2 * (-660635669420364e-19 * f2 + .000437130475926232 * G2 - 54080610064599e-18 * h + .00048449797120281 * n - .154362151871126) + G2 * (-.000957964378445773 * G2 + .000817076911346625 * h - .00477271405408747 * n + 1.53380253221734) + h * (.000961250184130688 * h - .00266257332283933 * n + .48357088451265) + n * (-.000336197177618394 * n + .484791561490776);
                    Q2[E++] = 107.268039397724 + f2 * (219927104525741e-19 * f2 - .000640992018297945 * G2 + .000659397001245577 * h + .000426105652938837 * n - .176491792462875) + G2 * (-.000778269941513683 * G2 + .00130872261408275 * h + .000770482631801132 * n - .151051492775562) + h * (.00126935368114843 * h - .00265090189010898 * n + .25802910206845) + n * (-.000318913117588328 * n - .213742400323665);
                    Q2[E++] = -20.810012546947 + f2 * (-.000570115196973677 * f2 - 263409051004589e-19 * G2 + .0020741088115012 * h - .00288260236853442 * n + .814272968359295) + G2 * (-153496057440975e-19 * G2 - .000132689043961446 * h + .000560833691242812 * n - .195152027534049) + h * (.00174418132927582 * h - .00255243321439347 * n + .116935020465145) + n * (-.000343531996510555 * n + .24165260232407);
                  }
                  return Q2.subarray(0, E);
                },
                r: function a3(Q2) {
                  var h, f2, G2;
                  for (var n = 0, E = Q2.length; n < E; n += 4) {
                    h = Q2[n];
                    f2 = Q2[n + 1];
                    G2 = Q2[n + 2];
                    Q2[n] = 434.456 - h - 1.402 * G2;
                    Q2[n + 1] = 119.541 - h + .344 * f2 + .714 * G2;
                    Q2[n + 2] = 481.816 - h - 1.772 * f2;
                  }
                  return Q2;
                },
                U: function as2(Q2) {
                  var h,
                    f2,
                    G2,
                    n,
                    E = 0;
                  for (var a = 0, C2 = Q2.length; a < C2; a += 4) {
                    h = Q2[a];
                    f2 = Q2[a + 1];
                    G2 = Q2[a + 2];
                    n = Q2[a + 3];
                    Q2[E++] = 255 + h * (-6747147073602441e-20 * h + .0008379262121013727 * f2 + .0002894718188643294 * G2 + .003264231057537806 * n - 1.1185611867203937) + f2 * (26374107616089405e-21 * f2 - 8626949158638572e-20 * G2 - .0002748769067499491 * n - .02155688794978967) + G2 * (-3878099212869363e-20 * G2 - .0003267808279485286 * n + .0686742238595345) - n * (.0003361971776183937 * n + .7430659151342254);
                    Q2[E++] = 255 + h * (.00013596372813588848 * h + .000924537132573585 * f2 + .00010567359618683593 * G2 + .0004791864687436512 * n - .3109689587515875) + f2 * (-.00023545346108370344 * f2 + .0002702845253534714 * G2 + .0020200308977307156 * n - .7488052167015494) + G2 * (6834815998235662e-20 * G2 + .00015168452363460973 * n - .09751927774728933) - n * (.0003189131175883281 * n + .7364883807733168);
                    Q2[E++] = 255 + h * (13598650411385307e-21 * h + .00012423956175490851 * f2 + .0004751985097583589 * G2 - 36729317476630422e-22 * n - .05562186980264034) + f2 * (.00016141380598724676 * f2 + .0009692239130725186 * G2 + .0007782692450036253 * n - .44015232367526463) + G2 * (5068882914068769e-22 * G2 + .0017778369011375071 * n - .7591454649749609) - n * (.0003435319965105553 * n + .7063770186160144);
                  }
                  return Q2.subarray(0, E);
                },
                getData: function (Q2) {
                  var h = Q2.width,
                    f2 = Q2.height,
                    G2 = Q2.forceRGB,
                    n = Q2.isSourcePDF;
                  if (this.p > 4) {
                    throw new W2("Unsupported color mode");
                  }
                  var E = this.Y(h, f2, n);
                  if (this.p === 1 && G2) {
                    var a = E.length,
                      C2 = new Uint8ClampedArray(a * 3),
                      F2 = 0;
                    for (var d = 0; d < a; d++) {
                      var T = E[d];
                      C2[F2++] = T;
                      C2[F2++] = T;
                      C2[F2++] = T;
                    }
                    return C2;
                  } else if (this.p === 3 && this.f) {
                    return this.z(E);
                  } else if (this.p === 4) {
                    if (this.f) {
                      if (G2) {
                        return this.O(E);
                      }
                      return this.r(E);
                    } else if (G2) {
                      return this.U(E);
                    }
                  }
                  return E;
                }
              };
              return ak2;
            })();
          function a9(p2, t) {
            return p2[t] << 24 >> 24;
          }
          function Z2(p2, t) {
            return p2[t] << 8 | p2[t + 1];
          }
          function am(p2, t) {
            return (p2[t] << 24 | p2[t + 1] << 16 | p2[t + 2] << 8 | p2[t + 3]) >>> 0;
          }
          UTIF2.JpegDecoder = ak;
        })();