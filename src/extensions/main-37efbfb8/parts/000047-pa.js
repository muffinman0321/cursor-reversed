function pa(e) {
      let a = na.Internal;
      const n = ca(e).map(ua);
      n.some(e => "ERR_STREAM_WRITE_AFTER_END" == e.code) || n.some(e => "ERR_STREAM_DESTROYED" == e.code || "ERR_HTTP2_INVALID_STREAM" == e.code || "ECONNRESET" == e.code) ? a = na.Aborted : n.some(e => "ETIMEDOUT" == e.code || "ENOTFOUND" == e.code || "EAI_AGAIN" == e.code || "ECONNREFUSED" == e.code) && (a = na.Unavailable);
      const t = oa.from(e, a);
      return t !== e && (t.cause = e), t;
    }
    function ca(e) {
      const a = [];
      for (; e instanceof Error && !a.includes(e) && (a.push(e), "cause" in e);) e = e.cause;
      return a;
    }
    function ua(e) {
      const a = {};
      return e instanceof Error && ("code" in e && "string" == typeof e.code && (a.code = e.code), "syscall" in e && "string" == typeof e.syscall && (a.syscall = e.syscall)), a;
    }
    var Ta;
    !function (e) {
      e[e.PROTOCOL_ERROR = 1] = "PROTOCOL_ERROR", e[e.INTERNAL_ERROR = 2] = "INTERNAL_ERROR", e[e.FLOW_CONTROL_ERROR = 3] = "FLOW_CONTROL_ERROR", e[e.SETTINGS_TIMEOUT = 4] = "SETTINGS_TIMEOUT", e[e.STREAM_CLOSED = 5] = "STREAM_CLOSED", e[e.FRAME_SIZE_ERROR = 6] = "FRAME_SIZE_ERROR", e[e.REFUSED_STREAM = 7] = "REFUSED_STREAM", e[e.CANCEL = 8] = "CANCEL", e[e.COMPRESSION_ERROR = 9] = "COMPRESSION_ERROR", e[e.CONNECT_ERROR = 10] = "CONNECT_ERROR", e[e.ENHANCE_YOUR_CALM = 11] = "ENHANCE_YOUR_CALM", e[e.INADEQUATE_SECURITY = 12] = "INADEQUATE_SECURITY", e[e.HTTP_1_1_REQUIRED = 13] = "HTTP_1_1_REQUIRED";
    }(Ta || (Ta = {}));
    const _a = (0, la.promisify)(da.gzip),
      ga = (0, la.promisify)(da.gunzip),
      ka = (0, la.promisify)(da.brotliCompress),
      ha = (0, la.promisify)(da.brotliDecompress),
      fa = {
        name: "gzip",
        compress: e => _a(e, {}),
        decompress: (e, a) => 0 == e.length ? Promise.resolve(new Uint8Array(0)) : Ea(ga(e, {
          maxOutputLength: a
        }), a)
      },
      va = {
        name: "br",
        compress: e => ka(e, {}),
        decompress: (e, a) => 0 == e.length ? Promise.resolve(new Uint8Array(0)) : Ea(ha(e, {
          maxOutputLength: a
        }), a)
      };
    function Ea(e, a) {
      return e.catch(e => {
        const n = ua(e);
        let t = na.Internal,
          s = "decompression failed";
        switch (n.code) {
          case "ERR_BUFFER_TOO_LARGE":
            t = na.ResourceExhausted, s = `message is larger than configured readMaxBytes ${a} after decompression`;
            break;
          case "Z_DATA_ERROR":
          case "ERR_PADDING_2":
            t = na.InvalidArgument;
            break;
          default:
            void 0 !== n.code && n.code.startsWith("ERR__ERROR_FORMAT_") && (t = na.InvalidArgument);
        }
        return Promise.reject(new oa(s, t, void 0, void 0, e));
      });
    }
    const ya = require("http2"),
      Sa = require("http"),
      Ra = require("https");
    function Na(e) {
      const a = new Headers();
      for (const [n, t] of Object.entries(e)) if (!n.startsWith(":") && void 0 !== t) if ("string" == typeof t) a.append(n, t);else if ("number" == typeof t) a.append(n, String(t));else for (const e of t) a.append(n, e);
      return a;
    }
    function Ca(e, a) {
      if (void 0 === e && void 0 === a) return;
      const n = Object.create(null);
      if (void 0 !== a) for (const [e, t] of Object.entries(a)) Array.isArray(t) ? n[e] = t.concat() : void 0 !== t && (n[e] = t);
      if (void 0 !== e) if (Array.isArray(e)) for (const [a, t] of e) Ia(n, a, t);else if ("forEach" in e) "function" == typeof e.forEach && e.forEach((e, a) => {
        Ia(n, a, e);
      });else for (const [a, t] of Object.entries(e)) Ia(n, a, t);
      return n;
    }
    function Ia(e, a, n) {
      const t = e[a = a.toLowerCase()];
      Array.isArray(t) ? t.push(n) : e[a] = void 0 === t ? n : [t.toString(), n];
    }
    function ba(e) {
      if (!e.aborted) return;
      if (void 0 !== e.reason) return e.reason;
      const a = new Error("This operation was aborted");
      return a.name = "AbortError", a;
    }
    class wa {
      state() {
        return "ready" == this.s.t ? void 0 !== this.verifying ? "verifying" : this.s.streamCount() > 0 ? "open" : "idle" : this.s.t;
      }
      error() {
        if ("error" == this.s.t) return this.s.reason;
      }
      constructor(e, a, n) {
        var t, s, o, r;
        this.s = {
          t: "closed"
        }, this.shuttingDown = [], this.authority = new URL(e).origin, this.http2SessionOptions = n, this.options = {
          pingIntervalMs: null !== (t = null == a ? void 0 : a.pingIntervalMs) && void 0 !== t ? t : Number.POSITIVE_INFINITY,
          pingTimeoutMs: null !== (s = null == a ? void 0 : a.pingTimeoutMs) && void 0 !== s ? s : 15e3,
          pingIdleConnection: null !== (o = null == a ? void 0 : a.pingIdleConnection) && void 0 !== o && o,
          idleConnectionTimeoutMs: null !== (r = null == a ? void 0 : a.idleConnectionTimeoutMs) && void 0 !== r ? r : 9e5
        };
      }
      async connect() {
        try {
          return (await this.gotoReady()).streamCount() > 0 ? "open" : "idle";
        } catch (e) {
          return "error";
        }
      }
      async request(e, a, n, t) {
        for (;;) {
          const s = await this.gotoReady();
          try {
            const o = s.conn.request(Object.assign(Object.assign({}, n), {
              ":method": e,
              ":path": a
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
        for (const a of this.shuttingDown) a.responseByteRead(e);
      }
      abort(e) {
        var a, n, t;
        const s = null != e ? e : new oa("connection aborted", na.Canceled);
        null === (n = (a = this.s).abort) || void 0 === n || n.call(a, s);
        for (const e of this.shuttingDown) null === (t = e.abort) || void 0 === t || t.call(e, s);
        this.setState(Aa(s));
      }
      abortCurrent(e) {
        var a, n;
        const t = this.s;
        if ("ready" === t.t && t.isShuttingDown()) return;
        const s = null != e ? e : new oa("connection aborted", na.Canceled);
        null === (n = (a = t).abort) || void 0 === n || n.call(a, s);
      }
      captureSessions() {
        const e = [];
        "function" == typeof this.s.abort && e.push(this.s);
        for (const a of this.shuttingDown) -1 === e.indexOf(a) && e.push(a);
        return e;
      }
      async gotoReady() {
        var e;
        for ("ready" == this.s.t ? this.s.isShuttingDown() || this.s.conn.closed || this.s.conn.destroyed ? this.setState(Oa(this.authority, this.http2SessionOptions)) : this.s.requiresVerify() && (await this.verify(this.s)) : "closed" != this.s.t && "error" != this.s.t || this.setState(Oa(this.authority, this.http2SessionOptions)); "ready" !== this.s.t;) {
          if ("error" === this.s.t) throw this.s.reason;
          if ("unavailable" === this.s.t) throw new oa("expected h2 session, but ALPN protocol failed to negotiate", na.Unavailable, {
            authority: this.authority,
            issuer: null !== (e = this.s.issuer) && void 0 !== e ? e : "unknown"
          });
          "connecting" === this.s.t && (await this.s.conn);
        }
        return this.s;
      }
      setState(e) {
        var a, n;
        if (null === (n = (a = this.s).onExitState) || void 0 === n || n.call(a), "ready" == this.s.t && this.s.isShuttingDown()) {
          const e = this.s;
          this.shuttingDown.push(e), e.onClose = e.onError = () => {
            const a = this.shuttingDown.indexOf(e);
            -1 !== a && this.shuttingDown.splice(a, 1);
          };
        }
        switch (e.t) {
          case "connecting":
            e.conn.then(e => {
              this.setState(function (e, a) {
                var n, t;
                if (function (e) {
                  if (e.connecting) throw new oa("expected open session, but it is connecting", na.Internal);
                  if (e.destroyed) throw new oa("expected open session, but it is destroyed", na.Internal);
                  if (e.closed) throw new oa("expected open session, but it is closed", na.Internal);
                }(e), !0 === e.encrypted && "h2" !== e.alpnProtocol) {
                  var s = e.socket,
                    o = null == s ? void 0 : s.getPeerCertificate,
                    r = "function" == typeof o ? null === (t = null === (n = o.call(s)) || void 0 === n ? void 0 : n.issuer) || void 0 === t ? void 0 : t.CN : void 0;
                  return e.destroyed || e.destroy(), {
                    t: "unavailable",
                    issuer: r
                  };
                }
                e.unref();
                let i,
                  m,
                  d,
                  l = Date.now(),
                  p = 0,
                  c = !1,
                  u = !1,
                  T = !1;
                y();
                const _ = {
                  t: "ready",
                  conn: e,
                  streamCount: () => p,
                  requiresVerify: () => Date.now() - l > a.pingIntervalMs,
                  isShuttingDown: () => c,
                  onClose: void 0,
                  onError: void 0,
                  registerRequest(a) {
                    p++, 1 == p && (e.ref(), g(), E()), a.once("response", () => {
                      l = Date.now(), g();
                    }), a.once("close", () => {
                      p--, 0 == p && (e.unref(), g(), y());
                    });
                  },
                  responseByteRead(a) {
                    a.session === e && (e.closed || e.destroyed || p <= 0 || (l = Date.now(), g()));
                  },
                  verify: () => (e.ref(), new Promise(n => {
                    let t = !1;
                    const s = a => {
                        t || (t = !0, clearTimeout(r), e.off("error", o), e.off("close", o), a && 0 == p && e.unref(), n(a));
                      },
                      o = () => s(!1);
                    e.on("error", o), e.on("close", o);
                    const r = Ma(() => {
                      _.abort(new oa("PING timed out", na.Unavailable)), s(!1);
                    }, a.pingTimeoutMs);
                    f(() => s(!0));
                  })),
                  abort(a) {
                    e.destroyed || (e.once("error", () => {}), e.destroy(a, ya.constants.NGHTTP2_CANCEL));
                  },
                  onExitState() {
                    _.isShuttingDown() || (I(), this.onError = void 0, this.onClose = void 0);
                  }
                };
                function g() {
                  k(), T || e.destroyed || (p > 0 || a.pingIdleConnection) && (i = Ma(h, a.pingIntervalMs));
                }
                function k() {
                  clearTimeout(i), clearTimeout(m);
                }
                function h() {
                  f(g);
                }
                function f(n) {
                  if (clearTimeout(m), !e.destroyed) {
                    m = Ma(() => {
                      e.destroy(new oa("PING timed out", na.Unavailable), ya.constants.NGHTTP2_CANCEL);
                    }, a.pingTimeoutMs);
                    try {
                      v(n);
                    } catch (e) {
                      clearTimeout(m);
                    }
                  }
                }
                function v(n) {
                  e.ping((t, s) => {
                    clearTimeout(m), null === t && (s > a.pingTimeoutMs ? e.destroy(new oa("PING timed out", na.Unavailable), ya.constants.NGHTTP2_CANCEL) : (l = Date.now(), n()));
                  });
                }
                function E() {
                  clearTimeout(d);
                }
                function y() {
                  T || e.destroyed || (d = Ma(S, a.idleConnectionTimeoutMs));
                }
                function S() {
                  e.close(), N();
                }
                function R(n, t, s) {
                  c = !0;
                  const o = Buffer.from("too_many_pings", "ascii");
                  if (n === ya.constants.NGHTTP2_ENHANCE_YOUR_CALM && null != s && s.equals(o) && (a.pingIntervalMs = 2 * a.pingIntervalMs, u = !0), n === ya.constants.NGHTTP2_NO_ERROR) {
                    const a = parseInt(process.versions.node.split(".")[0], 10);
                    0 == p && a >= 18 && e.destroy(new oa("received GOAWAY without any open streams", na.Canceled), ya.constants.NGHTTP2_NO_ERROR);
                  }
                }
                function N() {
                  var e;
                  I(), null === (e = _.onClose) || void 0 === e || e.call(_);
                }
                function C(e) {
                  var a, n;
                  if (I(), u) {
                    const e = new oa(`http/2 connection closed with error code ENHANCE_YOUR_CALM (0x${ya.constants.NGHTTP2_ENHANCE_YOUR_CALM.toString(16)}), too_many_pings, doubled the interval`, na.ResourceExhausted);
                    null === (a = _.onError) || void 0 === a || a.call(_, e);
                  } else null === (n = _.onError) || void 0 === n || n.call(_, pa(e));
                }
                function I() {
                  T = !0, k(), E(), e.off("error", C), e.off("close", N), e.off("goaway", R);
                }
                return e.on("error", C), e.on("close", N), e.on("goaway", R), _;
              }(e, this.options));
            }, e => {
              this.setState(Aa(e));
            });
            break;
          case "ready":
            e.onClose = () => this.setState({
              t: "closed"
            }), e.onError = e => this.setState(Aa(e));
        }
        this.s = e;
      }
      verify(e) {
        return void 0 !== this.verifying || (this.verifying = e.verify().then(e => {
          e || this.setState(Oa(this.authority, this.http2SessionOptions));
        }, e => {
          this.setState(Aa(e));
        }).finally(() => {
          this.verifying = void 0;
        })), this.verifying;
      }
    }
    function Aa(e) {
      return e instanceof oa && oa.from(e).code == na.Canceled ? {
        t: "closed"
      } : function (e) {
        return {
          t: "error",
          reason: e
        };
      }(e);
    }
    function Oa(e, a) {
      let n, t;
      const s = new Promise((e, a) => {
          n = e, t = a;
        }),
        o = ya.connect(e, a);
      function r() {
        null == n || n(o), m();
      }
      function i(e) {
        null == t || t(pa(e)), m();
      }
      function m() {
        o.off("connect", r), o.off("error", i);
      }
      return o.on("connect", r), o.on("error", i), {
        t: "connecting",
        conn: s,
        abort(e) {
          o.destroyed || o.destroy(void 0, ya.constants.NGHTTP2_CANCEL), null == t || t(e);
        },
        onExitState() {
          m();
        }
      };
    }
    function Ma(e, a) {
      if (!(a > 2147483647)) return setTimeout(e, a).unref();
    }
    function Pa(e) {
      var a, n;
      if ("1.1" == e.httpVersion) return n = e.nodeOptions, async function (e) {
        const a = xa(e.signal);
        return new Promise((t, s) => {
          a.catch(e => {
            s(e);
          }), function (e, a, n, t) {
            let s;
            s = new URL(a).protocol.startsWith("https") ? Ra.request(a, n) : Sa.request(a, n), e.catch(e => s.destroy(pa(e))), s.flushHeaders(), s.on("error", e.reject), s.on("socket", (function (e) {
              function a() {
                e.off("connect", a), t(s);
              }
              "open" === e.readyState ? t(s) : e.on("connect", a);
            }));
          }(a, e.url, Object.assign(Object.assign({}, n), {
            headers: Ca(e.header, null == n ? void 0 : n.headers),
            method: e.method
          }), n => {
            La(e, n, a), n.on("response", e => {
              var n;
              e.on("error", a.reject), a.catch(a => e.destroy(pa(a)));
              const s = new Headers();
              t({
                status: null !== (n = e.statusCode) && void 0 !== n ? n : 0,
                header: Na(e.headers),
                body: Da(a, e, s),
                trailer: s
              });
            });
          });
        });
      };
      return function (e) {
        return function (a) {
          const n = xa(a.signal),
            t = e(a.url);
          return new Promise((e, s) => {
            n.catch(e => {
              s(e);
            }), function (e, a, n, t, s, o, r) {
              const i = new URL(n);
              if (i.origin !== a.authority) {
                const n = `cannot make a request to ${i.origin}: the http2 session is connected to ${a.authority}`;
                return void e.reject(new oa(n, na.Internal));
              }
              a.request(t, i.pathname + i.search, s, {}).then(a => {
                e.catch(e => {
                  if (a.closed) return;
                  const n = e instanceof oa && e.code == na.Canceled ? Ta.CANCEL : Ta.INTERNAL_ERROR;
                  return new Promise(e => a.close(n, e));
                }), a.on("error", (function (n) {
                  a.writableEnded && ca(n).map(ua).some(e => "ERR_STREAM_WRITE_AFTER_END" == e.code) || e.reject(n);
                })), a.on("close", (function () {
                  const n = function (e) {
                    switch (e) {
                      case Ta.PROTOCOL_ERROR:
                      case Ta.INTERNAL_ERROR:
                      case Ta.FLOW_CONTROL_ERROR:
                      case Ta.SETTINGS_TIMEOUT:
                      case Ta.FRAME_SIZE_ERROR:
                      case Ta.COMPRESSION_ERROR:
                      case Ta.CONNECT_ERROR:
                        return new oa(`http/2 stream closed with error code ${Ta[e]} (0x${e.toString(16)})`, na.Internal);
                      case Ta.REFUSED_STREAM:
                        return new oa(`http/2 stream closed with error code ${Ta[e]} (0x${e.toString(16)})`, na.Unavailable);
                      case Ta.CANCEL:
                        return new oa(`http/2 stream closed with error code ${Ta[e]} (0x${e.toString(16)})`, na.Canceled);
                      case Ta.ENHANCE_YOUR_CALM:
                        return new oa(`http/2 stream closed with error code ${Ta[e]} (0x${e.toString(16)})`, na.ResourceExhausted);
                      case Ta.INADEQUATE_SECURITY:
                      case Ta.HTTP_1_1_REQUIRED:
                        return new oa(`http/2 stream closed with error code ${Ta[e]} (0x${e.toString(16)})`, na.PermissionDenied);
                      case Ta.STREAM_CLOSED:
                    }
                  }(a.rstCode);
                  n && e.reject(n);
                })), r(a);
              }, a => {
                e.reject(a);
              });
            }(n, t, a.url, a.method, Ca(a.header), 0, s => {
              La(a, s, n), s.on("response", a => {
                var o;
                const r = {
                  status: null !== (o = a[":status"]) && void 0 !== o ? o : 0,
                  header: Na(a),
                  body: Fa(n, s, t),
                  trailer: Ua(s)
                };
                e(r);
              });
            });
          });
        };
      }(null !== (a = e.sessionProvider) && void 0 !== a ? a : e => new wa(e));
    }
    function Da(e, a, n) {
      const t = a[Symbol.asyncIterator]();
      return {
        [Symbol.asyncIterator]: () => ({
          async next() {
            let s;
            try {
              s = await t.next();
            } catch (a) {
              throw e.isRejected() && (await e), a;
            }
            return !0 === s.done && (Na(a.trailers).forEach((e, a) => {
              n.set(a, e);
            }), e.resolve(), await e), s;
          },
          throw(a) {
            throw e.reject(a), a;
          }
        })
      };
    }
    function Ua(e) {
      const a = new Headers();
      return e.on("trailers", e => {
        Na(e).forEach((e, n) => {
          a.set(n, e);
        });
      }), a;
    }
    function Fa(e, a, n) {
      const t = a[Symbol.asyncIterator]();
      return {
        [Symbol.asyncIterator]: () => ({
          async next() {
            let s;
            try {
              s = await t.next();
            } catch (a) {
              throw e.isRejected() && (await e), a;
            }
            return !0 === s.done && (e.resolve(), await e), null == n || n.notifyResponseByteRead(a), s;
          },
          throw(a) {
            throw e.reject(a), a;
          }
        })
      };
    }
    async function La(e, a, n) {
      if (void 0 === e.body) return void (await new Promise(e => a.end(e)));
      const t = e.body[Symbol.asyncIterator]();
      return new Promise(e => {
        !function s() {
          if (n.isRejected()) return;
          t.next().then(o => {
            !0 !== o.done ? a.write(o.value, "binary", (function (e) {
              null != e ? (void 0 !== t.throw && t.throw(pa(e)).catch(() => {}), a.writableEnded && ca(e).map(ua).some(e => "ERR_STREAM_WRITE_AFTER_END" == e.code) || n.reject(e)) : s();
            })) : a.end(e);
          }, e => {
            n.reject(e);
          });
        }();
      });
    }
    function xa(e) {
      let a,
        n,
        t = !1,
        s = !1;
      const o = new Promise((e, t) => {
          a = e, n = t;
        }),
        r = {
          resolve() {
            t || s || (t = !0, null == a || a());
          },
          isResolved: () => t,
          reject(e) {
            t || s || (s = !0, null == n || n(pa(e)));
          },
          isRejected: () => s,
          async race(e) {
            const a = await Promise.race([e, o]);
            if (void 0 === a && t) throw new oa("sentinel completed early", na.Internal);
            return a;
          }
        },
        i = Object.assign(o, r);
      function m() {
        r.reject(ba(this));
      }
      return e && (e.aborted ? r.reject(ba(e)) : e.addEventListener("abort", m), o.finally(() => e.removeEventListener("abort", m)).catch(() => {})), i;
    }
    function Ga(e) {
      var a, n, t, s;
      let o;
      if ("2" == e.httpVersion) {
        let a;
        a = e.sessionManager ? e.sessionManager : new wa(e.baseUrl, {
          pingIntervalMs: e.pingIntervalMs,
          pingIdleConnection: e.pingIdleConnection,
          pingTimeoutMs: e.pingTimeoutMs,
          idleConnectionTimeoutMs: e.idleConnectionTimeoutMs
        }, e.nodeOptions), o = Pa({
          httpVersion: "2",
          sessionProvider: () => a
        });
      } else o = Pa({
        httpVersion: "1.1",
        nodeOptions: e.nodeOptions
      });
      return Object.assign(Object.assign(Object.assign({}, e), {
        httpClient: o,
        useBinaryFormat: null === (a = e.useBinaryFormat) || void 0 === a || a,
        interceptors: null !== (n = e.interceptors) && void 0 !== n ? n : [],
        sendCompression: null !== (t = e.sendCompression) && void 0 !== t ? t : null,
        acceptCompression: null !== (s = e.acceptCompression) && void 0 !== s ? s : [fa, va]
      }), function (e, a, n) {
        if (null != a || (a = ia), null != e || (e = ra), null != n || (n = 1024), a < 1 || a > ia) throw new oa(`writeMaxBytes ${a} must be >= 1 and <= 4294967295`, na.Internal);
        if (e < 1 || e > ra) throw new oa(`readMaxBytes ${e} must be >= 1 and <= 4294967295`, na.Internal);
        return {
          readMaxBytes: e,
          writeMaxBytes: a,
          compressMinBytes: n
        };
      }(e.readMaxBytes, e.writeMaxBytes, e.compressMinBytes));
    }
    var Ba = n(9507);
    const qa = "Content-Type",
      Va = "Content-Length",
      Wa = "Content-Encoding",
      Ha = "Connect-Content-Encoding",
      $a = "Accept-Encoding",
      Ka = "Connect-Protocol-Version",
      ja = /^application\/(connect\+)?(?:(json)(?:; ?charset=utf-?8)?|(proto))$|^text\/event-stream$/i;
    function Ya(e, a, n, t, s, o, r) {
      const i = function (e, a, n, t, s) {
        const o = new Headers(null != t ? t : {});
        return void 0 !== n && o.set("Connect-Timeout-Ms", `${n}`), o.set(qa, e == Ba.MethodKind.Unary ? a ? "application/proto" : "application/json" : a ? "application/connect+proto" : "application/connect+json"), o.set(Ka, "1"), s && o.set("User-Agent", "connect-es/1.6.1"), o;
      }(e, a, n, t, r);
      if (null != o) {
        const a = e == Ba.MethodKind.Unary ? Wa : Ha;
        i.set(a, o.name);
      }
      if (s.length > 0) {
        const a = e == Ba.MethodKind.Unary ? $a : "Connect-Accept-Encoding";
        i.set(a, s.map(e => e.name).join(","));
      }
      return i;
    }
    function Ja(e, a, n, t) {
      const s = t.get(qa),
        o = function (e) {
          if ("text/event-stream" === e) return {
            stream: !0,
            binary: !0
          };
          const a = null == e ? void 0 : e.match(ja);
          if (!a) return;
          return {
            stream: !!a[1],
            binary: !!a[3]
          };
        }(s);
      if (200 !== n) {
        const a = new oa(`HTTP ${n}`, function (e) {
          switch (e) {
            case 400:
              return na.Internal;
            case 401:
              return na.Unauthenticated;
            case 403:
              return na.PermissionDenied;
            case 404:
              return na.Unimplemented;
            case 429:
            case 502:
            case 503:
            case 504:
              return na.Unavailable;
            default:
              return na.Unknown;
          }
        }(n), t);
        if (e == Ba.MethodKind.Unary && o && !o.binary) return {
          isUnaryError: !0,
          unaryError: a
        };
        throw a;
      }
      const r = a,
        i = e !== Ba.MethodKind.Unary;
      if ((null == o ? void 0 : o.binary) !== r || o.stream !== i) throw new oa(`unsupported content type ${s}`, void 0 === o ? na.Unknown : na.Internal, t);
      return {
        isUnaryError: !1
      };
    }
    function za(e, a, n, t, s) {
      let o;
      const r = s.get(e == Ba.MethodKind.Unary ? Wa : Ha);
      if (null != r && "identity" !== r.toLowerCase() && (o = a.find(e => e.name === r), !o)) throw new oa(`unsupported response encoding "${r}"`, na.Internal, s);
      return Object.assign({
        compression: o
      }, Ja(e, n, t, s));
    }
    var Xa = function (e, a) {
      var n = {};
      for (var t in e) Object.prototype.hasOwnProperty.call(e, t) && a.indexOf(t) < 0 && (n[t] = e[t]);
      if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
        var s = 0;
        for (t = Object.getOwnPropertySymbols(e); s < t.length; s++) a.indexOf(t[s]) < 0 && Object.prototype.propertyIsEnumerable.call(e, t[s]) && (n[t[s]] = e[t[s]]);
      }
      return n;
    };
    function Qa(e, a, n) {
      var t;
      if (a && new Headers(a).forEach((e, a) => n.metadata.append(a, e)), "object" != typeof e || null == e || Array.isArray(e)) throw n;
      let s = n.code;
      "code" in e && "string" == typeof e.code && (s = null !== (t = function (e) {
        if (!sa) {
          sa = {};
          for (const e of Object.values(na)) "string" != typeof e && (sa[ta(e)] = e);
        }
        return sa[e];
      }(e.code)) && void 0 !== t ? t : s);
      const o = e.message;
      if (null != o && "string" != typeof o) throw n;
      const r = new oa(null != o ? o : "", s, a);
      if ("details" in e && Array.isArray(e.details)) for (const a of e.details) {
        if (null === a || "object" != typeof a || Array.isArray(a) || "string" != typeof a.type || "string" != typeof a.value) throw n;
        try {
          r.details.push({
            type: a.type,
            value: Ba.protoBase64.dec(a.value),
            debug: a.debug
          });
        } catch (e) {
          throw n;
        }
      }
      return r;
    }
    function Za(e, a) {
      const n = {
        code: ta(e.code)
      };
      return e.rawMessage.length > 0 && (n.message = e.rawMessage), e.details.length > 0 && (n.details = e.details.map(e => {
        if ("getType" in e) {
          const n = {
            type: e.getType().typeName,
            value: e.toBinary()
          };
          try {
            n.debug = e.toJson(a);
          } catch (e) {}
          return n;
        }
        return e;
      }).map(e => {
        var {
            value: a
          } = e,
          n = Xa(e, ["value"]);
        return Object.assign(Object.assign({}, n), {
          value: Ba.protoBase64.enc(a).replace(/=+$/, "")
        });
      })), n;
    }
    function en(...e) {
      const a = new Headers();
      for (const n of e) n.forEach((e, n) => {
        a.append(n, e);
      });
      return a;
    }
    function an(e) {
      const a = new TextEncoder();
      return {
        serialize(n) {
          try {
            const t = function (e, a, n) {
                const t = {};
                void 0 !== a && (t.error = Za(a, n), e = en(e, a.metadata));
                let s = !1;
                const o = {};
                return e.forEach((e, a) => {
                  s = !0, o[a] = [e];
                }), s && (t.metadata = o), t;
              }(n.metadata, n.error, e),
              s = JSON.stringify(t);
            return a.encode(s);
          } catch (e) {
            const a = e instanceof Error ? e.message : String(e);
            throw new oa(`failed to serialize EndStreamResponse: ${a}`, na.Internal);
          }
        },
        parse(e) {
          try {
            return function (e) {
              const a = new oa("invalid end stream", na.Unknown);
              let n;
              try {
                n = JSON.parse("string" == typeof e ? e : new TextDecoder().decode(e));
              } catch (e) {
                throw a;
              }
              if ("object" != typeof n || null == n || Array.isArray(n)) throw a;
              const t = new Headers();
              if ("metadata" in n) {
                if ("object" != typeof n.metadata || null == n.metadata || Array.isArray(n.metadata)) throw a;
                for (const [e, s] of Object.entries(n.metadata)) {
                  if (!Array.isArray(s) || s.some(e => "string" != typeof e)) throw a;
                  for (const a of s) t.append(e, a);
                }
              }
              return {
                metadata: t,
                error: "error" in n && null != n.error ? Qa(n.error, t, a) : void 0
              };
            }(e);
          } catch (e) {
            const a = e instanceof Error ? e.message : String(e);
            throw new oa(`failed to parse EndStreamResponse: ${a}`, na.InvalidArgument);
          }
        }
      };
    }
    const nn = "application/";
    function tn(e, a, n) {
      let t = "?connect=v1";
      const s = e.header.get(qa);
      0 === (null == s ? void 0 : s.indexOf(nn)) && (t += "&encoding=" + encodeURIComponent(s.slice(12)));
      const o = e.header.get(Wa);
      null !== o && "identity" !== o && (t += "&compression=" + encodeURIComponent(o), n = !0), n && (t += "&base64=1"), t += "&message=" + function (e, a) {
        return a ? Ba.protoBase64.enc(e).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "") : encodeURIComponent(new TextDecoder().decode(e));
      }(a, n);
      const r = e.url + t,
        i = new Headers(e.header);
      return [Ka, qa, Va, Wa, $a].forEach(e => i.delete(e)), Object.assign(Object.assign({}, e), {
        init: Object.assign(Object.assign({}, e.init), {
          method: "GET"
        }),
        url: r,
        header: i
      });
    }
    function sn(e) {
      return new on(e);
    }
    class on {
      constructor(e) {
        this.readMaxBytes = e, this.header = new Uint8Array(5), this.headerView = new DataView(this.header.buffer), this.buf = [];
      }
      get byteLength() {
        return this.buf.reduce((e, a) => e + a.byteLength, 0);
      }
      decode(e) {
        this.buf.push(e);
        const a = [];
        for (;;) {
          let e = this.pop();
          if (!e) break;
          a.push(e);
        }
        return a;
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
          a = this.headerView.getUint32(1);
        return ma(this.readMaxBytes, a, !0), {
          flags: e,
          data: new Uint8Array(a)
        };
      }
      cons(e) {
        const a = e.byteLength;
        if (this.byteLength < a) return !1;
        let n = 0;
        for (; n < a;) {
          const t = this.buf.shift();
          t.byteLength > a - n ? (e.set(t.subarray(0, a - n), n), this.buf.unshift(t.subarray(a - n)), n += a - n) : (e.set(t, n), n += t.byteLength);
        }
        return !0;
      }
    }
    async function rn(e, a, n) {
      let {
        flags: t,
        data: s
      } = e;
      if (!(1 & ~t)) throw new oa("invalid envelope, already compressed", na.Internal);
      return a && s.byteLength >= n && (s = await a.compress(s), t |= 1), {
        data: s,
        flags: t
      };
    }
    async function mn(e, a, n) {
      let {
        flags: t,
        data: s
      } = e;
      if (!(1 & ~t)) {
        if (!a) throw new oa("received compressed envelope, but do not know how to decompress", na.Internal);
        s = await a.decompress(s, n), t ^= 1;
      }
      return {
        data: s,
        flags: t
      };
    }
    function dn(e, a) {
      const n = new Uint8Array(a.length + 5);
      n.set(a, 5);
      const t = new DataView(n.buffer, n.byteOffset, n.byteLength);
      return t.setUint8(0, e), t.setUint32(1, a.length), n;
    }
    var ln = function (e) {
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
      pn = function (e) {
        return this instanceof pn ? (this.v = e, this) : new pn(e);
      },
      cn = function (e, a, n) {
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
            (n = s[e](a)).value instanceof pn ? Promise.resolve(n.value.v).then(m, d) : l(o[0][2], n);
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
      },
      un = function (e) {
        var a, n;
        return a = {}, t("next"), t("throw", (function (e) {
          throw e;
        })), t("return"), a[Symbol.iterator] = function () {
          return this;
        }, a;
        function t(t, s) {
          a[t] = e[t] ? function (a) {
            return (n = !n) ? {
              value: pn(e[t](a)),
              done: !1
            } : s ? s(a) : a;
          } : s;
        }
      };