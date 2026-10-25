Math.imul || (m = f), i.prototype.mulTo = function (e, t) {
          var n,
            r = this.length + e.length;
          return n = 10 === this.length && 10 === e.length ? m(this, e, t) : r < 63 ? f(this, e, t) : r < 1024 ? function (e, t, n) {
            n.negative = t.negative ^ e.negative, n.length = e.length + t.length;
            for (var r = 0, o = 0, i = 0; i < n.length - 1; i++) {
              var s = o;
              o = 0;
              for (var a = 67108863 & r, u = Math.min(i, t.length - 1), l = Math.max(0, i - e.length + 1); l <= u; l++) {
                var c = i - l,
                  p = (0 | e.words[c]) * (0 | t.words[l]),
                  d = 67108863 & p;
                a = 67108863 & (d = d + a | 0), o += (s = (s = s + (p / 67108864 | 0) | 0) + (d >>> 26) | 0) >>> 26, s &= 67108863;
              }
              n.words[i] = a, r = s, s = o;
            }
            return 0 !== r ? n.words[i] = r : n.length--, n.strip();
          }(this, e, t) : h(this, e, t), n;
        }, g.prototype.makeRBT = function (e) {
          for (var t = new Array(e), n = i.prototype._countBits(e) - 1, r = 0; r < e; r++) t[r] = this.revBin(r, n, e);
          return t;
        }, g.prototype.revBin = function (e, t, n) {
          if (0 === e || e === n - 1) return e;
          for (var r = 0, o = 0; o < t; o++) r |= (1 & e) << t - o - 1, e >>= 1;
          return r;
        }, g.prototype.permute = function (e, t, n, r, o, i) {
          for (var s = 0; s < i; s++) r[s] = t[e[s]], o[s] = n[e[s]];
        }, g.prototype.transform = function (e, t, n, r, o, i) {
          this.permute(i, e, t, n, r, o);
          for (var s = 1; s < o; s <<= 1) for (var a = s << 1, u = Math.cos(2 * Math.PI / a), l = Math.sin(2 * Math.PI / a), c = 0; c < o; c += a) for (var p = u, d = l, f = 0; f < s; f++) {
            var m = n[c + f],
              h = r[c + f],
              g = n[c + f + s],
              y = r[c + f + s],
              T = p * g - d * y;
            y = p * y + d * g, g = T, n[c + f] = m + g, r[c + f] = h + y, n[c + f + s] = m - g, r[c + f + s] = h - y, f !== a && (T = u * p - l * d, d = u * d + l * p, p = T);
          }
        }, g.prototype.guessLen13b = function (e, t) {
          var n = 1 | Math.max(t, e),
            r = 1 & n,
            o = 0;
          for (n = n / 2 | 0; n; n >>>= 1) o++;
          return 1 << o + 1 + r;
        }, g.prototype.conjugate = function (e, t, n) {
          if (!(n <= 1)) for (var r = 0; r < n / 2; r++) {
            var o = e[r];
            e[r] = e[n - r - 1], e[n - r - 1] = o, o = t[r], t[r] = -t[n - r - 1], t[n - r - 1] = -o;
          }
        }, g.prototype.normalize13b = function (e, t) {
          for (var n = 0, r = 0; r < t / 2; r++) {
            var o = 8192 * Math.round(e[2 * r + 1] / t) + Math.round(e[2 * r] / t) + n;
            e[r] = 67108863 & o, n = o < 67108864 ? 0 : o / 67108864 | 0;
          }
          return e;
        }, g.prototype.convert13b = function (e, t, n, o) {
          for (var i = 0, s = 0; s < t; s++) i += 0 | e[s], n[2 * s] = 8191 & i, i >>>= 13, n[2 * s + 1] = 8191 & i, i >>>= 13;
          for (s = 2 * t; s < o; ++s) n[s] = 0;
          r(0 === i), r(!(-8192 & i));
        }, g.prototype.stub = function (e) {
          for (var t = new Array(e), n = 0; n < e; n++) t[n] = 0;
          return t;
        }, g.prototype.mulp = function (e, t, n) {
          var r = 2 * this.guessLen13b(e.length, t.length),
            o = this.makeRBT(r),
            i = this.stub(r),
            s = new Array(r),
            a = new Array(r),
            u = new Array(r),
            l = new Array(r),
            c = new Array(r),
            p = new Array(r),
            d = n.words;
          d.length = r, this.convert13b(e.words, e.length, s, r), this.convert13b(t.words, t.length, l, r), this.transform(s, i, a, u, r, o), this.transform(l, i, c, p, r, o);
          for (var f = 0; f < r; f++) {
            var m = a[f] * c[f] - u[f] * p[f];
            u[f] = a[f] * p[f] + u[f] * c[f], a[f] = m;
          }
          return this.conjugate(a, u, r), this.transform(a, u, d, i, r, o), this.conjugate(d, i, r), this.normalize13b(d, r), n.negative = e.negative ^ t.negative, n.length = e.length + t.length, n.strip();
        }, i.prototype.mul = function (e) {
          var t = new i(null);
          return t.words = new Array(this.length + e.length), this.mulTo(e, t);
        }, i.prototype.mulf = function (e) {
          var t = new i(null);
          return t.words = new Array(this.length + e.length), h(this, e, t);
        }, i.prototype.imul = function (e) {
          return this.clone().mulTo(e, this);
        }, i.prototype.imuln = function (e) {
          r("number" == typeof e), r(e < 67108864);
          for (var t = 0, n = 0; n < this.length; n++) {
            var o = (0 | this.words[n]) * e,
              i = (67108863 & o) + (67108863 & t);
            t >>= 26, t += o / 67108864 | 0, t += i >>> 26, this.words[n] = 67108863 & i;
          }
          return 0 !== t && (this.words[n] = t, this.length++), this.length = 0 === e ? 1 : this.length, this;
        }, i.prototype.muln = function (e) {
          return this.clone().imuln(e);
        }, i.prototype.sqr = function () {
          return this.mul(this);
        }, i.prototype.isqr = function () {
          return this.imul(this.clone());
        }, i.prototype.pow = function (e) {
          var t = function (e) {
            for (var t = new Array(e.bitLength()), n = 0; n < t.length; n++) {
              var r = n / 26 | 0,
                o = n % 26;
              t[n] = (e.words[r] & 1 << o) >>> o;
            }
            return t;
          }(e);
          if (0 === t.length) return new i(1);
          for (var n = this, r = 0; r < t.length && 0 === t[r]; r++, n = n.sqr());
          if (++r < t.length) for (var o = n.sqr(); r < t.length; r++, o = o.sqr()) 0 !== t[r] && (n = n.mul(o));
          return n;
        }, i.prototype.iushln = function (e) {
          r("number" == typeof e && e >= 0);
          var t,
            n = e % 26,
            o = (e - n) / 26,
            i = 67108863 >>> 26 - n << 26 - n;
          if (0 !== n) {
            var s = 0;
            for (t = 0; t < this.length; t++) {
              var a = this.words[t] & i,
                u = (0 | this.words[t]) - a << n;
              this.words[t] = u | s, s = a >>> 26 - n;
            }
            s && (this.words[t] = s, this.length++);
          }
          if (0 !== o) {
            for (t = this.length - 1; t >= 0; t--) this.words[t + o] = this.words[t];
            for (t = 0; t < o; t++) this.words[t] = 0;
            this.length += o;
          }
          return this.strip();
        }, i.prototype.ishln = function (e) {
          return r(0 === this.negative), this.iushln(e);
        }, i.prototype.iushrn = function (e, t, n) {
          var o;
          r("number" == typeof e && e >= 0), o = t ? (t - t % 26) / 26 : 0;
          var i = e % 26,
            s = Math.min((e - i) / 26, this.length),
            a = 67108863 ^ 67108863 >>> i << i,
            u = n;
          if (o -= s, o = Math.max(0, o), u) {
            for (var l = 0; l < s; l++) u.words[l] = this.words[l];
            u.length = s;
          }
          if (0 === s) ;else if (this.length > s) for (this.length -= s, l = 0; l < this.length; l++) this.words[l] = this.words[l + s];else this.words[0] = 0, this.length = 1;
          var c = 0;
          for (l = this.length - 1; l >= 0 && (0 !== c || l >= o); l--) {
            var p = 0 | this.words[l];
            this.words[l] = c << 26 - i | p >>> i, c = p & a;
          }
          return u && 0 !== c && (u.words[u.length++] = c), 0 === this.length && (this.words[0] = 0, this.length = 1), this.strip();
        }, i.prototype.ishrn = function (e, t, n) {
          return r(0 === this.negative), this.iushrn(e, t, n);
        }, i.prototype.shln = function (e) {
          return this.clone().ishln(e);
        }, i.prototype.ushln = function (e) {
          return this.clone().iushln(e);
        }, i.prototype.shrn = function (e) {
          return this.clone().ishrn(e);
        }, i.prototype.ushrn = function (e) {
          return this.clone().iushrn(e);
        }, i.prototype.testn = function (e) {
          r("number" == typeof e && e >= 0);
          var t = e % 26,
            n = (e - t) / 26,
            o = 1 << t;
          return !(this.length <= n) && !!(this.words[n] & o);
        }, i.prototype.imaskn = function (e) {
          r("number" == typeof e && e >= 0);
          var t = e % 26,
            n = (e - t) / 26;
          if (r(0 === this.negative, "imaskn works only with positive numbers"), this.length <= n) return this;
          if (0 !== t && n++, this.length = Math.min(n, this.length), 0 !== t) {
            var o = 67108863 ^ 67108863 >>> t << t;
            this.words[this.length - 1] &= o;
          }
          return 0 === this.length && (this.words[0] = 0, this.length = 1), this.strip();
        }, i.prototype.maskn = function (e) {
          return this.clone().imaskn(e);
        }, i.prototype.iaddn = function (e) {
          return r("number" == typeof e), r(e < 67108864), e < 0 ? this.isubn(-e) : 0 !== this.negative ? 1 === this.length && (0 | this.words[0]) < e ? (this.words[0] = e - (0 | this.words[0]), this.negative = 0, this) : (this.negative = 0, this.isubn(e), this.negative = 1, this) : this._iaddn(e);
        }, i.prototype._iaddn = function (e) {
          this.words[0] += e;
          for (var t = 0; t < this.length && this.words[t] >= 67108864; t++) this.words[t] -= 67108864, t === this.length - 1 ? this.words[t + 1] = 1 : this.words[t + 1]++;
          return this.length = Math.max(this.length, t + 1), this;
        }, i.prototype.isubn = function (e) {
          if (r("number" == typeof e), r(e < 67108864), e < 0) return this.iaddn(-e);
          if (0 !== this.negative) return this.negative = 0, this.iaddn(e), this.negative = 1, this;
          if (this.words[0] -= e, 1 === this.length && this.words[0] < 0) this.words[0] = -this.words[0], this.negative = 1;else for (var t = 0; t < this.length && this.words[t] < 0; t++) this.words[t] += 67108864, this.words[t + 1] -= 1;
          return this.strip();
        }, i.prototype.addn = function (e) {
          return this.clone().iaddn(e);
        }, i.prototype.subn = function (e) {
          return this.clone().isubn(e);
        }, i.prototype.iabs = function () {
          return this.negative = 0, this;
        }, i.prototype.abs = function () {
          return this.clone().iabs();
        }, i.prototype._ishlnsubmul = function (e, t, n) {
          var o,
            i,
            s = e.length + n;
          this._expand(s);
          var a = 0;
          for (o = 0; o < e.length; o++) {
            i = (0 | this.words[o + n]) + a;
            var u = (0 | e.words[o]) * t;
            a = ((i -= 67108863 & u) >> 26) - (u / 67108864 | 0), this.words[o + n] = 67108863 & i;
          }
          for (; o < this.length - n; o++) a = (i = (0 | this.words[o + n]) + a) >> 26, this.words[o + n] = 67108863 & i;
          if (0 === a) return this.strip();
          for (r(-1 === a), a = 0, o = 0; o < this.length; o++) a = (i = -(0 | this.words[o]) + a) >> 26, this.words[o] = 67108863 & i;
          return this.negative = 1, this.strip();
        }, i.prototype._wordDiv = function (e, t) {
          var n = (this.length, e.length),
            r = this.clone(),
            o = e,
            s = 0 | o.words[o.length - 1];
          0 !== (n = 26 - this._countBits(s)) && (o = o.ushln(n), r.iushln(n), s = 0 | o.words[o.length - 1]);
          var a,
            u = r.length - o.length;
          if ("mod" !== t) {
            (a = new i(null)).length = u + 1, a.words = new Array(a.length);
            for (var l = 0; l < a.length; l++) a.words[l] = 0;
          }
          var c = r.clone()._ishlnsubmul(o, 1, u);
          0 === c.negative && (r = c, a && (a.words[u] = 1));
          for (var p = u - 1; p >= 0; p--) {
            var d = 67108864 * (0 | r.words[o.length + p]) + (0 | r.words[o.length + p - 1]);
            for (d = Math.min(d / s | 0, 67108863), r._ishlnsubmul(o, d, p); 0 !== r.negative;) d--, r.negative = 0, r._ishlnsubmul(o, 1, p), r.isZero() || (r.negative ^= 1);
            a && (a.words[p] = d);
          }
          return a && a.strip(), r.strip(), "div" !== t && 0 !== n && r.iushrn(n), {
            div: a || null,
            mod: r
          };
        }, i.prototype.divmod = function (e, t, n) {
          return r(!e.isZero()), this.isZero() ? {
            div: new i(0),
            mod: new i(0)
          } : 0 !== this.negative && 0 === e.negative ? (a = this.neg().divmod(e, t), "mod" !== t && (o = a.div.neg()), "div" !== t && (s = a.mod.neg(), n && 0 !== s.negative && s.iadd(e)), {
            div: o,
            mod: s
          }) : 0 === this.negative && 0 !== e.negative ? (a = this.divmod(e.neg(), t), "mod" !== t && (o = a.div.neg()), {
            div: o,
            mod: a.mod
          }) : this.negative & e.negative ? (a = this.neg().divmod(e.neg(), t), "div" !== t && (s = a.mod.neg(), n && 0 !== s.negative && s.isub(e)), {
            div: a.div,
            mod: s
          }) : e.length > this.length || this.cmp(e) < 0 ? {
            div: new i(0),
            mod: this
          } : 1 === e.length ? "div" === t ? {
            div: this.divn(e.words[0]),
            mod: null
          } : "mod" === t ? {
            div: null,
            mod: new i(this.modn(e.words[0]))
          } : {
            div: this.divn(e.words[0]),
            mod: new i(this.modn(e.words[0]))
          } : this._wordDiv(e, t);
          var o, s, a;
        }, i.prototype.div = function (e) {
          return this.divmod(e, "div", !1).div;
        }, i.prototype.mod = function (e) {
          return this.divmod(e, "mod", !1).mod;
        }, i.prototype.umod = function (e) {
          return this.divmod(e, "mod", !0).mod;
        }, i.prototype.divRound = function (e) {
          var t = this.divmod(e);
          if (t.mod.isZero()) return t.div;
          var n = 0 !== t.div.negative ? t.mod.isub(e) : t.mod,
            r = e.ushrn(1),
            o = e.andln(1),
            i = n.cmp(r);
          return i < 0 || 1 === o && 0 === i ? t.div : 0 !== t.div.negative ? t.div.isubn(1) : t.div.iaddn(1);
        }, i.prototype.modn = function (e) {
          r(e <= 67108863);
          for (var t = (1 << 26) % e, n = 0, o = this.length - 1; o >= 0; o--) n = (t * n + (0 | this.words[o])) % e;
          return n;
        }, i.prototype.idivn = function (e) {
          r(e <= 67108863);
          for (var t = 0, n = this.length - 1; n >= 0; n--) {
            var o = (0 | this.words[n]) + 67108864 * t;
            this.words[n] = o / e | 0, t = o % e;
          }
          return this.strip();
        }, i.prototype.divn = function (e) {
          return this.clone().idivn(e);
        }, i.prototype.egcd = function (e) {
          r(0 === e.negative), r(!e.isZero());
          var t = this,
            n = e.clone();
          t = 0 !== t.negative ? t.umod(e) : t.clone();
          for (var o = new i(1), s = new i(0), a = new i(0), u = new i(1), l = 0; t.isEven() && n.isEven();) t.iushrn(1), n.iushrn(1), ++l;
          for (var c = n.clone(), p = t.clone(); !t.isZero();) {
            for (var d = 0, f = 1; !(t.words[0] & f) && d < 26; ++d, f <<= 1);
            if (d > 0) for (t.iushrn(d); d-- > 0;) (o.isOdd() || s.isOdd()) && (o.iadd(c), s.isub(p)), o.iushrn(1), s.iushrn(1);
            for (var m = 0, h = 1; !(n.words[0] & h) && m < 26; ++m, h <<= 1);
            if (m > 0) for (n.iushrn(m); m-- > 0;) (a.isOdd() || u.isOdd()) && (a.iadd(c), u.isub(p)), a.iushrn(1), u.iushrn(1);
            t.cmp(n) >= 0 ? (t.isub(n), o.isub(a), s.isub(u)) : (n.isub(t), a.isub(o), u.isub(s));
          }
          return {
            a,
            b: u,
            gcd: n.iushln(l)
          };
        }, i.prototype._invmp = function (e) {
          r(0 === e.negative), r(!e.isZero());
          var t = this,
            n = e.clone();
          t = 0 !== t.negative ? t.umod(e) : t.clone();
          for (var o, s = new i(1), a = new i(0), u = n.clone(); t.cmpn(1) > 0 && n.cmpn(1) > 0;) {
            for (var l = 0, c = 1; !(t.words[0] & c) && l < 26; ++l, c <<= 1);
            if (l > 0) for (t.iushrn(l); l-- > 0;) s.isOdd() && s.iadd(u), s.iushrn(1);
            for (var p = 0, d = 1; !(n.words[0] & d) && p < 26; ++p, d <<= 1);
            if (p > 0) for (n.iushrn(p); p-- > 0;) a.isOdd() && a.iadd(u), a.iushrn(1);
            t.cmp(n) >= 0 ? (t.isub(n), s.isub(a)) : (n.isub(t), a.isub(s));
          }
          return (o = 0 === t.cmpn(1) ? s : a).cmpn(0) < 0 && o.iadd(e), o;
        }, i.prototype.gcd = function (e) {
          if (this.isZero()) return e.abs();
          if (e.isZero()) return this.abs();
          var t = this.clone(),
            n = e.clone();
          t.negative = 0, n.negative = 0;
          for (var r = 0; t.isEven() && n.isEven(); r++) t.iushrn(1), n.iushrn(1);
          for (;;) {
            for (; t.isEven();) t.iushrn(1);
            for (; n.isEven();) n.iushrn(1);
            var o = t.cmp(n);
            if (o < 0) {
              var i = t;
              t = n, n = i;
            } else if (0 === o || 0 === n.cmpn(1)) break;
            t.isub(n);
          }
          return n.iushln(r);
        }, i.prototype.invm = function (e) {
          return this.egcd(e).a.umod(e);
        }, i.prototype.isEven = function () {
          return !(1 & this.words[0]);
        }, i.prototype.isOdd = function () {
          return !(1 & ~this.words[0]);
        }, i.prototype.andln = function (e) {
          return this.words[0] & e;
        }, i.prototype.bincn = function (e) {
          r("number" == typeof e);
          var t = e % 26,
            n = (e - t) / 26,
            o = 1 << t;
          if (this.length <= n) return this._expand(n + 1), this.words[n] |= o, this;
          for (var i = o, s = n; 0 !== i && s < this.length; s++) {
            var a = 0 | this.words[s];
            i = (a += i) >>> 26, a &= 67108863, this.words[s] = a;
          }
          return 0 !== i && (this.words[s] = i, this.length++), this;
        }, i.prototype.isZero = function () {
          return 1 === this.length && 0 === this.words[0];
        }, i.prototype.cmpn = function (e) {
          var t,
            n = e < 0;
          if (0 !== this.negative && !n) return -1;
          if (0 === this.negative && n) return 1;
          if (this.strip(), this.length > 1) t = 1;else {
            n && (e = -e), r(e <= 67108863, "Number is too big");
            var o = 0 | this.words[0];
            t = o === e ? 0 : o < e ? -1 : 1;
          }
          return 0 !== this.negative ? 0 | -t : t;
        }, i.prototype.cmp = function (e) {
          if (0 !== this.negative && 0 === e.negative) return -1;
          if (0 === this.negative && 0 !== e.negative) return 1;
          var t = this.ucmp(e);
          return 0 !== this.negative ? 0 | -t : t;
        }, i.prototype.ucmp = function (e) {
          if (this.length > e.length) return 1;
          if (this.length < e.length) return -1;
          for (var t = 0, n = this.length - 1; n >= 0; n--) {
            var r = 0 | this.words[n],
              o = 0 | e.words[n];
            if (r !== o) {
              r < o ? t = -1 : r > o && (t = 1);
              break;
            }
          }
          return t;
        }, i.prototype.gtn = function (e) {
          return 1 === this.cmpn(e);
        }, i.prototype.gt = function (e) {
          return 1 === this.cmp(e);
        }, i.prototype.gten = function (e) {
          return this.cmpn(e) >= 0;
        }, i.prototype.gte = function (e) {
          return this.cmp(e) >= 0;
        }, i.prototype.ltn = function (e) {
          return -1 === this.cmpn(e);
        }, i.prototype.lt = function (e) {
          return -1 === this.cmp(e);
        }, i.prototype.lten = function (e) {
          return this.cmpn(e) <= 0;
        }, i.prototype.lte = function (e) {
          return this.cmp(e) <= 0;
        }, i.prototype.eqn = function (e) {
          return 0 === this.cmpn(e);
        }, i.prototype.eq = function (e) {
          return 0 === this.cmp(e);
        }, i.red = function (e) {
          return new _(e);
        }, i.prototype.toRed = function (e) {
          return r(!this.red, "Already a number in reduction context"), r(0 === this.negative, "red works only with positives"), e.convertTo(this)._forceRed(e);
        }, i.prototype.fromRed = function () {
          return r(this.red, "fromRed works only with numbers in reduction context"), this.red.convertFrom(this);
        }, i.prototype._forceRed = function (e) {
          return this.red = e, this;
        }, i.prototype.forceRed = function (e) {
          return r(!this.red, "Already a number in reduction context"), this._forceRed(e);
        }, i.prototype.redAdd = function (e) {
          return r(this.red, "redAdd works only with red numbers"), this.red.add(this, e);
        }, i.prototype.redIAdd = function (e) {
          return r(this.red, "redIAdd works only with red numbers"), this.red.iadd(this, e);
        }, i.prototype.redSub = function (e) {
          return r(this.red, "redSub works only with red numbers"), this.red.sub(this, e);
        }, i.prototype.redISub = function (e) {
          return r(this.red, "redISub works only with red numbers"), this.red.isub(this, e);
        }, i.prototype.redShl = function (e) {
          return r(this.red, "redShl works only with red numbers"), this.red.shl(this, e);
        }, i.prototype.redMul = function (e) {
          return r(this.red, "redMul works only with red numbers"), this.red._verify2(this, e), this.red.mul(this, e);
        }, i.prototype.redIMul = function (e) {
          return r(this.red, "redMul works only with red numbers"), this.red._verify2(this, e), this.red.imul(this, e);
        }, i.prototype.redSqr = function () {
          return r(this.red, "redSqr works only with red numbers"), this.red._verify1(this), this.red.sqr(this);
        }, i.prototype.redISqr = function () {
          return r(this.red, "redISqr works only with red numbers"), this.red._verify1(this), this.red.isqr(this);
        }, i.prototype.redSqrt = function () {
          return r(this.red, "redSqrt works only with red numbers"), this.red._verify1(this), this.red.sqrt(this);
        }, i.prototype.redInvm = function () {
          return r(this.red, "redInvm works only with red numbers"), this.red._verify1(this), this.red.invm(this);
        }, i.prototype.redNeg = function () {
          return r(this.red, "redNeg works only with red numbers"), this.red._verify1(this), this.red.neg(this);
        }, i.prototype.redPow = function (e) {
          return r(this.red && !e.red, "redPow(normalNum)"), this.red._verify1(this), this.red.pow(this, e);
        };
        var y = {
          k256: null,
          p224: null,
          p192: null,
          p25519: null
        };
        function T(e, t) {
          this.name = e, this.p = new i(t, 16), this.n = this.p.bitLength(), this.k = new i(1).iushln(this.n).isub(this.p), this.tmp = this._tmp();
        }
        function w() {
          T.call(this, "k256", "ffffffff ffffffff ffffffff ffffffff ffffffff ffffffff fffffffe fffffc2f");
        }
        function E() {
          T.call(this, "p224", "ffffffff ffffffff ffffffff ffffffff 00000000 00000000 00000001");
        }
        function v() {
          T.call(this, "p192", "ffffffff ffffffff ffffffff fffffffe ffffffff ffffffff");
        }
        function b() {
          T.call(this, "25519", "7fffffffffffffff ffffffffffffffff ffffffffffffffff ffffffffffffffed");
        }
        function _(e) {
          if ("string" == typeof e) {
            var t = i._prime(e);
            this.m = t.p, this.prime = t;
          } else r(e.gtn(1), "modulus must be greater than 1"), this.m = e, this.prime = null;
        }
        function S(e) {
          _.call(this, e), this.shift = this.m.bitLength(), this.shift % 26 != 0 && (this.shift += 26 - this.shift % 26), this.r = new i(1).iushln(this.shift), this.r2 = this.imod(this.r.sqr()), this.rinv = this.r._invmp(this.m), this.minv = this.rinv.mul(this.r).isubn(1).div(this.m), this.minv = this.minv.umod(this.r), this.minv = this.r.sub(this.minv);
        }
        T.prototype._tmp = function () {
          var e = new i(null);
          return e.words = new Array(Math.ceil(this.n / 13)), e;
        }, T.prototype.ireduce = function (e) {
          var t,
            n = e;
          do {
            this.split(n, this.tmp), t = (n = (n = this.imulK(n)).iadd(this.tmp)).bitLength();
          } while (t > this.n);
          var r = t < this.n ? -1 : n.ucmp(this.p);
          return 0 === r ? (n.words[0] = 0, n.length = 1) : r > 0 ? n.isub(this.p) : void 0 !== n.strip ? n.strip() : n._strip(), n;
        }, T.prototype.split = function (e, t) {
          e.iushrn(this.n, 0, t);
        }, T.prototype.imulK = function (e) {
          return e.imul(this.k);
        }, o(w, T), w.prototype.split = function (e, t) {
          for (var n = 4194303, r = Math.min(e.length, 9), o = 0; o < r; o++) t.words[o] = e.words[o];
          if (t.length = r, e.length <= 9) return e.words[0] = 0, void (e.length = 1);
          var i = e.words[9];
          for (t.words[t.length++] = i & n, o = 10; o < e.length; o++) {
            var s = 0 | e.words[o];
            e.words[o - 10] = (s & n) << 4 | i >>> 22, i = s;
          }
          i >>>= 22, e.words[o - 10] = i, 0 === i && e.length > 10 ? e.length -= 10 : e.length -= 9;
        }, w.prototype.imulK = function (e) {
          e.words[e.length] = 0, e.words[e.length + 1] = 0, e.length += 2;
          for (var t = 0, n = 0; n < e.length; n++) {
            var r = 0 | e.words[n];
            t += 977 * r, e.words[n] = 67108863 & t, t = 64 * r + (t / 67108864 | 0);
          }
          return 0 === e.words[e.length - 1] && (e.length--, 0 === e.words[e.length - 1] && e.length--), e;
        }, o(E, T), o(v, T), o(b, T), b.prototype.imulK = function (e) {
          for (var t = 0, n = 0; n < e.length; n++) {
            var r = 19 * (0 | e.words[n]) + t,
              o = 67108863 & r;
            r >>>= 26, e.words[n] = o, t = r;
          }
          return 0 !== t && (e.words[e.length++] = t), e;
        }, i._prime = function (e) {
          if (y[e]) return y[e];
          var t;
          if ("k256" === e) t = new w();else if ("p224" === e) t = new E();else if ("p192" === e) t = new v();else {
            if ("p25519" !== e) throw new Error("Unknown prime " + e);
            t = new b();
          }
          return y[e] = t, t;
        }, _.prototype._verify1 = function (e) {
          r(0 === e.negative, "red works only with positives"), r(e.red, "red works only with red numbers");
        }, _.prototype._verify2 = function (e, t) {
          r(!(e.negative | t.negative), "red works only with positives"), r(e.red && e.red === t.red, "red works only with red numbers");
        }, _.prototype.imod = function (e) {
          return this.prime ? this.prime.ireduce(e)._forceRed(this) : e.umod(this.m)._forceRed(this);
        }, _.prototype.neg = function (e) {
          return e.isZero() ? e.clone() : this.m.sub(e)._forceRed(this);
        }, _.prototype.add = function (e, t) {
          this._verify2(e, t);
          var n = e.add(t);
          return n.cmp(this.m) >= 0 && n.isub(this.m), n._forceRed(this);
        }, _.prototype.iadd = function (e, t) {
          this._verify2(e, t);
          var n = e.iadd(t);
          return n.cmp(this.m) >= 0 && n.isub(this.m), n;
        }, _.prototype.sub = function (e, t) {
          this._verify2(e, t);
          var n = e.sub(t);
          return n.cmpn(0) < 0 && n.iadd(this.m), n._forceRed(this);
        }, _.prototype.isub = function (e, t) {
          this._verify2(e, t);
          var n = e.isub(t);
          return n.cmpn(0) < 0 && n.iadd(this.m), n;
        }, _.prototype.shl = function (e, t) {
          return this._verify1(e), this.imod(e.ushln(t));
        }, _.prototype.imul = function (e, t) {
          return this._verify2(e, t), this.imod(e.imul(t));
        }, _.prototype.mul = function (e, t) {
          return this._verify2(e, t), this.imod(e.mul(t));
        }, _.prototype.isqr = function (e) {
          return this.imul(e, e.clone());
        }, _.prototype.sqr = function (e) {
          return this.mul(e, e);
        }, _.prototype.sqrt = function (e) {
          if (e.isZero()) return e.clone();
          var t = this.m.andln(3);
          if (r(t % 2 == 1), 3 === t) {
            var n = this.m.add(new i(1)).iushrn(2);
            return this.pow(e, n);
          }
          for (var o = this.m.subn(1), s = 0; !o.isZero() && 0 === o.andln(1);) s++, o.iushrn(1);
          r(!o.isZero());
          var a = new i(1).toRed(this),
            u = a.redNeg(),
            l = this.m.subn(1).iushrn(1),
            c = this.m.bitLength();
          for (c = new i(2 * c * c).toRed(this); 0 !== this.pow(c, l).cmp(u);) c.redIAdd(u);
          for (var p = this.pow(c, o), d = this.pow(e, o.addn(1).iushrn(1)), f = this.pow(e, o), m = s; 0 !== f.cmp(a);) {
            for (var h = f, g = 0; 0 !== h.cmp(a); g++) h = h.redSqr();
            r(g < m);
            var y = this.pow(p, new i(1).iushln(m - g - 1));
            d = d.redMul(y), p = y.redSqr(), f = f.redMul(p), m = g;
          }
          return d;
        }, _.prototype.invm = function (e) {
          var t = e._invmp(this.m);
          return 0 !== t.negative ? (t.negative = 0, this.imod(t).redNeg()) : this.imod(t);
        }, _.prototype.pow = function (e, t) {
          if (t.isZero()) return new i(1).toRed(this);
          if (0 === t.cmpn(1)) return e.clone();
          var n = new Array(16);
          n[0] = new i(1).toRed(this), n[1] = e;
          for (var r = 2; r < n.length; r++) n[r] = this.mul(n[r - 1], e);
          var o = n[0],
            s = 0,
            a = 0,
            u = t.bitLength() % 26;
          for (0 === u && (u = 26), r = t.length - 1; r >= 0; r--) {
            for (var l = t.words[r], c = u - 1; c >= 0; c--) {
              var p = l >> c & 1;
              o !== n[0] && (o = this.sqr(o)), 0 !== p || 0 !== s ? (s <<= 1, s |= p, (4 === ++a || 0 === r && 0 === c) && (o = this.mul(o, n[s]), a = 0, s = 0)) : a = 0;
            }
            u = 26;
          }
          return o;
        }, _.prototype.convertTo = function (e) {
          var t = e.umod(this.m);
          return t === e ? t.clone() : t;
        }, _.prototype.convertFrom = function (e) {
          var t = e.clone();
          return t.red = null, t;
        }, i.mont = function (e) {
          return new S(e);
        }, o(S, _), S.prototype.convertTo = function (e) {
          return this.imod(e.ushln(this.shift));
        }, S.prototype.convertFrom = function (e) {
          var t = this.imod(e.mul(this.rinv));
          return t.red = null, t;
        }, S.prototype.imul = function (e, t) {
          if (e.isZero() || t.isZero()) return e.words[0] = 0, e.length = 1, e;
          var n = e.imul(t),
            r = n.maskn(this.shift).mul(this.minv).imaskn(this.shift).mul(this.m),
            o = n.isub(r).iushrn(this.shift),
            i = o;
          return o.cmp(this.m) >= 0 ? i = o.isub(this.m) : o.cmpn(0) < 0 && (i = o.iadd(this.m)), i._forceRed(this);
        }, S.prototype.mul = function (e, t) {
          if (e.isZero() || t.isZero()) return new i(0)._forceRed(this);
          var n = e.mul(t),
            r = n.maskn(this.shift).mul(this.minv).imaskn(this.shift).mul(this.m),
            o = n.isub(r).iushrn(this.shift),
            s = o;
          return o.cmp(this.m) >= 0 ? s = o.isub(this.m) : o.cmpn(0) < 0 && (s = o.iadd(this.m)), s._forceRed(this);
        }, S.prototype.invm = function (e) {
          return this.imod(e._invmp(this.m).mul(this.r2))._forceRed(this);
        };