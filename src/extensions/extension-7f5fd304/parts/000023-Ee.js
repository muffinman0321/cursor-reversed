function Ee(e, n, t) {
    switch (e.kind) {
      case N.MethodKind.Unary:
        return function (a) {
          return _e(this, arguments, (function* () {
            const r = a[Symbol.asyncIterator](),
              o = yield ge(r.next());
            if (!0 === o.done) throw new u("protocol error: missing input message for unary method", l.Unimplemented);
            const s = Te(async t => ({
                message: pe(e.method.O, await e.impl(t.message, Object.assign(Object.assign({}, n), {
                  service: t.service,
                  method: t.method,
                  requestHeader: t.header,
                  values: t.contextValues,
                  signal: t.signal
                }))),
                stream: !1,
                service: t.service,
                method: t.method,
                header: n.responseHeader,
                trailer: n.responseTrailer
              }), t),
              {
                message: i,
                header: c,
                trailer: m
              } = yield ge(s({
                init: {
                  method: n.requestMethod
                },
                message: o.value,
                url: n.url,
                signal: n.signal,
                service: e.service,
                method: e.method,
                header: n.requestHeader,
                contextValues: n.values,
                stream: !1
              }));
            ke(c, n.responseHeader), ke(m, n.responseTrailer), yield yield ge(i);
            if (!0 !== (yield ge(r.next())).done) throw new u("protocol error: received extra input message for unary method", l.Unimplemented);
          }));
        };
      case N.MethodKind.ServerStreaming:
        return function (a) {
          return _e(this, arguments, (function* () {
            const r = a[Symbol.asyncIterator](),
              o = yield ge(r.next());
            if (!0 === o.done) throw new u("protocol error: missing input message for server-streaming method", l.Unimplemented);
            const s = Te(async t => ({
                message: fe(e.method.O, e.impl(t.message, Object.assign(Object.assign({}, n), {
                  service: t.service,
                  method: t.method,
                  requestHeader: t.header,
                  values: t.contextValues,
                  signal: t.signal
                }))),
                stream: !0,
                service: t.service,
                method: t.method,
                header: n.responseHeader,
                trailer: n.responseTrailer
              }), t),
              {
                message: i,
                header: c,
                trailer: m
              } = yield ge(s({
                init: {
                  method: n.requestMethod
                },
                message: o.value,
                url: n.url,
                signal: n.signal,
                service: e.service,
                method: e.method,
                header: n.requestHeader,
                contextValues: n.values,
                stream: !1
              }));
            ke(c, n.responseHeader), ke(m, n.responseTrailer), yield ge(yield* he(ye(i)));
            if (!0 !== (yield ge(r.next())).done) throw new u("protocol error: received extra input message for server-streaming method", l.Unimplemented);
          }));
        };
      case N.MethodKind.ClientStreaming:
        return function (a) {
          return _e(this, arguments, (function* () {
            const r = Te(async t => ({
                message: pe(e.method.O, await e.impl(t.message, Object.assign(Object.assign({}, n), {
                  service: t.service,
                  method: t.method,
                  requestHeader: t.header,
                  values: t.contextValues,
                  signal: t.signal
                }))),
                stream: !1,
                service: t.service,
                method: t.method,
                header: n.responseHeader,
                trailer: n.responseTrailer
              }), t),
              {
                message: o,
                header: s,
                trailer: i
              } = yield ge(r({
                init: {
                  method: n.requestMethod
                },
                message: a,
                url: n.url,
                signal: n.signal,
                service: e.service,
                method: e.method,
                header: n.requestHeader,
                contextValues: n.values,
                stream: !0
              }));
            ke(s, n.responseHeader), ke(i, n.responseTrailer), yield yield ge(o);
          }));
        };
      case N.MethodKind.BiDiStreaming:
        return function (a) {
          return _e(this, arguments, (function* () {
            const r = Te(async t => ({
                message: fe(e.method.O, e.impl(t.message, Object.assign(Object.assign({}, n), {
                  service: t.service,
                  method: t.method,
                  requestHeader: t.header,
                  values: t.contextValues,
                  signal: t.signal
                }))),
                stream: !0,
                service: t.service,
                method: t.method,
                header: n.responseHeader,
                trailer: n.responseTrailer
              }), t),
              {
                message: o,
                header: s,
                trailer: i
              } = yield ge(r({
                init: {
                  method: n.requestMethod
                },
                message: a,
                url: n.url,
                signal: n.signal,
                service: e.service,
                method: e.method,
                header: n.requestHeader,
                contextValues: n.values,
                stream: !0
              }));
            ke(s, n.responseHeader), ke(i, n.responseTrailer), yield ge(yield* he(ye(o)));
          }));
        };
    }
  }
  function ke(e, n) {
    e !== n && (n.forEach((e, t) => {
      n.delete(t);
    }), e.forEach((e, t) => {
      n.set(t, e);
    }));
  }
  function Ne(e, n, t, a) {
    const r = Se(ve(e.I, n), a),
      o = Se(Ie(e.I, t), a),
      s = Se(ve(e.O, n), a),
      i = Se(Ie(e.O, t), a);
    return {
      getI: e => e ? r : o,
      getO: e => e ? s : i
    };
  }
  function Se(e, n) {
    return {
      serialize(t) {
        const a = e.serialize(t);
        return function (e, n) {
          if (n > e) throw new u(`message size ${n} is larger than configured writeMaxBytes ${e}`, l.ResourceExhausted);
        }(n.writeMaxBytes, a.byteLength), a;
      },
      parse: t => (V(n.readMaxBytes, t.byteLength, !0), e.parse(t))
    };
  }
  function ve(e, n) {
    return {
      parse(t) {
        try {
          return e.fromBinary(t, n);
        } catch (e) {
          const n = e instanceof Error ? e.message : String(e);
          throw new u(`parse binary: ${n}`, l.Internal);
        }
      },
      serialize(e) {
        try {
          return e.toBinary(n);
        } catch (e) {
          const n = e instanceof Error ? e.message : String(e);
          throw new u(`serialize binary: ${n}`, l.Internal);
        }
      }
    };
  }
  function Ie(e, n) {
    var t, a;
    const r = null !== (t = null == n ? void 0 : n.textEncoder) && void 0 !== t ? t : new TextEncoder(),
      o = null !== (a = null == n ? void 0 : n.textDecoder) && void 0 !== a ? a : new TextDecoder(),
      s = function (e) {
        var n;
        const t = Object.assign({}, e);
        return null !== (n = t.ignoreUnknownFields) && void 0 !== n || (t.ignoreUnknownFields = !0), t;
      }(n);
    return {
      parse(n) {
        try {
          const t = o.decode(n);
          return e.fromJsonString(t, s);
        } catch (e) {
          throw u.from(e, l.InvalidArgument);
        }
      },
      serialize(e) {
        try {
          const n = e.toJsonString(s);
          return r.encode(n);
        } catch (e) {
          throw u.from(e, l.Internal);
        }
      }
    };
  }
  function we(e) {
    if ("object" != typeof e.body || null === e.body || !(Symbol.asyncIterator in e.body)) throw new Error("byte stream required, but received JSON");
  }
  const Oe = {
      status: 200
    },
    be = 404,
    Re = {
      status: 415
    },
    Pe = {
      status: 405
    },
    De = {
      status: 505
    };
  function Fe(e) {
    var n, t, a;
    null != e || (e = {});
    const r = e.acceptCompression ? [...e.acceptCompression] : [],
      o = null !== (n = e.requireConnectProtocolHeader) && void 0 !== n && n,
      s = null !== (t = e.maxTimeoutMs) && void 0 !== t ? t : Number.MAX_SAFE_INTEGER;
    return Object.assign(Object.assign({
      acceptCompression: r
    }, function (e, n, t) {
      if (null != n || (n = B), null != e || (e = x), null != t || (t = 1024), n < 1 || n > B) throw new u(`writeMaxBytes ${n} must be >= 1 and <= 4294967295`, l.Internal);
      if (e < 1 || e > x) throw new u(`readMaxBytes ${e} must be >= 1 and <= 4294967295`, l.Internal);
      return {
        readMaxBytes: e,
        writeMaxBytes: n,
        compressMinBytes: t
      };
    }(e.readMaxBytes, e.writeMaxBytes, e.compressMinBytes)), {
      jsonOptions: e.jsonOptions,
      binaryOptions: e.binaryOptions,
      maxTimeoutMs: s,
      shutdownSignal: e.shutdownSignal,
      requireConnectProtocolHeader: o,
      interceptors: null !== (a = e.interceptors) && void 0 !== a ? a : []
    });
  }
  function Me(e, n) {
    return function (e) {
      if (0 == e.length) throw new u("at least one protocol is required", l.Internal);
      const n = e[0].service,
        t = e[0].method,
        a = e[0].requestPath;
      if (e.some(e => e.service !== n || e.method !== t)) throw new u("cannot negotiate protocol for different RPCs", l.Internal);
      if (e.some(e => e.requestPath !== a)) throw new u("cannot negotiate protocol for different requestPaths", l.Internal);
      async function r(n) {
        var a;
        if (t.kind == N.MethodKind.BiDiStreaming && n.httpVersion.startsWith("1.")) return Object.assign(Object.assign({}, De), {
          header: new Headers({
            Connection: "close"
          })
        });
        const r = null !== (a = n.header.get("Content-Type")) && void 0 !== a ? a : "",
          o = e.filter(e => e.allowedMethods.includes(n.method));
        if (0 == o.length) return Pe;
        if (1 == o.length && "" === r) {
          return (0, o[0])(n);
        }
        const s = o.filter(e => e.supportedContentType(r));
        if (0 == s.length) return Re;
        return (0, s[0])(n);
      }
      return Object.assign(r, {
        service: n,
        method: t,
        requestPath: a,
        supportedContentType: ue(...e.map(e => e.supportedContentType)),
        protocolNames: e.flatMap(e => e.protocolNames).filter((e, n, t) => t.indexOf(e) === n),
        allowedMethods: e.flatMap(e => e.allowedMethods).filter((e, n, t) => t.indexOf(e) === n)
      });
    }(n.map(n => n(e)));
  }
  const Ae = "grpc-web",
    Le = "POST";
  function Ce(e) {
    const n = Fe(e),
      t = {
        serialize: O,
        parse: w
      };
    function a(e) {
      const a = function (e, n, t) {
        const a = Ne(t.method, e.binaryOptions, e.jsonOptions, e);
        return async function (r) {
          we(r);
          const o = function (e) {
            const n = null == e ? void 0 : e.match(M);
            if (!n) return;
            return {
              text: !!n[1],
              binary: !n[2]
            };
          }(r.header.get(b));
          if (null == o || o.text) return Re;
          if (r.method !== Le) return Pe;
          const s = C(r.header.get(D), e.maxTimeoutMs),
            i = v(Object.assign(Object.assign({}, t), {
              requestMethod: r.method,
              protocolName: Ae,
              timeoutMs: s.timeoutMs,
              shutdownSignal: e.shutdownSignal,
              requestSignal: r.signal,
              requestHeader: r.header,
              url: r.url,
              responseHeader: {
                [b]: o.binary ? A : L
              },
              responseTrailer: {
                [F]: "0"
              },
              contextValues: r.contextValues
            })),
            c = me(e.acceptCompression, r.header.get(R), r.header.get(P), P);
          c.response && i.responseHeader.set(R, c.response.name);
          const m = z(r.body, Z(() => {
              if (c.error) throw c.error;
              if (s.error) throw s.error;
            }), oe(e.readMaxBytes), ae(c.request, e.readMaxBytes), ne(a.getI(o.binary), 128)),
            d = Ee(t, i, e.interceptors)(m)[Symbol.asyncIterator](),
            p = z({
              [Symbol.asyncIterator]: () => ({
                next: () => d.next(),
                throw: e => {
                  var n, t;
                  return i.abort(e), null !== (t = null === (n = d.throw) || void 0 === n ? void 0 : n.call(d, e)) && void 0 !== t ? t : Promise.reject({
                    done: !0
                  });
                },
                return: e => {
                  var n, t;
                  return i.abort(), null !== (t = null === (n = d.return) || void 0 === n ? void 0 : n.call(d, e)) && void 0 !== t ? t : Promise.resolve({
                    done: !0,
                    value: e
                  });
                }
              })
            }, ee(a.getO(o.binary)), Q(e => (i.abort(), e instanceof u ? J(i.responseTrailer, e) : void 0 !== e && J(i.responseTrailer, new u("internal error", l.Internal, void 0, void 0, e)), {
              flags: 128,
              data: n.serialize(i.responseTrailer)
            })), te(c.response, e.compressMinBytes), re(), {
              propagateDownStreamError: !0
            });
          return Object.assign(Object.assign({}, Oe), {
            body: await ie(p),
            header: i.responseHeader
          });
        };
      }(n, t, e);
      return Object.assign(a, {
        protocolNames: [Ae],
        allowedMethods: [Le],
        supportedContentType: ue(M),
        requestPath: de("/", e.service, e.method),
        service: e.service,
        method: e.method
      });
    }
    return a.protocolName = Ae, a;
  }
  const Ue = /^application\/grpc(?:\+(?:(json)(?:; ?charset=utf-?8)?|proto))?$/i,
    Je = "application/grpc+proto",
    xe = "application/grpc+json";
  const Be = "grpc",
    Ve = "POST";
  function je(e) {
    const n = Fe(e);
    function t(e) {
      const t = function (e, n) {
        const t = Ne(n.method, e.binaryOptions, e.jsonOptions, e);
        return async function (a) {
          we(a);
          const r = function (e) {
            const n = null == e ? void 0 : e.match(Ue);
            if (!n) return;
            return {
              binary: !n[1]
            };
          }(a.header.get(b));
          if (null == r) return Re;
          if (a.method !== Ve) return Pe;
          const o = C(a.header.get(D), e.maxTimeoutMs),
            s = v(Object.assign(Object.assign({}, n), {
              requestMethod: a.method,
              protocolName: Be,
              timeoutMs: o.timeoutMs,
              shutdownSignal: e.shutdownSignal,
              requestSignal: a.signal,
              requestHeader: a.header,
              url: a.url,
              responseHeader: {
                [b]: r.binary ? Je : xe
              },
              responseTrailer: {
                [F]: "0"
              },
              contextValues: a.contextValues
            })),
            i = me(e.acceptCompression, a.header.get(R), a.header.get(P), P);
          i.response && s.responseHeader.set(R, i.response.name);
          const c = z(a.body, Z(() => {
              if (i.error) throw i.error;
              if (o.error) throw o.error;
            }), oe(e.readMaxBytes), ae(i.request, e.readMaxBytes), ne(t.getI(r.binary))),
            m = Ee(n, s, e.interceptors)(c)[Symbol.asyncIterator](),
            d = z({
              [Symbol.asyncIterator]: () => ({
                next: () => m.next(),
                throw: e => {
                  var n, t;
                  return s.abort(e), null !== (t = null === (n = m.throw) || void 0 === n ? void 0 : n.call(m, e)) && void 0 !== t ? t : Promise.reject({
                    done: !0
                  });
                },
                return: e => {
                  var n, t;
                  return s.abort(), null !== (t = null === (n = m.return) || void 0 === n ? void 0 : n.call(m, e)) && void 0 !== t ? t : Promise.resolve({
                    done: !0,
                    value: e
                  });
                }
              })
            }, ee(t.getO(r.binary)), te(i.response, e.compressMinBytes), re(), Q(e => {
              s.abort(), e instanceof u ? J(s.responseTrailer, e) : void 0 !== e && J(s.responseTrailer, new u("internal error", l.Internal, void 0, void 0, e));
            }), {
              propagateDownStreamError: !0
            });
          return Object.assign(Object.assign({}, Oe), {
            body: await ie(d),
            header: s.responseHeader,
            trailer: s.responseTrailer
          });
        };
      }(n, e);
      return Object.assign(t, {
        protocolNames: [Be],
        allowedMethods: [Ve],
        supportedContentType: ue(Ue),
        requestPath: de("/", e.service, e.method),
        service: e.service,
        method: e.method
      });
    }
    return t.protocolName = Be, t;
  }
  const Ge = /^application\/(connect\+)?(?:(json)(?:; ?charset=utf-?8)?|(proto))$|^text\/event-stream$/i,
    Ye = /^application\/(?:json(?:; ?charset=utf-?8)?|proto)$/i,
    qe = /^application\/connect\+?(?:json(?:; ?charset=utf-?8)?|proto)$|^text\/event-stream$/i,
    $e = "application/proto",
    We = "application/json",
    Xe = "application/connect+proto",
    Ke = "application/connect+json";
  function He(e) {
    if ("text/event-stream" === e) return {
      stream: !0,
      binary: !0
    };
    const n = null == e ? void 0 : e.match(Ge);
    if (!n) return;
    return {
      stream: !!n[1],
      binary: !!n[3]
    };
  }
  var ze = function (e, n) {
    var t = {};
    for (var a in e) Object.prototype.hasOwnProperty.call(e, a) && n.indexOf(a) < 0 && (t[a] = e[a]);
    if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
      var r = 0;
      for (a = Object.getOwnPropertySymbols(e); r < a.length; r++) n.indexOf(a[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, a[r]) && (t[a[r]] = e[a[r]]);
    }
    return t;
  };
  function Qe(e, n, t) {
    var a;
    if (n && new Headers(n).forEach((e, n) => t.metadata.append(n, e)), "object" != typeof e || null == e || Array.isArray(e)) throw t;
    let r = t.code;
    "code" in e && "string" == typeof e.code && (r = null !== (a = function (e) {
      if (!m) {
        m = {};
        for (const e of Object.values(l)) "string" != typeof e && (m[c(e)] = e);
      }
      return m[e];
    }(e.code)) && void 0 !== a ? a : r);
    const o = e.message;
    if (null != o && "string" != typeof o) throw t;
    const s = new u(null != o ? o : "", r, n);
    if ("details" in e && Array.isArray(e.details)) for (const n of e.details) {
      if (null === n || "object" != typeof n || Array.isArray(n) || "string" != typeof n.type || "string" != typeof n.value) throw t;
      try {
        s.details.push({
          type: n.type,
          value: N.protoBase64.dec(n.value),
          debug: n.debug
        });
      } catch (e) {
        throw t;
      }
    }
    return s;
  }
  function Ze(e, n) {
    const t = {
      code: c(e.code)
    };
    return e.rawMessage.length > 0 && (t.message = e.rawMessage), e.details.length > 0 && (t.details = e.details.map(e => {
      if ("getType" in e) {
        const t = {
          type: e.getType().typeName,
          value: e.toBinary()
        };
        try {
          t.debug = e.toJson(n);
        } catch (e) {}
        return t;
      }
      return e;
    }).map(e => {
      var {
          value: n
        } = e,
        t = ze(e, ["value"]);
      return Object.assign(Object.assign({}, t), {
        value: N.protoBase64.enc(n).replace(/=+$/, "")
      });
    })), t;
  }
  function en(e, n, t) {
    const a = {};
    void 0 !== n && (a.error = Ze(n, t), e = function (...e) {
      const n = new Headers();
      for (const t of e) t.forEach((e, t) => {
        n.append(t, e);
      });
      return n;
    }(e, n.metadata));
    let r = !1;
    const o = {};
    return e.forEach((e, n) => {
      r = !0, o[n] = [e];
    }), r && (a.metadata = o), a;
  }
  function nn(e) {
    const n = new TextEncoder();
    return {
      serialize(t) {
        try {
          const a = en(t.metadata, t.error, e),
            r = JSON.stringify(a);
          return n.encode(r);
        } catch (e) {
          const n = e instanceof Error ? e.message : String(e);
          throw new u(`failed to serialize EndStreamResponse: ${n}`, l.Internal);
        }
      },
      parse(e) {
        try {
          return function (e) {
            const n = new u("invalid end stream", l.Unknown);
            let t;
            try {
              t = JSON.parse("string" == typeof e ? e : new TextDecoder().decode(e));
            } catch (e) {
              throw n;
            }
            if ("object" != typeof t || null == t || Array.isArray(t)) throw n;
            const a = new Headers();
            if ("metadata" in t) {
              if ("object" != typeof t.metadata || null == t.metadata || Array.isArray(t.metadata)) throw n;
              for (const [e, r] of Object.entries(t.metadata)) {
                if (!Array.isArray(r) || r.some(e => "string" != typeof e)) throw n;
                for (const n of r) a.append(e, n);
              }
            }
            return {
              metadata: a,
              error: "error" in t && null != t.error ? Qe(t.error, a, n) : void 0
            };
          }(e);
        } catch (e) {
          const n = e instanceof Error ? e.message : String(e);
          throw new u(`failed to parse EndStreamResponse: ${n}`, l.InvalidArgument);
        }
      }
    };
  }
  const tn = "Content-Type",
    an = "Content-Length",
    rn = "Content-Encoding",
    on = "Connect-Content-Encoding",
    sn = "Accept-Encoding",
    ln = "Connect-Accept-Encoding",
    cn = "Connect-Timeout-Ms",
    mn = "Connect-Protocol-Version";
  function un(e, n) {
    if (null === e) return {};
    const t = /^\d{1,10}$/.exec(e);
    if (null === t) return {
      error: new u(`protocol error: invalid connect timeout value: ${e}`, l.InvalidArgument)
    };
    const a = parseInt(t[0]);
    return a > n ? {
      timeoutMs: a,
      error: new u(`timeout ${a}ms must be <= ${n}`, l.InvalidArgument)
    } : {
      timeoutMs: parseInt(t[0])
    };
  }
  const dn = "connect",
    pn = "encoding",
    fn = "compression",
    Tn = "message";
  const gn = "1";
  function _n(e) {
    const n = e.get(mn);
    if (null === n) throw new u(`missing required header: set ${mn} to "${gn}"`, l.InvalidArgument);
    if (n !== gn) throw new u(`${mn} must be "${gn}": got "${n}"`, l.InvalidArgument);
  }
  const yn = "connect",
    hn = "POST",
    En = "GET";
  function kn(e) {
    const n = Fe(e),
      t = nn(n.jsonOptions);
    function a(e) {
      let a, r;
      const o = Ne(e.method, n.binaryOptions, n.jsonOptions, n);
      if (e.kind === N.MethodKind.Unary) r = Ye, a = function (e, n, t) {
        return async function (a) {
          const r = a.method == En;
          if (r && n.method.idempotency != N.MethodIdempotency.NoSideEffects) return Pe;
          const o = new URL(a.url).searchParams,
            s = r ? o.get(fn) : a.header.get(rn),
            i = r ? function (e) {
              switch (e) {
                case "proto":
                  return {
                    stream: !1,
                    binary: !0
                  };
                case "json":
                  return {
                    stream: !1,
                    binary: !1
                  };
                default:
                  return;
              }
            }(o.get(pn)) : He(a.header.get(tn));
          if (null == i || i.stream) return Re;
          const c = un(a.header.get(cn), e.maxTimeoutMs),
            m = v(Object.assign(Object.assign({}, n), {
              requestMethod: a.method,
              protocolName: yn,
              timeoutMs: c.timeoutMs,
              shutdownSignal: e.shutdownSignal,
              requestSignal: a.signal,
              requestHeader: a.header,
              url: a.url,
              responseHeader: {
                [tn]: i.binary ? $e : We
              },
              contextValues: a.contextValues
            })),
            d = me(e.acceptCompression, s, a.header.get(sn), sn);
          let p,
            f = Oe.status;
          try {
            if (e.requireConnectProtocolHeader && (r ? function (e) {
              const n = e.get(dn);
              if (null === n) throw new u(`missing required parameter: set ${dn} to "v${gn}"`, l.InvalidArgument);
              if (n !== `v${gn}`) throw new u(`${dn} must be "v${gn}": got "${n}"`, l.InvalidArgument);
            }(o) : _n(a.header)), d.error) throw d.error;
            if (c.error) throw c.error;
            let s;
            s = r ? await async function (e, n, t) {
              var a;
              const r = t.get("base64"),
                o = null !== (a = t.get(Tn)) && void 0 !== a ? a : "";
              let s;
              s = "1" === r ? N.protoBase64.dec(o) : new TextEncoder().encode(o);
              n && (s = await n.decompress(s, e));
              return s;
            }(e.readMaxBytes, d.request, o) : await async function (e, n, t) {
              if ("object" == typeof t.body && null !== t.body && Symbol.asyncIterator in t.body) {
                let a = await se(t.body, e, t.header.get(an));
                return n && (a = await n.decompress(a, e)), a;
              }
              return t.body;
            }(e.readMaxBytes, d.request, a);
            const f = function (e, n, t, a) {
                if (a instanceof Uint8Array) return t.getI(n).parse(a);
                if (n) throw new u("received parsed JSON request body, but content-type indicates binary format", l.Internal);
                try {
                  return e.I.fromJson(a);
                } catch (e) {
                  throw u.from(e, l.InvalidArgument);
                }
              }(n.method, i.binary, t, s),
              T = await async function (e, n, t, a) {
                const r = Te(async t => ({
                    message: pe(e.method.O, await e.impl(t.message, Object.assign(Object.assign({}, n), {
                      service: t.service,
                      method: t.method,
                      requestHeader: t.header,
                      values: t.contextValues,
                      signal: t.signal
                    }))),
                    stream: !1,
                    service: t.service,
                    method: t.method,
                    header: n.responseHeader,
                    trailer: n.responseTrailer
                  }), a),
                  {
                    message: o
                  } = await r({
                    init: {
                      method: n.requestMethod
                    },
                    message: t,
                    url: n.url,
                    signal: n.signal,
                    service: e.service,
                    method: e.method,
                    header: n.requestHeader,
                    contextValues: n.values,
                    stream: !1
                  });
                return o;
              }(n, m, f, e.interceptors);
            p = t.getO(i.binary).serialize(T);
          } catch (n) {
            let t;
            t = n instanceof u ? n : new u("internal error", l.Internal, void 0, void 0, n), f = function (e) {
              switch (e) {
                case l.Canceled:
                  return 499;
                case l.Unknown:
                  return 500;
                case l.InvalidArgument:
                  return 400;
                case l.DeadlineExceeded:
                  return 504;
                case l.NotFound:
                  return 404;
                case l.AlreadyExists:
                  return 409;
                case l.PermissionDenied:
                  return 403;
                case l.ResourceExhausted:
                  return 429;
                case l.FailedPrecondition:
                  return 400;
                case l.Aborted:
                  return 409;
                case l.OutOfRange:
                  return 400;
                case l.Unimplemented:
                  return 501;
                case l.Internal:
                  return 500;
                case l.Unavailable:
                  return 503;
                case l.DataLoss:
                  return 500;
                case l.Unauthenticated:
                  return 401;
                default:
                  return 500;
              }
            }(t.code), m.responseHeader.set(tn, We), t.metadata.forEach((e, n) => {
              m.responseHeader.set(n, e);
            }), p = function (e, n) {
              const t = new TextEncoder();
              try {
                const a = Ze(e, n),
                  r = JSON.stringify(a);
                return t.encode(r);
              } catch (e) {
                const n = e instanceof Error ? e.message : String(e);
                throw new u(`failed to serialize Connect Error: ${n}`, l.Internal);
              }
            }(t, e.jsonOptions);
          } finally {
            m.abort();
          }
          d.response && p.byteLength >= e.compressMinBytes && (p = await d.response.compress(p), m.responseHeader.set(rn, d.response.name));
          const T = function (e, n) {
            const t = new Headers(e);
            return n.forEach((e, n) => {
              t.append(`trailer-${n}`, e);
            }), t;
          }(m.responseHeader, m.responseTrailer);
          return T.set(an, p.byteLength.toString(10)), {
            status: f,
            body: ce([p]),
            header: T
          };
        };
      }(n, e, o);else r = qe, a = function (e, n, t, a) {
        return async function (r) {
          we(r);
          const o = He(r.header.get(tn));
          if (null == o || !o.stream) return Re;
          if (r.method !== hn) return Pe;
          const s = un(r.header.get(cn), e.maxTimeoutMs),
            i = v(Object.assign(Object.assign({}, n), {
              requestMethod: r.method,
              protocolName: yn,
              timeoutMs: s.timeoutMs,
              shutdownSignal: e.shutdownSignal,
              requestSignal: r.signal,
              requestHeader: r.header,
              url: r.url,
              responseHeader: {
                [tn]: o.binary ? Xe : Ke
              },
              contextValues: r.contextValues
            })),
            c = me(e.acceptCompression, r.header.get(on), r.header.get(ln), ln);
          c.response && i.responseHeader.set(on, c.response.name);
          const m = z(r.body, Z(() => {
              if (e.requireConnectProtocolHeader && _n(r.header), c.error) throw c.error;
              if (s.error) throw s.error;
            }), oe(e.readMaxBytes), ae(c.request, e.readMaxBytes), ne(t.getI(o.binary), 2)),
            d = Ee(n, i, e.interceptors)(m)[Symbol.asyncIterator](),
            p = z({
              [Symbol.asyncIterator]: () => ({
                next: () => d.next(),
                throw: e => {
                  var n, t;
                  return i.abort(e), null !== (t = null === (n = d.throw) || void 0 === n ? void 0 : n.call(d, e)) && void 0 !== t ? t : Promise.reject({
                    done: !0
                  });
                },
                return: e => {
                  var n, t;
                  return i.abort(), null !== (t = null === (n = d.return) || void 0 === n ? void 0 : n.call(d, e)) && void 0 !== t ? t : Promise.resolve({
                    done: !0,
                    value: e
                  });
                }
              })
            }, ee(t.getO(o.binary)), Q(e => {
              i.abort();
              const n = {
                metadata: i.responseTrailer
              };
              return e instanceof u ? n.error = e : void 0 !== e && (n.error = new u("internal error", l.Internal, void 0, void 0, e)), {
                flags: 2,
                data: a.serialize(n)
              };
            }), te(c.response, e.compressMinBytes), re(), {
              propagateDownStreamError: !0
            });
          return Object.assign(Object.assign({}, Oe), {
            body: await ie(p),
            header: i.responseHeader
          });
        };
      }(n, e, o, t);
      const s = [hn];
      return e.method.idempotency === N.MethodIdempotency.NoSideEffects && s.push(En), Object.assign(a, {
        protocolNames: [yn],
        supportedContentType: ue(r),
        allowedMethods: s,
        requestPath: de("/", e.service, e.method),
        service: e.service,
        method: e.method
      });
    }
    return a.protocolName = yn, a;
  }
  function Nn(e) {
    const n = Sn(e),
      t = [];
    return {
      handlers: t,
      service(e, a, r) {
        const {
          protocols: o
        } = Sn(r, n);
        return t.push(...function (e, n) {
          return Object.entries(e.methods).map(([, e]) => Me(e, n));
        }(function (e, n) {
          const t = {
            service: e,
            methods: {}
          };
          for (const [a, r] of Object.entries(e.methods)) {
            let o = n[a];
            if ("function" == typeof o) o = o.bind(n);else {
              const n = `${e.typeName}.${r.name} is not implemented`;
              o = function () {
                throw new u(n, l.Unimplemented);
              };
            }
            t.methods[a] = I(e, r, o);
          }
          return t;
        }(e, a), o)), this;
      },
      rpc(e, a, r, o) {
        let s, i, l, c;
        "typeName" in e ? (s = e, i = a, l = r, c = o) : (s = Object.assign(Object.assign({}, e.service), {
          methods: {}
        }), i = e, l = a, c = r);
        const {
          protocols: m
        } = Sn(c, n);
        return t.push(Me(I(s, i, l), m)), this;
      }
    };
  }
  function Sn(e, n) {
    if (n && !e) return n;
    const t = n ? Object.assign(Object.assign({}, Fe(n.options)), e) : Object.assign(Object.assign({}, e), Fe(null != e ? e : {})),
      a = [];
    if (!1 !== (null == e ? void 0 : e.grpc) && a.push(je(t)), !1 !== (null == e ? void 0 : e.grpcWeb) && a.push(Ce(t)), !1 !== (null == e ? void 0 : e.connect) && a.push(kn(t)), 0 === a.length) throw new u("cannot create handler, all protocols are disabled", l.InvalidArgument);
    return {
      options: t,
      protocols: a
    };
  }
  function vn(e) {
    const n = new Headers();
    for (const [t, a] of Object.entries(e)) if (!t.startsWith(":") && void 0 !== a) if ("string" == typeof a) n.append(t, a);else if ("number" == typeof a) n.append(t, String(a));else for (const e of a) n.append(t, e);
    return n;
  }
  function In(e, n) {
    if (void 0 === e && void 0 === n) return;
    const t = Object.create(null);
    if (void 0 !== n) for (const [e, a] of Object.entries(n)) Array.isArray(a) ? t[e] = a.concat() : void 0 !== a && (t[e] = a);
    if (void 0 !== e) if (Array.isArray(e)) for (const [n, a] of e) wn(t, n, a);else if ("forEach" in e) "function" == typeof e.forEach && e.forEach((e, n) => {
      wn(t, n, e);
    });else for (const [n, a] of Object.entries(e)) wn(t, n, a);
    return t;
  }
  function wn(e, n, t) {
    const a = e[n = n.toLowerCase()];
    Array.isArray(a) ? a.push(t) : e[n] = void 0 === a ? t : [a.toString(), t];
  }