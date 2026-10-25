45032(e, t, r) {
      "use strict";

      var n = r(30129).Buffer;
      t._dbcs = c;
      for (var o = -1, s = -10, i = -1e3, a = new Array(256), l = 0; l < 256; l++) a[l] = o;
      function c(e, t) {
        if (this.encodingName = e.encodingName, !e) throw new Error("DBCS codec is called without the data.");
        if (!e.table) throw new Error("Encoding '" + this.encodingName + "' has no data.");
        var r = e.table();
        this.decodeTables = [], this.decodeTables[0] = a.slice(0), this.decodeTableSeq = [];
        for (var n = 0; n < r.length; n++) this._addDecodeChunk(r[n]);
        if ("function" == typeof e.gb18030) {
          this.gb18030 = e.gb18030();
          var s = this.decodeTables.length;
          this.decodeTables.push(a.slice(0));
          var l = this.decodeTables.length;
          this.decodeTables.push(a.slice(0));
          var c = this.decodeTables[0];
          for (n = 129; n <= 254; n++) for (var u = this.decodeTables[i - c[n]], d = 48; d <= 57; d++) {
            if (u[d] === o) u[d] = i - s;else if (u[d] > i) throw new Error("gb18030 decode tables conflict at byte 2");
            for (var p = this.decodeTables[i - u[d]], h = 129; h <= 254; h++) {
              if (p[h] === o) p[h] = i - l;else {
                if (p[h] === i - l) continue;
                if (p[h] > i) throw new Error("gb18030 decode tables conflict at byte 3");
              }
              for (var m = this.decodeTables[i - p[h]], f = 48; f <= 57; f++) m[f] === o && (m[f] = -2);
            }
          }
        }
        this.defaultCharUnicode = t.defaultCharUnicode, this.encodeTable = [], this.encodeTableSeq = [];
        var g = {};
        if (e.encodeSkipVals) for (n = 0; n < e.encodeSkipVals.length; n++) {
          var y = e.encodeSkipVals[n];
          if ("number" == typeof y) g[y] = !0;else for (d = y.from; d <= y.to; d++) g[d] = !0;
        }
        if (this._fillEncodeTable(0, 0, g), e.encodeAdd) for (var v in e.encodeAdd) Object.prototype.hasOwnProperty.call(e.encodeAdd, v) && this._setEncodeChar(v.charCodeAt(0), e.encodeAdd[v]);
        this.defCharSB = this.encodeTable[0][t.defaultCharSingleByte.charCodeAt(0)], this.defCharSB === o && (this.defCharSB = this.encodeTable[0]["?"]), this.defCharSB === o && (this.defCharSB = "?".charCodeAt(0));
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
          var o = r + (n - r + 1 >> 1);
          e[o] <= t ? r = o : n = o;
        }
        return r;
      }
      c.prototype.encoder = u, c.prototype.decoder = d, c.prototype._getDecodeTrieNode = function (e) {
        for (var t = []; e > 0; e >>>= 8) t.push(255 & e);
        0 == t.length && t.push(0);
        for (var r = this.decodeTables[0], n = t.length - 1; n > 0; n--) {
          var s = r[t[n]];
          if (s == o) r[t[n]] = i - this.decodeTables.length, this.decodeTables.push(r = a.slice(0));else {
            if (!(s <= i)) throw new Error("Overwrite byte in " + this.encodingName + ", addr: " + e.toString(16));
            r = this.decodeTables[i - s];
          }
        }
        return r;
      }, c.prototype._addDecodeChunk = function (e) {
        var t = parseInt(e[0], 16),
          r = this._getDecodeTrieNode(t);
        t &= 255;
        for (var n = 1; n < e.length; n++) {
          var o = e[n];
          if ("string" == typeof o) for (var i = 0; i < o.length;) {
            var a = o.charCodeAt(i++);
            if (a >= 55296 && a < 56320) {
              var l = o.charCodeAt(i++);
              if (!(l >= 56320 && l < 57344)) throw new Error("Incorrect surrogate pair in " + this.encodingName + " at chunk " + e[0]);
              r[t++] = 65536 + 1024 * (a - 55296) + (l - 56320);
            } else if (a > 4080 && a <= 4095) {
              for (var c = 4095 - a + 2, u = [], d = 0; d < c; d++) u.push(o.charCodeAt(i++));
              r[t++] = s - this.decodeTableSeq.length, this.decodeTableSeq.push(u);
            } else r[t++] = a;
          } else {
            if ("number" != typeof o) throw new Error("Incorrect type '" + typeof o + "' given in " + this.encodingName + " at chunk " + e[0]);
            var p = r[t - 1] + 1;
            for (i = 0; i < o; i++) r[t++] = p++;
          }
        }
        if (t > 255) throw new Error("Incorrect chunk in " + this.encodingName + " at addr " + e[0] + ": too long" + t);
      }, c.prototype._getEncodeBucket = function (e) {
        var t = e >> 8;
        return void 0 === this.encodeTable[t] && (this.encodeTable[t] = a.slice(0)), this.encodeTable[t];
      }, c.prototype._setEncodeChar = function (e, t) {
        var r = this._getEncodeBucket(e),
          n = 255 & e;
        r[n] <= s ? this.encodeTableSeq[s - r[n]][-1] = t : r[n] == o && (r[n] = t);
      }, c.prototype._setEncodeSequence = function (e, t) {
        var r,
          n = e[0],
          i = this._getEncodeBucket(n),
          a = 255 & n;
        i[a] <= s ? r = this.encodeTableSeq[s - i[a]] : (r = {}, i[a] !== o && (r[-1] = i[a]), i[a] = s - this.encodeTableSeq.length, this.encodeTableSeq.push(r));
        for (var l = 1; l < e.length - 1; l++) {
          var c = r[n];
          "object" == typeof c ? r = c : (r = r[n] = {}, void 0 !== c && (r[-1] = c));
        }
        r[n = e[e.length - 1]] = t;
      }, c.prototype._fillEncodeTable = function (e, t, r) {
        for (var n = this.decodeTables[e], o = !1, a = {}, l = 0; l < 256; l++) {
          var c = n[l],
            u = t + l;
          if (!r[u]) if (c >= 0) this._setEncodeChar(c, u), o = !0;else if (c <= i) {
            var d = i - c;
            if (!a[d]) {
              var p = u << 8 >>> 0;
              this._fillEncodeTable(d, p, r) ? o = !0 : a[d] = !0;
            }
          } else c <= s && (this._setEncodeSequence(this.decodeTableSeq[s - c], u), o = !0);
        }
        return o;
      }, u.prototype.write = function (e) {
        for (var t = n.alloc(e.length * (this.gb18030 ? 4 : 3)), r = this.leadSurrogate, i = this.seqObj, a = -1, l = 0, c = 0;;) {
          if (-1 === a) {
            if (l == e.length) break;
            var u = e.charCodeAt(l++);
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
              r = u, u = o;
            } else -1 !== r ? (u = 65536 + 1024 * (r - 55296) + (u - 56320), r = -1) : u = o;
          } else -1 !== r && (a = u, u = o, r = -1);
          var d = o;
          if (void 0 !== i && u != o) {
            var h = i[u];
            if ("object" == typeof h) {
              i = h;
              continue;
            }
            "number" == typeof h ? d = h : null == h && void 0 !== (h = i[-1]) && (d = h, a = u), i = void 0;
          } else if (u >= 0) {
            var m = this.encodeTable[u >> 8];
            if (void 0 !== m && (d = m[255 & u]), d <= s) {
              i = this.encodeTableSeq[s - d];
              continue;
            }
            if (d == o && this.gb18030) {
              var f = p(this.gb18030.uChars, u);
              if (-1 != f) {
                d = this.gb18030.gbChars[f] + (u - this.gb18030.uChars[f]);
                t[c++] = 129 + Math.floor(d / 12600), d %= 12600, t[c++] = 48 + Math.floor(d / 1260), d %= 1260, t[c++] = 129 + Math.floor(d / 10), d %= 10, t[c++] = 48 + d;
                continue;
              }
            }
          }
          d === o && (d = this.defaultCharSingleByte), d < 256 ? t[c++] = d : d < 65536 ? (t[c++] = d >> 8, t[c++] = 255 & d) : d < 16777216 ? (t[c++] = d >> 16, t[c++] = d >> 8 & 255, t[c++] = 255 & d) : (t[c++] = d >>> 24, t[c++] = d >>> 16 & 255, t[c++] = d >>> 8 & 255, t[c++] = 255 & d);
        }
        return this.seqObj = i, this.leadSurrogate = r, t.slice(0, c);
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
        for (var t = n.alloc(2 * e.length), r = this.nodeIdx, a = this.prevBytes, l = this.prevBytes.length, c = -this.prevBytes.length, u = 0, d = 0; u < e.length; u++) {
          var h,
            m = u >= 0 ? e[u] : a[u + l];
          if ((h = this.decodeTables[r][m]) >= 0) ;else if (h === o) h = this.defaultCharUnicode.charCodeAt(0), u = c;else if (-2 === h) {
            if (u >= 3) var f = 12600 * (e[u - 3] - 129) + 1260 * (e[u - 2] - 48) + 10 * (e[u - 1] - 129) + (m - 48);else f = 12600 * (a[u - 3 + l] - 129) + 1260 * ((u - 2 >= 0 ? e[u - 2] : a[u - 2 + l]) - 48) + 10 * ((u - 1 >= 0 ? e[u - 1] : a[u - 1 + l]) - 129) + (m - 48);
            var g = p(this.gb18030.gbChars, f);
            h = this.gb18030.uChars[g] + f - this.gb18030.gbChars[g];
          } else {
            if (h <= i) {
              r = i - h;
              continue;
            }
            if (!(h <= s)) throw new Error("iconv-lite internal error: invalid decoding table value " + h + " at " + r + "/" + m);
            for (var y = this.decodeTableSeq[s - h], v = 0; v < y.length - 1; v++) h = y[v], t[d++] = 255 & h, t[d++] = h >> 8;
            h = y[y.length - 1];
          }
          if (h >= 65536) {
            var w = 55296 | (h -= 65536) >> 10;
            t[d++] = 255 & w, t[d++] = w >> 8, h = 56320 | 1023 & h;
          }
          t[d++] = 255 & h, t[d++] = h >> 8, r = 0, c = u + 1;
        }
        return this.nodeIdx = r, this.prevBytes = c >= 0 ? Array.prototype.slice.call(e, c) : a.slice(c + l).concat(Array.prototype.slice.call(e)), t.slice(0, d).toString("ucs2");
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

      for (var n = r(53710), o = [r(99662), r(59939), r(89741), r(8053), r(6459), r(24501), r(15437), r(45032), r(26712)], s = 0; s < o.length; s++) {
        n(t, o[s]);
      }
    },
    99662(e, t, r) {
      "use strict";

      var n = r(30129).Buffer;
      function o(e, t) {
        this.enc = e.encodingName, this.bomAware = e.bomAware, "base64" === this.enc ? this.encoder = l : "utf8" === this.enc ? this.encoder = d : "cesu8" === this.enc && (this.enc = "utf8", this.encoder = c, "💩" !== n.from("eda0bdedb2a9", "hex").toString() && (this.decoder = u, this.defaultCharUnicode = t.defaultCharUnicode));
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
        _internal: o
      }, o.prototype.encoder = a, o.prototype.decoder = i;
      var s = r(13193).StringDecoder;
      function i(e, t) {
        this.decoder = new s(t.enc);
      }
      function a(e, t) {
        this.enc = t.enc;
      }
      function l(e, t) {
        this.prevStr = "";
      }
      function c(e, t) {}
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
      }, a.prototype.end = function () {}, l.prototype.write = function (e) {
        var t = (e = this.prevStr + e).length - e.length % 4;
        return this.prevStr = e.slice(t), e = e.slice(0, t), n.from(e, "base64");
      }, l.prototype.end = function () {
        return n.from(this.prevStr, "base64");
      }, c.prototype.write = function (e) {
        for (var t = n.alloc(3 * e.length), r = 0, o = 0; o < e.length; o++) {
          var s = e.charCodeAt(o);
          s < 128 ? t[r++] = s : s < 2048 ? (t[r++] = 192 + (s >>> 6), t[r++] = 128 + (63 & s)) : (t[r++] = 224 + (s >>> 12), t[r++] = 128 + (s >>> 6 & 63), t[r++] = 128 + (63 & s));
        }
        return t.slice(0, r);
      }, c.prototype.end = function () {}, u.prototype.write = function (e) {
        for (var t = this.acc, r = this.contBytes, n = this.accBytes, o = "", s = 0; s < e.length; s++) {
          var i = e[s];
          128 != (192 & i) ? (r > 0 && (o += this.defaultCharUnicode, r = 0), i < 128 ? o += String.fromCharCode(i) : i < 224 ? (t = 31 & i, r = 1, n = 1) : i < 240 ? (t = 15 & i, r = 2, n = 1) : o += this.defaultCharUnicode) : r > 0 ? (t = t << 6 | 63 & i, n++, 0 === --r && (o += 2 === n && t < 128 && t > 0 || 3 === n && t < 2048 ? this.defaultCharUnicode : String.fromCharCode(t))) : o += this.defaultCharUnicode;
        }
        return this.acc = t, this.contBytes = r, this.accBytes = n, o;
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
      function o(e, t) {
        if (!e) throw new Error("SBCS codec is called without the data.");
        if (!e.chars || 128 !== e.chars.length && 256 !== e.chars.length) throw new Error("Encoding '" + e.type + "' has incorrect 'chars' (must be of len 128 or 256)");
        if (128 === e.chars.length) {
          for (var r = "", o = 0; o < 128; o++) r += String.fromCharCode(o);
          e.chars = r + e.chars;
        }
        this.decodeBuf = n.from(e.chars, "ucs2");
        var s = n.alloc(65536, t.defaultCharSingleByte.charCodeAt(0));
        for (o = 0; o < e.chars.length; o++) s[e.chars.charCodeAt(o)] = o;
        this.encodeBuf = s;
      }
      function s(e, t) {
        this.encodeBuf = t.encodeBuf;
      }
      function i(e, t) {
        this.decodeBuf = t.decodeBuf;
      }
      t._sbcs = o, o.prototype.encoder = s, o.prototype.decoder = i, s.prototype.write = function (e) {
        for (var t = n.alloc(e.length), r = 0; r < e.length; r++) t[r] = this.encodeBuf[e.charCodeAt(r)];
        return t;
      }, s.prototype.end = function () {}, i.prototype.write = function (e) {
        for (var t = this.decodeBuf, r = n.alloc(2 * e.length), o = 0, s = 0, i = 0; i < e.length; i++) o = 2 * e[i], r[s = 2 * i] = t[o], r[s + 1] = t[o + 1];
        return r.toString("ucs2");
      }, i.prototype.end = function () {};
    }