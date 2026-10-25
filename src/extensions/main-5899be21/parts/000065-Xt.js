function Xt(t) {
      var r, e, n, s;
      let i;
      if ("2" == t.httpVersion) {
        let r;
        r = t.sessionManager ? t.sessionManager : new Lt(t.baseUrl, {
          pingIntervalMs: t.pingIntervalMs,
          pingIdleConnection: t.pingIdleConnection,
          pingTimeoutMs: t.pingTimeoutMs,
          idleConnectionTimeoutMs: t.idleConnectionTimeoutMs
        }, t.nodeOptions), i = jt({
          httpVersion: "2",
          sessionProvider: () => r
        });
      } else i = jt({
        httpVersion: "1.1",
        nodeOptions: t.nodeOptions
      });
      return Object.assign(Object.assign(Object.assign({}, t), {
        httpClient: i,
        useBinaryFormat: null === (r = t.useBinaryFormat) || void 0 === r || r,
        interceptors: null !== (e = t.interceptors) && void 0 !== e ? e : [],
        sendCompression: null !== (n = t.sendCompression) && void 0 !== n ? n : null,
        acceptCompression: null !== (s = t.acceptCompression) && void 0 !== s ? s : [Rt, Ct]
      }), function (t, r, e) {
        if (null != r || (r = Q), null != t || (t = W), null != e || (e = 1024), r < 1 || r > Q) throw new V.T(`writeMaxBytes ${r} must be >= 1 and <= 4294967295`, H.C.Internal);
        if (t < 1 || t > W) throw new V.T(`readMaxBytes ${t} must be >= 1 and <= 4294967295`, H.C.Internal);
        return {
          readMaxBytes: t,
          writeMaxBytes: r,
          compressMinBytes: e
        };
      }(t.readMaxBytes, t.writeMaxBytes, t.compressMinBytes));
    }
    const Zt = "Content-Type",
      tr = "Content-Length",
      rr = "Content-Encoding",
      er = "Connect-Content-Encoding",
      nr = "Accept-Encoding",
      sr = "Connect-Protocol-Version",
      ir = /^application\/(connect\+)?(?:(json)(?:; ?charset=utf-?8)?|(proto))$|^text\/event-stream$/i;
    function or(t, r, e, n, s, i, o) {
      const u = function (t, r, e, n, s) {
        const i = new Headers(null != n ? n : {});
        return void 0 !== e && i.set("Connect-Timeout-Ms", `${e}`), i.set(Zt, t == a.MethodKind.Unary ? r ? "application/proto" : "application/json" : r ? "application/connect+proto" : "application/connect+json"), i.set(sr, "1"), s && i.set("User-Agent", "connect-es/1.6.1"), i;
      }(t, r, e, n, o);
      if (null != i) {
        const r = t == a.MethodKind.Unary ? rr : er;
        u.set(r, i.name);
      }
      if (s.length > 0) {
        const r = t == a.MethodKind.Unary ? nr : "Connect-Accept-Encoding";
        u.set(r, s.map(t => t.name).join(","));
      }
      return u;
    }
    function ar(t, r, e, n) {
      const s = n.get(Zt),
        i = function (t) {
          if ("text/event-stream" === t) return {
            stream: !0,
            binary: !0
          };
          const r = null == t ? void 0 : t.match(ir);
          if (!r) return;
          return {
            stream: !!r[1],
            binary: !!r[3]
          };
        }(s);
      if (200 !== e) {
        const r = new V.T(`HTTP ${e}`, function (t) {
          switch (t) {
            case 400:
              return H.C.Internal;
            case 401:
              return H.C.Unauthenticated;
            case 403:
              return H.C.PermissionDenied;
            case 404:
              return H.C.Unimplemented;
            case 429:
            case 502:
            case 503:
            case 504:
              return H.C.Unavailable;
            default:
              return H.C.Unknown;
          }
        }(e), n);
        if (t == a.MethodKind.Unary && i && !i.binary) return {
          isUnaryError: !0,
          unaryError: r
        };
        throw r;
      }
      const o = r,
        u = t !== a.MethodKind.Unary;
      if ((null == i ? void 0 : i.binary) !== o || i.stream !== u) throw new V.T(`unsupported content type ${s}`, void 0 === i ? H.C.Unknown : H.C.Internal, n);
      return {
        isUnaryError: !1
      };
    }
    function ur(t, r, e, n, s) {
      let i;
      const o = s.get(t == a.MethodKind.Unary ? rr : er);
      if (null != o && "identity" !== o.toLowerCase() && (i = r.find(t => t.name === o), !i)) throw new V.T(`unsupported response encoding "${o}"`, H.C.Internal, s);
      return Object.assign({
        compression: i
      }, ar(t, e, n, s));
    }
    var cr = e(6928),
      lr = function (t, r) {
        var e = {};
        for (var n in t) Object.prototype.hasOwnProperty.call(t, n) && r.indexOf(n) < 0 && (e[n] = t[n]);
        if (null != t && "function" == typeof Object.getOwnPropertySymbols) {
          var s = 0;
          for (n = Object.getOwnPropertySymbols(t); s < n.length; s++) r.indexOf(n[s]) < 0 && Object.prototype.propertyIsEnumerable.call(t, n[s]) && (e[n[s]] = t[n[s]]);
        }
        return e;
      };
    function mr(t, r, e) {
      var n;
      if (r && new Headers(r).forEach((t, r) => e.metadata.append(r, t)), "object" != typeof t || null == t || Array.isArray(t)) throw e;
      let s = e.code;
      "code" in t && "string" == typeof t.code && (s = null !== (n = (0, cr.X)(t.code)) && void 0 !== n ? n : s);
      const i = t.message;
      if (null != i && "string" != typeof i) throw e;
      const o = new V.T(null != i ? i : "", s, r);
      if ("details" in t && Array.isArray(t.details)) for (const r of t.details) {
        if (null === r || "object" != typeof r || Array.isArray(r) || "string" != typeof r.type || "string" != typeof r.value) throw e;
        try {
          o.details.push({
            type: r.type,
            value: a.protoBase64.dec(r.value),
            debug: r.debug
          });
        } catch (t) {
          throw e;
        }
      }
      return o;
    }
    function dr(t, r) {
      const e = {
        code: (0, cr.s)(t.code)
      };
      return t.rawMessage.length > 0 && (e.message = t.rawMessage), t.details.length > 0 && (e.details = t.details.map(t => {
        if ("getType" in t) {
          const e = {
            type: t.getType().typeName,
            value: t.toBinary()
          };
          try {
            e.debug = t.toJson(r);
          } catch (t) {}
          return e;
        }
        return t;
      }).map(t => {
        var {
            value: r
          } = t,
          e = lr(t, ["value"]);
        return Object.assign(Object.assign({}, e), {
          value: a.protoBase64.enc(r).replace(/=+$/, "")
        });
      })), e;
    }
    function fr(...t) {
      const r = new Headers();
      for (const e of t) e.forEach((t, e) => {
        r.append(e, t);
      });
      return r;
    }
    function pr(t) {
      const r = new TextEncoder();
      return {
        serialize(e) {
          try {
            const n = function (t, r, e) {
                const n = {};
                void 0 !== r && (n.error = dr(r, e), t = fr(t, r.metadata));
                let s = !1;
                const i = {};
                return t.forEach((t, r) => {
                  s = !0, i[r] = [t];
                }), s && (n.metadata = i), n;
              }(e.metadata, e.error, t),
              s = JSON.stringify(n);
            return r.encode(s);
          } catch (t) {
            const r = t instanceof Error ? t.message : String(t);
            throw new V.T(`failed to serialize EndStreamResponse: ${r}`, H.C.Internal);
          }
        },
        parse(t) {
          try {
            return function (t) {
              const r = new V.T("invalid end stream", H.C.Unknown);
              let e;
              try {
                e = JSON.parse("string" == typeof t ? t : new TextDecoder().decode(t));
              } catch (t) {
                throw r;
              }
              if ("object" != typeof e || null == e || Array.isArray(e)) throw r;
              const n = new Headers();
              if ("metadata" in e) {
                if ("object" != typeof e.metadata || null == e.metadata || Array.isArray(e.metadata)) throw r;
                for (const [t, s] of Object.entries(e.metadata)) {
                  if (!Array.isArray(s) || s.some(t => "string" != typeof t)) throw r;
                  for (const r of s) n.append(t, r);
                }
              }
              return {
                metadata: n,
                error: "error" in e && null != e.error ? mr(e.error, n, r) : void 0
              };
            }(t);
          } catch (t) {
            const r = t instanceof Error ? t.message : String(t);
            throw new V.T(`failed to parse EndStreamResponse: ${r}`, H.C.InvalidArgument);
          }
        }
      };
    }
    const hr = "application/";
    function gr(t, r, e) {
      let n = "?connect=v1";
      const s = t.header.get(Zt);
      0 === (null == s ? void 0 : s.indexOf(hr)) && (n += "&encoding=" + encodeURIComponent(s.slice(12)));
      const i = t.header.get(rr);
      null !== i && "identity" !== i && (n += "&compression=" + encodeURIComponent(i), e = !0), e && (n += "&base64=1"), n += "&message=" + function (t, r) {
        return r ? a.protoBase64.enc(t).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "") : encodeURIComponent(new TextDecoder().decode(t));
      }(r, e);
      const o = t.url + n,
        u = new Headers(t.header);
      return [sr, Zt, tr, rr, nr].forEach(t => u.delete(t)), Object.assign(Object.assign({}, t), {
        init: Object.assign(Object.assign({}, t.init), {
          method: "GET"
        }),
        url: o,
        header: u
      });
    }
    function _r(t, r, e) {
      const n = "string" == typeof r ? r : r.typeName,
        s = "string" == typeof e ? e : e.name;
      return t.toString().replace(/\/?$/, `/${n}/${s}`);
    }
    function yr(t, r) {
      var e;
      return null !== (e = null == r ? void 0 : r.concat().reverse().reduce((t, r) => r(t), t)) && void 0 !== e ? e : t;
    }
    function wr(t, r) {
      return r instanceof t ? r : new t(r);
    }
    function Jr(t, r) {
      function e(r) {
        return !0 === r.done ? r : {
          done: r.done,
          value: wr(t, r.value)
        };
      }
      return {
        [Symbol.asyncIterator]() {
          const t = r[Symbol.asyncIterator](),
            n = {
              next: () => t.next().then(e)
            };
          return void 0 !== t.throw && (n.throw = r => t.throw(r).then(e)), void 0 !== t.return && (n.return = r => t.return(r).then(e)), n;
        }
      };
    }
    function Sr(t) {
      const {
          signal: r,
          cleanup: e
        } = function (t) {
          const r = new AbortController(),
            e = () => {
              r.abort(new V.T("the operation timed out", H.C.DeadlineExceeded));
            };
          let n;
          return void 0 !== t && (t <= 0 ? e() : n = setTimeout(e, t)), {
            signal: r.signal,
            cleanup: () => clearTimeout(n)
          };
        }(t.timeoutMs),
        n = function (...t) {
          const r = new AbortController(),
            e = t.filter(t => void 0 !== t).concat(r.signal);
          for (const t of e) {
            if (t.aborted) {
              n.apply(t);
              break;
            }
            t.addEventListener("abort", n);
          }
          function n() {
            r.signal.aborted || r.abort(Ft(this));
            for (const t of e) t.removeEventListener("abort", n);
          }
          return r;
        }(t.signal, r);
      return [n.signal, function (t) {
        const s = V.T.from(r.aborted ? Ft(r) : t);
        return n.abort(s), e(), Promise.reject(s);
      }, function () {
        e(), n.abort();
      }];
    }
    function Br(t, r, e, n) {
      const s = qr(br(t.I, r), n),
        i = qr(vr(t.I, e), n),
        o = qr(br(t.O, r), n),
        a = qr(vr(t.O, e), n);
      return {
        getI: t => t ? s : i,
        getO: t => t ? o : a
      };
    }
    function qr(t, r) {
      return {
        serialize(e) {
          const n = t.serialize(e);
          return function (t, r) {
            if (r > t) throw new V.T(`message size ${r} is larger than configured writeMaxBytes ${t}`, H.C.ResourceExhausted);
          }(r.writeMaxBytes, n.byteLength), n;
        },
        parse: e => (Y(r.readMaxBytes, e.byteLength, !0), t.parse(e))
      };
    }
    function br(t, r) {
      return {
        parse(e) {
          try {
            return t.fromBinary(e, r);
          } catch (t) {
            const r = t instanceof Error ? t.message : String(t);
            throw new V.T(`parse binary: ${r}`, H.C.Internal);
          }
        },
        serialize(t) {
          try {
            return t.toBinary(r);
          } catch (t) {
            const r = t instanceof Error ? t.message : String(t);
            throw new V.T(`serialize binary: ${r}`, H.C.Internal);
          }
        }
      };
    }
    function vr(t, r) {
      var e, n;
      const s = null !== (e = null == r ? void 0 : r.textEncoder) && void 0 !== e ? e : new TextEncoder(),
        i = null !== (n = null == r ? void 0 : r.textDecoder) && void 0 !== n ? n : new TextDecoder(),
        o = function (t) {
          var r;
          const e = Object.assign({}, t);
          return null !== (r = e.ignoreUnknownFields) && void 0 !== r || (e.ignoreUnknownFields = !0), e;
        }(r);
      return {
        parse(r) {
          try {
            const e = i.decode(r);
            return t.fromJsonString(e, o);
          } catch (t) {
            throw V.T.from(t, H.C.InvalidArgument);
          }
        },
        serialize(t) {
          try {
            const r = t.toJsonString(o);
            return s.encode(r);
          } catch (t) {
            throw V.T.from(t, H.C.Internal);
          }
        }
      };
    }
    function kr() {
      return {
        get(t) {
          return t.id in this ? this[t.id] : t.defaultValue;
        },
        set(t, r) {
          return this[t.id] = r, this;
        },
        delete(t) {
          return delete this[t.id], this;
        }
      };
    }
    var Pr = function (t) {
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
      Ir = function (t) {
        return this instanceof Ir ? (this.v = t, this) : new Ir(t);
      },
      Tr = function (t, r, e) {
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
            (e = s[t](r)).value instanceof Ir ? Promise.resolve(e.value.v).then(u, c) : l(i[0][2], e);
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
    function xr(t) {
      return {
        async unary(r, e, n, s, i, o, u) {
          const c = Br(e, t.binaryOptions, t.jsonOptions, t);
          return s = void 0 === s ? t.defaultTimeoutMs : s <= 0 ? void 0 : s, await function (t) {
            const r = yr(t.next, t.interceptors),
              [e, n, s] = Sr(t);
            return r(Object.assign(Object.assign({}, t.req), {
              message: wr(t.req.method.I, t.req.message),
              signal: e
            })).then(t => (s(), t), n);
          }({
            interceptors: t.interceptors,
            signal: n,
            timeoutMs: s,
            req: {
              stream: !1,
              service: r,
              method: e,
              url: _r(t.baseUrl, r, e),
              init: {},
              header: or(e.kind, t.useBinaryFormat, s, i, t.acceptCompression, t.sendCompression, !0),
              contextValues: null != u ? u : kr(),
              message: o
            },
            next: async n => {
              var s;
              let i = c.getI(t.useBinaryFormat).serialize(n.message);
              t.sendCompression && i.byteLength > t.compressMinBytes ? (i = await t.sendCompression.compress(i), n.header.set(rr, t.sendCompression.name)) : n.header.delete(rr);
              let o;
              !0 === t.useHttpGet && e.idempotency === a.MethodIdempotency.NoSideEffects ? n = gr(n, i, t.useBinaryFormat) : (o = pt([i]), 0 === i.length && n.header.set("Content-Length", "0"));
              const u = await t.httpClient({
                  url: n.url,
                  method: null !== (s = n.init.method) && void 0 !== s ? s : "POST",
                  header: n.header,
                  signal: n.signal,
                  body: o
                }),
                {
                  compression: l,
                  isUnaryError: m,
                  unaryError: d
                } = ur(e.kind, t.acceptCompression, t.useBinaryFormat, u.status, u.header),
                [f, p] = function (t) {
                  const r = new Headers(),
                    e = new Headers();
                  return t.forEach((t, n) => {
                    n.toLowerCase().startsWith("trailer-") ? e.append(n.substring(8), t) : r.append(n, t);
                  }), [r, e];
                }(u.header);
              let h = await function (t, ...r) {
                const [e, n, s] = function (t) {
                  let r;
                  "function" != typeof t[t.length - 1] && (r = t.pop());
                  const e = t.pop();
                  return [t, e, r];
                }(r);
                let i,
                  o = t;
                return !0 === (null == s ? void 0 : s.propagateDownStreamError) && (o = i = ft(o)), o = at(o, ...e, {
                  propagateDownStreamError: !1
                }), n(o).catch(t => i ? i.abort(t).then(() => Promise.reject(t)) : Promise.reject(t));
              }(u.body, (g = t.readMaxBytes, _ = u.header.get(tr), async function (t) {
                return await dt(t, g, _);
              }), {
                propagateDownStreamError: !1
              });
              var g, _;
              if (l && (h = await l.decompress(h, t.readMaxBytes)), m) throw function (t, r, e) {
                let n;
                try {
                  n = JSON.parse(new TextDecoder().decode(t));
                } catch (t) {
                  throw e;
                }
                return mr(n, r, e);
              }(h, fr(f, p), d);
              return {
                stream: !1,
                service: r,
                method: e,
                header: f,
                message: c.getO(t.useBinaryFormat).parse(h),
                trailer: p
              };
            }
          });
        },
        async stream(r, e, n, s, i, o, a) {
          const u = Br(e, t.binaryOptions, t.jsonOptions, t),
            c = pr(t.jsonOptions);
          return s = void 0 === s ? t.defaultTimeoutMs : s <= 0 ? void 0 : s, function (t) {
            const r = yr(t.next, t.interceptors),
              [e, n, s] = Sr(t),
              i = Object.assign(Object.assign({}, t.req), {
                message: Jr(t.req.method.I, t.req.message),
                signal: e
              });
            let o = !1;
            return e.addEventListener("abort", (function () {
              var r, e;
              const n = t.req.message[Symbol.asyncIterator]();
              o || null === (r = n.throw) || void 0 === r || r.call(n, this.reason).catch(() => {}), null === (e = n.return) || void 0 === e || e.call(n).catch(() => {});
            })), r(i).then(t => Object.assign(Object.assign({}, t), {
              message: {
                [Symbol.asyncIterator]() {
                  const r = t.message[Symbol.asyncIterator]();
                  return {
                    next: () => r.next().then(t => (1 == t.done && (o = !0, s()), t), n)
                  };
                }
              }
            }), n);
          }({
            interceptors: t.interceptors,
            signal: n,
            timeoutMs: s,
            req: {
              stream: !0,
              service: r,
              method: e,
              url: _r(t.baseUrl, r, e),
              init: {
                method: "POST",
                redirect: "error",
                mode: "cors"
              },
              header: or(e.kind, t.useBinaryFormat, s, i, t.acceptCompression, t.sendCompression, !0),
              contextValues: null != a ? a : kr(),
              message: o
            },
            next: async r => {
              const n = await t.httpClient({
                  url: r.url,
                  method: "POST",
                  header: r.header,
                  signal: r.signal,
                  body: at(r.message, ut(u.getI(t.useBinaryFormat)), lt(t.sendCompression, t.compressMinBytes), (function (t) {
                    return it(this, arguments, (function* () {
                      var r, e, n, s;
                      try {
                        for (var i, o = !0, a = nt(t); !(r = (i = yield st(a.next())).done); o = !0) {
                          s = i.value, o = !1;
                          const {
                            flags: t,
                            data: r
                          } = s;
                          yield yield st(et(t, r));
                        }
                      } catch (t) {
                        e = {
                          error: t
                        };
                      } finally {
                        try {
                          o || r || !(n = a.return) || (yield st(n.call(a)));
                        } finally {
                          if (e) throw e.error;
                        }
                      }
                    }));
                  }), {
                    propagateDownStreamError: !0
                  })
                }),
                {
                  compression: s
                } = ur(e.kind, t.acceptCompression, t.useBinaryFormat, n.status, n.header),
                i = Object.assign(Object.assign({}, r), {
                  header: n.header,
                  trailer: new Headers(),
                  message: at(n.body, (o = t.readMaxBytes, function (t) {
                    return it(this, arguments, (function* () {
                      var r, e, n, s;
                      const i = X(o);
                      try {
                        for (var a, u = !0, c = nt(t); !(r = (a = yield st(c.next())).done); u = !0) {
                          s = a.value, u = !1;
                          const t = s;
                          for (const r of i.decode(t)) yield yield st(r);
                        }
                      } catch (t) {
                        e = {
                          error: t
                        };
                      } finally {
                        try {
                          u || r || !(n = c.return) || (yield st(n.call(c)));
                        } finally {
                          if (e) throw e.error;
                        }
                      }
                      if (i.byteLength > 0) throw new V.T("protocol error: incomplete envelope", H.C.InvalidArgument);
                    }));
                  }), mt(null != s ? s : null, t.readMaxBytes), ct(u.getO(t.useBinaryFormat), 2, c), (function (t) {
                    return Tr(this, arguments, (function* () {
                      var r, e, s, o;
                      let a = !1;
                      try {
                        for (var u, c = !0, l = Pr(t); !(r = (u = yield Ir(l.next())).done); c = !0) {
                          o = u.value, c = !1;
                          const t = o;
                          if (t.end) {
                            if (a) throw new V.T("protocol error: received extra EndStreamResponse", H.C.InvalidArgument);
                            if (a = !0, t.value.error) {
                              const r = t.value.error;
                              throw n.header.forEach((t, e) => {
                                r.metadata.append(e, t);
                              }), r;
                            }
                            t.value.metadata.forEach((t, r) => i.trailer.set(r, t));
                          } else {
                            if (a) throw new V.T("protocol error: received extra message after EndStreamResponse", H.C.InvalidArgument);
                            yield yield Ir(t.value);
                          }
                        }
                      } catch (t) {
                        e = {
                          error: t
                        };
                      } finally {
                        try {
                          c || r || !(s = l.return) || (yield Ir(s.call(l)));
                        } finally {
                          if (e) throw e.error;
                        }
                      }
                      if (!a) throw new V.T("protocol error: missing EndStreamResponse", H.C.InvalidArgument);
                    }));
                  }), {
                    propagateDownStreamError: !0
                  })
                });
              var o;
              return i;
            }
          });
        }
      };
    }
    function Er(t) {
      return xr(Xt(t));
    }
    var Rr = e(6982);
    const Cr = ["g", "g", "H", "r"].slice().reverse().join("") + "iuZiWjUfGNs8z4HHTLHuMD8CccAumgjzjpLmDsDX6c3Eaj7nvzCJMNoVAv3P";
    function Ur(t) {
      return r => async e => {
        t.applyRequestHeaders(e, (0, Rr.randomUUID)());
        const n = t.getTeamId();
        return void 0 !== n && e.header.set("x-cursor-team-id", n.toString()), await r(e);
      };
    }
    const Ar = 5e3;
    function Or(t, r) {
      if (!r) return t;
      const e = Object.keys(r);
      if (0 === e.length) return t;
      if (1 === e.length) {
        const n = e[0];
        return t + "|" + n + ":" + r[n];
      }
      e.sort();
      let n = t + "|" + e[0] + ":" + r[e[0]];
      for (let t = 1; t < e.length; t++) n += "," + e[t] + ":" + r[e[t]];
      return n;
    }
    function Nr(t, r) {
      if (t.observed += 1, t.samples.length < 100) return void t.samples.push(r);
      const e = Math.floor(Math.random() * t.observed);
      e < 100 && (t.samples[e] = r);
    }
    class Mr {
      constructor(t) {
        this.metricsUrl = "https://api3.cursor.sh", this.metricsClient = void 0, this.incrementBuffer = new Map(), this.gaugeBuffer = new Map(), this.distributionBuffer = new Map(), this.cardinalityOverflowLogged = !1, this.distributionFlushInFlight = !1, this.inFlightSends = new Set(), this._logError = t => this._host.debugLog.error(t), this._host = t, this.flushTimer = setInterval(() => this.flush(), 3e4);
      }
      static withClient(t, r) {
        const e = new Mr(t);
        return e.metricsClient = r, e;
      }
      dispose() {
        clearInterval(this.flushTimer), this.flush(!1);
      }
      async disposeAndWait() {
        this.dispose();
        let t,
          r = !1;
        const e = new Promise(e => {
          t = setTimeout(() => {
            r = !0, e();
          }, 2e3).unref();
        });
        try {
          await Promise.race([this.drain(() => r), e]);
        } finally {
          clearTimeout(t);
        }
      }
      async drain(t) {
        for (; this.inFlightSends.size > 0;) {
          if (await Promise.race(this.inFlightSends), t()) return;
          this.flush(!1);
        }
      }
      increment(t, r, e) {
        const n = Or(t, e),
          s = this.incrementBuffer.get(n);
        if (s) s.value += r;else {
          if (this.incrementBuffer.size >= Ar) return void this.logCardinalityOverflow("increment");
          this.incrementBuffer.set(n, {
            name: t,
            tags: e,
            value: r
          });
        }
      }
      gauge(t, r, e) {
        const n = Or(t, e),
          s = this.gaugeBuffer.get(n);
        if (s) s.value = r;else {
          if (this.gaugeBuffer.size >= Ar) return void this.logCardinalityOverflow("gauge");
          this.gaugeBuffer.set(n, {
            name: t,
            tags: e,
            value: r
          });
        }
      }
      distribution(t, r, e) {
        const n = Or(t, e),
          s = this.distributionBuffer.get(n);
        if (s) Nr(s, r);else {
          if (this.distributionBuffer.size >= Ar) return void this.logCardinalityOverflow("distribution");
          this.distributionBuffer.set(n, {
            name: t,
            tags: e,
            samples: [r],
            observed: 1
          });
        }
      }
      distributionSamples(t, r, e) {
        if (0 === r.length) return;
        const n = Or(t, e);
        let s = this.distributionBuffer.get(n);
        if (!s) {
          if (this.distributionBuffer.size >= Ar) return void this.logCardinalityOverflow("distribution");
          s = {
            name: t,
            tags: e,
            samples: [],
            observed: 0
          }, this.distributionBuffer.set(n, s);
        }
        for (let t = 0; t < r.length; t++) Nr(s, r[t]);
      }
      async flushAndWait() {
        const t = this.getOrCreateClient();
        if (!t) return;
        const r = [...this.flushNamedMetrics(this.incrementBuffer, r => t.reportIncrement(r)), ...this.flushNamedMetrics(this.gaugeBuffer, r => t.reportGauge(r))];
        for (; this.distributionFlushInFlight;) await new Promise(t => setTimeout(t, 0));
        r.push(...(await this.expandDistributions(t, !0))), await Promise.all(r);
      }
      flush(t = !0) {
        this.flushIncrements(), this.flushGauges(), this.flushDistributions(t), this.cardinalityOverflowLogged = !1;
      }
      flushIncrements() {
        if (0 === this.incrementBuffer.size) return;
        const t = this.getOrCreateClient();
        t && this.flushNamedMetrics(this.incrementBuffer, r => t.reportIncrement(r));
      }
      flushGauges() {
        if (0 === this.gaugeBuffer.size) return;
        const t = this.getOrCreateClient();
        t && this.flushNamedMetrics(this.gaugeBuffer, r => t.reportGauge(r));
      }
      flushNamedMetrics(t, r) {
        const e = [];
        let n = [];
        for (const s of t.values()) n.push(new w({
          name: s.name,
          value: s.value,
          tags: s.tags
        })), n.length >= 1e3 && (e.push(this.track(r(new _({
          metricsList: n
        })))), n = []);
        return t.clear(), n.length > 0 && e.push(this.track(r(new _({
          metricsList: n
        })))), e;
      }
      track(t) {
        const r = t.then(() => {}, this._logError);
        return this.inFlightSends.add(r), r.finally(() => this.inFlightSends.delete(r)), r;
      }
      flushDistributions(t) {
        if (this.distributionFlushInFlight || 0 === this.distributionBuffer.size) return;
        const r = this.getOrCreateClient();
        r && this.expandDistributions(r, t);
      }
      expandDistributions(t, r) {
        const e = Array.from(this.distributionBuffer.values());
        this.distributionBuffer.clear(), this.distributionFlushInFlight = !0;
        const n = this.sendDistributionEntries(t, e, r).finally(() => {
          this.distributionFlushInFlight = !1;
        });
        return this.track(n), n.catch(() => []);
      }
      async sendDistributionEntries(t, r, e) {
        const n = [];
        let s = [];
        for (let i = 0; i < r.length; i++) {
          e && i > 0 && i % 100 == 0 && (await new Promise(t => setTimeout(t, 0)));
          const o = r[i];
          for (const t of o.samples) s.push(new w({
            name: o.name,
            value: t,
            tags: o.tags
          }));
          s.length >= 1e4 && (n.push(this.track(t.reportDistribution(new _({
            metricsList: s
          })))), s = []);
        }
        return s.length > 0 && n.push(this.track(t.reportDistribution(new _({
          metricsList: s
        })))), n;
      }
      logCardinalityOverflow(t) {
        this.cardinalityOverflowLogged || (this.cardinalityOverflowLogged = !0, this._host.debugLog.error(`AggregatingMetricsProvider: ${t} buffer exceeded cardinality limit of 5000. Dropping new metric keys.`));
      }
      getOrCreateClient() {
        if (void 0 !== this.metricsClient) return this.metricsClient;
        const t = Er({
          httpVersion: "2",
          baseUrl: this.metricsUrl,
          interceptors: [(r = this._host, t => async e => {
            const n = r.getCursorAuthToken();
            return void 0 !== n ? e.header.set("Authorization", `Bearer ${n}`) : e.header.set("Authorization", `Bearer ${Cr}`), await t(e);
          }), Ur(this._host)],
          useBinaryFormat: !0,
          jsonOptions: {
            ignoreUnknownFields: !0
          },
          sendCompression: Rt,
          acceptCompression: [Rt]
        });
        var r;
        return this.metricsClient = Jt(j, t), this.metricsClient;
      }
    }
    const $r = require("node:fs"),
      Dr = require("node:path"),
      Fr = require("node:stream");
    async function Lr(t) {
      let r;
      try {
        const e = (await t.text()).slice(0, 500);
        r = e.match(/<Code>([A-Za-z0-9]{1,64})<\/Code>/u)?.[1];
      } catch {}
      return {
        httpStatus: t.status,
        ...(void 0 === r ? {} : {
          s3ErrorCode: r
        })
      };
    }
    async function Gr(t) {
      const r = await $r.promises.stat(t.filePath).catch(() => {});
      if (void 0 === r) return {
        success: !1,
        fallbackUsed: !1,
        putFailure: {}
      };
      const e = (n = t.mimeType, s = r.size, {
        "Content-Type": n,
        "Content-Length": String(s)
      });
      var n, s;
      const i = r.size > 0 ? {
          start: 0,
          end: r.size - 1
        } : void 0,
        o = {
          method: "PUT",
          body: Fr.Readable.toWeb((0, $r.createReadStream)(t.filePath, i)),
          headers: e,
          duplex: "half"
        };
      let a;
      try {
        const r = await fetch(t.putUrl, o);
        if (r.ok) return {
          success: !0,
          fallbackUsed: !1
        };
        a = await Lr(r);
      } catch {
        a = {};
      }
      if (!t.postUrl || !t.postFields) return {
        success: !1,
        fallbackUsed: !1,
        putFailure: a
      };
      try {
        const r = new FormData();
        for (const [e, n] of Object.entries(t.postFields)) r.append(e, n);
        r.append("file", await (0, $r.openAsBlob)(t.filePath, {
          type: t.mimeType
        }), (0, Dr.basename)(t.filePath));
        const e = await fetch(t.postUrl, {
          method: "POST",
          body: r
        });
        return e.ok ? {
          success: !0,
          fallbackUsed: !0,
          putFailure: a
        } : {
          success: !1,
          fallbackUsed: !0,
          putFailure: a,
          postFailure: await Lr(e)
        };
      } catch {
        return {
          success: !1,
          fallbackUsed: !0,
          putFailure: a,
          postFailure: {}
        };
      }
    }
    const zr = require("node:dns"),
      Kr = require("node:http2"),
      jr = require("node:https");
    function Vr(t) {
      return "disabled" !== t;
    }
    const Hr = {
      state: "disabled",
      onDidChange: () => ({
        dispose: () => {}
      })
    };