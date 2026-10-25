function ut(t, r, e) {
      return void 0 === r || void 0 === e ? function (r) {
        return it(this, arguments, (function* () {
          var e, n, s, i;
          try {
            for (var o, a = !0, u = nt(r); !(e = (o = yield st(u.next())).done); a = !0) {
              i = o.value, a = !1;
              const r = i,
                e = t.serialize(r);
              yield yield st({
                flags: 0,
                data: e
              });
            }
          } catch (t) {
            n = {
              error: t
            };
          } finally {
            try {
              a || e || !(s = u.return) || (yield st(s.call(u)));
            } finally {
              if (n) throw n.error;
            }
          }
        }));
      } : function (n) {
        return it(this, arguments, (function* () {
          var s, i, o, a;
          try {
            for (var u, c = !0, l = nt(n); !(s = (u = yield st(l.next())).done); c = !0) {
              a = u.value, c = !1;
              const n = a;
              let s,
                i = 0;
              n.end ? (i |= r, s = e.serialize(n.value)) : s = t.serialize(n.value), yield yield st({
                flags: i,
                data: s
              });
            }
          } catch (t) {
            i = {
              error: t
            };
          } finally {
            try {
              c || s || !(o = l.return) || (yield st(o.call(l)));
            } finally {
              if (i) throw i.error;
            }
          }
        }));
      };
    }
    function ct(t, r, e) {
      return e && void 0 !== r ? function (n) {
        return it(this, arguments, (function* () {
          var s, i, o, a;
          try {
            for (var u, c = !0, l = nt(n); !(s = (u = yield st(l.next())).done); c = !0) {
              a = u.value, c = !1;
              const {
                flags: n,
                data: s
              } = a;
              (n & r) === r ? yield yield st({
                value: e.parse(s),
                end: !0
              }) : yield yield st({
                value: t.parse(s),
                end: !1
              });
            }
          } catch (t) {
            i = {
              error: t
            };
          } finally {
            try {
              c || s || !(o = l.return) || (yield st(o.call(l)));
            } finally {
              if (i) throw i.error;
            }
          }
        }));
      } : function (n) {
        return it(this, arguments, (function* () {
          var s, i, o, a;
          try {
            for (var u, c = !0, l = nt(n); !(s = (u = yield st(l.next())).done); c = !0) {
              a = u.value, c = !1;
              const {
                flags: n,
                data: s
              } = a;
              if (void 0 === r || (n & r) !== r) yield yield st(t.parse(s));else if (null === e) throw new V.T("unexpected end flag", H.C.InvalidArgument);
            }
          } catch (t) {
            i = {
              error: t
            };
          } finally {
            try {
              c || s || !(o = l.return) || (yield st(o.call(l)));
            } finally {
              if (i) throw i.error;
            }
          }
        }));
      };
    }
    function lt(t, r) {
      return function (e) {
        return it(this, arguments, (function* () {
          var n, s, i, o;
          try {
            for (var a, u = !0, c = nt(e); !(n = (a = yield st(c.next())).done); u = !0) {
              o = a.value, u = !1;
              const e = o;
              yield yield st(yield st(tt(e, t, r)));
            }
          } catch (t) {
            s = {
              error: t
            };
          } finally {
            try {
              u || n || !(i = c.return) || (yield st(i.call(c)));
            } finally {
              if (s) throw s.error;
            }
          }
        }));
      };
    }
    function mt(t, r) {
      return function (e) {
        return it(this, arguments, (function* () {
          var n, s, i, o;
          try {
            for (var a, u = !0, c = nt(e); !(n = (a = yield st(c.next())).done); u = !0) {
              o = a.value, u = !1;
              const e = o;
              yield yield st(yield st(rt(e, t, r)));
            }
          } catch (t) {
            s = {
              error: t
            };
          } finally {
            try {
              u || n || !(i = c.return) || (yield st(i.call(c)));
            } finally {
              if (s) throw s.error;
            }
          }
        }));
      };
    }
    async function dt(t, r, e) {
      var n, s, i, o, a, u, c, l;
      const [m, d] = function (t) {
        if (null == t) return [!1, 0];
        const r = "string" == typeof t ? parseInt(t, 10) : t;
        if (!Number.isSafeInteger(r) || r < 0) return [!1, r];
        return [!0, r];
      }(e);
      if (m) {
        d > r && Y(r, d, !0);
        const e = new Uint8Array(d);
        let a = 0;
        try {
          for (var f, p = !0, h = nt(t); !(n = (f = await h.next()).done); p = !0) {
            o = f.value, p = !1;
            const t = o;
            if (a + t.byteLength > d) throw new V.T(`protocol error: promised ${d} bytes, received ${a + t.byteLength}`, H.C.InvalidArgument);
            e.set(t, a), a += t.byteLength;
          }
        } catch (t) {
          s = {
            error: t
          };
        } finally {
          try {
            p || n || !(i = h.return) || (await i.call(h));
          } finally {
            if (s) throw s.error;
          }
        }
        if (a < d) throw new V.T(`protocol error: promised ${d} bytes, received ${a}`, H.C.InvalidArgument);
        return e;
      }
      const g = [];
      let _ = 0;
      try {
        for (var y, w = !0, J = nt(t); !(a = (y = await J.next()).done); w = !0) {
          l = y.value, w = !1;
          const t = l;
          _ += t.byteLength, Y(r, _), g.push(t);
        }
      } catch (t) {
        u = {
          error: t
        };
      } finally {
        try {
          w || a || !(c = J.return) || (await c.call(J));
        } finally {
          if (u) throw u.error;
        }
      }
      const S = new Uint8Array(_);
      let B = 0;
      for (let t = g.shift(); t; t = g.shift()) S.set(t, B), B += t.byteLength;
      return S;
    }
    function ft(t) {
      const r = t[Symbol.asyncIterator]();
      if (void 0 === r.throw) throw new Error("AsyncIterable does not implement throw");
      const e = r;
      let n,
        s,
        i = {
          next: () => (s = e.next().finally(() => {
            s = void 0;
          }), s),
          throw: t => e.throw(t)
        };
      void 0 !== r.return && (i = Object.assign(Object.assign({}, i), {
        return: t => e.return(t)
      }));
      let o = !1;
      return {
        abort(t) {
          if (n) return n.state;
          const r = () => e.throw(t).then(t => !0 === t.done ? "completed" : "caught", () => "rethrown");
          return s ? (n = {
            reason: t,
            state: s.then(r, r)
          }, n.state) : (n = {
            reason: t,
            state: r()
          }, n.state);
        },
        [Symbol.asyncIterator]() {
          if (o) throw new Error("AsyncIterable cannot be re-used");
          return o = !0, i;
        }
      };
    }
    function pt(t) {
      return it(this, arguments, (function* () {
        yield st(yield* ot(nt(t)));
      }));
    }
    var ht = function (t) {
        if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
        var r,
          e = t[Symbol.asyncIterator];
        return e ? e.call(t) : (t = "function" == typeof __values ? __values(t) : t[Symbol.iterator](), r = {}, n("next"), n("throw"), n("return"), r[Symbol.asyncIterator] = function () {
          return this;
        }, r);
        function n(e) {
          r[e] = t[e] && function (r) {
            return new Promise((function (n, s) {
              (function (t, r, e, n) {
                Promise.resolve(n).then((function (r) {
                  t({
                    value: r,
                    done: e
                  });
                }), r);
              })(n, s, (r = t[e](r)).done, r.value);
            }));
          };
        }
      },
      gt = function (t) {
        return this instanceof gt ? (this.v = t, this) : new gt(t);
      },
      _t = function (t) {
        var r, e;
        return r = {}, n("next"), n("throw", (function (t) {
          throw t;
        })), n("return"), r[Symbol.iterator] = function () {
          return this;
        }, r;
        function n(n, s) {
          r[n] = t[n] ? function (r) {
            return (e = !e) ? {
              value: gt(t[n](r)),
              done: !1
            } : s ? s(r) : r;
          } : s;
        }
      },
      yt = function (t, r, e) {
        if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
        var n,
          s = e.apply(t, r || []),
          i = [];
        return n = {}, o("next"), o("throw"), o("return", (function (t) {
          return function (r) {
            return Promise.resolve(r).then(t, c);
          };
        })), n[Symbol.asyncIterator] = function () {
          return this;
        }, n;
        function o(t, r) {
          s[t] && (n[t] = function (r) {
            return new Promise((function (e, n) {
              i.push([t, r, e, n]) > 1 || a(t, r);
            }));
          }, r && (n[t] = r(n[t])));
        }
        function a(t, r) {
          try {
            (e = s[t](r)).value instanceof gt ? Promise.resolve(e.value.v).then(u, c) : l(i[0][2], e);
          } catch (t) {
            l(i[0][3], t);
          }
          var e;
        }
        function u(t) {
          a("next", t);
        }
        function c(t) {
          a("throw", t);
        }
        function l(t, r) {
          t(r), i.shift(), i.length && a(i[0][0], i[0][1]);
        }
      };
    function wt(t, r) {
      return function (t, r) {
        const e = {};
        for (const [n, s] of Object.entries(t.methods)) {
          const i = r(Object.assign(Object.assign({}, s), {
            localName: n,
            service: t
          }));
          null != i && (e[n] = i);
        }
        return e;
      }(t, e => {
        switch (e.kind) {
          case a.MethodKind.Unary:
            return function (t, r, e) {
              return async function (n, s) {
                var i, o;
                const a = await t.unary(r, e, null == s ? void 0 : s.signal, null == s ? void 0 : s.timeoutMs, null == s ? void 0 : s.headers, n, null == s ? void 0 : s.contextValues);
                return null === (i = null == s ? void 0 : s.onHeader) || void 0 === i || i.call(s, a.header), null === (o = null == s ? void 0 : s.onTrailer) || void 0 === o || o.call(s, a.trailer), a.message;
              };
            }(r, t, e);
          case a.MethodKind.ServerStreaming:
            return function (t, r, e) {
              return function (n, s) {
                return St(t.stream(r, e, null == s ? void 0 : s.signal, null == s ? void 0 : s.timeoutMs, null == s ? void 0 : s.headers, pt([n]), null == s ? void 0 : s.contextValues), s);
              };
            }(r, t, e);
          case a.MethodKind.ClientStreaming:
            return function (t, r, e) {
              return async function (n, s) {
                var i, o, a, u, c, l;
                const m = await t.stream(r, e, null == s ? void 0 : s.signal, null == s ? void 0 : s.timeoutMs, null == s ? void 0 : s.headers, n, null == s ? void 0 : s.contextValues);
                let d;
                null === (c = null == s ? void 0 : s.onHeader) || void 0 === c || c.call(s, m.header);
                let f = 0;
                try {
                  for (var p, h = !0, g = ht(m.message); !(i = (p = await g.next()).done); h = !0) {
                    u = p.value, h = !1;
                    d = u, f++;
                  }
                } catch (t) {
                  o = {
                    error: t
                  };
                } finally {
                  try {
                    h || i || !(a = g.return) || (await a.call(g));
                  } finally {
                    if (o) throw o.error;
                  }
                }
                if (!d) throw new V.T("protocol error: missing response message", H.C.Unimplemented);
                if (f > 1) throw new V.T("protocol error: received extra messages for client streaming method", H.C.Unimplemented);
                return null === (l = null == s ? void 0 : s.onTrailer) || void 0 === l || l.call(s, m.trailer), d;
              };
            }(r, t, e);
          case a.MethodKind.BiDiStreaming:
            return function (t, r, e) {
              return function (n, s) {
                return St(t.stream(r, e, null == s ? void 0 : s.signal, null == s ? void 0 : s.timeoutMs, null == s ? void 0 : s.headers, n, null == s ? void 0 : s.contextValues), s);
              };
            }(r, t, e);
          default:
            return null;
        }
      });
    }
    function Jt(t, r) {
      return wt(t, r);
    }
    function St(t, r) {
      const e = function () {
        return yt(this, arguments, (function* () {
          var e, n;
          const s = yield gt(t);
          null === (e = null == r ? void 0 : r.onHeader) || void 0 === e || e.call(r, s.header), yield gt(yield* _t(ht(s.message))), null === (n = null == r ? void 0 : r.onTrailer) || void 0 === n || n.call(r, s.trailer);
        }));
      }()[Symbol.asyncIterator]();
      return {
        [Symbol.asyncIterator]: () => ({
          next: () => e.next()
        })
      };
    }
    var Bt,
      qt = e(3106),
      bt = e(9023);
    function vt(t) {
      let r = H.C.Internal;
      const e = kt(t).map(Pt);
      e.some(t => "ERR_STREAM_WRITE_AFTER_END" == t.code) || e.some(t => "ERR_STREAM_DESTROYED" == t.code || "ERR_HTTP2_INVALID_STREAM" == t.code || "ECONNRESET" == t.code) ? r = H.C.Aborted : e.some(t => "ETIMEDOUT" == t.code || "ENOTFOUND" == t.code || "EAI_AGAIN" == t.code || "ECONNREFUSED" == t.code) && (r = H.C.Unavailable);
      const n = V.T.from(t, r);
      return n !== t && (n.cause = t), n;
    }
    function kt(t) {
      const r = [];
      for (; t instanceof Error && !r.includes(t) && (r.push(t), "cause" in t);) t = t.cause;
      return r;
    }
    function Pt(t) {
      const r = {};
      return t instanceof Error && ("code" in t && "string" == typeof t.code && (r.code = t.code), "syscall" in t && "string" == typeof t.syscall && (r.syscall = t.syscall)), r;
    }
    !function (t) {
      t[t.PROTOCOL_ERROR = 1] = "PROTOCOL_ERROR", t[t.INTERNAL_ERROR = 2] = "INTERNAL_ERROR", t[t.FLOW_CONTROL_ERROR = 3] = "FLOW_CONTROL_ERROR", t[t.SETTINGS_TIMEOUT = 4] = "SETTINGS_TIMEOUT", t[t.STREAM_CLOSED = 5] = "STREAM_CLOSED", t[t.FRAME_SIZE_ERROR = 6] = "FRAME_SIZE_ERROR", t[t.REFUSED_STREAM = 7] = "REFUSED_STREAM", t[t.CANCEL = 8] = "CANCEL", t[t.COMPRESSION_ERROR = 9] = "COMPRESSION_ERROR", t[t.CONNECT_ERROR = 10] = "CONNECT_ERROR", t[t.ENHANCE_YOUR_CALM = 11] = "ENHANCE_YOUR_CALM", t[t.INADEQUATE_SECURITY = 12] = "INADEQUATE_SECURITY", t[t.HTTP_1_1_REQUIRED = 13] = "HTTP_1_1_REQUIRED";
    }(Bt || (Bt = {}));
    const It = (0, bt.promisify)(qt.gzip),
      Tt = (0, bt.promisify)(qt.gunzip),
      xt = (0, bt.promisify)(qt.brotliCompress),
      Et = (0, bt.promisify)(qt.brotliDecompress),
      Rt = {
        name: "gzip",
        compress: t => It(t, {}),
        decompress: (t, r) => 0 == t.length ? Promise.resolve(new Uint8Array(0)) : Ut(Tt(t, {
          maxOutputLength: r
        }), r)
      },
      Ct = {
        name: "br",
        compress: t => xt(t, {}),
        decompress: (t, r) => 0 == t.length ? Promise.resolve(new Uint8Array(0)) : Ut(Et(t, {
          maxOutputLength: r
        }), r)
      };
    function Ut(t, r) {
      return t.catch(t => {
        const e = Pt(t);
        let n = H.C.Internal,
          s = "decompression failed";
        switch (e.code) {
          case "ERR_BUFFER_TOO_LARGE":
            n = H.C.ResourceExhausted, s = `message is larger than configured readMaxBytes ${r} after decompression`;
            break;
          case "Z_DATA_ERROR":
          case "ERR_PADDING_2":
            n = H.C.InvalidArgument;
            break;
          default:
            void 0 !== e.code && e.code.startsWith("ERR__ERROR_FORMAT_") && (n = H.C.InvalidArgument);
        }
        return Promise.reject(new V.T(s, n, void 0, void 0, t));
      });
    }
    const At = require("http2");
    var Ot = e(8611),
      Nt = e(5692);
    function Mt(t) {
      const r = new Headers();
      for (const [e, n] of Object.entries(t)) if (!e.startsWith(":") && void 0 !== n) if ("string" == typeof n) r.append(e, n);else if ("number" == typeof n) r.append(e, String(n));else for (const t of n) r.append(e, t);
      return r;
    }
    function $t(t, r) {
      if (void 0 === t && void 0 === r) return;
      const e = Object.create(null);
      if (void 0 !== r) for (const [t, n] of Object.entries(r)) Array.isArray(n) ? e[t] = n.concat() : void 0 !== n && (e[t] = n);
      if (void 0 !== t) if (Array.isArray(t)) for (const [r, n] of t) Dt(e, r, n);else if ("forEach" in t) "function" == typeof t.forEach && t.forEach((t, r) => {
        Dt(e, r, t);
      });else for (const [r, n] of Object.entries(t)) Dt(e, r, n);
      return e;
    }
    function Dt(t, r, e) {
      const n = t[r = r.toLowerCase()];
      Array.isArray(n) ? n.push(e) : t[r] = void 0 === n ? e : [n.toString(), e];
    }
    function Ft(t) {
      if (!t.aborted) return;
      if (void 0 !== t.reason) return t.reason;
      const r = new Error("This operation was aborted");
      return r.name = "AbortError", r;
    }
    class Lt {
      state() {
        return "ready" == this.s.t ? void 0 !== this.verifying ? "verifying" : this.s.streamCount() > 0 ? "open" : "idle" : this.s.t;
      }
      error() {
        if ("error" == this.s.t) return this.s.reason;
      }
      constructor(t, r, e) {
        var n, s, i, o;
        this.s = {
          t: "closed"
        }, this.shuttingDown = [], this.authority = new URL(t).origin, this.http2SessionOptions = e, this.options = {
          pingIntervalMs: null !== (n = null == r ? void 0 : r.pingIntervalMs) && void 0 !== n ? n : Number.POSITIVE_INFINITY,
          pingTimeoutMs: null !== (s = null == r ? void 0 : r.pingTimeoutMs) && void 0 !== s ? s : 15e3,
          pingIdleConnection: null !== (i = null == r ? void 0 : r.pingIdleConnection) && void 0 !== i && i,
          idleConnectionTimeoutMs: null !== (o = null == r ? void 0 : r.idleConnectionTimeoutMs) && void 0 !== o ? o : 9e5
        };
      }
      async connect() {
        try {
          return (await this.gotoReady()).streamCount() > 0 ? "open" : "idle";
        } catch (t) {
          return "error";
        }
      }
      async request(t, r, e, n) {
        for (;;) {
          const s = await this.gotoReady();
          try {
            const i = s.conn.request(Object.assign(Object.assign({}, e), {
              ":method": t,
              ":path": r
            }), n);
            return s.registerRequest(i), i;
          } catch (t) {
            if (s.conn.closed || s.conn.destroyed) continue;
            throw t;
          }
        }
      }
      notifyResponseByteRead(t) {
        "ready" == this.s.t && this.s.responseByteRead(t);
        for (const r of this.shuttingDown) r.responseByteRead(t);
      }
      abort(t) {
        var r, e, n;
        const s = null != t ? t : new V.T("connection aborted", H.C.Canceled);
        null === (e = (r = this.s).abort) || void 0 === e || e.call(r, s);
        for (const t of this.shuttingDown) null === (n = t.abort) || void 0 === n || n.call(t, s);
        this.setState(Gt(s));
      }
      abortCurrent(t) {
        var r, e;
        const n = this.s;
        if ("ready" === n.t && n.isShuttingDown()) return;
        const s = null != t ? t : new V.T("connection aborted", H.C.Canceled);
        null === (e = (r = n).abort) || void 0 === e || e.call(r, s);
      }
      captureSessions() {
        const t = [];
        "function" == typeof this.s.abort && t.push(this.s);
        for (const r of this.shuttingDown) -1 === t.indexOf(r) && t.push(r);
        return t;
      }
      async gotoReady() {
        var t;
        for ("ready" == this.s.t ? this.s.isShuttingDown() || this.s.conn.closed || this.s.conn.destroyed ? this.setState(zt(this.authority, this.http2SessionOptions)) : this.s.requiresVerify() && (await this.verify(this.s)) : "closed" != this.s.t && "error" != this.s.t || this.setState(zt(this.authority, this.http2SessionOptions)); "ready" !== this.s.t;) {
          if ("error" === this.s.t) throw this.s.reason;
          if ("unavailable" === this.s.t) throw new V.T("expected h2 session, but ALPN protocol failed to negotiate", H.C.Unavailable, {
            authority: this.authority,
            issuer: null !== (t = this.s.issuer) && void 0 !== t ? t : "unknown"
          });
          "connecting" === this.s.t && (await this.s.conn);
        }
        return this.s;
      }
      setState(t) {
        var r, e;
        if (null === (e = (r = this.s).onExitState) || void 0 === e || e.call(r), "ready" == this.s.t && this.s.isShuttingDown()) {
          const t = this.s;
          this.shuttingDown.push(t), t.onClose = t.onError = () => {
            const r = this.shuttingDown.indexOf(t);
            -1 !== r && this.shuttingDown.splice(r, 1);
          };
        }
        switch (t.t) {
          case "connecting":
            t.conn.then(t => {
              this.setState(function (t, r) {
                var e, n;
                if (function (t) {
                  if (t.connecting) throw new V.T("expected open session, but it is connecting", H.C.Internal);
                  if (t.destroyed) throw new V.T("expected open session, but it is destroyed", H.C.Internal);
                  if (t.closed) throw new V.T("expected open session, but it is closed", H.C.Internal);
                }(t), !0 === t.encrypted && "h2" !== t.alpnProtocol) {
                  var s = t.socket,
                    i = null == s ? void 0 : s.getPeerCertificate,
                    o = "function" == typeof i ? null === (n = null === (e = i.call(s)) || void 0 === e ? void 0 : e.issuer) || void 0 === n ? void 0 : n.CN : void 0;
                  return t.destroyed || t.destroy(), {
                    t: "unavailable",
                    issuer: o
                  };
                }
                t.unref();
                let a,
                  u,
                  c,
                  l = Date.now(),
                  m = 0,
                  d = !1,
                  f = !1,
                  p = !1;
                B();
                const h = {
                  t: "ready",
                  conn: t,
                  streamCount: () => m,
                  requiresVerify: () => Date.now() - l > r.pingIntervalMs,
                  isShuttingDown: () => d,
                  onClose: void 0,
                  onError: void 0,
                  registerRequest(r) {
                    m++, 1 == m && (t.ref(), g(), S()), r.once("response", () => {
                      l = Date.now(), g();
                    }), r.once("close", () => {
                      m--, 0 == m && (t.unref(), g(), B());
                    });
                  },
                  responseByteRead(r) {
                    r.session === t && (t.closed || t.destroyed || m <= 0 || (l = Date.now(), g()));
                  },
                  verify: () => (t.ref(), new Promise(e => {
                    let n = !1;
                    const s = r => {
                        n || (n = !0, clearTimeout(o), t.off("error", i), t.off("close", i), r && 0 == m && t.unref(), e(r));
                      },
                      i = () => s(!1);
                    t.on("error", i), t.on("close", i);
                    const o = Kt(() => {
                      h.abort(new V.T("PING timed out", H.C.Unavailable)), s(!1);
                    }, r.pingTimeoutMs);
                    w(() => s(!0));
                  })),
                  abort(r) {
                    t.destroyed || (t.once("error", () => {}), t.destroy(r, At.constants.NGHTTP2_CANCEL));
                  },
                  onExitState() {
                    h.isShuttingDown() || (P(), this.onError = void 0, this.onClose = void 0);
                  }
                };
                function g() {
                  _(), p || t.destroyed || (m > 0 || r.pingIdleConnection) && (a = Kt(y, r.pingIntervalMs));
                }
                function _() {
                  clearTimeout(a), clearTimeout(u);
                }
                function y() {
                  w(g);
                }
                function w(e) {
                  if (clearTimeout(u), !t.destroyed) {
                    u = Kt(() => {
                      t.destroy(new V.T("PING timed out", H.C.Unavailable), At.constants.NGHTTP2_CANCEL);
                    }, r.pingTimeoutMs);
                    try {
                      J(e);
                    } catch (t) {
                      clearTimeout(u);
                    }
                  }
                }
                function J(e) {
                  t.ping((n, s) => {
                    clearTimeout(u), null === n && (s > r.pingTimeoutMs ? t.destroy(new V.T("PING timed out", H.C.Unavailable), At.constants.NGHTTP2_CANCEL) : (l = Date.now(), e()));
                  });
                }
                function S() {
                  clearTimeout(c);
                }
                function B() {
                  p || t.destroyed || (c = Kt(q, r.idleConnectionTimeoutMs));
                }
                function q() {
                  t.close(), v();
                }
                function b(e, n, s) {
                  d = !0;
                  const i = Buffer.from("too_many_pings", "ascii");
                  if (e === At.constants.NGHTTP2_ENHANCE_YOUR_CALM && null != s && s.equals(i) && (r.pingIntervalMs = 2 * r.pingIntervalMs, f = !0), e === At.constants.NGHTTP2_NO_ERROR) {
                    const r = parseInt(process.versions.node.split(".")[0], 10);
                    0 == m && r >= 18 && t.destroy(new V.T("received GOAWAY without any open streams", H.C.Canceled), At.constants.NGHTTP2_NO_ERROR);
                  }
                }
                function v() {
                  var t;
                  P(), null === (t = h.onClose) || void 0 === t || t.call(h);
                }
                function k(t) {
                  var r, e;
                  if (P(), f) {
                    const t = new V.T(`http/2 connection closed with error code ENHANCE_YOUR_CALM (0x${At.constants.NGHTTP2_ENHANCE_YOUR_CALM.toString(16)}), too_many_pings, doubled the interval`, H.C.ResourceExhausted);
                    null === (r = h.onError) || void 0 === r || r.call(h, t);
                  } else null === (e = h.onError) || void 0 === e || e.call(h, vt(t));
                }
                function P() {
                  p = !0, _(), S(), t.off("error", k), t.off("close", v), t.off("goaway", b);
                }
                return t.on("error", k), t.on("close", v), t.on("goaway", b), h;
              }(t, this.options));
            }, t => {
              this.setState(Gt(t));
            });
            break;
          case "ready":
            t.onClose = () => this.setState({
              t: "closed"
            }), t.onError = t => this.setState(Gt(t));
        }
        this.s = t;
      }
      verify(t) {
        return void 0 !== this.verifying || (this.verifying = t.verify().then(t => {
          t || this.setState(zt(this.authority, this.http2SessionOptions));
        }, t => {
          this.setState(Gt(t));
        }).finally(() => {
          this.verifying = void 0;
        })), this.verifying;
      }
    }
    function Gt(t) {
      return t instanceof V.T && V.T.from(t).code == H.C.Canceled ? {
        t: "closed"
      } : function (t) {
        return {
          t: "error",
          reason: t
        };
      }(t);
    }
    function zt(t, r) {
      let e, n;
      const s = new Promise((t, r) => {
          e = t, n = r;
        }),
        i = At.connect(t, r);
      function o() {
        null == e || e(i), u();
      }
      function a(t) {
        null == n || n(vt(t)), u();
      }
      function u() {
        i.off("connect", o), i.off("error", a);
      }
      return i.on("connect", o), i.on("error", a), {
        t: "connecting",
        conn: s,
        abort(t) {
          i.destroyed || i.destroy(void 0, At.constants.NGHTTP2_CANCEL), null == n || n(t);
        },
        onExitState() {
          u();
        }
      };
    }
    function Kt(t, r) {
      if (!(r > 2147483647)) return setTimeout(t, r).unref();
    }
    function jt(t) {
      var r, e;
      if ("1.1" == t.httpVersion) return e = t.nodeOptions, async function (t) {
        const r = Yt(t.signal);
        return new Promise((n, s) => {
          r.catch(t => {
            s(t);
          }), function (t, r, e, n) {
            let s;
            s = new URL(r).protocol.startsWith("https") ? Nt.request(r, e) : Ot.request(r, e), t.catch(t => s.destroy(vt(t))), s.flushHeaders(), s.on("error", t.reject), s.on("socket", (function (t) {
              function r() {
                t.off("connect", r), n(s);
              }
              "open" === t.readyState ? n(s) : t.on("connect", r);
            }));
          }(r, t.url, Object.assign(Object.assign({}, e), {
            headers: $t(t.header, null == e ? void 0 : e.headers),
            method: t.method
          }), e => {
            Qt(t, e, r), e.on("response", t => {
              var e;
              t.on("error", r.reject), r.catch(r => t.destroy(vt(r)));
              const s = new Headers();
              n({
                status: null !== (e = t.statusCode) && void 0 !== e ? e : 0,
                header: Mt(t.headers),
                body: Vt(r, t, s),
                trailer: s
              });
            });
          });
        });
      };
      const n = null !== (r = t.sessionProvider) && void 0 !== r ? r : t => new Lt(t);
      return function (t) {
        return function (r) {
          const e = Yt(r.signal),
            n = t(r.url);
          return new Promise((t, s) => {
            e.catch(t => {
              s(t);
            }), function (t, r, e, n, s, i, o) {
              const a = new URL(e);
              if (a.origin !== r.authority) {
                const e = `cannot make a request to ${a.origin}: the http2 session is connected to ${r.authority}`;
                return void t.reject(new V.T(e, H.C.Internal));
              }
              r.request(n, a.pathname + a.search, s, {}).then(r => {
                t.catch(t => {
                  if (r.closed) return;
                  const e = t instanceof V.T && t.code == H.C.Canceled ? Bt.CANCEL : Bt.INTERNAL_ERROR;
                  return new Promise(t => r.close(e, t));
                }), r.on("error", (function (e) {
                  r.writableEnded && kt(e).map(Pt).some(t => "ERR_STREAM_WRITE_AFTER_END" == t.code) || t.reject(e);
                })), r.on("close", (function () {
                  const e = function (t) {
                    switch (t) {
                      case Bt.PROTOCOL_ERROR:
                      case Bt.INTERNAL_ERROR:
                      case Bt.FLOW_CONTROL_ERROR:
                      case Bt.SETTINGS_TIMEOUT:
                      case Bt.FRAME_SIZE_ERROR:
                      case Bt.COMPRESSION_ERROR:
                      case Bt.CONNECT_ERROR:
                        return new V.T(`http/2 stream closed with error code ${Bt[t]} (0x${t.toString(16)})`, H.C.Internal);
                      case Bt.REFUSED_STREAM:
                        return new V.T(`http/2 stream closed with error code ${Bt[t]} (0x${t.toString(16)})`, H.C.Unavailable);
                      case Bt.CANCEL:
                        return new V.T(`http/2 stream closed with error code ${Bt[t]} (0x${t.toString(16)})`, H.C.Canceled);
                      case Bt.ENHANCE_YOUR_CALM:
                        return new V.T(`http/2 stream closed with error code ${Bt[t]} (0x${t.toString(16)})`, H.C.ResourceExhausted);
                      case Bt.INADEQUATE_SECURITY:
                      case Bt.HTTP_1_1_REQUIRED:
                        return new V.T(`http/2 stream closed with error code ${Bt[t]} (0x${t.toString(16)})`, H.C.PermissionDenied);
                      case Bt.STREAM_CLOSED:
                    }
                  }(r.rstCode);
                  e && t.reject(e);
                })), o(r);
              }, r => {
                t.reject(r);
              });
            }(e, n, r.url, r.method, $t(r.header), 0, s => {
              Qt(r, s, e), s.on("response", r => {
                var i;
                const o = {
                  status: null !== (i = r[":status"]) && void 0 !== i ? i : 0,
                  header: Mt(r),
                  body: Wt(e, s, n),
                  trailer: Ht(s)
                };
                t(o);
              });
            });
          });
        };
      }(n);
    }
    function Vt(t, r, e) {
      const n = r[Symbol.asyncIterator]();
      return {
        [Symbol.asyncIterator]: () => ({
          async next() {
            let s;
            try {
              s = await n.next();
            } catch (r) {
              throw t.isRejected() && (await t), r;
            }
            return !0 === s.done && (Mt(r.trailers).forEach((t, r) => {
              e.set(r, t);
            }), t.resolve(), await t), s;
          },
          throw(r) {
            throw t.reject(r), r;
          }
        })
      };
    }
    function Ht(t) {
      const r = new Headers();
      return t.on("trailers", t => {
        Mt(t).forEach((t, e) => {
          r.set(e, t);
        });
      }), r;
    }
    function Wt(t, r, e) {
      const n = r[Symbol.asyncIterator]();
      return {
        [Symbol.asyncIterator]: () => ({
          async next() {
            let s;
            try {
              s = await n.next();
            } catch (r) {
              throw t.isRejected() && (await t), r;
            }
            return !0 === s.done && (t.resolve(), await t), null == e || e.notifyResponseByteRead(r), s;
          },
          throw(r) {
            throw t.reject(r), r;
          }
        })
      };
    }
    async function Qt(t, r, e) {
      if (void 0 === t.body) return void (await new Promise(t => r.end(t)));
      const n = t.body[Symbol.asyncIterator]();
      return new Promise(t => {
        !function s() {
          if (e.isRejected()) return;
          n.next().then(i => {
            !0 !== i.done ? r.write(i.value, "binary", (function (t) {
              null != t ? (void 0 !== n.throw && n.throw(vt(t)).catch(() => {}), r.writableEnded && kt(t).map(Pt).some(t => "ERR_STREAM_WRITE_AFTER_END" == t.code) || e.reject(t)) : s();
            })) : r.end(t);
          }, t => {
            e.reject(t);
          });
        }();
      });
    }
    function Yt(t) {
      let r,
        e,
        n = !1,
        s = !1;
      const i = new Promise((t, n) => {
          r = t, e = n;
        }),
        o = {
          resolve() {
            n || s || (n = !0, null == r || r());
          },
          isResolved: () => n,
          reject(t) {
            n || s || (s = !0, null == e || e(vt(t)));
          },
          isRejected: () => s,
          async race(t) {
            const r = await Promise.race([t, i]);
            if (void 0 === r && n) throw new V.T("sentinel completed early", H.C.Internal);
            return r;
          }
        },
        a = Object.assign(i, o);
      function u() {
        o.reject(Ft(this));
      }
      return t && (t.aborted ? o.reject(Ft(t)) : t.addEventListener("abort", u), i.finally(() => t.removeEventListener("abort", u)).catch(() => {})), a;
    }