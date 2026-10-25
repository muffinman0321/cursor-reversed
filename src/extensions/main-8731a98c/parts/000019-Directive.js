"use strict";

        function r(e, t) {
          if (!e) throw new Error(t || "Assertion failed");
        }
        function o(e, t) {
          e.super_ = t;
          var n = function () {};
          n.prototype = t.prototype, e.prototype = new n(), e.prototype.constructor = e;
        }
        function i(e, t, n) {
          if (i.isBN(e)) return e;
          this.negative = 0, this.words = null, this.length = 0, this.red = null, null !== e && ("le" !== t && "be" !== t || (n = t, t = 10), this._init(e || 0, t || 10, n || "be"));
        }
        var s;
        "object" == typeof e ? e.exports = i : t.BN = i, i.BN = i, i.wordSize = 26;
        try {
          s = "undefined" != typeof window && void 0 !== window.Buffer ? window.Buffer : n(181).Buffer;
        } catch (e) {}
        function a(e, t) {
          var n = e.charCodeAt(t);
          return n >= 65 && n <= 70 ? n - 55 : n >= 97 && n <= 102 ? n - 87 : n - 48 & 15;
        }
        function u(e, t, n) {
          var r = a(e, n);
          return n - 1 >= t && (r |= a(e, n - 1) << 4), r;
        }
        function l(e, t, n, r) {
          for (var o = 0, i = Math.min(e.length, n), s = t; s < i; s++) {
            var a = e.charCodeAt(s) - 48;
            o *= r, o += a >= 49 ? a - 49 + 10 : a >= 17 ? a - 17 + 10 : a;
          }
          return o;
        }
        i.isBN = function (e) {
          return e instanceof i || null !== e && "object" == typeof e && e.constructor.wordSize === i.wordSize && Array.isArray(e.words);
        }, i.max = function (e, t) {
          return e.cmp(t) > 0 ? e : t;
        }, i.min = function (e, t) {
          return e.cmp(t) < 0 ? e : t;
        }, i.prototype._init = function (e, t, n) {
          if ("number" == typeof e) return this._initNumber(e, t, n);
          if ("object" == typeof e) return this._initArray(e, t, n);
          "hex" === t && (t = 16), r(t === (0 | t) && t >= 2 && t <= 36);
          var o = 0;
          "-" === (e = e.toString().replace(/\s+/g, ""))[0] && (o++, this.negative = 1), o < e.length && (16 === t ? this._parseHex(e, o, n) : (this._parseBase(e, t, o), "le" === n && this._initArray(this.toArray(), t, n)));
        }, i.prototype._initNumber = function (e, t, n) {
          e < 0 && (this.negative = 1, e = -e), e < 67108864 ? (this.words = [67108863 & e], this.length = 1) : e < 4503599627370496 ? (this.words = [67108863 & e, e / 67108864 & 67108863], this.length = 2) : (r(e < 9007199254740992), this.words = [67108863 & e, e / 67108864 & 67108863, 1], this.length = 3), "le" === n && this._initArray(this.toArray(), t, n);
        }, i.prototype._initArray = function (e, t, n) {
          if (r("number" == typeof e.length), e.length <= 0) return this.words = [0], this.length = 1, this;
          this.length = Math.ceil(e.length / 3), this.words = new Array(this.length);
          for (var o = 0; o < this.length; o++) this.words[o] = 0;
          var i,
            s,
            a = 0;
          if ("be" === n) for (o = e.length - 1, i = 0; o >= 0; o -= 3) s = e[o] | e[o - 1] << 8 | e[o - 2] << 16, this.words[i] |= s << a & 67108863, this.words[i + 1] = s >>> 26 - a & 67108863, (a += 24) >= 26 && (a -= 26, i++);else if ("le" === n) for (o = 0, i = 0; o < e.length; o += 3) s = e[o] | e[o + 1] << 8 | e[o + 2] << 16, this.words[i] |= s << a & 67108863, this.words[i + 1] = s >>> 26 - a & 67108863, (a += 24) >= 26 && (a -= 26, i++);
          return this.strip();
        }, i.prototype._parseHex = function (e, t, n) {
          this.length = Math.ceil((e.length - t) / 6), this.words = new Array(this.length);
          for (var r = 0; r < this.length; r++) this.words[r] = 0;
          var o,
            i = 0,
            s = 0;
          if ("be" === n) for (r = e.length - 1; r >= t; r -= 2) o = u(e, t, r) << i, this.words[s] |= 67108863 & o, i >= 18 ? (i -= 18, s += 1, this.words[s] |= o >>> 26) : i += 8;else for (r = (e.length - t) % 2 == 0 ? t + 1 : t; r < e.length; r += 2) o = u(e, t, r) << i, this.words[s] |= 67108863 & o, i >= 18 ? (i -= 18, s += 1, this.words[s] |= o >>> 26) : i += 8;
          this.strip();
        }, i.prototype._parseBase = function (e, t, n) {
          this.words = [0], this.length = 1;
          for (var r = 0, o = 1; o <= 67108863; o *= t) r++;
          r--, o = o / t | 0;
          for (var i = e.length - n, s = i % r, a = Math.min(i, i - s) + n, u = 0, c = n; c < a; c += r) u = l(e, c, c + r, t), this.imuln(o), this.words[0] + u < 67108864 ? this.words[0] += u : this._iaddn(u);
          if (0 !== s) {
            var p = 1;
            for (u = l(e, c, e.length, t), c = 0; c < s; c++) p *= t;
            this.imuln(p), this.words[0] + u < 67108864 ? this.words[0] += u : this._iaddn(u);
          }
          this.strip();
        }, i.prototype.copy = function (e) {
          e.words = new Array(this.length);
          for (var t = 0; t < this.length; t++) e.words[t] = this.words[t];
          e.length = this.length, e.negative = this.negative, e.red = this.red;
        }, i.prototype.clone = function () {
          var e = new i(null);
          return this.copy(e), e;
        }, i.prototype._expand = function (e) {
          for (; this.length < e;) this.words[this.length++] = 0;
          return this;
        }, i.prototype.strip = function () {
          for (; this.length > 1 && 0 === this.words[this.length - 1];) this.length--;
          return this._normSign();
        }, i.prototype._normSign = function () {
          return 1 === this.length && 0 === this.words[0] && (this.negative = 0), this;
        }, i.prototype.inspect = function () {
          return (this.red ? "<BN-R: " : "<BN: ") + this.toString(16) + ">";
        };
        var c = ["", "0", "00", "000", "0000", "00000", "000000", "0000000", "00000000", "000000000", "0000000000", "00000000000", "000000000000", "0000000000000", "00000000000000", "000000000000000", "0000000000000000", "00000000000000000", "000000000000000000", "0000000000000000000", "00000000000000000000", "000000000000000000000", "0000000000000000000000", "00000000000000000000000", "000000000000000000000000", "0000000000000000000000000"],
          p = [0, 0, 25, 16, 12, 11, 10, 9, 8, 8, 7, 7, 7, 7, 6, 6, 6, 6, 6, 6, 6, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5],
          d = [0, 0, 33554432, 43046721, 16777216, 48828125, 60466176, 40353607, 16777216, 43046721, 1e7, 19487171, 35831808, 62748517, 7529536, 11390625, 16777216, 24137569, 34012224, 47045881, 64e6, 4084101, 5153632, 6436343, 7962624, 9765625, 11881376, 14348907, 17210368, 20511149, 243e5, 28629151, 33554432, 39135393, 45435424, 52521875, 60466176];
        function f(e, t, n) {
          n.negative = t.negative ^ e.negative;
          var r = e.length + t.length | 0;
          n.length = r, r = r - 1 | 0;
          var o = 0 | e.words[0],
            i = 0 | t.words[0],
            s = o * i,
            a = 67108863 & s,
            u = s / 67108864 | 0;
          n.words[0] = a;
          for (var l = 1; l < r; l++) {
            for (var c = u >>> 26, p = 67108863 & u, d = Math.min(l, t.length - 1), f = Math.max(0, l - e.length + 1); f <= d; f++) {
              var m = l - f | 0;
              c += (s = (o = 0 | e.words[m]) * (i = 0 | t.words[f]) + p) / 67108864 | 0, p = 67108863 & s;
            }
            n.words[l] = 0 | p, u = 0 | c;
          }
          return 0 !== u ? n.words[l] = 0 | u : n.length--, n.strip();
        }
        i.prototype.toString = function (e, t) {
          var n;
          if (t = 0 | t || 1, 16 === (e = e || 10) || "hex" === e) {
            n = "";
            for (var o = 0, i = 0, s = 0; s < this.length; s++) {
              var a = this.words[s],
                u = (16777215 & (a << o | i)).toString(16);
              i = a >>> 24 - o & 16777215, (o += 2) >= 26 && (o -= 26, s--), n = 0 !== i || s !== this.length - 1 ? c[6 - u.length] + u + n : u + n;
            }
            for (0 !== i && (n = i.toString(16) + n); n.length % t != 0;) n = "0" + n;
            return 0 !== this.negative && (n = "-" + n), n;
          }
          if (e === (0 | e) && e >= 2 && e <= 36) {
            var l = p[e],
              f = d[e];
            n = "";
            var m = this.clone();
            for (m.negative = 0; !m.isZero();) {
              var h = m.modn(f).toString(e);
              n = (m = m.idivn(f)).isZero() ? h + n : c[l - h.length] + h + n;
            }
            for (this.isZero() && (n = "0" + n); n.length % t != 0;) n = "0" + n;
            return 0 !== this.negative && (n = "-" + n), n;
          }
          r(!1, "Base should be between 2 and 36");
        }, i.prototype.toNumber = function () {
          var e = this.words[0];
          return 2 === this.length ? e += 67108864 * this.words[1] : 3 === this.length && 1 === this.words[2] ? e += 4503599627370496 + 67108864 * this.words[1] : this.length > 2 && r(!1, "Number can only safely store up to 53 bits"), 0 !== this.negative ? -e : e;
        }, i.prototype.toJSON = function () {
          return this.toString(16);
        }, i.prototype.toBuffer = function (e, t) {
          return r(void 0 !== s), this.toArrayLike(s, e, t);
        }, i.prototype.toArray = function (e, t) {
          return this.toArrayLike(Array, e, t);
        }, i.prototype.toArrayLike = function (e, t, n) {
          var o = this.byteLength(),
            i = n || Math.max(1, o);
          r(o <= i, "byte array longer than desired length"), r(i > 0, "Requested array length <= 0"), this.strip();
          var s,
            a,
            u = "le" === t,
            l = new e(i),
            c = this.clone();
          if (u) {
            for (a = 0; !c.isZero(); a++) s = c.andln(255), c.iushrn(8), l[a] = s;
            for (; a < i; a++) l[a] = 0;
          } else {
            for (a = 0; a < i - o; a++) l[a] = 0;
            for (a = 0; !c.isZero(); a++) s = c.andln(255), c.iushrn(8), l[i - a - 1] = s;
          }
          return l;
        }, Math.clz32 ? i.prototype._countBits = function (e) {
          return 32 - Math.clz32(e);
        } : i.prototype._countBits = function (e) {
          var t = e,
            n = 0;
          return t >= 4096 && (n += 13, t >>>= 13), t >= 64 && (n += 7, t >>>= 7), t >= 8 && (n += 4, t >>>= 4), t >= 2 && (n += 2, t >>>= 2), n + t;
        }, i.prototype._zeroBits = function (e) {
          if (0 === e) return 26;
          var t = e,
            n = 0;
          return 8191 & t || (n += 13, t >>>= 13), 127 & t || (n += 7, t >>>= 7), 15 & t || (n += 4, t >>>= 4), 3 & t || (n += 2, t >>>= 2), 1 & t || n++, n;
        }, i.prototype.bitLength = function () {
          var e = this.words[this.length - 1],
            t = this._countBits(e);
          return 26 * (this.length - 1) + t;
        }, i.prototype.zeroBits = function () {
          if (this.isZero()) return 0;
          for (var e = 0, t = 0; t < this.length; t++) {
            var n = this._zeroBits(this.words[t]);
            if (e += n, 26 !== n) break;
          }
          return e;
        }, i.prototype.byteLength = function () {
          return Math.ceil(this.bitLength() / 8);
        }, i.prototype.toTwos = function (e) {
          return 0 !== this.negative ? this.abs().inotn(e).iaddn(1) : this.clone();
        }, i.prototype.fromTwos = function (e) {
          return this.testn(e - 1) ? this.notn(e).iaddn(1).ineg() : this.clone();
        }, i.prototype.isNeg = function () {
          return 0 !== this.negative;
        }, i.prototype.neg = function () {
          return this.clone().ineg();
        }, i.prototype.ineg = function () {
          return this.isZero() || (this.negative ^= 1), this;
        }, i.prototype.iuor = function (e) {
          for (; this.length < e.length;) this.words[this.length++] = 0;
          for (var t = 0; t < e.length; t++) this.words[t] = this.words[t] | e.words[t];
          return this.strip();
        }, i.prototype.ior = function (e) {
          return r(!(this.negative | e.negative)), this.iuor(e);
        }, i.prototype.or = function (e) {
          return this.length > e.length ? this.clone().ior(e) : e.clone().ior(this);
        }, i.prototype.uor = function (e) {
          return this.length > e.length ? this.clone().iuor(e) : e.clone().iuor(this);
        }, i.prototype.iuand = function (e) {
          var t;
          t = this.length > e.length ? e : this;
          for (var n = 0; n < t.length; n++) this.words[n] = this.words[n] & e.words[n];
          return this.length = t.length, this.strip();
        }, i.prototype.iand = function (e) {
          return r(!(this.negative | e.negative)), this.iuand(e);
        }, i.prototype.and = function (e) {
          return this.length > e.length ? this.clone().iand(e) : e.clone().iand(this);
        }, i.prototype.uand = function (e) {
          return this.length > e.length ? this.clone().iuand(e) : e.clone().iuand(this);
        }, i.prototype.iuxor = function (e) {
          var t, n;
          this.length > e.length ? (t = this, n = e) : (t = e, n = this);
          for (var r = 0; r < n.length; r++) this.words[r] = t.words[r] ^ n.words[r];
          if (this !== t) for (; r < t.length; r++) this.words[r] = t.words[r];
          return this.length = t.length, this.strip();
        }, i.prototype.ixor = function (e) {
          return r(!(this.negative | e.negative)), this.iuxor(e);
        }, i.prototype.xor = function (e) {
          return this.length > e.length ? this.clone().ixor(e) : e.clone().ixor(this);
        }, i.prototype.uxor = function (e) {
          return this.length > e.length ? this.clone().iuxor(e) : e.clone().iuxor(this);
        }, i.prototype.inotn = function (e) {
          r("number" == typeof e && e >= 0);
          var t = 0 | Math.ceil(e / 26),
            n = e % 26;
          this._expand(t), n > 0 && t--;
          for (var o = 0; o < t; o++) this.words[o] = 67108863 & ~this.words[o];
          return n > 0 && (this.words[o] = ~this.words[o] & 67108863 >> 26 - n), this.strip();
        }, i.prototype.notn = function (e) {
          return this.clone().inotn(e);
        }, i.prototype.setn = function (e, t) {
          r("number" == typeof e && e >= 0);
          var n = e / 26 | 0,
            o = e % 26;
          return this._expand(n + 1), this.words[n] = t ? this.words[n] | 1 << o : this.words[n] & ~(1 << o), this.strip();
        }, i.prototype.iadd = function (e) {
          var t, n, r;
          if (0 !== this.negative && 0 === e.negative) return this.negative = 0, t = this.isub(e), this.negative ^= 1, this._normSign();
          if (0 === this.negative && 0 !== e.negative) return e.negative = 0, t = this.isub(e), e.negative = 1, t._normSign();
          this.length > e.length ? (n = this, r = e) : (n = e, r = this);
          for (var o = 0, i = 0; i < r.length; i++) t = (0 | n.words[i]) + (0 | r.words[i]) + o, this.words[i] = 67108863 & t, o = t >>> 26;
          for (; 0 !== o && i < n.length; i++) t = (0 | n.words[i]) + o, this.words[i] = 67108863 & t, o = t >>> 26;
          if (this.length = n.length, 0 !== o) this.words[this.length] = o, this.length++;else if (n !== this) for (; i < n.length; i++) this.words[i] = n.words[i];
          return this;
        }, i.prototype.add = function (e) {
          var t;
          return 0 !== e.negative && 0 === this.negative ? (e.negative = 0, t = this.sub(e), e.negative ^= 1, t) : 0 === e.negative && 0 !== this.negative ? (this.negative = 0, t = e.sub(this), this.negative = 1, t) : this.length > e.length ? this.clone().iadd(e) : e.clone().iadd(this);
        }, i.prototype.isub = function (e) {
          if (0 !== e.negative) {
            e.negative = 0;
            var t = this.iadd(e);
            return e.negative = 1, t._normSign();
          }
          if (0 !== this.negative) return this.negative = 0, this.iadd(e), this.negative = 1, this._normSign();
          var n,
            r,
            o = this.cmp(e);
          if (0 === o) return this.negative = 0, this.length = 1, this.words[0] = 0, this;
          o > 0 ? (n = this, r = e) : (n = e, r = this);
          for (var i = 0, s = 0; s < r.length; s++) i = (t = (0 | n.words[s]) - (0 | r.words[s]) + i) >> 26, this.words[s] = 67108863 & t;
          for (; 0 !== i && s < n.length; s++) i = (t = (0 | n.words[s]) + i) >> 26, this.words[s] = 67108863 & t;
          if (0 === i && s < n.length && n !== this) for (; s < n.length; s++) this.words[s] = n.words[s];
          return this.length = Math.max(this.length, s), n !== this && (this.negative = 1), this.strip();
        }, i.prototype.sub = function (e) {
          return this.clone().isub(e);
        };
        var m = function (e, t, n) {
          var r,
            o,
            i,
            s = e.words,
            a = t.words,
            u = n.words,
            l = 0,
            c = 0 | s[0],
            p = 8191 & c,
            d = c >>> 13,
            f = 0 | s[1],
            m = 8191 & f,
            h = f >>> 13,
            g = 0 | s[2],
            y = 8191 & g,
            T = g >>> 13,
            w = 0 | s[3],
            E = 8191 & w,
            v = w >>> 13,
            b = 0 | s[4],
            _ = 8191 & b,
            S = b >>> 13,
            N = 0 | s[5],
            k = 8191 & N,
            I = N >>> 13,
            O = 0 | s[6],
            P = 8191 & O,
            M = O >>> 13,
            F = 0 | s[7],
            R = 8191 & F,
            D = F >>> 13,
            A = 0 | s[8],
            B = 8191 & A,
            U = A >>> 13,
            J = 0 | s[9],
            x = 8191 & J,
            L = J >>> 13,
            C = 0 | a[0],
            j = 8191 & C,
            q = C >>> 13,
            V = 0 | a[1],
            Y = 8191 & V,
            G = V >>> 13,
            $ = 0 | a[2],
            K = 8191 & $,
            W = $ >>> 13,
            X = 0 | a[3],
            H = 8191 & X,
            z = X >>> 13,
            Z = 0 | a[4],
            Q = 8191 & Z,
            ee = Z >>> 13,
            te = 0 | a[5],
            ne = 8191 & te,
            re = te >>> 13,
            oe = 0 | a[6],
            ie = 8191 & oe,
            se = oe >>> 13,
            ae = 0 | a[7],
            ue = 8191 & ae,
            le = ae >>> 13,
            ce = 0 | a[8],
            pe = 8191 & ce,
            de = ce >>> 13,
            fe = 0 | a[9],
            me = 8191 & fe,
            he = fe >>> 13;
          n.negative = e.negative ^ t.negative, n.length = 19;
          var ge = (l + (r = Math.imul(p, j)) | 0) + ((8191 & (o = (o = Math.imul(p, q)) + Math.imul(d, j) | 0)) << 13) | 0;
          l = ((i = Math.imul(d, q)) + (o >>> 13) | 0) + (ge >>> 26) | 0, ge &= 67108863, r = Math.imul(m, j), o = (o = Math.imul(m, q)) + Math.imul(h, j) | 0, i = Math.imul(h, q);
          var ye = (l + (r = r + Math.imul(p, Y) | 0) | 0) + ((8191 & (o = (o = o + Math.imul(p, G) | 0) + Math.imul(d, Y) | 0)) << 13) | 0;
          l = ((i = i + Math.imul(d, G) | 0) + (o >>> 13) | 0) + (ye >>> 26) | 0, ye &= 67108863, r = Math.imul(y, j), o = (o = Math.imul(y, q)) + Math.imul(T, j) | 0, i = Math.imul(T, q), r = r + Math.imul(m, Y) | 0, o = (o = o + Math.imul(m, G) | 0) + Math.imul(h, Y) | 0, i = i + Math.imul(h, G) | 0;
          var Te = (l + (r = r + Math.imul(p, K) | 0) | 0) + ((8191 & (o = (o = o + Math.imul(p, W) | 0) + Math.imul(d, K) | 0)) << 13) | 0;
          l = ((i = i + Math.imul(d, W) | 0) + (o >>> 13) | 0) + (Te >>> 26) | 0, Te &= 67108863, r = Math.imul(E, j), o = (o = Math.imul(E, q)) + Math.imul(v, j) | 0, i = Math.imul(v, q), r = r + Math.imul(y, Y) | 0, o = (o = o + Math.imul(y, G) | 0) + Math.imul(T, Y) | 0, i = i + Math.imul(T, G) | 0, r = r + Math.imul(m, K) | 0, o = (o = o + Math.imul(m, W) | 0) + Math.imul(h, K) | 0, i = i + Math.imul(h, W) | 0;
          var we = (l + (r = r + Math.imul(p, H) | 0) | 0) + ((8191 & (o = (o = o + Math.imul(p, z) | 0) + Math.imul(d, H) | 0)) << 13) | 0;
          l = ((i = i + Math.imul(d, z) | 0) + (o >>> 13) | 0) + (we >>> 26) | 0, we &= 67108863, r = Math.imul(_, j), o = (o = Math.imul(_, q)) + Math.imul(S, j) | 0, i = Math.imul(S, q), r = r + Math.imul(E, Y) | 0, o = (o = o + Math.imul(E, G) | 0) + Math.imul(v, Y) | 0, i = i + Math.imul(v, G) | 0, r = r + Math.imul(y, K) | 0, o = (o = o + Math.imul(y, W) | 0) + Math.imul(T, K) | 0, i = i + Math.imul(T, W) | 0, r = r + Math.imul(m, H) | 0, o = (o = o + Math.imul(m, z) | 0) + Math.imul(h, H) | 0, i = i + Math.imul(h, z) | 0;
          var Ee = (l + (r = r + Math.imul(p, Q) | 0) | 0) + ((8191 & (o = (o = o + Math.imul(p, ee) | 0) + Math.imul(d, Q) | 0)) << 13) | 0;
          l = ((i = i + Math.imul(d, ee) | 0) + (o >>> 13) | 0) + (Ee >>> 26) | 0, Ee &= 67108863, r = Math.imul(k, j), o = (o = Math.imul(k, q)) + Math.imul(I, j) | 0, i = Math.imul(I, q), r = r + Math.imul(_, Y) | 0, o = (o = o + Math.imul(_, G) | 0) + Math.imul(S, Y) | 0, i = i + Math.imul(S, G) | 0, r = r + Math.imul(E, K) | 0, o = (o = o + Math.imul(E, W) | 0) + Math.imul(v, K) | 0, i = i + Math.imul(v, W) | 0, r = r + Math.imul(y, H) | 0, o = (o = o + Math.imul(y, z) | 0) + Math.imul(T, H) | 0, i = i + Math.imul(T, z) | 0, r = r + Math.imul(m, Q) | 0, o = (o = o + Math.imul(m, ee) | 0) + Math.imul(h, Q) | 0, i = i + Math.imul(h, ee) | 0;
          var ve = (l + (r = r + Math.imul(p, ne) | 0) | 0) + ((8191 & (o = (o = o + Math.imul(p, re) | 0) + Math.imul(d, ne) | 0)) << 13) | 0;
          l = ((i = i + Math.imul(d, re) | 0) + (o >>> 13) | 0) + (ve >>> 26) | 0, ve &= 67108863, r = Math.imul(P, j), o = (o = Math.imul(P, q)) + Math.imul(M, j) | 0, i = Math.imul(M, q), r = r + Math.imul(k, Y) | 0, o = (o = o + Math.imul(k, G) | 0) + Math.imul(I, Y) | 0, i = i + Math.imul(I, G) | 0, r = r + Math.imul(_, K) | 0, o = (o = o + Math.imul(_, W) | 0) + Math.imul(S, K) | 0, i = i + Math.imul(S, W) | 0, r = r + Math.imul(E, H) | 0, o = (o = o + Math.imul(E, z) | 0) + Math.imul(v, H) | 0, i = i + Math.imul(v, z) | 0, r = r + Math.imul(y, Q) | 0, o = (o = o + Math.imul(y, ee) | 0) + Math.imul(T, Q) | 0, i = i + Math.imul(T, ee) | 0, r = r + Math.imul(m, ne) | 0, o = (o = o + Math.imul(m, re) | 0) + Math.imul(h, ne) | 0, i = i + Math.imul(h, re) | 0;
          var be = (l + (r = r + Math.imul(p, ie) | 0) | 0) + ((8191 & (o = (o = o + Math.imul(p, se) | 0) + Math.imul(d, ie) | 0)) << 13) | 0;
          l = ((i = i + Math.imul(d, se) | 0) + (o >>> 13) | 0) + (be >>> 26) | 0, be &= 67108863, r = Math.imul(R, j), o = (o = Math.imul(R, q)) + Math.imul(D, j) | 0, i = Math.imul(D, q), r = r + Math.imul(P, Y) | 0, o = (o = o + Math.imul(P, G) | 0) + Math.imul(M, Y) | 0, i = i + Math.imul(M, G) | 0, r = r + Math.imul(k, K) | 0, o = (o = o + Math.imul(k, W) | 0) + Math.imul(I, K) | 0, i = i + Math.imul(I, W) | 0, r = r + Math.imul(_, H) | 0, o = (o = o + Math.imul(_, z) | 0) + Math.imul(S, H) | 0, i = i + Math.imul(S, z) | 0, r = r + Math.imul(E, Q) | 0, o = (o = o + Math.imul(E, ee) | 0) + Math.imul(v, Q) | 0, i = i + Math.imul(v, ee) | 0, r = r + Math.imul(y, ne) | 0, o = (o = o + Math.imul(y, re) | 0) + Math.imul(T, ne) | 0, i = i + Math.imul(T, re) | 0, r = r + Math.imul(m, ie) | 0, o = (o = o + Math.imul(m, se) | 0) + Math.imul(h, ie) | 0, i = i + Math.imul(h, se) | 0;
          var _e = (l + (r = r + Math.imul(p, ue) | 0) | 0) + ((8191 & (o = (o = o + Math.imul(p, le) | 0) + Math.imul(d, ue) | 0)) << 13) | 0;
          l = ((i = i + Math.imul(d, le) | 0) + (o >>> 13) | 0) + (_e >>> 26) | 0, _e &= 67108863, r = Math.imul(B, j), o = (o = Math.imul(B, q)) + Math.imul(U, j) | 0, i = Math.imul(U, q), r = r + Math.imul(R, Y) | 0, o = (o = o + Math.imul(R, G) | 0) + Math.imul(D, Y) | 0, i = i + Math.imul(D, G) | 0, r = r + Math.imul(P, K) | 0, o = (o = o + Math.imul(P, W) | 0) + Math.imul(M, K) | 0, i = i + Math.imul(M, W) | 0, r = r + Math.imul(k, H) | 0, o = (o = o + Math.imul(k, z) | 0) + Math.imul(I, H) | 0, i = i + Math.imul(I, z) | 0, r = r + Math.imul(_, Q) | 0, o = (o = o + Math.imul(_, ee) | 0) + Math.imul(S, Q) | 0, i = i + Math.imul(S, ee) | 0, r = r + Math.imul(E, ne) | 0, o = (o = o + Math.imul(E, re) | 0) + Math.imul(v, ne) | 0, i = i + Math.imul(v, re) | 0, r = r + Math.imul(y, ie) | 0, o = (o = o + Math.imul(y, se) | 0) + Math.imul(T, ie) | 0, i = i + Math.imul(T, se) | 0, r = r + Math.imul(m, ue) | 0, o = (o = o + Math.imul(m, le) | 0) + Math.imul(h, ue) | 0, i = i + Math.imul(h, le) | 0;
          var Se = (l + (r = r + Math.imul(p, pe) | 0) | 0) + ((8191 & (o = (o = o + Math.imul(p, de) | 0) + Math.imul(d, pe) | 0)) << 13) | 0;
          l = ((i = i + Math.imul(d, de) | 0) + (o >>> 13) | 0) + (Se >>> 26) | 0, Se &= 67108863, r = Math.imul(x, j), o = (o = Math.imul(x, q)) + Math.imul(L, j) | 0, i = Math.imul(L, q), r = r + Math.imul(B, Y) | 0, o = (o = o + Math.imul(B, G) | 0) + Math.imul(U, Y) | 0, i = i + Math.imul(U, G) | 0, r = r + Math.imul(R, K) | 0, o = (o = o + Math.imul(R, W) | 0) + Math.imul(D, K) | 0, i = i + Math.imul(D, W) | 0, r = r + Math.imul(P, H) | 0, o = (o = o + Math.imul(P, z) | 0) + Math.imul(M, H) | 0, i = i + Math.imul(M, z) | 0, r = r + Math.imul(k, Q) | 0, o = (o = o + Math.imul(k, ee) | 0) + Math.imul(I, Q) | 0, i = i + Math.imul(I, ee) | 0, r = r + Math.imul(_, ne) | 0, o = (o = o + Math.imul(_, re) | 0) + Math.imul(S, ne) | 0, i = i + Math.imul(S, re) | 0, r = r + Math.imul(E, ie) | 0, o = (o = o + Math.imul(E, se) | 0) + Math.imul(v, ie) | 0, i = i + Math.imul(v, se) | 0, r = r + Math.imul(y, ue) | 0, o = (o = o + Math.imul(y, le) | 0) + Math.imul(T, ue) | 0, i = i + Math.imul(T, le) | 0, r = r + Math.imul(m, pe) | 0, o = (o = o + Math.imul(m, de) | 0) + Math.imul(h, pe) | 0, i = i + Math.imul(h, de) | 0;
          var Ne = (l + (r = r + Math.imul(p, me) | 0) | 0) + ((8191 & (o = (o = o + Math.imul(p, he) | 0) + Math.imul(d, me) | 0)) << 13) | 0;
          l = ((i = i + Math.imul(d, he) | 0) + (o >>> 13) | 0) + (Ne >>> 26) | 0, Ne &= 67108863, r = Math.imul(x, Y), o = (o = Math.imul(x, G)) + Math.imul(L, Y) | 0, i = Math.imul(L, G), r = r + Math.imul(B, K) | 0, o = (o = o + Math.imul(B, W) | 0) + Math.imul(U, K) | 0, i = i + Math.imul(U, W) | 0, r = r + Math.imul(R, H) | 0, o = (o = o + Math.imul(R, z) | 0) + Math.imul(D, H) | 0, i = i + Math.imul(D, z) | 0, r = r + Math.imul(P, Q) | 0, o = (o = o + Math.imul(P, ee) | 0) + Math.imul(M, Q) | 0, i = i + Math.imul(M, ee) | 0, r = r + Math.imul(k, ne) | 0, o = (o = o + Math.imul(k, re) | 0) + Math.imul(I, ne) | 0, i = i + Math.imul(I, re) | 0, r = r + Math.imul(_, ie) | 0, o = (o = o + Math.imul(_, se) | 0) + Math.imul(S, ie) | 0, i = i + Math.imul(S, se) | 0, r = r + Math.imul(E, ue) | 0, o = (o = o + Math.imul(E, le) | 0) + Math.imul(v, ue) | 0, i = i + Math.imul(v, le) | 0, r = r + Math.imul(y, pe) | 0, o = (o = o + Math.imul(y, de) | 0) + Math.imul(T, pe) | 0, i = i + Math.imul(T, de) | 0;
          var ke = (l + (r = r + Math.imul(m, me) | 0) | 0) + ((8191 & (o = (o = o + Math.imul(m, he) | 0) + Math.imul(h, me) | 0)) << 13) | 0;
          l = ((i = i + Math.imul(h, he) | 0) + (o >>> 13) | 0) + (ke >>> 26) | 0, ke &= 67108863, r = Math.imul(x, K), o = (o = Math.imul(x, W)) + Math.imul(L, K) | 0, i = Math.imul(L, W), r = r + Math.imul(B, H) | 0, o = (o = o + Math.imul(B, z) | 0) + Math.imul(U, H) | 0, i = i + Math.imul(U, z) | 0, r = r + Math.imul(R, Q) | 0, o = (o = o + Math.imul(R, ee) | 0) + Math.imul(D, Q) | 0, i = i + Math.imul(D, ee) | 0, r = r + Math.imul(P, ne) | 0, o = (o = o + Math.imul(P, re) | 0) + Math.imul(M, ne) | 0, i = i + Math.imul(M, re) | 0, r = r + Math.imul(k, ie) | 0, o = (o = o + Math.imul(k, se) | 0) + Math.imul(I, ie) | 0, i = i + Math.imul(I, se) | 0, r = r + Math.imul(_, ue) | 0, o = (o = o + Math.imul(_, le) | 0) + Math.imul(S, ue) | 0, i = i + Math.imul(S, le) | 0, r = r + Math.imul(E, pe) | 0, o = (o = o + Math.imul(E, de) | 0) + Math.imul(v, pe) | 0, i = i + Math.imul(v, de) | 0;
          var Ie = (l + (r = r + Math.imul(y, me) | 0) | 0) + ((8191 & (o = (o = o + Math.imul(y, he) | 0) + Math.imul(T, me) | 0)) << 13) | 0;
          l = ((i = i + Math.imul(T, he) | 0) + (o >>> 13) | 0) + (Ie >>> 26) | 0, Ie &= 67108863, r = Math.imul(x, H), o = (o = Math.imul(x, z)) + Math.imul(L, H) | 0, i = Math.imul(L, z), r = r + Math.imul(B, Q) | 0, o = (o = o + Math.imul(B, ee) | 0) + Math.imul(U, Q) | 0, i = i + Math.imul(U, ee) | 0, r = r + Math.imul(R, ne) | 0, o = (o = o + Math.imul(R, re) | 0) + Math.imul(D, ne) | 0, i = i + Math.imul(D, re) | 0, r = r + Math.imul(P, ie) | 0, o = (o = o + Math.imul(P, se) | 0) + Math.imul(M, ie) | 0, i = i + Math.imul(M, se) | 0, r = r + Math.imul(k, ue) | 0, o = (o = o + Math.imul(k, le) | 0) + Math.imul(I, ue) | 0, i = i + Math.imul(I, le) | 0, r = r + Math.imul(_, pe) | 0, o = (o = o + Math.imul(_, de) | 0) + Math.imul(S, pe) | 0, i = i + Math.imul(S, de) | 0;
          var Oe = (l + (r = r + Math.imul(E, me) | 0) | 0) + ((8191 & (o = (o = o + Math.imul(E, he) | 0) + Math.imul(v, me) | 0)) << 13) | 0;
          l = ((i = i + Math.imul(v, he) | 0) + (o >>> 13) | 0) + (Oe >>> 26) | 0, Oe &= 67108863, r = Math.imul(x, Q), o = (o = Math.imul(x, ee)) + Math.imul(L, Q) | 0, i = Math.imul(L, ee), r = r + Math.imul(B, ne) | 0, o = (o = o + Math.imul(B, re) | 0) + Math.imul(U, ne) | 0, i = i + Math.imul(U, re) | 0, r = r + Math.imul(R, ie) | 0, o = (o = o + Math.imul(R, se) | 0) + Math.imul(D, ie) | 0, i = i + Math.imul(D, se) | 0, r = r + Math.imul(P, ue) | 0, o = (o = o + Math.imul(P, le) | 0) + Math.imul(M, ue) | 0, i = i + Math.imul(M, le) | 0, r = r + Math.imul(k, pe) | 0, o = (o = o + Math.imul(k, de) | 0) + Math.imul(I, pe) | 0, i = i + Math.imul(I, de) | 0;
          var Pe = (l + (r = r + Math.imul(_, me) | 0) | 0) + ((8191 & (o = (o = o + Math.imul(_, he) | 0) + Math.imul(S, me) | 0)) << 13) | 0;
          l = ((i = i + Math.imul(S, he) | 0) + (o >>> 13) | 0) + (Pe >>> 26) | 0, Pe &= 67108863, r = Math.imul(x, ne), o = (o = Math.imul(x, re)) + Math.imul(L, ne) | 0, i = Math.imul(L, re), r = r + Math.imul(B, ie) | 0, o = (o = o + Math.imul(B, se) | 0) + Math.imul(U, ie) | 0, i = i + Math.imul(U, se) | 0, r = r + Math.imul(R, ue) | 0, o = (o = o + Math.imul(R, le) | 0) + Math.imul(D, ue) | 0, i = i + Math.imul(D, le) | 0, r = r + Math.imul(P, pe) | 0, o = (o = o + Math.imul(P, de) | 0) + Math.imul(M, pe) | 0, i = i + Math.imul(M, de) | 0;
          var Me = (l + (r = r + Math.imul(k, me) | 0) | 0) + ((8191 & (o = (o = o + Math.imul(k, he) | 0) + Math.imul(I, me) | 0)) << 13) | 0;
          l = ((i = i + Math.imul(I, he) | 0) + (o >>> 13) | 0) + (Me >>> 26) | 0, Me &= 67108863, r = Math.imul(x, ie), o = (o = Math.imul(x, se)) + Math.imul(L, ie) | 0, i = Math.imul(L, se), r = r + Math.imul(B, ue) | 0, o = (o = o + Math.imul(B, le) | 0) + Math.imul(U, ue) | 0, i = i + Math.imul(U, le) | 0, r = r + Math.imul(R, pe) | 0, o = (o = o + Math.imul(R, de) | 0) + Math.imul(D, pe) | 0, i = i + Math.imul(D, de) | 0;
          var Fe = (l + (r = r + Math.imul(P, me) | 0) | 0) + ((8191 & (o = (o = o + Math.imul(P, he) | 0) + Math.imul(M, me) | 0)) << 13) | 0;
          l = ((i = i + Math.imul(M, he) | 0) + (o >>> 13) | 0) + (Fe >>> 26) | 0, Fe &= 67108863, r = Math.imul(x, ue), o = (o = Math.imul(x, le)) + Math.imul(L, ue) | 0, i = Math.imul(L, le), r = r + Math.imul(B, pe) | 0, o = (o = o + Math.imul(B, de) | 0) + Math.imul(U, pe) | 0, i = i + Math.imul(U, de) | 0;
          var Re = (l + (r = r + Math.imul(R, me) | 0) | 0) + ((8191 & (o = (o = o + Math.imul(R, he) | 0) + Math.imul(D, me) | 0)) << 13) | 0;
          l = ((i = i + Math.imul(D, he) | 0) + (o >>> 13) | 0) + (Re >>> 26) | 0, Re &= 67108863, r = Math.imul(x, pe), o = (o = Math.imul(x, de)) + Math.imul(L, pe) | 0, i = Math.imul(L, de);
          var De = (l + (r = r + Math.imul(B, me) | 0) | 0) + ((8191 & (o = (o = o + Math.imul(B, he) | 0) + Math.imul(U, me) | 0)) << 13) | 0;
          l = ((i = i + Math.imul(U, he) | 0) + (o >>> 13) | 0) + (De >>> 26) | 0, De &= 67108863;
          var Ae = (l + (r = Math.imul(x, me)) | 0) + ((8191 & (o = (o = Math.imul(x, he)) + Math.imul(L, me) | 0)) << 13) | 0;
          return l = ((i = Math.imul(L, he)) + (o >>> 13) | 0) + (Ae >>> 26) | 0, Ae &= 67108863, u[0] = ge, u[1] = ye, u[2] = Te, u[3] = we, u[4] = Ee, u[5] = ve, u[6] = be, u[7] = _e, u[8] = Se, u[9] = Ne, u[10] = ke, u[11] = Ie, u[12] = Oe, u[13] = Pe, u[14] = Me, u[15] = Fe, u[16] = Re, u[17] = De, u[18] = Ae, 0 !== l && (u[19] = l, n.length++), n;
        };
        function h(e, t, n) {
          return new g().mulp(e, t, n);
        }
        function g(e, t) {
          this.x = e, this.y = t;
        }