e.decode._decodeG3 = function (t, r, a, n, i, o, s, f) {
          for (var l = e.decode, h = r << 3, d = 0, u = "", c = [], _ = [], v = 0; v < o; v++) c.push(0);
          for (var w = 0, g = 0, b = 0, p = 0, m = 0, k = -1, y = "", x = 0, A = !0, E = 8 * Math.ceil(o / 8); h >>> 3 < r + a;) {
            b = l._findDiff(_, w + (0 == w ? 0 : 1), 1 - m), p = l._findDiff(_, b, m);
            var I = 0;
            if (1 == s && (I = t[h >>> 3] >>> 7 - (7 & h) & 1), 2 == s && (I = t[h >>> 3] >>> (7 & h) & 1), h++, u += I, A) {
              if (null != l._lens[m][u]) {
                var B = l._lens[m][u];
                u = "", d += B, B < 64 && (l._addNtimes(c, d, m), m = 1 - m, d = 0);
              }
            } else if ("H" == y) {
              if (null != l._lens[m][u]) {
                B = l._lens[m][u];
                u = "", d += B, B < 64 && (l._addNtimes(c, d, m), w += d, m = 1 - m, d = 0, 0 == --x && (y = ""));
              }
            } else "0001" == u && (u = "", l._addNtimes(c, p - w, m), w = p), "001" == u && (u = "", y = "H", x = 2), null != l._dmap[u] && (g = b + l._dmap[u], l._addNtimes(c, g - w, m), w = g, u = "", m = 1 - m);
            u.endsWith("000000000001") && (k >= 0 && l._writeBits(c, n, 8 * i + k * E), f && (1 == s && (A = 1 == (t[h >>> 3] >>> 7 - (7 & h) & 1)), 2 == s && (A = 1 == (t[h >>> 3] >>> (7 & h) & 1)), h++), u = "", m = 0, k++, w = 0, _ = l._makeDiff(c), c = []);
          }
          c.length == o && l._writeBits(c, n, 8 * i + k * E);
        }, e.decode._addNtimes = function (e, t, r) {
          for (var a = 0; a < t; a++) e.push(r);
        }, e.decode._writeBits = function (e, t, r) {
          for (var a = 0; a < e.length; a++) t[r + a >>> 3] |= e[a] << 7 - (r + a & 7);
        }, e.decode._decodeLZW = e.decode._decodeLZW = (s = 0, f = 0, l = 0, h = 0, d = function () {
          var e = r >>> 3,
            t = (n[e] << 16 | n[e + 1] << 8 | n[e + 2]) >>> 24 - (7 & r) - f & (1 << f) - 1;
          return r += f, t;
        }, u = new Uint32Array(16384), c = 0, _ = function (e) {
          f = e + 1, s = h + 1;
        }, v = function (e) {
          for (var t = e << 2, r = u[t + 2], a = o + r - 1; 65535 != t;) i[a--] = u[t], t = u[t + 1];
          o += r;
        }, w = function (e, t) {
          var r = s << 2,
            a = e << 2;
          u[r] = u[3 + (t << 2)], u[r + 1] = a, u[r + 2] = u[a + 2] + 1, u[r + 3] = u[a + 3], 1 + ++s == 1 << f && 12 != f && f++;
        }, function (e, t, a, f, g, b) {
          r = t << 3, n = e, i = f, o = g;
          var p = t + a << 3,
            m = 0,
            k = 0;
          for (function (e) {
            if (e != c) {
              c = e, h = 1 + (l = 1 << e);
              for (var t = 0; t < h + 1; t++) u[4 * t] = u[4 * t + 3] = t, u[4 * t + 1] = 65535, u[4 * t + 2] = 1;
            }
          }(b), _(b); r < p && (m = d()) != h;) {
            if (m == l) {
              if (_(b), (m = d()) == h) break;
              v(m);
            } else m < s ? (v(m), w(k, m)) : (w(k, k), v(s - 1));
            k = m;
          }
          return o;
        }), e.tags = {}, e._types = function () {
          var e = new Array(250);
          e.fill(0);
          return {
            basic: {
              main: e = e.concat([0, 0, 0, 0, 4, 3, 3, 3, 3, 3, 0, 0, 3, 0, 0, 0, 3, 0, 0, 2, 2, 2, 2, 4, 3, 0, 0, 3, 4, 4, 3, 3, 5, 5, 3, 2, 5, 5, 0, 0, 0, 0, 4, 4, 0, 0, 3, 3, 0, 0, 0, 0, 0, 0, 0, 2, 2, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 3, 5, 5, 3, 0, 3, 3, 4, 4, 4, 3, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 3, 3, 0, 0, 0, 0, 0, 0, 0, 7, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 4, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 3, 3, 5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 7, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]),
              rest: {
                33432: 2,
                33434: 5,
                33437: 5,
                34665: 4,
                34850: 3,
                34853: 4,
                34855: 3,
                34864: 3,
                34866: 4,
                36864: 7,
                36867: 2,
                36868: 2,
                37121: 7,
                37377: 10,
                37378: 5,
                37380: 10,
                37381: 5,
                37383: 3,
                37384: 3,
                37385: 3,
                37386: 5,
                37510: 7,
                37520: 2,
                37521: 2,
                37522: 2,
                40960: 7,
                40961: 3,
                40962: 4,
                40963: 4,
                40965: 4,
                41486: 5,
                41487: 5,
                41488: 3,
                41985: 3,
                41986: 3,
                41987: 3,
                41988: 5,
                41989: 3,
                41990: 3,
                41993: 3,
                41994: 3,
                41995: 7,
                41996: 3,
                42032: 2,
                42033: 2,
                42034: 5,
                42036: 2,
                42037: 2,
                59932: 7
              }
            },
            gps: {
              main: [1, 2, 5, 2, 5, 1, 5, 5, 0, 9],
              rest: {
                18: 2,
                29: 2
              }
            }
          };
        }(), e._readIFD = function (t, r, n, i, o, s) {
          var f = t.readUshort(r, n);
          n += 2;
          var l = {};
          s.debug && a("   ".repeat(o), i.length - 1, ">>>----------------");
          for (var h = 0; h < f; h++) {
            var d = t.readUshort(r, n);
            n += 2;
            var u = t.readUshort(r, n);
            n += 2;
            var c = t.readUint(r, n);
            n += 4;
            var _ = t.readUint(r, n);
            n += 4;
            var v = [];
            if (1 == u || 7 == u) {
              var w = c < 5 ? n - 4 : _;
              w + c > r.buffer.byteLength && (c = r.buffer.byteLength - w), v = new Uint8Array(r.buffer, w, c);
            }
            if (2 == u) {
              var g = c < 5 ? n - 4 : _,
                b = r[g],
                p = Math.max(0, Math.min(c - 1, r.length - g));
              b < 128 || 0 == p ? v.push(t.readASCII(r, g, p)) : v = new Uint8Array(r.buffer, g, p);
            }
            if (3 == u) for (var m = 0; m < c; m++) v.push(t.readUshort(r, (c < 3 ? n - 4 : _) + 2 * m));
            if (4 == u || 13 == u) for (m = 0; m < c; m++) v.push(t.readUint(r, (c < 2 ? n - 4 : _) + 4 * m));
            if (5 == u || 10 == u) {
              var k = 5 == u ? t.readUint : t.readInt;
              for (m = 0; m < c; m++) v.push([k(r, _ + 8 * m), k(r, _ + 8 * m + 4)]);
            }
            if (8 == u) for (m = 0; m < c; m++) v.push(t.readShort(r, (c < 3 ? n - 4 : _) + 2 * m));
            if (9 == u) for (m = 0; m < c; m++) v.push(t.readInt(r, (c < 2 ? n - 4 : _) + 4 * m));
            if (11 == u) for (m = 0; m < c; m++) v.push(t.readFloat(r, _ + 4 * m));
            if (12 == u) for (m = 0; m < c; m++) v.push(t.readDouble(r, _ + 8 * m));
            if (0 == c || 0 != v.length) {
              if (s.debug && a("   ".repeat(o), d, u, e.tags[d], v), l["t" + d] = v, 330 == d && l.t272 && "DSLR-A100" == l.t272[0]) ;else if (330 == d || 34665 == d || 34853 == d || 50740 == d && t.readUshort(r, t.readUint(v, 0)) < 300 || 61440 == d) {
                var y = 50740 == d ? [t.readUint(v, 0)] : v,
                  x = [];
                for (m = 0; m < y.length; m++) e._readIFD(t, r, y[m], x, o + 1, s);
                330 == d && (l.subIFD = x), 34665 == d && (l.exifIFD = x[0]), 34853 == d && (l.gpsiIFD = x[0]), 50740 == d && (l.dngPrvt = x[0]), 61440 == d && (l.fujiIFD = x[0]);
              }
              if (37500 == d && s.parseMN) {
                var A = v;
                if ("Nikon" == t.readASCII(A, 0, 5)) l.makerNote = e.decode(A.slice(10).buffer)[0];else if ("OLYMP" == t.readASCII(A, 0, 5) || "OM SYSTEM" == t.readASCII(A, 0, 9)) {
                  var E = [8208, 8224, 8240, 8256, 8272],
                    I = [];
                  e._readIFD(t, A, 77 == A[1] ? 16 : 85 == A[5] ? 12 : 8, I, o + 1, s);
                  var B = l.makerNote = I.pop();
                  for (m = 0; m < E.length; m++) {
                    var U = "t" + E[m];
                    null != B[U] && (e._readIFD(t, A, B[U][0], I, o + 1, s), B[U] = I.pop());
                  }
                  B.t12288 && (e._readIFD(t, B.t12288, 0, I, o + 1, s), B.t12288 = I.pop());
                } else if (t.readUshort(r, _) < 300 && t.readUshort(r, _ + 4) <= 12) {
                  I = [];
                  e._readIFD(t, r, _, I, o + 1, s), l.makerNote = I[0];
                }
              }
            } else if (a(d, "unknown TIFF tag type: ", u, "num:", c), 0 == h) return;
          }
          return i.push(l), s.debug && a("   ".repeat(o), "<<<---------------"), n;
        }, e._writeIFD = function (t, r, a, n, i) {
          var o = Object.keys(i),
            s = o.length;
          i.exifIFD && s--, i.gpsiIFD && s--, t.writeUshort(a, n, s);
          for (var f = (n += 2) + 12 * s + 4, l = 0; l < o.length; l++) {
            var h = o[l];
            if ("t34665" != h && "t34853" != h) {
              "exifIFD" == h && (h = "t34665"), "gpsiIFD" == h && (h = "t34853");
              var d = parseInt(h.slice(1)),
                u = r.main[d];
              if (null == u && (u = r.rest[d]), null == u || 0 == u) throw new Error("unknown type of tag: " + d);
              var c = i[h];
              if (34665 == d) c = [f], f = e._writeIFD(t, r, a, f, i.exifIFD)[1];
              if (34853 == d) c = [f], f = e._writeIFD(t, e._types.gps, a, f, i.gpsiIFD)[1];
              2 == u && (c = c[0] + "\0");
              var _ = c.length;
              t.writeUshort(a, n, d), n += 2, t.writeUshort(a, n, u), n += 2, t.writeUint(a, n, _);
              var v = [-1, 1, 1, 2, 4, 8, 0, 1, 0, 4, 8, 0, 8][u] * _,
                w = n += 4;
              if (v > 4 && (t.writeUint(a, n, f), w = f), 1 == u || 7 == u) for (var g = 0; g < _; g++) a[w + g] = c[g];else if (2 == u) t.writeASCII(a, w, c);else if (3 == u) for (g = 0; g < _; g++) t.writeUshort(a, w + 2 * g, c[g]);else if (4 == u) for (g = 0; g < _; g++) t.writeUint(a, w + 4 * g, c[g]);else if (5 == u || 10 == u) {
                var b = 5 == u ? t.writeUint : t.writeInt;
                for (g = 0; g < _; g++) {
                  var p = c[g],
                    m = p[0],
                    k = p[1];
                  if (null == m) throw "e";
                  b(a, w + 8 * g, m), b(a, w + 8 * g + 4, k);
                }
              } else if (9 == u) for (g = 0; g < _; g++) t.writeInt(a, w + 4 * g, c[g]);else {
                if (12 != u) throw u;
                for (g = 0; g < _; g++) t.writeDouble(a, w + 8 * g, c[g]);
              }
              v > 4 && (f += v += 1 & v), n += 4;
            }
          }
          return [n, f];
        }, e.toRGBA8 = function (e, t) {
          function r(e) {
            return e < .0031308 ? 12.92 * e : 1.055 * Math.pow(e, 1 / 2.4) - .055;
          }
          var n = e.width,
            i = e.height,
            o = n * i,
            s = e.data,
            f = new Uint8Array(4 * o),
            l = e.t262 ? e.t262[0] : 2,
            h = e.t258 ? Math.min(32, e.t258[0]) : 1;
          null == e.t262 && 1 == h && (l = 0);
          var d = e.t277 ? e.t277[0] : e.t258 ? e.t258.length : [1, 1, 3, 1, 1, 4, 3][l],
            u = e.t339 ? e.t339[0] : null;
          if (1 == l && 32 == h && 3 != u) throw "e";
          var c = Math.ceil(d * h * n / 8);
          if (0 == l) {
            t = 1 / 256;
            for (var _ = 0; _ < i; _++) {
              var v = _ * c,
                w = _ * n;
              if (1 == h) for (var g = 0; g < n; g++) {
                var b = w + g << 2,
                  p = s[v + (g >> 3)] >> 7 - (7 & g) & 1;
                f[b] = f[b + 1] = f[b + 2] = 255 * (1 - p), f[b + 3] = 255;
              }
              if (4 == h) for (g = 0; g < n; g++) {
                b = w + g << 2, p = s[v + (g >> 1)] >> 4 - 4 * (1 & g) & 15;
                f[b] = f[b + 1] = f[b + 2] = 17 * (15 - p), f[b + 3] = 255;
              }
              if (8 == h) for (g = 0; g < n; g++) {
                b = w + g << 2, p = s[v + g];
                f[b] = f[b + 1] = f[b + 2] = 255 - p, f[b + 3] = 255;
              }
              if (16 == h) for (g = 0; g < n; g++) {
                b = w + g << 2, p = s[(k = v + 2 * g) + 1] << 8 | s[k];
                f[b] = f[b + 1] = f[b + 2] = Math.min(255, 255 - ~~(p * t)), f[b + 3] = 255;
              }
            }
          } else if (1 == l) {
            null == t && (t = 1 / 256);
            var m = 3 & s.length ? null : new Float32Array(s.buffer);
            for (_ = 0; _ < i; _++) {
              v = _ * c, w = _ * n;
              if (1 == h) for (g = 0; g < n; g++) {
                b = w + g << 2, p = s[v + (g >> 3)] >> 7 - (7 & g) & 1;
                f[b] = f[b + 1] = f[b + 2] = 255 * p, f[b + 3] = 255;
              }
              if (2 == h) for (g = 0; g < n; g++) {
                b = w + g << 2, p = s[v + (g >> 2)] >> 6 - 2 * (3 & g) & 3;
                f[b] = f[b + 1] = f[b + 2] = 85 * p, f[b + 3] = 255;
              }
              if (8 == h) for (g = 0; g < n; g++) {
                b = w + g << 2, p = s[v + g * d];
                f[b] = f[b + 1] = f[b + 2] = p, f[b + 3] = 255;
              }
              if (16 == h) for (g = 0; g < n; g++) {
                b = w + g << 2, p = s[(k = v + 2 * g) + 1] << 8 | s[k];
                f[b] = f[b + 1] = f[b + 2] = Math.min(255, ~~(p * t)), f[b + 3] = 255;
              }
              if (32 == h) for (g = 0; g < n; g++) {
                var k;
                b = w + g << 2, p = m[k = (v >>> 2) + g];
                f[b] = f[b + 1] = f[b + 2] = ~~(.5 + 255 * p), f[b + 3] = 255;
              }
            }
          } else if (2 == l) {
            if (8 == h) {
              if (1 == d) for (g = 0; g < o; g++) f[4 * g] = f[4 * g + 1] = f[4 * g + 2] = s[g], f[4 * g + 3] = 255;
              if (3 == d) for (g = 0; g < o; g++) {
                var y = 3 * g;
                f[b = g << 2] = s[y], f[b + 1] = s[y + 1], f[b + 2] = s[y + 2], f[b + 3] = 255;
              }
              if (d >= 4) for (g = 0; g < o; g++) {
                y = g * d;
                f[b = g << 2] = s[y], f[b + 1] = s[y + 1], f[b + 2] = s[y + 2], f[b + 3] = s[y + 3];
              }
            } else if (16 == h) {
              if (4 == d) for (g = 0; g < o; g++) {
                y = 8 * g + 1;
                f[b = g << 2] = s[y], f[b + 1] = s[y + 2], f[b + 2] = s[y + 4], f[b + 3] = s[y + 6];
              }
              if (3 == d) for (g = 0; g < o; g++) {
                y = 6 * g + 1;
                f[b = g << 2] = s[y], f[b + 1] = s[y + 2], f[b + 2] = s[y + 4], f[b + 3] = 255;
              }
            } else {
              if (32 != h) throw h;
              var x = new Float32Array(s.buffer),
                A = 0;
              for (g = 0; g < x.length; g++) A = Math.min(A, x[g]);
              if (A < 0) for (g = 0; g < s.length; g += 4) {
                var E = s[g];
                s[g] = s[g + 3], s[g + 3] = E, E = s[g + 1], s[g + 1] = s[g + 2], s[g + 2] = E;
              }
              var I = [];
              for (g = 0; g < 65536; g++) I.push(r(g / 65535));
              for (g = 0; g < x.length; g++) {
                var B = Math.max(0, Math.min(1, x[g]));
                x[g] = I[~~(.5 + 65535 * B)];
              }
              if (3 == d) for (g = 0; g < o; g++) {
                y = 3 * g;
                f[b = g << 2] = ~~(.5 + 255 * x[y]), f[b + 1] = ~~(.5 + 255 * x[y + 1]), f[b + 2] = ~~(.5 + 255 * x[y + 2]), f[b + 3] = 255;
              } else {
                if (4 != d) throw d;
                for (g = 0; g < o; g++) {
                  y = 4 * g;
                  f[b = g << 2] = ~~(.5 + 255 * x[y]), f[b + 1] = ~~(.5 + 255 * x[y + 1]), f[b + 2] = ~~(.5 + 255 * x[y + 2]), f[b + 3] = ~~(.5 + 255 * x[y + 3]);
                }
              }
            }
          } else if (3 == l) {
            var U = e.t320,
              z = 1 << h,
              D = 8 == h && d > 1 && e.t338 && 0 != e.t338[0];
            for (_ = 0; _ < i; _++) for (var S = 0; S < n; S++) {
              b = (g = _ * n + S) << 2;
              var M = 0,
                F = _ * c;
              if (1 == h) M = s[F + (S >>> 3)] >>> 7 - (7 & S) & 1;else if (2 == h) M = s[F + (S >>> 2)] >>> 6 - 2 * (3 & S) & 3;else if (4 == h) M = s[F + (S >>> 1)] >>> 4 - 4 * (1 & S) & 15;else {
                if (8 != h) throw h;
                M = s[F + S * d];
              }
              f[b] = U[M] >> 8, f[b + 1] = U[z + M] >> 8, f[b + 2] = U[z + z + M] >> 8, f[b + 3] = D ? s[F + S * d + 1] : 255;
            }
          } else if (5 == l) {
            var C = d > 4 ? 1 : 0;
            for (g = 0; g < o; g++) {
              b = g << 2;
              var N = g * d;
              if (window.UDOC) {
                var O = s[N],
                  L = s[N + 1],
                  Z = s[N + 2],
                  R = s[N + 3],
                  P = UDOC.C.cmykToRgb([O * (1 / 255), L * (1 / 255), Z * (1 / 255), R * (1 / 255)]);
                f[b] = ~~(.5 + 255 * P[0]), f[b + 1] = ~~(.5 + 255 * P[1]), f[b + 2] = ~~(.5 + 255 * P[2]);
              } else {
                O = 255 - s[N], L = 255 - s[N + 1], Z = 255 - s[N + 2], R = (255 - s[N + 3]) * (1 / 255);
                f[b] = ~~(O * R + .5), f[b + 1] = ~~(L * R + .5), f[b + 2] = ~~(Z * R + .5);
              }
              f[b + 3] = 255 * (1 - C) + s[N + 4] * C;
            }
          } else if (6 == l && e.t278) {
            var T = e.t278[0];
            for (_ = 0; _ < i; _ += T) {
              g = _ * n;
              for (var G = T * n, j = 0; j < G; j++) {
                b = 4 * (g + j), Z = s[(N = 3 * g + 4 * (j >>> 1)) + (1 & j)];
                var J = s[N + 2] - 128,
                  H = s[N + 3] - 128,
                  W = Z + ((H >> 2) + (H >> 3) + (H >> 5)),
                  K = Z - ((J >> 2) + (J >> 4) + (J >> 5)) - ((H >> 1) + (H >> 3) + (H >> 4) + (H >> 5)),
                  Y = Z + (J + (J >> 1) + (J >> 2) + (J >> 6));
                f[b] = Math.max(0, Math.min(255, W)), f[b + 1] = Math.max(0, Math.min(255, K)), f[b + 2] = Math.max(0, Math.min(255, Y)), f[b + 3] = 255;
              }
            }
          } else if (32845 == l) for (_ = 0; _ < i; _++) for (S = 0; S < n; S++) {
            b = 4 * (_ * n + S);
            var q = s[(N = 6 * (_ * n + S)) + 1] << 8 | s[N],
              X = (q = Math.pow(2, (q + .5) / 256 - 64), (s[N + 3] + .5) / 410),
              Q = (s[N + 5] + .5) / 410,
              V = 9 * X / (6 * X - 16 * Q + 12),
              $ = 4 * Q / (6 * X - 16 * Q + 12),
              ee = V * q / $,
              te = (1 - V - $) * q / $;
            W = 2.69 * ee - 1.276 * (Z = q) - .414 * te, K = -1.022 * ee + 1.978 * Z + .044 * te, Y = .061 * ee - .224 * Z + 1.163 * te;
            f[b] = 255 * r(Math.min(W, 1)), f[b + 1] = 255 * r(Math.min(K, 1)), f[b + 2] = 255 * r(Math.min(Y, 1)), f[b + 3] = 255;
          } else a("Unknown Photometric interpretation: " + l);
          return f;
        }, e.replaceIMG = function (t) {
          null == t && (t = document.getElementsByTagName("img"));
          for (var r = ["tif", "tiff", "dng", "cr2", "nef"], a = 0; a < t.length; a++) {
            var n = t[a],
              i = n.getAttribute("src");
            if (null != i) {
              var o = i.split(".").pop().toLowerCase();
              if (-1 != r.indexOf(o)) {
                var s = new XMLHttpRequest();
                e._xhrs.push(s), e._imgs.push(n), s.open("GET", i), s.responseType = "arraybuffer", s.onload = e._imgLoaded, s.send();
              }
            }
          }
        }, e._xhrs = [], e._imgs = [], e._imgLoaded = function (t) {
          var r = e._xhrs.indexOf(t.target),
            a = e._imgs[r];
          e._xhrs.splice(r, 1), e._imgs.splice(r, 1), a.setAttribute("src", e.bufferToURI(t.target.response));
        }, e.bufferToURI = function (t) {
          var r = e.decode(t),
            a = r,
            n = 0,
            i = a[0];
          r[0].subIFD && (a = a.concat(r[0].subIFD));
          for (var o = 0; o < a.length; o++) {
            var s = a[o];
            if (!(null == s.t258 || s.t258.length < 3)) {
              var f = s.t256 * s.t257;
              f > n && (n = f, i = s);
            }
          }
          e.decodeImage(t, i, r);
          var l = e.toRGBA8(i),
            h = i.width,
            d = i.height,
            u = document.createElement("canvas");
          u.width = h, u.height = d;
          var c = u.getContext("2d"),
            _ = new ImageData(new Uint8ClampedArray(l.buffer), h, d);
          return c.putImageData(_, 0, 0), u.toDataURL();
        }, e._binBE = {
          nextZero: function (e, t) {
            for (; 0 != e[t];) t++;
            return t;
          },
          readUshort: function (e, t) {
            return e[t] << 8 | e[t + 1];
          },
          readShort: function (t, r) {
            var a = e._binBE.ui8;
            return a[0] = t[r + 1], a[1] = t[r + 0], e._binBE.i16[0];
          },
          readInt: function (t, r) {
            var a = e._binBE.ui8;
            return a[0] = t[r + 3], a[1] = t[r + 2], a[2] = t[r + 1], a[3] = t[r + 0], e._binBE.i32[0];
          },
          readUint: function (t, r) {
            var a = e._binBE.ui8;
            return a[0] = t[r + 3], a[1] = t[r + 2], a[2] = t[r + 1], a[3] = t[r + 0], e._binBE.ui32[0];
          },
          readASCII: function (e, t, r) {
            for (var a = "", n = 0; n < r; n++) a += String.fromCharCode(e[t + n]);
            return a;
          },
          readFloat: function (t, r) {
            for (var a = e._binBE.ui8, n = 0; n < 4; n++) a[n] = t[r + 3 - n];
            return e._binBE.fl32[0];
          },
          readDouble: function (t, r) {
            for (var a = e._binBE.ui8, n = 0; n < 8; n++) a[n] = t[r + 7 - n];
            return e._binBE.fl64[0];
          },
          writeUshort: function (e, t, r) {
            e[t] = r >> 8 & 255, e[t + 1] = 255 & r;
          },
          writeInt: function (t, r, a) {
            var n = e._binBE.ui8;
            e._binBE.i32[0] = a, t[r + 3] = n[0], t[r + 2] = n[1], t[r + 1] = n[2], t[r + 0] = n[3];
          },
          writeUint: function (e, t, r) {
            e[t] = r >> 24 & 255, e[t + 1] = r >> 16 & 255, e[t + 2] = r >> 8 & 255, e[t + 3] = 255 & r;
          },
          writeASCII: function (e, t, r) {
            for (var a = 0; a < r.length; a++) e[t + a] = r.charCodeAt(a);
          },
          writeDouble: function (t, r, a) {
            e._binBE.fl64[0] = a;
            for (var n = 0; n < 8; n++) t[r + n] = e._binBE.ui8[7 - n];
          }
        }, e._binBE.ui8 = new Uint8Array(8), e._binBE.i16 = new Int16Array(e._binBE.ui8.buffer), e._binBE.i32 = new Int32Array(e._binBE.ui8.buffer), e._binBE.ui32 = new Uint32Array(e._binBE.ui8.buffer), e._binBE.fl32 = new Float32Array(e._binBE.ui8.buffer), e._binBE.fl64 = new Float64Array(e._binBE.ui8.buffer), e._binLE = {
          nextZero: e._binBE.nextZero,
          readUshort: function (e, t) {
            return e[t + 1] << 8 | e[t];
          },
          readShort: function (t, r) {
            var a = e._binBE.ui8;
            return a[0] = t[r + 0], a[1] = t[r + 1], e._binBE.i16[0];
          },
          readInt: function (t, r) {
            var a = e._binBE.ui8;
            return a[0] = t[r + 0], a[1] = t[r + 1], a[2] = t[r + 2], a[3] = t[r + 3], e._binBE.i32[0];
          },
          readUint: function (t, r) {
            var a = e._binBE.ui8;
            return a[0] = t[r + 0], a[1] = t[r + 1], a[2] = t[r + 2], a[3] = t[r + 3], e._binBE.ui32[0];
          },
          readASCII: e._binBE.readASCII,
          readFloat: function (t, r) {
            for (var a = e._binBE.ui8, n = 0; n < 4; n++) a[n] = t[r + n];
            return e._binBE.fl32[0];
          },
          readDouble: function (t, r) {
            for (var a = e._binBE.ui8, n = 0; n < 8; n++) a[n] = t[r + n];
            return e._binBE.fl64[0];
          },
          writeUshort: function (e, t, r) {
            e[t] = 255 & r, e[t + 1] = r >> 8 & 255;
          },
          writeInt: function (t, r, a) {
            var n = e._binBE.ui8;
            e._binBE.i32[0] = a, t[r + 0] = n[0], t[r + 1] = n[1], t[r + 2] = n[2], t[r + 3] = n[3];
          },
          writeUint: function (e, t, r) {
            e[t] = r >>> 0 & 255, e[t + 1] = r >>> 8 & 255, e[t + 2] = r >>> 16 & 255, e[t + 3] = r >>> 24 & 255;
          },
          writeASCII: e._binBE.writeASCII
        }, e._copyTile = function (e, t, r, a, n, i, o, s) {
          for (var f = Math.min(t, n - o), l = Math.min(r, i - s), h = 0; h < l; h++) for (var d = (s + h) * n + o, u = h * t, c = 0; c < f; c++) a[d + c] = e[u + c];
        }, e.LosslessJpegDecode = function () {
          var e, t;
          function r() {
            return e[t++];
          }
          function a() {
            return e[t++] << 8 | e[t++];
          }
          function n(e) {
            for (var t = r(), a = [0, 0, 0, 255], n = [], o = 0; o < 16; o++) n[o] = r();
            for (o = 0; o < 16; o++) for (var s = 0; s < n[o]; s++) {
              a[i(a, 0, o + 1, 1) + 3] = r();
            }
            var f = new Uint8Array(256);
            e[t] = [new Uint8Array(a), f];
            for (o = 0; o < 256; o++) {
              for (var l = 8, h = o, d = 0; 255 == a[d + 3] && 0 != l;) d = a[d + (h >> --l & 1)];
              f[o] = d;
            }
          }
          function i(e, t, r, a) {
            if (255 != e[t + 3]) return 0;
            if (0 == r) return t;
            for (var n = 0; n < 2; n++) {
              0 == e[t + n] && (e[t + n] = e.length, e.push(0, 0, a, 255));
              var o = i(e, e[t + n], r - 1, a + 1);
              if (0 != o) return o;
            }
            return 0;
          }
          function o(e) {
            for (var t = e.b, r = e.f; t < 25 && e.a < e.d;) {
              var a = e.data[e.a++];
              255 != a || e.c || e.a++, r = r << 8 | a, t += 8;
            }
            if (t < 0) throw "e";
            e.b = t, e.f = r;
          }
          function s(e, t) {
            return t.b < e && o(t), t.f >> (t.b -= e) & 65535 >> 16 - e;
          }
          function f(e, t) {
            var r = e[0],
              a = 0,
              n = 255;
            t.b < 16 && o(t);
            var i = t.f >> t.b - 8 & 255;
            for (n = r[(a = e[1][i]) + 3], t.b -= r[a + 2]; 255 == n;) n = r[(a = r[a + (t.f >> --t.b & 1)]) + 3];
            return n;
          }
          function l(e, t) {
            return e < 32768 >> 16 - t && (e += 1 - (1 << t)), e;
          }
          function h(e, t) {
            var r = f(e, t);
            return 0 == r ? 0 : 16 == r ? -32768 : l(s(r, t), r);
          }
          function d(e, t, r, a, n, i) {
            for (var o = 0, s = 0; s < i; s++) {
              for (var f = s * t, l = 0; l < t; l += n) {
                o++;
                for (var d = 0; d < n; d++) e[f + l + d] = h(a[d], r);
              }
              if (0 != r.e && o % r.e == 0 && 0 != s) {
                for (var u = r.a, c = r.data; 255 != c[u] || !(208 <= c[u + 1] && c[u + 1] <= 215);) u--;
                r.a = u + 2, r.f = 0, r.b = 0;
              }
            }
          }
          function u(e, t) {
            return l(s(e, t), e);
          }
          function c(e, t, r, a, n, i, o, s) {
            for (var f = r * o, l = n; l < i; l++) e[l] += 1 << s - 1;
            for (var h = o; h < f; h += o) for (l = n; l < i; l++) e[h + l] += e[h + l - o];
            for (var d = 1; d < a; d++) {
              var u = d * f;
              for (l = n; l < i; l++) e[u + l] += e[u + l - f];
              for (h = o; h < f; h += o) for (l = n; l < i; l++) {
                var c = u + h + l,
                  _ = c - f,
                  v = e[c - o],
                  w = 0;
                if (0 == t) w = 0;else if (1 == t) w = v;else if (2 == t) w = e[_];else if (3 == t) w = e[_ - o];else if (4 == t) w = v + (e[_] - e[_ - o]);else if (5 == t) w = v + (e[_] - e[_ - o] >>> 1);else if (6 == t) w = e[_] + (v - e[_ - o] >>> 1);else {
                  if (7 != t) throw t;
                  w = v + e[_] >>> 1;
                }
                e[c] += w;
              }
            }
          }
          return function (i) {
            if (e = i, t = 0, 65496 != a()) throw "e";
            for (var o = [], s = 0, l = 0, h = 0, _ = [], v = [], w = [], g = 0, b = 0, p = 0;;) {
              var m = a();
              if (65535 != m) {
                var k = a();
                if (65475 == m) {
                  l = r(), b = a(), p = a(), g = r();
                  for (var y = 0; y < g; y++) {
                    var x = r(),
                      A = r();
                    if (0 != r()) throw "e";
                    o[x] = [y, A >> 4, 15 & A];
                  }
                } else if (65476 == m) for (var E = t + k - 2; t < E;) n(v);else {
                  if (65498 == m) {
                    t++;
                    for (y = 0; y < g; y++) {
                      var I = o[r()];
                      w[I[0]] = v[r() >>> 4], _[I[0]] = I.slice(1);
                    }
                    s = r(), t += 2;
                    break;
                  }
                  65501 == m ? h = a() : t += k - 2;
                }
              } else t--;
            }
            var B = new (l > 8 ? Uint16Array : Uint8Array)(b * p * g),
              U = {
                b: 0,
                f: 0,
                c: 8 == s,
                a: t,
                data: e,
                d: e.length,
                e: h
              };
            if (U.c) !function (r, a, n, i, o) {
              for (var s = e.length - t, l = 0; l < s; l += 4) {
                var h = e[t + l];
                e[t + l] = e[t + l + 3], e[t + l + 3] = h, h = e[t + l + 1], e[t + l + 1] = e[t + l + 2], e[t + l + 2] = h;
              }
              for (var d = 0; d < o; d++) for (var c = 32768, _ = 32768, v = 0; v < a; v += 2) {
                var w = f(i, n),
                  g = f(i, n);
                0 != w && (c += u(w, n)), 0 != g && (_ += u(g, n)), r[d * a + v] = 65535 & c, r[d * a + v + 1] = 65535 & _;
              }
            }(B, p * g, U, w[0], b);else {
              var z = [],
                D = 0,
                S = 0;
              for (y = 0; y < g; y++) {
                var M = _[y];
                (G = M[0]) > D && (D = G), (T = M[1]) > S && (S = T), z.push(G * T);
              }
              if (1 != D || 1 != S) {
                if (3 != g || 1 != z[1] || 1 != z[2]) throw "e";
                if (2 != D || 1 != S && 2 != S) throw "e";
                var F = [],
                  C = 0;
                for (y = 0; y < g; y++) {
                  for (var N = 0; N < z[y]; N++) F.push(w[y]);
                  C += z[y];
                }
                var O = p / D,
                  L = b / S,
                  Z = O * L;
                d(B, O * C, U, F, C, L), c(B, s, O, L, C - 2, C, C, l);
                var R = new Uint16Array(Z * z[0]);
                if (2 == D && 2 == S) {
                  for (y = 0; y < Z; y++) R[4 * y] = B[6 * y], R[4 * y + 1] = B[6 * y + 1], R[4 * y + 2] = B[6 * y + 2], R[4 * y + 3] = B[6 * y + 3];
                  c(R, s, 4 * O, L, 0, 1, 1, l);
                  for (y = 0; y < Z; y++) B[6 * y] = R[4 * y], B[6 * y + 1] = R[4 * y + 1], B[6 * y + 2] = R[4 * y + 2], B[6 * y + 3] = R[4 * y + 3];
                }
                if (2 == D && 1 == S) {
                  for (y = 0; y < Z; y++) R[2 * y] = B[4 * y], R[2 * y + 1] = B[4 * y + 1];
                  c(R, s, 2 * O, L, 0, 1, 1, l);
                  for (y = 0; y < Z; y++) B[4 * y] = R[2 * y], B[4 * y + 1] = R[2 * y + 1];
                }
                for (var P = B.slice(0), T = 0; T < b; T++) if (2 == S) for (var G = 0; G < p; G++) {
                  var j = ((T >>> 1) * O + (G >>> 1)) * C,
                    J = 2 * (1 & T) + (1 & G);
                  B[H = (T * p + G) * g] = P[j + J], B[H + 1] = P[j + 4], B[H + 2] = P[j + 5];
                } else for (G = 0; G < p; G++) {
                  var H;
                  j = (T * O + (G >>> 1)) * C, J = 1 & G;
                  B[H = (T * p + G) * g] = P[j + J], B[H + 1] = P[j + 2], B[H + 2] = P[j + 3];
                }
              } else if (d(B, p * g, U, w, g, b), 0 == h) c(B, s, p, b, 0, g, g, l);else {
                var W = Math.floor(h / p);
                for (T = 0; T < b; T += W) {
                  var K = B.slice(T * p * g, (T + W) * p * g);
                  c(K, s, p, W, 0, g, g, l), B.set(K, T * p * g);
                }
              }
            }
            return B;
          };
        }()