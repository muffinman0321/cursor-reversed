"use strict";

    n.r(r), n.d(r, {
      activate: () => ca,
      deactivate: () => pa
    });
    const e = require("vscode");
    async function t(t) {
      const n = new URLSearchParams(t.query),
        r = n.get("name"),
        o = n.get("config");
      if (!r || !o) return void e.window.showErrorMessage('Missing "name" or "config" parameter in deep link.');
      let i;
      try {
        const e = (s = o, Buffer.from(s, "base64").toString("utf8"));
        i = JSON.parse(e);
      } catch (t) {
        return void e.window.showErrorMessage("Invalid server configuration provided: Not valid JSON.");
      }
      var s;
      if ("object" != typeof i || null === i) return void e.window.showErrorMessage("Invalid server configuration provided: Must be a JSON object.");
      const a = i;
      await e.commands.executeCommand("aiSettings.action.open", "mcp"), await e.commands.executeCommand("mcp.deeplinkInstall", r, a);
    }
    const o = 3e4;
    let i;
    function s() {
      const t = e.cursor.getCursorCreds()?.backendUrl,
        n = e.cursor.getCursorAuthToken();
      if (t && n) return {
        backendUrl: t,
        accessToken: n
      };
    }
    function a() {
      const t = s();
      return t ? Promise.resolve(t) : (i ??= (Promise.resolve(e.cursor.triggerRefreshCursorAuthToken()).catch(() => {}), new Promise((t, n) => {
        const r = [],
          i = setTimeout(() => {
            a(), n(new Error("Timed out waiting for Cursor backend credentials"));
          }, o),
          a = () => {
            clearTimeout(i);
            for (const e of r) e.dispose();
          },
          u = () => {
            const e = s();
            e && (a(), t(e));
          };
        r.push(e.cursor.onDidChangeCursorAuthToken(u), e.cursor.onDidChangeCursorCreds(u)), u();
      })).finally(() => {
        i = void 0;
      }), i);
    }
    var u,
      l = n(6404),
      c = n(9507);
    function p(e) {
      const t = u[e];
      return "string" != typeof t ? e.toString() : t[0].toLowerCase() + t.substring(1).replace(/[A-Z]/g, e => "_" + e.toLowerCase());
    }
    let d;
    !function (e) {
      e[e.Canceled = 1] = "Canceled", e[e.Unknown = 2] = "Unknown", e[e.InvalidArgument = 3] = "InvalidArgument", e[e.DeadlineExceeded = 4] = "DeadlineExceeded", e[e.NotFound = 5] = "NotFound", e[e.AlreadyExists = 6] = "AlreadyExists", e[e.PermissionDenied = 7] = "PermissionDenied", e[e.ResourceExhausted = 8] = "ResourceExhausted", e[e.FailedPrecondition = 9] = "FailedPrecondition", e[e.Aborted = 10] = "Aborted", e[e.OutOfRange = 11] = "OutOfRange", e[e.Unimplemented = 12] = "Unimplemented", e[e.Internal = 13] = "Internal", e[e.Unavailable = 14] = "Unavailable", e[e.DataLoss = 15] = "DataLoss", e[e.Unauthenticated = 16] = "Unauthenticated";
    }(u || (u = {}));
    class f extends Error {
      constructor(e, t = u.Unknown, n, r, o) {
        super(function (e, t) {
          return e.length ? `[${p(t)}] ${e}` : `[${p(t)}]`;
        }(e, t)), this.name = "ConnectError", Object.setPrototypeOf(this, new.target.prototype), this.rawMessage = e, this.code = t, this.metadata = new Headers(null != n ? n : {}), this.details = null != r ? r : [], this.cause = o;
      }
      static from(e, t = u.Unknown) {
        return e instanceof f ? e : e instanceof Error ? "AbortError" == e.name ? new f(e.message, u.Canceled) : new f(e.message, t, void 0, void 0, e) : new f(String(e), t, void 0, void 0, e);
      }
      findDetails(e) {
        const t = "typeName" in e ? {
            findMessage: t => t === e.typeName ? e : void 0
          } : e,
          n = [];
        for (const e of this.details) {
          if ("getType" in e) {
            t.findMessage(e.getType().typeName) && n.push(e);
            continue;
          }
          const r = t.findMessage(e.type);
          if (r) try {
            n.push(r.fromBinary(e.value));
          } catch (e) {}
        }
        return n;
      }
    }
    const m = 4294967295,
      h = m,
      g = 1024;
    function y(e, t, n = !1) {
      if (t > e) {
        let r = `message size is larger than configured readMaxBytes ${e}`;
        throw n && (r = `message size ${t} is larger than configured readMaxBytes ${e}`), new f(r, u.ResourceExhausted);
      }
    }
    function T(e) {
      return new w(e);
    }
    class w {
      constructor(e) {
        this.readMaxBytes = e, this.header = new Uint8Array(5), this.headerView = new DataView(this.header.buffer), this.buf = [];
      }
      get byteLength() {
        return this.buf.reduce((e, t) => e + t.byteLength, 0);
      }
      decode(e) {
        this.buf.push(e);
        const t = [];
        for (;;) {
          let e = this.pop();
          if (!e) break;
          t.push(e);
        }
        return t;
      }
      pop() {
        if ((this.env || (this.env = this.head(), this.env)) && this.cons(this.env.data)) {
          const e = this.env;
          return this.env = void 0, e;
        }
      }
      head() {
        if (!this.cons(this.header)) return;
        const e = this.headerView.getUint8(0),
          t = this.headerView.getUint32(1);
        return y(this.readMaxBytes, t, !0), {
          flags: e,
          data: new Uint8Array(t)
        };
      }
      cons(e) {
        const t = e.byteLength;
        if (this.byteLength < t) return !1;
        let n = 0;
        for (; n < t;) {
          const r = this.buf.shift();
          r.byteLength > t - n ? (e.set(r.subarray(0, t - n), n), this.buf.unshift(r.subarray(t - n)), n += t - n) : (e.set(r, n), n += r.byteLength);
        }
        return !0;
      }
    }
    async function E(e, t, n) {
      let {
        flags: r,
        data: o
      } = e;
      if (!(1 & ~r)) throw new f("invalid envelope, already compressed", u.Internal);
      return t && o.byteLength >= n && (o = await t.compress(o), r |= 1), {
        data: o,
        flags: r
      };
    }
    async function v(e, t, n) {
      let {
        flags: r,
        data: o
      } = e;
      if (!(1 & ~r)) {
        if (!t) throw new f("received compressed envelope, but do not know how to decompress", u.Internal);
        o = await t.decompress(o, n), r ^= 1;
      }
      return {
        data: o,
        flags: r
      };
    }
    function b(e, t) {
      const n = new Uint8Array(t.length + 5);
      n.set(t, 5);
      const r = new DataView(n.buffer, n.byteOffset, n.byteLength);
      return r.setUint8(0, e), r.setUint32(1, t.length), n;
    }
    var _ = function (e) {
        if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
        var t,
          n = e[Symbol.asyncIterator];
        return n ? n.call(e) : (e = "function" == typeof __values ? __values(e) : e[Symbol.iterator](), t = {}, r("next"), r("throw"), r("return"), t[Symbol.asyncIterator] = function () {
          return this;
        }, t);
        function r(n) {
          t[n] = e[n] && function (t) {
            return new Promise((function (r, o) {
              (function (e, t, n, r) {
                Promise.resolve(r).then((function (t) {
                  e({
                    value: t,
                    done: n
                  });
                }), t);
              })(r, o, (t = e[n](t)).done, t.value);
            }));
          };
        }
      },
      S = function (e) {
        return this instanceof S ? (this.v = e, this) : new S(e);
      },
      N = function (e, t, n) {
        if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
        var r,
          o = n.apply(e, t || []),
          i = [];
        return r = {}, s("next"), s("throw"), s("return", (function (e) {
          return function (t) {
            return Promise.resolve(t).then(e, l);
          };
        })), r[Symbol.asyncIterator] = function () {
          return this;
        }, r;
        function s(e, t) {
          o[e] && (r[e] = function (t) {
            return new Promise((function (n, r) {
              i.push([e, t, n, r]) > 1 || a(e, t);
            }));
          }, t && (r[e] = t(r[e])));
        }
        function a(e, t) {
          try {
            (n = o[e](t)).value instanceof S ? Promise.resolve(n.value.v).then(u, l) : c(i[0][2], n);
          } catch (e) {
            c(i[0][3], e);
          }
          var n;
        }
        function u(e) {
          a("next", e);
        }
        function l(e) {
          a("throw", e);
        }
        function c(e, t) {
          e(t), i.shift(), i.length && a(i[0][0], i[0][1]);
        }
      },
      k = function (e) {
        var t, n;
        return t = {}, r("next"), r("throw", (function (e) {
          throw e;
        })), r("return"), t[Symbol.iterator] = function () {
          return this;
        }, t;
        function r(r, o) {
          t[r] = e[r] ? function (t) {
            return (n = !n) ? {
              value: S(e[r](t)),
              done: !1
            } : o ? o(t) : t;
          } : o;
        }
      };
    function I(e, ...t) {
      return N(this, arguments, (function* () {
        var n;
        const [r, o] = function (e) {
          let t;
          "function" != typeof e[e.length - 1] && (t = e.pop());
          return [e, t];
        }(t);
        let i;
        const s = e[Symbol.asyncIterator]();
        let a = {
          [Symbol.asyncIterator]: () => s
        };
        !0 === (null == o ? void 0 : o.propagateDownStreamError) && (a = i = D(a));
        for (const e of r) a = e(a);
        const u = a[Symbol.asyncIterator]();
        try {
          for (;;) {
            const e = yield S(u.next());
            if (!0 === e.done) break;
            if (i) try {
              yield yield S(e.value);
            } catch (e) {
              throw yield S(i.abort(e)), e;
            } else yield yield S(e.value);
          }
        } finally {
          !0 === (null == o ? void 0 : o.propagateDownStreamError) && (null === (n = s.return) || void 0 === n || n.call(s).catch(() => {}));
        }
      }));
    }
    function O(e, t, n) {
      return void 0 === t || void 0 === n ? function (t) {
        return N(this, arguments, (function* () {
          var n, r, o, i;
          try {
            for (var s, a = !0, u = _(t); !(n = (s = yield S(u.next())).done); a = !0) {
              i = s.value, a = !1;
              const t = i,
                n = e.serialize(t);
              yield yield S({
                flags: 0,
                data: n
              });
            }
          } catch (e) {
            r = {
              error: e
            };
          } finally {
            try {
              a || n || !(o = u.return) || (yield S(o.call(u)));
            } finally {
              if (r) throw r.error;
            }
          }
        }));
      } : function (r) {
        return N(this, arguments, (function* () {
          var o, i, s, a;
          try {
            for (var u, l = !0, c = _(r); !(o = (u = yield S(c.next())).done); l = !0) {
              a = u.value, l = !1;
              const r = a;
              let o,
                i = 0;
              r.end ? (i |= t, o = n.serialize(r.value)) : o = e.serialize(r.value), yield yield S({
                flags: i,
                data: o
              });
            }
          } catch (e) {
            i = {
              error: e
            };
          } finally {
            try {
              l || o || !(s = c.return) || (yield S(s.call(c)));
            } finally {
              if (i) throw i.error;
            }
          }
        }));
      };
    }
    function P(e, t, n) {
      return n && void 0 !== t ? function (r) {
        return N(this, arguments, (function* () {
          var o, i, s, a;
          try {
            for (var u, l = !0, c = _(r); !(o = (u = yield S(c.next())).done); l = !0) {
              a = u.value, l = !1;
              const {
                flags: r,
                data: o
              } = a;
              (r & t) === t ? yield yield S({
                value: n.parse(o),
                end: !0
              }) : yield yield S({
                value: e.parse(o),
                end: !1
              });
            }
          } catch (e) {
            i = {
              error: e
            };
          } finally {
            try {
              l || o || !(s = c.return) || (yield S(s.call(c)));
            } finally {
              if (i) throw i.error;
            }
          }
        }));
      } : function (r) {
        return N(this, arguments, (function* () {
          var o, i, s, a;
          try {
            for (var l, c = !0, p = _(r); !(o = (l = yield S(p.next())).done); c = !0) {
              a = l.value, c = !1;
              const {
                flags: r,
                data: o
              } = a;
              if (void 0 === t || (r & t) !== t) yield yield S(e.parse(o));else if (null === n) throw new f("unexpected end flag", u.InvalidArgument);
            }
          } catch (e) {
            i = {
              error: e
            };
          } finally {
            try {
              c || o || !(s = p.return) || (yield S(s.call(p)));
            } finally {
              if (i) throw i.error;
            }
          }
        }));
      };
    }
    function M(e, t) {
      return function (n) {
        return N(this, arguments, (function* () {
          var r, o, i, s;
          try {
            for (var a, u = !0, l = _(n); !(r = (a = yield S(l.next())).done); u = !0) {
              s = a.value, u = !1;
              const n = s;
              yield yield S(yield S(E(n, e, t)));
            }
          } catch (e) {
            o = {
              error: e
            };
          } finally {
            try {
              u || r || !(i = l.return) || (yield S(i.call(l)));
            } finally {
              if (o) throw o.error;
            }
          }
        }));
      };
    }
    function F(e, t) {
      return function (n) {
        return N(this, arguments, (function* () {
          var r, o, i, s;
          try {
            for (var a, u = !0, l = _(n); !(r = (a = yield S(l.next())).done); u = !0) {
              s = a.value, u = !1;
              const n = s;
              yield yield S(yield S(v(n, e, t)));
            }
          } catch (e) {
            o = {
              error: e
            };
          } finally {
            try {
              u || r || !(i = l.return) || (yield S(i.call(l)));
            } finally {
              if (o) throw o.error;
            }
          }
        }));
      };
    }
    async function R(e, t, n) {
      var r, o, i, s, a, l, c, p;
      const [d, m] = function (e) {
        if (null == e) return [!1, 0];
        const t = "string" == typeof e ? parseInt(e, 10) : e;
        if (!Number.isSafeInteger(t) || t < 0) return [!1, t];
        return [!0, t];
      }(n);
      if (d) {
        m > t && y(t, m, !0);
        const n = new Uint8Array(m);
        let a = 0;
        try {
          for (var h, g = !0, T = _(e); !(r = (h = await T.next()).done); g = !0) {
            s = h.value, g = !1;
            const e = s;
            if (a + e.byteLength > m) throw new f(`protocol error: promised ${m} bytes, received ${a + e.byteLength}`, u.InvalidArgument);
            n.set(e, a), a += e.byteLength;
          }
        } catch (e) {
          o = {
            error: e
          };
        } finally {
          try {
            g || r || !(i = T.return) || (await i.call(T));
          } finally {
            if (o) throw o.error;
          }
        }
        if (a < m) throw new f(`protocol error: promised ${m} bytes, received ${a}`, u.InvalidArgument);
        return n;
      }
      const w = [];
      let E = 0;
      try {
        for (var v, b = !0, S = _(e); !(a = (v = await S.next()).done); b = !0) {
          p = v.value, b = !1;
          const e = p;
          E += e.byteLength, y(t, E), w.push(e);
        }
      } catch (e) {
        l = {
          error: e
        };
      } finally {
        try {
          b || a || !(c = S.return) || (await c.call(S));
        } finally {
          if (l) throw l.error;
        }
      }
      const N = new Uint8Array(E);
      let k = 0;
      for (let e = w.shift(); e; e = w.shift()) N.set(e, k), k += e.byteLength;
      return N;
    }
    function D(e) {
      const t = e[Symbol.asyncIterator]();
      if (void 0 === t.throw) throw new Error("AsyncIterable does not implement throw");
      const n = t;
      let r,
        o,
        i = {
          next: () => (o = n.next().finally(() => {
            o = void 0;
          }), o),
          throw: e => n.throw(e)
        };
      void 0 !== t.return && (i = Object.assign(Object.assign({}, i), {
        return: e => n.return(e)
      }));
      let s = !1;
      return {
        abort(e) {
          if (r) return r.state;
          const t = () => n.throw(e).then(e => !0 === e.done ? "completed" : "caught", () => "rethrown");
          return o ? (r = {
            reason: e,
            state: o.then(t, t)
          }, r.state) : (r = {
            reason: e,
            state: t()
          }, r.state);
        },
        [Symbol.asyncIterator]() {
          if (s) throw new Error("AsyncIterable cannot be re-used");
          return s = !0, i;
        }
      };
    }
    function A(e) {
      return N(this, arguments, (function* () {
        yield S(yield* k(_(e)));
      }));
    }
    var B = function (e) {
        if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
        var t,
          n = e[Symbol.asyncIterator];
        return n ? n.call(e) : (e = "function" == typeof __values ? __values(e) : e[Symbol.iterator](), t = {}, r("next"), r("throw"), r("return"), t[Symbol.asyncIterator] = function () {
          return this;
        }, t);
        function r(n) {
          t[n] = e[n] && function (t) {
            return new Promise((function (r, o) {
              (function (e, t, n, r) {
                Promise.resolve(r).then((function (t) {
                  e({
                    value: t,
                    done: n
                  });
                }), t);
              })(r, o, (t = e[n](t)).done, t.value);
            }));
          };
        }
      },
      U = function (e) {
        return this instanceof U ? (this.v = e, this) : new U(e);
      },
      J = function (e) {
        var t, n;
        return t = {}, r("next"), r("throw", (function (e) {
          throw e;
        })), r("return"), t[Symbol.iterator] = function () {
          return this;
        }, t;
        function r(r, o) {
          t[r] = e[r] ? function (t) {
            return (n = !n) ? {
              value: U(e[r](t)),
              done: !1
            } : o ? o(t) : t;
          } : o;
        }
      },
      x = function (e, t, n) {
        if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
        var r,
          o = n.apply(e, t || []),
          i = [];
        return r = {}, s("next"), s("throw"), s("return", (function (e) {
          return function (t) {
            return Promise.resolve(t).then(e, l);
          };
        })), r[Symbol.asyncIterator] = function () {
          return this;
        }, r;
        function s(e, t) {
          o[e] && (r[e] = function (t) {
            return new Promise((function (n, r) {
              i.push([e, t, n, r]) > 1 || a(e, t);
            }));
          }, t && (r[e] = t(r[e])));
        }
        function a(e, t) {
          try {
            (n = o[e](t)).value instanceof U ? Promise.resolve(n.value.v).then(u, l) : c(i[0][2], n);
          } catch (e) {
            c(i[0][3], e);
          }
          var n;
        }
        function u(e) {
          a("next", e);
        }
        function l(e) {
          a("throw", e);
        }
        function c(e, t) {
          e(t), i.shift(), i.length && a(i[0][0], i[0][1]);
        }
      };
    function L(e, t) {
      return function (e, t) {
        const n = {};
        for (const [r, o] of Object.entries(e.methods)) {
          const i = t(Object.assign(Object.assign({}, o), {
            localName: r,
            service: e
          }));
          null != i && (n[r] = i);
        }
        return n;
      }(e, n => {
        switch (n.kind) {
          case c.MethodKind.Unary:
            return function (e, t, n) {
              return async function (r, o) {
                var i, s;
                const a = await e.unary(t, n, null == o ? void 0 : o.signal, null == o ? void 0 : o.timeoutMs, null == o ? void 0 : o.headers, r, null == o ? void 0 : o.contextValues);
                return null === (i = null == o ? void 0 : o.onHeader) || void 0 === i || i.call(o, a.header), null === (s = null == o ? void 0 : o.onTrailer) || void 0 === s || s.call(o, a.trailer), a.message;
              };
            }(t, e, n);
          case c.MethodKind.ServerStreaming:
            return function (e, t, n) {
              return function (r, o) {
                return j(e.stream(t, n, null == o ? void 0 : o.signal, null == o ? void 0 : o.timeoutMs, null == o ? void 0 : o.headers, A([r]), null == o ? void 0 : o.contextValues), o);
              };
            }(t, e, n);
          case c.MethodKind.ClientStreaming:
            return function (e, t, n) {
              return async function (r, o) {
                var i, s, a, l, c, p;
                const d = await e.stream(t, n, null == o ? void 0 : o.signal, null == o ? void 0 : o.timeoutMs, null == o ? void 0 : o.headers, r, null == o ? void 0 : o.contextValues);
                let m;
                null === (c = null == o ? void 0 : o.onHeader) || void 0 === c || c.call(o, d.header);
                let h = 0;
                try {
                  for (var g, y = !0, T = B(d.message); !(i = (g = await T.next()).done); y = !0) {
                    l = g.value, y = !1;
                    m = l, h++;
                  }
                } catch (e) {
                  s = {
                    error: e
                  };
                } finally {
                  try {
                    y || i || !(a = T.return) || (await a.call(T));
                  } finally {
                    if (s) throw s.error;
                  }
                }
                if (!m) throw new f("protocol error: missing response message", u.Unimplemented);
                if (h > 1) throw new f("protocol error: received extra messages for client streaming method", u.Unimplemented);
                return null === (p = null == o ? void 0 : o.onTrailer) || void 0 === p || p.call(o, d.trailer), m;
              };
            }(t, e, n);
          case c.MethodKind.BiDiStreaming:
            return function (e, t, n) {
              return function (r, o) {
                return j(e.stream(t, n, null == o ? void 0 : o.signal, null == o ? void 0 : o.timeoutMs, null == o ? void 0 : o.headers, r, null == o ? void 0 : o.contextValues), o);
              };
            }(t, e, n);
          default:
            return null;
        }
      });
    }
    function C(e, t) {
      return L(e, t);
    }
    function j(e, t) {
      const n = function () {
        return x(this, arguments, (function* () {
          var n, r;
          const o = yield U(e);
          null === (n = null == t ? void 0 : t.onHeader) || void 0 === n || n.call(t, o.header), yield U(yield* J(B(o.message))), null === (r = null == t ? void 0 : t.onTrailer) || void 0 === r || r.call(t, o.trailer);
        }));
      }()[Symbol.asyncIterator]();
      return {
        [Symbol.asyncIterator]: () => ({
          next: () => n.next()
        })
      };
    }
    const q = require("zlib");
    var V,
      Y = n(9023);
    function G(e) {
      let t = u.Internal;
      const n = $(e).map(K);
      n.some(e => "ERR_STREAM_WRITE_AFTER_END" == e.code) || n.some(e => "ERR_STREAM_DESTROYED" == e.code || "ERR_HTTP2_INVALID_STREAM" == e.code || "ECONNRESET" == e.code) ? t = u.Aborted : n.some(e => "ETIMEDOUT" == e.code || "ENOTFOUND" == e.code || "EAI_AGAIN" == e.code || "ECONNREFUSED" == e.code) && (t = u.Unavailable);
      const r = f.from(e, t);
      return r !== e && (r.cause = e), r;
    }
    function $(e) {
      const t = [];
      for (; e instanceof Error && !t.includes(e) && (t.push(e), "cause" in e);) e = e.cause;
      return t;
    }
    function K(e) {
      const t = {};
      return e instanceof Error && ("code" in e && "string" == typeof e.code && (t.code = e.code), "syscall" in e && "string" == typeof e.syscall && (t.syscall = e.syscall)), t;
    }
    !function (e) {
      e[e.PROTOCOL_ERROR = 1] = "PROTOCOL_ERROR", e[e.INTERNAL_ERROR = 2] = "INTERNAL_ERROR", e[e.FLOW_CONTROL_ERROR = 3] = "FLOW_CONTROL_ERROR", e[e.SETTINGS_TIMEOUT = 4] = "SETTINGS_TIMEOUT", e[e.STREAM_CLOSED = 5] = "STREAM_CLOSED", e[e.FRAME_SIZE_ERROR = 6] = "FRAME_SIZE_ERROR", e[e.REFUSED_STREAM = 7] = "REFUSED_STREAM", e[e.CANCEL = 8] = "CANCEL", e[e.COMPRESSION_ERROR = 9] = "COMPRESSION_ERROR", e[e.CONNECT_ERROR = 10] = "CONNECT_ERROR", e[e.ENHANCE_YOUR_CALM = 11] = "ENHANCE_YOUR_CALM", e[e.INADEQUATE_SECURITY = 12] = "INADEQUATE_SECURITY", e[e.HTTP_1_1_REQUIRED = 13] = "HTTP_1_1_REQUIRED";
    }(V || (V = {}));
    const W = (0, Y.promisify)(q.gzip),
      X = (0, Y.promisify)(q.gunzip),
      H = (0, Y.promisify)(q.brotliCompress),
      z = (0, Y.promisify)(q.brotliDecompress),
      Z = {
        name: "gzip",
        compress: e => W(e, {}),
        decompress: (e, t) => 0 == e.length ? Promise.resolve(new Uint8Array(0)) : ee(X(e, {
          maxOutputLength: t
        }), t)
      },
      Q = {
        name: "br",
        compress: e => H(e, {}),
        decompress: (e, t) => 0 == e.length ? Promise.resolve(new Uint8Array(0)) : ee(z(e, {
          maxOutputLength: t
        }), t)
      };
    function ee(e, t) {
      return e.catch(e => {
        const n = K(e);
        let r = u.Internal,
          o = "decompression failed";
        switch (n.code) {
          case "ERR_BUFFER_TOO_LARGE":
            r = u.ResourceExhausted, o = `message is larger than configured readMaxBytes ${t} after decompression`;
            break;
          case "Z_DATA_ERROR":
          case "ERR_PADDING_2":
            r = u.InvalidArgument;
            break;
          default:
            void 0 !== n.code && n.code.startsWith("ERR__ERROR_FORMAT_") && (r = u.InvalidArgument);
        }
        return Promise.reject(new f(o, r, void 0, void 0, e));
      });
    }
    const te = require("http2"),
      ne = require("http"),
      re = require("https");
    function oe(e) {
      const t = new Headers();
      for (const [n, r] of Object.entries(e)) if (!n.startsWith(":") && void 0 !== r) if ("string" == typeof r) t.append(n, r);else if ("number" == typeof r) t.append(n, String(r));else for (const e of r) t.append(n, e);
      return t;
    }
    function ie(e, t) {
      if (void 0 === e && void 0 === t) return;
      const n = Object.create(null);
      if (void 0 !== t) for (const [e, r] of Object.entries(t)) Array.isArray(r) ? n[e] = r.concat() : void 0 !== r && (n[e] = r);
      if (void 0 !== e) if (Array.isArray(e)) for (const [t, r] of e) se(n, t, r);else if ("forEach" in e) "function" == typeof e.forEach && e.forEach((e, t) => {
        se(n, t, e);
      });else for (const [t, r] of Object.entries(e)) se(n, t, r);
      return n;
    }
    function se(e, t, n) {
      const r = e[t = t.toLowerCase()];
      Array.isArray(r) ? r.push(n) : e[t] = void 0 === r ? n : [r.toString(), n];
    }
    function ae(e) {
      if (!e.aborted) return;
      if (void 0 !== e.reason) return e.reason;
      const t = new Error("This operation was aborted");
      return t.name = "AbortError", t;
    }