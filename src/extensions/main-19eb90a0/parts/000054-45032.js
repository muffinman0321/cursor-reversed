45032(e, t, r) {
      "use strict";

      var n = r(30129).Buffer;
      t._dbcs = l;
      for (var s = -1, o = -10, i = -1e3, a = new Array(256), c = 0; c < 256; c++) a[c] = s;
      function l(e, t) {
        if (this.encodingName = e.encodingName, !e) throw new Error("DBCS codec is called without the data.");
        if (!e.table) throw new Error("Encoding '" + this.encodingName + "' has no data.");
        var r = e.table();
        this.decodeTables = [], this.decodeTables[0] = a.slice(0), this.decodeTableSeq = [];
        for (var n = 0; n < r.length; n++) this._addDecodeChunk(r[n]);
        if ("function" == typeof e.gb18030) {
          this.gb18030 = e.gb18030();
          var o = this.decodeTables.length;
          this.decodeTables.push(a.slice(0));
          var c = this.decodeTables.length;
          this.decodeTables.push(a.slice(0));
          var l = this.decodeTables[0];
          for (n = 129; n <= 254; n++) for (var u = this.decodeTables[i - l[n]], d = 48; d <= 57; d++) {
            if (u[d] === s) u[d] = i - o;else if (u[d] > i) throw new Error("gb18030 decode tables conflict at byte 2");
            for (var p = this.decodeTables[i - u[d]], m = 129; m <= 254; m++) {
              if (p[m] === s) p[m] = i - c;else {
                if (p[m] === i - c) continue;
                if (p[m] > i) throw new Error("gb18030 decode tables conflict at byte 3");
              }
              for (var h = this.decodeTables[i - p[m]], f = 48; f <= 57; f++) h[f] === s && (h[f] = -2);
            }
          }
        }
        this.defaultCharUnicode = t.defaultCharUnicode, this.encodeTable = [], this.encodeTableSeq = [];
        var g = {};
        if (e.encodeSkipVals) for (n = 0; n < e.encodeSkipVals.length; n++) {
          var y = e.encodeSkipVals[n];
          if ("number" == typeof y) g[y] = !0;else for (d = y.from; d <= y.to; d++) g[d] = !0;
        }
        if (this._fillEncodeTable(0, 0, g), e.encodeAdd) for (var w in e.encodeAdd) Object.prototype.hasOwnProperty.call(e.encodeAdd, w) && this._setEncodeChar(w.charCodeAt(0), e.encodeAdd[w]);
        this.defCharSB = this.encodeTable[0][t.defaultCharSingleByte.charCodeAt(0)], this.defCharSB === s && (this.defCharSB = this.encodeTable[0]["?"]), this.defCharSB === s && (this.defCharSB = "?".charCodeAt(0));
      }
      function u(e, t) {
        this.leadSurrogate = -1, this.seqObj = void 0, this.encodeTable = t.encodeTable, this.encodeTableSeq = t.encodeTableSeq, this.defaultCharSingleByte = t.defCharSB, this.gb18030 = t.gb18030;
      }
      function d(e, t) {
        this.nodeIdx = 0, this.prevBytes = [], this.decodeTables = t.decodeTables, this.decodeTableSeq = t.decodeTableSeq, this.defaultCharUnicode = t.defaultCharUnicode, this.gb18030 = t.gb18030;
      }
      function p(e, t) {
        if (e[0] > t) return -1;
        for (var r = 0, n = e.length; r < n - 1;) {
          var s = r + (n - r + 1 >> 1);
          e[s] <= t ? r = s : n = s;
        }
        return r;
      }
      l.prototype.encoder = u, l.prototype.decoder = d, l.prototype._getDecodeTrieNode = function (e) {
        for (var t = []; e > 0; e >>>= 8) t.push(255 & e);
        0 == t.length && t.push(0);
        for (var r = this.decodeTables[0], n = t.length - 1; n > 0; n--) {
          var o = r[t[n]];
          if (o == s) r[t[n]] = i - this.decodeTables.length, this.decodeTables.push(r = a.slice(0));else {
            if (!(o <= i)) throw new Error("Overwrite byte in " + this.encodingName + ", addr: " + e.toString(16));
            r = this.decodeTables[i - o];
          }
        }
        return r;
      }, l.prototype._addDecodeChunk = function (e) {
        var t = parseInt(e[0], 16),
          r = this._getDecodeTrieNode(t);
        t &= 255;
        for (var n = 1; n < e.length; n++) {
          var s = e[n];
          if ("string" == typeof s) for (var i = 0; i < s.length;) {
            var a = s.charCodeAt(i++);
            if (a >= 55296 && a < 56320) {
              var c = s.charCodeAt(i++);
              if (!(c >= 56320 && c < 57344)) throw new Error("Incorrect surrogate pair in " + this.encodingName + " at chunk " + e[0]);
              r[t++] = 65536 + 1024 * (a - 55296) + (c - 56320);
            } else if (a > 4080 && a <= 4095) {
              for (var l = 4095 - a + 2, u = [], d = 0; d < l; d++) u.push(s.charCodeAt(i++));
              r[t++] = o - this.decodeTableSeq.length, this.decodeTableSeq.push(u);
            } else r[t++] = a;
          } else {
            if ("number" != typeof s) throw new Error("Incorrect type '" + typeof s + "' given in " + this.encodingName + " at chunk " + e[0]);
            var p = r[t - 1] + 1;
            for (i = 0; i < s; i++) r[t++] = p++;
          }
        }
        if (t > 255) throw new Error("Incorrect chunk in " + this.encodingName + " at addr " + e[0] + ": too long" + t);
      }, l.prototype._getEncodeBucket = function (e) {
        var t = e >> 8;
        return void 0 === this.encodeTable[t] && (this.encodeTable[t] = a.slice(0)), this.encodeTable[t];
      }, l.prototype._setEncodeChar = function (e, t) {
        var r = this._getEncodeBucket(e),
          n = 255 & e;
        r[n] <= o ? this.encodeTableSeq[o - r[n]][-1] = t : r[n] == s && (r[n] = t);
      }, l.prototype._setEncodeSequence = function (e, t) {
        var r,
          n = e[0],
          i = this._getEncodeBucket(n),
          a = 255 & n;
        i[a] <= o ? r = this.encodeTableSeq[o - i[a]] : (r = {}, i[a] !== s && (r[-1] = i[a]), i[a] = o - this.encodeTableSeq.length, this.encodeTableSeq.push(r));
        for (var c = 1; c < e.length - 1; c++) {
          var l = r[n];
          "object" == typeof l ? r = l : (r = r[n] = {}, void 0 !== l && (r[-1] = l));
        }
        r[n = e[e.length - 1]] = t;
      }, l.prototype._fillEncodeTable = function (e, t, r) {
        for (var n = this.decodeTables[e], s = !1, a = {}, c = 0; c < 256; c++) {
          var l = n[c],
            u = t + c;
          if (!r[u]) if (l >= 0) this._setEncodeChar(l, u), s = !0;else if (l <= i) {
            var d = i - l;
            if (!a[d]) {
              var p = u << 8 >>> 0;
              this._fillEncodeTable(d, p, r) ? s = !0 : a[d] = !0;
            }
          } else l <= o && (this._setEncodeSequence(this.decodeTableSeq[o - l], u), s = !0);
        }
        return s;
      }, u.prototype.write = function (e) {
        for (var t = n.alloc(e.length * (this.gb18030 ? 4 : 3)), r = this.leadSurrogate, i = this.seqObj, a = -1, c = 0, l = 0;;) {
          if (-1 === a) {
            if (c == e.length) break;
            var u = e.charCodeAt(c++);
          } else {
            u = a;
            a = -1;
          }
          if (u >= 55296 && u < 57344) {
            if (u < 56320) {
              if (-1 === r) {
                r = u;
                continue;
              }
              r = u, u = s;
            } else -1 !== r ? (u = 65536 + 1024 * (r - 55296) + (u - 56320), r = -1) : u = s;
          } else -1 !== r && (a = u, u = s, r = -1);
          var d = s;
          if (void 0 !== i && u != s) {
            var m = i[u];
            if ("object" == typeof m) {
              i = m;
              continue;
            }
            "number" == typeof m ? d = m : null == m && void 0 !== (m = i[-1]) && (d = m, a = u), i = void 0;
          } else if (u >= 0) {
            var h = this.encodeTable[u >> 8];
            if (void 0 !== h && (d = h[255 & u]), d <= o) {
              i = this.encodeTableSeq[o - d];
              continue;
            }
            if (d == s && this.gb18030) {
              var f = p(this.gb18030.uChars, u);
              if (-1 != f) {
                d = this.gb18030.gbChars[f] + (u - this.gb18030.uChars[f]);
                t[l++] = 129 + Math.floor(d / 12600), d %= 12600, t[l++] = 48 + Math.floor(d / 1260), d %= 1260, t[l++] = 129 + Math.floor(d / 10), d %= 10, t[l++] = 48 + d;
                continue;
              }
            }
          }
          d === s && (d = this.defaultCharSingleByte), d < 256 ? t[l++] = d : d < 65536 ? (t[l++] = d >> 8, t[l++] = 255 & d) : d < 16777216 ? (t[l++] = d >> 16, t[l++] = d >> 8 & 255, t[l++] = 255 & d) : (t[l++] = d >>> 24, t[l++] = d >>> 16 & 255, t[l++] = d >>> 8 & 255, t[l++] = 255 & d);
        }
        return this.seqObj = i, this.leadSurrogate = r, t.slice(0, l);
      }, u.prototype.end = function () {
        if (-1 !== this.leadSurrogate || void 0 !== this.seqObj) {
          var e = n.alloc(10),
            t = 0;
          if (this.seqObj) {
            var r = this.seqObj[-1];
            void 0 !== r && (r < 256 ? e[t++] = r : (e[t++] = r >> 8, e[t++] = 255 & r)), this.seqObj = void 0;
          }
          return -1 !== this.leadSurrogate && (e[t++] = this.defaultCharSingleByte, this.leadSurrogate = -1), e.slice(0, t);
        }
      }, u.prototype.findIdx = p, d.prototype.write = function (e) {
        for (var t = n.alloc(2 * e.length), r = this.nodeIdx, a = this.prevBytes, c = this.prevBytes.length, l = -this.prevBytes.length, u = 0, d = 0; u < e.length; u++) {
          var m,
            h = u >= 0 ? e[u] : a[u + c];
          if ((m = this.decodeTables[r][h]) >= 0) ;else if (m === s) m = this.defaultCharUnicode.charCodeAt(0), u = l;else if (-2 === m) {
            if (u >= 3) var f = 12600 * (e[u - 3] - 129) + 1260 * (e[u - 2] - 48) + 10 * (e[u - 1] - 129) + (h - 48);else f = 12600 * (a[u - 3 + c] - 129) + 1260 * ((u - 2 >= 0 ? e[u - 2] : a[u - 2 + c]) - 48) + 10 * ((u - 1 >= 0 ? e[u - 1] : a[u - 1 + c]) - 129) + (h - 48);
            var g = p(this.gb18030.gbChars, f);
            m = this.gb18030.uChars[g] + f - this.gb18030.gbChars[g];
          } else {
            if (m <= i) {
              r = i - m;
              continue;
            }
            if (!(m <= o)) throw new Error("iconv-lite internal error: invalid decoding table value " + m + " at " + r + "/" + h);
            for (var y = this.decodeTableSeq[o - m], w = 0; w < y.length - 1; w++) m = y[w], t[d++] = 255 & m, t[d++] = m >> 8;
            m = y[y.length - 1];
          }
          if (m >= 65536) {
            var v = 55296 | (m -= 65536) >> 10;
            t[d++] = 255 & v, t[d++] = v >> 8, m = 56320 | 1023 & m;
          }
          t[d++] = 255 & m, t[d++] = m >> 8, r = 0, l = u + 1;
        }
        return this.nodeIdx = r, this.prevBytes = l >= 0 ? Array.prototype.slice.call(e, l) : a.slice(l + c).concat(Array.prototype.slice.call(e)), t.slice(0, d).toString("ucs2");
      }, d.prototype.end = function () {
        for (var e = ""; this.prevBytes.length > 0;) {
          e += this.defaultCharUnicode;
          var t = this.prevBytes.slice(1);
          this.prevBytes = [], this.nodeIdx = 0, t.length > 0 && (e += this.write(t));
        }
        return this.prevBytes = [], this.nodeIdx = 0, e;
      };
    },
    26712(e, t, r) {
      "use strict";

      e.exports = {
        shiftjis: {
          type: "_dbcs",
          table: function () {
            return r(65928);
          },
          encodeAdd: {
            "¥": 92,
            "‾": 126
          },
          encodeSkipVals: [{
            from: 60736,
            to: 63808
          }]
        },
        csshiftjis: "shiftjis",
        mskanji: "shiftjis",
        sjis: "shiftjis",
        windows31j: "shiftjis",
        ms31j: "shiftjis",
        xsjis: "shiftjis",
        windows932: "shiftjis",
        ms932: "shiftjis",
        932: "shiftjis",
        cp932: "shiftjis",
        eucjp: {
          type: "_dbcs",
          table: function () {
            return r(13971);
          },
          encodeAdd: {
            "¥": 92,
            "‾": 126
          }
        },
        gb2312: "cp936",
        gb231280: "cp936",
        gb23121980: "cp936",
        csgb2312: "cp936",
        csiso58gb231280: "cp936",
        euccn: "cp936",
        windows936: "cp936",
        ms936: "cp936",
        936: "cp936",
        cp936: {
          type: "_dbcs",
          table: function () {
            return r(71721);
          }
        },
        gbk: {
          type: "_dbcs",
          table: function () {
            return r(71721).concat(r(70015));
          }
        },
        xgbk: "gbk",
        isoir58: "gbk",
        gb18030: {
          type: "_dbcs",
          table: function () {
            return r(71721).concat(r(70015));
          },
          gb18030: function () {
            return r(96626);
          },
          encodeSkipVals: [128],
          encodeAdd: {
            "€": 41699
          }
        },
        chinese: "gb18030",
        windows949: "cp949",
        ms949: "cp949",
        949: "cp949",
        cp949: {
          type: "_dbcs",
          table: function () {
            return r(18791);
          }
        },
        cseuckr: "cp949",
        csksc56011987: "cp949",
        euckr: "cp949",
        isoir149: "cp949",
        korean: "cp949",
        ksc56011987: "cp949",
        ksc56011989: "cp949",
        ksc5601: "cp949",
        windows950: "cp950",
        ms950: "cp950",
        950: "cp950",
        cp950: {
          type: "_dbcs",
          table: function () {
            return r(9401);
          }
        },
        big5: "big5hkscs",
        big5hkscs: {
          type: "_dbcs",
          table: function () {
            return r(9401).concat(r(38320));
          },
          encodeSkipVals: [36457, 36463, 36478, 36523, 36532, 36557, 36560, 36695, 36713, 36718, 36811, 36862, 36973, 36986, 37060, 37084, 37105, 37311, 37551, 37552, 37553, 37554, 37585, 37959, 38090, 38361, 38652, 39285, 39798, 39800, 39803, 39878, 39902, 39916, 39926, 40002, 40019, 40034, 40040, 40043, 40055, 40124, 40125, 40144, 40279, 40282, 40388, 40431, 40443, 40617, 40687, 40701, 40800, 40907, 41079, 41180, 41183, 36812, 37576, 38468, 38637, 41636, 41637, 41639, 41638, 41676, 41678]
        },
        cnbig5: "big5hkscs",
        csbig5: "big5hkscs",
        xxbig5: "big5hkscs"
      };
    },
    58999(e, t, r) {
      "use strict";

      for (var n = r(53710), s = [r(99662), r(59939), r(89741), r(8053), r(6459), r(24501), r(15437), r(45032), r(26712)], o = 0; o < s.length; o++) {
        n(t, s[o]);
      }
    },
    99662(e, t, r) {
      "use strict";

      var n = r(30129).Buffer;
      function s(e, t) {
        this.enc = e.encodingName, this.bomAware = e.bomAware, "base64" === this.enc ? this.encoder = c : "utf8" === this.enc ? this.encoder = d : "cesu8" === this.enc && (this.enc = "utf8", this.encoder = l, "💩" !== n.from("eda0bdedb2a9", "hex").toString() && (this.decoder = u, this.defaultCharUnicode = t.defaultCharUnicode));
      }
      e.exports = {
        utf8: {
          type: "_internal",
          bomAware: !0
        },
        cesu8: {
          type: "_internal",
          bomAware: !0
        },
        unicode11utf8: "utf8",
        ucs2: {
          type: "_internal",
          bomAware: !0
        },
        utf16le: "ucs2",
        binary: {
          type: "_internal"
        },
        base64: {
          type: "_internal"
        },
        hex: {
          type: "_internal"
        },
        _internal: s
      }, s.prototype.encoder = a, s.prototype.decoder = i;
      var o = r(13193).StringDecoder;
      function i(e, t) {
        this.decoder = new o(t.enc);
      }
      function a(e, t) {
        this.enc = t.enc;
      }
      function c(e, t) {
        this.prevStr = "";
      }
      function l(e, t) {}
      function u(e, t) {
        this.acc = 0, this.contBytes = 0, this.accBytes = 0, this.defaultCharUnicode = t.defaultCharUnicode;
      }
      function d(e, t) {
        this.highSurrogate = "";
      }
      i.prototype.write = function (e) {
        return n.isBuffer(e) || (e = n.from(e)), this.decoder.write(e);
      }, i.prototype.end = function () {
        return this.decoder.end();
      }, a.prototype.write = function (e) {
        return n.from(e, this.enc);
      }, a.prototype.end = function () {}, c.prototype.write = function (e) {
        var t = (e = this.prevStr + e).length - e.length % 4;
        return this.prevStr = e.slice(t), e = e.slice(0, t), n.from(e, "base64");
      }, c.prototype.end = function () {
        return n.from(this.prevStr, "base64");
      }, l.prototype.write = function (e) {
        for (var t = n.alloc(3 * e.length), r = 0, s = 0; s < e.length; s++) {
          var o = e.charCodeAt(s);
          o < 128 ? t[r++] = o : o < 2048 ? (t[r++] = 192 + (o >>> 6), t[r++] = 128 + (63 & o)) : (t[r++] = 224 + (o >>> 12), t[r++] = 128 + (o >>> 6 & 63), t[r++] = 128 + (63 & o));
        }
        return t.slice(0, r);
      }, l.prototype.end = function () {}, u.prototype.write = function (e) {
        for (var t = this.acc, r = this.contBytes, n = this.accBytes, s = "", o = 0; o < e.length; o++) {
          var i = e[o];
          128 != (192 & i) ? (r > 0 && (s += this.defaultCharUnicode, r = 0), i < 128 ? s += String.fromCharCode(i) : i < 224 ? (t = 31 & i, r = 1, n = 1) : i < 240 ? (t = 15 & i, r = 2, n = 1) : s += this.defaultCharUnicode) : r > 0 ? (t = t << 6 | 63 & i, n++, 0 === --r && (s += 2 === n && t < 128 && t > 0 || 3 === n && t < 2048 ? this.defaultCharUnicode : String.fromCharCode(t))) : s += this.defaultCharUnicode;
        }
        return this.acc = t, this.contBytes = r, this.accBytes = n, s;
      }, u.prototype.end = function () {
        var e = 0;
        return this.contBytes > 0 && (e += this.defaultCharUnicode), e;
      }, d.prototype.write = function (e) {
        if (this.highSurrogate && (e = this.highSurrogate + e, this.highSurrogate = ""), e.length > 0) {
          var t = e.charCodeAt(e.length - 1);
          t >= 55296 && t < 56320 && (this.highSurrogate = e[e.length - 1], e = e.slice(0, e.length - 1));
        }
        return n.from(e, this.enc);
      }, d.prototype.end = function () {
        if (this.highSurrogate) {
          var e = this.highSurrogate;
          return this.highSurrogate = "", n.from(e, this.enc);
        }
      };
    },
    6459(e, t, r) {
      "use strict";

      var n = r(30129).Buffer;
      function s(e, t) {
        if (!e) throw new Error("SBCS codec is called without the data.");
        if (!e.chars || 128 !== e.chars.length && 256 !== e.chars.length) throw new Error("Encoding '" + e.type + "' has incorrect 'chars' (must be of len 128 or 256)");
        if (128 === e.chars.length) {
          for (var r = "", s = 0; s < 128; s++) r += String.fromCharCode(s);
          e.chars = r + e.chars;
        }
        this.decodeBuf = n.from(e.chars, "ucs2");
        var o = n.alloc(65536, t.defaultCharSingleByte.charCodeAt(0));
        for (s = 0; s < e.chars.length; s++) o[e.chars.charCodeAt(s)] = s;
        this.encodeBuf = o;
      }
      function o(e, t) {
        this.encodeBuf = t.encodeBuf;
      }
      function i(e, t) {
        this.decodeBuf = t.decodeBuf;
      }
      t._sbcs = s, s.prototype.encoder = o, s.prototype.decoder = i, o.prototype.write = function (e) {
        for (var t = n.alloc(e.length), r = 0; r < e.length; r++) t[r] = this.encodeBuf[e.charCodeAt(r)];
        return t;
      }, o.prototype.end = function () {}, i.prototype.write = function (e) {
        for (var t = this.decodeBuf, r = n.alloc(2 * e.length), s = 0, o = 0, i = 0; i < e.length; i++) s = 2 * e[i], r[o = 2 * i] = t[s], r[o + 1] = t[s + 1];
        return r.toString("ucs2");
      }, i.prototype.end = function () {};
    }