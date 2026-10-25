5606(t, r) {
      "use strict";

      Object.defineProperty(r, "__esModule", {
        value: !0
      }), r.parseDate = function (t) {
        if (!t) return;
        const r = t.split(e);
        let n, s, i, o, a, u;
        for (let t = 0; t < r.length; t++) {
          const e = (r[t] ?? "").trim();
          if (e.length) {
            if (void 0 === i) {
              const t = g(e);
              if (t) {
                n = t[0], s = t[1], i = t[2];
                continue;
              }
            }
            if (void 0 === o) {
              const t = h(e, 1, 2, !0);
              if (void 0 !== t) {
                o = t;
                continue;
              }
            }
            if (void 0 === a) {
              const t = _(e);
              if (void 0 !== t) {
                a = t;
                continue;
              }
            }
            if (void 0 === u) {
              const t = h(e, 2, 4, !0);
              void 0 !== t && (u = t, u >= 70 && u <= 99 ? u += 1900 : u >= 0 && u <= 69 && (u += 2e3));
            }
          }
        }
        if (void 0 === o || void 0 === a || void 0 === u || void 0 === n || void 0 === s || void 0 === i || o < 1 || o > 31 || u < 1601 || n > 23 || s > 59 || i > 59) return;
        return new Date(Date.UTC(u, a, o, n, s, i));
      };
      const e = /[\x09\x20-\x2F\x3B-\x40\x5B-\x60\x7B-\x7E]/,
        n = 0,
        s = 1,
        i = 2,
        o = 3,
        a = 4,
        u = 5,
        c = 6,
        l = 7,
        m = 8,
        d = 9,
        f = 10,
        p = 11;
      function h(t, r, e, n) {
        let s = 0;
        for (; s < t.length;) {
          const r = t.charCodeAt(s);
          if (r <= 47 || r >= 58) break;
          s++;
        }
        if (!(s < r || s > e) && (n || s == t.length)) return parseInt(t.slice(0, s), 10);
      }
      function g(t) {
        const r = t.split(":"),
          e = [0, 0, 0];
        if (3 === r.length) {
          for (let t = 0; t < 3; t++) {
            const n = 2 == t,
              s = r[t];
            if (void 0 === s) return;
            const i = h(s, 1, 2, n);
            if (void 0 === i) return;
            e[t] = i;
          }
          return e;
        }
      }
      function _(t) {
        switch (t = String(t).slice(0, 3).toLowerCase()) {
          case "jan":
            return n;
          case "feb":
            return s;
          case "mar":
            return i;
          case "apr":
            return o;
          case "may":
            return a;
          case "jun":
            return u;
          case "jul":
            return c;
          case "aug":
            return l;
          case "sep":
            return m;
          case "oct":
            return d;
          case "nov":
            return f;
          case "dec":
            return p;
          default:
            return;
        }
      }
    },
    3176(t, r) {
      "use strict";

      Object.defineProperty(r, "__esModule", {
        value: !0
      }), r.permutePath = function (t) {
        if ("/" === t) return ["/"];
        const r = [t];
        for (; t.length > 1;) {
          const e = t.lastIndexOf("/");
          if (0 === e) break;
          t = t.slice(0, e), r.push(t);
        }
        return r.push("/"), r;
      };
    },
    6098(t, r, e) {
      "use strict";

      Object.defineProperty(r, "__esModule", {
        value: !0
      }), r.getPublicSuffix = function (t, r = {}) {
        r = {
          ...o,
          ...r
        };
        const e = t.split("."),
          a = e[e.length - 1],
          u = !!r.allowSpecialUseDomain,
          c = !!r.ignoreError;
        if (u && void 0 !== a && s.includes(a)) {
          if (e.length > 1) {
            return `${e[e.length - 2]}.${a}`;
          }
          if (i.includes(a)) return a;
        }
        if (!c && void 0 !== a && s.includes(a)) throw new Error(`Cookie has domain set to the public suffix "${a}" which is a special use domain. To allow this, configure your CookieJar with {allowSpecialUseDomain: true, rejectPublicSuffixes: false}.`);
        const l = (0, n.getDomain)(t, {
          allowIcannDomains: !0,
          allowPrivateDomains: !0
        });
        if (l) return l;
      };
      const n = e(389),
        s = ["local", "example", "invalid", "localhost", "test"],
        i = ["localhost", "invalid"],
        o = {
          allowSpecialUseDomain: !1,
          ignoreError: !1
        };
    },
    6218(t, r, e) {
      "use strict";

      Object.defineProperty(r, "__esModule", {
        value: !0
      }), r.MemoryCookieStore = void 0;
      const n = e(798),
        s = e(7204),
        i = e(6595),
        o = e(5779);
      class a extends i.Store {
        constructor() {
          super(), this.synchronous = !0, this.idx = Object.create(null);
        }
        findCookie(t, r, e, n) {
          const s = (0, o.createPromiseCallback)(n);
          if (null == t || null == r || null == e) return s.resolve(void 0);
          const i = this.idx[t]?.[r]?.[e];
          return s.resolve(i);
        }
        findCookies(t, r, e = !1, i) {
          "function" == typeof e && (i = e, e = !0);
          const a = [],
            u = (0, o.createPromiseCallback)(i);
          if (!t) return u.resolve([]);
          let c;
          c = r ? function (t) {
            for (const e in t) if ((0, n.pathMatch)(r, e)) {
              const r = t[e];
              for (const t in r) {
                const e = r[t];
                e && a.push(e);
              }
            }
          } : function (t) {
            for (const r in t) {
              const e = t[r];
              for (const t in e) {
                const r = e[t];
                r && a.push(r);
              }
            }
          };
          const l = (0, s.permuteDomain)(t, e) || [t],
            m = this.idx;
          return l.forEach(t => {
            const r = m[t];
            r && c(r);
          }), u.resolve(a);
        }
        putCookie(t, r) {
          const e = (0, o.createPromiseCallback)(r),
            {
              domain: n,
              path: s,
              key: i
            } = t;
          if (null == n || null == s || null == i) return e.resolve(void 0);
          const a = this.idx[n] ?? Object.create(null);
          this.idx[n] = a;
          const u = a[s] ?? Object.create(null);
          return a[s] = u, u[i] = t, e.resolve(void 0);
        }
        updateCookie(t, r, e) {
          if (!e) return this.putCookie(r);
          this.putCookie(r, e);
        }
        removeCookie(t, r, e, n) {
          const s = (0, o.createPromiseCallback)(n);
          return delete this.idx[t]?.[r]?.[e], s.resolve(void 0);
        }
        removeCookies(t, r, e) {
          const n = (0, o.createPromiseCallback)(e),
            s = this.idx[t];
          return s && (r ? delete s[r] : delete this.idx[t]), n.resolve(void 0);
        }
        removeAllCookies(t) {
          const r = (0, o.createPromiseCallback)(t);
          return this.idx = Object.create(null), r.resolve(void 0);
        }
        getAllCookies(t) {
          const r = (0, o.createPromiseCallback)(t),
            e = [],
            n = this.idx;
          return Object.keys(n).forEach(t => {
            const r = n[t] ?? {};
            Object.keys(r).forEach(t => {
              const n = r[t] ?? {};
              Object.keys(n).forEach(t => {
                const r = n[t];
                null != r && e.push(r);
              });
            });
          }), e.sort((t, r) => (t.creationIndex || 0) - (r.creationIndex || 0)), r.resolve(e);
        }
      }
      r.MemoryCookieStore = a;
    },
    798(t, r) {
      "use strict";

      Object.defineProperty(r, "__esModule", {
        value: !0
      }), r.pathMatch = function (t, r) {
        if (r === t) return !0;
        if (0 === t.indexOf(r)) {
          if ("/" === r[r.length - 1]) return !0;
          if (t.startsWith(r) && "/" === t[r.length]) return !0;
        }
        return !1;
      };
    },
    7204(t, r, e) {
      "use strict";

      Object.defineProperty(r, "__esModule", {
        value: !0
      }), r.permuteDomain = function (t, r) {
        const e = (0, n.getPublicSuffix)(t, {
          allowSpecialUseDomain: r
        });
        if (!e) return;
        if (e == t) return [t];
        "." == t.slice(-1) && (t = t.slice(0, -1));
        const s = t.slice(0, -(e.length + 1)).split(".").reverse();
        let i = e;
        const o = [i];
        for (; s.length;) {
          i = `${s.shift()}.${i}`, o.push(i);
        }
        return o;
      };
      const n = e(6098);
    },
    6595(t, r) {
      "use strict";

      Object.defineProperty(r, "__esModule", {
        value: !0
      }), r.Store = void 0;
      r.Store = class {
        constructor() {
          this.synchronous = !1;
        }
        findCookie(t, r, e, n) {
          throw new Error("findCookie is not implemented");
        }
        findCookies(t, r, e = !1, n) {
          throw new Error("findCookies is not implemented");
        }
        putCookie(t, r) {
          throw new Error("putCookie is not implemented");
        }
        updateCookie(t, r, e) {
          throw new Error("updateCookie is not implemented");
        }
        removeCookie(t, r, e, n) {
          throw new Error("removeCookie is not implemented");
        }
        removeCookies(t, r, e) {
          throw new Error("removeCookies is not implemented");
        }
        removeAllCookies(t) {
          throw new Error("removeAllCookies is not implemented");
        }
        getAllCookies(t) {
          throw new Error("getAllCookies is not implemented (therefore jar cannot be serialized)");
        }
      };
    },
    5779(t, r) {
      "use strict";

      r.safeToString = r.objectToString = void 0, r.createPromiseCallback = function (t) {
        let r, e, n;
        const s = new Promise((t, r) => {
          e = t, n = r;
        });
        r = "function" == typeof t ? (r, e) => {
          try {
            r ? t(r) : t(null, e);
          } catch (t) {
            n(t instanceof Error ? t : new Error());
          }
        } : (t, r) => {
          try {
            t ? n(t) : e(r);
          } catch (t) {
            n(t instanceof Error ? t : new Error());
          }
        };
        return {
          promise: s,
          callback: r,
          resolve: t => (r(null, t), s),
          reject: t => (r(t), s)
        };
      }, r.inOperator = function (t, r) {
        return t in r;
      };
      r.objectToString = t => Object.prototype.toString.call(t);
      const e = (t, n = new WeakSet()) => "object" != typeof t || null === t ? String(t) : "function" == typeof t.toString ? Array.isArray(t) ? ((t, n) => "function" != typeof t.join ? (0, r.objectToString)(t) : (n.add(t), t.map(t => null == t || n.has(t) ? "" : e(t, n)).join()))(t, n) : String(t) : (0, r.objectToString)(t);
      r.safeToString = t => e(t);
    },
    2715(t, r, e) {
      "use strict";

      Object.defineProperty(r, "__esModule", {
        value: !0
      }), r.ParameterError = void 0, r.isNonEmptyString = function (t) {
        return s(t) && "" !== t;
      }, r.isDate = function (t) {
        return t instanceof Date && o(t.getTime());
      }, r.isEmptyString = function (t) {
        return "" === t || t instanceof String && "" === t.toString();
      }, r.isString = s, r.isObject = i, r.isInteger = o, r.validate = function (t, r, e) {
        if (t) return;
        const s = "function" == typeof r ? r : void 0;
        let o = "function" == typeof r ? e : r;
        i(o) || (o = "[object Object]");
        const u = new a((0, n.safeToString)(o));
        if (!s) throw u;
        s(u);
      };
      const n = e(5779);
      function s(t) {
        return "string" == typeof t || t instanceof String;
      }
      function i(t) {
        return "[object Object]" === (0, n.objectToString)(t);
      }
      function o(t) {
        return "number" == typeof t && t % 1 == 0;
      }
      class a extends Error {}
      r.ParameterError = a;
    },
    9414(t, r) {
      "use strict";

      Object.defineProperty(r, "__esModule", {
        value: !0
      }), r.version = void 0, r.version = "5.1.2";
    },
    9796(t, r, e) {
      "use strict";

      const {
          EMPTY_BUFFER: n
        } = e(8864),
        s = Buffer[Symbol.species];
      function i(t, r, e, n, s) {
        for (let i = 0; i < s; i++) e[n + i] = t[i] ^ r[3 & i];
      }
      function o(t, r) {
        for (let e = 0; e < t.length; e++) t[e] ^= r[3 & e];
      }
      if (t.exports = {
        concat: function (t, r) {
          if (0 === t.length) return n;
          if (1 === t.length) return t[0];
          const e = Buffer.allocUnsafe(r);
          let i = 0;
          for (let r = 0; r < t.length; r++) {
            const n = t[r];
            e.set(n, i), i += n.length;
          }
          return i < r ? new s(e.buffer, e.byteOffset, i) : e;
        },
        mask: i,
        toArrayBuffer: function (t) {
          return t.length === t.buffer.byteLength ? t.buffer : t.buffer.slice(t.byteOffset, t.byteOffset + t.length);
        },
        toBuffer: function t(r) {
          if (t.readOnly = !0, Buffer.isBuffer(r)) return r;
          let e;
          return r instanceof ArrayBuffer ? e = new s(r) : ArrayBuffer.isView(r) ? e = new s(r.buffer, r.byteOffset, r.byteLength) : (e = Buffer.from(r), t.readOnly = !1), e;
        },
        unmask: o
      }, !process.env.WS_NO_BUFFER_UTIL) try {
        const r = e(1962);
        t.exports.mask = function (t, e, n, s, o) {
          o < 48 ? i(t, e, n, s, o) : r.mask(t, e, n, s, o);
        }, t.exports.unmask = function (t, e) {
          t.length < 32 ? o(t, e) : r.unmask(t, e);
        };
      } catch (t) {}
    },
    8864(t) {
      "use strict";

      const r = ["nodebuffer", "arraybuffer", "fragments"],
        e = "undefined" != typeof Blob;
      e && r.push("blob"), t.exports = {
        BINARY_TYPES: r,
        CLOSE_TIMEOUT: 3e4,
        EMPTY_BUFFER: Buffer.alloc(0),
        GUID: "258EAFA5-E914-47DA-95CA-C5AB0DC85B11",
        hasBlob: e,
        kForOnEventAttribute: Symbol("kIsForOnEventAttribute"),
        kListener: Symbol("kListener"),
        kStatusCode: Symbol("status-code"),
        kWebSocket: Symbol("websocket"),
        NOOP: () => {}
      };
    },
    6555(t, r, e) {
      "use strict";

      const {
          kForOnEventAttribute: n,
          kListener: s
        } = e(8864),
        i = Symbol("kCode"),
        o = Symbol("kData"),
        a = Symbol("kError"),
        u = Symbol("kMessage"),
        c = Symbol("kReason"),
        l = Symbol("kTarget"),
        m = Symbol("kType"),
        d = Symbol("kWasClean");
      class f {
        constructor(t) {
          this[l] = null, this[m] = t;
        }
        get target() {
          return this[l];
        }
        get type() {
          return this[m];
        }
      }
      Object.defineProperty(f.prototype, "target", {
        enumerable: !0
      }), Object.defineProperty(f.prototype, "type", {
        enumerable: !0
      });
      class p extends f {
        constructor(t, r = {}) {
          super(t), this[i] = void 0 === r.code ? 0 : r.code, this[c] = void 0 === r.reason ? "" : r.reason, this[d] = void 0 !== r.wasClean && r.wasClean;
        }
        get code() {
          return this[i];
        }
        get reason() {
          return this[c];
        }
        get wasClean() {
          return this[d];
        }
      }
      Object.defineProperty(p.prototype, "code", {
        enumerable: !0
      }), Object.defineProperty(p.prototype, "reason", {
        enumerable: !0
      }), Object.defineProperty(p.prototype, "wasClean", {
        enumerable: !0
      });
      class h extends f {
        constructor(t, r = {}) {
          super(t), this[a] = void 0 === r.error ? null : r.error, this[u] = void 0 === r.message ? "" : r.message;
        }
        get error() {
          return this[a];
        }
        get message() {
          return this[u];
        }
      }
      Object.defineProperty(h.prototype, "error", {
        enumerable: !0
      }), Object.defineProperty(h.prototype, "message", {
        enumerable: !0
      });
      class g extends f {
        constructor(t, r = {}) {
          super(t), this[o] = void 0 === r.data ? null : r.data;
        }
        get data() {
          return this[o];
        }
      }
      Object.defineProperty(g.prototype, "data", {
        enumerable: !0
      });
      const _ = {
        addEventListener(t, r, e = {}) {
          for (const i of this.listeners(t)) if (!e[n] && i[s] === r && !i[n]) return;
          let i;
          if ("message" === t) i = function (t, e) {
            const n = new g("message", {
              data: e ? t : t.toString()
            });
            n[l] = this, y(r, this, n);
          };else if ("close" === t) i = function (t, e) {
            const n = new p("close", {
              code: t,
              reason: e.toString(),
              wasClean: this._closeFrameReceived && this._closeFrameSent
            });
            n[l] = this, y(r, this, n);
          };else if ("error" === t) i = function (t) {
            const e = new h("error", {
              error: t,
              message: t.message
            });
            e[l] = this, y(r, this, e);
          };else {
            if ("open" !== t) return;
            i = function () {
              const t = new f("open");
              t[l] = this, y(r, this, t);
            };
          }
          i[n] = !!e[n], i[s] = r, e.once ? this.once(t, i) : this.on(t, i);
        },
        removeEventListener(t, r) {
          for (const e of this.listeners(t)) if (e[s] === r && !e[n]) {
            this.removeListener(t, e);
            break;
          }
        }
      };
      function y(t, r, e) {
        "object" == typeof t && t.handleEvent ? t.handleEvent.call(t, e) : t.call(r, e);
      }
      t.exports = {
        CloseEvent: p,
        ErrorEvent: h,
        Event: f,
        EventTarget: _,
        MessageEvent: g
      };
    },
    7592(t, r, e) {
      "use strict";

      const {
        tokenChars: n
      } = e(6818);
      function s(t, r, e) {
        void 0 === t[r] ? t[r] = [e] : t[r].push(e);
      }
      t.exports = {
        format: function (t) {
          return Object.keys(t).map(r => {
            let e = t[r];
            return Array.isArray(e) || (e = [e]), e.map(t => [r].concat(Object.keys(t).map(r => {
              let e = t[r];
              return Array.isArray(e) || (e = [e]), e.map(t => !0 === t ? r : `${r}=${t}`).join("; ");
            })).join("; ")).join(", ");
          }).join(", ");
        },
        parse: function (t) {
          const r = Object.create(null);
          let e,
            i,
            o = Object.create(null),
            a = !1,
            u = !1,
            c = !1,
            l = -1,
            m = -1,
            d = -1,
            f = 0;
          for (; f < t.length; f++) if (m = t.charCodeAt(f), void 0 === e) {
            if (-1 === d && 1 === n[m]) -1 === l && (l = f);else if (0 === f || 32 !== m && 9 !== m) {
              if (59 !== m && 44 !== m) throw new SyntaxError(`Unexpected character at index ${f}`);
              {
                if (-1 === l) throw new SyntaxError(`Unexpected character at index ${f}`);
                -1 === d && (d = f);
                const n = t.slice(l, d);
                44 === m ? (s(r, n, o), o = Object.create(null)) : e = n, l = d = -1;
              }
            } else -1 === d && -1 !== l && (d = f);
          } else if (void 0 === i) {
            if (-1 === d && 1 === n[m]) -1 === l && (l = f);else if (32 === m || 9 === m) -1 === d && -1 !== l && (d = f);else if (59 === m || 44 === m) {
              if (-1 === l) throw new SyntaxError(`Unexpected character at index ${f}`);
              -1 === d && (d = f), s(o, t.slice(l, d), !0), 44 === m && (s(r, e, o), o = Object.create(null), e = void 0), l = d = -1;
            } else {
              if (61 !== m || -1 === l || -1 !== d) throw new SyntaxError(`Unexpected character at index ${f}`);
              i = t.slice(l, f), l = d = -1;
            }
          } else if (u) {
            if (1 !== n[m]) throw new SyntaxError(`Unexpected character at index ${f}`);
            -1 === l ? l = f : a || (a = !0), u = !1;
          } else if (c) {
            if (1 === n[m]) -1 === l && (l = f);else if (34 === m && -1 !== l) c = !1, d = f;else {
              if (92 !== m) throw new SyntaxError(`Unexpected character at index ${f}`);
              u = !0;
            }
          } else if (34 === m && 61 === t.charCodeAt(f - 1)) c = !0;else if (-1 === d && 1 === n[m]) -1 === l && (l = f);else if (-1 === l || 32 !== m && 9 !== m) {
            if (59 !== m && 44 !== m) throw new SyntaxError(`Unexpected character at index ${f}`);
            {
              if (-1 === l) throw new SyntaxError(`Unexpected character at index ${f}`);
              -1 === d && (d = f);
              let n = t.slice(l, d);
              a && (n = n.replace(/\\/g, ""), a = !1), s(o, i, n), 44 === m && (s(r, e, o), o = Object.create(null), e = void 0), i = void 0, l = d = -1;
            }
          } else -1 === d && (d = f);
          if (-1 === l || c || 32 === m || 9 === m) throw new SyntaxError("Unexpected end of input");
          -1 === d && (d = f);
          const p = t.slice(l, d);
          return void 0 === e ? s(r, p, o) : (void 0 === i ? s(o, p, !0) : s(o, i, a ? p.replace(/\\/g, "") : p), s(r, e, o)), r;
        }
      };
    },
    9597(t) {
      "use strict";

      const r = Symbol("kDone"),
        e = Symbol("kRun");
      t.exports = class {
        constructor(t) {
          this[r] = () => {
            this.pending--, this[e]();
          }, this.concurrency = t || 1 / 0, this.jobs = [], this.pending = 0;
        }
        add(t) {
          this.jobs.push(t), this[e]();
        }
        [e]() {
          if (this.pending !== this.concurrency && this.jobs.length) {
            const t = this.jobs.shift();
            this.pending++, t(this[r]);
          }
        }
      };
    },
    1293(t, r, e) {
      "use strict";

      const n = e(3106),
        s = e(9796),
        i = e(9597),
        {
          kStatusCode: o
        } = e(8864),
        a = Buffer[Symbol.species],
        u = Buffer.from([0, 0, 255, 255]),
        c = Symbol("permessage-deflate"),
        l = Symbol("total-length"),
        m = Symbol("callback"),
        d = Symbol("buffers"),
        f = Symbol("error");
      let p;
      function h(t) {
        this[d].push(t), this[l] += t.length;
      }
      function g(t) {
        this[l] += t.length, this[c]._maxPayload < 1 || this[l] <= this[c]._maxPayload ? this[d].push(t) : (this[f] = new RangeError("Max payload size exceeded"), this[f].code = "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH", this[f][o] = 1009, this.removeListener("data", g), this.reset());
      }
      function _(t) {
        this[c]._inflate = null, this[f] ? this[m](this[f]) : (t[o] = 1007, this[m](t));
      }
      t.exports = class {
        constructor(t) {
          if (this._options = t || {}, this._threshold = void 0 !== this._options.threshold ? this._options.threshold : 1024, this._maxPayload = 0 | this._options.maxPayload, this._isServer = !!this._options.isServer, this._deflate = null, this._inflate = null, this.params = null, !p) {
            const t = void 0 !== this._options.concurrencyLimit ? this._options.concurrencyLimit : 10;
            p = new i(t);
          }
        }
        static get extensionName() {
          return "permessage-deflate";
        }
        offer() {
          const t = {};
          return this._options.serverNoContextTakeover && (t.server_no_context_takeover = !0), this._options.clientNoContextTakeover && (t.client_no_context_takeover = !0), this._options.serverMaxWindowBits && (t.server_max_window_bits = this._options.serverMaxWindowBits), this._options.clientMaxWindowBits ? t.client_max_window_bits = this._options.clientMaxWindowBits : null == this._options.clientMaxWindowBits && (t.client_max_window_bits = !0), t;
        }
        accept(t) {
          return t = this.normalizeParams(t), this.params = this._isServer ? this.acceptAsServer(t) : this.acceptAsClient(t), this.params;
        }
        cleanup() {
          if (this._inflate && (this._inflate.close(), this._inflate = null), this._deflate) {
            const t = this._deflate[m];
            this._deflate.close(), this._deflate = null, t && t(new Error("The deflate stream was closed while data was being processed"));
          }
        }
        acceptAsServer(t) {
          const r = this._options,
            e = t.find(t => !(!1 === r.serverNoContextTakeover && t.server_no_context_takeover || t.server_max_window_bits && (!1 === r.serverMaxWindowBits || "number" == typeof r.serverMaxWindowBits && r.serverMaxWindowBits > t.server_max_window_bits) || "number" == typeof r.clientMaxWindowBits && ("number" == typeof t.client_max_window_bits ? r.clientMaxWindowBits > t.client_max_window_bits : !t.client_max_window_bits)));
          if (!e) throw new Error("None of the extension offers can be accepted");
          return r.serverNoContextTakeover && (e.server_no_context_takeover = !0), r.clientNoContextTakeover && (e.client_no_context_takeover = !0), "number" == typeof r.serverMaxWindowBits && (e.server_max_window_bits = r.serverMaxWindowBits), "number" == typeof r.clientMaxWindowBits ? e.client_max_window_bits = r.clientMaxWindowBits : !0 !== e.client_max_window_bits && !1 !== r.clientMaxWindowBits || delete e.client_max_window_bits, e;
        }
        acceptAsClient(t) {
          const r = t[0];
          if (!1 === this._options.clientNoContextTakeover && r.client_no_context_takeover) throw new Error('Unexpected parameter "client_no_context_takeover"');
          if (r.client_max_window_bits) {
            if (!1 === this._options.clientMaxWindowBits || "number" == typeof this._options.clientMaxWindowBits && r.client_max_window_bits > this._options.clientMaxWindowBits) throw new Error('Unexpected or invalid parameter "client_max_window_bits"');
          } else "number" == typeof this._options.clientMaxWindowBits && (r.client_max_window_bits = this._options.clientMaxWindowBits);
          return r;
        }
        normalizeParams(t) {
          return t.forEach(t => {
            Object.keys(t).forEach(r => {
              let e = t[r];
              if (e.length > 1) throw new Error(`Parameter "${r}" must have only a single value`);
              if (e = e[0], "client_max_window_bits" === r) {
                if (!0 !== e) {
                  const t = +e;
                  if (!Number.isInteger(t) || t < 8 || t > 15) throw new TypeError(`Invalid value for parameter "${r}": ${e}`);
                  e = t;
                } else if (!this._isServer) throw new TypeError(`Invalid value for parameter "${r}": ${e}`);
              } else if ("server_max_window_bits" === r) {
                const t = +e;
                if (!Number.isInteger(t) || t < 8 || t > 15) throw new TypeError(`Invalid value for parameter "${r}": ${e}`);
                e = t;
              } else {
                if ("client_no_context_takeover" !== r && "server_no_context_takeover" !== r) throw new Error(`Unknown parameter "${r}"`);
                if (!0 !== e) throw new TypeError(`Invalid value for parameter "${r}": ${e}`);
              }
              t[r] = e;
            });
          }), t;
        }
        decompress(t, r, e) {
          p.add(n => {
            this._decompress(t, r, (t, r) => {
              n(), e(t, r);
            });
          });
        }
        compress(t, r, e) {
          p.add(n => {
            this._compress(t, r, (t, r) => {
              n(), e(t, r);
            });
          });
        }
        _decompress(t, r, e) {
          const i = this._isServer ? "client" : "server";
          if (!this._inflate) {
            const t = `${i}_max_window_bits`,
              r = "number" != typeof this.params[t] ? n.Z_DEFAULT_WINDOWBITS : this.params[t];
            this._inflate = n.createInflateRaw({
              ...this._options.zlibInflateOptions,
              windowBits: r
            }), this._inflate[c] = this, this._inflate[l] = 0, this._inflate[d] = [], this._inflate.on("error", _), this._inflate.on("data", g);
          }
          this._inflate[m] = e, this._inflate.write(t), r && this._inflate.write(u), this._inflate.flush(() => {
            const t = this._inflate[f];
            if (t) return this._inflate.close(), this._inflate = null, void e(t);
            const n = s.concat(this._inflate[d], this._inflate[l]);
            this._inflate._readableState.endEmitted ? (this._inflate.close(), this._inflate = null) : (this._inflate[l] = 0, this._inflate[d] = [], r && this.params[`${i}_no_context_takeover`] && this._inflate.reset()), e(null, n);
          });
        }
        _compress(t, r, e) {
          const i = this._isServer ? "server" : "client";
          if (!this._deflate) {
            const t = `${i}_max_window_bits`,
              r = "number" != typeof this.params[t] ? n.Z_DEFAULT_WINDOWBITS : this.params[t];
            this._deflate = n.createDeflateRaw({
              ...this._options.zlibDeflateOptions,
              windowBits: r
            }), this._deflate[l] = 0, this._deflate[d] = [], this._deflate.on("data", h);
          }
          this._deflate[m] = e, this._deflate.write(t), this._deflate.flush(n.Z_SYNC_FLUSH, () => {
            if (!this._deflate) return;
            let t = s.concat(this._deflate[d], this._deflate[l]);
            r && (t = new a(t.buffer, t.byteOffset, t.length - 4)), this._deflate[m] = null, this._deflate[l] = 0, this._deflate[d] = [], r && this.params[`${i}_no_context_takeover`] && this._deflate.reset(), e(null, t);
          });
        }
      };
    }