27129(e, t, r) {
      "use strict";

      r.d(t, {
        uz: () => Ue,
        bm: () => Ne,
        U$: () => Oe,
        ME: () => n.MEY,
        SW: () => a,
        Y: () => n.YaX,
        _o: () => De,
        _N: () => n._NE
      });
      var n = r(88309),
        s = r(77598),
        o = r(51455),
        i = r(76760);
      "function" == typeof SuppressedError && SuppressedError;
      Error;
      Error;
      "function" == typeof SuppressedError && SuppressedError;
      function a(e) {
        const t = e;
        if (!t.resource || "object" != typeof t.resource) return t.uri ? `Resource: ${t.uri}${t.name ? ` (${t.name})` : ""}` : `Unsupported content type "${e.type}": ${JSON.stringify(e)}`;
        {
          const e = t.resource;
          if ("string" == typeof e.text) return e.text;
          if ("string" != typeof e.blob) return `Resource: ${e.uri ?? "unknown"}${e.name ? ` (${e.name})` : ""}`;
          try {
            return Buffer.from(e.blob, "base64").toString("utf8");
          } catch {
            return `[Binary resource: ${e.uri ?? "unknown"}]`;
          }
        }
      }
      var c = r(47381),
        l = r(25521),
        u = r(7246),
        d = r(87888),
        p = r(4287);
      const m = c.xI("ZodMiniType", (e, t) => {
          if (!e._zod) throw new Error("Uninitialized schema in ZodMiniType.");
          l.W4.init(e, t), e.def = t, e.parse = (t, r) => p.qg(e, t, r, {
            callee: e.parse
          }), e.safeParse = (t, r) => p.xL(e, t, r), e.parseAsync = async (t, r) => p.EJ(e, t, r, {
            callee: e.parseAsync
          }), e.safeParseAsync = async (t, r) => p.bp(e, t, r), e.check = (...r) => e.clone({
            ...t,
            checks: [...(t.checks ?? []), ...r.map(e => "function" == typeof e ? {
              _zod: {
                check: e,
                def: {
                  check: "custom"
                },
                onattach: []
              }
            } : e)]
          }), e.clone = (t, r) => u.o8(e, t, r), e.brand = () => e, e.register = (t, r) => (t.add(e, r), e);
        }),
        h = c.xI("ZodMiniString", (e, t) => {
          l.$v.init(e, t), m.init(e, t);
        });
      function f(e) {
        return d.Rl(h, e);
      }
      const g = c.xI("ZodMiniNumber", (e, t) => {
        l.vz.init(e, t), m.init(e, t);
      });
      function y(e) {
        return d.F7(g, e);
      }
      const w = c.xI("ZodMiniNever", (e, t) => {
        l.Um.init(e, t), m.init(e, t);
      });
      function v(e) {
        return d.G8(w, e);
      }
      const _ = c.xI("ZodMiniArray", (e, t) => {
        l.$p.init(e, t), m.init(e, t);
      });
      function b(e, t) {
        return new _({
          type: "array",
          element: e,
          ...u.A2(t)
        });
      }
      const S = c.xI("ZodMiniObject", (e, t) => {
        l.L8.init(e, t), m.init(e, t), u.gJ(e, "shape", () => t.shape);
      });
      function k(e, t) {
        const r = {
          type: "object",
          get shape() {
            return u.Vy(this, "shape", {
              ...e
            }), this.shape;
          },
          ...u.A2(t)
        };
        return new S(r);
      }
      const I = c.xI("ZodMiniUnion", (e, t) => {
        l.cu.init(e, t), m.init(e, t);
      });
      function x(e, t) {
        return new I({
          type: "union",
          options: e,
          ...u.A2(t)
        });
      }
      const E = c.xI("ZodMiniRecord", (e, t) => {
        l.h.init(e, t), m.init(e, t);
      });
      function C(e, t, r) {
        return new E({
          type: "record",
          keyType: e,
          valueType: t,
          ...u.A2(r)
        });
      }
      const T = c.xI("ZodMiniEnum", (e, t) => {
        l.VO.init(e, t), m.init(e, t);
      });
      function P(e, t) {
        const r = Array.isArray(e) ? Object.fromEntries(e.map(e => [e, e])) : e;
        return new T({
          type: "enum",
          entries: r,
          ...u.A2(t)
        });
      }
      const A = c.xI("ZodMiniLiteral", (e, t) => {
        l.nu.init(e, t), m.init(e, t);
      });
      function J(e, t) {
        return new A({
          type: "literal",
          values: Array.isArray(e) ? e : [e],
          ...u.A2(t)
        });
      }
      const R = c.xI("ZodMiniOptional", (e, t) => {
        l.ig.init(e, t), m.init(e, t);
      });
      function B(e) {
        return new R({
          type: "optional",
          innerType: e
        });
      }
      const M = c.xI("ZodMiniCatch", (e, t) => {
        l.t$.init(e, t), m.init(e, t);
      });
      const q = k({
          CLIENT_ID: f(),
          CLIENT_SECRET: B(f()),
          scopes: B(b(f()))
        }),
        O = (D = {
          caBundle: f().check(d.WN(), d.m9(1), d.Eb(131072))
        }, new S({
          type: "object",
          get shape() {
            return u.Vy(this, "shape", {
              ...D
            }), this.shape;
          },
          catchall: v(),
          ...u.A2(N)
        }));
      var D, N;
      var U, F;
      const $ = x([k({
        type: B(J("stdio")),
        command: f(),
        args: B(b(f())),
        env: B(C(f(), f())),
        envFile: B(f()),
        cwd: B(f()),
        enabledTools: B(b(f())),
        startupTimeoutSec: (U = B(y().check(d.NC())), F = void 0, new M({
          type: "catch",
          innerType: U,
          catchValue: "function" == typeof F ? F : () => F
        }))
      }), k({
        type: B(P(["http", "sse"])),
        url: f(),
        headers: B(C(f(), f())),
        auth: B(q),
        tls: B(O),
        placement: B(P(["server", "client"])),
        enabledTools: B(b(f()))
      })]);
      k({
        mcpServers: C(f(), $)
      });
      Error;
      r(40283);
      r(48161);
      var L = r(37949),
        j = r(98875);
      r(65716);
      r(31421), r(61771);
      var G = r(46144);
      r(34175), r(73015), r(83977);
      r(8038);
      r(98483);
      var z = r(97712),
        H = r(90545);
      class W {
        constructor(e) {
          this._ajv = e ?? function () {
            const e = new z({
              strict: !1,
              validateFormats: !0,
              validateSchema: !1,
              allErrors: !0
            });
            return H(e), e;
          }();
        }
        getValidator(e) {
          const t = "$id" in e && "string" == typeof e.$id ? this._ajv.getSchema(e.$id) ?? this._ajv.compile(e) : this._ajv.compile(e);
          return e => t(e) ? {
            valid: !0,
            data: e,
            errorMessage: void 0
          } : {
            valid: !1,
            data: void 0,
            errorMessage: this._ajv.errorsText(t.errors)
          };
        }
      }
      class K extends Error {
        constructor(e, t) {
          super(e), this.name = "ParseError", this.type = t.type, this.field = t.field, this.value = t.value, this.line = t.line;
        }
      }
      const V = 32;
      function Y(e) {}
      function Z(e) {
        if ("function" == typeof e) throw new TypeError("`callbacks` must be an object, got a function instead. Did you mean `{onEvent: fn}`?");
        const {
            onEvent: t = Y,
            onError: r = Y,
            onRetry: n = Y,
            onComment: s
          } = e,
          o = [];
        let i,
          a,
          c = !0,
          l = "",
          u = 0;
        function d(e) {
          let r = 0;
          if (-1 === e.indexOf("\r")) {
            let n = e.indexOf("\n", r);
            for (; -1 !== n;) {
              if (r === n) {
                u > 0 && t({
                  id: i,
                  event: a,
                  data: l
                }), i = void 0, l = "", u = 0, a = void 0, r = n + 1, n = e.indexOf("\n", r);
                continue;
              }
              const s = e.charCodeAt(r);
              if (Q(e, r, s)) {
                const s = e.charCodeAt(r + 5) === V ? r + 6 : r + 5,
                  o = e.slice(s, n);
                if (0 === u && 10 === e.charCodeAt(n + 1)) {
                  t({
                    id: i,
                    event: a,
                    data: o
                  }), i = void 0, l = "", a = void 0, r = n + 2, n = e.indexOf("\n", r);
                  continue;
                }
                l = 0 === u ? o : `${l}\n${o}`, u++;
              } else X(e, r, s) ? a = e.slice(e.charCodeAt(r + 6) === V ? r + 7 : r + 6, n) || void 0 : p(e, r, n);
              r = n + 1, n = e.indexOf("\n", r);
            }
            return e.slice(r);
          }
          for (; r < e.length;) {
            const t = e.indexOf("\r", r),
              n = e.indexOf("\n", r);
            let s = -1;
            if (-1 !== t && -1 !== n ? s = t < n ? t : n : -1 !== t ? s = t === e.length - 1 ? -1 : t : -1 !== n && (s = n), -1 === s) break;
            p(e, r, s), r = s + 1, 13 === e.charCodeAt(r - 1) && 10 === e.charCodeAt(r) && r++;
          }
          return e.slice(r);
        }
        function p(e, r, n) {
          if (r === n) return u > 0 && t({
            id: i,
            event: a,
            data: l
          }), i = void 0, l = "", u = 0, void (a = void 0);
          const o = e.charCodeAt(r);
          if (Q(e, r, o)) {
            const t = e.charCodeAt(r + 5) === V ? r + 6 : r + 5,
              s = e.slice(t, n);
            return l = 0 === u ? s : `${l}\n${s}`, void u++;
          }
          if (X(e, r, o)) return void (a = e.slice(e.charCodeAt(r + 6) === V ? r + 7 : r + 6, n) || void 0);
          if (105 === o && 100 === e.charCodeAt(r + 1) && 58 === e.charCodeAt(r + 2)) {
            const t = e.slice(e.charCodeAt(r + 3) === V ? r + 4 : r + 3, n);
            return void (i = t.includes("\0") ? void 0 : t);
          }
          if (58 === o) {
            if (s) {
              const t = e.slice(r, n);
              s(t.slice(e.charCodeAt(r + 1) === V ? 2 : 1));
            }
            return;
          }
          const c = e.slice(r, n),
            d = c.indexOf(":");
          if (-1 === d) return void m(c, "", c);
          const p = c.slice(0, d),
            h = c.charCodeAt(d + 1) === V ? 2 : 1;
          m(p, c.slice(d + h), c);
        }
        function m(e, t, s) {
          switch (e) {
            case "event":
              a = t || void 0;
              break;
            case "data":
              l = 0 === u ? t : `${l}\n${t}`, u++;
              break;
            case "id":
              i = t.includes("\0") ? void 0 : t;
              break;
            case "retry":
              /^\d+$/.test(t) ? n(parseInt(t, 10)) : r(new K(`Invalid \`retry\` value: "${t}"`, {
                type: "invalid-retry",
                value: t,
                line: s
              }));
              break;
            default:
              r(new K(`Unknown field "${e.length > 20 ? `${e.slice(0, 20)}…` : e}"`, {
                type: "unknown-field",
                field: e,
                value: t,
                line: s
              }));
          }
        }
        return {
          feed: function (e) {
            if (c && (c = !1, 239 === e.charCodeAt(0) && 187 === e.charCodeAt(1) && 191 === e.charCodeAt(2) && (e = e.slice(3))), 0 === o.length) {
              const t = d(e);
              return void ("" !== t && o.push(t));
            }
            if (-1 === e.indexOf("\n") && -1 === e.indexOf("\r")) return void o.push(e);
            o.push(e);
            const t = o.join("");
            o.length = 0;
            const r = d(t);
            "" !== r && o.push(r);
          },
          reset: function (e = {}) {
            if (e.consume && o.length > 0) {
              const e = o.join("");
              p(e, 0, e.length);
            }
            c = !0, i = void 0, l = "", u = 0, a = void 0, o.length = 0;
          }
        };
      }
      function Q(e, t, r) {
        return 100 === r && 97 === e.charCodeAt(t + 1) && 116 === e.charCodeAt(t + 2) && 97 === e.charCodeAt(t + 3) && 58 === e.charCodeAt(t + 4);
      }
      function X(e, t, r) {
        return 101 === r && 118 === e.charCodeAt(t + 1) && 101 === e.charCodeAt(t + 2) && 110 === e.charCodeAt(t + 3) && 116 === e.charCodeAt(t + 4) && 58 === e.charCodeAt(t + 5);
      }
      class ee extends Event {
        constructor(e, t) {
          var r, n;
          super(e), this.code = null != (r = null == t ? void 0 : t.code) ? r : void 0, this.message = null != (n = null == t ? void 0 : t.message) ? n : void 0;
        }
        [Symbol.for("nodejs.util.inspect.custom")](e, t, r) {
          return r(re(this), t);
        }
        [Symbol.for("Deno.customInspect")](e, t) {
          return e(re(this), t);
        }
      }
      function te(e) {
        return e instanceof Error ? "errors" in e && Array.isArray(e.errors) ? e.errors.map(te).join(", ") : "cause" in e && e.cause instanceof Error ? `${e}: ${te(e.cause)}` : e.message : `${e}`;
      }
      function re(e) {
        return {
          type: e.type,
          message: e.message,
          code: e.code,
          defaultPrevented: e.defaultPrevented,
          cancelable: e.cancelable,
          timeStamp: e.timeStamp
        };
      }
      var ne,
        se,
        oe,
        ie,
        ae,
        ce,
        le,
        ue,
        de,
        pe,
        me,
        he,
        fe,
        ge,
        ye,
        we,
        ve,
        _e,
        be,
        Se,
        ke,
        Ie,
        xe,
        Ee = e => {
          throw TypeError(e);
        },
        Ce = (e, t, r) => t.has(e) || Ee("Cannot " + r),
        Te = (e, t, r) => (Ce(e, t, "read from private field"), r ? r.call(e) : t.get(e)),
        Pe = (e, t, r) => t.has(e) ? Ee("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, r),
        Ae = (e, t, r, n) => (Ce(e, t, "write to private field"), t.set(e, r), r),
        Je = (e, t, r) => (Ce(e, t, "access private method"), r);
      class Re extends EventTarget {
        constructor(e, t) {
          var r, n;
          super(), Pe(this, ge), this.CONNECTING = 0, this.OPEN = 1, this.CLOSED = 2, Pe(this, ne), Pe(this, se), Pe(this, oe), Pe(this, ie), Pe(this, ae), Pe(this, ce), Pe(this, le), Pe(this, ue, null), Pe(this, de), Pe(this, pe), Pe(this, me, null), Pe(this, he, null), Pe(this, fe, null), Pe(this, we, async e => {
            var t;
            Te(this, pe).reset();
            const {
              body: r,
              redirected: n,
              status: s,
              headers: o
            } = e;
            if (204 === s) return Je(this, ge, ke).call(this, "Server sent HTTP 204, not reconnecting", 204), void this.close();
            if (Ae(this, oe, n ? new URL(e.url) : void 0), 200 !== s) return void Je(this, ge, ke).call(this, `Non-200 status code (${s})`, s);
            if (!(o.get("content-type") || "").startsWith("text/event-stream")) return void Je(this, ge, ke).call(this, 'Invalid content type, expected "text/event-stream"', s);
            if (Te(this, ne) === this.CLOSED) return;
            Ae(this, ne, this.OPEN);
            const i = new Event("open");
            if (null == (t = Te(this, fe)) || t.call(this, i), this.dispatchEvent(i), "object" != typeof r || !r || !("getReader" in r)) return Je(this, ge, ke).call(this, "Invalid response body, expected a web ReadableStream", s), void this.close();
            const a = new TextDecoder(),
              c = r.getReader();
            let l = !0;
            do {
              const {
                done: e,
                value: t
              } = await c.read();
              t && Te(this, pe).feed(a.decode(t, {
                stream: !e
              })), e && (l = !1, Te(this, pe).reset(), Je(this, ge, Ie).call(this));
            } while (l);
          }), Pe(this, ve, e => {
            Ae(this, de, void 0), "AbortError" !== e.name && "aborted" !== e.type && Je(this, ge, Ie).call(this, te(e));
          }), Pe(this, be, e => {
            "string" == typeof e.id && Ae(this, ue, e.id);
            const t = new MessageEvent(e.event || "message", {
              data: e.data,
              origin: Te(this, oe) ? Te(this, oe).origin : Te(this, se).origin,
              lastEventId: e.id || ""
            });
            Te(this, he) && (!e.event || "message" === e.event) && Te(this, he).call(this, t), this.dispatchEvent(t);
          }), Pe(this, Se, e => {
            Ae(this, ce, e);
          }), Pe(this, xe, () => {
            Ae(this, le, void 0), Te(this, ne) === this.CONNECTING && Je(this, ge, ye).call(this);
          });
          try {
            if (e instanceof URL) Ae(this, se, e);else {
              if ("string" != typeof e) throw new Error("Invalid URL");
              Ae(this, se, new URL(e, function () {
                const e = "document" in globalThis ? globalThis.document : void 0;
                return e && "object" == typeof e && "baseURI" in e && "string" == typeof e.baseURI ? e.baseURI : void 0;
              }()));
            }
          } catch {
            throw function (e) {
              const t = globalThis.DOMException;
              return "function" == typeof t ? new t(e, "SyntaxError") : new SyntaxError(e);
            }("An invalid or illegal string was specified");
          }
          Ae(this, pe, Z({
            onEvent: Te(this, be),
            onRetry: Te(this, Se)
          })), Ae(this, ne, this.CONNECTING), Ae(this, ce, 3e3), Ae(this, ae, null != (r = null == t ? void 0 : t.fetch) ? r : globalThis.fetch), Ae(this, ie, null != (n = null == t ? void 0 : t.withCredentials) && n), Je(this, ge, ye).call(this);
        }
        get readyState() {
          return Te(this, ne);
        }
        get url() {
          return Te(this, se).href;
        }
        get withCredentials() {
          return Te(this, ie);
        }
        get onerror() {
          return Te(this, me);
        }
        set onerror(e) {
          Ae(this, me, e);
        }
        get onmessage() {
          return Te(this, he);
        }
        set onmessage(e) {
          Ae(this, he, e);
        }
        get onopen() {
          return Te(this, fe);
        }
        set onopen(e) {
          Ae(this, fe, e);
        }
        addEventListener(e, t, r) {
          const n = t;
          super.addEventListener(e, n, r);
        }
        removeEventListener(e, t, r) {
          const n = t;
          super.removeEventListener(e, n, r);
        }
        close() {
          Te(this, le) && clearTimeout(Te(this, le)), Te(this, ne) !== this.CLOSED && (Te(this, de) && Te(this, de).abort(), Ae(this, ne, this.CLOSED), Ae(this, de, void 0));
        }
      }
      ne = new WeakMap(), se = new WeakMap(), oe = new WeakMap(), ie = new WeakMap(), ae = new WeakMap(), ce = new WeakMap(), le = new WeakMap(), ue = new WeakMap(), de = new WeakMap(), pe = new WeakMap(), me = new WeakMap(), he = new WeakMap(), fe = new WeakMap(), ge = new WeakSet(), ye = function () {
        Ae(this, ne, this.CONNECTING), Ae(this, de, new AbortController()), Te(this, ae)(Te(this, se), Je(this, ge, _e).call(this)).then(Te(this, we)).catch(Te(this, ve));
      }, we = new WeakMap(), ve = new WeakMap(), _e = function () {
        var e;
        const t = {
          mode: "cors",
          redirect: "follow",
          headers: {
            Accept: "text/event-stream",
            ...(Te(this, ue) ? {
              "Last-Event-ID": Te(this, ue)
            } : void 0)
          },
          cache: "no-store",
          signal: null == (e = Te(this, de)) ? void 0 : e.signal
        };
        return "window" in globalThis && (t.credentials = this.withCredentials ? "include" : "same-origin"), t;
      }, be = new WeakMap(), Se = new WeakMap(), ke = function (e, t) {
        var r;
        Te(this, ne) !== this.CLOSED && Ae(this, ne, this.CLOSED);
        const n = new ee("error", {
          code: t,
          message: e
        });
        null == (r = Te(this, me)) || r.call(this, n), this.dispatchEvent(n);
      }, Ie = function (e, t) {
        var r;
        if (Te(this, ne) === this.CLOSED) return;
        Ae(this, ne, this.CONNECTING);
        const n = new ee("error", {
          code: t,
          message: e
        });
        null == (r = Te(this, me)) || r.call(this, n), this.dispatchEvent(n), Ae(this, le, setTimeout(Te(this, xe), Te(this, ce)));
      }, xe = new WeakMap(), Re.CONNECTING = 0, Re.OPEN = 1, Re.CLOSED = 2;
      Error;
      r(31762);
      const Be = require("node:process");
      r(57075);
      Be.platform;
      TransformStream;
      Error;
      new class {
        constructor({
          maxSchemasPerCompiler: e = 2048,
          createCompiler: t = () => new W()
        } = {}) {
          this.compiled = new Map(), this.maxSchemasPerCompiler = e, this.createCompiler = t, this.compiler = t();
        }
        get compiledSchemaCount() {
          return this.compiled.size;
        }
        getValidator(e) {
          let t;
          return r => (t ??= this.compile(e), t(r));
        }
        compile(e) {
          const t = JSON.stringify(e),
            r = (0, s.createHash)("sha256").update(t).digest("base64url"),
            n = this.compiled.get(r);
          if (void 0 !== n) return n;
          this.compiled.size >= this.maxSchemasPerCompiler && (this.compiler = this.createCompiler(), this.compiled.clear());
          const o = (t.includes('"$id"') ? this.createCompiler() : this.compiler).getValidator(e);
          return this.compiled.set(r, o), o;
        }
      }();
      var Me = function (e, t, r) {
          if (null != t) {
            if ("object" != typeof t && "function" != typeof t) throw new TypeError("Object expected.");
            var n, s;
            if (r) {
              if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
              n = t[Symbol.asyncDispose];
            }
            if (void 0 === n) {
              if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
              n = t[Symbol.dispose], r && (s = n);
            }
            if ("function" != typeof n) throw new TypeError("Object not disposable.");
            s && (n = function () {
              try {
                s.call(this);
              } catch (e) {
                return Promise.reject(e);
              }
            }), e.stack.push({
              value: t,
              dispose: n,
              async: r
            });
          } else r && e.stack.push({
            async: !0
          });
          return t;
        },
        qe = function (e) {
          return function (t) {
            function r(r) {
              t.error = t.hasError ? new e(r, t.error, "An error was suppressed during disposal.") : r, t.hasError = !0;
            }
            var n,
              s = 0;
            return function e() {
              for (; n = t.stack.pop();) try {
                if (!n.async && 1 === s) return s = 0, t.stack.push(n), Promise.resolve().then(e);
                if (n.dispose) {
                  var o = n.dispose.call(n.value);
                  if (n.async) return s |= 2, Promise.resolve(o).then(e, (function (t) {
                    return r(t), e();
                  }));
                } else s |= 1;
              } catch (e) {
                r(e);
              }
              if (1 === s) return t.hasError ? Promise.reject(t.error) : Promise.resolve();
              if (t.hasError) throw t.error;
            }();
          };
        }("function" == typeof SuppressedError ? SuppressedError : function (e, t, r) {
          var n = new Error(r);
          return n.name = "SuppressedError", n.error = e, n.suppressed = t, n;
        });
      (0, G.Pu)(n.fz, {
        description: "One MCP tools/call dial, split by payload, HTTP, and other dial failures",
        labelNames: ["error_class", "error_code", "transport"]
      });
      new Set();
      class Oe extends Error {
        constructor(e, t) {
          super(`Tool ${e} not found, available tools: ${t.join(", ")}`), this.toolName = e, this.availableTools = t, this.name = "McpToolNotFoundError";
        }
      }
      function De(e) {
        if (e instanceof Oe) return !0;
        if (!(e instanceof Error) || "McpToolNotFoundError" !== e.name) return !1;
        const t = e;
        return "string" == typeof t.toolName && Array.isArray(t.availableTools);
      }
      class Ne extends Error {
        constructor(e, t) {
          super(`MCP server ${e} not found, available servers: ${t.join(", ")}`), this.serverName = e, this.availableServers = t, this.name = "McpServerNotFoundError";
        }
      }
      Error;
      Error;
      class Ue {
        constructor(e) {
          this.manager = e;
        }
        async getClients(e) {
          return this.manager.getClients();
        }
        async getClient(e, t) {
          return this.manager.getClient(t);
        }
        async getInstructions(e) {
          const t = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const r = Me(t, (0, j.VI)(e.withName("ManagerMcpLease.getInstructions")), !1);
            return await this.manager.getInstructions(r.ctx);
          } catch (e) {
            t.error = e, t.hasError = !0;
          } finally {
            qe(t);
          }
        }
        async getToolSet(e) {
          const t = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const r = Me(t, (0, j.VI)(e.withName("ManagerMcpLease.getToolSet")), !1);
            return await this.manager.getToolSet(r.ctx);
          } catch (e) {
            t.error = e, t.hasError = !0;
          } finally {
            qe(t);
          }
        }
        async getTools(e) {
          const t = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const r = Me(t, (0, j.VI)(e.withName("ManagerMcpLease.getTools")), !1);
            return (await this.getToolSet(r.ctx)).getTools();
          } catch (e) {
            t.error = e, t.hasError = !0;
          } finally {
            qe(t);
          }
        }
        async getToolsForServers(e, t) {
          const r = new Set(t);
          return (await this.getTools(e)).filter(e => r.has(e.clientKey));
        }
        onDidChange(e) {
          return {
            dispose: this.manager.onDidChange(() => e(void 0))
          };
        }
        async reconcileSelection(e, t, r) {
          for (const e of t.removed) {
            const t = this.manager.getClient(e);
            this.manager.deleteClient(e);
            try {
              await t?.close?.();
            } catch {}
          }
          for (const n of t.added) {
            if (this.manager.getClient(n)) continue;
            const t = await r(e, n);
            this.manager.setClient(n, t);
          }
        }
      }
      Error;
      "function" == typeof SuppressedError && SuppressedError;
      (0, L.h)("DefinitionMcpLoader");
      Error;
      r(42233);
      class Fe {
        constructor(e) {
          this.mcpAuthPath = e;
          const t = Fe.mcpAuthPromises.get(e);
          if (t) this.mcpAuthPromise = t;else {
            const t = this.loadMcpAuth();
            this.mcpAuthPromise = t, Fe.mcpAuthPromises.set(e, t), t.catch(() => {
              Fe.mcpAuthPromises.get(e) === t && Fe.mcpAuthPromises.delete(e);
            });
          }
          Fe.saveLocks.has(e) || Fe.saveLocks.set(e, Promise.resolve());
        }
        async loadMcpAuth() {
          try {
            const e = await (0, o.readFile)(this.mcpAuthPath, "utf8"),
              t = JSON.parse(e);
            if (t && "object" == typeof t) {
              if (Object.values(t).some(e => e && "object" == typeof e && null !== e && ("access_token" in e || "refresh_token" in e) && !("tokens" in e) && !("clientInfo" in e))) {
                const e = {};
                for (const [r, n] of Object.entries(t)) e[r] = {
                  tokens: n
                };
                return e;
              }
              const e = {};
              for (const [r, n] of Object.entries(t)) n && "object" == typeof n && null !== n && (e[r] = {
                tokens: "tokens" in n ? n.tokens : void 0,
                clientInfo: "clientInfo" in n ? n.clientInfo : void 0
              });
              return e;
            }
            return {};
          } catch (e) {
            if (e instanceof Error && e.message.includes("ENOENT")) return {};
            throw e;
          }
        }
        async loadTokens(e) {
          const t = await this.mcpAuthPromise;
          return t[e]?.tokens;
        }
        async saveTokens(e, t) {
          await this.withSaveLock(async () => {
            const r = await this.mcpAuthPromise;
            r[e] || (r[e] = {}), r[e].tokens = t, await this.saveMcpAuth(r);
          });
        }
        async loadClientInformation(e) {
          const t = await this.mcpAuthPromise;
          return t[e]?.clientInfo;
        }
        async withSaveLock(e) {
          const t = Fe.saveLocks.get(this.mcpAuthPath) ?? Promise.resolve();
          let r;
          Fe.saveLocks.set(this.mcpAuthPath, new Promise(e => {
            r = e;
          }));
          try {
            return await t, await e();
          } finally {
            r();
          }
        }
        async saveClientInformation(e, t) {
          await this.withSaveLock(async () => {
            const r = await this.mcpAuthPromise;
            r[e] || (r[e] = {}), r[e].clientInfo = t, await this.saveMcpAuth(r);
          });
        }
        async deleteCredentials(e) {
          await this.withSaveLock(async () => {
            const t = await this.mcpAuthPromise;
            e in t && (delete t[e], await this.saveMcpAuth(t));
          });
        }
        async saveMcpAuth(e) {
          await (0, o.mkdir)(i.dirname(this.mcpAuthPath), {
            recursive: !0
          }), await (0, o.writeFile)(this.mcpAuthPath, JSON.stringify(e, null, 2));
        }
      }
      Fe.mcpAuthPromises = new Map(), Fe.saveLocks = new Map();
    },
    42233(e, t, r) {
      "use strict";

      r.d(t, {
        buildMcpSandboxPolicy: () => n.Ico
      });
      var n = r(88309);
    },
    50623(e, t, r) {
      "use strict";

      r.d(t, {
        BJ: () => c,
        rh: () => i
      });
      var n = r(80738);
      r(50768);
      function s(e) {
        return e.trim().toLowerCase();
      }
      function o({
        mode: e,
        tools: t
      }) {
        const r = (t ?? []).map(s).filter(e => e.length > 0);
        const n = void 0 === e ? void 0 : s(e);
        return "all" === n ? {
          mode: "all"
        } : "reads" === n ? {
          mode: "reads"
        } : r.length > 0 ? {
          mode: "custom",
          tools: r
        } : {
          mode: "all"
        };
      }
      function i(e, t) {
        switch (e.mode) {
          case "all":
            return !0;
          case "custom":
            return function (e, t) {
              const r = s(e);
              return 0 !== r.length && t.some(e => s(e) === r);
            }(t.name, e.tools);
          case "reads":
            return (0, n.NY)(t.annotations);
          default:
            return e;
        }
      }
      function a(e, t) {
        switch (t.mode) {
          case "all":
            return [`${e}:*`];
          case "custom":
            return t.tools.map(t => `${e}:${t}`);
          case "reads":
            return [];
          default:
            return t;
        }
      }
      function c({
        autoRunControls: e,
        allowedMcpServers: t
      }) {
        const r = !0 === e?.enabled ? e.mcpToolAllowlist ?? [] : [],
          n = function (e) {
            return (e ?? []).flatMap(e => {
              const t = void 0 === e.name ? "" : s(e.name);
              if (0 === t.length) return [];
              const r = o({
                mode: e.toolAllowlistMode,
                tools: e.toolAllowlist
              });
              return [{
                name: t,
                policy: r,
                flattened: a(t, r)
              }];
            });
          }(t);
        return {
          tools: (i = [...n.flatMap(e => [...e.flattened]), ...r], [...new Set(i)]),
          policies: n.map(e => ({
            name: e.name,
            policy: e.policy
          }))
        };
        var i;
      }
    }