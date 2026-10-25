class ue {
      state() {
        return "ready" == this.s.t ? void 0 !== this.verifying ? "verifying" : this.s.streamCount() > 0 ? "open" : "idle" : this.s.t;
      }
      error() {
        if ("error" == this.s.t) return this.s.reason;
      }
      constructor(e, t, n) {
        var r, o, i, s;
        this.s = {
          t: "closed"
        }, this.shuttingDown = [], this.authority = new URL(e).origin, this.http2SessionOptions = n, this.options = {
          pingIntervalMs: null !== (r = null == t ? void 0 : t.pingIntervalMs) && void 0 !== r ? r : Number.POSITIVE_INFINITY,
          pingTimeoutMs: null !== (o = null == t ? void 0 : t.pingTimeoutMs) && void 0 !== o ? o : 15e3,
          pingIdleConnection: null !== (i = null == t ? void 0 : t.pingIdleConnection) && void 0 !== i && i,
          idleConnectionTimeoutMs: null !== (s = null == t ? void 0 : t.idleConnectionTimeoutMs) && void 0 !== s ? s : 9e5
        };
      }
      async connect() {
        try {
          return (await this.gotoReady()).streamCount() > 0 ? "open" : "idle";
        } catch (e) {
          return "error";
        }
      }
      async request(e, t, n, r) {
        for (;;) {
          const o = await this.gotoReady();
          try {
            const i = o.conn.request(Object.assign(Object.assign({}, n), {
              ":method": e,
              ":path": t
            }), r);
            return o.registerRequest(i), i;
          } catch (e) {
            if (o.conn.closed || o.conn.destroyed) continue;
            throw e;
          }
        }
      }
      notifyResponseByteRead(e) {
        "ready" == this.s.t && this.s.responseByteRead(e);
        for (const t of this.shuttingDown) t.responseByteRead(e);
      }
      abort(e) {
        var t, n, r;
        const o = null != e ? e : new f("connection aborted", u.Canceled);
        null === (n = (t = this.s).abort) || void 0 === n || n.call(t, o);
        for (const e of this.shuttingDown) null === (r = e.abort) || void 0 === r || r.call(e, o);
        this.setState(le(o));
      }
      abortCurrent(e) {
        var t, n;
        const r = this.s;
        if ("ready" === r.t && r.isShuttingDown()) return;
        const o = null != e ? e : new f("connection aborted", u.Canceled);
        null === (n = (t = r).abort) || void 0 === n || n.call(t, o);
      }
      captureSessions() {
        const e = [];
        "function" == typeof this.s.abort && e.push(this.s);
        for (const t of this.shuttingDown) -1 === e.indexOf(t) && e.push(t);
        return e;
      }
      async gotoReady() {
        var e;
        for ("ready" == this.s.t ? this.s.isShuttingDown() || this.s.conn.closed || this.s.conn.destroyed ? this.setState(ce(this.authority, this.http2SessionOptions)) : this.s.requiresVerify() && (await this.verify(this.s)) : "closed" != this.s.t && "error" != this.s.t || this.setState(ce(this.authority, this.http2SessionOptions)); "ready" !== this.s.t;) {
          if ("error" === this.s.t) throw this.s.reason;
          if ("unavailable" === this.s.t) throw new f("expected h2 session, but ALPN protocol failed to negotiate", u.Unavailable, {
            authority: this.authority,
            issuer: null !== (e = this.s.issuer) && void 0 !== e ? e : "unknown"
          });
          "connecting" === this.s.t && (await this.s.conn);
        }
        return this.s;
      }
      setState(e) {
        var t, n;
        if (null === (n = (t = this.s).onExitState) || void 0 === n || n.call(t), "ready" == this.s.t && this.s.isShuttingDown()) {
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
                var n, r;
                if (function (e) {
                  if (e.connecting) throw new f("expected open session, but it is connecting", u.Internal);
                  if (e.destroyed) throw new f("expected open session, but it is destroyed", u.Internal);
                  if (e.closed) throw new f("expected open session, but it is closed", u.Internal);
                }(e), !0 === e.encrypted && "h2" !== e.alpnProtocol) {
                  var o = e.socket,
                    i = null == o ? void 0 : o.getPeerCertificate,
                    s = "function" == typeof i ? null === (r = null === (n = i.call(o)) || void 0 === n ? void 0 : n.issuer) || void 0 === r ? void 0 : r.CN : void 0;
                  return e.destroyed || e.destroy(), {
                    t: "unavailable",
                    issuer: s
                  };
                }
                e.unref();
                let a,
                  l,
                  c,
                  p = Date.now(),
                  d = 0,
                  m = !1,
                  h = !1,
                  g = !1;
                S();
                const y = {
                  t: "ready",
                  conn: e,
                  streamCount: () => d,
                  requiresVerify: () => Date.now() - p > t.pingIntervalMs,
                  isShuttingDown: () => m,
                  onClose: void 0,
                  onError: void 0,
                  registerRequest(t) {
                    d++, 1 == d && (e.ref(), T(), _()), t.once("response", () => {
                      p = Date.now(), T();
                    }), t.once("close", () => {
                      d--, 0 == d && (e.unref(), T(), S());
                    });
                  },
                  responseByteRead(t) {
                    t.session === e && (e.closed || e.destroyed || d <= 0 || (p = Date.now(), T()));
                  },
                  verify: () => (e.ref(), new Promise(n => {
                    let r = !1;
                    const o = t => {
                        r || (r = !0, clearTimeout(s), e.off("error", i), e.off("close", i), t && 0 == d && e.unref(), n(t));
                      },
                      i = () => o(!1);
                    e.on("error", i), e.on("close", i);
                    const s = pe(() => {
                      y.abort(new f("PING timed out", u.Unavailable)), o(!1);
                    }, t.pingTimeoutMs);
                    v(() => o(!0));
                  })),
                  abort(t) {
                    e.destroyed || (e.once("error", () => {}), e.destroy(t, te.constants.NGHTTP2_CANCEL));
                  },
                  onExitState() {
                    y.isShuttingDown() || (P(), this.onError = void 0, this.onClose = void 0);
                  }
                };
                function T() {
                  w(), g || e.destroyed || (d > 0 || t.pingIdleConnection) && (a = pe(E, t.pingIntervalMs));
                }
                function w() {
                  clearTimeout(a), clearTimeout(l);
                }
                function E() {
                  v(T);
                }
                function v(n) {
                  if (clearTimeout(l), !e.destroyed) {
                    l = pe(() => {
                      e.destroy(new f("PING timed out", u.Unavailable), te.constants.NGHTTP2_CANCEL);
                    }, t.pingTimeoutMs);
                    try {
                      b(n);
                    } catch (e) {
                      clearTimeout(l);
                    }
                  }
                }
                function b(n) {
                  e.ping((r, o) => {
                    clearTimeout(l), null === r && (o > t.pingTimeoutMs ? e.destroy(new f("PING timed out", u.Unavailable), te.constants.NGHTTP2_CANCEL) : (p = Date.now(), n()));
                  });
                }
                function _() {
                  clearTimeout(c);
                }
                function S() {
                  g || e.destroyed || (c = pe(N, t.idleConnectionTimeoutMs));
                }
                function N() {
                  e.close(), I();
                }
                function k(n, r, o) {
                  m = !0;
                  const i = Buffer.from("too_many_pings", "ascii");
                  if (n === te.constants.NGHTTP2_ENHANCE_YOUR_CALM && null != o && o.equals(i) && (t.pingIntervalMs = 2 * t.pingIntervalMs, h = !0), n === te.constants.NGHTTP2_NO_ERROR) {
                    const t = parseInt(process.versions.node.split(".")[0], 10);
                    0 == d && t >= 18 && e.destroy(new f("received GOAWAY without any open streams", u.Canceled), te.constants.NGHTTP2_NO_ERROR);
                  }
                }
                function I() {
                  var e;
                  P(), null === (e = y.onClose) || void 0 === e || e.call(y);
                }
                function O(e) {
                  var t, n;
                  if (P(), h) {
                    const e = new f(`http/2 connection closed with error code ENHANCE_YOUR_CALM (0x${te.constants.NGHTTP2_ENHANCE_YOUR_CALM.toString(16)}), too_many_pings, doubled the interval`, u.ResourceExhausted);
                    null === (t = y.onError) || void 0 === t || t.call(y, e);
                  } else null === (n = y.onError) || void 0 === n || n.call(y, G(e));
                }
                function P() {
                  g = !0, w(), _(), e.off("error", O), e.off("close", I), e.off("goaway", k);
                }
                return e.on("error", O), e.on("close", I), e.on("goaway", k), y;
              }(e, this.options));
            }, e => {
              this.setState(le(e));
            });
            break;
          case "ready":
            e.onClose = () => this.setState({
              t: "closed"
            }), e.onError = e => this.setState(le(e));
        }
        this.s = e;
      }
      verify(e) {
        return void 0 !== this.verifying || (this.verifying = e.verify().then(e => {
          e || this.setState(ce(this.authority, this.http2SessionOptions));
        }, e => {
          this.setState(le(e));
        }).finally(() => {
          this.verifying = void 0;
        })), this.verifying;
      }
    }
    function le(e) {
      return e instanceof f && f.from(e).code == u.Canceled ? {
        t: "closed"
      } : function (e) {
        return {
          t: "error",
          reason: e
        };
      }(e);
    }
    function ce(e, t) {
      let n, r;
      const o = new Promise((e, t) => {
          n = e, r = t;
        }),
        i = te.connect(e, t);
      function s() {
        null == n || n(i), u();
      }
      function a(e) {
        null == r || r(G(e)), u();
      }
      function u() {
        i.off("connect", s), i.off("error", a);
      }
      return i.on("connect", s), i.on("error", a), {
        t: "connecting",
        conn: o,
        abort(e) {
          i.destroyed || i.destroy(void 0, te.constants.NGHTTP2_CANCEL), null == r || r(e);
        },
        onExitState() {
          u();
        }
      };
    }
    function pe(e, t) {
      if (!(t > 2147483647)) return setTimeout(e, t).unref();
    }
    function de(e) {
      var t, n;
      if ("1.1" == e.httpVersion) return n = e.nodeOptions, async function (e) {
        const t = ye(e.signal);
        return new Promise((r, o) => {
          t.catch(e => {
            o(e);
          }), function (e, t, n, r) {
            let o;
            o = new URL(t).protocol.startsWith("https") ? re.request(t, n) : ne.request(t, n), e.catch(e => o.destroy(G(e))), o.flushHeaders(), o.on("error", e.reject), o.on("socket", (function (e) {
              function t() {
                e.off("connect", t), r(o);
              }
              "open" === e.readyState ? r(o) : e.on("connect", t);
            }));
          }(t, e.url, Object.assign(Object.assign({}, n), {
            headers: ie(e.header, null == n ? void 0 : n.headers),
            method: e.method
          }), n => {
            ge(e, n, t), n.on("response", e => {
              var n;
              e.on("error", t.reject), t.catch(t => e.destroy(G(t)));
              const o = new Headers();
              r({
                status: null !== (n = e.statusCode) && void 0 !== n ? n : 0,
                header: oe(e.headers),
                body: fe(t, e, o),
                trailer: o
              });
            });
          });
        });
      };
      return function (e) {
        return function (t) {
          const n = ye(t.signal),
            r = e(t.url);
          return new Promise((e, o) => {
            n.catch(e => {
              o(e);
            }), function (e, t, n, r, o, i, s) {
              const a = new URL(n);
              if (a.origin !== t.authority) {
                const n = `cannot make a request to ${a.origin}: the http2 session is connected to ${t.authority}`;
                return void e.reject(new f(n, u.Internal));
              }
              t.request(r, a.pathname + a.search, o, {}).then(t => {
                e.catch(e => {
                  if (t.closed) return;
                  const n = e instanceof f && e.code == u.Canceled ? V.CANCEL : V.INTERNAL_ERROR;
                  return new Promise(e => t.close(n, e));
                }), t.on("error", (function (n) {
                  t.writableEnded && $(n).map(K).some(e => "ERR_STREAM_WRITE_AFTER_END" == e.code) || e.reject(n);
                })), t.on("close", (function () {
                  const n = function (e) {
                    switch (e) {
                      case V.PROTOCOL_ERROR:
                      case V.INTERNAL_ERROR:
                      case V.FLOW_CONTROL_ERROR:
                      case V.SETTINGS_TIMEOUT:
                      case V.FRAME_SIZE_ERROR:
                      case V.COMPRESSION_ERROR:
                      case V.CONNECT_ERROR:
                        return new f(`http/2 stream closed with error code ${V[e]} (0x${e.toString(16)})`, u.Internal);
                      case V.REFUSED_STREAM:
                        return new f(`http/2 stream closed with error code ${V[e]} (0x${e.toString(16)})`, u.Unavailable);
                      case V.CANCEL:
                        return new f(`http/2 stream closed with error code ${V[e]} (0x${e.toString(16)})`, u.Canceled);
                      case V.ENHANCE_YOUR_CALM:
                        return new f(`http/2 stream closed with error code ${V[e]} (0x${e.toString(16)})`, u.ResourceExhausted);
                      case V.INADEQUATE_SECURITY:
                      case V.HTTP_1_1_REQUIRED:
                        return new f(`http/2 stream closed with error code ${V[e]} (0x${e.toString(16)})`, u.PermissionDenied);
                      case V.STREAM_CLOSED:
                    }
                  }(t.rstCode);
                  n && e.reject(n);
                })), s(t);
              }, t => {
                e.reject(t);
              });
            }(n, r, t.url, t.method, ie(t.header), 0, o => {
              ge(t, o, n), o.on("response", t => {
                var i;
                const s = {
                  status: null !== (i = t[":status"]) && void 0 !== i ? i : 0,
                  header: oe(t),
                  body: he(n, o, r),
                  trailer: me(o)
                };
                e(s);
              });
            });
          });
        };
      }(null !== (t = e.sessionProvider) && void 0 !== t ? t : e => new ue(e));
    }
    function fe(e, t, n) {
      const r = t[Symbol.asyncIterator]();
      return {
        [Symbol.asyncIterator]: () => ({
          async next() {
            let o;
            try {
              o = await r.next();
            } catch (t) {
              throw e.isRejected() && (await e), t;
            }
            return !0 === o.done && (oe(t.trailers).forEach((e, t) => {
              n.set(t, e);
            }), e.resolve(), await e), o;
          },
          throw(t) {
            throw e.reject(t), t;
          }
        })
      };
    }
    function me(e) {
      const t = new Headers();
      return e.on("trailers", e => {
        oe(e).forEach((e, n) => {
          t.set(n, e);
        });
      }), t;
    }
    function he(e, t, n) {
      const r = t[Symbol.asyncIterator]();
      return {
        [Symbol.asyncIterator]: () => ({
          async next() {
            let o;
            try {
              o = await r.next();
            } catch (t) {
              throw e.isRejected() && (await e), t;
            }
            return !0 === o.done && (e.resolve(), await e), null == n || n.notifyResponseByteRead(t), o;
          },
          throw(t) {
            throw e.reject(t), t;
          }
        })
      };
    }
    async function ge(e, t, n) {
      if (void 0 === e.body) return void (await new Promise(e => t.end(e)));
      const r = e.body[Symbol.asyncIterator]();
      return new Promise(e => {
        !function o() {
          if (n.isRejected()) return;
          r.next().then(i => {
            !0 !== i.done ? t.write(i.value, "binary", (function (e) {
              null != e ? (void 0 !== r.throw && r.throw(G(e)).catch(() => {}), t.writableEnded && $(e).map(K).some(e => "ERR_STREAM_WRITE_AFTER_END" == e.code) || n.reject(e)) : o();
            })) : t.end(e);
          }, e => {
            n.reject(e);
          });
        }();
      });
    }
    function ye(e) {
      let t,
        n,
        r = !1,
        o = !1;
      const i = new Promise((e, r) => {
          t = e, n = r;
        }),
        s = {
          resolve() {
            r || o || (r = !0, null == t || t());
          },
          isResolved: () => r,
          reject(e) {
            r || o || (o = !0, null == n || n(G(e)));
          },
          isRejected: () => o,
          async race(e) {
            const t = await Promise.race([e, i]);
            if (void 0 === t && r) throw new f("sentinel completed early", u.Internal);
            return t;
          }
        },
        a = Object.assign(i, s);
      function l() {
        s.reject(ae(this));
      }
      return e && (e.aborted ? s.reject(ae(e)) : e.addEventListener("abort", l), i.finally(() => e.removeEventListener("abort", l)).catch(() => {})), a;
    }
    function Te(e) {
      var t, n, r, o;
      let i;
      if ("2" == e.httpVersion) {
        let t;
        t = e.sessionManager ? e.sessionManager : new ue(e.baseUrl, {
          pingIntervalMs: e.pingIntervalMs,
          pingIdleConnection: e.pingIdleConnection,
          pingTimeoutMs: e.pingTimeoutMs,
          idleConnectionTimeoutMs: e.idleConnectionTimeoutMs
        }, e.nodeOptions), i = de({
          httpVersion: "2",
          sessionProvider: () => t
        });
      } else i = de({
        httpVersion: "1.1",
        nodeOptions: e.nodeOptions
      });
      return Object.assign(Object.assign(Object.assign({}, e), {
        httpClient: i,
        useBinaryFormat: null === (t = e.useBinaryFormat) || void 0 === t || t,
        interceptors: null !== (n = e.interceptors) && void 0 !== n ? n : [],
        sendCompression: null !== (r = e.sendCompression) && void 0 !== r ? r : null,
        acceptCompression: null !== (o = e.acceptCompression) && void 0 !== o ? o : [Z, Q]
      }), function (e, t, n) {
        if (null != t || (t = h), null != e || (e = m), null != n || (n = g), t < 1 || t > h) throw new f(`writeMaxBytes ${t} must be >= 1 and <= ${h}`, u.Internal);
        if (e < 1 || e > m) throw new f(`readMaxBytes ${e} must be >= 1 and <= ${m}`, u.Internal);
        return {
          readMaxBytes: e,
          writeMaxBytes: t,
          compressMinBytes: n
        };
      }(e.readMaxBytes, e.writeMaxBytes, e.compressMinBytes));
    }
    const we = "Content-Type",
      Ee = "Content-Length",
      ve = "Content-Encoding",
      be = "Connect-Content-Encoding",
      _e = "Accept-Encoding",
      Se = "Connect-Accept-Encoding",
      Ne = "Connect-Timeout-Ms",
      ke = "Connect-Protocol-Version",
      Ie = "User-Agent",
      Oe = /^application\/(connect\+)?(?:(json)(?:; ?charset=utf-?8)?|(proto))$|^text\/event-stream$/i,
      Pe = "application/proto",
      Me = "application/json",
      Fe = "application/connect+proto",
      Re = "application/connect+json";
    function De(e, t, n, r, o, i, s) {
      const a = function (e, t, n, r, o) {
        const i = new Headers(null != r ? r : {});
        return void 0 !== n && i.set(Ne, `${n}`), i.set(we, e == c.MethodKind.Unary ? t ? Pe : Me : t ? Fe : Re), i.set(ke, "1"), o && i.set(Ie, "connect-es/1.6.1"), i;
      }(e, t, n, r, s);
      if (null != i) {
        const t = e == c.MethodKind.Unary ? ve : be;
        a.set(t, i.name);
      }
      if (o.length > 0) {
        const t = e == c.MethodKind.Unary ? _e : Se;
        a.set(t, o.map(e => e.name).join(","));
      }
      return a;
    }
    function Ae(e, t, n, r) {
      const o = r.get(we),
        i = function (e) {
          if ("text/event-stream" === e) return {
            stream: !0,
            binary: !0
          };
          const t = null == e ? void 0 : e.match(Oe);
          if (!t) return;
          return {
            stream: !!t[1],
            binary: !!t[3]
          };
        }(o);
      if (200 !== n) {
        const t = new f(`HTTP ${n}`, function (e) {
          switch (e) {
            case 400:
              return u.Internal;
            case 401:
              return u.Unauthenticated;
            case 403:
              return u.PermissionDenied;
            case 404:
              return u.Unimplemented;
            case 429:
            case 502:
            case 503:
            case 504:
              return u.Unavailable;
            default:
              return u.Unknown;
          }
        }(n), r);
        if (e == c.MethodKind.Unary && i && !i.binary) return {
          isUnaryError: !0,
          unaryError: t
        };
        throw t;
      }
      const s = t,
        a = e !== c.MethodKind.Unary;
      if ((null == i ? void 0 : i.binary) !== s || i.stream !== a) throw new f(`unsupported content type ${o}`, void 0 === i ? u.Unknown : u.Internal, r);
      return {
        isUnaryError: !1
      };
    }
    function Be(e, t, n, r, o) {
      let i;
      const s = o.get(e == c.MethodKind.Unary ? ve : be);
      if (null != s && "identity" !== s.toLowerCase() && (i = t.find(e => e.name === s), !i)) throw new f(`unsupported response encoding "${s}"`, u.Internal, o);
      return Object.assign({
        compression: i
      }, Ae(e, n, r, o));
    }
    var Ue = function (e, t) {
      var n = {};
      for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
      if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
        var o = 0;
        for (r = Object.getOwnPropertySymbols(e); o < r.length; o++) t.indexOf(r[o]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[o]) && (n[r[o]] = e[r[o]]);
      }
      return n;
    };
    function Je(e, t, n) {
      var r;
      if (t && new Headers(t).forEach((e, t) => n.metadata.append(t, e)), "object" != typeof e || null == e || Array.isArray(e)) throw n;
      let o = n.code;
      "code" in e && "string" == typeof e.code && (o = null !== (r = function (e) {
        if (!d) {
          d = {};
          for (const e of Object.values(u)) "string" != typeof e && (d[p(e)] = e);
        }
        return d[e];
      }(e.code)) && void 0 !== r ? r : o);
      const i = e.message;
      if (null != i && "string" != typeof i) throw n;
      const s = new f(null != i ? i : "", o, t);
      if ("details" in e && Array.isArray(e.details)) for (const t of e.details) {
        if (null === t || "object" != typeof t || Array.isArray(t) || "string" != typeof t.type || "string" != typeof t.value) throw n;
        try {
          s.details.push({
            type: t.type,
            value: c.protoBase64.dec(t.value),
            debug: t.debug
          });
        } catch (e) {
          throw n;
        }
      }
      return s;
    }
    function xe(e, t) {
      const n = {
        code: p(e.code)
      };
      return e.rawMessage.length > 0 && (n.message = e.rawMessage), e.details.length > 0 && (n.details = e.details.map(e => {
        if ("getType" in e) {
          const n = {
            type: e.getType().typeName,
            value: e.toBinary()
          };
          try {
            n.debug = e.toJson(t);
          } catch (e) {}
          return n;
        }
        return e;
      }).map(e => {
        var {
            value: t
          } = e,
          n = Ue(e, ["value"]);
        return Object.assign(Object.assign({}, n), {
          value: c.protoBase64.enc(t).replace(/=+$/, "")
        });
      })), n;
    }
    function Le(...e) {
      const t = new Headers();
      for (const n of e) n.forEach((e, n) => {
        t.append(n, e);
      });
      return t;
    }
    function Ce(e) {
      const t = new TextEncoder();
      return {
        serialize(n) {
          try {
            const r = function (e, t, n) {
                const r = {};
                void 0 !== t && (r.error = xe(t, n), e = Le(e, t.metadata));
                let o = !1;
                const i = {};
                return e.forEach((e, t) => {
                  o = !0, i[t] = [e];
                }), o && (r.metadata = i), r;
              }(n.metadata, n.error, e),
              o = JSON.stringify(r);
            return t.encode(o);
          } catch (e) {
            const t = e instanceof Error ? e.message : String(e);
            throw new f(`failed to serialize EndStreamResponse: ${t}`, u.Internal);
          }
        },
        parse(e) {
          try {
            return function (e) {
              const t = new f("invalid end stream", u.Unknown);
              let n;
              try {
                n = JSON.parse("string" == typeof e ? e : new TextDecoder().decode(e));
              } catch (e) {
                throw t;
              }
              if ("object" != typeof n || null == n || Array.isArray(n)) throw t;
              const r = new Headers();
              if ("metadata" in n) {
                if ("object" != typeof n.metadata || null == n.metadata || Array.isArray(n.metadata)) throw t;
                for (const [e, o] of Object.entries(n.metadata)) {
                  if (!Array.isArray(o) || o.some(e => "string" != typeof e)) throw t;
                  for (const t of o) r.append(e, t);
                }
              }
              return {
                metadata: r,
                error: "error" in n && null != n.error ? Je(n.error, r, t) : void 0
              };
            }(e);
          } catch (e) {
            const t = e instanceof Error ? e.message : String(e);
            throw new f(`failed to parse EndStreamResponse: ${t}`, u.InvalidArgument);
          }
        }
      };
    }
    const je = "application/";
    function qe(e, t, n) {
      let r = "?connect=v1";
      const o = e.header.get(we);
      0 === (null == o ? void 0 : o.indexOf(je)) && (r += "&encoding=" + encodeURIComponent(o.slice(je.length)));
      const i = e.header.get(ve);
      null !== i && "identity" !== i && (r += "&compression=" + encodeURIComponent(i), n = !0), n && (r += "&base64=1"), r += "&message=" + function (e, t) {
        return t ? c.protoBase64.enc(e).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "") : encodeURIComponent(new TextDecoder().decode(e));
      }(t, n);
      const s = e.url + r,
        a = new Headers(e.header);
      return [ke, we, Ee, ve, _e].forEach(e => a.delete(e)), Object.assign(Object.assign({}, e), {
        init: Object.assign(Object.assign({}, e.init), {
          method: "GET"
        }),
        url: s,
        header: a
      });
    }
    function Ve(e, t, n) {
      const r = "string" == typeof t ? t : t.typeName,
        o = "string" == typeof n ? n : n.name;
      return e.toString().replace(/\/?$/, `/${r}/${o}`);
    }
    function Ye(e, t) {
      var n;
      return null !== (n = null == t ? void 0 : t.concat().reverse().reduce((e, t) => t(e), e)) && void 0 !== n ? n : e;
    }
    function Ge(e, t) {
      return t instanceof e ? t : new e(t);
    }
    function $e(e, t) {
      function n(t) {
        return !0 === t.done ? t : {
          done: t.done,
          value: Ge(e, t.value)
        };
      }
      return {
        [Symbol.asyncIterator]() {
          const e = t[Symbol.asyncIterator](),
            r = {
              next: () => e.next().then(n)
            };
          return void 0 !== e.throw && (r.throw = t => e.throw(t).then(n)), void 0 !== e.return && (r.return = t => e.return(t).then(n)), r;
        }
      };
    }
    function Ke(e) {
      const {
          signal: t,
          cleanup: n
        } = function (e) {
          const t = new AbortController(),
            n = () => {
              t.abort(new f("the operation timed out", u.DeadlineExceeded));
            };
          let r;
          return void 0 !== e && (e <= 0 ? n() : r = setTimeout(n, e)), {
            signal: t.signal,
            cleanup: () => clearTimeout(r)
          };
        }(e.timeoutMs),
        r = function (...e) {
          const t = new AbortController(),
            n = e.filter(e => void 0 !== e).concat(t.signal);
          for (const e of n) {
            if (e.aborted) {
              r.apply(e);
              break;
            }
            e.addEventListener("abort", r);
          }
          function r() {
            t.signal.aborted || t.abort(ae(this));
            for (const e of n) e.removeEventListener("abort", r);
          }
          return t;
        }(e.signal, t);
      return [r.signal, function (e) {
        const o = f.from(t.aborted ? ae(t) : e);
        return r.abort(o), n(), Promise.reject(o);
      }, function () {
        n(), r.abort();
      }];
    }
    function We(e, t, n, r) {
      const o = Xe(He(e.I, t), r),
        i = Xe(ze(e.I, n), r),
        s = Xe(He(e.O, t), r),
        a = Xe(ze(e.O, n), r);
      return {
        getI: e => e ? o : i,
        getO: e => e ? s : a
      };
    }
    function Xe(e, t) {
      return {
        serialize(n) {
          const r = e.serialize(n);
          return function (e, t) {
            if (t > e) throw new f(`message size ${t} is larger than configured writeMaxBytes ${e}`, u.ResourceExhausted);
          }(t.writeMaxBytes, r.byteLength), r;
        },
        parse: n => (y(t.readMaxBytes, n.byteLength, !0), e.parse(n))
      };
    }
    function He(e, t) {
      return {
        parse(n) {
          try {
            return e.fromBinary(n, t);
          } catch (e) {
            const t = e instanceof Error ? e.message : String(e);
            throw new f(`parse binary: ${t}`, u.Internal);
          }
        },
        serialize(e) {
          try {
            return e.toBinary(t);
          } catch (e) {
            const t = e instanceof Error ? e.message : String(e);
            throw new f(`serialize binary: ${t}`, u.Internal);
          }
        }
      };
    }
    function ze(e, t) {
      var n, r;
      const o = null !== (n = null == t ? void 0 : t.textEncoder) && void 0 !== n ? n : new TextEncoder(),
        i = null !== (r = null == t ? void 0 : t.textDecoder) && void 0 !== r ? r : new TextDecoder(),
        s = function (e) {
          var t;
          const n = Object.assign({}, e);
          return null !== (t = n.ignoreUnknownFields) && void 0 !== t || (n.ignoreUnknownFields = !0), n;
        }(t);
      return {
        parse(t) {
          try {
            const n = i.decode(t);
            return e.fromJsonString(n, s);
          } catch (e) {
            throw f.from(e, u.InvalidArgument);
          }
        },
        serialize(e) {
          try {
            const t = e.toJsonString(s);
            return o.encode(t);
          } catch (e) {
            throw f.from(e, u.Internal);
          }
        }
      };
    }
    function Ze() {
      return {
        get(e) {
          return e.id in this ? this[e.id] : e.defaultValue;
        },
        set(e, t) {
          return this[e.id] = t, this;
        },
        delete(e) {
          return delete this[e.id], this;
        }
      };
    }
    var Qe = function (e) {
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
      et = function (e) {
        return this instanceof et ? (this.v = e, this) : new et(e);
      },
      tt = function (e, t, n) {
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
            (n = o[e](t)).value instanceof et ? Promise.resolve(n.value.v).then(u, l) : c(i[0][2], n);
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