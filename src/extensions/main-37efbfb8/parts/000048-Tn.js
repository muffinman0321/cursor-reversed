function Tn(e, ...a) {
      return cn(this, arguments, (function* () {
        var n;
        const [t, s] = function (e) {
          let a;
          "function" != typeof e[e.length - 1] && (a = e.pop());
          return [e, a];
        }(a);
        let o;
        const r = e[Symbol.asyncIterator]();
        let i = {
          [Symbol.asyncIterator]: () => r
        };
        !0 === (null == s ? void 0 : s.propagateDownStreamError) && (i = o = vn(i));
        for (const e of t) i = e(i);
        const m = i[Symbol.asyncIterator]();
        try {
          for (;;) {
            const e = yield pn(m.next());
            if (!0 === e.done) break;
            if (o) try {
              yield yield pn(e.value);
            } catch (e) {
              throw yield pn(o.abort(e)), e;
            } else yield yield pn(e.value);
          }
        } finally {
          !0 === (null == s ? void 0 : s.propagateDownStreamError) && (null === (n = r.return) || void 0 === n || n.call(r).catch(() => {}));
        }
      }));
    }
    function _n(e, a, n) {
      return void 0 === a || void 0 === n ? function (a) {
        return cn(this, arguments, (function* () {
          var n, t, s, o;
          try {
            for (var r, i = !0, m = ln(a); !(n = (r = yield pn(m.next())).done); i = !0) {
              o = r.value, i = !1;
              const a = o,
                n = e.serialize(a);
              yield yield pn({
                flags: 0,
                data: n
              });
            }
          } catch (e) {
            t = {
              error: e
            };
          } finally {
            try {
              i || n || !(s = m.return) || (yield pn(s.call(m)));
            } finally {
              if (t) throw t.error;
            }
          }
        }));
      } : function (t) {
        return cn(this, arguments, (function* () {
          var s, o, r, i;
          try {
            for (var m, d = !0, l = ln(t); !(s = (m = yield pn(l.next())).done); d = !0) {
              i = m.value, d = !1;
              const t = i;
              let s,
                o = 0;
              t.end ? (o |= a, s = n.serialize(t.value)) : s = e.serialize(t.value), yield yield pn({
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
              d || s || !(r = l.return) || (yield pn(r.call(l)));
            } finally {
              if (o) throw o.error;
            }
          }
        }));
      };
    }
    function gn(e, a, n) {
      return n && void 0 !== a ? function (t) {
        return cn(this, arguments, (function* () {
          var s, o, r, i;
          try {
            for (var m, d = !0, l = ln(t); !(s = (m = yield pn(l.next())).done); d = !0) {
              i = m.value, d = !1;
              const {
                flags: t,
                data: s
              } = i;
              (t & a) === a ? yield yield pn({
                value: n.parse(s),
                end: !0
              }) : yield yield pn({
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
              d || s || !(r = l.return) || (yield pn(r.call(l)));
            } finally {
              if (o) throw o.error;
            }
          }
        }));
      } : function (t) {
        return cn(this, arguments, (function* () {
          var s, o, r, i;
          try {
            for (var m, d = !0, l = ln(t); !(s = (m = yield pn(l.next())).done); d = !0) {
              i = m.value, d = !1;
              const {
                flags: t,
                data: s
              } = i;
              if (void 0 === a || (t & a) !== a) yield yield pn(e.parse(s));else if (null === n) throw new oa("unexpected end flag", na.InvalidArgument);
            }
          } catch (e) {
            o = {
              error: e
            };
          } finally {
            try {
              d || s || !(r = l.return) || (yield pn(r.call(l)));
            } finally {
              if (o) throw o.error;
            }
          }
        }));
      };
    }
    function kn(e, a) {
      return function (n) {
        return cn(this, arguments, (function* () {
          var t, s, o, r;
          try {
            for (var i, m = !0, d = ln(n); !(t = (i = yield pn(d.next())).done); m = !0) {
              r = i.value, m = !1;
              const n = r;
              yield yield pn(yield pn(rn(n, e, a)));
            }
          } catch (e) {
            s = {
              error: e
            };
          } finally {
            try {
              m || t || !(o = d.return) || (yield pn(o.call(d)));
            } finally {
              if (s) throw s.error;
            }
          }
        }));
      };
    }
    function hn(e, a) {
      return function (n) {
        return cn(this, arguments, (function* () {
          var t, s, o, r;
          try {
            for (var i, m = !0, d = ln(n); !(t = (i = yield pn(d.next())).done); m = !0) {
              r = i.value, m = !1;
              const n = r;
              yield yield pn(yield pn(mn(n, e, a)));
            }
          } catch (e) {
            s = {
              error: e
            };
          } finally {
            try {
              m || t || !(o = d.return) || (yield pn(o.call(d)));
            } finally {
              if (s) throw s.error;
            }
          }
        }));
      };
    }
    async function fn(e, a, n) {
      var t, s, o, r, i, m, d, l;
      const [p, c] = function (e) {
        if (null == e) return [!1, 0];
        const a = "string" == typeof e ? parseInt(e, 10) : e;
        if (!Number.isSafeInteger(a) || a < 0) return [!1, a];
        return [!0, a];
      }(n);
      if (p) {
        c > a && ma(a, c, !0);
        const n = new Uint8Array(c);
        let i = 0;
        try {
          for (var u, T = !0, _ = ln(e); !(t = (u = await _.next()).done); T = !0) {
            r = u.value, T = !1;
            const e = r;
            if (i + e.byteLength > c) throw new oa(`protocol error: promised ${c} bytes, received ${i + e.byteLength}`, na.InvalidArgument);
            n.set(e, i), i += e.byteLength;
          }
        } catch (e) {
          s = {
            error: e
          };
        } finally {
          try {
            T || t || !(o = _.return) || (await o.call(_));
          } finally {
            if (s) throw s.error;
          }
        }
        if (i < c) throw new oa(`protocol error: promised ${c} bytes, received ${i}`, na.InvalidArgument);
        return n;
      }
      const g = [];
      let k = 0;
      try {
        for (var h, f = !0, v = ln(e); !(i = (h = await v.next()).done); f = !0) {
          l = h.value, f = !1;
          const e = l;
          k += e.byteLength, ma(a, k), g.push(e);
        }
      } catch (e) {
        m = {
          error: e
        };
      } finally {
        try {
          f || i || !(d = v.return) || (await d.call(v));
        } finally {
          if (m) throw m.error;
        }
      }
      const E = new Uint8Array(k);
      let y = 0;
      for (let e = g.shift(); e; e = g.shift()) E.set(e, y), y += e.byteLength;
      return E;
    }
    function vn(e) {
      const a = e[Symbol.asyncIterator]();
      if (void 0 === a.throw) throw new Error("AsyncIterable does not implement throw");
      const n = a;
      let t,
        s,
        o = {
          next: () => (s = n.next().finally(() => {
            s = void 0;
          }), s),
          throw: e => n.throw(e)
        };
      void 0 !== a.return && (o = Object.assign(Object.assign({}, o), {
        return: e => n.return(e)
      }));
      let r = !1;
      return {
        abort(e) {
          if (t) return t.state;
          const a = () => n.throw(e).then(e => !0 === e.done ? "completed" : "caught", () => "rethrown");
          return s ? (t = {
            reason: e,
            state: s.then(a, a)
          }, t.state) : (t = {
            reason: e,
            state: a()
          }, t.state);
        },
        [Symbol.asyncIterator]() {
          if (r) throw new Error("AsyncIterable cannot be re-used");
          return r = !0, o;
        }
      };
    }
    function En(e) {
      return cn(this, arguments, (function* () {
        yield pn(yield* un(ln(e)));
      }));
    }
    function yn(e, a, n) {
      const t = "string" == typeof a ? a : a.typeName,
        s = "string" == typeof n ? n : n.name;
      return e.toString().replace(/\/?$/, `/${t}/${s}`);
    }
    function Sn(e, a) {
      var n;
      return null !== (n = null == a ? void 0 : a.concat().reverse().reduce((e, a) => a(e), e)) && void 0 !== n ? n : e;
    }
    function Rn(e, a) {
      return a instanceof e ? a : new e(a);
    }
    function Nn(e, a) {
      function n(a) {
        return !0 === a.done ? a : {
          done: a.done,
          value: Rn(e, a.value)
        };
      }
      return {
        [Symbol.asyncIterator]() {
          const e = a[Symbol.asyncIterator](),
            t = {
              next: () => e.next().then(n)
            };
          return void 0 !== e.throw && (t.throw = a => e.throw(a).then(n)), void 0 !== e.return && (t.return = a => e.return(a).then(n)), t;
        }
      };
    }
    function Cn(e) {
      const {
          signal: a,
          cleanup: n
        } = function (e) {
          const a = new AbortController(),
            n = () => {
              a.abort(new oa("the operation timed out", na.DeadlineExceeded));
            };
          let t;
          return void 0 !== e && (e <= 0 ? n() : t = setTimeout(n, e)), {
            signal: a.signal,
            cleanup: () => clearTimeout(t)
          };
        }(e.timeoutMs),
        t = function (...e) {
          const a = new AbortController(),
            n = e.filter(e => void 0 !== e).concat(a.signal);
          for (const e of n) {
            if (e.aborted) {
              t.apply(e);
              break;
            }
            e.addEventListener("abort", t);
          }
          function t() {
            a.signal.aborted || a.abort(ba(this));
            for (const e of n) e.removeEventListener("abort", t);
          }
          return a;
        }(e.signal, a);
      return [t.signal, function (e) {
        const s = oa.from(a.aborted ? ba(a) : e);
        return t.abort(s), n(), Promise.reject(s);
      }, function () {
        n(), t.abort();
      }];
    }
    function In(e, a, n, t) {
      const s = bn(wn(e.I, a), t),
        o = bn(An(e.I, n), t),
        r = bn(wn(e.O, a), t),
        i = bn(An(e.O, n), t);
      return {
        getI: e => e ? s : o,
        getO: e => e ? r : i
      };
    }
    function bn(e, a) {
      return {
        serialize(n) {
          const t = e.serialize(n);
          return function (e, a) {
            if (a > e) throw new oa(`message size ${a} is larger than configured writeMaxBytes ${e}`, na.ResourceExhausted);
          }(a.writeMaxBytes, t.byteLength), t;
        },
        parse: n => (ma(a.readMaxBytes, n.byteLength, !0), e.parse(n))
      };
    }
    function wn(e, a) {
      return {
        parse(n) {
          try {
            return e.fromBinary(n, a);
          } catch (e) {
            const a = e instanceof Error ? e.message : String(e);
            throw new oa(`parse binary: ${a}`, na.Internal);
          }
        },
        serialize(e) {
          try {
            return e.toBinary(a);
          } catch (e) {
            const a = e instanceof Error ? e.message : String(e);
            throw new oa(`serialize binary: ${a}`, na.Internal);
          }
        }
      };
    }
    function An(e, a) {
      var n, t;
      const s = null !== (n = null == a ? void 0 : a.textEncoder) && void 0 !== n ? n : new TextEncoder(),
        o = null !== (t = null == a ? void 0 : a.textDecoder) && void 0 !== t ? t : new TextDecoder(),
        r = function (e) {
          var a;
          const n = Object.assign({}, e);
          return null !== (a = n.ignoreUnknownFields) && void 0 !== a || (n.ignoreUnknownFields = !0), n;
        }(a);
      return {
        parse(a) {
          try {
            const n = o.decode(a);
            return e.fromJsonString(n, r);
          } catch (e) {
            throw oa.from(e, na.InvalidArgument);
          }
        },
        serialize(e) {
          try {
            const a = e.toJsonString(r);
            return s.encode(a);
          } catch (e) {
            throw oa.from(e, na.Internal);
          }
        }
      };
    }
    function On() {
      return {
        get(e) {
          return e.id in this ? this[e.id] : e.defaultValue;
        },
        set(e, a) {
          return this[e.id] = a, this;
        },
        delete(e) {
          return delete this[e.id], this;
        }
      };
    }
    var Mn = function (e) {
        if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
        var a,
          n = e[Symbol.asyncIterator];
        return n ? n.call(e) : (e = "function" == typeof __values ? __values(e) : e[Symbol.iterator](), a = {}, t("next"), t("throw"), t("return"), a[Symbol.asyncIterator] = function () {
          return this;
        }, a);
        function t(n) {
          a[n] = e[n] && function (a) {
            return new Promise((function (t, s) {
              (function (e, a, n, t) {
                Promise.resolve(t).then((function (a) {
                  e({
                    value: a,
                    done: n
                  });
                }), a);
              })(t, s, (a = e[n](a)).done, a.value);
            }));
          };
        }
      },
      Pn = function (e) {
        return this instanceof Pn ? (this.v = e, this) : new Pn(e);
      },
      Dn = function (e, a, n) {
        if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
        var t,
          s = n.apply(e, a || []),
          o = [];
        return t = {}, r("next"), r("throw"), r("return", (function (e) {
          return function (a) {
            return Promise.resolve(a).then(e, d);
          };
        })), t[Symbol.asyncIterator] = function () {
          return this;
        }, t;
        function r(e, a) {
          s[e] && (t[e] = function (a) {
            return new Promise((function (n, t) {
              o.push([e, a, n, t]) > 1 || i(e, a);
            }));
          }, a && (t[e] = a(t[e])));
        }
        function i(e, a) {
          try {
            (n = s[e](a)).value instanceof Pn ? Promise.resolve(n.value.v).then(m, d) : l(o[0][2], n);
          } catch (e) {
            l(o[0][3], e);
          }
          var n;
        }
        function m(e) {
          i("next", e);
        }
        function d(e) {
          i("throw", e);
        }
        function l(e, a) {
          e(a), o.shift(), o.length && i(o[0][0], o[0][1]);
        }
      };
    function Un(e) {
      return {
        async unary(a, n, t, s, o, r, i) {
          const m = In(n, e.binaryOptions, e.jsonOptions, e);
          return s = void 0 === s ? e.defaultTimeoutMs : s <= 0 ? void 0 : s, await function (e) {
            const a = Sn(e.next, e.interceptors),
              [n, t, s] = Cn(e);
            return a(Object.assign(Object.assign({}, e.req), {
              message: Rn(e.req.method.I, e.req.message),
              signal: n
            })).then(e => (s(), e), t);
          }({
            interceptors: e.interceptors,
            signal: t,
            timeoutMs: s,
            req: {
              stream: !1,
              service: a,
              method: n,
              url: yn(e.baseUrl, a, n),
              init: {},
              header: Ya(n.kind, e.useBinaryFormat, s, o, e.acceptCompression, e.sendCompression, !0),
              contextValues: null != i ? i : On(),
              message: r
            },
            next: async t => {
              var s;
              let o = m.getI(e.useBinaryFormat).serialize(t.message);
              e.sendCompression && o.byteLength > e.compressMinBytes ? (o = await e.sendCompression.compress(o), t.header.set(Wa, e.sendCompression.name)) : t.header.delete(Wa);
              let r;
              !0 === e.useHttpGet && n.idempotency === Ba.MethodIdempotency.NoSideEffects ? t = tn(t, o, e.useBinaryFormat) : (r = En([o]), 0 === o.length && t.header.set("Content-Length", "0"));
              const i = await e.httpClient({
                  url: t.url,
                  method: null !== (s = t.init.method) && void 0 !== s ? s : "POST",
                  header: t.header,
                  signal: t.signal,
                  body: r
                }),
                {
                  compression: d,
                  isUnaryError: l,
                  unaryError: p
                } = za(n.kind, e.acceptCompression, e.useBinaryFormat, i.status, i.header),
                [c, u] = function (e) {
                  const a = new Headers(),
                    n = new Headers();
                  return e.forEach((e, t) => {
                    t.toLowerCase().startsWith("trailer-") ? n.append(t.substring(8), e) : a.append(t, e);
                  }), [a, n];
                }(i.header);
              let T = await function (e, ...a) {
                const [n, t, s] = function (e) {
                  let a;
                  "function" != typeof e[e.length - 1] && (a = e.pop());
                  const n = e.pop();
                  return [e, n, a];
                }(a);
                let o,
                  r = e;
                return !0 === (null == s ? void 0 : s.propagateDownStreamError) && (r = o = vn(r)), r = Tn(r, ...n, {
                  propagateDownStreamError: !1
                }), t(r).catch(e => o ? o.abort(e).then(() => Promise.reject(e)) : Promise.reject(e));
              }(i.body, (_ = e.readMaxBytes, g = i.header.get(Va), async function (e) {
                return await fn(e, _, g);
              }), {
                propagateDownStreamError: !1
              });
              var _, g;
              if (d && (T = await d.decompress(T, e.readMaxBytes)), l) throw function (e, a, n) {
                let t;
                try {
                  t = JSON.parse(new TextDecoder().decode(e));
                } catch (e) {
                  throw n;
                }
                return Qa(t, a, n);
              }(T, en(c, u), p);
              return {
                stream: !1,
                service: a,
                method: n,
                header: c,
                message: m.getO(e.useBinaryFormat).parse(T),
                trailer: u
              };
            }
          });
        },
        async stream(a, n, t, s, o, r, i) {
          const m = In(n, e.binaryOptions, e.jsonOptions, e),
            d = an(e.jsonOptions);
          return s = void 0 === s ? e.defaultTimeoutMs : s <= 0 ? void 0 : s, function (e) {
            const a = Sn(e.next, e.interceptors),
              [n, t, s] = Cn(e),
              o = Object.assign(Object.assign({}, e.req), {
                message: Nn(e.req.method.I, e.req.message),
                signal: n
              });
            let r = !1;
            return n.addEventListener("abort", (function () {
              var a, n;
              const t = e.req.message[Symbol.asyncIterator]();
              r || null === (a = t.throw) || void 0 === a || a.call(t, this.reason).catch(() => {}), null === (n = t.return) || void 0 === n || n.call(t).catch(() => {});
            })), a(o).then(e => Object.assign(Object.assign({}, e), {
              message: {
                [Symbol.asyncIterator]() {
                  const a = e.message[Symbol.asyncIterator]();
                  return {
                    next: () => a.next().then(e => (1 == e.done && (r = !0, s()), e), t)
                  };
                }
              }
            }), t);
          }({
            interceptors: e.interceptors,
            signal: t,
            timeoutMs: s,
            req: {
              stream: !0,
              service: a,
              method: n,
              url: yn(e.baseUrl, a, n),
              init: {
                method: "POST",
                redirect: "error",
                mode: "cors"
              },
              header: Ya(n.kind, e.useBinaryFormat, s, o, e.acceptCompression, e.sendCompression, !0),
              contextValues: null != i ? i : On(),
              message: r
            },
            next: async a => {
              const t = await e.httpClient({
                  url: a.url,
                  method: "POST",
                  header: a.header,
                  signal: a.signal,
                  body: Tn(a.message, _n(m.getI(e.useBinaryFormat)), kn(e.sendCompression, e.compressMinBytes), (function (e) {
                    return cn(this, arguments, (function* () {
                      var a, n, t, s;
                      try {
                        for (var o, r = !0, i = ln(e); !(a = (o = yield pn(i.next())).done); r = !0) {
                          s = o.value, r = !1;
                          const {
                            flags: e,
                            data: a
                          } = s;
                          yield yield pn(dn(e, a));
                        }
                      } catch (e) {
                        n = {
                          error: e
                        };
                      } finally {
                        try {
                          r || a || !(t = i.return) || (yield pn(t.call(i)));
                        } finally {
                          if (n) throw n.error;
                        }
                      }
                    }));
                  }), {
                    propagateDownStreamError: !0
                  })
                }),
                {
                  compression: s
                } = za(n.kind, e.acceptCompression, e.useBinaryFormat, t.status, t.header),
                o = Object.assign(Object.assign({}, a), {
                  header: t.header,
                  trailer: new Headers(),
                  message: Tn(t.body, (r = e.readMaxBytes, function (e) {
                    return cn(this, arguments, (function* () {
                      var a, n, t, s;
                      const o = sn(r);
                      try {
                        for (var i, m = !0, d = ln(e); !(a = (i = yield pn(d.next())).done); m = !0) {
                          s = i.value, m = !1;
                          const e = s;
                          for (const a of o.decode(e)) yield yield pn(a);
                        }
                      } catch (e) {
                        n = {
                          error: e
                        };
                      } finally {
                        try {
                          m || a || !(t = d.return) || (yield pn(t.call(d)));
                        } finally {
                          if (n) throw n.error;
                        }
                      }
                      if (o.byteLength > 0) throw new oa("protocol error: incomplete envelope", na.InvalidArgument);
                    }));
                  }), hn(null != s ? s : null, e.readMaxBytes), gn(m.getO(e.useBinaryFormat), 2, d), (function (e) {
                    return Dn(this, arguments, (function* () {
                      var a, n, s, r;
                      let i = !1;
                      try {
                        for (var m, d = !0, l = Mn(e); !(a = (m = yield Pn(l.next())).done); d = !0) {
                          r = m.value, d = !1;
                          const e = r;
                          if (e.end) {
                            if (i) throw new oa("protocol error: received extra EndStreamResponse", na.InvalidArgument);
                            if (i = !0, e.value.error) {
                              const a = e.value.error;
                              throw t.header.forEach((e, n) => {
                                a.metadata.append(n, e);
                              }), a;
                            }
                            e.value.metadata.forEach((e, a) => o.trailer.set(a, e));
                          } else {
                            if (i) throw new oa("protocol error: received extra message after EndStreamResponse", na.InvalidArgument);
                            yield yield Pn(e.value);
                          }
                        }
                      } catch (e) {
                        n = {
                          error: e
                        };
                      } finally {
                        try {
                          d || a || !(s = l.return) || (yield Pn(s.call(l)));
                        } finally {
                          if (n) throw n.error;
                        }
                      }
                      if (!i) throw new oa("protocol error: missing EndStreamResponse", na.InvalidArgument);
                    }));
                  }), {
                    propagateDownStreamError: !0
                  })
                });
              var r;
              return o;
            }
          });
        }
      };
    }
    function Fn(e) {
      return Un(Ga(e));
    }
    class Ln {
      static init() {
        Ln.output = aa.window.createOutputChannel("Cursor Indexing & Retrieval", {
          log: !0
        });
      }
      static setUser(e) {}
      static setRepo(e) {}
      static error(e, ...a) {
        Ln.output.error(e, ...a);
      }
      static warn(e, ...a) {
        Ln.output.warn(e, ...a);
      }
      static info(e, ...a) {
        Ln.output.info(e, ...a);
      }
      static debug(e, ...a) {
        Ln.output.debug(e, ...a);
      }
      static trace(e, ...a) {
        Ln.output.trace(e, ...a);
      }
    }
    const xn = class e {
      static init() {
        e.output = aa.window.createOutputChannel("Cursor Git Graph", {
          log: !0
        });
      }
      static localInfo(a, ...n) {
        e.output && e.output.info(`[local-git-graph] ${a}`, ...n);
      }
      static localError(a, ...n) {
        e.output && e.output.error(`[local-git-graph] ${a}`, ...n);
      }
      static error(a, ...n) {
        e.output && !e.turnOffGitGraphLogging && e.output.error(a, ...n);
      }
      static warn(a, ...n) {
        e.output && !e.turnOffGitGraphLogging && e.output.warn(a, ...n);
      }
      static info(a, ...n) {
        e.output && !e.turnOffGitGraphLogging && e.output.info(a, ...n);
      }
      static debug(a, ...n) {
        e.output && !e.turnOffGitGraphLogging && e.output.debug(a, ...n);
      }
      static trace(a, ...n) {
        e.output && !e.turnOffGitGraphLogging && e.output.trace(a, ...n);
      }
    };
    xn.turnOffGitGraphLogging = !1;
    let Gn = xn;
    class Bn {
      static init() {
        Bn.output = aa.window.createOutputChannel("Cursor Agent Review", {
          log: !0
        });
      }
      static isTrace() {
        return Bn.output?.logLevel === aa.LogLevel.Trace;
      }
      static error(e, ...a) {
        Bn.output && Bn.output.error(e, ...a);
      }
      static warn(e, ...a) {
        Bn.output && Bn.output.warn(e, ...a);
      }
      static info(e, ...a) {
        Bn.output && Bn.output.info(e, ...a);
      }
      static debug(e, ...a) {
        Bn.output && Bn.output.debug(e, ...a);
      }
      static trace(e, ...a) {
        Bn.output && Bn.output.trace(e, ...a);
      }
    }
    class qn {
      static init() {
        qn.output = aa.window.createOutputChannel("Cursor Grep Service", {
          log: !0
        });
      }
      static isTrace() {
        return qn.output?.logLevel === aa.LogLevel.Trace;
      }
      static error(e, ...a) {
        qn.output && qn.output.error(e, ...a);
      }
      static warn(e, ...a) {
        qn.output && qn.output.warn(e, ...a);
      }
      static info(e, ...a) {
        qn.output && qn.output.info(e, ...a);
      }
      static debug(e, ...a) {
        qn.output && qn.output.debug(e, ...a);
      }
      static trace(e, ...a) {
        qn.output && qn.output.trace(e, ...a);
      }
    }
    class Vn {
      static init() {
        Vn.output = aa.window.createOutputChannel("Cursor Snapshot Service", {
          log: !0
        });
      }
      static isTrace() {
        return Vn.output?.logLevel === aa.LogLevel.Trace;
      }
      static error(e, ...a) {
        Vn.output && Vn.output.error(e, ...a);
      }
      static warn(e, ...a) {
        Vn.output && Vn.output.warn(e, ...a);
      }
      static info(e, ...a) {
        Vn.output && Vn.output.info(e, ...a);
      }
      static debug(e, ...a) {
        Vn.output && Vn.output.debug(e, ...a);
      }
      static trace(e, ...a) {
        Vn.output && Vn.output.trace(e, ...a);
      }
      static scoped(e) {
        const a = `[${e}]`;
        return {
          error: (e, ...n) => Vn.error(`${a} ${e}`, ...n),
          warn: (e, ...n) => Vn.warn(`${a} ${e}`, ...n),
          info: (e, ...n) => Vn.info(`${a} ${e}`, ...n),
          debug: (e, ...n) => Vn.debug(`${a} ${e}`, ...n),
          trace: (e, ...n) => Vn.trace(`${a} ${e}`, ...n)
        };
      }
    }
    class Wn {
      static init() {
        Wn.output = aa.window.createOutputChannel("Cursor-retrieval debug logs", {
          log: !0
        });
      }
      static error(e, ...a) {
        Wn.output && Wn.output.error(e, ...a);
      }
      static warn(e, ...a) {
        Wn.output && Wn.output.warn(e, ...a);
      }
      static info(e, ...a) {
        Wn.output && Wn.output.info(e, ...a);
      }
      static debug(e, ...a) {
        Wn.output && Wn.output.debug(e, ...a);
      }
      static trace(e, ...a) {
        Wn.output && Wn.output.trace(e, ...a);
      }
    }
    var Hn = function (e) {
        if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
        var a,
          n = e[Symbol.asyncIterator];
        return n ? n.call(e) : (e = "function" == typeof __values ? __values(e) : e[Symbol.iterator](), a = {}, t("next"), t("throw"), t("return"), a[Symbol.asyncIterator] = function () {
          return this;
        }, a);
        function t(n) {
          a[n] = e[n] && function (a) {
            return new Promise((function (t, s) {
              (function (e, a, n, t) {
                Promise.resolve(t).then((function (a) {
                  e({
                    value: a,
                    done: n
                  });
                }), a);
              })(t, s, (a = e[n](a)).done, a.value);
            }));
          };
        }
      },
      $n = function (e) {
        return this instanceof $n ? (this.v = e, this) : new $n(e);
      },
      Kn = function (e) {
        var a, n;
        return a = {}, t("next"), t("throw", (function (e) {
          throw e;
        })), t("return"), a[Symbol.iterator] = function () {
          return this;
        }, a;
        function t(t, s) {
          a[t] = e[t] ? function (a) {
            return (n = !n) ? {
              value: $n(e[t](a)),
              done: !1
            } : s ? s(a) : a;
          } : s;
        }
      },
      jn = function (e, a, n) {
        if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
        var t,
          s = n.apply(e, a || []),
          o = [];
        return t = {}, r("next"), r("throw"), r("return", (function (e) {
          return function (a) {
            return Promise.resolve(a).then(e, d);
          };
        })), t[Symbol.asyncIterator] = function () {
          return this;
        }, t;
        function r(e, a) {
          s[e] && (t[e] = function (a) {
            return new Promise((function (n, t) {
              o.push([e, a, n, t]) > 1 || i(e, a);
            }));
          }, a && (t[e] = a(t[e])));
        }
        function i(e, a) {
          try {
            (n = s[e](a)).value instanceof $n ? Promise.resolve(n.value.v).then(m, d) : l(o[0][2], n);
          } catch (e) {
            l(o[0][3], e);
          }
          var n;
        }
        function m(e) {
          i("next", e);
        }
        function d(e) {
          i("throw", e);
        }
        function l(e, a) {
          e(a), o.shift(), o.length && i(o[0][0], o[0][1]);
        }
      };
    function Yn(e, a) {
      return function (e, a) {
        const n = {};
        for (const [t, s] of Object.entries(e.methods)) {
          const o = a(Object.assign(Object.assign({}, s), {
            localName: t,
            service: e
          }));
          null != o && (n[t] = o);
        }
        return n;
      }(e, n => {
        switch (n.kind) {
          case Ba.MethodKind.Unary:
            return function (e, a, n) {
              return async function (t, s) {
                var o, r;
                const i = await e.unary(a, n, null == s ? void 0 : s.signal, null == s ? void 0 : s.timeoutMs, null == s ? void 0 : s.headers, t, null == s ? void 0 : s.contextValues);
                return null === (o = null == s ? void 0 : s.onHeader) || void 0 === o || o.call(s, i.header), null === (r = null == s ? void 0 : s.onTrailer) || void 0 === r || r.call(s, i.trailer), i.message;
              };
            }(a, e, n);
          case Ba.MethodKind.ServerStreaming:
            return function (e, a, n) {
              return function (t, s) {
                return zn(e.stream(a, n, null == s ? void 0 : s.signal, null == s ? void 0 : s.timeoutMs, null == s ? void 0 : s.headers, En([t]), null == s ? void 0 : s.contextValues), s);
              };
            }(a, e, n);
          case Ba.MethodKind.ClientStreaming:
            return function (e, a, n) {
              return async function (t, s) {
                var o, r, i, m, d, l;
                const p = await e.stream(a, n, null == s ? void 0 : s.signal, null == s ? void 0 : s.timeoutMs, null == s ? void 0 : s.headers, t, null == s ? void 0 : s.contextValues);
                let c;
                null === (d = null == s ? void 0 : s.onHeader) || void 0 === d || d.call(s, p.header);
                let u = 0;
                try {
                  for (var T, _ = !0, g = Hn(p.message); !(o = (T = await g.next()).done); _ = !0) {
                    m = T.value, _ = !1;
                    c = m, u++;
                  }
                } catch (e) {
                  r = {
                    error: e
                  };
                } finally {
                  try {
                    _ || o || !(i = g.return) || (await i.call(g));
                  } finally {
                    if (r) throw r.error;
                  }
                }
                if (!c) throw new oa("protocol error: missing response message", na.Unimplemented);
                if (u > 1) throw new oa("protocol error: received extra messages for client streaming method", na.Unimplemented);
                return null === (l = null == s ? void 0 : s.onTrailer) || void 0 === l || l.call(s, p.trailer), c;
              };
            }(a, e, n);
          case Ba.MethodKind.BiDiStreaming:
            return function (e, a, n) {
              return function (t, s) {
                return zn(e.stream(a, n, null == s ? void 0 : s.signal, null == s ? void 0 : s.timeoutMs, null == s ? void 0 : s.headers, t, null == s ? void 0 : s.contextValues), s);
              };
            }(a, e, n);
          default:
            return null;
        }
      });
    }
    function Jn(e, a) {
      return Yn(e, a);
    }
    function zn(e, a) {
      const n = function () {
        return jn(this, arguments, (function* () {
          var n, t;
          const s = yield $n(e);
          null === (n = null == a ? void 0 : a.onHeader) || void 0 === n || n.call(a, s.header), yield $n(yield* Kn(Hn(s.message))), null === (t = null == a ? void 0 : a.onTrailer) || void 0 === t || t.call(a, s.trailer);
        }));
      }()[Symbol.asyncIterator]();
      return {
        [Symbol.asyncIterator]: () => ({
          next: () => n.next()
        })
      };
    }
    function Xn(e, a) {
      if (!e) throw new Error(a);
    }
    function Qn(e) {
      if ("number" != typeof e) throw new Error("invalid int 32: " + typeof e);
      if (!Number.isInteger(e) || e > 2147483647 || e < -2147483648) throw new Error("invalid int 32: " + e);
    }
    function Zn(e) {
      if ("number" != typeof e) throw new Error("invalid uint 32: " + typeof e);
      if (!Number.isInteger(e) || e > 4294967295 || e < 0) throw new Error("invalid uint 32: " + e);
    }