Gue.logger = (0, dt.h)("local-cua:actions"), Gue.mouseButtonNames = {
        [J.w3.UNSPECIFIED]: "left",
        [J.w3.LEFT]: "left",
        [J.w3.RIGHT]: "right",
        [J.w3.MIDDLE]: "middle",
        [J.w3.BACK]: "left",
        [J.w3.FORWARD]: "left"
      }, Gue.scrollDirectionNames = {
        [J.Dh.UNSPECIFIED]: "down",
        [J.Dh.UP]: "up",
        [J.Dh.DOWN]: "down",
        [J.Dh.LEFT]: "left",
        [J.Dh.RIGHT]: "right"
      };
      xn.join("Contents", "MacOS", "CUCursorService");
      var Yue;
      !function (e) {
        e.Write = "write", e.Read = "read", e.Shell = "shell", e.Delete = "delete", e.Mcp = "mcp";
      }(Yue || (Yue = {}));
      "function" == typeof SuppressedError && SuppressedError;
      "function" == typeof SuppressedError && SuppressedError;
      "function" == typeof SuppressedError && SuppressedError;
      const Vue = -(2 ** 31),
        Kue = 2 ** 31 - 1;
      function Zue(e) {
        return Number.isNaN(e) ? 0 : e < Vue ? Vue : e > Kue ? Kue : e;
      }
      const Xue = 0,
        Que = 13,
        ede = 45,
        tde = 48,
        rde = 57,
        nde = 58;
      class ode {
        constructor() {
          this.lineEnd = 0, this.nextStart = 0;
        }
      }
      function sde(e, t, r) {
        const n = e.length;
        if (t >= n) return !1;
        const o = e.indexOf("\n", t);
        if (-1 !== o) {
          const n = o > t && e.charCodeAt(o - 1) === Que;
          return r.lineEnd = n ? o - 1 : o, r.nextStart = o + 1, !0;
        }
        return r.lineEnd = n, r.nextStart = n, !0;
      }
      var ide = r(58458);
      "function" == typeof SuppressedError && SuppressedError;
      Error;
      Error;
      "function" == typeof SuppressedError && SuppressedError;
      var ade = r(47381),
        lde = r(25521),
        cde = r(7246),
        ude = r(87888),
        dde = r(4287);
      const pde = ade.xI("ZodMiniType", (e, t) => {
          if (!e._zod) throw new Error("Uninitialized schema in ZodMiniType.");
          lde.W4.init(e, t), e.def = t, e.parse = (t, r) => dde.qg(e, t, r, {
            callee: e.parse
          }), e.safeParse = (t, r) => dde.xL(e, t, r), e.parseAsync = async (t, r) => dde.EJ(e, t, r, {
            callee: e.parseAsync
          }), e.safeParseAsync = async (t, r) => dde.bp(e, t, r), e.check = (...r) => e.clone({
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
          }), e.clone = (t, r) => cde.o8(e, t, r), e.brand = () => e, e.register = (t, r) => (t.add(e, r), e);
        }),
        hde = ade.xI("ZodMiniString", (e, t) => {
          lde.$v.init(e, t), pde.init(e, t);
        });
      function mde(e) {
        return ude.Rl(hde, e);
      }
      const fde = ade.xI("ZodMiniNumber", (e, t) => {
        lde.vz.init(e, t), pde.init(e, t);
      });
      function gde(e) {
        return ude.F7(fde, e);
      }
      const yde = ade.xI("ZodMiniNever", (e, t) => {
        lde.Um.init(e, t), pde.init(e, t);
      });
      function vde(e) {
        return ude.G8(yde, e);
      }
      const wde = ade.xI("ZodMiniArray", (e, t) => {
        lde.$p.init(e, t), pde.init(e, t);
      });
      function bde(e, t) {
        return new wde({
          type: "array",
          element: e,
          ...cde.A2(t)
        });
      }
      const _de = ade.xI("ZodMiniObject", (e, t) => {
        lde.L8.init(e, t), pde.init(e, t), cde.gJ(e, "shape", () => t.shape);
      });
      function Sde(e, t) {
        const r = {
          type: "object",
          get shape() {
            return cde.Vy(this, "shape", {
              ...e
            }), this.shape;
          },
          ...cde.A2(t)
        };
        return new _de(r);
      }
      const xde = ade.xI("ZodMiniUnion", (e, t) => {
        lde.cu.init(e, t), pde.init(e, t);
      });
      function kde(e, t) {
        return new xde({
          type: "union",
          options: e,
          ...cde.A2(t)
        });
      }
      const Tde = ade.xI("ZodMiniRecord", (e, t) => {
        lde.h.init(e, t), pde.init(e, t);
      });
      function Ede(e, t, r) {
        return new Tde({
          type: "record",
          keyType: e,
          valueType: t,
          ...cde.A2(r)
        });
      }
      const Cde = ade.xI("ZodMiniEnum", (e, t) => {
        lde.VO.init(e, t), pde.init(e, t);
      });
      function Ide(e, t) {
        const r = Array.isArray(e) ? Object.fromEntries(e.map(e => [e, e])) : e;
        return new Cde({
          type: "enum",
          entries: r,
          ...cde.A2(t)
        });
      }
      const Ade = ade.xI("ZodMiniLiteral", (e, t) => {
        lde.nu.init(e, t), pde.init(e, t);
      });
      function Pde(e, t) {
        return new Ade({
          type: "literal",
          values: Array.isArray(e) ? e : [e],
          ...cde.A2(t)
        });
      }
      const Mde = ade.xI("ZodMiniOptional", (e, t) => {
        lde.ig.init(e, t), pde.init(e, t);
      });
      function Rde(e) {
        return new Mde({
          type: "optional",
          innerType: e
        });
      }
      const Ode = ade.xI("ZodMiniCatch", (e, t) => {
        lde.t$.init(e, t), pde.init(e, t);
      });
      const Dde = Sde({
          CLIENT_ID: mde(),
          CLIENT_SECRET: Rde(mde()),
          scopes: Rde(bde(mde()))
        }),
        Nde = (Fde = {
          caBundle: mde().check(ude.WN(), ude.m9(1), ude.Eb(131072))
        }, new _de({
          type: "object",
          get shape() {
            return cde.Vy(this, "shape", {
              ...Fde
            }), this.shape;
          },
          catchall: vde(),
          ...cde.A2(Lde)
        }));
      var Fde, Lde;
      var Ude, Bde;
      const $de = kde([Sde({
        type: Rde(Pde("stdio")),
        command: mde(),
        args: Rde(bde(mde())),
        env: Rde(Ede(mde(), mde())),
        envFile: Rde(mde()),
        cwd: Rde(mde()),
        enabledTools: Rde(bde(mde())),
        startupTimeoutSec: (Ude = Rde(gde().check(ude.NC())), Bde = void 0, new Ode({
          type: "catch",
          innerType: Ude,
          catchValue: "function" == typeof Bde ? Bde : () => Bde
        }))
      }), Sde({
        type: Rde(Ide(["http", "sse"])),
        url: mde(),
        headers: Rde(Ede(mde(), mde())),
        auth: Rde(Dde),
        tls: Rde(Nde),
        placement: Rde(Ide(["server", "client"])),
        enabledTools: Rde(bde(mde()))
      })]);
      Sde({
        mcpServers: Ede(mde(), $de)
      });
      Error;
      r(83977);
      r(8038);
      var qde = r(90545);
      class jde {
        constructor(e) {
          this._ajv = e ?? function () {
            const e = new kee({
              strict: !1,
              validateFormats: !0,
              validateSchema: !1,
              allErrors: !0
            });
            return qde(e), e;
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
      class Jde extends Error {
        constructor(e, t) {
          super(e), this.name = "ParseError", this.type = t.type, this.field = t.field, this.value = t.value, this.line = t.line;
        }
      }
      const zde = 32;
      function Hde(e) {}
      function Wde(e) {
        if ("function" == typeof e) throw new TypeError("`callbacks` must be an object, got a function instead. Did you mean `{onEvent: fn}`?");
        const {
            onEvent: t = Hde,
            onError: r = Hde,
            onRetry: n = Hde,
            onComment: o
          } = e,
          s = [];
        let i,
          a,
          l = !0,
          c = "",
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
                  data: c
                }), i = void 0, c = "", u = 0, a = void 0, r = n + 1, n = e.indexOf("\n", r);
                continue;
              }
              const o = e.charCodeAt(r);
              if (Gde(e, r, o)) {
                const o = e.charCodeAt(r + 5) === zde ? r + 6 : r + 5,
                  s = e.slice(o, n);
                if (0 === u && 10 === e.charCodeAt(n + 1)) {
                  t({
                    id: i,
                    event: a,
                    data: s
                  }), i = void 0, c = "", a = void 0, r = n + 2, n = e.indexOf("\n", r);
                  continue;
                }
                c = 0 === u ? s : `${c}\n${s}`, u++;
              } else Yde(e, r, o) ? a = e.slice(e.charCodeAt(r + 6) === zde ? r + 7 : r + 6, n) || void 0 : p(e, r, n);
              r = n + 1, n = e.indexOf("\n", r);
            }
            return e.slice(r);
          }
          for (; r < e.length;) {
            const t = e.indexOf("\r", r),
              n = e.indexOf("\n", r);
            let o = -1;
            if (-1 !== t && -1 !== n ? o = t < n ? t : n : -1 !== t ? o = t === e.length - 1 ? -1 : t : -1 !== n && (o = n), -1 === o) break;
            p(e, r, o), r = o + 1, 13 === e.charCodeAt(r - 1) && 10 === e.charCodeAt(r) && r++;
          }
          return e.slice(r);
        }
        function p(e, r, n) {
          if (r === n) return u > 0 && t({
            id: i,
            event: a,
            data: c
          }), i = void 0, c = "", u = 0, void (a = void 0);
          const s = e.charCodeAt(r);
          if (Gde(e, r, s)) {
            const t = e.charCodeAt(r + 5) === zde ? r + 6 : r + 5,
              o = e.slice(t, n);
            return c = 0 === u ? o : `${c}\n${o}`, void u++;
          }
          if (Yde(e, r, s)) return void (a = e.slice(e.charCodeAt(r + 6) === zde ? r + 7 : r + 6, n) || void 0);
          if (105 === s && 100 === e.charCodeAt(r + 1) && 58 === e.charCodeAt(r + 2)) {
            const t = e.slice(e.charCodeAt(r + 3) === zde ? r + 4 : r + 3, n);
            return void (i = t.includes("\0") ? void 0 : t);
          }
          if (58 === s) {
            if (o) {
              const t = e.slice(r, n);
              o(t.slice(e.charCodeAt(r + 1) === zde ? 2 : 1));
            }
            return;
          }
          const l = e.slice(r, n),
            d = l.indexOf(":");
          if (-1 === d) return void h(l, "", l);
          const p = l.slice(0, d),
            m = l.charCodeAt(d + 1) === zde ? 2 : 1;
          h(p, l.slice(d + m), l);
        }
        function h(e, t, o) {
          switch (e) {
            case "event":
              a = t || void 0;
              break;
            case "data":
              c = 0 === u ? t : `${c}\n${t}`, u++;
              break;
            case "id":
              i = t.includes("\0") ? void 0 : t;
              break;
            case "retry":
              /^\d+$/.test(t) ? n(parseInt(t, 10)) : r(new Jde(`Invalid \`retry\` value: "${t}"`, {
                type: "invalid-retry",
                value: t,
                line: o
              }));
              break;
            default:
              r(new Jde(`Unknown field "${e.length > 20 ? `${e.slice(0, 20)}…` : e}"`, {
                type: "unknown-field",
                field: e,
                value: t,
                line: o
              }));
          }
        }
        return {
          feed: function (e) {
            if (l && (l = !1, 239 === e.charCodeAt(0) && 187 === e.charCodeAt(1) && 191 === e.charCodeAt(2) && (e = e.slice(3))), 0 === s.length) {
              const t = d(e);
              return void ("" !== t && s.push(t));
            }
            if (-1 === e.indexOf("\n") && -1 === e.indexOf("\r")) return void s.push(e);
            s.push(e);
            const t = s.join("");
            s.length = 0;
            const r = d(t);
            "" !== r && s.push(r);
          },
          reset: function (e = {}) {
            if (e.consume && s.length > 0) {
              const e = s.join("");
              p(e, 0, e.length);
            }
            l = !0, i = void 0, c = "", u = 0, a = void 0, s.length = 0;
          }
        };
      }
      function Gde(e, t, r) {
        return 100 === r && 97 === e.charCodeAt(t + 1) && 116 === e.charCodeAt(t + 2) && 97 === e.charCodeAt(t + 3) && 58 === e.charCodeAt(t + 4);
      }
      function Yde(e, t, r) {
        return 101 === r && 118 === e.charCodeAt(t + 1) && 101 === e.charCodeAt(t + 2) && 110 === e.charCodeAt(t + 3) && 116 === e.charCodeAt(t + 4) && 58 === e.charCodeAt(t + 5);
      }
      class Vde extends Event {
        constructor(e, t) {
          var r, n;
          super(e), this.code = null != (r = null == t ? void 0 : t.code) ? r : void 0, this.message = null != (n = null == t ? void 0 : t.message) ? n : void 0;
        }
        [Symbol.for("nodejs.util.inspect.custom")](e, t, r) {
          return r(Zde(this), t);
        }
        [Symbol.for("Deno.customInspect")](e, t) {
          return e(Zde(this), t);
        }
      }
      function Kde(e) {
        return e instanceof Error ? "errors" in e && Array.isArray(e.errors) ? e.errors.map(Kde).join(", ") : "cause" in e && e.cause instanceof Error ? `${e}: ${Kde(e.cause)}` : e.message : `${e}`;
      }
      function Zde(e) {
        return {
          type: e.type,
          message: e.message,
          code: e.code,
          defaultPrevented: e.defaultPrevented,
          cancelable: e.cancelable,
          timeStamp: e.timeStamp
        };
      }
      var Xde,
        Qde,
        epe,
        tpe,
        rpe,
        npe,
        ope,
        spe,
        ipe,
        ape,
        lpe,
        cpe,
        upe,
        dpe,
        ppe,
        hpe,
        mpe,
        fpe,
        gpe,
        ype,
        vpe,
        wpe,
        bpe,
        _pe = e => {
          throw TypeError(e);
        },
        Spe = (e, t, r) => t.has(e) || _pe("Cannot " + r),
        xpe = (e, t, r) => (Spe(e, t, "read from private field"), r ? r.call(e) : t.get(e)),
        kpe = (e, t, r) => t.has(e) ? _pe("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, r),
        Tpe = (e, t, r, n) => (Spe(e, t, "write to private field"), t.set(e, r), r),
        Epe = (e, t, r) => (Spe(e, t, "access private method"), r);
      class Cpe extends EventTarget {
        constructor(e, t) {
          var r, n;
          super(), kpe(this, dpe), this.CONNECTING = 0, this.OPEN = 1, this.CLOSED = 2, kpe(this, Xde), kpe(this, Qde), kpe(this, epe), kpe(this, tpe), kpe(this, rpe), kpe(this, npe), kpe(this, ope), kpe(this, spe, null), kpe(this, ipe), kpe(this, ape), kpe(this, lpe, null), kpe(this, cpe, null), kpe(this, upe, null), kpe(this, hpe, async e => {
            var t;
            xpe(this, ape).reset();
            const {
              body: r,
              redirected: n,
              status: o,
              headers: s
            } = e;
            if (204 === o) return Epe(this, dpe, vpe).call(this, "Server sent HTTP 204, not reconnecting", 204), void this.close();
            if (Tpe(this, epe, n ? new URL(e.url) : void 0), 200 !== o) return void Epe(this, dpe, vpe).call(this, `Non-200 status code (${o})`, o);
            if (!(s.get("content-type") || "").startsWith("text/event-stream")) return void Epe(this, dpe, vpe).call(this, 'Invalid content type, expected "text/event-stream"', o);
            if (xpe(this, Xde) === this.CLOSED) return;
            Tpe(this, Xde, this.OPEN);
            const i = new Event("open");
            if (null == (t = xpe(this, upe)) || t.call(this, i), this.dispatchEvent(i), "object" != typeof r || !r || !("getReader" in r)) return Epe(this, dpe, vpe).call(this, "Invalid response body, expected a web ReadableStream", o), void this.close();
            const a = new TextDecoder(),
              l = r.getReader();
            let c = !0;
            do {
              const {
                done: e,
                value: t
              } = await l.read();
              t && xpe(this, ape).feed(a.decode(t, {
                stream: !e
              })), e && (c = !1, xpe(this, ape).reset(), Epe(this, dpe, wpe).call(this));
            } while (c);
          }), kpe(this, mpe, e => {
            Tpe(this, ipe, void 0), "AbortError" !== e.name && "aborted" !== e.type && Epe(this, dpe, wpe).call(this, Kde(e));
          }), kpe(this, gpe, e => {
            "string" == typeof e.id && Tpe(this, spe, e.id);
            const t = new MessageEvent(e.event || "message", {
              data: e.data,
              origin: xpe(this, epe) ? xpe(this, epe).origin : xpe(this, Qde).origin,
              lastEventId: e.id || ""
            });
            xpe(this, cpe) && (!e.event || "message" === e.event) && xpe(this, cpe).call(this, t), this.dispatchEvent(t);
          }), kpe(this, ype, e => {
            Tpe(this, npe, e);
          }), kpe(this, bpe, () => {
            Tpe(this, ope, void 0), xpe(this, Xde) === this.CONNECTING && Epe(this, dpe, ppe).call(this);
          });
          try {
            if (e instanceof URL) Tpe(this, Qde, e);else {
              if ("string" != typeof e) throw new Error("Invalid URL");
              Tpe(this, Qde, new URL(e, function () {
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
          Tpe(this, ape, Wde({
            onEvent: xpe(this, gpe),
            onRetry: xpe(this, ype)
          })), Tpe(this, Xde, this.CONNECTING), Tpe(this, npe, 3e3), Tpe(this, rpe, null != (r = null == t ? void 0 : t.fetch) ? r : globalThis.fetch), Tpe(this, tpe, null != (n = null == t ? void 0 : t.withCredentials) && n), Epe(this, dpe, ppe).call(this);
        }
        get readyState() {
          return xpe(this, Xde);
        }
        get url() {
          return xpe(this, Qde).href;
        }
        get withCredentials() {
          return xpe(this, tpe);
        }
        get onerror() {
          return xpe(this, lpe);
        }
        set onerror(e) {
          Tpe(this, lpe, e);
        }
        get onmessage() {
          return xpe(this, cpe);
        }
        set onmessage(e) {
          Tpe(this, cpe, e);
        }
        get onopen() {
          return xpe(this, upe);
        }
        set onopen(e) {
          Tpe(this, upe, e);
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
          xpe(this, ope) && clearTimeout(xpe(this, ope)), xpe(this, Xde) !== this.CLOSED && (xpe(this, ipe) && xpe(this, ipe).abort(), Tpe(this, Xde, this.CLOSED), Tpe(this, ipe, void 0));
        }
      }
      Xde = new WeakMap(), Qde = new WeakMap(), epe = new WeakMap(), tpe = new WeakMap(), rpe = new WeakMap(), npe = new WeakMap(), ope = new WeakMap(), spe = new WeakMap(), ipe = new WeakMap(), ape = new WeakMap(), lpe = new WeakMap(), cpe = new WeakMap(), upe = new WeakMap(), dpe = new WeakSet(), ppe = function () {
        Tpe(this, Xde, this.CONNECTING), Tpe(this, ipe, new AbortController()), xpe(this, rpe)(xpe(this, Qde), Epe(this, dpe, fpe).call(this)).then(xpe(this, hpe)).catch(xpe(this, mpe));
      }, hpe = new WeakMap(), mpe = new WeakMap(), fpe = function () {
        var e;
        const t = {
          mode: "cors",
          redirect: "follow",
          headers: {
            Accept: "text/event-stream",
            ...(xpe(this, spe) ? {
              "Last-Event-ID": xpe(this, spe)
            } : void 0)
          },
          cache: "no-store",
          signal: null == (e = xpe(this, ipe)) ? void 0 : e.signal
        };
        return "window" in globalThis && (t.credentials = this.withCredentials ? "include" : "same-origin"), t;
      }, gpe = new WeakMap(), ype = new WeakMap(), vpe = function (e, t) {
        var r;
        xpe(this, Xde) !== this.CLOSED && Tpe(this, Xde, this.CLOSED);
        const n = new Vde("error", {
          code: t,
          message: e
        });
        null == (r = xpe(this, lpe)) || r.call(this, n), this.dispatchEvent(n);
      }, wpe = function (e, t) {
        var r;
        if (xpe(this, Xde) === this.CLOSED) return;
        Tpe(this, Xde, this.CONNECTING);
        const n = new Vde("error", {
          code: t,
          message: e
        });
        null == (r = xpe(this, lpe)) || r.call(this, n), this.dispatchEvent(n), Tpe(this, ope, setTimeout(xpe(this, bpe), xpe(this, npe)));
      }, bpe = new WeakMap(), Cpe.CONNECTING = 0, Cpe.OPEN = 1, Cpe.CLOSED = 2;
      Error;
      r(31762);
      var Ipe = r(1708);
      Ipe.platform;
      TransformStream;
      Error;
      new class {
        constructor({
          maxSchemasPerCompiler: e = 2048,
          createCompiler: t = () => new jde()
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
            r = (0, Ah.createHash)("sha256").update(t).digest("base64url"),
            n = this.compiled.get(r);
          if (void 0 !== n) return n;
          this.compiled.size >= this.maxSchemasPerCompiler && (this.compiler = this.createCompiler(), this.compiled.clear());
          const o = (t.includes('"$id"') ? this.createCompiler() : this.compiler).getValidator(e);
          return this.compiled.set(r, o), o;
        }
      }();
      "function" == typeof SuppressedError && SuppressedError;
      (0, et.Pu)(ide.fz, {
        description: "One MCP tools/call dial, split by payload, HTTP, and other dial failures",
        labelNames: ["error_class", "error_code", "transport"]
      });
      new Set();
      class Ape extends Error {
        constructor(e, t) {
          super(`Tool ${e} not found, available tools: ${t.join(", ")}`), this.toolName = e, this.availableTools = t, this.name = "McpToolNotFoundError";
        }
      }
      function Ppe(e) {
        if (e instanceof Ape) return !0;
        if (!(e instanceof Error) || "McpToolNotFoundError" !== e.name) return !1;
        const t = e;
        return "string" == typeof t.toolName && Array.isArray(t.availableTools);
      }
      Error;
      Error;
      Error;
      Error;
      "function" == typeof SuppressedError && SuppressedError;
      (0, dt.h)("DefinitionMcpLoader");
      Error;
      r(42233);
      class Mpe {
        constructor(e) {
          this.mcpAuthPath = e;
          const t = Mpe.mcpAuthPromises.get(e);
          if (t) this.mcpAuthPromise = t;else {
            const t = this.loadMcpAuth();
            this.mcpAuthPromise = t, Mpe.mcpAuthPromises.set(e, t), t.catch(() => {
              Mpe.mcpAuthPromises.get(e) === t && Mpe.mcpAuthPromises.delete(e);
            });
          }
          Mpe.saveLocks.has(e) || Mpe.saveLocks.set(e, Promise.resolve());
        }
        async loadMcpAuth() {
          try {
            const e = await (0, ZW.readFile)(this.mcpAuthPath, "utf8"),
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
          const t = Mpe.saveLocks.get(this.mcpAuthPath) ?? Promise.resolve();
          let r;
          Mpe.saveLocks.set(this.mcpAuthPath, new Promise(e => {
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
          await (0, ZW.mkdir)(xn.dirname(this.mcpAuthPath), {
            recursive: !0
          }), await (0, ZW.writeFile)(this.mcpAuthPath, JSON.stringify(e, null, 2));
        }
      }
      Mpe.mcpAuthPromises = new Map(), Mpe.saveLocks = new Map();
      var Rpe = function (e, t, r) {
          if (null != t) {
            if ("object" != typeof t && "function" != typeof t) throw new TypeError("Object expected.");
            var n, o;
            if (r) {
              if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
              n = t[Symbol.asyncDispose];
            }
            if (void 0 === n) {
              if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
              n = t[Symbol.dispose], r && (o = n);
            }
            if ("function" != typeof n) throw new TypeError("Object not disposable.");
            o && (n = function () {
              try {
                o.call(this);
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
        Ope = function (e) {
          return function (t) {
            function r(r) {
              t.error = t.hasError ? new e(r, t.error, "An error was suppressed during disposal.") : r, t.hasError = !0;
            }
            var n,
              o = 0;
            return function e() {
              for (; n = t.stack.pop();) try {
                if (!n.async && 1 === o) return o = 0, t.stack.push(n), Promise.resolve().then(e);
                if (n.dispose) {
                  var s = n.dispose.call(n.value);
                  if (n.async) return o |= 2, Promise.resolve(s).then(e, (function (t) {
                    return r(t), e();
                  }));
                } else o |= 1;
              } catch (e) {
                r(e);
              }
              if (1 === o) return t.hasError ? Promise.reject(t.error) : Promise.resolve();
              if (t.hasError) throw t.error;
            }();
          };
        }("function" == typeof SuppressedError ? SuppressedError : function (e, t, r) {
          var n = new Error(r);
          return n.name = "SuppressedError", n.error = e, n.suppressed = t, n;
        });
      const Dpe = (0, et.Pu)("mcp.filesystem.divergence", {
          description: "Divergence detected between MCP lease state and filesystem state",
          labelNames: ["divergence_type", "mcp_source", "configured_servers", "mcp_version"]
        }),
        Npe = (0, et.Pu)("mcp.filesystem.sync_check", {
          description: "MCP filesystem sync check executed",
          labelNames: ["synced", "mcp_source", "configured_servers", "mcp_version"]
        }),
        Fpe = (0, et.wt)("mcp.filesystem.sync_check.expected_servers", {
          description: "Number of expected MCP servers at last sync check",
          labelNames: ["mcp_source", "mcp_version"]
        }),
        Lpe = (0, et.wt)("mcp.filesystem.sync_check.actual_servers", {
          description: "Number of actual MCP servers on disk at last sync check",
          labelNames: ["mcp_source", "mcp_version"]
        }),
        Upe = (0, et.wt)("mcp.filesystem.sync_check.servers_missing", {
          description: "Number of expected MCP servers missing from disk at last sync check",
          labelNames: ["mcp_source", "mcp_version"]
        }),
        Bpe = (0, et.wt)("mcp.filesystem.sync_check.tool_mismatches", {
          description: "Number of MCP servers with tool count mismatches at last sync check",
          labelNames: ["mcp_source", "mcp_version"]
        }),
        $pe = (0, dt.h)("McpFileSystemWriter"),
        qpe = "mcpFsStructuredLogOptIn";
      function jpe(e, t) {
        return t?.includeStructuredLogs ? {
          ...(e ?? {}),
          [qpe]: !0
        } : e;
      }
      const Jpe = {
          debug(e, t, r, n) {
            $pe.debug(e, t, jpe(r, n));
          },
          info(e, t, r, n) {
            $pe.info(e, t, jpe(r, n));
          },
          warn(e, t, r, n) {
            $pe.warn(e, t, jpe(r, n));
          },
          error(e, t, r, n, o) {
            $pe.error(e, t, r, jpe(n, o));
          }
        },
        zpe = "mcps",
        Hpe = "tools",
        Wpe = "~staging",
        Gpe = "~prev",
        Ype = "mcp_auth",
        Vpe = "Authenticate this MCP server so its tools can be used. Call this tool through your MCP tool-calling interface when STATUS.md indicates this server needs authentication.",
        Kpe = "# >>> CURSOR MANAGED BLOCK >>>",
        Zpe = "# <<< CURSOR MANAGED BLOCK <<<",
        Xpe = ["# Ignore everything in .cursor", "*", "# Un-ignore projects so we can descend to allowlisted subdirs", "!projects/", "projects/*", "!projects/*/", "projects/*/*", "# MCP tool descriptors, resources, prompts", "!projects/*/mcps/", "!projects/*/mcps/**", "# Agent transcripts for citation", "!projects/*/agent-transcripts/", "!projects/*/agent-transcripts/**", "# Terminal output files", "!projects/*/terminals/", "!projects/*/terminals/**", "# Conversation notes (shared scratchpad)", "!projects/*/agent-notes/", "!projects/*/agent-notes/**", "# Large tool output files", "!projects/*/agent-tools/", "!projects/*/agent-tools/**", "# Plugin cache (rules, skills, agents)", "!plugins/", "!plugins/**", "# Built-in Cursor skills", "!skills-cursor/", "!skills-cursor/**", "# User's personal skills", "!skills/", "!skills/**", "# User's personal slash commands", "!commands/", "!commands/**", "# User's plan files", "!plans/", "!plans/**", "# Subagent state/transcripts", "!subagents/", "!subagents/**", "# User-level cursor rules", "!rules/", "!rules/**"].join("\n");
      function Qpe(e, t, r = 15e3) {
        let n;
        return Promise.race([e.catch(() => t), new Promise(e => {
          n = setTimeout(() => e(t), r);
        })]).finally(() => clearTimeout(n));
      }
      function ehe(e) {
        return e.replace(/[^a-zA-Z0-9_-]/g, "_");
      }
      function the(e) {
        if (void 0 === e) return;
        const t = e.trim();
        return t.length > 0 ? t : void 0;
      }
      function rhe(e) {
        return {
          clientKey: e.serverIdentifier,
          providerIdentifier: e.serverName,
          plugin: e.plugin,
          marketplace: e.marketplace,
          pluginId: e.pluginId,
          marketplaceId: e.marketplaceId,
          toolName: Ype,
          name: Ype,
          description: e.authToolDescription,
          inputSchema: {
            type: "object",
            properties: {},
            additionalProperties: !1
          }
        };
      }
      function nhe(e) {
        switch (e.kind) {
          case "loading":
            return "initializing";
          case "requires_authentication":
            return "needsAuth";
          case "ready":
            return "connected";
          case "error":
            return "error";
          default:
            return "disconnected";
        }
      }
      function ohe(e) {
        if (Array.isArray(e)) return e.map(e => ohe(e));
        if (null !== e && "object" == typeof e) {
          const t = Object.entries(e).filter(([, e]) => void 0 !== e).sort(([e], [t]) => e < t ? -1 : e > t ? 1 : 0).map(([e, t]) => [e, ohe(t)]);
          return Object.fromEntries(t);
        }
        return e;
      }
      function she(e) {
        return JSON.stringify(ohe(e));
      }
      function ihe(e) {
        const t = e.map(e => ({
          value: e,
          key: she(e)
        }));
        return t.sort((e, t) => e.key < t.key ? -1 : e.key > t.key ? 1 : 0), t.map(e => e.value);
      }
      function ahe(e) {
        const t = ihe(e.tools.map(e => ({
            name: e.toolName,
            description: e.description,
            inputSchema: e.inputSchema,
            outputSchema: e.outputSchema
          }))),
          r = ihe(e.resources.map(e => ({
            uri: e.uri,
            name: e.name,
            description: e.description,
            mimeType: e.mimeType
          }))),
          n = ihe(e.prompts.map(e => ({
            name: e.name,
            description: e.description,
            arguments: e.arguments
          })));
        return she({
          id: e.serverIdentifier,
          name: e.serverName,
          plugin: e.plugin,
          marketplace: e.marketplace,
          pluginId: e.pluginId,
          marketplaceId: e.marketplaceId,
          tools: t,
          resources: r,
          prompts: n,
          instructions: e.instructions,
          status: e.status
        });
      }