50081(e, t, r) {
      "use strict";

      r.d(t, {
        T$: () => A,
        Jt: () => P,
        Fs: () => y,
        WK: () => f,
        Xw: () => E,
        SM: () => g,
        du: () => w,
        fM: () => S,
        ew: () => k,
        yQ: () => I,
        uv: () => b,
        p_: () => v,
        XO: () => _,
        pY: () => x,
        zm: () => C
      });
      var n = r(98106),
        s = r(16090),
        o = r(3120);
      function i(e) {
        return new a(e);
      }
      class a {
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
          return (0, o.kk)(this.readMaxBytes, t, !0), {
            flags: e,
            data: new Uint8Array(t)
          };
        }
        cons(e) {
          const t = e.byteLength;
          if (this.byteLength < t) return !1;
          let r = 0;
          for (; r < t;) {
            const n = this.buf.shift();
            n.byteLength > t - r ? (e.set(n.subarray(0, t - r), r), this.buf.unshift(n.subarray(t - r)), r += t - r) : (e.set(n, r), r += n.byteLength);
          }
          return !0;
        }
      }
      async function c(e, t, r) {
        let {
          flags: o,
          data: i
        } = e;
        if (!(1 & ~o)) throw new s.T("invalid envelope, already compressed", n.C.Internal);
        return t && i.byteLength >= r && (i = await t.compress(i), o |= 1), {
          data: i,
          flags: o
        };
      }
      async function l(e, t, r) {
        let {
          flags: o,
          data: i
        } = e;
        if (!(1 & ~o)) {
          if (!t) throw new s.T("received compressed envelope, but do not know how to decompress", n.C.Internal);
          i = await t.decompress(i, r), o ^= 1;
        }
        return {
          data: i,
          flags: o
        };
      }
      function u(e, t) {
        const r = new Uint8Array(t.length + 5);
        r.set(t, 5);
        const n = new DataView(r.buffer, r.byteOffset, r.byteLength);
        return n.setUint8(0, e), n.setUint32(1, t.length), r;
      }
      var d = function (e) {
          if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
          var t,
            r = e[Symbol.asyncIterator];
          return r ? r.call(e) : (e = "function" == typeof __values ? __values(e) : e[Symbol.iterator](), t = {}, n("next"), n("throw"), n("return"), t[Symbol.asyncIterator] = function () {
            return this;
          }, t);
          function n(r) {
            t[r] = e[r] && function (t) {
              return new Promise((function (n, s) {
                (function (e, t, r, n) {
                  Promise.resolve(n).then((function (t) {
                    e({
                      value: t,
                      done: r
                    });
                  }), t);
                })(n, s, (t = e[r](t)).done, t.value);
              }));
            };
          }
        },
        p = function (e) {
          return this instanceof p ? (this.v = e, this) : new p(e);
        },
        m = function (e, t, r) {
          if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
          var n,
            s = r.apply(e, t || []),
            o = [];
          return n = {}, i("next"), i("throw"), i("return", (function (e) {
            return function (t) {
              return Promise.resolve(t).then(e, l);
            };
          })), n[Symbol.asyncIterator] = function () {
            return this;
          }, n;
          function i(e, t) {
            s[e] && (n[e] = function (t) {
              return new Promise((function (r, n) {
                o.push([e, t, r, n]) > 1 || a(e, t);
              }));
            }, t && (n[e] = t(n[e])));
          }
          function a(e, t) {
            try {
              (r = s[e](t)).value instanceof p ? Promise.resolve(r.value.v).then(c, l) : u(o[0][2], r);
            } catch (e) {
              u(o[0][3], e);
            }
            var r;
          }
          function c(e) {
            a("next", e);
          }
          function l(e) {
            a("throw", e);
          }
          function u(e, t) {
            e(t), o.shift(), o.length && a(o[0][0], o[0][1]);
          }
        },
        h = function (e) {
          var t, r;
          return t = {}, n("next"), n("throw", (function (e) {
            throw e;
          })), n("return"), t[Symbol.iterator] = function () {
            return this;
          }, t;
          function n(n, s) {
            t[n] = e[n] ? function (t) {
              return (r = !r) ? {
                value: p(e[n](t)),
                done: !1
              } : s ? s(t) : t;
            } : s;
          }
        };
      function f(e, ...t) {
        const [r, n, s] = function (e) {
          let t;
          "function" != typeof e[e.length - 1] && (t = e.pop());
          const r = e.pop();
          return [e, r, t];
        }(t);
        let o,
          i = e;
        return !0 === (null == s ? void 0 : s.propagateDownStreamError) && (i = o = T(i)), i = y(i, ...r, {
          propagateDownStreamError: !1
        }), n(i).catch(e => o ? o.abort(e).then(() => Promise.reject(e)) : Promise.reject(e));
      }
      function g(e, t) {
        return async function (r) {
          return await E(r, e, t);
        };
      }
      function y(e, ...t) {
        return m(this, arguments, (function* () {
          var r;
          const [n, s] = function (e) {
            let t;
            "function" != typeof e[e.length - 1] && (t = e.pop());
            return [e, t];
          }(t);
          let o;
          const i = e[Symbol.asyncIterator]();
          let a = {
            [Symbol.asyncIterator]: () => i
          };
          !0 === (null == s ? void 0 : s.propagateDownStreamError) && (a = o = T(a));
          for (const e of n) a = e(a);
          const c = a[Symbol.asyncIterator]();
          try {
            for (;;) {
              const e = yield p(c.next());
              if (!0 === e.done) break;
              if (o) try {
                yield yield p(e.value);
              } catch (e) {
                throw yield p(o.abort(e)), e;
              } else yield yield p(e.value);
            }
          } finally {
            !0 === (null == s ? void 0 : s.propagateDownStreamError) && (null === (r = i.return) || void 0 === r || r.call(i).catch(() => {}));
          }
        }));
      }
      function w(e) {
        return function (t) {
          return m(this, arguments, (function* () {
            let r;
            const n = t[Symbol.asyncIterator]();
            for (;;) {
              let e;
              try {
                e = yield p(n.next());
              } catch (e) {
                r = e;
                break;
              }
              if (!0 === e.done) break;
              yield yield p(e.value);
            }
            const s = yield p(e(r));
            void 0 !== s && (yield yield p(s));
          }));
        };
      }
      function v(e) {
        return function (t) {
          return m(this, arguments, (function* () {
            var r, n, s, o;
            const i = yield p(e());
            void 0 !== i && (yield yield p(i));
            try {
              for (var a, c = !0, l = d(t); !(r = (a = yield p(l.next())).done); c = !0) {
                o = a.value, c = !1;
                const e = o;
                yield yield p(e);
              }
            } catch (e) {
              n = {
                error: e
              };
            } finally {
              try {
                c || r || !(s = l.return) || (yield p(s.call(l)));
              } finally {
                if (n) throw n.error;
              }
            }
          }));
        };
      }
      function _(e, t, r) {
        return void 0 === t || void 0 === r ? function (t) {
          return m(this, arguments, (function* () {
            var r, n, s, o;
            try {
              for (var i, a = !0, c = d(t); !(r = (i = yield p(c.next())).done); a = !0) {
                o = i.value, a = !1;
                const t = o,
                  r = e.serialize(t);
                yield yield p({
                  flags: 0,
                  data: r
                });
              }
            } catch (e) {
              n = {
                error: e
              };
            } finally {
              try {
                a || r || !(s = c.return) || (yield p(s.call(c)));
              } finally {
                if (n) throw n.error;
              }
            }
          }));
        } : function (n) {
          return m(this, arguments, (function* () {
            var s, o, i, a;
            try {
              for (var c, l = !0, u = d(n); !(s = (c = yield p(u.next())).done); l = !0) {
                a = c.value, l = !1;
                const n = a;
                let s,
                  o = 0;
                n.end ? (o |= t, s = r.serialize(n.value)) : s = e.serialize(n.value), yield yield p({
                  flags: o,
                  data: s
                });
              }
            } catch (e) {
              o = {
                error: e
              };
            } finally {
              try {
                l || s || !(i = u.return) || (yield p(i.call(u)));
              } finally {
                if (o) throw o.error;
              }
            }
          }));
        };
      }
      function b(e, t, r) {
        return r && void 0 !== t ? function (n) {
          return m(this, arguments, (function* () {
            var s, o, i, a;
            try {
              for (var c, l = !0, u = d(n); !(s = (c = yield p(u.next())).done); l = !0) {
                a = c.value, l = !1;
                const {
                  flags: n,
                  data: s
                } = a;
                (n & t) === t ? yield yield p({
                  value: r.parse(s),
                  end: !0
                }) : yield yield p({
                  value: e.parse(s),
                  end: !1
                });
              }
            } catch (e) {
              o = {
                error: e
              };
            } finally {
              try {
                l || s || !(i = u.return) || (yield p(i.call(u)));
              } finally {
                if (o) throw o.error;
              }
            }
          }));
        } : function (o) {
          return m(this, arguments, (function* () {
            var i, a, c, l;
            try {
              for (var u, m = !0, h = d(o); !(i = (u = yield p(h.next())).done); m = !0) {
                l = u.value, m = !1;
                const {
                  flags: o,
                  data: i
                } = l;
                if (void 0 === t || (o & t) !== t) yield yield p(e.parse(i));else if (null === r) throw new s.T("unexpected end flag", n.C.InvalidArgument);
              }
            } catch (e) {
              a = {
                error: e
              };
            } finally {
              try {
                m || i || !(c = h.return) || (yield p(c.call(h)));
              } finally {
                if (a) throw a.error;
              }
            }
          }));
        };
      }
      function S(e, t) {
        return function (r) {
          return m(this, arguments, (function* () {
            var n, s, o, i;
            try {
              for (var a, l = !0, u = d(r); !(n = (a = yield p(u.next())).done); l = !0) {
                i = a.value, l = !1;
                const r = i;
                yield yield p(yield p(c(r, e, t)));
              }
            } catch (e) {
              s = {
                error: e
              };
            } finally {
              try {
                l || n || !(o = u.return) || (yield p(o.call(u)));
              } finally {
                if (s) throw s.error;
              }
            }
          }));
        };
      }
      function k(e, t) {
        return function (r) {
          return m(this, arguments, (function* () {
            var n, s, o, i;
            try {
              for (var a, c = !0, u = d(r); !(n = (a = yield p(u.next())).done); c = !0) {
                i = a.value, c = !1;
                const r = i;
                yield yield p(yield p(l(r, e, t)));
              }
            } catch (e) {
              s = {
                error: e
              };
            } finally {
              try {
                c || n || !(o = u.return) || (yield p(o.call(u)));
              } finally {
                if (s) throw s.error;
              }
            }
          }));
        };
      }
      function I() {
        return function (e) {
          return m(this, arguments, (function* () {
            var t, r, n, s;
            try {
              for (var o, i = !0, a = d(e); !(t = (o = yield p(a.next())).done); i = !0) {
                s = o.value, i = !1;
                const {
                  flags: e,
                  data: t
                } = s;
                yield yield p(u(e, t));
              }
            } catch (e) {
              r = {
                error: e
              };
            } finally {
              try {
                i || t || !(n = a.return) || (yield p(n.call(a)));
              } finally {
                if (r) throw r.error;
              }
            }
          }));
        };
      }
      function x(e) {
        return function (t) {
          return m(this, arguments, (function* () {
            var r, o, a, c;
            const l = i(e);
            try {
              for (var u, m = !0, h = d(t); !(r = (u = yield p(h.next())).done); m = !0) {
                c = u.value, m = !1;
                const e = c;
                for (const t of l.decode(e)) yield yield p(t);
              }
            } catch (e) {
              o = {
                error: e
              };
            } finally {
              try {
                m || r || !(a = h.return) || (yield p(a.call(h)));
              } finally {
                if (o) throw o.error;
              }
            }
            if (l.byteLength > 0) throw new s.T("protocol error: incomplete envelope", n.C.InvalidArgument);
          }));
        };
      }
      async function E(e, t, r) {
        var i, a, c, l, u, p, m, h;
        const [f, g] = function (e) {
          if (null == e) return [!1, 0];
          const t = "string" == typeof e ? parseInt(e, 10) : e;
          if (!Number.isSafeInteger(t) || t < 0) return [!1, t];
          return [!0, t];
        }(r);
        if (f) {
          g > t && (0, o.kk)(t, g, !0);
          const r = new Uint8Array(g);
          let u = 0;
          try {
            for (var y, w = !0, v = d(e); !(i = (y = await v.next()).done); w = !0) {
              l = y.value, w = !1;
              const e = l;
              if (u + e.byteLength > g) throw new s.T(`protocol error: promised ${g} bytes, received ${u + e.byteLength}`, n.C.InvalidArgument);
              r.set(e, u), u += e.byteLength;
            }
          } catch (e) {
            a = {
              error: e
            };
          } finally {
            try {
              w || i || !(c = v.return) || (await c.call(v));
            } finally {
              if (a) throw a.error;
            }
          }
          if (u < g) throw new s.T(`protocol error: promised ${g} bytes, received ${u}`, n.C.InvalidArgument);
          return r;
        }
        const _ = [];
        let b = 0;
        try {
          for (var S, k = !0, I = d(e); !(u = (S = await I.next()).done); k = !0) {
            h = S.value, k = !1;
            const e = h;
            b += e.byteLength, (0, o.kk)(t, b), _.push(e);
          }
        } catch (e) {
          p = {
            error: e
          };
        } finally {
          try {
            k || u || !(m = I.return) || (await m.call(I));
          } finally {
            if (p) throw p.error;
          }
        }
        const x = new Uint8Array(b);
        let E = 0;
        for (let e = _.shift(); e; e = _.shift()) x.set(e, E), E += e.byteLength;
        return x;
      }
      async function C(e) {
        const t = e[Symbol.asyncIterator]();
        let r = await t.next();
        return {
          [Symbol.asyncIterator]() {
            const e = {
              async next() {
                if (null !== r) {
                  const e = r;
                  return r = null, e;
                }
                return await t.next();
              }
            };
            return void 0 !== t.throw && (e.throw = e => t.throw(e)), void 0 !== t.return && (e.return = e => t.return(e)), e;
          }
        };
      }
      function T(e) {
        const t = e[Symbol.asyncIterator]();
        if (void 0 === t.throw) throw new Error("AsyncIterable does not implement throw");
        const r = t;
        let n,
          s,
          o = {
            next: () => (s = r.next().finally(() => {
              s = void 0;
            }), s),
            throw: e => r.throw(e)
          };
        void 0 !== t.return && (o = Object.assign(Object.assign({}, o), {
          return: e => r.return(e)
        }));
        let i = !1;
        return {
          abort(e) {
            if (n) return n.state;
            const t = () => r.throw(e).then(e => !0 === e.done ? "completed" : "caught", () => "rethrown");
            return s ? (n = {
              reason: e,
              state: s.then(t, t)
            }, n.state) : (n = {
              reason: e,
              state: t()
            }, n.state);
          },
          [Symbol.asyncIterator]() {
            if (i) throw new Error("AsyncIterable cannot be re-used");
            return i = !0, o;
          }
        };
      }
      function P() {
        const e = [],
          t = [];
        let r,
          n,
          s,
          o = new Promise((e, t) => {
            n = e, s = t;
          }),
          i = !1;
        function a() {
          for (const t of e.splice(0, e.length)) t({
            done: !0,
            value: void 0
          });
        }
        return {
          close() {
            i = !0, a();
          },
          async write(n) {
            if (i) throw null != r ? r : new Error("cannot write, WritableIterable already closed");
            const s = e.shift();
            if (void 0 === s) t.push(n);else if (s({
              done: !1,
              value: n
            }), e.length > 0) return;
            const a = t.length + 1;
            for (let e = 0; e < a; e++) await o;
          },
          [Symbol.asyncIterator]: () => ({
            next() {
              n(), o = new Promise((e, t) => {
                n = e, s = t;
              });
              const r = t.shift();
              if (void 0 !== r) return Promise.resolve({
                done: !1,
                value: r
              });
              if (i) return Promise.resolve({
                done: !0,
                value: void 0
              });
              let a;
              const c = new Promise(e => a = e);
              return e.push(a), c;
            },
            throw: e => (r = e, i = !0, t.splice(0, t.length), o.catch(() => {}), s(r), a(), Promise.resolve({
              done: !0,
              value: void 0
            })),
            return: () => (i = !0, t.splice(0, t.length), n(), o = Promise.reject(new Error("cannot write, consumer called return")), o.catch(() => {}), a(), Promise.resolve({
              done: !0,
              value: void 0
            }))
          })
        };
      }
      function A(e) {
        return m(this, arguments, (function* () {
          yield p(yield* h(d(e)));
        }));
      }
    },
    87454(e, t, r) {
      "use strict";

      function n(e, t, r) {
        const n = "string" == typeof t ? t : t.typeName,
          s = "string" == typeof r ? r : r.name;
        return e.toString().replace(/\/?$/, `/${n}/${s}`);
      }
      r.d(t, {
        j: () => n
      });
    },
    3120(e, t, r) {
      "use strict";

      r.d(t, {
        NL: () => a,
        Tw: () => c,
        kk: () => l
      });
      var n = r(16090),
        s = r(98106);
      const o = 4294967295,
        i = o;
      function a(e, t, r) {
        if (null != t || (t = i), null != e || (e = o), null != r || (r = 1024), t < 1 || t > i) throw new n.T(`writeMaxBytes ${t} must be >= 1 and <= 4294967295`, s.C.Internal);
        if (e < 1 || e > o) throw new n.T(`readMaxBytes ${e} must be >= 1 and <= 4294967295`, s.C.Internal);
        return {
          readMaxBytes: e,
          writeMaxBytes: t,
          compressMinBytes: r
        };
      }
      function c(e, t) {
        if (t > e) throw new n.T(`message size ${t} is larger than configured writeMaxBytes ${e}`, s.C.ResourceExhausted);
      }
      function l(e, t, r = !1) {
        if (t > e) {
          let o = `message size is larger than configured readMaxBytes ${e}`;
          throw r && (o = `message size ${t} is larger than configured readMaxBytes ${e}`), new n.T(o, s.C.ResourceExhausted);
        }
      }
    },
    77291(e, t, r) {
      "use strict";

      r.d(t, {
        S: () => n,
        u: () => s
      });
      r(13342);
      function n(e, t) {
        return t instanceof e ? t : new e(t);
      }
      function s(e, t) {
        function r(t) {
          return !0 === t.done ? t : {
            done: t.done,
            value: n(e, t.value)
          };
        }
        return {
          [Symbol.asyncIterator]() {
            const e = t[Symbol.asyncIterator](),
              n = {
                next: () => e.next().then(r)
              };
            return void 0 !== e.throw && (n.throw = t => e.throw(t).then(r)), void 0 !== e.return && (n.return = t => e.return(t).then(r)), n;
          }
        };
      }
    },
    8850(e, t, r) {
      "use strict";

      r.d(t, {
        L: () => a,
        u: () => c
      });
      var n = r(73468),
        s = r(16090),
        o = r(4481),
        i = r(77291);
      function a(e) {
        const t = (0, n.$)(e.next, e.interceptors),
          [r, s, o] = l(e);
        return t(Object.assign(Object.assign({}, e.req), {
          message: (0, i.S)(e.req.method.I, e.req.message),
          signal: r
        })).then(e => (o(), e), s);
      }
      function c(e) {
        const t = (0, n.$)(e.next, e.interceptors),
          [r, s, o] = l(e),
          a = Object.assign(Object.assign({}, e.req), {
            message: (0, i.u)(e.req.method.I, e.req.message),
            signal: r
          });
        let c = !1;
        return r.addEventListener("abort", (function () {
          var t, r;
          const n = e.req.message[Symbol.asyncIterator]();
          c || null === (t = n.throw) || void 0 === t || t.call(n, this.reason).catch(() => {}), null === (r = n.return) || void 0 === r || r.call(n).catch(() => {});
        })), t(a).then(e => Object.assign(Object.assign({}, e), {
          message: {
            [Symbol.asyncIterator]() {
              const t = e.message[Symbol.asyncIterator]();
              return {
                next: () => t.next().then(e => (1 == e.done && (c = !0, o()), e), s)
              };
            }
          }
        }), s);
      }
      function l(e) {
        const {
            signal: t,
            cleanup: r
          } = (0, o.p2)(e.timeoutMs),
          n = (0, o.Ch)(e.signal, t);
        return [n.signal, function (e) {
          const i = s.T.from(t.aborted ? (0, o.xz)(t) : e);
          return n.abort(i), r(), Promise.reject(i);
        }, function () {
          r(), n.abort();
        }];
      }
    },
    7620(e, t, r) {
      "use strict";

      r.d(t, {
        Qg: () => i
      });
      var n = r(16090),
        s = r(98106),
        o = r(3120);
      function i(e, t, r, n) {
        const s = a(c(e.I, t), n),
          o = a(l(e.I, r), n),
          i = a(c(e.O, t), n),
          u = a(l(e.O, r), n);
        return {
          getI: e => e ? s : o,
          getO: e => e ? i : u
        };
      }
      function a(e, t) {
        return {
          serialize(r) {
            const n = e.serialize(r);
            return (0, o.Tw)(t.writeMaxBytes, n.byteLength), n;
          },
          parse: r => ((0, o.kk)(t.readMaxBytes, r.byteLength, !0), e.parse(r))
        };
      }
      function c(e, t) {
        return {
          parse(r) {
            try {
              return e.fromBinary(r, t);
            } catch (e) {
              const t = e instanceof Error ? e.message : String(e);
              throw new n.T(`parse binary: ${t}`, s.C.Internal);
            }
          },
          serialize(e) {
            try {
              return e.toBinary(t);
            } catch (e) {
              const t = e instanceof Error ? e.message : String(e);
              throw new n.T(`serialize binary: ${t}`, s.C.Internal);
            }
          }
        };
      }
      function l(e, t) {
        var r, o;
        const i = null !== (r = null == t ? void 0 : t.textEncoder) && void 0 !== r ? r : new TextEncoder(),
          a = null !== (o = null == t ? void 0 : t.textDecoder) && void 0 !== o ? o : new TextDecoder(),
          c = function (e) {
            var t;
            const r = Object.assign({}, e);
            return null !== (t = r.ignoreUnknownFields) && void 0 !== t || (r.ignoreUnknownFields = !0), r;
          }(t);
        return {
          parse(t) {
            try {
              const r = a.decode(t);
              return e.fromJsonString(r, c);
            } catch (e) {
              throw n.T.from(e, s.C.InvalidArgument);
            }
          },
          serialize(e) {
            try {
              const t = e.toJsonString(c);
              return i.encode(t);
            } catch (e) {
              throw n.T.from(e, s.C.Internal);
            }
          }
        };
      }
    },
    4481(e, t, r) {
      "use strict";

      r.d(t, {
        Ch: () => o,
        p2: () => i,
        xz: () => a
      });
      var n = r(16090),
        s = r(98106);
      function o(...e) {
        const t = new AbortController(),
          r = e.filter(e => void 0 !== e).concat(t.signal);
        for (const e of r) {
          if (e.aborted) {
            n.apply(e);
            break;
          }
          e.addEventListener("abort", n);
        }
        function n() {
          t.signal.aborted || t.abort(a(this));
          for (const e of r) e.removeEventListener("abort", n);
        }
        return t;
      }
      function i(e) {
        const t = new AbortController(),
          r = () => {
            t.abort(new n.T("the operation timed out", s.C.DeadlineExceeded));
          };
        let o;
        return void 0 !== e && (e <= 0 ? r() : o = setTimeout(r, e)), {
          signal: t.signal,
          cleanup: () => clearTimeout(o)
        };
      }
      function a(e) {
        if (!e.aborted) return;
        if (void 0 !== e.reason) return e.reason;
        const t = new Error("This operation was aborted");
        return t.name = "AbortError", t;
      }
    }