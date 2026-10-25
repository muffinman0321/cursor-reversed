97418(e, t, r) {
      "use strict";

      r.d(t, {
        gE: () => E,
        JY: () => g,
        wQ: () => te,
        Aw: () => X
      });
      var n,
        s = r(3120),
        o = r(43106),
        i = r(39023),
        a = r(98106),
        c = r(16090);
      function l(e) {
        let t = a.C.Internal;
        const r = u(e).map(d);
        r.some(e => "ERR_STREAM_WRITE_AFTER_END" == e.code) || r.some(e => "ERR_STREAM_DESTROYED" == e.code || "ERR_HTTP2_INVALID_STREAM" == e.code || "ECONNRESET" == e.code) ? t = a.C.Aborted : r.some(e => "ETIMEDOUT" == e.code || "ENOTFOUND" == e.code || "EAI_AGAIN" == e.code || "ECONNREFUSED" == e.code) && (t = a.C.Unavailable);
        const n = c.T.from(e, t);
        return n !== e && (n.cause = e), n;
      }
      function u(e) {
        const t = [];
        for (; e instanceof Error && !t.includes(e) && (t.push(e), "cause" in e);) e = e.cause;
        return t;
      }
      function d(e) {
        const t = {};
        return e instanceof Error && ("code" in e && "string" == typeof e.code && (t.code = e.code), "syscall" in e && "string" == typeof e.syscall && (t.syscall = e.syscall)), t;
      }
      !function (e) {
        e[e.PROTOCOL_ERROR = 1] = "PROTOCOL_ERROR", e[e.INTERNAL_ERROR = 2] = "INTERNAL_ERROR", e[e.FLOW_CONTROL_ERROR = 3] = "FLOW_CONTROL_ERROR", e[e.SETTINGS_TIMEOUT = 4] = "SETTINGS_TIMEOUT", e[e.STREAM_CLOSED = 5] = "STREAM_CLOSED", e[e.FRAME_SIZE_ERROR = 6] = "FRAME_SIZE_ERROR", e[e.REFUSED_STREAM = 7] = "REFUSED_STREAM", e[e.CANCEL = 8] = "CANCEL", e[e.COMPRESSION_ERROR = 9] = "COMPRESSION_ERROR", e[e.CONNECT_ERROR = 10] = "CONNECT_ERROR", e[e.ENHANCE_YOUR_CALM = 11] = "ENHANCE_YOUR_CALM", e[e.INADEQUATE_SECURITY = 12] = "INADEQUATE_SECURITY", e[e.HTTP_1_1_REQUIRED = 13] = "HTTP_1_1_REQUIRED";
      }(n || (n = {}));
      const p = (0, i.promisify)(o.gzip),
        m = (0, i.promisify)(o.gunzip),
        h = (0, i.promisify)(o.brotliCompress),
        f = (0, i.promisify)(o.brotliDecompress),
        g = {
          name: "gzip",
          compress: e => p(e, {}),
          decompress: (e, t) => 0 == e.length ? Promise.resolve(new Uint8Array(0)) : w(m(e, {
            maxOutputLength: t
          }), t)
        },
        y = {
          name: "br",
          compress: e => h(e, {}),
          decompress: (e, t) => 0 == e.length ? Promise.resolve(new Uint8Array(0)) : w(f(e, {
            maxOutputLength: t
          }), t)
        };
      function w(e, t) {
        return e.catch(e => {
          const r = d(e);
          let n = a.C.Internal,
            s = "decompression failed";
          switch (r.code) {
            case "ERR_BUFFER_TOO_LARGE":
              n = a.C.ResourceExhausted, s = `message is larger than configured readMaxBytes ${t} after decompression`;
              break;
            case "Z_DATA_ERROR":
            case "ERR_PADDING_2":
              n = a.C.InvalidArgument;
              break;
            default:
              void 0 !== r.code && r.code.startsWith("ERR__ERROR_FORMAT_") && (n = a.C.InvalidArgument);
          }
          return Promise.reject(new c.T(s, n, void 0, void 0, e));
        });
      }
      const v = require("http2");
      var _ = r(58611),
        b = r(65692);
      function S(e) {
        const t = new Headers();
        for (const [r, n] of Object.entries(e)) if (!r.startsWith(":") && void 0 !== n) if ("string" == typeof n) t.append(r, n);else if ("number" == typeof n) t.append(r, String(n));else for (const e of n) t.append(r, e);
        return t;
      }
      function k(e, t) {
        if (void 0 === e && void 0 === t) return;
        const r = Object.create(null);
        if (void 0 !== t) for (const [e, n] of Object.entries(t)) Array.isArray(n) ? r[e] = n.concat() : void 0 !== n && (r[e] = n);
        if (void 0 !== e) if (Array.isArray(e)) for (const [t, n] of e) I(r, t, n);else if ("forEach" in e) "function" == typeof e.forEach && e.forEach((e, t) => {
          I(r, t, e);
        });else for (const [t, n] of Object.entries(e)) I(r, t, n);
        return r;
      }
      function I(e, t, r) {
        const n = e[t = t.toLowerCase()];
        Array.isArray(n) ? n.push(r) : e[t] = void 0 === n ? r : [n.toString(), r];
      }
      var x = r(4481);
      class E {
        state() {
          return "ready" == this.s.t ? void 0 !== this.verifying ? "verifying" : this.s.streamCount() > 0 ? "open" : "idle" : this.s.t;
        }
        error() {
          if ("error" == this.s.t) return this.s.reason;
        }
        constructor(e, t, r) {
          var n, s, o, i;
          this.s = {
            t: "closed"
          }, this.shuttingDown = [], this.authority = new URL(e).origin, this.http2SessionOptions = r, this.options = {
            pingIntervalMs: null !== (n = null == t ? void 0 : t.pingIntervalMs) && void 0 !== n ? n : Number.POSITIVE_INFINITY,
            pingTimeoutMs: null !== (s = null == t ? void 0 : t.pingTimeoutMs) && void 0 !== s ? s : 15e3,
            pingIdleConnection: null !== (o = null == t ? void 0 : t.pingIdleConnection) && void 0 !== o && o,
            idleConnectionTimeoutMs: null !== (i = null == t ? void 0 : t.idleConnectionTimeoutMs) && void 0 !== i ? i : 9e5
          };
        }
        async connect() {
          try {
            return (await this.gotoReady()).streamCount() > 0 ? "open" : "idle";
          } catch (e) {
            return "error";
          }
        }
        async request(e, t, r, n) {
          for (;;) {
            const s = await this.gotoReady();
            try {
              const o = s.conn.request(Object.assign(Object.assign({}, r), {
                ":method": e,
                ":path": t
              }), n);
              return s.registerRequest(o), o;
            } catch (e) {
              if (s.conn.closed || s.conn.destroyed) continue;
              throw e;
            }
          }
        }
        notifyResponseByteRead(e) {
          "ready" == this.s.t && this.s.responseByteRead(e);
          for (const t of this.shuttingDown) t.responseByteRead(e);
        }
        abort(e) {
          var t, r, n;
          const s = null != e ? e : new c.T("connection aborted", a.C.Canceled);
          null === (r = (t = this.s).abort) || void 0 === r || r.call(t, s);
          for (const e of this.shuttingDown) null === (n = e.abort) || void 0 === n || n.call(e, s);
          this.setState(C(s));
        }
        abortCurrent(e) {
          var t, r;
          const n = this.s;
          if ("ready" === n.t && n.isShuttingDown()) return;
          const s = null != e ? e : new c.T("connection aborted", a.C.Canceled);
          null === (r = (t = n).abort) || void 0 === r || r.call(t, s);
        }
        captureSessions() {
          const e = [];
          "function" == typeof this.s.abort && e.push(this.s);
          for (const t of this.shuttingDown) -1 === e.indexOf(t) && e.push(t);
          return e;
        }
        async gotoReady() {
          var e;
          for ("ready" == this.s.t ? this.s.isShuttingDown() || this.s.conn.closed || this.s.conn.destroyed ? this.setState(T(this.authority, this.http2SessionOptions)) : this.s.requiresVerify() && (await this.verify(this.s)) : "closed" != this.s.t && "error" != this.s.t || this.setState(T(this.authority, this.http2SessionOptions)); "ready" !== this.s.t;) {
            if ("error" === this.s.t) throw this.s.reason;
            if ("unavailable" === this.s.t) throw new c.T("expected h2 session, but ALPN protocol failed to negotiate", a.C.Unavailable, {
              authority: this.authority,
              issuer: null !== (e = this.s.issuer) && void 0 !== e ? e : "unknown"
            });
            "connecting" === this.s.t && (await this.s.conn);
          }
          return this.s;
        }
        setState(e) {
          var t, r;
          if (null === (r = (t = this.s).onExitState) || void 0 === r || r.call(t), "ready" == this.s.t && this.s.isShuttingDown()) {
            const e = this.s;
            this.shuttingDown.push(e), e.onClose = e.onError = () => {
              const t = this.shuttingDown.indexOf(e);
              -1 !== t && this.shuttingDown.splice(t, 1);
            };
          }
          switch (e.t) {
            case "connecting":
              e.conn.then(e => {
                this.setState(function (e, t) {
                  var r, n;
                  if (function (e) {
                    if (e.connecting) throw new c.T("expected open session, but it is connecting", a.C.Internal);
                    if (e.destroyed) throw new c.T("expected open session, but it is destroyed", a.C.Internal);
                    if (e.closed) throw new c.T("expected open session, but it is closed", a.C.Internal);
                  }(e), !0 === e.encrypted && "h2" !== e.alpnProtocol) {
                    var s = e.socket,
                      o = null == s ? void 0 : s.getPeerCertificate,
                      i = "function" == typeof o ? null === (n = null === (r = o.call(s)) || void 0 === r ? void 0 : r.issuer) || void 0 === n ? void 0 : n.CN : void 0;
                    return e.destroyed || e.destroy(), {
                      t: "unavailable",
                      issuer: i
                    };
                  }
                  e.unref();
                  let u,
                    d,
                    p,
                    m = Date.now(),
                    h = 0,
                    f = !1,
                    g = !1,
                    y = !1;
                  E();
                  const w = {
                    t: "ready",
                    conn: e,
                    streamCount: () => h,
                    requiresVerify: () => Date.now() - m > t.pingIntervalMs,
                    isShuttingDown: () => f,
                    onClose: void 0,
                    onError: void 0,
                    registerRequest(t) {
                      h++, 1 == h && (e.ref(), _(), x()), t.once("response", () => {
                        m = Date.now(), _();
                      }), t.once("close", () => {
                        h--, 0 == h && (e.unref(), _(), E());
                      });
                    },
                    responseByteRead(t) {
                      t.session === e && (e.closed || e.destroyed || h <= 0 || (m = Date.now(), _()));
                    },
                    verify: () => (e.ref(), new Promise(r => {
                      let n = !1;
                      const s = t => {
                          n || (n = !0, clearTimeout(i), e.off("error", o), e.off("close", o), t && 0 == h && e.unref(), r(t));
                        },
                        o = () => s(!1);
                      e.on("error", o), e.on("close", o);
                      const i = P(() => {
                        w.abort(new c.T("PING timed out", a.C.Unavailable)), s(!1);
                      }, t.pingTimeoutMs);
                      k(() => s(!0));
                    })),
                    abort(t) {
                      e.destroyed || (e.once("error", () => {}), e.destroy(t, v.constants.NGHTTP2_CANCEL));
                    },
                    onExitState() {
                      w.isShuttingDown() || (R(), this.onError = void 0, this.onClose = void 0);
                    }
                  };
                  function _() {
                    b(), y || e.destroyed || (h > 0 || t.pingIdleConnection) && (u = P(S, t.pingIntervalMs));
                  }
                  function b() {
                    clearTimeout(u), clearTimeout(d);
                  }
                  function S() {
                    k(_);
                  }
                  function k(r) {
                    if (clearTimeout(d), !e.destroyed) {
                      d = P(() => {
                        e.destroy(new c.T("PING timed out", a.C.Unavailable), v.constants.NGHTTP2_CANCEL);
                      }, t.pingTimeoutMs);
                      try {
                        I(r);
                      } catch (e) {
                        clearTimeout(d);
                      }
                    }
                  }
                  function I(r) {
                    e.ping((n, s) => {
                      clearTimeout(d), null === n && (s > t.pingTimeoutMs ? e.destroy(new c.T("PING timed out", a.C.Unavailable), v.constants.NGHTTP2_CANCEL) : (m = Date.now(), r()));
                    });
                  }
                  function x() {
                    clearTimeout(p);
                  }
                  function E() {
                    y || e.destroyed || (p = P(C, t.idleConnectionTimeoutMs));
                  }
                  function C() {
                    e.close(), A();
                  }
                  function T(r, n, s) {
                    f = !0;
                    const o = Buffer.from("too_many_pings", "ascii");
                    if (r === v.constants.NGHTTP2_ENHANCE_YOUR_CALM && null != s && s.equals(o) && (t.pingIntervalMs = 2 * t.pingIntervalMs, g = !0), r === v.constants.NGHTTP2_NO_ERROR) {
                      const t = parseInt(process.versions.node.split(".")[0], 10);
                      0 == h && t >= 18 && e.destroy(new c.T("received GOAWAY without any open streams", a.C.Canceled), v.constants.NGHTTP2_NO_ERROR);
                    }
                  }
                  function A() {
                    var e;
                    R(), null === (e = w.onClose) || void 0 === e || e.call(w);
                  }
                  function J(e) {
                    var t, r;
                    if (R(), g) {
                      const e = new c.T(`http/2 connection closed with error code ENHANCE_YOUR_CALM (0x${v.constants.NGHTTP2_ENHANCE_YOUR_CALM.toString(16)}), too_many_pings, doubled the interval`, a.C.ResourceExhausted);
                      null === (t = w.onError) || void 0 === t || t.call(w, e);
                    } else null === (r = w.onError) || void 0 === r || r.call(w, l(e));
                  }
                  function R() {
                    y = !0, b(), x(), e.off("error", J), e.off("close", A), e.off("goaway", T);
                  }
                  return e.on("error", J), e.on("close", A), e.on("goaway", T), w;
                }(e, this.options));
              }, e => {
                this.setState(C(e));
              });
              break;
            case "ready":
              e.onClose = () => this.setState({
                t: "closed"
              }), e.onError = e => this.setState(C(e));
          }
          this.s = e;
        }
        verify(e) {
          return void 0 !== this.verifying || (this.verifying = e.verify().then(e => {
            e || this.setState(T(this.authority, this.http2SessionOptions));
          }, e => {
            this.setState(C(e));
          }).finally(() => {
            this.verifying = void 0;
          })), this.verifying;
        }
      }
      function C(e) {
        return e instanceof c.T && c.T.from(e).code == a.C.Canceled ? {
          t: "closed"
        } : function (e) {
          return {
            t: "error",
            reason: e
          };
        }(e);
      }
      function T(e, t) {
        let r, n;
        const s = new Promise((e, t) => {
            r = e, n = t;
          }),
          o = v.connect(e, t);
        function i() {
          null == r || r(o), c();
        }
        function a(e) {
          null == n || n(l(e)), c();
        }
        function c() {
          o.off("connect", i), o.off("error", a);
        }
        return o.on("connect", i), o.on("error", a), {
          t: "connecting",
          conn: s,
          abort(e) {
            o.destroyed || o.destroy(void 0, v.constants.NGHTTP2_CANCEL), null == n || n(e);
          },
          onExitState() {
            c();
          }
        };
      }
      function P(e, t) {
        if (!(t > 2147483647)) return setTimeout(e, t).unref();
      }
      function A(e) {
        var t, r;
        if ("1.1" == e.httpVersion) return r = e.nodeOptions, async function (e) {
          const t = q(e.signal);
          return new Promise((n, s) => {
            t.catch(e => {
              s(e);
            }), function (e, t, r, n) {
              let s;
              s = new URL(t).protocol.startsWith("https") ? b.request(t, r) : _.request(t, r), e.catch(e => s.destroy(l(e))), s.flushHeaders(), s.on("error", e.reject), s.on("socket", (function (e) {
                function t() {
                  e.off("connect", t), n(s);
                }
                "open" === e.readyState ? n(s) : e.on("connect", t);
              }));
            }(t, e.url, Object.assign(Object.assign({}, r), {
              headers: k(e.header, null == r ? void 0 : r.headers),
              method: e.method
            }), r => {
              M(e, r, t), r.on("response", e => {
                var r;
                e.on("error", t.reject), t.catch(t => e.destroy(l(t)));
                const s = new Headers();
                n({
                  status: null !== (r = e.statusCode) && void 0 !== r ? r : 0,
                  header: S(e.headers),
                  body: J(t, e, s),
                  trailer: s
                });
              });
            });
          });
        };
        return function (e) {
          return function (t) {
            const r = q(t.signal),
              s = e(t.url);
            return new Promise((e, o) => {
              r.catch(e => {
                o(e);
              }), function (e, t, r, s, o, i, l) {
                const p = new URL(r);
                if (p.origin !== t.authority) {
                  const r = `cannot make a request to ${p.origin}: the http2 session is connected to ${t.authority}`;
                  return void e.reject(new c.T(r, a.C.Internal));
                }
                t.request(s, p.pathname + p.search, o, {}).then(t => {
                  e.catch(e => {
                    if (t.closed) return;
                    const r = e instanceof c.T && e.code == a.C.Canceled ? n.CANCEL : n.INTERNAL_ERROR;
                    return new Promise(e => t.close(r, e));
                  }), t.on("error", (function (r) {
                    t.writableEnded && u(r).map(d).some(e => "ERR_STREAM_WRITE_AFTER_END" == e.code) || e.reject(r);
                  })), t.on("close", (function () {
                    const r = function (e) {
                      switch (e) {
                        case n.PROTOCOL_ERROR:
                        case n.INTERNAL_ERROR:
                        case n.FLOW_CONTROL_ERROR:
                        case n.SETTINGS_TIMEOUT:
                        case n.FRAME_SIZE_ERROR:
                        case n.COMPRESSION_ERROR:
                        case n.CONNECT_ERROR:
                          return new c.T(`http/2 stream closed with error code ${n[e]} (0x${e.toString(16)})`, a.C.Internal);
                        case n.REFUSED_STREAM:
                          return new c.T(`http/2 stream closed with error code ${n[e]} (0x${e.toString(16)})`, a.C.Unavailable);
                        case n.CANCEL:
                          return new c.T(`http/2 stream closed with error code ${n[e]} (0x${e.toString(16)})`, a.C.Canceled);
                        case n.ENHANCE_YOUR_CALM:
                          return new c.T(`http/2 stream closed with error code ${n[e]} (0x${e.toString(16)})`, a.C.ResourceExhausted);
                        case n.INADEQUATE_SECURITY:
                        case n.HTTP_1_1_REQUIRED:
                          return new c.T(`http/2 stream closed with error code ${n[e]} (0x${e.toString(16)})`, a.C.PermissionDenied);
                        case n.STREAM_CLOSED:
                      }
                    }(t.rstCode);
                    r && e.reject(r);
                  })), l(t);
                }, t => {
                  e.reject(t);
                });
              }(r, s, t.url, t.method, k(t.header), 0, n => {
                M(t, n, r), n.on("response", t => {
                  var o;
                  const i = {
                    status: null !== (o = t[":status"]) && void 0 !== o ? o : 0,
                    header: S(t),
                    body: B(r, n, s),
                    trailer: R(n)
                  };
                  e(i);
                });
              });
            });
          };
        }(null !== (t = e.sessionProvider) && void 0 !== t ? t : e => new E(e));
      }
      function J(e, t, r) {
        const n = t[Symbol.asyncIterator]();
        return {
          [Symbol.asyncIterator]: () => ({
            async next() {
              let s;
              try {
                s = await n.next();
              } catch (t) {
                throw e.isRejected() && (await e), t;
              }
              return !0 === s.done && (S(t.trailers).forEach((e, t) => {
                r.set(t, e);
              }), e.resolve(), await e), s;
            },
            throw(t) {
              throw e.reject(t), t;
            }
          })
        };
      }
      function R(e) {
        const t = new Headers();
        return e.on("trailers", e => {
          S(e).forEach((e, r) => {
            t.set(r, e);
          });
        }), t;
      }
      function B(e, t, r) {
        const n = t[Symbol.asyncIterator]();
        return {
          [Symbol.asyncIterator]: () => ({
            async next() {
              let s;
              try {
                s = await n.next();
              } catch (t) {
                throw e.isRejected() && (await e), t;
              }
              return !0 === s.done && (e.resolve(), await e), null == r || r.notifyResponseByteRead(t), s;
            },
            throw(t) {
              throw e.reject(t), t;
            }
          })
        };
      }
      async function M(e, t, r) {
        if (void 0 === e.body) return void (await new Promise(e => t.end(e)));
        const n = e.body[Symbol.asyncIterator]();
        return new Promise(e => {
          !function s() {
            if (r.isRejected()) return;
            n.next().then(o => {
              !0 !== o.done ? t.write(o.value, "binary", (function (e) {
                null != e ? (void 0 !== n.throw && n.throw(l(e)).catch(() => {}), t.writableEnded && u(e).map(d).some(e => "ERR_STREAM_WRITE_AFTER_END" == e.code) || r.reject(e)) : s();
              })) : t.end(e);
            }, e => {
              r.reject(e);
            });
          }();
        });
      }
      function q(e) {
        let t,
          r,
          n = !1,
          s = !1;
        const o = new Promise((e, n) => {
            t = e, r = n;
          }),
          i = {
            resolve() {
              n || s || (n = !0, null == t || t());
            },
            isResolved: () => n,
            reject(e) {
              n || s || (s = !0, null == r || r(l(e)));
            },
            isRejected: () => s,
            async race(e) {
              const t = await Promise.race([e, o]);
              if (void 0 === t && n) throw new c.T("sentinel completed early", a.C.Internal);
              return t;
            }
          },
          u = Object.assign(o, i);
        function d() {
          i.reject((0, x.xz)(this));
        }
        return e && (e.aborted ? i.reject((0, x.xz)(e)) : e.addEventListener("abort", d), o.finally(() => e.removeEventListener("abort", d)).catch(() => {})), u;
      }
      function O(e) {
        var t, r, n, o;
        let i;
        if ("2" == e.httpVersion) {
          let t;
          t = e.sessionManager ? e.sessionManager : new E(e.baseUrl, {
            pingIntervalMs: e.pingIntervalMs,
            pingIdleConnection: e.pingIdleConnection,
            pingTimeoutMs: e.pingTimeoutMs,
            idleConnectionTimeoutMs: e.idleConnectionTimeoutMs
          }, e.nodeOptions), i = A({
            httpVersion: "2",
            sessionProvider: () => t
          });
        } else i = A({
          httpVersion: "1.1",
          nodeOptions: e.nodeOptions
        });
        return Object.assign(Object.assign(Object.assign({}, e), {
          httpClient: i,
          useBinaryFormat: null === (t = e.useBinaryFormat) || void 0 === t || t,
          interceptors: null !== (r = e.interceptors) && void 0 !== r ? r : [],
          sendCompression: null !== (n = e.sendCompression) && void 0 !== n ? n : null,
          acceptCompression: null !== (o = e.acceptCompression) && void 0 !== o ? o : [g, y]
        }), (0, s.NL)(e.readMaxBytes, e.writeMaxBytes, e.compressMinBytes));
      }
      var D = r(17849),
        N = r(71347);
      function U(e, t, r, n, s) {
        const o = function (e, t, r) {
          const n = new Headers(null != r ? r : {});
          return n.set(D.Z_, e ? N.y : N.q2), n.set(D.qy, "connect-es/1.6.1"), void 0 !== t && n.set(D.hR, `${t}m`), n.set("Te", "trailers"), n;
        }(e, t, r);
        return null != s && o.set(D.LB, s.name), n.length > 0 && o.set(D.JA, n.map(e => e.name).join(",")), o;
      }
      var F = r(11316);
      function $(e, t) {
        if (200 != e) throw new c.T(`HTTP ${e}`, function (e) {
          switch (e) {
            case 400:
              return a.C.Internal;
            case 401:
              return a.C.Unauthenticated;
            case 403:
              return a.C.PermissionDenied;
            case 404:
              return a.C.Unimplemented;
            case 429:
            case 502:
            case 503:
            case 504:
              return a.C.Unavailable;
            default:
              return a.C.Unknown;
          }
        }(e), t);
        const r = t.get(D.Z_);
        if (null == (0, N.xk)(r)) throw new c.T(`unsupported content type ${r}`, a.C.Unknown);
        return {
          foundStatus: t.has(D.OJ),
          headerError: (0, F.N)(t)
        };
      }
      function L(e, t, r) {
        const {
          foundStatus: n,
          headerError: s
        } = $(t, r);
        let o;
        const i = r.get(D.LB);
        if (null !== i && "identity" !== i.toLowerCase() && (o = e.find(e => e.name === i), !o)) throw new c.T(`unsupported response encoding "${i}"`, a.C.Internal, r);
        return {
          foundStatus: n,
          compression: o,
          headerError: s
        };
      }
      function j(e, t) {
        const r = (0, F.N)(e);
        if (r) throw t.forEach((e, t) => {
          r.metadata.append(t, e);
        }), r;
        if (!t.has(D.OJ) && !e.has(D.OJ)) throw new c.T("protocol error: missing status", a.C.Internal);
      }
      var G = r(50081),
        z = r(87454),
        H = r(8850),
        W = r(7620),
        K = r(36835),
        V = function (e) {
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
        Y = function (e) {
          return this instanceof Y ? (this.v = e, this) : new Y(e);
        },
        Z = function (e) {
          var t, r;
          return t = {}, n("next"), n("throw", (function (e) {
            throw e;
          })), n("return"), t[Symbol.iterator] = function () {
            return this;
          }, t;
          function n(n, s) {
            t[n] = e[n] ? function (t) {
              return (r = !r) ? {
                value: Y(e[n](t)),
                done: !1
              } : s ? s(t) : t;
            } : s;
          }
        },
        Q = function (e, t, r) {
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
              (r = s[e](t)).value instanceof Y ? Promise.resolve(r.value.v).then(c, l) : u(o[0][2], r);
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
        };
      function X(e) {
        return t = O(e), {
          async unary(e, r, n, s, o, i, l) {
            const u = (0, W.Qg)(r, t.binaryOptions, t.jsonOptions, t);
            return s = void 0 === s ? t.defaultTimeoutMs : s <= 0 ? void 0 : s, await (0, H.L)({
              interceptors: t.interceptors,
              signal: n,
              timeoutMs: s,
              req: {
                stream: !1,
                service: e,
                method: r,
                url: (0, z.j)(t.baseUrl, e, r),
                init: {},
                header: U(t.useBinaryFormat, s, o, t.acceptCompression, t.sendCompression),
                contextValues: null != l ? l : (0, K.k)(),
                message: i
              },
              next: async n => {
                const s = await t.httpClient({
                    url: n.url,
                    method: "POST",
                    header: n.header,
                    signal: n.signal,
                    body: (0, G.Fs)((0, G.T$)([n.message]), (0, G.XO)(u.getI(t.useBinaryFormat)), (0, G.fM)(t.sendCompression, t.compressMinBytes), (0, G.yQ)(), {
                      propagateDownStreamError: !0
                    })
                  }),
                  {
                    compression: o,
                    headerError: i
                  } = L(t.acceptCompression, s.status, s.header),
                  l = await (0, G.WK)(s.body, (0, G.pY)(t.readMaxBytes), (0, G.ew)(null != o ? o : null, t.readMaxBytes), (0, G.uv)(u.getO(t.useBinaryFormat)), async e => {
                    var t, r, n, s;
                    let o;
                    try {
                      for (var i, l = !0, u = V(e); !(t = (i = await u.next()).done); l = !0) {
                        s = i.value, l = !1;
                        const e = s;
                        if (void 0 !== o) throw new c.T("protocol error: received extra output message for unary method", a.C.Unimplemented);
                        o = e;
                      }
                    } catch (e) {
                      r = {
                        error: e
                      };
                    } finally {
                      try {
                        l || t || !(n = u.return) || (await n.call(u));
                      } finally {
                        if (r) throw r.error;
                      }
                    }
                    return o;
                  }, {
                    propagateDownStreamError: !1
                  });
                if (j(s.trailer, s.header), void 0 === l) {
                  if (i) throw i;
                  throw new c.T("protocol error: missing output message for unary method", s.trailer.has(D.OJ) ? a.C.Unimplemented : a.C.Unknown);
                }
                if (i) throw new c.T("protocol error: received output message for unary method with error status", a.C.Unknown);
                return {
                  stream: !1,
                  service: e,
                  method: r,
                  header: s.header,
                  message: l,
                  trailer: s.trailer
                };
              }
            });
          },
          async stream(e, r, n, s, o, i, a) {
            const c = (0, W.Qg)(r, t.binaryOptions, t.jsonOptions, t);
            return s = void 0 === s ? t.defaultTimeoutMs : s <= 0 ? void 0 : s, (0, H.u)({
              interceptors: t.interceptors,
              signal: n,
              timeoutMs: s,
              req: {
                stream: !0,
                service: e,
                method: r,
                url: (0, z.j)(t.baseUrl, e, r),
                init: {},
                header: U(t.useBinaryFormat, s, o, t.acceptCompression, t.sendCompression),
                contextValues: null != a ? a : (0, K.k)(),
                message: i
              },
              next: async e => {
                const r = await t.httpClient({
                    url: e.url,
                    method: "POST",
                    header: e.header,
                    signal: e.signal,
                    body: (0, G.Fs)(e.message, (0, G.XO)(c.getI(t.useBinaryFormat)), (0, G.fM)(t.sendCompression, t.compressMinBytes), (0, G.yQ)(), {
                      propagateDownStreamError: !0
                    })
                  }),
                  {
                    compression: n,
                    foundStatus: s,
                    headerError: o
                  } = L(t.acceptCompression, r.status, r.header);
                if (o) throw o;
                const i = Object.assign(Object.assign({}, e), {
                  header: r.header,
                  trailer: r.trailer,
                  message: (0, G.Fs)(r.body, (0, G.pY)(t.readMaxBytes), (0, G.ew)(null != n ? n : null, t.readMaxBytes), (0, G.uv)(c.getO(t.useBinaryFormat)), (function (e) {
                    return Q(this, arguments, (function* () {
                      yield Y(yield* Z(V(e))), s || j(r.trailer, r.header);
                    }));
                  }), {
                    propagateDownStreamError: !0
                  })
                });
                return i;
              }
            });
          }
        };
        var t;
      }
      var ee = r(21901);
      function te(e) {
        return (0, ee.o)(O(e));
      }
    },
    98106(e, t, r) {
      "use strict";

      var n;
      r.d(t, {
        C: () => n
      }), function (e) {
        e[e.Canceled = 1] = "Canceled", e[e.Unknown = 2] = "Unknown", e[e.InvalidArgument = 3] = "InvalidArgument", e[e.DeadlineExceeded = 4] = "DeadlineExceeded", e[e.NotFound = 5] = "NotFound", e[e.AlreadyExists = 6] = "AlreadyExists", e[e.PermissionDenied = 7] = "PermissionDenied", e[e.ResourceExhausted = 8] = "ResourceExhausted", e[e.FailedPrecondition = 9] = "FailedPrecondition", e[e.Aborted = 10] = "Aborted", e[e.OutOfRange = 11] = "OutOfRange", e[e.Unimplemented = 12] = "Unimplemented", e[e.Internal = 13] = "Internal", e[e.Unavailable = 14] = "Unavailable", e[e.DataLoss = 15] = "DataLoss", e[e.Unauthenticated = 16] = "Unauthenticated";
      }(n || (n = {}));
    }