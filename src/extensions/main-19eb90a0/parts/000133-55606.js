55606(e, t) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.parseDate = function (e) {
        if (!e) return;
        const t = e.split(r);
        let n, s, o, i, a, c;
        for (let e = 0; e < t.length; e++) {
          const r = (t[e] ?? "").trim();
          if (r.length) {
            if (void 0 === o) {
              const e = g(r);
              if (e) {
                n = e[0], s = e[1], o = e[2];
                continue;
              }
            }
            if (void 0 === i) {
              const e = f(r, 1, 2, !0);
              if (void 0 !== e) {
                i = e;
                continue;
              }
            }
            if (void 0 === a) {
              const e = y(r);
              if (void 0 !== e) {
                a = e;
                continue;
              }
            }
            if (void 0 === c) {
              const e = f(r, 2, 4, !0);
              void 0 !== e && (c = e, c >= 70 && c <= 99 ? c += 1900 : c >= 0 && c <= 69 && (c += 2e3));
            }
          }
        }
        if (void 0 === i || void 0 === a || void 0 === c || void 0 === n || void 0 === s || void 0 === o || i < 1 || i > 31 || c < 1601 || n > 23 || s > 59 || o > 59) return;
        return new Date(Date.UTC(c, a, i, n, s, o));
      };
      const r = /[\x09\x20-\x2F\x3B-\x40\x5B-\x60\x7B-\x7E]/,
        n = 0,
        s = 1,
        o = 2,
        i = 3,
        a = 4,
        c = 5,
        l = 6,
        u = 7,
        d = 8,
        p = 9,
        m = 10,
        h = 11;
      function f(e, t, r, n) {
        let s = 0;
        for (; s < e.length;) {
          const t = e.charCodeAt(s);
          if (t <= 47 || t >= 58) break;
          s++;
        }
        if (!(s < t || s > r) && (n || s == e.length)) return parseInt(e.slice(0, s), 10);
      }
      function g(e) {
        const t = e.split(":"),
          r = [0, 0, 0];
        if (3 === t.length) {
          for (let e = 0; e < 3; e++) {
            const n = 2 == e,
              s = t[e];
            if (void 0 === s) return;
            const o = f(s, 1, 2, n);
            if (void 0 === o) return;
            r[e] = o;
          }
          return r;
        }
      }
      function y(e) {
        switch (e = String(e).slice(0, 3).toLowerCase()) {
          case "jan":
            return n;
          case "feb":
            return s;
          case "mar":
            return o;
          case "apr":
            return i;
          case "may":
            return a;
          case "jun":
            return c;
          case "jul":
            return l;
          case "aug":
            return u;
          case "sep":
            return d;
          case "oct":
            return p;
          case "nov":
            return m;
          case "dec":
            return h;
          default:
            return;
        }
      }
    },
    73176(e, t) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.permutePath = function (e) {
        if ("/" === e) return ["/"];
        const t = [e];
        for (; e.length > 1;) {
          const r = e.lastIndexOf("/");
          if (0 === r) break;
          e = e.slice(0, r), t.push(e);
        }
        return t.push("/"), t;
      };
    },
    16098(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.getPublicSuffix = function (e, t = {}) {
        t = {
          ...i,
          ...t
        };
        const r = e.split("."),
          a = r[r.length - 1],
          c = !!t.allowSpecialUseDomain,
          l = !!t.ignoreError;
        if (c && void 0 !== a && s.includes(a)) {
          if (r.length > 1) {
            return `${r[r.length - 2]}.${a}`;
          }
          if (o.includes(a)) return a;
        }
        if (!l && void 0 !== a && s.includes(a)) throw new Error(`Cookie has domain set to the public suffix "${a}" which is a special use domain. To allow this, configure your CookieJar with {allowSpecialUseDomain: true, rejectPublicSuffixes: false}.`);
        const u = (0, n.getDomain)(e, {
          allowIcannDomains: !0,
          allowPrivateDomains: !0
        });
        if (u) return u;
      };
      const n = r(30389),
        s = ["local", "example", "invalid", "localhost", "test"],
        o = ["localhost", "invalid"],
        i = {
          allowSpecialUseDomain: !1,
          ignoreError: !1
        };
    },
    56218(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.MemoryCookieStore = void 0;
      const n = r(80798),
        s = r(47204),
        o = r(46595),
        i = r(95779);
      class a extends o.Store {
        constructor() {
          super(), this.synchronous = !0, this.idx = Object.create(null);
        }
        findCookie(e, t, r, n) {
          const s = (0, i.createPromiseCallback)(n);
          if (null == e || null == t || null == r) return s.resolve(void 0);
          const o = this.idx[e]?.[t]?.[r];
          return s.resolve(o);
        }
        findCookies(e, t, r = !1, o) {
          "function" == typeof r && (o = r, r = !0);
          const a = [],
            c = (0, i.createPromiseCallback)(o);
          if (!e) return c.resolve([]);
          let l;
          l = t ? function (e) {
            for (const r in e) if ((0, n.pathMatch)(t, r)) {
              const t = e[r];
              for (const e in t) {
                const r = t[e];
                r && a.push(r);
              }
            }
          } : function (e) {
            for (const t in e) {
              const r = e[t];
              for (const e in r) {
                const t = r[e];
                t && a.push(t);
              }
            }
          };
          const u = (0, s.permuteDomain)(e, r) || [e],
            d = this.idx;
          return u.forEach(e => {
            const t = d[e];
            t && l(t);
          }), c.resolve(a);
        }
        putCookie(e, t) {
          const r = (0, i.createPromiseCallback)(t),
            {
              domain: n,
              path: s,
              key: o
            } = e;
          if (null == n || null == s || null == o) return r.resolve(void 0);
          const a = this.idx[n] ?? Object.create(null);
          this.idx[n] = a;
          const c = a[s] ?? Object.create(null);
          return a[s] = c, c[o] = e, r.resolve(void 0);
        }
        updateCookie(e, t, r) {
          if (!r) return this.putCookie(t);
          this.putCookie(t, r);
        }
        removeCookie(e, t, r, n) {
          const s = (0, i.createPromiseCallback)(n);
          return delete this.idx[e]?.[t]?.[r], s.resolve(void 0);
        }
        removeCookies(e, t, r) {
          const n = (0, i.createPromiseCallback)(r),
            s = this.idx[e];
          return s && (t ? delete s[t] : delete this.idx[e]), n.resolve(void 0);
        }
        removeAllCookies(e) {
          const t = (0, i.createPromiseCallback)(e);
          return this.idx = Object.create(null), t.resolve(void 0);
        }
        getAllCookies(e) {
          const t = (0, i.createPromiseCallback)(e),
            r = [],
            n = this.idx;
          return Object.keys(n).forEach(e => {
            const t = n[e] ?? {};
            Object.keys(t).forEach(e => {
              const n = t[e] ?? {};
              Object.keys(n).forEach(e => {
                const t = n[e];
                null != t && r.push(t);
              });
            });
          }), r.sort((e, t) => (e.creationIndex || 0) - (t.creationIndex || 0)), t.resolve(r);
        }
      }
      t.MemoryCookieStore = a;
    },
    80798(e, t) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.pathMatch = function (e, t) {
        if (t === e) return !0;
        if (0 === e.indexOf(t)) {
          if ("/" === t[t.length - 1]) return !0;
          if (e.startsWith(t) && "/" === e[t.length]) return !0;
        }
        return !1;
      };
    },
    47204(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.permuteDomain = function (e, t) {
        const r = (0, n.getPublicSuffix)(e, {
          allowSpecialUseDomain: t
        });
        if (!r) return;
        if (r == e) return [e];
        "." == e.slice(-1) && (e = e.slice(0, -1));
        const s = e.slice(0, -(r.length + 1)).split(".").reverse();
        let o = r;
        const i = [o];
        for (; s.length;) {
          o = `${s.shift()}.${o}`, i.push(o);
        }
        return i;
      };
      const n = r(16098);
    },
    46595(e, t) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.Store = void 0;
      t.Store = class {
        constructor() {
          this.synchronous = !1;
        }
        findCookie(e, t, r, n) {
          throw new Error("findCookie is not implemented");
        }
        findCookies(e, t, r = !1, n) {
          throw new Error("findCookies is not implemented");
        }
        putCookie(e, t) {
          throw new Error("putCookie is not implemented");
        }
        updateCookie(e, t, r) {
          throw new Error("updateCookie is not implemented");
        }
        removeCookie(e, t, r, n) {
          throw new Error("removeCookie is not implemented");
        }
        removeCookies(e, t, r) {
          throw new Error("removeCookies is not implemented");
        }
        removeAllCookies(e) {
          throw new Error("removeAllCookies is not implemented");
        }
        getAllCookies(e) {
          throw new Error("getAllCookies is not implemented (therefore jar cannot be serialized)");
        }
      };
    },
    95779(e, t) {
      "use strict";

      t.safeToString = t.objectToString = void 0, t.createPromiseCallback = function (e) {
        let t, r, n;
        const s = new Promise((e, t) => {
          r = e, n = t;
        });
        t = "function" == typeof e ? (t, r) => {
          try {
            t ? e(t) : e(null, r);
          } catch (e) {
            n(e instanceof Error ? e : new Error());
          }
        } : (e, t) => {
          try {
            e ? n(e) : r(t);
          } catch (e) {
            n(e instanceof Error ? e : new Error());
          }
        };
        return {
          promise: s,
          callback: t,
          resolve: e => (t(null, e), s),
          reject: e => (t(e), s)
        };
      }, t.inOperator = function (e, t) {
        return e in t;
      };
      t.objectToString = e => Object.prototype.toString.call(e);
      const r = (e, n = new WeakSet()) => "object" != typeof e || null === e ? String(e) : "function" == typeof e.toString ? Array.isArray(e) ? ((e, n) => "function" != typeof e.join ? (0, t.objectToString)(e) : (n.add(e), e.map(e => null == e || n.has(e) ? "" : r(e, n)).join()))(e, n) : String(e) : (0, t.objectToString)(e);
      t.safeToString = e => r(e);
    },
    82715(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.ParameterError = void 0, t.isNonEmptyString = function (e) {
        return s(e) && "" !== e;
      }, t.isDate = function (e) {
        return e instanceof Date && i(e.getTime());
      }, t.isEmptyString = function (e) {
        return "" === e || e instanceof String && "" === e.toString();
      }, t.isString = s, t.isObject = o, t.isInteger = i, t.validate = function (e, t, r) {
        if (e) return;
        const s = "function" == typeof t ? t : void 0;
        let i = "function" == typeof t ? r : t;
        o(i) || (i = "[object Object]");
        const c = new a((0, n.safeToString)(i));
        if (!s) throw c;
        s(c);
      };
      const n = r(95779);
      function s(e) {
        return "string" == typeof e || e instanceof String;
      }
      function o(e) {
        return "[object Object]" === (0, n.objectToString)(e);
      }
      function i(e) {
        return "number" == typeof e && e % 1 == 0;
      }
      class a extends Error {}
      t.ParameterError = a;
    },
    19414(e, t) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.version = void 0, t.version = "5.1.2";
    },
    58796(e, t, r) {
      const n = "win32" === process.platform || "cygwin" === process.env.OSTYPE || "msys" === process.env.OSTYPE,
        s = r(16928),
        o = n ? ";" : ":",
        i = r(6181),
        a = e => Object.assign(new Error(`not found: ${e}`), {
          code: "ENOENT"
        }),
        c = (e, t) => {
          const r = t.colon || o,
            s = e.match(/\//) || n && e.match(/\\/) ? [""] : [...(n ? [process.cwd()] : []), ...(t.path || process.env.PATH || "").split(r)],
            i = n ? t.pathExt || process.env.PATHEXT || ".EXE;.CMD;.BAT;.COM" : "",
            a = n ? i.split(r) : [""];
          return n && -1 !== e.indexOf(".") && "" !== a[0] && a.unshift(""), {
            pathEnv: s,
            pathExt: a,
            pathExtExe: i
          };
        },
        l = (e, t, r) => {
          "function" == typeof t && (r = t, t = {}), t || (t = {});
          const {
              pathEnv: n,
              pathExt: o,
              pathExtExe: l
            } = c(e, t),
            u = [],
            d = r => new Promise((o, i) => {
              if (r === n.length) return t.all && u.length ? o(u) : i(a(e));
              const c = n[r],
                l = /^".*"$/.test(c) ? c.slice(1, -1) : c,
                d = s.join(l, e),
                m = !l && /^\.[\\\/]/.test(e) ? e.slice(0, 2) + d : d;
              o(p(m, r, 0));
            }),
            p = (e, r, n) => new Promise((s, a) => {
              if (n === o.length) return s(d(r + 1));
              const c = o[n];
              i(e + c, {
                pathExt: l
              }, (o, i) => {
                if (!o && i) {
                  if (!t.all) return s(e + c);
                  u.push(e + c);
                }
                return s(p(e, r, n + 1));
              });
            });
          return r ? d(0).then(e => r(null, e), r) : d(0);
        };
      e.exports = l, l.sync = (e, t) => {
        t = t || {};
        const {
            pathEnv: r,
            pathExt: n,
            pathExtExe: o
          } = c(e, t),
          l = [];
        for (let a = 0; a < r.length; a++) {
          const c = r[a],
            u = /^".*"$/.test(c) ? c.slice(1, -1) : c,
            d = s.join(u, e),
            p = !u && /^\.[\\\/]/.test(e) ? e.slice(0, 2) + d : d;
          for (let e = 0; e < n.length; e++) {
            const r = p + n[e];
            try {
              if (i.sync(r, {
                pathExt: o
              })) {
                if (!t.all) return r;
                l.push(r);
              }
            } catch (e) {}
          }
        }
        if (t.all && l.length) return l;
        if (t.nothrow) return null;
        throw a(e);
      };
    },
    10493(e, t, r) {
      const {
          isexe: n,
          sync: s
        } = r(99864),
        {
          join: o,
          delimiter: i,
          sep: a,
          posix: c
        } = r(16928),
        l = "win32" === process.platform,
        u = new RegExp(`[${c.sep}${a === c.sep ? "" : a}]`.replace(/(\\)/g, "\\$1")),
        d = new RegExp(`^\\.${u.source}`),
        p = e => Object.assign(new Error(`not found: ${e}`), {
          code: "ENOENT"
        }),
        m = (e, {
          path: t = process.env.PATH,
          pathExt: r = process.env.PATHEXT,
          delimiter: n = i
        }) => {
          const s = e.match(u) ? [""] : [...(l ? [process.cwd()] : []), ...(t || "").split(n)];
          if (l) {
            const t = r || [".EXE", ".CMD", ".BAT", ".COM"].join(n),
              o = t.split(n).flatMap(e => [e, e.toLowerCase()]);
            return e.includes(".") && "" !== o[0] && o.unshift(""), {
              pathEnv: s,
              pathExt: o,
              pathExtExe: t
            };
          }
          return {
            pathEnv: s,
            pathExt: [""]
          };
        },
        h = (e, t) => {
          const r = /^".*"$/.test(e) ? e.slice(1, -1) : e;
          return (!r && d.test(t) ? t.slice(0, 2) : "") + o(r, t);
        },
        f = async (e, t = {}) => {
          const {
              pathEnv: r,
              pathExt: s,
              pathExtExe: o
            } = m(e, t),
            i = [];
          for (const a of r) {
            const r = h(a, e);
            for (const e of s) {
              const s = r + e;
              if (await n(s, {
                pathExt: o,
                ignoreErrors: !0
              })) {
                if (!t.all) return s;
                i.push(s);
              }
            }
          }
          if (t.all && i.length) return i;
          if (t.nothrow) return null;
          throw p(e);
        };
      e.exports = f, f.sync = (e, t = {}) => {
        const {
            pathEnv: r,
            pathExt: n,
            pathExtExe: o
          } = m(e, t),
          i = [];
        for (const a of r) {
          const r = h(a, e);
          for (const e of n) {
            const n = r + e;
            if (s(n, {
              pathExt: o,
              ignoreErrors: !0
            })) {
              if (!t.all) return n;
              i.push(n);
            }
          }
        }
        if (t.all && i.length) return i;
        if (t.nothrow) return null;
        throw p(e);
      };
    },
    39796(e, t, r) {
      "use strict";

      const {
          EMPTY_BUFFER: n
        } = r(78864),
        s = Buffer[Symbol.species];
      function o(e, t, r, n, s) {
        for (let o = 0; o < s; o++) r[n + o] = e[o] ^ t[3 & o];
      }
      function i(e, t) {
        for (let r = 0; r < e.length; r++) e[r] ^= t[3 & r];
      }
      if (e.exports = {
        concat: function (e, t) {
          if (0 === e.length) return n;
          if (1 === e.length) return e[0];
          const r = Buffer.allocUnsafe(t);
          let o = 0;
          for (let t = 0; t < e.length; t++) {
            const n = e[t];
            r.set(n, o), o += n.length;
          }
          return o < t ? new s(r.buffer, r.byteOffset, o) : r;
        },
        mask: o,
        toArrayBuffer: function (e) {
          return e.length === e.buffer.byteLength ? e.buffer : e.buffer.slice(e.byteOffset, e.byteOffset + e.length);
        },
        toBuffer: function e(t) {
          if (e.readOnly = !0, Buffer.isBuffer(t)) return t;
          let r;
          return t instanceof ArrayBuffer ? r = new s(t) : ArrayBuffer.isView(t) ? r = new s(t.buffer, t.byteOffset, t.byteLength) : (r = Buffer.from(t), e.readOnly = !1), r;
        },
        unmask: i
      }, !process.env.WS_NO_BUFFER_UTIL) try {
        const t = r(1962);
        e.exports.mask = function (e, r, n, s, i) {
          i < 48 ? o(e, r, n, s, i) : t.mask(e, r, n, s, i);
        }, e.exports.unmask = function (e, r) {
          e.length < 32 ? i(e, r) : t.unmask(e, r);
        };
      } catch (e) {}
    },
    78864(e) {
      "use strict";

      const t = ["nodebuffer", "arraybuffer", "fragments"],
        r = "undefined" != typeof Blob;
      r && t.push("blob"), e.exports = {
        BINARY_TYPES: t,
        CLOSE_TIMEOUT: 3e4,
        EMPTY_BUFFER: Buffer.alloc(0),
        GUID: "258EAFA5-E914-47DA-95CA-C5AB0DC85B11",
        hasBlob: r,
        kForOnEventAttribute: Symbol("kIsForOnEventAttribute"),
        kListener: Symbol("kListener"),
        kStatusCode: Symbol("status-code"),
        kWebSocket: Symbol("websocket"),
        NOOP: () => {}
      };
    },
    86555(e, t, r) {
      "use strict";

      const {
          kForOnEventAttribute: n,
          kListener: s
        } = r(78864),
        o = Symbol("kCode"),
        i = Symbol("kData"),
        a = Symbol("kError"),
        c = Symbol("kMessage"),
        l = Symbol("kReason"),
        u = Symbol("kTarget"),
        d = Symbol("kType"),
        p = Symbol("kWasClean");
      class m {
        constructor(e) {
          this[u] = null, this[d] = e;
        }
        get target() {
          return this[u];
        }
        get type() {
          return this[d];
        }
      }
      Object.defineProperty(m.prototype, "target", {
        enumerable: !0
      }), Object.defineProperty(m.prototype, "type", {
        enumerable: !0
      });
      class h extends m {
        constructor(e, t = {}) {
          super(e), this[o] = void 0 === t.code ? 0 : t.code, this[l] = void 0 === t.reason ? "" : t.reason, this[p] = void 0 !== t.wasClean && t.wasClean;
        }
        get code() {
          return this[o];
        }
        get reason() {
          return this[l];
        }
        get wasClean() {
          return this[p];
        }
      }
      Object.defineProperty(h.prototype, "code", {
        enumerable: !0
      }), Object.defineProperty(h.prototype, "reason", {
        enumerable: !0
      }), Object.defineProperty(h.prototype, "wasClean", {
        enumerable: !0
      });
      class f extends m {
        constructor(e, t = {}) {
          super(e), this[a] = void 0 === t.error ? null : t.error, this[c] = void 0 === t.message ? "" : t.message;
        }
        get error() {
          return this[a];
        }
        get message() {
          return this[c];
        }
      }
      Object.defineProperty(f.prototype, "error", {
        enumerable: !0
      }), Object.defineProperty(f.prototype, "message", {
        enumerable: !0
      });
      class g extends m {
        constructor(e, t = {}) {
          super(e), this[i] = void 0 === t.data ? null : t.data;
        }
        get data() {
          return this[i];
        }
      }
      Object.defineProperty(g.prototype, "data", {
        enumerable: !0
      });
      const y = {
        addEventListener(e, t, r = {}) {
          for (const o of this.listeners(e)) if (!r[n] && o[s] === t && !o[n]) return;
          let o;
          if ("message" === e) o = function (e, r) {
            const n = new g("message", {
              data: r ? e : e.toString()
            });
            n[u] = this, w(t, this, n);
          };else if ("close" === e) o = function (e, r) {
            const n = new h("close", {
              code: e,
              reason: r.toString(),
              wasClean: this._closeFrameReceived && this._closeFrameSent
            });
            n[u] = this, w(t, this, n);
          };else if ("error" === e) o = function (e) {
            const r = new f("error", {
              error: e,
              message: e.message
            });
            r[u] = this, w(t, this, r);
          };else {
            if ("open" !== e) return;
            o = function () {
              const e = new m("open");
              e[u] = this, w(t, this, e);
            };
          }
          o[n] = !!r[n], o[s] = t, r.once ? this.once(e, o) : this.on(e, o);
        },
        removeEventListener(e, t) {
          for (const r of this.listeners(e)) if (r[s] === t && !r[n]) {
            this.removeListener(e, r);
            break;
          }
        }
      };
      function w(e, t, r) {
        "object" == typeof e && e.handleEvent ? e.handleEvent.call(e, r) : e.call(t, r);
      }
      e.exports = {
        CloseEvent: h,
        ErrorEvent: f,
        Event: m,
        EventTarget: y,
        MessageEvent: g
      };
    },
    67592(e, t, r) {
      "use strict";

      const {
        tokenChars: n
      } = r(16818);
      function s(e, t, r) {
        void 0 === e[t] ? e[t] = [r] : e[t].push(r);
      }
      e.exports = {
        format: function (e) {
          return Object.keys(e).map(t => {
            let r = e[t];
            return Array.isArray(r) || (r = [r]), r.map(e => [t].concat(Object.keys(e).map(t => {
              let r = e[t];
              return Array.isArray(r) || (r = [r]), r.map(e => !0 === e ? t : `${t}=${e}`).join("; ");
            })).join("; ")).join(", ");
          }).join(", ");
        },
        parse: function (e) {
          const t = Object.create(null);
          let r,
            o,
            i = Object.create(null),
            a = !1,
            c = !1,
            l = !1,
            u = -1,
            d = -1,
            p = -1,
            m = 0;
          for (; m < e.length; m++) if (d = e.charCodeAt(m), void 0 === r) {
            if (-1 === p && 1 === n[d]) -1 === u && (u = m);else if (0 === m || 32 !== d && 9 !== d) {
              if (59 !== d && 44 !== d) throw new SyntaxError(`Unexpected character at index ${m}`);
              {
                if (-1 === u) throw new SyntaxError(`Unexpected character at index ${m}`);
                -1 === p && (p = m);
                const n = e.slice(u, p);
                44 === d ? (s(t, n, i), i = Object.create(null)) : r = n, u = p = -1;
              }
            } else -1 === p && -1 !== u && (p = m);
          } else if (void 0 === o) {
            if (-1 === p && 1 === n[d]) -1 === u && (u = m);else if (32 === d || 9 === d) -1 === p && -1 !== u && (p = m);else if (59 === d || 44 === d) {
              if (-1 === u) throw new SyntaxError(`Unexpected character at index ${m}`);
              -1 === p && (p = m), s(i, e.slice(u, p), !0), 44 === d && (s(t, r, i), i = Object.create(null), r = void 0), u = p = -1;
            } else {
              if (61 !== d || -1 === u || -1 !== p) throw new SyntaxError(`Unexpected character at index ${m}`);
              o = e.slice(u, m), u = p = -1;
            }
          } else if (c) {
            if (1 !== n[d]) throw new SyntaxError(`Unexpected character at index ${m}`);
            -1 === u ? u = m : a || (a = !0), c = !1;
          } else if (l) {
            if (1 === n[d]) -1 === u && (u = m);else if (34 === d && -1 !== u) l = !1, p = m;else {
              if (92 !== d) throw new SyntaxError(`Unexpected character at index ${m}`);
              c = !0;
            }
          } else if (34 === d && 61 === e.charCodeAt(m - 1)) l = !0;else if (-1 === p && 1 === n[d]) -1 === u && (u = m);else if (-1 === u || 32 !== d && 9 !== d) {
            if (59 !== d && 44 !== d) throw new SyntaxError(`Unexpected character at index ${m}`);
            {
              if (-1 === u) throw new SyntaxError(`Unexpected character at index ${m}`);
              -1 === p && (p = m);
              let n = e.slice(u, p);
              a && (n = n.replace(/\\/g, ""), a = !1), s(i, o, n), 44 === d && (s(t, r, i), i = Object.create(null), r = void 0), o = void 0, u = p = -1;
            }
          } else -1 === p && (p = m);
          if (-1 === u || l || 32 === d || 9 === d) throw new SyntaxError("Unexpected end of input");
          -1 === p && (p = m);
          const h = e.slice(u, p);
          return void 0 === r ? s(t, h, i) : (void 0 === o ? s(i, h, !0) : s(i, o, a ? h.replace(/\\/g, "") : h), s(t, r, i)), t;
        }
      };
    },
    29597(e) {
      "use strict";

      const t = Symbol("kDone"),
        r = Symbol("kRun");
      e.exports = class {
        constructor(e) {
          this[t] = () => {
            this.pending--, this[r]();
          }, this.concurrency = e || 1 / 0, this.jobs = [], this.pending = 0;
        }
        add(e) {
          this.jobs.push(e), this[r]();
        }
        [r]() {
          if (this.pending !== this.concurrency && this.jobs.length) {
            const e = this.jobs.shift();
            this.pending++, e(this[t]);
          }
        }
      };
    },
    31293(e, t, r) {
      "use strict";

      const n = r(43106),
        s = r(39796),
        o = r(29597),
        {
          kStatusCode: i
        } = r(78864),
        a = Buffer[Symbol.species],
        c = Buffer.from([0, 0, 255, 255]),
        l = Symbol("permessage-deflate"),
        u = Symbol("total-length"),
        d = Symbol("callback"),
        p = Symbol("buffers"),
        m = Symbol("error");
      let h;
      function f(e) {
        this[p].push(e), this[u] += e.length;
      }
      function g(e) {
        this[u] += e.length, this[l]._maxPayload < 1 || this[u] <= this[l]._maxPayload ? this[p].push(e) : (this[m] = new RangeError("Max payload size exceeded"), this[m].code = "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH", this[m][i] = 1009, this.removeListener("data", g), this.reset());
      }
      function y(e) {
        this[l]._inflate = null, this[m] ? this[d](this[m]) : (e[i] = 1007, this[d](e));
      }
      e.exports = class {
        constructor(e) {
          if (this._options = e || {}, this._threshold = void 0 !== this._options.threshold ? this._options.threshold : 1024, this._maxPayload = 0 | this._options.maxPayload, this._isServer = !!this._options.isServer, this._deflate = null, this._inflate = null, this.params = null, !h) {
            const e = void 0 !== this._options.concurrencyLimit ? this._options.concurrencyLimit : 10;
            h = new o(e);
          }
        }
        static get extensionName() {
          return "permessage-deflate";
        }
        offer() {
          const e = {};
          return this._options.serverNoContextTakeover && (e.server_no_context_takeover = !0), this._options.clientNoContextTakeover && (e.client_no_context_takeover = !0), this._options.serverMaxWindowBits && (e.server_max_window_bits = this._options.serverMaxWindowBits), this._options.clientMaxWindowBits ? e.client_max_window_bits = this._options.clientMaxWindowBits : null == this._options.clientMaxWindowBits && (e.client_max_window_bits = !0), e;
        }
        accept(e) {
          return e = this.normalizeParams(e), this.params = this._isServer ? this.acceptAsServer(e) : this.acceptAsClient(e), this.params;
        }
        cleanup() {
          if (this._inflate && (this._inflate.close(), this._inflate = null), this._deflate) {
            const e = this._deflate[d];
            this._deflate.close(), this._deflate = null, e && e(new Error("The deflate stream was closed while data was being processed"));
          }
        }
        acceptAsServer(e) {
          const t = this._options,
            r = e.find(e => !(!1 === t.serverNoContextTakeover && e.server_no_context_takeover || e.server_max_window_bits && (!1 === t.serverMaxWindowBits || "number" == typeof t.serverMaxWindowBits && t.serverMaxWindowBits > e.server_max_window_bits) || "number" == typeof t.clientMaxWindowBits && ("number" == typeof e.client_max_window_bits ? t.clientMaxWindowBits > e.client_max_window_bits : !e.client_max_window_bits)));
          if (!r) throw new Error("None of the extension offers can be accepted");
          return t.serverNoContextTakeover && (r.server_no_context_takeover = !0), t.clientNoContextTakeover && (r.client_no_context_takeover = !0), "number" == typeof t.serverMaxWindowBits && (r.server_max_window_bits = t.serverMaxWindowBits), "number" == typeof t.clientMaxWindowBits ? r.client_max_window_bits = t.clientMaxWindowBits : !0 !== r.client_max_window_bits && !1 !== t.clientMaxWindowBits || delete r.client_max_window_bits, r;
        }
        acceptAsClient(e) {
          const t = e[0];
          if (!1 === this._options.clientNoContextTakeover && t.client_no_context_takeover) throw new Error('Unexpected parameter "client_no_context_takeover"');
          if (t.client_max_window_bits) {
            if (!1 === this._options.clientMaxWindowBits || "number" == typeof this._options.clientMaxWindowBits && t.client_max_window_bits > this._options.clientMaxWindowBits) throw new Error('Unexpected or invalid parameter "client_max_window_bits"');
          } else "number" == typeof this._options.clientMaxWindowBits && (t.client_max_window_bits = this._options.clientMaxWindowBits);
          return t;
        }
        normalizeParams(e) {
          return e.forEach(e => {
            Object.keys(e).forEach(t => {
              let r = e[t];
              if (r.length > 1) throw new Error(`Parameter "${t}" must have only a single value`);
              if (r = r[0], "client_max_window_bits" === t) {
                if (!0 !== r) {
                  const e = +r;
                  if (!Number.isInteger(e) || e < 8 || e > 15) throw new TypeError(`Invalid value for parameter "${t}": ${r}`);
                  r = e;
                } else if (!this._isServer) throw new TypeError(`Invalid value for parameter "${t}": ${r}`);
              } else if ("server_max_window_bits" === t) {
                const e = +r;
                if (!Number.isInteger(e) || e < 8 || e > 15) throw new TypeError(`Invalid value for parameter "${t}": ${r}`);
                r = e;
              } else {
                if ("client_no_context_takeover" !== t && "server_no_context_takeover" !== t) throw new Error(`Unknown parameter "${t}"`);
                if (!0 !== r) throw new TypeError(`Invalid value for parameter "${t}": ${r}`);
              }
              e[t] = r;
            });
          }), e;
        }
        decompress(e, t, r) {
          h.add(n => {
            this._decompress(e, t, (e, t) => {
              n(), r(e, t);
            });
          });
        }
        compress(e, t, r) {
          h.add(n => {
            this._compress(e, t, (e, t) => {
              n(), r(e, t);
            });
          });
        }
        _decompress(e, t, r) {
          const o = this._isServer ? "client" : "server";
          if (!this._inflate) {
            const e = `${o}_max_window_bits`,
              t = "number" != typeof this.params[e] ? n.Z_DEFAULT_WINDOWBITS : this.params[e];
            this._inflate = n.createInflateRaw({
              ...this._options.zlibInflateOptions,
              windowBits: t
            }), this._inflate[l] = this, this._inflate[u] = 0, this._inflate[p] = [], this._inflate.on("error", y), this._inflate.on("data", g);
          }
          this._inflate[d] = r, this._inflate.write(e), t && this._inflate.write(c), this._inflate.flush(() => {
            const e = this._inflate[m];
            if (e) return this._inflate.close(), this._inflate = null, void r(e);
            const n = s.concat(this._inflate[p], this._inflate[u]);
            this._inflate._readableState.endEmitted ? (this._inflate.close(), this._inflate = null) : (this._inflate[u] = 0, this._inflate[p] = [], t && this.params[`${o}_no_context_takeover`] && this._inflate.reset()), r(null, n);
          });
        }
        _compress(e, t, r) {
          const o = this._isServer ? "server" : "client";
          if (!this._deflate) {
            const e = `${o}_max_window_bits`,
              t = "number" != typeof this.params[e] ? n.Z_DEFAULT_WINDOWBITS : this.params[e];
            this._deflate = n.createDeflateRaw({
              ...this._options.zlibDeflateOptions,
              windowBits: t
            }), this._deflate[u] = 0, this._deflate[p] = [], this._deflate.on("data", f);
          }
          this._deflate[d] = r, this._deflate.write(e), this._deflate.flush(n.Z_SYNC_FLUSH, () => {
            if (!this._deflate) return;
            let e = s.concat(this._deflate[p], this._deflate[u]);
            t && (e = new a(e.buffer, e.byteOffset, e.length - 4)), this._deflate[d] = null, this._deflate[u] = 0, this._deflate[p] = [], t && this.params[`${o}_no_context_takeover`] && this._deflate.reset(), r(null, e);
          });
        }
      };
    }