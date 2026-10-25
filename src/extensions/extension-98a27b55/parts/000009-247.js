247(e, n, a) {
      var t = a(181).Buffer,
        s = [0, 1996959894, 3993919788, 2567524794, 124634137, 1886057615, 3915621685, 2657392035, 249268274, 2044508324, 3772115230, 2547177864, 162941995, 2125561021, 3887607047, 2428444049, 498536548, 1789927666, 4089016648, 2227061214, 450548861, 1843258603, 4107580753, 2211677639, 325883990, 1684777152, 4251122042, 2321926636, 335633487, 1661365465, 4195302755, 2366115317, 997073096, 1281953886, 3579855332, 2724688242, 1006888145, 1258607687, 3524101629, 2768942443, 901097722, 1119000684, 3686517206, 2898065728, 853044451, 1172266101, 3705015759, 2882616665, 651767980, 1373503546, 3369554304, 3218104598, 565507253, 1454621731, 3485111705, 3099436303, 671266974, 1594198024, 3322730930, 2970347812, 795835527, 1483230225, 3244367275, 3060149565, 1994146192, 31158534, 2563907772, 4023717930, 1907459465, 112637215, 2680153253, 3904427059, 2013776290, 251722036, 2517215374, 3775830040, 2137656763, 141376813, 2439277719, 3865271297, 1802195444, 476864866, 2238001368, 4066508878, 1812370925, 453092731, 2181625025, 4111451223, 1706088902, 314042704, 2344532202, 4240017532, 1658658271, 366619977, 2362670323, 4224994405, 1303535960, 984961486, 2747007092, 3569037538, 1256170817, 1037604311, 2765210733, 3554079995, 1131014506, 879679996, 2909243462, 3663771856, 1141124467, 855842277, 2852801631, 3708648649, 1342533948, 654459306, 3188396048, 3373015174, 1466479909, 544179635, 3110523913, 3462522015, 1591671054, 702138776, 2966460450, 3352799412, 1504918807, 783551873, 3082640443, 3233442989, 3988292384, 2596254646, 62317068, 1957810842, 3939845945, 2647816111, 81470997, 1943803523, 3814918930, 2489596804, 225274430, 2053790376, 3826175755, 2466906013, 167816743, 2097651377, 4027552580, 2265490386, 503444072, 1762050814, 4150417245, 2154129355, 426522225, 1852507879, 4275313526, 2312317920, 282753626, 1742555852, 4189708143, 2394877945, 397917763, 1622183637, 3604390888, 2714866558, 953729732, 1340076626, 3518719985, 2797360999, 1068828381, 1219638859, 3624741850, 2936675148, 906185462, 1090812512, 3747672003, 2825379669, 829329135, 1181335161, 3412177804, 3160834842, 628085408, 1382605366, 3423369109, 3138078467, 570562233, 1426400815, 3317316542, 2998733608, 733239954, 1555261956, 3268935591, 3050360625, 752459403, 1541320221, 2607071920, 3965973030, 1969922972, 40735498, 2617837225, 3943577151, 1913087877, 83908371, 2512341634, 3803740692, 2075208622, 213261112, 2463272603, 3855990285, 2094854071, 198958881, 2262029012, 4057260610, 1759359992, 534414190, 2176718541, 4139329115, 1873836001, 414664567, 2282248934, 4279200368, 1711684554, 285281116, 2405801727, 4167216745, 1634467795, 376229701, 2685067896, 3608007406, 1308918612, 956543938, 2808555105, 3495958263, 1231636301, 1047427035, 2932959818, 3654703836, 1088359270, 936918e3, 2847714899, 3736837829, 1202900863, 817233897, 3183342108, 3401237130, 1404277552, 615818150, 3134207493, 3453421203, 1423857449, 601450431, 3009837614, 3294710456, 1567103746, 711928724, 3020668471, 3272380065, 1510334235, 755167117];
      function o(e) {
        if (t.isBuffer(e)) return e;
        var n = "function" == typeof t.alloc && "function" == typeof t.from;
        if ("number" == typeof e) return n ? t.alloc(e) : new t(e);
        if ("string" == typeof e) return n ? t.from(e) : new t(e);
        throw new Error("input must be buffer, number, or string, received " + typeof e);
      }
      function r(e, n) {
        e = o(e), t.isBuffer(n) && (n = n.readUInt32BE(0));
        for (var a = ~n, r = 0; r < e.length; r++) a = s[255 & (a ^ e[r])] ^ a >>> 8;
        return ~a;
      }
      function i() {
        return e = r.apply(null, arguments), (n = o(4)).writeInt32BE(e, 0), n;
        var e, n;
      }
      "undefined" != typeof Int32Array && (s = new Int32Array(s)), i.signed = function () {
        return r.apply(null, arguments);
      }, i.unsigned = function () {
        return r.apply(null, arguments) >>> 0;
      }, e.exports = i;
    },
    3742(e) {
      function n() {
        this.pending = 0, this.max = 1 / 0, this.listeners = [], this.waiting = [], this.error = null;
      }
      function a(e) {
        e.pending += 1;
        var n = !1;
        return function (s) {
          if (n) throw new Error("callback called twice");
          if (n = !0, e.error = e.error || s, e.pending -= 1, e.waiting.length > 0 && e.pending < e.max) t(e, e.waiting.shift());else if (0 === e.pending) {
            var o = e.listeners;
            e.listeners = [], o.forEach(a);
          }
        };
        function a(n) {
          n(e.error);
        }
      }
      function t(e, n) {
        n(a(e));
      }
      e.exports = n, n.prototype.go = function (e) {
        this.pending < this.max ? t(this, e) : this.waiting.push(e);
      }, n.prototype.wait = function (e) {
        0 === this.pending ? e(this.error) : this.listeners.push(e);
      }, n.prototype.hold = function () {
        return a(this);
      };
    },
    2332(e, n, a) {
      var t = a(9896),
        s = a(9023),
        o = a(2203),
        r = o.Readable,
        i = o.Writable,
        m = o.PassThrough,
        l = a(3742),
        c = a(4434).EventEmitter;
      function d(e, n) {
        n = n || {}, c.call(this), this.fd = e, this.pend = new l(), this.pend.max = 1, this.refCount = 0, this.autoClose = !!n.autoClose;
      }
      function u(e, n) {
        n = n || {}, r.call(this, n), this.context = e, this.context.ref(), this.start = n.start || 0, this.endOffset = n.end, this.pos = this.start, this.destroyed = !1;
      }
      function p(e, n) {
        n = n || {}, i.call(this, n), this.context = e, this.context.ref(), this.start = n.start || 0, this.endOffset = null == n.end ? 1 / 0 : +n.end, this.bytesWritten = 0, this.pos = this.start, this.destroyed = !1, this.on("finish", this.destroy.bind(this));
      }
      function T(e, n) {
        c.call(this), n = n || {}, this.refCount = 0, this.buffer = e, this.maxChunkSize = n.maxChunkSize || Number.MAX_SAFE_INTEGER;
      }
      n.createFromBuffer = function (e, n) {
        return new T(e, n);
      }, n.createFromFd = function (e, n) {
        return new d(e, n);
      }, n.BufferSlicer = T, n.FdSlicer = d, s.inherits(d, c), d.prototype.read = function (e, n, a, s, o) {
        var r = this;
        r.pend.go((function (i) {
          t.read(r.fd, e, n, a, s, (function (e, n, a) {
            i(), o(e, n, a);
          }));
        }));
      }, d.prototype.write = function (e, n, a, s, o) {
        var r = this;
        r.pend.go((function (i) {
          t.write(r.fd, e, n, a, s, (function (e, n, a) {
            i(), o(e, n, a);
          }));
        }));
      }, d.prototype.createReadStream = function (e) {
        return new u(this, e);
      }, d.prototype.createWriteStream = function (e) {
        return new p(this, e);
      }, d.prototype.ref = function () {
        this.refCount += 1;
      }, d.prototype.unref = function () {
        var e = this;
        if (e.refCount -= 1, !(e.refCount > 0)) {
          if (e.refCount < 0) throw new Error("invalid unref");
          e.autoClose && t.close(e.fd, (function (n) {
            n ? e.emit("error", n) : e.emit("close");
          }));
        }
      }, s.inherits(u, r), u.prototype._read = function (e) {
        var n = this;
        if (!n.destroyed) {
          var a = Math.min(n._readableState.highWaterMark, e);
          if (null != n.endOffset && (a = Math.min(a, n.endOffset - n.pos)), a <= 0) return n.destroyed = !0, n.push(null), void n.context.unref();
          n.context.pend.go((function (e) {
            if (n.destroyed) return e();
            var s = Buffer.allocUnsafe(a);
            t.read(n.context.fd, s, 0, a, n.pos, (function (a, t) {
              a ? n.destroy(a) : 0 === t ? (n.destroyed = !0, n.push(null), n.context.unref()) : (n.pos += t, n.push(s.slice(0, t))), e();
            }));
          }));
        }
      }, u.prototype.destroy = function (e) {
        this.destroyed || (e = e || new Error("stream destroyed"), this.destroyed = !0, this.emit("error", e), this.context.unref());
      }, s.inherits(p, i), p.prototype._write = function (e, n, a) {
        var s = this;
        if (!s.destroyed) {
          if (s.pos + e.length > s.endOffset) {
            var o = new Error("maximum file length exceeded");
            return o.code = "ETOOBIG", s.destroy(), void a(o);
          }
          s.context.pend.go((function (n) {
            if (s.destroyed) return n();
            t.write(s.context.fd, e, 0, e.length, s.pos, (function (e, t) {
              e ? (s.destroy(), n(), a(e)) : (s.bytesWritten += t, s.pos += t, s.emit("progress"), n(), a());
            }));
          }));
        }
      }, p.prototype.destroy = function () {
        this.destroyed || (this.destroyed = !0, this.context.unref());
      }, s.inherits(T, c), T.prototype.read = function (e, n, a, t, s) {
        if (!(0 <= n && n <= e.length)) throw new RangeError("offset outside buffer: 0 <= " + n + " <= " + e.length);
        if (t < 0) throw new RangeError("position is negative: " + t);
        n + a > e.length && (a = e.length - n), t + a > this.buffer.length && (a = this.buffer.length - t), a <= 0 ? setImmediate((function () {
          s(null, 0);
        })) : (this.buffer.copy(e, n, t, t + a), setImmediate((function () {
          s(null, a);
        })));
      }, T.prototype.write = function (e, n, a, t, s) {
        e.copy(this.buffer, t, n, n + a), setImmediate((function () {
          s(null, a, e);
        }));
      }, T.prototype.createReadStream = function (e) {
        var n = new m(e = e || {});
        n.destroyed = !1, n.start = e.start || 0, n.endOffset = e.end, n.pos = n.endOffset || this.buffer.length;
        for (var a = this.buffer.slice(n.start, n.pos), t = 0;;) {
          var s = t + this.maxChunkSize;
          if (s >= a.length) {
            t < a.length && n.write(a.slice(t, a.length));
            break;
          }
          n.write(a.slice(t, s)), t = s;
        }
        return n.end(), n.destroy = function () {
          n.destroyed = !0;
        }, n;
      }, T.prototype.createWriteStream = function (e) {
        var n = this,
          a = new i(e = e || {});
        return a.start = e.start || 0, a.endOffset = null == e.end ? this.buffer.length : +e.end, a.bytesWritten = 0, a.pos = a.start, a.destroyed = !1, a._write = function (e, t, s) {
          if (!a.destroyed) {
            var o = a.pos + e.length;
            if (o > a.endOffset) {
              var r = new Error("maximum file length exceeded");
              return r.code = "ETOOBIG", a.destroyed = !0, void s(r);
            }
            e.copy(n.buffer, a.pos, 0, e.length), a.bytesWritten += e.length, a.pos = o, a.emit("progress"), s();
          }
        }, a.destroy = function () {
          a.destroyed = !0;
        }, a;
      }, T.prototype.ref = function () {
        this.refCount += 1;
      }, T.prototype.unref = function () {
        if (this.refCount -= 1, this.refCount < 0) throw new Error("invalid unref");
      };
    },
    1641(e, n, a) {
      var t = a(9896),
        s = a(3106),
        o = a(2332),
        r = a(247),
        i = a(9023),
        m = a(4434).EventEmitter,
        l = a(2203).Transform,
        c = a(2203).PassThrough,
        d = a(2203).Writable;
      function u(e, n, a) {
        "function" == typeof n && (a = n, n = null), null == n && (n = {}), null == n.autoClose && (n.autoClose = !1), null == n.lazyEntries && (n.lazyEntries = !1), null == n.decodeStrings && (n.decodeStrings = !0), null == n.validateEntrySizes && (n.validateEntrySizes = !0), null == n.strictFileNames && (n.strictFileNames = !1), null == a && (a = M), t.fstat(e, (function (t, s) {
          if (t) return a(t);
          p(o.createFromFd(e, {
            autoClose: !0
          }), s.size, n, a);
        }));
      }
      function p(e, n, a, t) {
        "function" == typeof a && (t = a, a = null), null == a && (a = {}), null == a.autoClose && (a.autoClose = !0), null == a.lazyEntries && (a.lazyEntries = !1), null == a.decodeStrings && (a.decodeStrings = !0);
        var s = !!a.decodeStrings;
        if (null == a.validateEntrySizes && (a.validateEntrySizes = !0), null == a.strictFileNames && (a.strictFileNames = !1), null == t && (t = M), "number" != typeof n) throw new Error("expected totalSize parameter to be a number");
        if (n > Number.MAX_SAFE_INTEGER) throw new Error("zip file too large. only file sizes up to 2^52 are supported due to JavaScript's Number type being an IEEE 754 double.");
        e.ref();
        var o = 20,
          r = Math.min(65577, n),
          i = w(r),
          m = n - i.length;
        S(e, i, 0, r, m, (function (m) {
          if (m) return t(m);
          for (var l = r - 22; l >= 0; l -= 1) if (101010256 === i.readUInt32LE(l)) {
            var c = i.subarray(l),
              d = c.readUInt16LE(4),
              u = c.readUInt16LE(10),
              p = c.readUInt32LE(16),
              _ = c.readUInt16LE(20),
              g = c.length - 22;
            if (_ !== g) return t(new Error("Invalid comment length. Expected: " + g + ". Found: " + _ + ". Are there extra bytes at the end of the file? Or is the end of central dir signature `PK☺☻` in the comment?"));
            var k = s ? b(c.subarray(22), !1) : c.subarray(22);
            if (l - o >= 0 && 117853008 === i.readUInt32LE(l - o)) {
              var f = C(i.subarray(l - o, l - o + o), 8),
                h = w(56);
              return S(e, h, 0, h.length, f, (function (o) {
                return o ? t(o) : 101075792 !== h.readUInt32LE(0) ? t(new Error("invalid zip64 end of central directory record signature")) : 0 !== (d = h.readUInt32LE(16)) ? t(new Error("multi-disk zip files are not supported: found disk number: " + d)) : (u = C(h, 32), p = C(h, 48), t(null, new T(e, p, n, u, k, a.autoClose, a.lazyEntries, s, a.validateEntrySizes, a.strictFileNames)));
              }));
            }
            return 0 !== d ? t(new Error("multi-disk zip files are not supported: found disk number: " + d)) : t(null, new T(e, p, n, u, k, a.autoClose, a.lazyEntries, s, a.validateEntrySizes, a.strictFileNames));
          }
          t(new Error("End of central directory record signature not found. Either not a zip file, or file is truncated."));
        }));
      }
      function T(e, n, a, t, s, o, r, i, l, c) {
        var d = this;
        m.call(d), d.reader = e, d.reader.on("error", (function (e) {
          g(d, e);
        })), d.reader.once("close", (function () {
          d.emit("close");
        })), d.readEntryCursor = n, d.fileSize = a, d.entryCount = t, d.comment = s, d.entriesRead = 0, d.autoClose = !!o, d.lazyEntries = !!r, d.decodeStrings = !!i, d.validateEntrySizes = !!l, d.strictFileNames = !!c, d.isOpen = !0, d.emittedError = !1, d.lazyEntries || d._readEntry();
      }
      function _(e, n) {
        e.autoClose && e.close(), g(e, n);
      }
      function g(e, n) {
        e.emittedError || (e.emittedError = !0, e.emit("error", n));
      }
      function k() {}
      function f() {}
      function h(e, n, a) {
        var t = 31 & e,
          s = (e >> 5 & 15) - 1,
          o = 1980 + (e >> 9 & 127),
          r = 2 * (31 & n),
          i = n >> 5 & 63,
          m = n >> 11 & 31;
        if (null == a || "local" === a) return new Date(o, s, t, m, i, r, 0);
        if ("UTC" === a) return new Date(Date.UTC(o, s, t, m, i, r, 0));
        throw new Error("unrecognized options.timezone: " + options.timezone);
      }
      function v(e, n, a, t) {
        for (var s = null, o = 0; o < a.length; o++) {
          var i = a[o];
          if (28789 === i.id) {
            if (i.data.length < 6) continue;
            if (1 !== i.data.readUInt8(0)) continue;
            var m = i.data.readUInt32LE(1);
            if (r.unsigned(n) !== m) continue;
            s = b(i.data.subarray(5), !0);
            break;
          }
        }
        null == s && (s = b(n, !!(2048 & e)));
        return t || (s = s.replace(/\\/g, "/")), s;
      }
      function y(e) {
        return -1 !== e.indexOf("\\") ? "invalid characters in fileName: " + e : /^[a-zA-Z]:/.test(e) || /^\//.test(e) ? "absolute path: " + e : -1 !== e.split("/").indexOf("..") ? "invalid relative path: " + e : null;
      }
      function E(e) {
        for (var n = [], a = 0; a < e.length - 3;) {
          var t = e.readUInt16LE(a + 0),
            s = a + 4,
            o = s + e.readUInt16LE(a + 2);
          if (o > e.length) throw new Error("extra field length exceeds extra field buffer size");
          var r = e.subarray(s, o);
          n.push({
            id: t,
            data: r
          }), a = o;
        }
        return n;
      }
      function S(e, n, a, t, s, o) {
        if (0 === t) return setImmediate((function () {
          o(null, w(0));
        }));
        e.read(n, a, t, s, (function (e, n) {
          return e ? o(e) : n < t ? o(new Error("unexpected EOF")) : void o();
        }));
      }
      function N(e) {
        l.call(this), this.actualByteCount = 0, this.expectedByteCount = e;
      }
      function I() {
        m.call(this), this.refCount = 0;
      }
      function R(e) {
        c.call(this), this.context = e, this.context.ref(), this.unreffedYet = !1;
      }
      n.vY = function (e, n, a) {
        "function" == typeof n && (a = n, n = null);
        null == n && (n = {});
        n.autoClose = !1, null == n.lazyEntries && (n.lazyEntries = !1);
        null == n.decodeStrings && (n.decodeStrings = !0);
        null == n.validateEntrySizes && (n.validateEntrySizes = !0);
        null == n.strictFileNames && (n.strictFileNames = !1);
        p(o.createFromBuffer(e, {
          maxChunkSize: 65536
        }), e.length, n, a);
      }, i.inherits(T, m), T.prototype.close = function () {
        this.isOpen && (this.isOpen = !1, this.reader.unref());
      }, T.prototype.readEntry = function () {
        if (!this.lazyEntries) throw new Error("readEntry() called without lazyEntries:true");
        this._readEntry();
      }, T.prototype._readEntry = function () {
        var e = this;
        if (e.entryCount !== e.entriesRead) {
          if (!e.emittedError) {
            var n = w(46);
            S(e.reader, n, 0, n.length, e.readEntryCursor, (function (a) {
              if (a) return _(e, a);
              if (!e.emittedError) {
                var t = new k(),
                  s = n.readUInt32LE(0);
                if (33639248 !== s) return _(e, new Error("invalid central directory file header signature: 0x" + s.toString(16)));
                if (t.versionMadeBy = n.readUInt16LE(4), t.versionNeededToExtract = n.readUInt16LE(6), t.generalPurposeBitFlag = n.readUInt16LE(8), t.compressionMethod = n.readUInt16LE(10), t.lastModFileTime = n.readUInt16LE(12), t.lastModFileDate = n.readUInt16LE(14), t.crc32 = n.readUInt32LE(16), t.compressedSize = n.readUInt32LE(20), t.uncompressedSize = n.readUInt32LE(24), t.fileNameLength = n.readUInt16LE(28), t.extraFieldLength = n.readUInt16LE(30), t.fileCommentLength = n.readUInt16LE(32), t.internalFileAttributes = n.readUInt16LE(36), t.externalFileAttributes = n.readUInt32LE(38), t.relativeOffsetOfLocalHeader = n.readUInt32LE(42), 64 & t.generalPurposeBitFlag) return _(e, new Error("strong encryption is not supported"));
                e.readEntryCursor += 46, n = w(t.fileNameLength + t.extraFieldLength + t.fileCommentLength), S(e.reader, n, 0, n.length, e.readEntryCursor, (function (a) {
                  if (a) return _(e, a);
                  if (!e.emittedError) {
                    t.fileNameRaw = n.subarray(0, t.fileNameLength);
                    var s = t.fileNameLength + t.extraFieldLength;
                    t.extraFieldRaw = n.subarray(t.fileNameLength, s), t.fileCommentRaw = n.subarray(s, s + t.fileCommentLength);
                    try {
                      t.extraFields = E(t.extraFieldRaw);
                    } catch (a) {
                      return _(e, a);
                    }
                    if (e.decodeStrings) {
                      var o = !!(2048 & t.generalPurposeBitFlag);
                      t.fileComment = b(t.fileCommentRaw, o), t.fileName = v(t.generalPurposeBitFlag, t.fileNameRaw, t.extraFields, e.strictFileNames);
                      var r = y(t.fileName);
                      if (null != r) return _(e, new Error(r));
                    } else t.fileComment = t.fileCommentRaw, t.fileName = t.fileNameRaw;
                    t.comment = t.fileComment, e.readEntryCursor += n.length, e.entriesRead += 1;
                    for (var i = 0; i < t.extraFields.length; i++) {
                      var m = t.extraFields[i];
                      if (1 === m.id) {
                        var l = m.data,
                          c = 0;
                        if (4294967295 === t.uncompressedSize) {
                          if (c + 8 > l.length) return _(e, new Error("zip64 extended information extra field does not include uncompressed size"));
                          t.uncompressedSize = C(l, c), c += 8;
                        }
                        if (4294967295 === t.compressedSize) {
                          if (c + 8 > l.length) return _(e, new Error("zip64 extended information extra field does not include compressed size"));
                          t.compressedSize = C(l, c), c += 8;
                        }
                        if (4294967295 === t.relativeOffsetOfLocalHeader) {
                          if (c + 8 > l.length) return _(e, new Error("zip64 extended information extra field does not include relative header offset"));
                          t.relativeOffsetOfLocalHeader = C(l, c), c += 8;
                        }
                        break;
                      }
                    }
                    if (e.validateEntrySizes && 0 === t.compressionMethod) {
                      var d = t.uncompressedSize;
                      if (t.isEncrypted() && (d += 12), t.compressedSize !== d) {
                        var u = "compressed/uncompressed size mismatch for stored file: " + t.compressedSize + " != " + t.uncompressedSize;
                        return _(e, new Error(u));
                      }
                    }
                    e.emit("entry", t), e.lazyEntries || e._readEntry();
                  }
                }));
              }
            }));
          }
        } else setImmediate((function () {
          e.autoClose && e.close(), e.emittedError || e.emit("end");
        }));
      }, T.prototype.openReadStream = function (e, n, a) {
        var t = this,
          s = 0,
          o = e.compressedSize;
        if (null == a && (a = n, n = null), null == n) n = {};else {
          if (!1 === n.decodeFileData) {
            if (null != n.decrypt) throw new Error("cannot use options.decrypt when options.decodeFileData === false");
            if (null != n.decompress) throw new Error("cannot use options.decompress when options.decodeFileData === false");
          } else {
            if (null != n.decrypt) {
              if (!e.isEncrypted()) throw new Error("options.decrypt can only be specified for encrypted entries. See also option decodeFileData.");
              if (!1 !== n.decrypt) throw new Error("invalid options.decrypt value: " + n.decrypt);
              if (e.isCompressed() && !1 !== n.decompress) throw new Error("entry is encrypted and compressed, and options.decompress !== false. See also option decodeFileData.");
            }
            if (null != n.decompress) {
              if (!e.isCompressed()) throw new Error("options.decompress can only be specified for compressed entries. See also option decodeFileData.");
              if (!1 !== n.decompress && !0 !== n.decompress) throw new Error("invalid options.decompress value: " + n.decompress);
              r = n.decompress;
            }
          }
          if (null != n.start) {
            if ((s = n.start) < 0) throw new Error("options.start < 0");
            if (s > e.compressedSize) throw new Error("options.start > entry.compressedSize");
          }
          if (null != n.end) {
            if ((o = n.end) < 0) throw new Error("options.end < 0");
            if (o > e.compressedSize) throw new Error("options.end > entry.compressedSize");
            if (o < s) throw new Error("options.end < options.start");
          }
        }
        var r,
          i = !1 === n.decodeFileData || (0 === e.compressionMethod || 8 === e.compressionMethod && !1 === n.decompress) && (!e.isEncrypted() || !1 === n.decrypt);
        if ((null != n.start || null != n.end) && !i) throw new Error("start/end range require options.decodeFileData === false for non-trivial encoded entries.");
        if (!t.isOpen) return a(new Error("closed"));
        if (e.isEncrypted() && !i && !1 !== n.decrypt) return a(new Error("entry is encrypted, and options.decodeFileData !== false"));
        if (i) r = !1;else {
          if (8 !== e.compressionMethod) return a(new Error("unsupported compression method: " + e.compressionMethod));
          r = !0 !== n.decodeFileData;
        }
        t.readLocalFileHeader(e, {
          minimal: !0
        }, (function (n, i) {
          if (n) return a(n);
          t.openReadStreamLowLevel(i.fileDataStart, e.compressedSize, s, o, r, e.uncompressedSize, a);
        }));
      }, T.prototype.openReadStreamLowLevel = function (e, n, a, t, o, r, i) {
        var m = this.reader.createReadStream({
            start: e + a,
            end: e + t
          }),
          l = m;
        if (o) {
          var c = !1,
            d = s.createInflateRaw();
          m.on("error", (function (e) {
            setImmediate((function () {
              c || d.emit("error", e);
            }));
          })), m.pipe(d), this.validateEntrySizes ? (l = new N(r), d.on("error", (function (e) {
            setImmediate((function () {
              c || l.emit("error", e);
            }));
          })), d.pipe(l)) : l = d, O(l, (function () {
            c = !0, d !== l && d.unpipe(l), m.unpipe(d), m.destroy();
          }));
        }
        i(null, l);
      }, T.prototype.readLocalFileHeader = function (e, n, a) {
        var t = this;
        null == a && (a = n, n = null), null == n && (n = {}), t.reader.ref();
        var s = w(30);
        S(t.reader, s, 0, s.length, e.relativeOffsetOfLocalHeader, (function (o) {
          try {
            if (o) return a(o);
            var r = s.readUInt32LE(0);
            if (67324752 !== r) return a(new Error("invalid local file header signature: 0x" + r.toString(16)));
            var i = s.readUInt16LE(26),
              m = s.readUInt16LE(28),
              l = e.relativeOffsetOfLocalHeader + 30 + i + m;
            if (l + e.compressedSize > t.fileSize) return a(new Error("file data overflows file bounds: " + l + " + " + e.compressedSize + " > " + t.fileSize));
            if (n.minimal) return a(null, {
              fileDataStart: l
            });
            var c = new f();
            c.fileDataStart = l, c.versionNeededToExtract = s.readUInt16LE(4), c.generalPurposeBitFlag = s.readUInt16LE(6), c.compressionMethod = s.readUInt16LE(8), c.lastModFileTime = s.readUInt16LE(10), c.lastModFileDate = s.readUInt16LE(12), c.crc32 = s.readUInt32LE(14), c.compressedSize = s.readUInt32LE(18), c.uncompressedSize = s.readUInt32LE(22), c.fileNameLength = i, c.extraFieldLength = m, s = w(i + m), t.reader.ref(), S(t.reader, s, 0, s.length, e.relativeOffsetOfLocalHeader + 30, (function (e) {
              try {
                return e ? a(e) : (c.fileName = s.subarray(0, i), c.extraField = s.subarray(i), a(null, c));
              } finally {
                t.reader.unref();
              }
            }));
          } finally {
            t.reader.unref();
          }
        }));
      }, k.prototype.getLastModDate = function (e) {
        if (null == e && (e = {}), !e.forceDosFormat) for (var n = 0; n < this.extraFields.length; n++) {
          var a = this.extraFields[n];
          if (21589 === a.id) {
            if ((s = a.data).length < 5) continue;
            if (!(1 & s[0])) continue;
            var t = s.readInt32LE(1);
            return new Date(1e3 * t);
          }
          if (10 === a.id) {
            var s;
            if (32 !== (s = a.data).length) continue;
            if (1 !== s.readUInt16LE(4)) continue;
            if (24 !== s.readUInt16LE(6)) continue;
            var o = s.readUInt32LE(8) + 4294967296 * s.readInt32LE(12);
            return new Date(o / 1e4 - 116444736e5);
          }
        }
        return h(this.lastModFileDate, this.lastModFileTime, e.timezone);
      }, k.prototype.canDecodeFileData = function () {
        return !this.isEncrypted() && (0 === this.compressionMethod || 8 === this.compressionMethod);
      }, k.prototype.isEncrypted = function () {
        return !!(1 & this.generalPurposeBitFlag);
      }, k.prototype.isCompressed = function () {
        return 8 === this.compressionMethod;
      }, i.inherits(N, l), N.prototype._transform = function (e, n, a) {
        if (this.actualByteCount += e.length, this.actualByteCount > this.expectedByteCount) {
          var t = "too many bytes in the stream. expected " + this.expectedByteCount + ". got at least " + this.actualByteCount;
          return a(new Error(t));
        }
        a(null, e);
      }, N.prototype._flush = function (e) {
        if (this.actualByteCount < this.expectedByteCount) {
          var n = "not enough bytes in the stream. expected " + this.expectedByteCount + ". got only " + this.actualByteCount;
          return e(new Error(n));
        }
        e();
      }, i.inherits(I, m), I.prototype.ref = function () {
        this.refCount += 1;
      }, I.prototype.unref = function () {
        var e = this;
        if (e.refCount -= 1, !(e.refCount > 0)) {
          if (e.refCount < 0) throw new Error("invalid unref");
          e.close((function (n) {
            if (n) return e.emit("error", n);
            e.emit("close");
          }));
        }
      }, I.prototype.createReadStream = function (e) {
        null == e && (e = {});
        var n = e.start,
          a = e.end;
        if (n === a) {
          var t = new c();
          return setImmediate((function () {
            t.end();
          })), t;
        }
        var s = this._readStreamForRange(n, a),
          o = !1,
          r = new R(this);
        s.on("error", (function (e) {
          setImmediate((function () {
            o || r.emit("error", e);
          }));
        })), O(r, (function () {
          s.unpipe(r), r.unref(), s.destroy();
        }));
        var i = new N(a - n);
        return r.on("error", (function (e) {
          setImmediate((function () {
            o || i.emit("error", e);
          }));
        })), O(i, (function () {
          o = !0, r.unpipe(i), r.destroy();
        })), s.pipe(r).pipe(i);
      }, I.prototype._readStreamForRange = function (e, n) {
        throw new Error("not implemented");
      }, I.prototype.read = function (e, n, a, t, s) {
        var o = this.createReadStream({
            start: t,
            end: t + a
          }),
          r = new d(),
          i = 0;
        r._write = function (a, t, s) {
          a.copy(e, n + i, 0, a.length), i += a.length, s();
        }, r.on("finish", s), o.on("error", (function (e) {
          s(e);
        })), o.pipe(r);
      }, I.prototype.close = function (e) {
        setImmediate(e);
      }, i.inherits(R, c), R.prototype._flush = function (e) {
        this.unref(), e();
      }, R.prototype.unref = function (e) {
        this.unreffedYet || (this.unreffedYet = !0, this.context.unref());
      };
      var w;
      function b(e, n) {
        if (n) return e.toString("utf8");
        for (var a = "", t = 0; t < e.length; t++) a += "\0☺☻♥♦♣♠•◘○◙♂♀♪♫☼►◄↕‼¶§▬↨↑↓→←∟↔▲▼ !\"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[\\]^_`abcdefghijklmnopqrstuvwxyz{|}~⌂ÇüéâäàåçêëèïîìÄÅÉæÆôöòûùÿÖÜ¢£¥₧ƒáíóúñÑªº¿⌐¬½¼¡«»░▒▓│┤╡╢╖╕╣║╗╝╜╛┐└┴┬├─┼╞╟╚╔╩╦╠═╬╧╨╤╥╙╘╒╓╫╪┘┌█▄▌▐▀αßΓπΣσµτΦΘΩδ∞φε∩≡±≥≤⌠⌡÷≈°∙·√ⁿ²■ "[e[t]];
        return a;
      }
      function C(e, n) {
        var a = e.readUInt32LE(n);
        return 4294967296 * e.readUInt32LE(n + 4) + a;
      }
      function O(e, n) {
        "function" == typeof e.destroy ? e._destroy = function (e, a) {
          n(), null != a && a(e);
        } : e.destroy = n;
      }
      function M(e) {
        if (e) throw e;
      }
      w = "function" == typeof Buffer.allocUnsafe ? function (e) {
        return Buffer.allocUnsafe(e);
      } : function (e) {
        return new Buffer(e);
      };
    },
    3334(e, n, a) {
      "use strict";

      e.exports = a.p + "webp_enc.wasm";
    },
    7486(e, n, a) {
      "use strict";

      e.exports = a.p + "webp_enc_simd.wasm";
    },
    2613(e) {
      "use strict";

      e.exports = require("assert");
    },
    181(e) {
      "use strict";

      e.exports = require("buffer");
    },
    4434(e) {
      "use strict";

      e.exports = require("events");
    },
    9896(e) {
      "use strict";

      e.exports = require("fs");
    },
    2203(e) {
      "use strict";

      e.exports = require("stream");
    },
    9023(e) {
      "use strict";

      e.exports = require("util");
    },
    3106(e) {
      "use strict";

      e.exports = require("zlib");
    }