8055(t) {
      var r = function () {
          this.Diff_Timeout = 1, this.Diff_EditCost = 4, this.Match_Threshold = .5, this.Match_Distance = 1e3, this.Patch_DeleteThreshold = .5, this.Patch_Margin = 4, this.Match_MaxBits = 32;
        },
        e = -1;
      r.Diff = function (t, r) {
        return [t, r];
      }, r.prototype.diff_main = function (t, e, n, s) {
        void 0 === s && (s = this.Diff_Timeout <= 0 ? Number.MAX_VALUE : new Date().getTime() + 1e3 * this.Diff_Timeout);
        var i = s;
        if (null == t || null == e) throw new Error("Null input. (diff_main)");
        if (t == e) return t ? [new r.Diff(0, t)] : [];
        void 0 === n && (n = !0);
        var o = n,
          a = this.diff_commonPrefix(t, e),
          u = t.substring(0, a);
        t = t.substring(a), e = e.substring(a), a = this.diff_commonSuffix(t, e);
        var c = t.substring(t.length - a);
        t = t.substring(0, t.length - a), e = e.substring(0, e.length - a);
        var l = this.diff_compute_(t, e, o, i);
        return u && l.unshift(new r.Diff(0, u)), c && l.push(new r.Diff(0, c)), this.diff_cleanupMerge(l), l;
      }, r.prototype.diff_compute_ = function (t, n, s, i) {
        var o;
        if (!t) return [new r.Diff(1, n)];
        if (!n) return [new r.Diff(e, t)];
        var a = t.length > n.length ? t : n,
          u = t.length > n.length ? n : t,
          c = a.indexOf(u);
        if (-1 != c) return o = [new r.Diff(1, a.substring(0, c)), new r.Diff(0, u), new r.Diff(1, a.substring(c + u.length))], t.length > n.length && (o[0][0] = o[2][0] = e), o;
        if (1 == u.length) return [new r.Diff(e, t), new r.Diff(1, n)];
        var l = this.diff_halfMatch_(t, n);
        if (l) {
          var m = l[0],
            d = l[1],
            f = l[2],
            p = l[3],
            h = l[4],
            g = this.diff_main(m, f, s, i),
            _ = this.diff_main(d, p, s, i);
          return g.concat([new r.Diff(0, h)], _);
        }
        return s && t.length > 100 && n.length > 100 ? this.diff_lineMode_(t, n, i) : this.diff_bisect_(t, n, i);
      }, r.prototype.diff_lineMode_ = function (t, n, s) {
        var i = this.diff_linesToChars_(t, n);
        t = i.chars1, n = i.chars2;
        var o = i.lineArray,
          a = this.diff_main(t, n, !1, s);
        this.diff_charsToLines_(a, o), this.diff_cleanupSemantic(a), a.push(new r.Diff(0, ""));
        for (var u = 0, c = 0, l = 0, m = "", d = ""; u < a.length;) {
          switch (a[u][0]) {
            case 1:
              l++, d += a[u][1];
              break;
            case e:
              c++, m += a[u][1];
              break;
            case 0:
              if (c >= 1 && l >= 1) {
                a.splice(u - c - l, c + l), u = u - c - l;
                for (var f = this.diff_main(m, d, !1, s), p = f.length - 1; p >= 0; p--) a.splice(u, 0, f[p]);
                u += f.length;
              }
              l = 0, c = 0, m = "", d = "";
          }
          u++;
        }
        return a.pop(), a;
      }, r.prototype.diff_bisect_ = function (t, n, s) {
        for (var i = t.length, o = n.length, a = Math.ceil((i + o) / 2), u = a, c = 2 * a, l = new Array(c), m = new Array(c), d = 0; d < c; d++) l[d] = -1, m[d] = -1;
        l[u + 1] = 0, m[u + 1] = 0;
        for (var f = i - o, p = f % 2 != 0, h = 0, g = 0, _ = 0, y = 0, w = 0; w < a && !(new Date().getTime() > s); w++) {
          for (var J = -w + h; J <= w - g; J += 2) {
            for (var S = u + J, B = (P = J == -w || J != w && l[S - 1] < l[S + 1] ? l[S + 1] : l[S - 1] + 1) - J; P < i && B < o && t.charAt(P) == n.charAt(B);) P++, B++;
            if (l[S] = P, P > i) g += 2;else if (B > o) h += 2;else if (p) {
              if ((v = u + f - J) >= 0 && v < c && -1 != m[v]) if (P >= (b = i - m[v])) return this.diff_bisectSplit_(t, n, P, B, s);
            }
          }
          for (var q = -w + _; q <= w - y; q += 2) {
            for (var b, v = u + q, k = (b = q == -w || q != w && m[v - 1] < m[v + 1] ? m[v + 1] : m[v - 1] + 1) - q; b < i && k < o && t.charAt(i - b - 1) == n.charAt(o - k - 1);) b++, k++;
            if (m[v] = b, b > i) y += 2;else if (k > o) _ += 2;else if (!p) {
              if ((S = u + f - q) >= 0 && S < c && -1 != l[S]) {
                var P;
                B = u + (P = l[S]) - S;
                if (P >= (b = i - b)) return this.diff_bisectSplit_(t, n, P, B, s);
              }
            }
          }
        }
        return [new r.Diff(e, t), new r.Diff(1, n)];
      }, r.prototype.diff_bisectSplit_ = function (t, r, e, n, s) {
        var i = t.substring(0, e),
          o = r.substring(0, n),
          a = t.substring(e),
          u = r.substring(n),
          c = this.diff_main(i, o, !1, s),
          l = this.diff_main(a, u, !1, s);
        return c.concat(l);
      }, r.prototype.diff_linesToChars_ = function (t, r) {
        var e = [],
          n = {};
        function s(t) {
          for (var r = "", s = 0, o = -1, a = e.length; o < t.length - 1;) {
            -1 == (o = t.indexOf("\n", s)) && (o = t.length - 1);
            var u = t.substring(s, o + 1);
            (n.hasOwnProperty ? n.hasOwnProperty(u) : void 0 !== n[u]) ? r += String.fromCharCode(n[u]) : (a == i && (u = t.substring(s), o = t.length), r += String.fromCharCode(a), n[u] = a, e[a++] = u), s = o + 1;
          }
          return r;
        }
        e[0] = "";
        var i = 4e4,
          o = s(t);
        return i = 65535, {
          chars1: o,
          chars2: s(r),
          lineArray: e
        };
      }, r.prototype.diff_charsToLines_ = function (t, r) {
        for (var e = 0; e < t.length; e++) {
          for (var n = t[e][1], s = [], i = 0; i < n.length; i++) s[i] = r[n.charCodeAt(i)];
          t[e][1] = s.join("");
        }
      }, r.prototype.diff_commonPrefix = function (t, r) {
        if (!t || !r || t.charAt(0) != r.charAt(0)) return 0;
        for (var e = 0, n = Math.min(t.length, r.length), s = n, i = 0; e < s;) t.substring(i, s) == r.substring(i, s) ? i = e = s : n = s, s = Math.floor((n - e) / 2 + e);
        return s;
      }, r.prototype.diff_commonSuffix = function (t, r) {
        if (!t || !r || t.charAt(t.length - 1) != r.charAt(r.length - 1)) return 0;
        for (var e = 0, n = Math.min(t.length, r.length), s = n, i = 0; e < s;) t.substring(t.length - s, t.length - i) == r.substring(r.length - s, r.length - i) ? i = e = s : n = s, s = Math.floor((n - e) / 2 + e);
        return s;
      }, r.prototype.diff_commonOverlap_ = function (t, r) {
        var e = t.length,
          n = r.length;
        if (0 == e || 0 == n) return 0;
        e > n ? t = t.substring(e - n) : e < n && (r = r.substring(0, e));
        var s = Math.min(e, n);
        if (t == r) return s;
        for (var i = 0, o = 1;;) {
          var a = t.substring(s - o),
            u = r.indexOf(a);
          if (-1 == u) return i;
          o += u, 0 != u && t.substring(s - o) != r.substring(0, o) || (i = o, o++);
        }
      }, r.prototype.diff_halfMatch_ = function (t, r) {
        if (this.Diff_Timeout <= 0) return null;
        var e = t.length > r.length ? t : r,
          n = t.length > r.length ? r : t;
        if (e.length < 4 || 2 * n.length < e.length) return null;
        var s = this;
        function i(t, r, e) {
          for (var n, i, o, a, u = t.substring(e, e + Math.floor(t.length / 4)), c = -1, l = ""; -1 != (c = r.indexOf(u, c + 1));) {
            var m = s.diff_commonPrefix(t.substring(e), r.substring(c)),
              d = s.diff_commonSuffix(t.substring(0, e), r.substring(0, c));
            l.length < d + m && (l = r.substring(c - d, c) + r.substring(c, c + m), n = t.substring(0, e - d), i = t.substring(e + m), o = r.substring(0, c - d), a = r.substring(c + m));
          }
          return 2 * l.length >= t.length ? [n, i, o, a, l] : null;
        }
        var o,
          a,
          u,
          c,
          l,
          m = i(e, n, Math.ceil(e.length / 4)),
          d = i(e, n, Math.ceil(e.length / 2));
        return m || d ? (o = d ? m && m[4].length > d[4].length ? m : d : m, t.length > r.length ? (a = o[0], u = o[1], c = o[2], l = o[3]) : (c = o[0], l = o[1], a = o[2], u = o[3]), [a, u, c, l, o[4]]) : null;
      }, r.prototype.diff_cleanupSemantic = function (t) {
        for (var n = !1, s = [], i = 0, o = null, a = 0, u = 0, c = 0, l = 0, m = 0; a < t.length;) 0 == t[a][0] ? (s[i++] = a, u = l, c = m, l = 0, m = 0, o = t[a][1]) : (1 == t[a][0] ? l += t[a][1].length : m += t[a][1].length, o && o.length <= Math.max(u, c) && o.length <= Math.max(l, m) && (t.splice(s[i - 1], 0, new r.Diff(e, o)), t[s[i - 1] + 1][0] = 1, i--, a = --i > 0 ? s[i - 1] : -1, u = 0, c = 0, l = 0, m = 0, o = null, n = !0)), a++;
        for (n && this.diff_cleanupMerge(t), this.diff_cleanupSemanticLossless(t), a = 1; a < t.length;) {
          if (t[a - 1][0] == e && 1 == t[a][0]) {
            var d = t[a - 1][1],
              f = t[a][1],
              p = this.diff_commonOverlap_(d, f),
              h = this.diff_commonOverlap_(f, d);
            p >= h ? (p >= d.length / 2 || p >= f.length / 2) && (t.splice(a, 0, new r.Diff(0, f.substring(0, p))), t[a - 1][1] = d.substring(0, d.length - p), t[a + 1][1] = f.substring(p), a++) : (h >= d.length / 2 || h >= f.length / 2) && (t.splice(a, 0, new r.Diff(0, d.substring(0, h))), t[a - 1][0] = 1, t[a - 1][1] = f.substring(0, f.length - h), t[a + 1][0] = e, t[a + 1][1] = d.substring(h), a++), a++;
          }
          a++;
        }
      }, r.prototype.diff_cleanupSemanticLossless = function (t) {
        function e(t, e) {
          if (!t || !e) return 6;
          var n = t.charAt(t.length - 1),
            s = e.charAt(0),
            i = n.match(r.nonAlphaNumericRegex_),
            o = s.match(r.nonAlphaNumericRegex_),
            a = i && n.match(r.whitespaceRegex_),
            u = o && s.match(r.whitespaceRegex_),
            c = a && n.match(r.linebreakRegex_),
            l = u && s.match(r.linebreakRegex_),
            m = c && t.match(r.blanklineEndRegex_),
            d = l && e.match(r.blanklineStartRegex_);
          return m || d ? 5 : c || l ? 4 : i && !a && u ? 3 : a || u ? 2 : i || o ? 1 : 0;
        }
        for (var n = 1; n < t.length - 1;) {
          if (0 == t[n - 1][0] && 0 == t[n + 1][0]) {
            var s = t[n - 1][1],
              i = t[n][1],
              o = t[n + 1][1],
              a = this.diff_commonSuffix(s, i);
            if (a) {
              var u = i.substring(i.length - a);
              s = s.substring(0, s.length - a), i = u + i.substring(0, i.length - a), o = u + o;
            }
            for (var c = s, l = i, m = o, d = e(s, i) + e(i, o); i.charAt(0) === o.charAt(0);) {
              s += i.charAt(0), i = i.substring(1) + o.charAt(0), o = o.substring(1);
              var f = e(s, i) + e(i, o);
              f >= d && (d = f, c = s, l = i, m = o);
            }
            t[n - 1][1] != c && (c ? t[n - 1][1] = c : (t.splice(n - 1, 1), n--), t[n][1] = l, m ? t[n + 1][1] = m : (t.splice(n + 1, 1), n--));
          }
          n++;
        }
      }, r.nonAlphaNumericRegex_ = /[^a-zA-Z0-9]/, r.whitespaceRegex_ = /\s/, r.linebreakRegex_ = /[\r\n]/, r.blanklineEndRegex_ = /\n\r?\n$/, r.blanklineStartRegex_ = /^\r?\n\r?\n/, r.prototype.diff_cleanupEfficiency = function (t) {
        for (var n = !1, s = [], i = 0, o = null, a = 0, u = !1, c = !1, l = !1, m = !1; a < t.length;) 0 == t[a][0] ? (t[a][1].length < this.Diff_EditCost && (l || m) ? (s[i++] = a, u = l, c = m, o = t[a][1]) : (i = 0, o = null), l = m = !1) : (t[a][0] == e ? m = !0 : l = !0, o && (u && c && l && m || o.length < this.Diff_EditCost / 2 && u + c + l + m == 3) && (t.splice(s[i - 1], 0, new r.Diff(e, o)), t[s[i - 1] + 1][0] = 1, i--, o = null, u && c ? (l = m = !0, i = 0) : (a = --i > 0 ? s[i - 1] : -1, l = m = !1), n = !0)), a++;
        n && this.diff_cleanupMerge(t);
      }, r.prototype.diff_cleanupMerge = function (t) {
        t.push(new r.Diff(0, ""));
        for (var n, s = 0, i = 0, o = 0, a = "", u = ""; s < t.length;) switch (t[s][0]) {
          case 1:
            o++, u += t[s][1], s++;
            break;
          case e:
            i++, a += t[s][1], s++;
            break;
          case 0:
            i + o > 1 ? (0 !== i && 0 !== o && (0 !== (n = this.diff_commonPrefix(u, a)) && (s - i - o > 0 && 0 == t[s - i - o - 1][0] ? t[s - i - o - 1][1] += u.substring(0, n) : (t.splice(0, 0, new r.Diff(0, u.substring(0, n))), s++), u = u.substring(n), a = a.substring(n)), 0 !== (n = this.diff_commonSuffix(u, a)) && (t[s][1] = u.substring(u.length - n) + t[s][1], u = u.substring(0, u.length - n), a = a.substring(0, a.length - n))), s -= i + o, t.splice(s, i + o), a.length && (t.splice(s, 0, new r.Diff(e, a)), s++), u.length && (t.splice(s, 0, new r.Diff(1, u)), s++), s++) : 0 !== s && 0 == t[s - 1][0] ? (t[s - 1][1] += t[s][1], t.splice(s, 1)) : s++, o = 0, i = 0, a = "", u = "";
        }
        "" === t[t.length - 1][1] && t.pop();
        var c = !1;
        for (s = 1; s < t.length - 1;) 0 == t[s - 1][0] && 0 == t[s + 1][0] && (t[s][1].substring(t[s][1].length - t[s - 1][1].length) == t[s - 1][1] ? (t[s][1] = t[s - 1][1] + t[s][1].substring(0, t[s][1].length - t[s - 1][1].length), t[s + 1][1] = t[s - 1][1] + t[s + 1][1], t.splice(s - 1, 1), c = !0) : t[s][1].substring(0, t[s + 1][1].length) == t[s + 1][1] && (t[s - 1][1] += t[s + 1][1], t[s][1] = t[s][1].substring(t[s + 1][1].length) + t[s + 1][1], t.splice(s + 1, 1), c = !0)), s++;
        c && this.diff_cleanupMerge(t);
      }, r.prototype.diff_xIndex = function (t, r) {
        var n,
          s = 0,
          i = 0,
          o = 0,
          a = 0;
        for (n = 0; n < t.length && (1 !== t[n][0] && (s += t[n][1].length), t[n][0] !== e && (i += t[n][1].length), !(s > r)); n++) o = s, a = i;
        return t.length != n && t[n][0] === e ? a : a + (r - o);
      }, r.prototype.diff_prettyHtml = function (t) {
        for (var r = [], n = /&/g, s = /</g, i = />/g, o = /\n/g, a = 0; a < t.length; a++) {
          var u = t[a][0],
            c = t[a][1].replace(n, "&amp;").replace(s, "&lt;").replace(i, "&gt;").replace(o, "&para;<br>");
          switch (u) {
            case 1:
              r[a] = '<ins style="background:#e6ffe6;">' + c + "</ins>";
              break;
            case e:
              r[a] = '<del style="background:#ffe6e6;">' + c + "</del>";
              break;
            case 0:
              r[a] = "<span>" + c + "</span>";
          }
        }
        return r.join("");
      }, r.prototype.diff_text1 = function (t) {
        for (var r = [], e = 0; e < t.length; e++) 1 !== t[e][0] && (r[e] = t[e][1]);
        return r.join("");
      }, r.prototype.diff_text2 = function (t) {
        for (var r = [], n = 0; n < t.length; n++) t[n][0] !== e && (r[n] = t[n][1]);
        return r.join("");
      }, r.prototype.diff_levenshtein = function (t) {
        for (var r = 0, n = 0, s = 0, i = 0; i < t.length; i++) {
          var o = t[i][0],
            a = t[i][1];
          switch (o) {
            case 1:
              n += a.length;
              break;
            case e:
              s += a.length;
              break;
            case 0:
              r += Math.max(n, s), n = 0, s = 0;
          }
        }
        return r += Math.max(n, s);
      }, r.prototype.diff_toDelta = function (t) {
        for (var r = [], n = 0; n < t.length; n++) switch (t[n][0]) {
          case 1:
            r[n] = "+" + encodeURI(t[n][1]);
            break;
          case e:
            r[n] = "-" + t[n][1].length;
            break;
          case 0:
            r[n] = "=" + t[n][1].length;
        }
        return r.join("\t").replace(/%20/g, " ");
      }, r.prototype.diff_fromDelta = function (t, n) {
        for (var s = [], i = 0, o = 0, a = n.split(/\t/g), u = 0; u < a.length; u++) {
          var c = a[u].substring(1);
          switch (a[u].charAt(0)) {
            case "+":
              try {
                s[i++] = new r.Diff(1, decodeURI(c));
              } catch (t) {
                throw new Error("Illegal escape in diff_fromDelta: " + c);
              }
              break;
            case "-":
            case "=":
              var l = parseInt(c, 10);
              if (isNaN(l) || l < 0) throw new Error("Invalid number in diff_fromDelta: " + c);
              var m = t.substring(o, o += l);
              "=" == a[u].charAt(0) ? s[i++] = new r.Diff(0, m) : s[i++] = new r.Diff(e, m);
              break;
            default:
              if (a[u]) throw new Error("Invalid diff operation in diff_fromDelta: " + a[u]);
          }
        }
        if (o != t.length) throw new Error("Delta length (" + o + ") does not equal source text length (" + t.length + ").");
        return s;
      }, r.prototype.match_main = function (t, r, e) {
        if (null == t || null == r || null == e) throw new Error("Null input. (match_main)");
        return e = Math.max(0, Math.min(e, t.length)), t == r ? 0 : t.length ? t.substring(e, e + r.length) == r ? e : this.match_bitap_(t, r, e) : -1;
      }, r.prototype.match_bitap_ = function (t, r, e) {
        if (r.length > this.Match_MaxBits) throw new Error("Pattern too long for this browser.");
        var n = this.match_alphabet_(r),
          s = this;
        function i(t, n) {
          var i = t / r.length,
            o = Math.abs(e - n);
          return s.Match_Distance ? i + o / s.Match_Distance : o ? 1 : i;
        }
        var o = this.Match_Threshold,
          a = t.indexOf(r, e);
        -1 != a && (o = Math.min(i(0, a), o), -1 != (a = t.lastIndexOf(r, e + r.length)) && (o = Math.min(i(0, a), o)));
        var u,
          c,
          l = 1 << r.length - 1;
        a = -1;
        for (var m, d = r.length + t.length, f = 0; f < r.length; f++) {
          for (u = 0, c = d; u < c;) i(f, e + c) <= o ? u = c : d = c, c = Math.floor((d - u) / 2 + u);
          d = c;
          var p = Math.max(1, e - c + 1),
            h = Math.min(e + c, t.length) + r.length,
            g = Array(h + 2);
          g[h + 1] = (1 << f) - 1;
          for (var _ = h; _ >= p; _--) {
            var y = n[t.charAt(_ - 1)];
            if (g[_] = 0 === f ? (g[_ + 1] << 1 | 1) & y : (g[_ + 1] << 1 | 1) & y | (m[_ + 1] | m[_]) << 1 | 1 | m[_ + 1], g[_] & l) {
              var w = i(f, _ - 1);
              if (w <= o) {
                if (o = w, !((a = _ - 1) > e)) break;
                p = Math.max(1, 2 * e - a);
              }
            }
          }
          if (i(f + 1, e) > o) break;
          m = g;
        }
        return a;
      }, r.prototype.match_alphabet_ = function (t) {
        for (var r = {}, e = 0; e < t.length; e++) r[t.charAt(e)] = 0;
        for (e = 0; e < t.length; e++) r[t.charAt(e)] |= 1 << t.length - e - 1;
        return r;
      }, r.prototype.patch_addContext_ = function (t, e) {
        if (0 != e.length) {
          if (null === t.start2) throw Error("patch not initialized");
          for (var n = e.substring(t.start2, t.start2 + t.length1), s = 0; e.indexOf(n) != e.lastIndexOf(n) && n.length < this.Match_MaxBits - this.Patch_Margin - this.Patch_Margin;) s += this.Patch_Margin, n = e.substring(t.start2 - s, t.start2 + t.length1 + s);
          s += this.Patch_Margin;
          var i = e.substring(t.start2 - s, t.start2);
          i && t.diffs.unshift(new r.Diff(0, i));
          var o = e.substring(t.start2 + t.length1, t.start2 + t.length1 + s);
          o && t.diffs.push(new r.Diff(0, o)), t.start1 -= i.length, t.start2 -= i.length, t.length1 += i.length + o.length, t.length2 += i.length + o.length;
        }
      }, r.prototype.patch_make = function (t, n, s) {
        var i, o;
        if ("string" == typeof t && "string" == typeof n && void 0 === s) i = t, (o = this.diff_main(i, n, !0)).length > 2 && (this.diff_cleanupSemantic(o), this.diff_cleanupEfficiency(o));else if (t && "object" == typeof t && void 0 === n && void 0 === s) o = t, i = this.diff_text1(o);else if ("string" == typeof t && n && "object" == typeof n && void 0 === s) i = t, o = n;else {
          if ("string" != typeof t || "string" != typeof n || !s || "object" != typeof s) throw new Error("Unknown call format to patch_make.");
          i = t, o = s;
        }
        if (0 === o.length) return [];
        for (var a = [], u = new r.patch_obj(), c = 0, l = 0, m = 0, d = i, f = i, p = 0; p < o.length; p++) {
          var h = o[p][0],
            g = o[p][1];
          switch (c || 0 === h || (u.start1 = l, u.start2 = m), h) {
            case 1:
              u.diffs[c++] = o[p], u.length2 += g.length, f = f.substring(0, m) + g + f.substring(m);
              break;
            case e:
              u.length1 += g.length, u.diffs[c++] = o[p], f = f.substring(0, m) + f.substring(m + g.length);
              break;
            case 0:
              g.length <= 2 * this.Patch_Margin && c && o.length != p + 1 ? (u.diffs[c++] = o[p], u.length1 += g.length, u.length2 += g.length) : g.length >= 2 * this.Patch_Margin && c && (this.patch_addContext_(u, d), a.push(u), u = new r.patch_obj(), c = 0, d = f, l = m);
          }
          1 !== h && (l += g.length), h !== e && (m += g.length);
        }
        return c && (this.patch_addContext_(u, d), a.push(u)), a;
      }, r.prototype.patch_deepCopy = function (t) {
        for (var e = [], n = 0; n < t.length; n++) {
          var s = t[n],
            i = new r.patch_obj();
          i.diffs = [];
          for (var o = 0; o < s.diffs.length; o++) i.diffs[o] = new r.Diff(s.diffs[o][0], s.diffs[o][1]);
          i.start1 = s.start1, i.start2 = s.start2, i.length1 = s.length1, i.length2 = s.length2, e[n] = i;
        }
        return e;
      }, r.prototype.patch_apply = function (t, r) {
        if (0 == t.length) return [r, []];
        t = this.patch_deepCopy(t);
        var n = this.patch_addPadding(t);
        r = n + r + n, this.patch_splitMax(t);
        for (var s = 0, i = [], o = 0; o < t.length; o++) {
          var a,
            u,
            c = t[o].start2 + s,
            l = this.diff_text1(t[o].diffs),
            m = -1;
          if (l.length > this.Match_MaxBits ? -1 != (a = this.match_main(r, l.substring(0, this.Match_MaxBits), c)) && (-1 == (m = this.match_main(r, l.substring(l.length - this.Match_MaxBits), c + l.length - this.Match_MaxBits)) || a >= m) && (a = -1) : a = this.match_main(r, l, c), -1 == a) i[o] = !1, s -= t[o].length2 - t[o].length1;else if (i[o] = !0, s = a - c, l == (u = -1 == m ? r.substring(a, a + l.length) : r.substring(a, m + this.Match_MaxBits))) r = r.substring(0, a) + this.diff_text2(t[o].diffs) + r.substring(a + l.length);else {
            var d = this.diff_main(l, u, !1);
            if (l.length > this.Match_MaxBits && this.diff_levenshtein(d) / l.length > this.Patch_DeleteThreshold) i[o] = !1;else {
              this.diff_cleanupSemanticLossless(d);
              for (var f, p = 0, h = 0; h < t[o].diffs.length; h++) {
                var g = t[o].diffs[h];
                0 !== g[0] && (f = this.diff_xIndex(d, p)), 1 === g[0] ? r = r.substring(0, a + f) + g[1] + r.substring(a + f) : g[0] === e && (r = r.substring(0, a + f) + r.substring(a + this.diff_xIndex(d, p + g[1].length))), g[0] !== e && (p += g[1].length);
              }
            }
          }
        }
        return [r = r.substring(n.length, r.length - n.length), i];
      }, r.prototype.patch_addPadding = function (t) {
        for (var e = this.Patch_Margin, n = "", s = 1; s <= e; s++) n += String.fromCharCode(s);
        for (s = 0; s < t.length; s++) t[s].start1 += e, t[s].start2 += e;
        var i = t[0],
          o = i.diffs;
        if (0 == o.length || 0 != o[0][0]) o.unshift(new r.Diff(0, n)), i.start1 -= e, i.start2 -= e, i.length1 += e, i.length2 += e;else if (e > o[0][1].length) {
          var a = e - o[0][1].length;
          o[0][1] = n.substring(o[0][1].length) + o[0][1], i.start1 -= a, i.start2 -= a, i.length1 += a, i.length2 += a;
        }
        if (0 == (o = (i = t[t.length - 1]).diffs).length || 0 != o[o.length - 1][0]) o.push(new r.Diff(0, n)), i.length1 += e, i.length2 += e;else if (e > o[o.length - 1][1].length) {
          a = e - o[o.length - 1][1].length;
          o[o.length - 1][1] += n.substring(0, a), i.length1 += a, i.length2 += a;
        }
        return n;
      }, r.prototype.patch_splitMax = function (t) {
        for (var n = this.Match_MaxBits, s = 0; s < t.length; s++) if (!(t[s].length1 <= n)) {
          var i = t[s];
          t.splice(s--, 1);
          for (var o = i.start1, a = i.start2, u = ""; 0 !== i.diffs.length;) {
            var c = new r.patch_obj(),
              l = !0;
            for (c.start1 = o - u.length, c.start2 = a - u.length, "" !== u && (c.length1 = c.length2 = u.length, c.diffs.push(new r.Diff(0, u))); 0 !== i.diffs.length && c.length1 < n - this.Patch_Margin;) {
              var m = i.diffs[0][0],
                d = i.diffs[0][1];
              1 === m ? (c.length2 += d.length, a += d.length, c.diffs.push(i.diffs.shift()), l = !1) : m === e && 1 == c.diffs.length && 0 == c.diffs[0][0] && d.length > 2 * n ? (c.length1 += d.length, o += d.length, l = !1, c.diffs.push(new r.Diff(m, d)), i.diffs.shift()) : (d = d.substring(0, n - c.length1 - this.Patch_Margin), c.length1 += d.length, o += d.length, 0 === m ? (c.length2 += d.length, a += d.length) : l = !1, c.diffs.push(new r.Diff(m, d)), d == i.diffs[0][1] ? i.diffs.shift() : i.diffs[0][1] = i.diffs[0][1].substring(d.length));
            }
            u = (u = this.diff_text2(c.diffs)).substring(u.length - this.Patch_Margin);
            var f = this.diff_text1(i.diffs).substring(0, this.Patch_Margin);
            "" !== f && (c.length1 += f.length, c.length2 += f.length, 0 !== c.diffs.length && 0 === c.diffs[c.diffs.length - 1][0] ? c.diffs[c.diffs.length - 1][1] += f : c.diffs.push(new r.Diff(0, f))), l || t.splice(++s, 0, c);
          }
        }
      }, r.prototype.patch_toText = function (t) {
        for (var r = [], e = 0; e < t.length; e++) r[e] = t[e];
        return r.join("");
      }, r.prototype.patch_fromText = function (t) {
        var n = [];
        if (!t) return n;
        for (var s = t.split("\n"), i = 0, o = /^@@ -(\d+),?(\d*) \+(\d+),?(\d*) @@$/; i < s.length;) {
          var a = s[i].match(o);
          if (!a) throw new Error("Invalid patch string: " + s[i]);
          var u = new r.patch_obj();
          for (n.push(u), u.start1 = parseInt(a[1], 10), "" === a[2] ? (u.start1--, u.length1 = 1) : "0" == a[2] ? u.length1 = 0 : (u.start1--, u.length1 = parseInt(a[2], 10)), u.start2 = parseInt(a[3], 10), "" === a[4] ? (u.start2--, u.length2 = 1) : "0" == a[4] ? u.length2 = 0 : (u.start2--, u.length2 = parseInt(a[4], 10)), i++; i < s.length;) {
            var c = s[i].charAt(0);
            try {
              var l = decodeURI(s[i].substring(1));
            } catch (t) {
              throw new Error("Illegal escape in patch_fromText: " + l);
            }
            if ("-" == c) u.diffs.push(new r.Diff(e, l));else if ("+" == c) u.diffs.push(new r.Diff(1, l));else if (" " == c) u.diffs.push(new r.Diff(0, l));else {
              if ("@" == c) break;
              if ("" !== c) throw new Error('Invalid patch mode "' + c + '" in: ' + l);
            }
            i++;
          }
        }
        return n;
      }, (r.patch_obj = function () {
        this.diffs = [], this.start1 = null, this.start2 = null, this.length1 = 0, this.length2 = 0;
      }).prototype.toString = function () {
        for (var t, r = ["@@ -" + (0 === this.length1 ? this.start1 + ",0" : 1 == this.length1 ? this.start1 + 1 : this.start1 + 1 + "," + this.length1) + " +" + (0 === this.length2 ? this.start2 + ",0" : 1 == this.length2 ? this.start2 + 1 : this.start2 + 1 + "," + this.length2) + " @@\n"], n = 0; n < this.diffs.length; n++) {
          switch (this.diffs[n][0]) {
            case 1:
              t = "+";
              break;
            case e:
              t = "-";
              break;
            case 0:
              t = " ";
          }
          r[n + 1] = t + encodeURI(this.diffs[n][1]) + "\n";
        }
        return r.join("").replace(/%20/g, " ");
      }, t.exports = r, t.exports.diff_match_patch = r, t.exports.DIFF_DELETE = e, t.exports.DIFF_INSERT = 1, t.exports.DIFF_EQUAL = 0;
    },
    1607(t, r, e) {
      "use strict";

      var n = this && this.__awaiter || function (t, r, e, n) {
          return new (e || (e = Promise))((function (s, i) {
            function o(t) {
              try {
                u(n.next(t));
              } catch (t) {
                i(t);
              }
            }
            function a(t) {
              try {
                u(n.throw(t));
              } catch (t) {
                i(t);
              }
            }
            function u(t) {
              var r;
              t.done ? s(t.value) : (r = t.value, r instanceof e ? r : new e((function (t) {
                t(r);
              }))).then(o, a);
            }
            u((n = n.apply(t, r || [])).next());
          }));
        },
        s = this && this.__generator || function (t, r) {
          var e,
            n,
            s,
            i,
            o = {
              label: 0,
              sent: function () {
                if (1 & s[0]) throw s[1];
                return s[1];
              },
              trys: [],
              ops: []
            };
          return i = {
            next: a(0),
            throw: a(1),
            return: a(2)
          }, "function" == typeof Symbol && (i[Symbol.iterator] = function () {
            return this;
          }), i;
          function a(i) {
            return function (a) {
              return function (i) {
                if (e) throw new TypeError("Generator is already executing.");
                for (; o;) try {
                  if (e = 1, n && (s = 2 & i[0] ? n.return : i[0] ? n.throw || ((s = n.return) && s.call(n), 0) : n.next) && !(s = s.call(n, i[1])).done) return s;
                  switch (n = 0, s && (i = [2 & i[0], s.value]), i[0]) {
                    case 0:
                    case 1:
                      s = i;
                      break;
                    case 4:
                      return o.label++, {
                        value: i[1],
                        done: !1
                      };
                    case 5:
                      o.label++, n = i[1], i = [0];
                      continue;
                    case 7:
                      i = o.ops.pop(), o.trys.pop();
                      continue;
                    default:
                      if (!(s = o.trys, (s = s.length > 0 && s[s.length - 1]) || 6 !== i[0] && 2 !== i[0])) {
                        o = 0;
                        continue;
                      }
                      if (3 === i[0] && (!s || i[1] > s[0] && i[1] < s[3])) {
                        o.label = i[1];
                        break;
                      }
                      if (6 === i[0] && o.label < s[1]) {
                        o.label = s[1], s = i;
                        break;
                      }
                      if (s && o.label < s[2]) {
                        o.label = s[2], o.ops.push(i);
                        break;
                      }
                      s[2] && o.ops.pop(), o.trys.pop();
                      continue;
                  }
                  i = r.call(t, o);
                } catch (t) {
                  i = [6, t], n = 0;
                } finally {
                  e = s = 0;
                }
                if (5 & i[0]) throw i[1];
                return {
                  value: i[0] ? i[1] : void 0,
                  done: !0
                };
              }([i, a]);
            };
          }
        };
      Object.defineProperty(r, "__esModule", {
        value: !0
      });
      var i = e(9569),
        o = e(6796);
      r.backOff = function (t, r) {
        return void 0 === r && (r = {}), n(this, void 0, void 0, (function () {
          var e;
          return s(this, (function (n) {
            switch (n.label) {
              case 0:
                return e = i.getSanitizedOptions(r), [4, new a(t, e).execute()];
              case 1:
                return [2, n.sent()];
            }
          }));
        }));
      };
      var a = function () {
        function t(t, r) {
          this.request = t, this.options = r, this.attemptNumber = 0;
        }
        return t.prototype.execute = function () {
          return n(this, void 0, void 0, (function () {
            var t;
            return s(this, (function (r) {
              switch (r.label) {
                case 0:
                  if (this.attemptLimitReached) return [3, 7];
                  r.label = 1;
                case 1:
                  return r.trys.push([1, 4,, 6]), [4, this.applyDelay()];
                case 2:
                  return r.sent(), [4, this.request()];
                case 3:
                  return [2, r.sent()];
                case 4:
                  return t = r.sent(), this.attemptNumber++, [4, this.options.retry(t, this.attemptNumber)];
                case 5:
                  if (!r.sent() || this.attemptLimitReached) throw t;
                  return [3, 6];
                case 6:
                  return [3, 0];
                case 7:
                  throw new Error("Something went wrong.");
              }
            }));
          }));
        }, Object.defineProperty(t.prototype, "attemptLimitReached", {
          get: function () {
            return this.attemptNumber >= this.options.numOfAttempts;
          },
          enumerable: !0,
          configurable: !0
        }), t.prototype.applyDelay = function () {
          return n(this, void 0, void 0, (function () {
            return s(this, (function (t) {
              switch (t.label) {
                case 0:
                  return [4, o.DelayFactory(this.options, this.attemptNumber).apply()];
                case 1:
                  return t.sent(), [2];
              }
            }));
          }));
        }, t;
      }();
    },
    7985(t, r, e) {
      "use strict";

      var n,
        s = this && this.__extends || (n = function (t, r) {
          return n = Object.setPrototypeOf || {
            __proto__: []
          } instanceof Array && function (t, r) {
            t.__proto__ = r;
          } || function (t, r) {
            for (var e in r) r.hasOwnProperty(e) && (t[e] = r[e]);
          }, n(t, r);
        }, function (t, r) {
          function e() {
            this.constructor = t;
          }
          n(t, r), t.prototype = null === r ? Object.create(r) : (e.prototype = r.prototype, new e());
        });
      Object.defineProperty(r, "__esModule", {
        value: !0
      });
      var i = function (t) {
        function r() {
          return null !== t && t.apply(this, arguments) || this;
        }
        return s(r, t), r;
      }(e(3201).Delay);
      r.AlwaysDelay = i;
    },
    3201(t, r, e) {
      "use strict";

      Object.defineProperty(r, "__esModule", {
        value: !0
      });
      var n = e(1742),
        s = function () {
          function t(t) {
            this.options = t, this.attempt = 0;
          }
          return t.prototype.apply = function () {
            var t = this;
            return new Promise((function (r) {
              return setTimeout(r, t.jitteredDelay);
            }));
          }, t.prototype.setAttemptNumber = function (t) {
            this.attempt = t;
          }, Object.defineProperty(t.prototype, "jitteredDelay", {
            get: function () {
              return n.JitterFactory(this.options)(this.delay);
            },
            enumerable: !0,
            configurable: !0
          }), Object.defineProperty(t.prototype, "delay", {
            get: function () {
              var t = this.options.startingDelay,
                r = this.options.timeMultiple,
                e = this.numOfDelayedAttempts,
                n = t * Math.pow(r, e);
              return Math.min(n, this.options.maxDelay);
            },
            enumerable: !0,
            configurable: !0
          }), Object.defineProperty(t.prototype, "numOfDelayedAttempts", {
            get: function () {
              return this.attempt;
            },
            enumerable: !0,
            configurable: !0
          }), t;
        }();
      r.Delay = s;
    }