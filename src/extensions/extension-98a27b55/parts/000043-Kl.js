function Kl(e, n) {
      return function (e, n) {
        const a = {};
        for (const [t, s] of Object.entries(e.methods)) {
          const o = n(Object.assign(Object.assign({}, s), {
            localName: t,
            service: e
          }));
          null != o && (a[t] = o);
        }
        return a;
      }(e, a => {
        switch (a.kind) {
          case hl.MethodKind.Unary:
            return function (e, n, a) {
              return async function (t, s) {
                var o, r;
                const i = await e.unary(n, a, null == s ? void 0 : s.signal, null == s ? void 0 : s.timeoutMs, null == s ? void 0 : s.headers, t, null == s ? void 0 : s.contextValues);
                return null === (o = null == s ? void 0 : s.onHeader) || void 0 === o || o.call(s, i.header), null === (r = null == s ? void 0 : s.onTrailer) || void 0 === r || r.call(s, i.trailer), i.message;
              };
            }(n, e, a);
          case hl.MethodKind.ServerStreaming:
            return function (e, n, a) {
              return function (t, s) {
                return Hl(e.stream(n, a, null == s ? void 0 : s.signal, null == s ? void 0 : s.timeoutMs, null == s ? void 0 : s.headers, jl([t]), null == s ? void 0 : s.contextValues), s);
              };
            }(n, e, a);
          case hl.MethodKind.ClientStreaming:
            return function (e, n, a) {
              return async function (t, s) {
                var o, r, i, m, l, c;
                const d = await e.stream(n, a, null == s ? void 0 : s.signal, null == s ? void 0 : s.timeoutMs, null == s ? void 0 : s.headers, t, null == s ? void 0 : s.contextValues);
                let u;
                null === (l = null == s ? void 0 : s.onHeader) || void 0 === l || l.call(s, d.header);
                let p = 0;
                try {
                  for (var T, _ = !0, g = $l(d.message); !(o = (T = await g.next()).done); _ = !0) {
                    m = T.value, _ = !1;
                    u = m, p++;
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
                if (!u) throw new El("protocol error: missing response message", fl.Unimplemented);
                if (p > 1) throw new El("protocol error: received extra messages for client streaming method", fl.Unimplemented);
                return null === (c = null == s ? void 0 : s.onTrailer) || void 0 === c || c.call(s, d.trailer), u;
              };
            }(n, e, a);
          case hl.MethodKind.BiDiStreaming:
            return function (e, n, a) {
              return function (t, s) {
                return Hl(e.stream(n, a, null == s ? void 0 : s.signal, null == s ? void 0 : s.timeoutMs, null == s ? void 0 : s.headers, t, null == s ? void 0 : s.contextValues), s);
              };
            }(n, e, a);
          default:
            return null;
        }
      });
    }
    function Wl(e, n) {
      return Kl(e, n);
    }
    function Hl(e, n) {
      const a = function () {
        return Jl(this, arguments, (function* () {
          var a, t;
          const s = yield Yl(e);
          null === (a = null == n ? void 0 : n.onHeader) || void 0 === a || a.call(n, s.header), yield Yl(yield* Vl($l(s.message))), null === (t = null == n ? void 0 : n.onTrailer) || void 0 === t || t.call(n, s.trailer);
        }));
      }()[Symbol.asyncIterator]();
      return {
        [Symbol.asyncIterator]: () => ({
          next: () => a.next()
        })
      };
    }
    var zl,
      Zl = a(3106),
      Xl = a(9023);
    function Ql(e) {
      let n = fl.Internal;
      const a = ec(e).map(nc);
      a.some(e => "ERR_STREAM_WRITE_AFTER_END" == e.code) || a.some(e => "ERR_STREAM_DESTROYED" == e.code || "ERR_HTTP2_INVALID_STREAM" == e.code || "ECONNRESET" == e.code) ? n = fl.Aborted : a.some(e => "ETIMEDOUT" == e.code || "ENOTFOUND" == e.code || "EAI_AGAIN" == e.code || "ECONNREFUSED" == e.code) && (n = fl.Unavailable);
      const t = El.from(e, n);
      return t !== e && (t.cause = e), t;
    }
    function ec(e) {
      const n = [];
      for (; e instanceof Error && !n.includes(e) && (n.push(e), "cause" in e);) e = e.cause;
      return n;
    }
    function nc(e) {
      const n = {};
      return e instanceof Error && ("code" in e && "string" == typeof e.code && (n.code = e.code), "syscall" in e && "string" == typeof e.syscall && (n.syscall = e.syscall)), n;
    }
    !function (e) {
      e[e.PROTOCOL_ERROR = 1] = "PROTOCOL_ERROR", e[e.INTERNAL_ERROR = 2] = "INTERNAL_ERROR", e[e.FLOW_CONTROL_ERROR = 3] = "FLOW_CONTROL_ERROR", e[e.SETTINGS_TIMEOUT = 4] = "SETTINGS_TIMEOUT", e[e.STREAM_CLOSED = 5] = "STREAM_CLOSED", e[e.FRAME_SIZE_ERROR = 6] = "FRAME_SIZE_ERROR", e[e.REFUSED_STREAM = 7] = "REFUSED_STREAM", e[e.CANCEL = 8] = "CANCEL", e[e.COMPRESSION_ERROR = 9] = "COMPRESSION_ERROR", e[e.CONNECT_ERROR = 10] = "CONNECT_ERROR", e[e.ENHANCE_YOUR_CALM = 11] = "ENHANCE_YOUR_CALM", e[e.INADEQUATE_SECURITY = 12] = "INADEQUATE_SECURITY", e[e.HTTP_1_1_REQUIRED = 13] = "HTTP_1_1_REQUIRED";
    }(zl || (zl = {}));
    const ac = (0, Xl.promisify)(Zl.gzip),
      tc = (0, Xl.promisify)(Zl.gunzip),
      sc = (0, Xl.promisify)(Zl.brotliCompress),
      oc = (0, Xl.promisify)(Zl.brotliDecompress),
      rc = {
        name: "gzip",
        compress: e => ac(e, {}),
        decompress: (e, n) => 0 == e.length ? Promise.resolve(new Uint8Array(0)) : mc(tc(e, {
          maxOutputLength: n
        }), n)
      },
      ic = {
        name: "br",
        compress: e => sc(e, {}),
        decompress: (e, n) => 0 == e.length ? Promise.resolve(new Uint8Array(0)) : mc(oc(e, {
          maxOutputLength: n
        }), n)
      };
    function mc(e, n) {
      return e.catch(e => {
        const a = nc(e);
        let t = fl.Internal,
          s = "decompression failed";
        switch (a.code) {
          case "ERR_BUFFER_TOO_LARGE":
            t = fl.ResourceExhausted, s = `message is larger than configured readMaxBytes ${n} after decompression`;
            break;
          case "Z_DATA_ERROR":
          case "ERR_PADDING_2":
            t = fl.InvalidArgument;
            break;
          default:
            void 0 !== a.code && a.code.startsWith("ERR__ERROR_FORMAT_") && (t = fl.InvalidArgument);
        }
        return Promise.reject(new El(s, t, void 0, void 0, e));
      });
    }
    const lc = require("http2"),
      cc = require("http"),
      dc = require("https");
    function uc(e) {
      const n = new Headers();
      for (const [a, t] of Object.entries(e)) if (!a.startsWith(":") && void 0 !== t) if ("string" == typeof t) n.append(a, t);else if ("number" == typeof t) n.append(a, String(t));else for (const e of t) n.append(a, e);
      return n;
    }
    function pc(e, n) {
      if (void 0 === e && void 0 === n) return;
      const a = Object.create(null);
      if (void 0 !== n) for (const [e, t] of Object.entries(n)) Array.isArray(t) ? a[e] = t.concat() : void 0 !== t && (a[e] = t);
      if (void 0 !== e) if (Array.isArray(e)) for (const [n, t] of e) Tc(a, n, t);else if ("forEach" in e) "function" == typeof e.forEach && e.forEach((e, n) => {
        Tc(a, n, e);
      });else for (const [n, t] of Object.entries(e)) Tc(a, n, t);
      return a;
    }
    function Tc(e, n, a) {
      const t = e[n = n.toLowerCase()];
      Array.isArray(t) ? t.push(a) : e[n] = void 0 === t ? a : [t.toString(), a];
    }
    function _c(e) {
      if (!e.aborted) return;
      if (void 0 !== e.reason) return e.reason;
      const n = new Error("This operation was aborted");
      return n.name = "AbortError", n;
    }
    class gc {
      state() {
        return "ready" == this.s.t ? void 0 !== this.verifying ? "verifying" : this.s.streamCount() > 0 ? "open" : "idle" : this.s.t;
      }
      error() {
        if ("error" == this.s.t) return this.s.reason;
      }
      constructor(e, n, a) {
        var t, s, o, r;
        this.s = {
          t: "closed"
        }, this.shuttingDown = [], this.authority = new URL(e).origin, this.http2SessionOptions = a, this.options = {
          pingIntervalMs: null !== (t = null == n ? void 0 : n.pingIntervalMs) && void 0 !== t ? t : Number.POSITIVE_INFINITY,
          pingTimeoutMs: null !== (s = null == n ? void 0 : n.pingTimeoutMs) && void 0 !== s ? s : 15e3,
          pingIdleConnection: null !== (o = null == n ? void 0 : n.pingIdleConnection) && void 0 !== o && o,
          idleConnectionTimeoutMs: null !== (r = null == n ? void 0 : n.idleConnectionTimeoutMs) && void 0 !== r ? r : 9e5
        };
      }
      async connect() {
        try {
          return (await this.gotoReady()).streamCount() > 0 ? "open" : "idle";
        } catch (e) {
          return "error";
        }
      }
      async request(e, n, a, t) {
        for (;;) {
          const s = await this.gotoReady();
          try {
            const o = s.conn.request(Object.assign(Object.assign({}, a), {
              ":method": e,
              ":path": n
            }), t);
            return s.registerRequest(o), o;
          } catch (e) {
            if (s.conn.closed || s.conn.destroyed) continue;
            throw e;
          }
        }
      }
      notifyResponseByteRead(e) {
        "ready" == this.s.t && this.s.responseByteRead(e);
        for (const n of this.shuttingDown) n.responseByteRead(e);
      }
      abort(e) {
        var n, a, t;
        const s = null != e ? e : new El("connection aborted", fl.Canceled);
        null === (a = (n = this.s).abort) || void 0 === a || a.call(n, s);
        for (const e of this.shuttingDown) null === (t = e.abort) || void 0 === t || t.call(e, s);
        this.setState(kc(s));
      }
      abortCurrent(e) {
        var n, a;
        const t = this.s;
        if ("ready" === t.t && t.isShuttingDown()) return;
        const s = null != e ? e : new El("connection aborted", fl.Canceled);
        null === (a = (n = t).abort) || void 0 === a || a.call(n, s);
      }
      captureSessions() {
        const e = [];
        "function" == typeof this.s.abort && e.push(this.s);
        for (const n of this.shuttingDown) -1 === e.indexOf(n) && e.push(n);
        return e;
      }
      async gotoReady() {
        var e;
        for ("ready" == this.s.t ? this.s.isShuttingDown() || this.s.conn.closed || this.s.conn.destroyed ? this.setState(fc(this.authority, this.http2SessionOptions)) : this.s.requiresVerify() && (await this.verify(this.s)) : "closed" != this.s.t && "error" != this.s.t || this.setState(fc(this.authority, this.http2SessionOptions)); "ready" !== this.s.t;) {
          if ("error" === this.s.t) throw this.s.reason;
          if ("unavailable" === this.s.t) throw new El("expected h2 session, but ALPN protocol failed to negotiate", fl.Unavailable, {
            authority: this.authority,
            issuer: null !== (e = this.s.issuer) && void 0 !== e ? e : "unknown"
          });
          "connecting" === this.s.t && (await this.s.conn);
        }
        return this.s;
      }
      setState(e) {
        var n, a;
        if (null === (a = (n = this.s).onExitState) || void 0 === a || a.call(n), "ready" == this.s.t && this.s.isShuttingDown()) {
          const e = this.s;
          this.shuttingDown.push(e), e.onClose = e.onError = () => {
            const n = this.shuttingDown.indexOf(e);
            -1 !== n && this.shuttingDown.splice(n, 1);
          };
        }
        switch (e.t) {
          case "connecting":
            e.conn.then(e => {
              this.setState(function (e, n) {
                var a, t;
                if (function (e) {
                  if (e.connecting) throw new El("expected open session, but it is connecting", fl.Internal);
                  if (e.destroyed) throw new El("expected open session, but it is destroyed", fl.Internal);
                  if (e.closed) throw new El("expected open session, but it is closed", fl.Internal);
                }(e), !0 === e.encrypted && "h2" !== e.alpnProtocol) {
                  var s = e.socket,
                    o = null == s ? void 0 : s.getPeerCertificate,
                    r = "function" == typeof o ? null === (t = null === (a = o.call(s)) || void 0 === a ? void 0 : a.issuer) || void 0 === t ? void 0 : t.CN : void 0;
                  return e.destroyed || e.destroy(), {
                    t: "unavailable",
                    issuer: r
                  };
                }
                e.unref();
                let i,
                  m,
                  l,
                  c = Date.now(),
                  d = 0,
                  u = !1,
                  p = !1,
                  T = !1;
                E();
                const _ = {
                  t: "ready",
                  conn: e,
                  streamCount: () => d,
                  requiresVerify: () => Date.now() - c > n.pingIntervalMs,
                  isShuttingDown: () => u,
                  onClose: void 0,
                  onError: void 0,
                  registerRequest(n) {
                    d++, 1 == d && (e.ref(), g(), y()), n.once("response", () => {
                      c = Date.now(), g();
                    }), n.once("close", () => {
                      d--, 0 == d && (e.unref(), g(), E());
                    });
                  },
                  responseByteRead(n) {
                    n.session === e && (e.closed || e.destroyed || d <= 0 || (c = Date.now(), g()));
                  },
                  verify: () => (e.ref(), new Promise(a => {
                    let t = !1;
                    const s = n => {
                        t || (t = !0, clearTimeout(r), e.off("error", o), e.off("close", o), n && 0 == d && e.unref(), a(n));
                      },
                      o = () => s(!1);
                    e.on("error", o), e.on("close", o);
                    const r = hc(() => {
                      _.abort(new El("PING timed out", fl.Unavailable)), s(!1);
                    }, n.pingTimeoutMs);
                    h(() => s(!0));
                  })),
                  abort(n) {
                    e.destroyed || (e.once("error", () => {}), e.destroy(n, lc.constants.NGHTTP2_CANCEL));
                  },
                  onExitState() {
                    _.isShuttingDown() || (w(), this.onError = void 0, this.onClose = void 0);
                  }
                };
                function g() {
                  k(), T || e.destroyed || (d > 0 || n.pingIdleConnection) && (i = hc(f, n.pingIntervalMs));
                }
                function k() {
                  clearTimeout(i), clearTimeout(m);
                }
                function f() {
                  h(g);
                }
                function h(a) {
                  if (clearTimeout(m), !e.destroyed) {
                    m = hc(() => {
                      e.destroy(new El("PING timed out", fl.Unavailable), lc.constants.NGHTTP2_CANCEL);
                    }, n.pingTimeoutMs);
                    try {
                      v(a);
                    } catch (e) {
                      clearTimeout(m);
                    }
                  }
                }
                function v(a) {
                  e.ping((t, s) => {
                    clearTimeout(m), null === t && (s > n.pingTimeoutMs ? e.destroy(new El("PING timed out", fl.Unavailable), lc.constants.NGHTTP2_CANCEL) : (c = Date.now(), a()));
                  });
                }
                function y() {
                  clearTimeout(l);
                }
                function E() {
                  T || e.destroyed || (l = hc(S, n.idleConnectionTimeoutMs));
                }
                function S() {
                  e.close(), I();
                }
                function N(a, t, s) {
                  u = !0;
                  const o = Buffer.from("too_many_pings", "ascii");
                  if (a === lc.constants.NGHTTP2_ENHANCE_YOUR_CALM && null != s && s.equals(o) && (n.pingIntervalMs = 2 * n.pingIntervalMs, p = !0), a === lc.constants.NGHTTP2_NO_ERROR) {
                    const n = parseInt(process.versions.node.split(".")[0], 10);
                    0 == d && n >= 18 && e.destroy(new El("received GOAWAY without any open streams", fl.Canceled), lc.constants.NGHTTP2_NO_ERROR);
                  }
                }
                function I() {
                  var e;
                  w(), null === (e = _.onClose) || void 0 === e || e.call(_);
                }
                function R(e) {
                  var n, a;
                  if (w(), p) {
                    const e = new El(`http/2 connection closed with error code ENHANCE_YOUR_CALM (0x${lc.constants.NGHTTP2_ENHANCE_YOUR_CALM.toString(16)}), too_many_pings, doubled the interval`, fl.ResourceExhausted);
                    null === (n = _.onError) || void 0 === n || n.call(_, e);
                  } else null === (a = _.onError) || void 0 === a || a.call(_, Ql(e));
                }
                function w() {
                  T = !0, k(), y(), e.off("error", R), e.off("close", I), e.off("goaway", N);
                }
                return e.on("error", R), e.on("close", I), e.on("goaway", N), _;
              }(e, this.options));
            }, e => {
              this.setState(kc(e));
            });
            break;
          case "ready":
            e.onClose = () => this.setState({
              t: "closed"
            }), e.onError = e => this.setState(kc(e));
        }
        this.s = e;
      }
      verify(e) {
        return void 0 !== this.verifying || (this.verifying = e.verify().then(e => {
          e || this.setState(fc(this.authority, this.http2SessionOptions));
        }, e => {
          this.setState(kc(e));
        }).finally(() => {
          this.verifying = void 0;
        })), this.verifying;
      }
    }
    function kc(e) {
      return e instanceof El && El.from(e).code == fl.Canceled ? {
        t: "closed"
      } : function (e) {
        return {
          t: "error",
          reason: e
        };
      }(e);
    }
    function fc(e, n) {
      let a, t;
      const s = new Promise((e, n) => {
          a = e, t = n;
        }),
        o = lc.connect(e, n);
      function r() {
        null == a || a(o), m();
      }
      function i(e) {
        null == t || t(Ql(e)), m();
      }
      function m() {
        o.off("connect", r), o.off("error", i);
      }
      return o.on("connect", r), o.on("error", i), {
        t: "connecting",
        conn: s,
        abort(e) {
          o.destroyed || o.destroy(void 0, lc.constants.NGHTTP2_CANCEL), null == t || t(e);
        },
        onExitState() {
          m();
        }
      };
    }
    function hc(e, n) {
      if (!(n > 2147483647)) return setTimeout(e, n).unref();
    }
    function vc(e) {
      var n, a;
      if ("1.1" == e.httpVersion) return a = e.nodeOptions, async function (e) {
        const n = Ic(e.signal);
        return new Promise((t, s) => {
          n.catch(e => {
            s(e);
          }), function (e, n, a, t) {
            let s;
            s = new URL(n).protocol.startsWith("https") ? dc.request(n, a) : cc.request(n, a), e.catch(e => s.destroy(Ql(e))), s.flushHeaders(), s.on("error", e.reject), s.on("socket", (function (e) {
              function n() {
                e.off("connect", n), t(s);
              }
              "open" === e.readyState ? t(s) : e.on("connect", n);
            }));
          }(n, e.url, Object.assign(Object.assign({}, a), {
            headers: pc(e.header, null == a ? void 0 : a.headers),
            method: e.method
          }), a => {
            Nc(e, a, n), a.on("response", e => {
              var a;
              e.on("error", n.reject), n.catch(n => e.destroy(Ql(n)));
              const s = new Headers();
              t({
                status: null !== (a = e.statusCode) && void 0 !== a ? a : 0,
                header: uc(e.headers),
                body: yc(n, e, s),
                trailer: s
              });
            });
          });
        });
      };
      return function (e) {
        return function (n) {
          const a = Ic(n.signal),
            t = e(n.url);
          return new Promise((e, s) => {
            a.catch(e => {
              s(e);
            }), function (e, n, a, t, s, o, r) {
              const i = new URL(a);
              if (i.origin !== n.authority) {
                const a = `cannot make a request to ${i.origin}: the http2 session is connected to ${n.authority}`;
                return void e.reject(new El(a, fl.Internal));
              }
              n.request(t, i.pathname + i.search, s, {}).then(n => {
                e.catch(e => {
                  if (n.closed) return;
                  const a = e instanceof El && e.code == fl.Canceled ? zl.CANCEL : zl.INTERNAL_ERROR;
                  return new Promise(e => n.close(a, e));
                }), n.on("error", (function (a) {
                  n.writableEnded && ec(a).map(nc).some(e => "ERR_STREAM_WRITE_AFTER_END" == e.code) || e.reject(a);
                })), n.on("close", (function () {
                  const a = function (e) {
                    switch (e) {
                      case zl.PROTOCOL_ERROR:
                      case zl.INTERNAL_ERROR:
                      case zl.FLOW_CONTROL_ERROR:
                      case zl.SETTINGS_TIMEOUT:
                      case zl.FRAME_SIZE_ERROR:
                      case zl.COMPRESSION_ERROR:
                      case zl.CONNECT_ERROR:
                        return new El(`http/2 stream closed with error code ${zl[e]} (0x${e.toString(16)})`, fl.Internal);
                      case zl.REFUSED_STREAM:
                        return new El(`http/2 stream closed with error code ${zl[e]} (0x${e.toString(16)})`, fl.Unavailable);
                      case zl.CANCEL:
                        return new El(`http/2 stream closed with error code ${zl[e]} (0x${e.toString(16)})`, fl.Canceled);
                      case zl.ENHANCE_YOUR_CALM:
                        return new El(`http/2 stream closed with error code ${zl[e]} (0x${e.toString(16)})`, fl.ResourceExhausted);
                      case zl.INADEQUATE_SECURITY:
                      case zl.HTTP_1_1_REQUIRED:
                        return new El(`http/2 stream closed with error code ${zl[e]} (0x${e.toString(16)})`, fl.PermissionDenied);
                      case zl.STREAM_CLOSED:
                    }
                  }(n.rstCode);
                  a && e.reject(a);
                })), r(n);
              }, n => {
                e.reject(n);
              });
            }(a, t, n.url, n.method, pc(n.header), 0, s => {
              Nc(n, s, a), s.on("response", n => {
                var o;
                const r = {
                  status: null !== (o = n[":status"]) && void 0 !== o ? o : 0,
                  header: uc(n),
                  body: Sc(a, s, t),
                  trailer: Ec(s)
                };
                e(r);
              });
            });
          });
        };
      }(null !== (n = e.sessionProvider) && void 0 !== n ? n : e => new gc(e));
    }
    function yc(e, n, a) {
      const t = n[Symbol.asyncIterator]();
      return {
        [Symbol.asyncIterator]: () => ({
          async next() {
            let s;
            try {
              s = await t.next();
            } catch (n) {
              throw e.isRejected() && (await e), n;
            }
            return !0 === s.done && (uc(n.trailers).forEach((e, n) => {
              a.set(n, e);
            }), e.resolve(), await e), s;
          },
          throw(n) {
            throw e.reject(n), n;
          }
        })
      };
    }
    function Ec(e) {
      const n = new Headers();
      return e.on("trailers", e => {
        uc(e).forEach((e, a) => {
          n.set(a, e);
        });
      }), n;
    }
    function Sc(e, n, a) {
      const t = n[Symbol.asyncIterator]();
      return {
        [Symbol.asyncIterator]: () => ({
          async next() {
            let s;
            try {
              s = await t.next();
            } catch (n) {
              throw e.isRejected() && (await e), n;
            }
            return !0 === s.done && (e.resolve(), await e), null == a || a.notifyResponseByteRead(n), s;
          },
          throw(n) {
            throw e.reject(n), n;
          }
        })
      };
    }
    async function Nc(e, n, a) {
      if (void 0 === e.body) return void (await new Promise(e => n.end(e)));
      const t = e.body[Symbol.asyncIterator]();
      return new Promise(e => {
        !function s() {
          if (a.isRejected()) return;
          t.next().then(o => {
            !0 !== o.done ? n.write(o.value, "binary", (function (e) {
              null != e ? (void 0 !== t.throw && t.throw(Ql(e)).catch(() => {}), n.writableEnded && ec(e).map(nc).some(e => "ERR_STREAM_WRITE_AFTER_END" == e.code) || a.reject(e)) : s();
            })) : n.end(e);
          }, e => {
            a.reject(e);
          });
        }();
      });
    }
    function Ic(e) {
      let n,
        a,
        t = !1,
        s = !1;
      const o = new Promise((e, t) => {
          n = e, a = t;
        }),
        r = {
          resolve() {
            t || s || (t = !0, null == n || n());
          },
          isResolved: () => t,
          reject(e) {
            t || s || (s = !0, null == a || a(Ql(e)));
          },
          isRejected: () => s,
          async race(e) {
            const n = await Promise.race([e, o]);
            if (void 0 === n && t) throw new El("sentinel completed early", fl.Internal);
            return n;
          }
        },
        i = Object.assign(o, r);
      function m() {
        r.reject(_c(this));
      }
      return e && (e.aborted ? r.reject(_c(e)) : e.addEventListener("abort", m), o.finally(() => e.removeEventListener("abort", m)).catch(() => {})), i;
    }
    function Rc(e) {
      var n, a, t, s;
      let o;
      if ("2" == e.httpVersion) {
        let n;
        n = e.sessionManager ? e.sessionManager : new gc(e.baseUrl, {
          pingIntervalMs: e.pingIntervalMs,
          pingIdleConnection: e.pingIdleConnection,
          pingTimeoutMs: e.pingTimeoutMs,
          idleConnectionTimeoutMs: e.idleConnectionTimeoutMs
        }, e.nodeOptions), o = vc({
          httpVersion: "2",
          sessionProvider: () => n
        });
      } else o = vc({
        httpVersion: "1.1",
        nodeOptions: e.nodeOptions
      });
      return Object.assign(Object.assign(Object.assign({}, e), {
        httpClient: o,
        useBinaryFormat: null === (n = e.useBinaryFormat) || void 0 === n || n,
        interceptors: null !== (a = e.interceptors) && void 0 !== a ? a : [],
        sendCompression: null !== (t = e.sendCompression) && void 0 !== t ? t : null,
        acceptCompression: null !== (s = e.acceptCompression) && void 0 !== s ? s : [rc, ic]
      }), function (e, n, a) {
        if (null != n || (n = Nl), null != e || (e = Sl), null != a || (a = 1024), n < 1 || n > Nl) throw new El(`writeMaxBytes ${n} must be >= 1 and <= 4294967295`, fl.Internal);
        if (e < 1 || e > Sl) throw new El(`readMaxBytes ${e} must be >= 1 and <= 4294967295`, fl.Internal);
        return {
          readMaxBytes: e,
          writeMaxBytes: n,
          compressMinBytes: a
        };
      }(e.readMaxBytes, e.writeMaxBytes, e.compressMinBytes));
    }
    const wc = "Content-Type",
      bc = "Content-Length",
      Cc = "Content-Encoding",
      Oc = "Connect-Content-Encoding",
      Mc = "Accept-Encoding",
      Pc = "Connect-Protocol-Version",
      Ac = /^application\/(connect\+)?(?:(json)(?:; ?charset=utf-?8)?|(proto))$|^text\/event-stream$/i;
    function Dc(e, n, a, t, s, o, r) {
      const i = function (e, n, a, t, s) {
        const o = new Headers(null != t ? t : {});
        return void 0 !== a && o.set("Connect-Timeout-Ms", `${a}`), o.set(wc, e == hl.MethodKind.Unary ? n ? "application/proto" : "application/json" : n ? "application/connect+proto" : "application/connect+json"), o.set(Pc, "1"), s && o.set("User-Agent", "connect-es/1.6.1"), o;
      }(e, n, a, t, r);
      if (null != o) {
        const n = e == hl.MethodKind.Unary ? Cc : Oc;
        i.set(n, o.name);
      }
      if (s.length > 0) {
        const n = e == hl.MethodKind.Unary ? Mc : "Connect-Accept-Encoding";
        i.set(n, s.map(e => e.name).join(","));
      }
      return i;
    }
    function xc(e, n, a, t) {
      const s = t.get(wc),
        o = function (e) {
          if ("text/event-stream" === e) return {
            stream: !0,
            binary: !0
          };
          const n = null == e ? void 0 : e.match(Ac);
          if (!n) return;
          return {
            stream: !!n[1],
            binary: !!n[3]
          };
        }(s);
      if (200 !== a) {
        const n = new El(`HTTP ${a}`, function (e) {
          switch (e) {
            case 400:
              return fl.Internal;
            case 401:
              return fl.Unauthenticated;
            case 403:
              return fl.PermissionDenied;
            case 404:
              return fl.Unimplemented;
            case 429:
            case 502:
            case 503:
            case 504:
              return fl.Unavailable;
            default:
              return fl.Unknown;
          }
        }(a), t);
        if (e == hl.MethodKind.Unary && o && !o.binary) return {
          isUnaryError: !0,
          unaryError: n
        };
        throw n;
      }
      const r = n,
        i = e !== hl.MethodKind.Unary;
      if ((null == o ? void 0 : o.binary) !== r || o.stream !== i) throw new El(`unsupported content type ${s}`, void 0 === o ? fl.Unknown : fl.Internal, t);
      return {
        isUnaryError: !1
      };
    }
    function Uc(e, n, a, t, s) {
      let o;
      const r = s.get(e == hl.MethodKind.Unary ? Cc : Oc);
      if (null != r && "identity" !== r.toLowerCase() && (o = n.find(e => e.name === r), !o)) throw new El(`unsupported response encoding "${r}"`, fl.Internal, s);
      return Object.assign({
        compression: o
      }, xc(e, a, t, s));
    }
    var Fc = function (e, n) {
      var a = {};
      for (var t in e) Object.prototype.hasOwnProperty.call(e, t) && n.indexOf(t) < 0 && (a[t] = e[t]);
      if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
        var s = 0;
        for (t = Object.getOwnPropertySymbols(e); s < t.length; s++) n.indexOf(t[s]) < 0 && Object.prototype.propertyIsEnumerable.call(e, t[s]) && (a[t[s]] = e[t[s]]);
      }
      return a;
    };
    function Lc(e, n, a) {
      var t;
      if (n && new Headers(n).forEach((e, n) => a.metadata.append(n, e)), "object" != typeof e || null == e || Array.isArray(e)) throw a;
      let s = a.code;
      "code" in e && "string" == typeof e.code && (s = null !== (t = function (e) {
        if (!yl) {
          yl = {};
          for (const e of Object.values(fl)) "string" != typeof e && (yl[vl(e)] = e);
        }
        return yl[e];
      }(e.code)) && void 0 !== t ? t : s);
      const o = e.message;
      if (null != o && "string" != typeof o) throw a;
      const r = new El(null != o ? o : "", s, n);
      if ("details" in e && Array.isArray(e.details)) for (const n of e.details) {
        if (null === n || "object" != typeof n || Array.isArray(n) || "string" != typeof n.type || "string" != typeof n.value) throw a;
        try {
          r.details.push({
            type: n.type,
            value: hl.protoBase64.dec(n.value),
            debug: n.debug
          });
        } catch (e) {
          throw a;
        }
      }
      return r;
    }
    function Bc(e, n) {
      const a = {
        code: vl(e.code)
      };
      return e.rawMessage.length > 0 && (a.message = e.rawMessage), e.details.length > 0 && (a.details = e.details.map(e => {
        if ("getType" in e) {
          const a = {
            type: e.getType().typeName,
            value: e.toBinary()
          };
          try {
            a.debug = e.toJson(n);
          } catch (e) {}
          return a;
        }
        return e;
      }).map(e => {
        var {
            value: n
          } = e,
          a = Fc(e, ["value"]);
        return Object.assign(Object.assign({}, a), {
          value: hl.protoBase64.enc(n).replace(/=+$/, "")
        });
      })), a;
    }
    function Gc(...e) {
      const n = new Headers();
      for (const a of e) a.forEach((e, a) => {
        n.append(a, e);
      });
      return n;
    }
    function qc(e) {
      const n = new TextEncoder();
      return {
        serialize(a) {
          try {
            const t = function (e, n, a) {
                const t = {};
                void 0 !== n && (t.error = Bc(n, a), e = Gc(e, n.metadata));
                let s = !1;
                const o = {};
                return e.forEach((e, n) => {
                  s = !0, o[n] = [e];
                }), s && (t.metadata = o), t;
              }(a.metadata, a.error, e),
              s = JSON.stringify(t);
            return n.encode(s);
          } catch (e) {
            const n = e instanceof Error ? e.message : String(e);
            throw new El(`failed to serialize EndStreamResponse: ${n}`, fl.Internal);
          }
        },
        parse(e) {
          try {
            return function (e) {
              const n = new El("invalid end stream", fl.Unknown);
              let a;
              try {
                a = JSON.parse("string" == typeof e ? e : new TextDecoder().decode(e));
              } catch (e) {
                throw n;
              }
              if ("object" != typeof a || null == a || Array.isArray(a)) throw n;
              const t = new Headers();
              if ("metadata" in a) {
                if ("object" != typeof a.metadata || null == a.metadata || Array.isArray(a.metadata)) throw n;
                for (const [e, s] of Object.entries(a.metadata)) {
                  if (!Array.isArray(s) || s.some(e => "string" != typeof e)) throw n;
                  for (const n of s) t.append(e, n);
                }
              }
              return {
                metadata: t,
                error: "error" in a && null != a.error ? Lc(a.error, t, n) : void 0
              };
            }(e);
          } catch (e) {
            const n = e instanceof Error ? e.message : String(e);
            throw new El(`failed to parse EndStreamResponse: ${n}`, fl.InvalidArgument);
          }
        }
      };
    }
    const jc = "application/";
    function $c(e, n, a) {
      let t = "?connect=v1";
      const s = e.header.get(wc);
      0 === (null == s ? void 0 : s.indexOf(jc)) && (t += "&encoding=" + encodeURIComponent(s.slice(12)));
      const o = e.header.get(Cc);
      null !== o && "identity" !== o && (t += "&compression=" + encodeURIComponent(o), a = !0), a && (t += "&base64=1"), t += "&message=" + function (e, n) {
        return n ? hl.protoBase64.enc(e).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "") : encodeURIComponent(new TextDecoder().decode(e));
      }(n, a);
      const r = e.url + t,
        i = new Headers(e.header);
      return [Pc, wc, bc, Cc, Mc].forEach(e => i.delete(e)), Object.assign(Object.assign({}, e), {
        init: Object.assign(Object.assign({}, e.init), {
          method: "GET"
        }),
        url: r,
        header: i
      });
    }
    function Yc(e, n, a) {
      const t = "string" == typeof n ? n : n.typeName,
        s = "string" == typeof a ? a : a.name;
      return e.toString().replace(/\/?$/, `/${t}/${s}`);
    }
    function Vc(e, n) {
      var a;
      return null !== (a = null == n ? void 0 : n.concat().reverse().reduce((e, n) => n(e), e)) && void 0 !== a ? a : e;
    }
    function Jc(e, n) {
      return n instanceof e ? n : new e(n);
    }
    function Kc(e, n) {
      function a(n) {
        return !0 === n.done ? n : {
          done: n.done,
          value: Jc(e, n.value)
        };
      }
      return {
        [Symbol.asyncIterator]() {
          const e = n[Symbol.asyncIterator](),
            t = {
              next: () => e.next().then(a)
            };
          return void 0 !== e.throw && (t.throw = n => e.throw(n).then(a)), void 0 !== e.return && (t.return = n => e.return(n).then(a)), t;
        }
      };
    }