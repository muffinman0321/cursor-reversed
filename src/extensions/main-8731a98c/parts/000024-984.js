984(e, t, n) {
      "use strict";

      var r = this && this.__createBinding || (Object.create ? function (e, t, n, r) {
          void 0 === r && (r = n), Object.defineProperty(e, r, {
            enumerable: !0,
            get: function () {
              return t[n];
            }
          });
        } : function (e, t, n, r) {
          void 0 === r && (r = n), e[r] = t[n];
        }),
        o = this && this.__setModuleDefault || (Object.create ? function (e, t) {
          Object.defineProperty(e, "default", {
            enumerable: !0,
            value: t
          });
        } : function (e, t) {
          e.default = t;
        }),
        i = this && this.__importStar || function (e) {
          if (e && e.__esModule) return e;
          var t = {};
          if (null != e) for (var n in e) "default" !== n && Object.prototype.hasOwnProperty.call(e, n) && r(t, e, n);
          return o(t, e), t;
        };
      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.tokenizer = void 0;
      const s = i(n(149)),
        a = n(7891),
        u = i(n(5148)),
        l = /^[a-zA-Z_$]$/i,
        c = /^[a-zA-Z0-9_$]$/i,
        p = /\d/;
      t.tokenizer = e => {
        let t,
          n = 0,
          r = {
            type: a.types.ROOT,
            stack: []
          },
          o = r,
          i = r.stack,
          d = [],
          f = [],
          m = 0;
        const h = t => {
          throw new SyntaxError(`Invalid regular expression: /${e}/: Nothing to repeat at column ${t - 1}`);
        };
        let g = s.strToChars(e);
        for (; n < g.length;) switch (t = g[n++]) {
          case "\\":
            if (n === g.length) throw new SyntaxError(`Invalid regular expression: /${e}/: \\ at end of pattern`);
            switch (t = g[n++]) {
              case "b":
                i.push({
                  type: a.types.POSITION,
                  value: "b"
                });
                break;
              case "B":
                i.push({
                  type: a.types.POSITION,
                  value: "B"
                });
                break;
              case "w":
                i.push(u.words());
                break;
              case "W":
                i.push(u.notWords());
                break;
              case "d":
                i.push(u.ints());
                break;
              case "D":
                i.push(u.notInts());
                break;
              case "s":
                i.push(u.whitespace());
                break;
              case "S":
                i.push(u.notWhitespace());
                break;
              default:
                if (p.test(t)) {
                  let e = t;
                  for (; n < g.length && p.test(g[n]);) e += g[n++];
                  let r = parseInt(e, 10);
                  const o = {
                    type: a.types.REFERENCE,
                    value: r
                  };
                  i.push(o), f.push({
                    reference: o,
                    stack: i,
                    index: i.length - 1
                  });
                } else i.push({
                  type: a.types.CHAR,
                  value: t.charCodeAt(0)
                });
            }
            break;
          case "^":
            i.push({
              type: a.types.POSITION,
              value: "^"
            });
            break;
          case "$":
            i.push({
              type: a.types.POSITION,
              value: "$"
            });
            break;
          case "[":
            {
              let t;
              "^" === g[n] ? (t = !0, n++) : t = !1;
              let r = s.tokenizeClass(g.slice(n), e);
              n += r[1], i.push({
                type: a.types.SET,
                set: r[0],
                not: t
              });
              break;
            }
          case ".":
            i.push(u.anyChar());
            break;
          case "(":
            {
              let r = {
                type: a.types.GROUP,
                stack: [],
                remember: !0
              };
              if ("?" === g[n]) {
                if (t = g[n + 1], n += 2, "=" === t) r.followedBy = !0, r.remember = !1;else if ("!" === t) r.notFollowedBy = !0, r.remember = !1;else if ("<" === t) {
                  let t = "";
                  if (!l.test(g[n])) throw new SyntaxError(`Invalid regular expression: /${e}/: Invalid capture group name, character '${g[n]}' after '<' at column ${n + 1}`);
                  for (t += g[n], n++; n < g.length && c.test(g[n]);) t += g[n], n++;
                  if (!t) throw new SyntaxError(`Invalid regular expression: /${e}/: Invalid capture group name, character '${g[n]}' after '<' at column ${n + 1}`);
                  if (">" !== g[n]) throw new SyntaxError(`Invalid regular expression: /${e}/: Unclosed capture group name, expected '>', found '${g[n]}' at column ${n + 1}`);
                  r.name = t, n++;
                } else {
                  if (":" !== t) throw new SyntaxError(`Invalid regular expression: /${e}/: Invalid group, character '${t}' after '?' at column ` + (n - 1));
                  r.remember = !1;
                }
              } else m += 1;
              i.push(r), d.push(o), o = r, i = r.stack;
              break;
            }
          case ")":
            if (0 === d.length) throw new SyntaxError(`Invalid regular expression: /${e}/: Unmatched ) at column ${n - 1}`);
            o = d.pop(), i = o.options ? o.options[o.options.length - 1] : o.stack;
            break;
          case "|":
            {
              o.options || (o.options = [o.stack], delete o.stack);
              let e = [];
              o.options.push(e), i = e;
              break;
            }
          case "{":
            {
              let e,
                t,
                r = /^(\d+)(,(\d+)?)?\}/.exec(g.slice(n));
              null !== r ? (0 === i.length && h(n), e = parseInt(r[1], 10), t = r[2] ? r[3] ? parseInt(r[3], 10) : 1 / 0 : e, n += r[0].length, i.push({
                type: a.types.REPETITION,
                min: e,
                max: t,
                value: i.pop()
              })) : i.push({
                type: a.types.CHAR,
                value: 123
              });
              break;
            }
          case "?":
            0 === i.length && h(n), i.push({
              type: a.types.REPETITION,
              min: 0,
              max: 1,
              value: i.pop()
            });
            break;
          case "+":
            0 === i.length && h(n), i.push({
              type: a.types.REPETITION,
              min: 1,
              max: 1 / 0,
              value: i.pop()
            });
            break;
          case "*":
            0 === i.length && h(n), i.push({
              type: a.types.REPETITION,
              min: 0,
              max: 1 / 0,
              value: i.pop()
            });
            break;
          default:
            i.push({
              type: a.types.CHAR,
              value: t.charCodeAt(0)
            });
        }
        if (0 !== d.length) throw new SyntaxError(`Invalid regular expression: /${e}/: Unterminated group`);
        return function (e, t) {
          for (const n of e.reverse()) if (t < n.reference.value) {
            n.reference.type = a.types.CHAR;
            const e = n.reference.value.toString();
            if (n.reference.value = parseInt(e, 8), !/^[0-7]+$/.test(e)) {
              let t = 0;
              for (; "8" !== e[t] && "9" !== e[t];) t += 1;
              if (0 === t ? (n.reference.value = e.charCodeAt(0), t += 1) : n.reference.value = parseInt(e.slice(0, t), 8), e.length > t) {
                const r = n.stack.splice(n.index + 1);
                for (const r of e.slice(t)) n.stack.push({
                  type: a.types.CHAR,
                  value: r.charCodeAt(0)
                });
                n.stack.push(...r);
              }
            }
          }
        }(f, m), r;
      };
    },
    7891(e, t, n) {
      "use strict";

      var r = this && this.__createBinding || (Object.create ? function (e, t, n, r) {
          void 0 === r && (r = n), Object.defineProperty(e, r, {
            enumerable: !0,
            get: function () {
              return t[n];
            }
          });
        } : function (e, t, n, r) {
          void 0 === r && (r = n), e[r] = t[n];
        }),
        o = this && this.__exportStar || function (e, t) {
          for (var n in e) "default" === n || Object.prototype.hasOwnProperty.call(t, n) || r(t, e, n);
        };
      Object.defineProperty(t, "__esModule", {
        value: !0
      }), o(n(2933), t), o(n(2386), t), o(n(1714), t);
    },
    1714(e, t) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      });
    },
    2933(e, t) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      });
    },
    2386(e, t) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.types = void 0, function (e) {
        e[e.ROOT = 0] = "ROOT", e[e.GROUP = 1] = "GROUP", e[e.POSITION = 2] = "POSITION", e[e.SET = 3] = "SET", e[e.RANGE = 4] = "RANGE", e[e.REPETITION = 5] = "REPETITION", e[e.REFERENCE = 6] = "REFERENCE", e[e.CHAR = 7] = "CHAR";
      }(t.types || (t.types = {}));
    },
    149(e, t, n) {
      "use strict";

      var r = this && this.__createBinding || (Object.create ? function (e, t, n, r) {
          void 0 === r && (r = n), Object.defineProperty(e, r, {
            enumerable: !0,
            get: function () {
              return t[n];
            }
          });
        } : function (e, t, n, r) {
          void 0 === r && (r = n), e[r] = t[n];
        }),
        o = this && this.__setModuleDefault || (Object.create ? function (e, t) {
          Object.defineProperty(e, "default", {
            enumerable: !0,
            value: t
          });
        } : function (e, t) {
          e.default = t;
        }),
        i = this && this.__importStar || function (e) {
          if (e && e.__esModule) return e;
          var t = {};
          if (null != e) for (var n in e) "default" !== n && Object.prototype.hasOwnProperty.call(e, n) && r(t, e, n);
          return o(t, e), t;
        };
      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.tokenizeClass = t.strToChars = void 0;
      const s = n(7891),
        a = i(n(5148));
      t.strToChars = e => e.replace(/(\[\\b\])|(\\)?\\(?:u([A-F0-9]{4})|x([A-F0-9]{2})|c([@A-Z[\\\]^?])|([0tnvfr]))/g, (e, t, n, r, o, i, s) => {
        if (n) return e;
        let a = t ? 8 : r ? parseInt(r, 16) : o ? parseInt(o, 16) : i ? "@ABCDEFGHIJKLMNOPQRSTUVWXYZ[\\]^ ?".indexOf(i) : {
            0: 0,
            t: 9,
            n: 10,
            v: 11,
            f: 12,
            r: 13
          }[s],
          u = String.fromCharCode(a);
        return /[[\]{}^$.|?*+()]/.test(u) ? `\\${u}` : u;
      }), t.tokenizeClass = (e, t) => {
        var n, r, o, i, u, l, c;
        let p,
          d,
          f = [];
        const m = /\\(?:(w)|(d)|(s)|(W)|(D)|(S))|((?:(?:\\)(.)|([^\]\\]))-(((?:\\)])|(((?:\\)?([^\]])))))|(\])|(?:\\)?([^])/g;
        for (; null !== (p = m.exec(e));) {
          const e = null !== (c = null !== (l = null !== (u = null !== (i = null !== (o = null !== (r = null !== (n = p[1] && a.words()) && void 0 !== n ? n : p[2] && a.ints()) && void 0 !== r ? r : p[3] && a.whitespace()) && void 0 !== o ? o : p[4] && a.notWords()) && void 0 !== i ? i : p[5] && a.notInts()) && void 0 !== u ? u : p[6] && a.notWhitespace()) && void 0 !== l ? l : p[7] && {
            type: s.types.RANGE,
            from: (p[8] || p[9]).charCodeAt(0),
            to: (d = p[10]).charCodeAt(d.length - 1)
          }) && void 0 !== c ? c : (d = p[16]) && {
            type: s.types.CHAR,
            value: d.charCodeAt(0)
          };
          if (!e) return [f, m.lastIndex];
          f.push(e);
        }
        throw new SyntaxError(`Invalid regular expression: /${t}/: Unterminated character class`);
      };
    },
    5346(e, t, n) {
      "use strict";

      var r = this && this.__createBinding || (Object.create ? function (e, t, n, r) {
          void 0 === r && (r = n), Object.defineProperty(e, r, {
            enumerable: !0,
            get: function () {
              return t[n];
            }
          });
        } : function (e, t, n, r) {
          void 0 === r && (r = n), e[r] = t[n];
        }),
        o = this && this.__setModuleDefault || (Object.create ? function (e, t) {
          Object.defineProperty(e, "default", {
            enumerable: !0,
            value: t
          });
        } : function (e, t) {
          e.default = t;
        }),
        i = this && this.__importStar || function (e) {
          if (e && e.__esModule) return e;
          var t = {};
          if (null != e) for (var n in e) "default" !== n && Object.prototype.hasOwnProperty.call(e, n) && r(t, e, n);
          return o(t, e), t;
        };
      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.writeSetTokens = t.setChar = void 0;
      const s = n(7891),
        a = i(n(4695));
      function u(e) {
        return 94 === e ? "\\^" : 92 === e ? "\\\\" : 93 === e ? "\\]" : 45 === e ? "\\-" : String.fromCharCode(e);
      }
      function l(e, {
        lookup: t,
        len: n
      }) {
        if (n !== e.length) return !1;
        const r = t();
        for (const t of e) {
          if (t.type === s.types.SET) return !1;
          const e = t.type === s.types.CHAR ? t.value : `${t.from}-${t.to}`;
          if (!r[e]) return !1;
          r[e] = !1;
        }
        return !0;
      }
      function c(e, t = !1) {
        if (l(e.set, a.INTS)) return e.not ? "\\D" : "\\d";
        if (l(e.set, a.WORDS)) return e.not ? "\\W" : "\\w";
        if (e.not && l(e.set, a.NOTANYCHAR)) return ".";
        if (l(e.set, a.WHITESPACE)) return e.not ? "\\S" : "\\s";
        let n = "";
        for (let t = 0; t < e.set.length; t++) {
          n += p(e.set[t]);
        }
        const r = `${e.not ? "^" : ""}${n}`;
        return t ? r : `[${r}]`;
      }
      function p(e) {
        return e.type === s.types.CHAR ? u(e.value) : e.type === s.types.RANGE ? `${u(e.from)}-${u(e.to)}` : c(e, !0);
      }
      t.setChar = u, t.writeSetTokens = c;
    },
    1209(e, t, n) {
      var r = n(181),
        o = r.Buffer;
      function i(e, t) {
        for (var n in e) t[n] = e[n];
      }
      function s(e, t, n) {
        return o(e, t, n);
      }
      o.from && o.alloc && o.allocUnsafe && o.allocUnsafeSlow ? e.exports = r : (i(r, t), t.Buffer = s), s.prototype = Object.create(o.prototype), i(o, s), s.from = function (e, t, n) {
        if ("number" == typeof e) throw new TypeError("Argument must not be a number");
        return o(e, t, n);
      }, s.alloc = function (e, t, n) {
        if ("number" != typeof e) throw new TypeError("Argument must be a number");
        var r = o(e);
        return void 0 !== t ? "string" == typeof n ? r.fill(t, n) : r.fill(t) : r.fill(0), r;
      }, s.allocUnsafe = function (e) {
        if ("number" != typeof e) throw new TypeError("Argument must be a number");
        return o(e);
      }, s.allocUnsafeSlow = function (e) {
        if ("number" != typeof e) throw new TypeError("Argument must be a number");
        return r.SlowBuffer(e);
      };
    },
    129(e, t, n) {
      "use strict";

      var r,
        o = n(181),
        i = o.Buffer,
        s = {};
      for (r in o) o.hasOwnProperty(r) && "SlowBuffer" !== r && "Buffer" !== r && (s[r] = o[r]);
      var a = s.Buffer = {};
      for (r in i) i.hasOwnProperty(r) && "allocUnsafe" !== r && "allocUnsafeSlow" !== r && (a[r] = i[r]);
      if (s.Buffer.prototype = i.prototype, a.from && a.from !== Uint8Array.from || (a.from = function (e, t, n) {
        if ("number" == typeof e) throw new TypeError('The "value" argument must not be of type number. Received type ' + typeof e);
        if (e && void 0 === e.length) throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " + typeof e);
        return i(e, t, n);
      }), a.alloc || (a.alloc = function (e, t, n) {
        if ("number" != typeof e) throw new TypeError('The "size" argument must be of type number. Received type ' + typeof e);
        if (e < 0 || e >= 2 * (1 << 30)) throw new RangeError('The value "' + e + '" is invalid for option "size"');
        var r = i(e);
        return t && 0 !== t.length ? "string" == typeof n ? r.fill(t, n) : r.fill(t) : r.fill(0), r;
      }), !s.kStringMaxLength) try {
        s.kStringMaxLength = process.binding("buffer").kStringMaxLength;
      } catch (e) {}
      s.constants || (s.constants = {
        MAX_LENGTH: s.kMaxLength
      }, s.kStringMaxLength && (s.constants.MAX_STRING_LENGTH = s.kStringMaxLength)), e.exports = s;
    },
    181(e) {
      "use strict";

      e.exports = require("buffer");
    },
    7598(e) {
      "use strict";

      e.exports = require("node:crypto");
    },
    7975(e) {
      "use strict";

      e.exports = require("node:util");
    },
    9023(e) {
      "use strict";

      e.exports = require("util");
    },
    4526(e, t, n) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.BinaryReader = t.BinaryWriter = t.WireType = void 0;
      const r = n(5629),
        o = n(3401),
        i = n(7727);
      var s;
      !function (e) {
        e[e.Varint = 0] = "Varint", e[e.Bit64 = 1] = "Bit64", e[e.LengthDelimited = 2] = "LengthDelimited", e[e.StartGroup = 3] = "StartGroup", e[e.EndGroup = 4] = "EndGroup", e[e.Bit32 = 5] = "Bit32";
      }(s || (t.WireType = s = {}));
      t.BinaryWriter = class {
        constructor(e) {
          this.stack = [], this.textEncoder = null != e ? e : new TextEncoder(), this.chunks = [], this.buf = [];
        }
        finish() {
          this.chunks.push(new Uint8Array(this.buf));
          let e = 0;
          for (let t = 0; t < this.chunks.length; t++) e += this.chunks[t].length;
          let t = new Uint8Array(e),
            n = 0;
          for (let e = 0; e < this.chunks.length; e++) t.set(this.chunks[e], n), n += this.chunks[e].length;
          return this.chunks = [], t;
        }
        fork() {
          return this.stack.push({
            chunks: this.chunks,
            buf: this.buf
          }), this.chunks = [], this.buf = [], this;
        }
        join() {
          let e = this.finish(),
            t = this.stack.pop();
          if (!t) throw new Error("invalid state, fork stack empty");
          return this.chunks = t.chunks, this.buf = t.buf, this.uint32(e.byteLength), this.raw(e);
        }
        tag(e, t) {
          return this.uint32((e << 3 | t) >>> 0);
        }
        raw(e) {
          return this.buf.length && (this.chunks.push(new Uint8Array(this.buf)), this.buf = []), this.chunks.push(e), this;
        }
        uint32(e) {
          for ((0, o.assertUInt32)(e); e > 127;) this.buf.push(127 & e | 128), e >>>= 7;
          return this.buf.push(e), this;
        }
        int32(e) {
          return (0, o.assertInt32)(e), (0, r.varint32write)(e, this.buf), this;
        }
        bool(e) {
          return this.buf.push(e ? 1 : 0), this;
        }
        bytes(e) {
          return this.uint32(e.byteLength), this.raw(e);
        }
        string(e) {
          let t = this.textEncoder.encode(e);
          return this.uint32(t.byteLength), this.raw(t);
        }
        float(e) {
          (0, o.assertFloat32)(e);
          let t = new Uint8Array(4);
          return new DataView(t.buffer).setFloat32(0, e, !0), this.raw(t);
        }
        double(e) {
          let t = new Uint8Array(8);
          return new DataView(t.buffer).setFloat64(0, e, !0), this.raw(t);
        }
        fixed32(e) {
          (0, o.assertUInt32)(e);
          let t = new Uint8Array(4);
          return new DataView(t.buffer).setUint32(0, e, !0), this.raw(t);
        }
        sfixed32(e) {
          (0, o.assertInt32)(e);
          let t = new Uint8Array(4);
          return new DataView(t.buffer).setInt32(0, e, !0), this.raw(t);
        }
        sint32(e) {
          return (0, o.assertInt32)(e), e = (e << 1 ^ e >> 31) >>> 0, (0, r.varint32write)(e, this.buf), this;
        }
        sfixed64(e) {
          let t = new Uint8Array(8),
            n = new DataView(t.buffer),
            r = i.protoInt64.enc(e);
          return n.setInt32(0, r.lo, !0), n.setInt32(4, r.hi, !0), this.raw(t);
        }
        fixed64(e) {
          let t = new Uint8Array(8),
            n = new DataView(t.buffer),
            r = i.protoInt64.uEnc(e);
          return n.setInt32(0, r.lo, !0), n.setInt32(4, r.hi, !0), this.raw(t);
        }
        int64(e) {
          let t = i.protoInt64.enc(e);
          return (0, r.varint64write)(t.lo, t.hi, this.buf), this;
        }
        sint64(e) {
          let t = i.protoInt64.enc(e),
            n = t.hi >> 31,
            o = t.lo << 1 ^ n,
            s = (t.hi << 1 | t.lo >>> 31) ^ n;
          return (0, r.varint64write)(o, s, this.buf), this;
        }
        uint64(e) {
          let t = i.protoInt64.uEnc(e);
          return (0, r.varint64write)(t.lo, t.hi, this.buf), this;
        }
      };
      t.BinaryReader = class {
        constructor(e, t) {
          this.varint64 = r.varint64read, this.uint32 = r.varint32read, this.buf = e, this.len = e.length, this.pos = 0, this.view = new DataView(e.buffer, e.byteOffset, e.byteLength), this.textDecoder = null != t ? t : new TextDecoder();
        }
        tag() {
          let e = this.uint32(),
            t = e >>> 3,
            n = 7 & e;
          if (t <= 0 || n < 0 || n > 5) throw new Error("illegal tag: field no " + t + " wire type " + n);
          return [t, n];
        }
        skip(e, t) {
          let n = this.pos;
          switch (e) {
            case s.Varint:
              for (; 128 & this.buf[this.pos++];);
              break;
            case s.Bit64:
              this.pos += 4;
            case s.Bit32:
              this.pos += 4;
              break;
            case s.LengthDelimited:
              let n = this.uint32();
              this.pos += n;
              break;
            case s.StartGroup:
              for (;;) {
                const [e, n] = this.tag();
                if (n === s.EndGroup) {
                  if (void 0 !== t && e !== t) throw new Error("invalid end group tag");
                  break;
                }
                this.skip(n, e);
              }
              break;
            default:
              throw new Error("cant skip wire type " + e);
          }
          return this.assertBounds(), this.buf.subarray(n, this.pos);
        }
        assertBounds() {
          if (this.pos > this.len) throw new RangeError("premature EOF");
        }
        int32() {
          return 0 | this.uint32();
        }
        sint32() {
          let e = this.uint32();
          return e >>> 1 ^ -(1 & e);
        }
        int64() {
          return i.protoInt64.dec(...this.varint64());
        }
        uint64() {
          return i.protoInt64.uDec(...this.varint64());
        }
        sint64() {
          let [e, t] = this.varint64(),
            n = -(1 & e);
          return e = (e >>> 1 | (1 & t) << 31) ^ n, t = t >>> 1 ^ n, i.protoInt64.dec(e, t);
        }
        bool() {
          let [e, t] = this.varint64();
          return 0 !== e || 0 !== t;
        }
        fixed32() {
          return this.view.getUint32((this.pos += 4) - 4, !0);
        }
        sfixed32() {
          return this.view.getInt32((this.pos += 4) - 4, !0);
        }
        fixed64() {
          return i.protoInt64.uDec(this.sfixed32(), this.sfixed32());
        }
        sfixed64() {
          return i.protoInt64.dec(this.sfixed32(), this.sfixed32());
        }
        float() {
          return this.view.getFloat32((this.pos += 4) - 4, !0);
        }
        double() {
          return this.view.getFloat64((this.pos += 8) - 8, !0);
        }
        bytes() {
          let e = this.uint32(),
            t = this.pos;
          return this.pos += e, this.assertBounds(), this.buf.subarray(t, t + e);
        }
        string() {
          return this.textDecoder.decode(this.bytes());
        }
      };
    },
    6667(e, t, n) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.codegenInfo = void 0;
      const r = n(2883),
        o = n(3721),
        i = n(4498),
        s = n(9125),
        a = "@bufbuild/protobuf";
      t.codegenInfo = {
        packageName: "@bufbuild/protobuf",
        localName: r.localName,
        reifyWkt: s.reifyWkt,
        getUnwrappedFieldType: o.getUnwrappedFieldType,
        scalarDefaultValue: i.scalarZeroValue,
        scalarZeroValue: i.scalarZeroValue,
        safeIdentifier: r.safeIdentifier,
        safeObjectProperty: r.safeObjectProperty,
        symbols: {
          proto2: {
            typeOnly: !1,
            privateImportPath: "./proto2.js",
            publicImportPath: a
          },
          proto3: {
            typeOnly: !1,
            privateImportPath: "./proto3.js",
            publicImportPath: a
          },
          Message: {
            typeOnly: !1,
            privateImportPath: "./message.js",
            publicImportPath: a
          },
          PartialMessage: {
            typeOnly: !0,
            privateImportPath: "./message.js",
            publicImportPath: a
          },
          PlainMessage: {
            typeOnly: !0,
            privateImportPath: "./message.js",
            publicImportPath: a
          },
          FieldList: {
            typeOnly: !0,
            privateImportPath: "./field-list.js",
            publicImportPath: a
          },
          MessageType: {
            typeOnly: !0,
            privateImportPath: "./message-type.js",
            publicImportPath: a
          },
          Extension: {
            typeOnly: !0,
            privateImportPath: "./extension.js",
            publicImportPath: a
          },
          BinaryReadOptions: {
            typeOnly: !0,
            privateImportPath: "./binary-format.js",
            publicImportPath: a
          },
          BinaryWriteOptions: {
            typeOnly: !0,
            privateImportPath: "./binary-format.js",
            publicImportPath: a
          },
          JsonReadOptions: {
            typeOnly: !0,
            privateImportPath: "./json-format.js",
            publicImportPath: a
          },
          JsonWriteOptions: {
            typeOnly: !0,
            privateImportPath: "./json-format.js",
            publicImportPath: a
          },
          JsonValue: {
            typeOnly: !0,
            privateImportPath: "./json-format.js",
            publicImportPath: a
          },
          JsonObject: {
            typeOnly: !0,
            privateImportPath: "./json-format.js",
            publicImportPath: a
          },
          protoDouble: {
            typeOnly: !1,
            privateImportPath: "./proto-double.js",
            publicImportPath: a
          },
          protoInt64: {
            typeOnly: !1,
            privateImportPath: "./proto-int64.js",
            publicImportPath: a
          },
          ScalarType: {
            typeOnly: !1,
            privateImportPath: "./scalar.js",
            publicImportPath: a
          },
          LongType: {
            typeOnly: !1,
            privateImportPath: "./scalar.js",
            publicImportPath: a
          },
          MethodKind: {
            typeOnly: !1,
            privateImportPath: "./service-type.js",
            publicImportPath: a
          },
          MethodIdempotency: {
            typeOnly: !1,
            privateImportPath: "./service-type.js",
            publicImportPath: a
          },
          IMessageTypeRegistry: {
            typeOnly: !0,
            privateImportPath: "./type-registry.js",
            publicImportPath: a
          }
        },
        wktSourceFiles: ["google/protobuf/compiler/plugin.proto", "google/protobuf/any.proto", "google/protobuf/api.proto", "google/protobuf/descriptor.proto", "google/protobuf/duration.proto", "google/protobuf/empty.proto", "google/protobuf/field_mask.proto", "google/protobuf/source_context.proto", "google/protobuf/struct.proto", "google/protobuf/timestamp.proto", "google/protobuf/type.proto", "google/protobuf/wrappers.proto"]
      };
    }