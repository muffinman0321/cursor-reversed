16090(e, t, r) {
      "use strict";

      r.d(t, {
        T: () => o
      });
      var n = r(98106),
        s = r(14254);
      class o extends Error {
        constructor(e, t = n.C.Unknown, r, o, i) {
          super(function (e, t) {
            return e.length ? `[${(0, s.s)(t)}] ${e}` : `[${(0, s.s)(t)}]`;
          }(e, t)), this.name = "ConnectError", Object.setPrototypeOf(this, new.target.prototype), this.rawMessage = e, this.code = t, this.metadata = new Headers(null != r ? r : {}), this.details = null != o ? o : [], this.cause = i;
        }
        static from(e, t = n.C.Unknown) {
          return e instanceof o ? e : e instanceof Error ? "AbortError" == e.name ? new o(e.message, n.C.Canceled) : new o(e.message, t, void 0, void 0, e) : new o(String(e), t, void 0, void 0, e);
        }
        findDetails(e) {
          const t = "typeName" in e ? {
              findMessage: t => t === e.typeName ? e : void 0
            } : e,
            r = [];
          for (const e of this.details) {
            if ("getType" in e) {
              t.findMessage(e.getType().typeName) && r.push(e);
              continue;
            }
            const n = t.findMessage(e.type);
            if (n) try {
              r.push(n.fromBinary(e.value));
            } catch (e) {}
          }
          return r;
        }
      }
    },
    36835(e, t, r) {
      "use strict";

      function n() {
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
      function s(e, t) {
        return {
          id: Symbol(null == t ? void 0 : t.description),
          defaultValue: e
        };
      }
      r.d(t, {
        k: () => n,
        n: () => s
      });
    },
    29848(e, t, r) {
      "use strict";

      r.d(t, {
        Pb: () => c,
        Zj: () => i,
        by: () => a
      });
      var n = r(13342),
        s = r(16090),
        o = r(98106);
      function i(e) {
        let t;
        return t = "object" == typeof e && "getType" in e ? e.toBinary() : "string" == typeof e ? new TextEncoder().encode(e) : e instanceof Uint8Array ? e : new Uint8Array(e), n.protoBase64.enc(t).replace(/=+$/, "");
      }
      function a(e, t, r) {
        try {
          const s = n.protoBase64.dec(e);
          return t ? t.fromBinary(s, r) : s;
        } catch (e) {
          throw s.T.from(e, o.C.DataLoss);
        }
      }
      function c(...e) {
        const t = new Headers();
        for (const r of e) r.forEach((e, r) => {
          t.append(r, e);
        });
        return t;
      }
    },
    73468(e, t, r) {
      "use strict";

      function n(e, t) {
        var r;
        return null !== (r = null == t ? void 0 : t.concat().reverse().reduce((e, t) => t(e), e)) && void 0 !== r ? r : e;
      }
      r.d(t, {
        $: () => n
      });
    },
    59844(e, t, r) {
      "use strict";

      r.d(t, {
        UU: () => d,
        t0: () => p
      });
      var n = r(13342);
      var s = r(16090),
        o = r(98106),
        i = r(50081),
        a = function (e) {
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
        c = function (e) {
          return this instanceof c ? (this.v = e, this) : new c(e);
        },
        l = function (e) {
          var t, r;
          return t = {}, n("next"), n("throw", (function (e) {
            throw e;
          })), n("return"), t[Symbol.iterator] = function () {
            return this;
          }, t;
          function n(n, s) {
            t[n] = e[n] ? function (t) {
              return (r = !r) ? {
                value: c(e[n](t)),
                done: !1
              } : s ? s(t) : t;
            } : s;
          }
        },
        u = function (e, t, r) {
          if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
          var n,
            s = r.apply(e, t || []),
            o = [];
          return n = {}, i("next"), i("throw"), i("return", (function (e) {
            return function (t) {
              return Promise.resolve(t).then(e, u);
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
              (r = s[e](t)).value instanceof c ? Promise.resolve(r.value.v).then(l, u) : d(o[0][2], r);
            } catch (e) {
              d(o[0][3], e);
            }
            var r;
          }
          function l(e) {
            a("next", e);
          }
          function u(e) {
            a("throw", e);
          }
          function d(e, t) {
            e(t), o.shift(), o.length && a(o[0][0], o[0][1]);
          }
        };
      function d(e, t) {
        return function (e, t) {
          const r = {};
          for (const [n, s] of Object.entries(e.methods)) {
            const o = t(Object.assign(Object.assign({}, s), {
              localName: n,
              service: e
            }));
            null != o && (r[n] = o);
          }
          return r;
        }(e, r => {
          switch (r.kind) {
            case n.MethodKind.Unary:
              return function (e, t, r) {
                return async function (n, s) {
                  var o, i;
                  const a = await e.unary(t, r, null == s ? void 0 : s.signal, null == s ? void 0 : s.timeoutMs, null == s ? void 0 : s.headers, n, null == s ? void 0 : s.contextValues);
                  return null === (o = null == s ? void 0 : s.onHeader) || void 0 === o || o.call(s, a.header), null === (i = null == s ? void 0 : s.onTrailer) || void 0 === i || i.call(s, a.trailer), a.message;
                };
              }(t, e, r);
            case n.MethodKind.ServerStreaming:
              return function (e, t, r) {
                return function (n, s) {
                  return m(e.stream(t, r, null == s ? void 0 : s.signal, null == s ? void 0 : s.timeoutMs, null == s ? void 0 : s.headers, (0, i.T$)([n]), null == s ? void 0 : s.contextValues), s);
                };
              }(t, e, r);
            case n.MethodKind.ClientStreaming:
              return function (e, t, r) {
                return async function (n, i) {
                  var c, l, u, d, p, m;
                  const h = await e.stream(t, r, null == i ? void 0 : i.signal, null == i ? void 0 : i.timeoutMs, null == i ? void 0 : i.headers, n, null == i ? void 0 : i.contextValues);
                  let f;
                  null === (p = null == i ? void 0 : i.onHeader) || void 0 === p || p.call(i, h.header);
                  let g = 0;
                  try {
                    for (var y, w = !0, v = a(h.message); !(c = (y = await v.next()).done); w = !0) {
                      d = y.value, w = !1;
                      f = d, g++;
                    }
                  } catch (e) {
                    l = {
                      error: e
                    };
                  } finally {
                    try {
                      w || c || !(u = v.return) || (await u.call(v));
                    } finally {
                      if (l) throw l.error;
                    }
                  }
                  if (!f) throw new s.T("protocol error: missing response message", o.C.Unimplemented);
                  if (g > 1) throw new s.T("protocol error: received extra messages for client streaming method", o.C.Unimplemented);
                  return null === (m = null == i ? void 0 : i.onTrailer) || void 0 === m || m.call(i, h.trailer), f;
                };
              }(t, e, r);
            case n.MethodKind.BiDiStreaming:
              return function (e, t, r) {
                return function (n, s) {
                  return m(e.stream(t, r, null == s ? void 0 : s.signal, null == s ? void 0 : s.timeoutMs, null == s ? void 0 : s.headers, n, null == s ? void 0 : s.contextValues), s);
                };
              }(t, e, r);
            default:
              return null;
          }
        });
      }
      function p(e, t) {
        return d(e, t);
      }
      function m(e, t) {
        const r = function () {
          return u(this, arguments, (function* () {
            var r, n;
            const s = yield c(e);
            null === (r = null == t ? void 0 : t.onHeader) || void 0 === r || r.call(t, s.header), yield c(yield* l(a(s.message))), null === (n = null == t ? void 0 : t.onTrailer) || void 0 === n || n.call(t, s.trailer);
          }));
        }()[Symbol.asyncIterator]();
        return {
          [Symbol.asyncIterator]: () => ({
            next: () => r.next()
          })
        };
      }
    },
    14254(e, t, r) {
      "use strict";

      r.d(t, {
        X: () => i,
        s: () => s
      });
      var n = r(98106);
      function s(e) {
        const t = n.C[e];
        return "string" != typeof t ? e.toString() : t[0].toLowerCase() + t.substring(1).replace(/[A-Z]/g, e => "_" + e.toLowerCase());
      }
      let o;
      function i(e) {
        if (!o) {
          o = {};
          for (const e of Object.values(n.C)) "string" != typeof e && (o[s(e)] = e);
        }
        return o[e];
      }
    },
    82371(e, t, r) {
      "use strict";

      r.d(t, {
        lZ: () => o,
        xk: () => s
      });
      const n = /^application\/(connect\+)?(?:(json)(?:; ?charset=utf-?8)?|(proto))$|^text\/event-stream$/i;
      function s(e) {
        if ("text/event-stream" === e) return {
          stream: !0,
          binary: !0
        };
        const t = null == e ? void 0 : e.match(n);
        if (!t) return;
        return {
          stream: !!t[1],
          binary: !!t[3]
        };
      }
      function o(e) {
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
      }
      r.d(t, ["Br", 0, "application/json", "Sg", 0, "application/connect+proto", "Vs", 0, "application/proto", "aq", 0, /^application\/(?:json(?:; ?charset=utf-?8)?|proto)$/i, "jE", 0, /^application\/connect\+?(?:json(?:; ?charset=utf-?8)?|proto)$|^text\/event-stream$/i, "yU", 0, "application/connect+json"]);
    },
    63323(e, t, r) {
      "use strict";

      r.d(t, {
        Q8: () => a
      });
      var n = r(90448),
        s = r(29848),
        o = r(16090),
        i = r(98106);
      function a(e) {
        const t = new TextEncoder();
        return {
          serialize(r) {
            try {
              const o = function (e, t, r) {
                  const o = {};
                  void 0 !== t && (o.error = (0, n.gO)(t, r), e = (0, s.Pb)(e, t.metadata));
                  let i = !1;
                  const a = {};
                  return e.forEach((e, t) => {
                    i = !0, a[t] = [e];
                  }), i && (o.metadata = a), o;
                }(r.metadata, r.error, e),
                i = JSON.stringify(o);
              return t.encode(i);
            } catch (e) {
              const t = e instanceof Error ? e.message : String(e);
              throw new o.T(`failed to serialize EndStreamResponse: ${t}`, i.C.Internal);
            }
          },
          parse(e) {
            try {
              return function (e) {
                const t = new o.T("invalid end stream", i.C.Unknown);
                let r;
                try {
                  r = JSON.parse("string" == typeof e ? e : new TextDecoder().decode(e));
                } catch (e) {
                  throw t;
                }
                if ("object" != typeof r || null == r || Array.isArray(r)) throw t;
                const s = new Headers();
                if ("metadata" in r) {
                  if ("object" != typeof r.metadata || null == r.metadata || Array.isArray(r.metadata)) throw t;
                  for (const [e, n] of Object.entries(r.metadata)) {
                    if (!Array.isArray(n) || n.some(e => "string" != typeof e)) throw t;
                    for (const t of n) s.append(e, t);
                  }
                }
                return {
                  metadata: s,
                  error: "error" in r && null != r.error ? (0, n.Nn)(r.error, s, t) : void 0
                };
              }(e);
            } catch (e) {
              const t = e instanceof Error ? e.message : String(e);
              throw new o.T(`failed to parse EndStreamResponse: ${t}`, i.C.InvalidArgument);
            }
          }
        };
      }
    },
    90448(e, t, r) {
      "use strict";

      r.d(t, {
        Bm: () => d,
        Nn: () => c,
        O1: () => l,
        gO: () => u
      });
      var n = r(13342),
        s = r(98106),
        o = r(16090),
        i = r(14254),
        a = function (e, t) {
          var r = {};
          for (var n in e) Object.prototype.hasOwnProperty.call(e, n) && t.indexOf(n) < 0 && (r[n] = e[n]);
          if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
            var s = 0;
            for (n = Object.getOwnPropertySymbols(e); s < n.length; s++) t.indexOf(n[s]) < 0 && Object.prototype.propertyIsEnumerable.call(e, n[s]) && (r[n[s]] = e[n[s]]);
          }
          return r;
        };
      function c(e, t, r) {
        var s;
        if (t && new Headers(t).forEach((e, t) => r.metadata.append(t, e)), "object" != typeof e || null == e || Array.isArray(e)) throw r;
        let a = r.code;
        "code" in e && "string" == typeof e.code && (a = null !== (s = (0, i.X)(e.code)) && void 0 !== s ? s : a);
        const c = e.message;
        if (null != c && "string" != typeof c) throw r;
        const l = new o.T(null != c ? c : "", a, t);
        if ("details" in e && Array.isArray(e.details)) for (const t of e.details) {
          if (null === t || "object" != typeof t || Array.isArray(t) || "string" != typeof t.type || "string" != typeof t.value) throw r;
          try {
            l.details.push({
              type: t.type,
              value: n.protoBase64.dec(t.value),
              debug: t.debug
            });
          } catch (e) {
            throw r;
          }
        }
        return l;
      }
      function l(e, t, r) {
        let n;
        try {
          n = JSON.parse(new TextDecoder().decode(e));
        } catch (e) {
          throw r;
        }
        return c(n, t, r);
      }
      function u(e, t) {
        const r = {
          code: (0, i.s)(e.code)
        };
        return e.rawMessage.length > 0 && (r.message = e.rawMessage), e.details.length > 0 && (r.details = e.details.map(e => {
          if ("getType" in e) {
            const r = {
              type: e.getType().typeName,
              value: e.toBinary()
            };
            try {
              r.debug = e.toJson(t);
            } catch (e) {}
            return r;
          }
          return e;
        }).map(e => {
          var {
              value: t
            } = e,
            r = a(e, ["value"]);
          return Object.assign(Object.assign({}, r), {
            value: n.protoBase64.enc(t).replace(/=+$/, "")
          });
        })), r;
      }
      function d(e, t) {
        const r = new TextEncoder();
        try {
          const n = u(e, t),
            s = JSON.stringify(n);
          return r.encode(s);
        } catch (e) {
          const t = e instanceof Error ? e.message : String(e);
          throw new o.T(`failed to serialize Connect Error: ${t}`, s.C.Internal);
        }
      }
    },
    24457(e, t, r) {
      "use strict";

      r.d(t, ["Eu", 0, "Accept-Encoding", "Z_", 0, "Content-Type", "_U", 0, "Connect-Protocol-Version", "dk", 0, "Connect-Accept-Encoding", "hR", 0, "Connect-Timeout-Ms", "jL", 0, "Connect-Content-Encoding", "kq", 0, "Content-Encoding", "qs", 0, "Content-Length", "qy", 0, "User-Agent"]);
    },
    98238(e, t, r) {
      "use strict";

      r.d(t, {
        q: () => s,
        r: () => o
      });
      var n = r(98106);
      function s(e) {
        switch (e) {
          case 400:
            return n.C.Internal;
          case 401:
            return n.C.Unauthenticated;
          case 403:
            return n.C.PermissionDenied;
          case 404:
            return n.C.Unimplemented;
          case 429:
          case 502:
          case 503:
          case 504:
            return n.C.Unavailable;
          default:
            return n.C.Unknown;
        }
      }
      function o(e) {
        switch (e) {
          case n.C.Canceled:
            return 499;
          case n.C.Unknown:
            return 500;
          case n.C.InvalidArgument:
            return 400;
          case n.C.DeadlineExceeded:
            return 504;
          case n.C.NotFound:
            return 404;
          case n.C.AlreadyExists:
            return 409;
          case n.C.PermissionDenied:
            return 403;
          case n.C.ResourceExhausted:
            return 429;
          case n.C.FailedPrecondition:
            return 400;
          case n.C.Aborted:
            return 409;
          case n.C.OutOfRange:
            return 400;
          case n.C.Unimplemented:
            return 501;
          case n.C.Internal:
            return 500;
          case n.C.Unavailable:
            return 503;
          case n.C.DataLoss:
            return 500;
          case n.C.Unauthenticated:
            return 401;
          default:
            return 500;
        }
      }
    },
    68451(e, t, r) {
      "use strict";

      function n(e) {
        const t = new Headers(),
          r = new Headers();
        return e.forEach((e, n) => {
          n.toLowerCase().startsWith("trailer-") ? r.append(n.substring(8), e) : t.append(n, e);
        }), [t, r];
      }
      function s(e, t) {
        const r = new Headers(e);
        return t.forEach((e, t) => {
          r.append(`trailer-${t}`, e);
        }), r;
      }
      r.d(t, {
        E: () => s,
        z: () => n
      });
    },
    21901(e, t, r) {
      "use strict";

      r.d(t, {
        o: () => x
      });
      var n = r(13342),
        s = r(24457),
        o = r(82371);
      function i(e, t, r, i, a, c, l) {
        const u = function (e, t, r, i, a) {
          const c = new Headers(null != i ? i : {});
          return void 0 !== r && c.set(s.hR, `${r}`), c.set(s.Z_, e == n.MethodKind.Unary ? t ? o.Vs : o.Br : t ? o.Sg : o.yU), c.set(s._U, "1"), a && c.set(s.qy, "connect-es/1.6.1"), c;
        }(e, t, r, i, l);
        if (null != c) {
          const t = e == n.MethodKind.Unary ? s.kq : s.jL;
          u.set(t, c.name);
        }
        if (a.length > 0) {
          const t = e == n.MethodKind.Unary ? s.Eu : s.dk;
          u.set(t, a.map(e => e.name).join(","));
        }
        return u;
      }
      var a = r(98106),
        c = r(98238),
        l = r(16090);
      function u(e, t, r, i, u) {
        let d;
        const p = u.get(e == n.MethodKind.Unary ? s.kq : s.jL);
        if (null != p && "identity" !== p.toLowerCase() && (d = t.find(e => e.name === p), !d)) throw new l.T(`unsupported response encoding "${p}"`, a.C.Internal, u);
        return Object.assign({
          compression: d
        }, function (e, t, r, i) {
          const u = i.get(s.Z_),
            d = (0, o.xk)(u);
          if (200 !== r) {
            const t = new l.T(`HTTP ${r}`, (0, c.q)(r), i);
            if (e == n.MethodKind.Unary && d && !d.binary) return {
              isUnaryError: !0,
              unaryError: t
            };
            throw t;
          }
          const p = t,
            m = e !== n.MethodKind.Unary;
          if ((null == d ? void 0 : d.binary) !== p || d.stream !== m) throw new l.T(`unsupported content type ${u}`, void 0 === d ? a.C.Unknown : a.C.Internal, i);
          return {
            isUnaryError: !1
          };
        }(e, r, i, u));
      }
      var d = r(68451),
        p = r(90448),
        m = r(63323);
      const h = "application/";
      function f(e, t, r) {
        let o = "?connect=v1";
        const i = e.header.get(s.Z_);
        0 === (null == i ? void 0 : i.indexOf(h)) && (o += "&encoding=" + encodeURIComponent(i.slice(12)));
        const a = e.header.get(s.kq);
        null !== a && "identity" !== a && (o += "&compression=" + encodeURIComponent(a), r = !0), r && (o += "&base64=1"), o += "&message=" + function (e, t) {
          return t ? n.protoBase64.enc(e).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "") : encodeURIComponent(new TextDecoder().decode(e));
        }(t, r);
        const c = e.url + o,
          l = new Headers(e.header);
        return [s._U, s.Z_, s.qs, s.kq, s.Eu].forEach(e => l.delete(e)), Object.assign(Object.assign({}, e), {
          init: Object.assign(Object.assign({}, e.init), {
            method: "GET"
          }),
          url: c,
          header: l
        });
      }
      var g = r(29848),
        y = r(50081),
        w = r(87454),
        v = r(8850),
        _ = r(7620),
        b = r(36835),
        S = function (e) {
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
        k = function (e) {
          return this instanceof k ? (this.v = e, this) : new k(e);
        },
        I = function (e, t, r) {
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
              (r = s[e](t)).value instanceof k ? Promise.resolve(r.value.v).then(c, l) : u(o[0][2], r);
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
      function x(e) {
        return {
          async unary(t, r, o, a, c, l, m) {
            const h = (0, _.Qg)(r, e.binaryOptions, e.jsonOptions, e);
            return a = void 0 === a ? e.defaultTimeoutMs : a <= 0 ? void 0 : a, await (0, v.L)({
              interceptors: e.interceptors,
              signal: o,
              timeoutMs: a,
              req: {
                stream: !1,
                service: t,
                method: r,
                url: (0, w.j)(e.baseUrl, t, r),
                init: {},
                header: i(r.kind, e.useBinaryFormat, a, c, e.acceptCompression, e.sendCompression, !0),
                contextValues: null != m ? m : (0, b.k)(),
                message: l
              },
              next: async o => {
                var i;
                let a = h.getI(e.useBinaryFormat).serialize(o.message);
                e.sendCompression && a.byteLength > e.compressMinBytes ? (a = await e.sendCompression.compress(a), o.header.set(s.kq, e.sendCompression.name)) : o.header.delete(s.kq);
                let c;
                !0 === e.useHttpGet && r.idempotency === n.MethodIdempotency.NoSideEffects ? o = f(o, a, e.useBinaryFormat) : (c = (0, y.T$)([a]), 0 === a.length && o.header.set("Content-Length", "0"));
                const l = await e.httpClient({
                    url: o.url,
                    method: null !== (i = o.init.method) && void 0 !== i ? i : "POST",
                    header: o.header,
                    signal: o.signal,
                    body: c
                  }),
                  {
                    compression: m,
                    isUnaryError: w,
                    unaryError: v
                  } = u(r.kind, e.acceptCompression, e.useBinaryFormat, l.status, l.header),
                  [_, b] = (0, d.z)(l.header);
                let S = await (0, y.WK)(l.body, (0, y.SM)(e.readMaxBytes, l.header.get(s.qs)), {
                  propagateDownStreamError: !1
                });
                if (m && (S = await m.decompress(S, e.readMaxBytes)), w) throw (0, p.O1)(S, (0, g.Pb)(_, b), v);
                return {
                  stream: !1,
                  service: t,
                  method: r,
                  header: _,
                  message: h.getO(e.useBinaryFormat).parse(S),
                  trailer: b
                };
              }
            });
          },
          async stream(t, r, n, s, o, c, d) {
            const p = (0, _.Qg)(r, e.binaryOptions, e.jsonOptions, e),
              h = (0, m.Q8)(e.jsonOptions);
            return s = void 0 === s ? e.defaultTimeoutMs : s <= 0 ? void 0 : s, (0, v.u)({
              interceptors: e.interceptors,
              signal: n,
              timeoutMs: s,
              req: {
                stream: !0,
                service: t,
                method: r,
                url: (0, w.j)(e.baseUrl, t, r),
                init: {
                  method: "POST",
                  redirect: "error",
                  mode: "cors"
                },
                header: i(r.kind, e.useBinaryFormat, s, o, e.acceptCompression, e.sendCompression, !0),
                contextValues: null != d ? d : (0, b.k)(),
                message: c
              },
              next: async t => {
                const n = await e.httpClient({
                    url: t.url,
                    method: "POST",
                    header: t.header,
                    signal: t.signal,
                    body: (0, y.Fs)(t.message, (0, y.XO)(p.getI(e.useBinaryFormat)), (0, y.fM)(e.sendCompression, e.compressMinBytes), (0, y.yQ)(), {
                      propagateDownStreamError: !0
                    })
                  }),
                  {
                    compression: s
                  } = u(r.kind, e.acceptCompression, e.useBinaryFormat, n.status, n.header),
                  o = Object.assign(Object.assign({}, t), {
                    header: n.header,
                    trailer: new Headers(),
                    message: (0, y.Fs)(n.body, (0, y.pY)(e.readMaxBytes), (0, y.ew)(null != s ? s : null, e.readMaxBytes), (0, y.uv)(p.getO(e.useBinaryFormat), 2, h), (function (e) {
                      return I(this, arguments, (function* () {
                        var t, r, s, i;
                        let c = !1;
                        try {
                          for (var u, d = !0, p = S(e); !(t = (u = yield k(p.next())).done); d = !0) {
                            i = u.value, d = !1;
                            const e = i;
                            if (e.end) {
                              if (c) throw new l.T("protocol error: received extra EndStreamResponse", a.C.InvalidArgument);
                              if (c = !0, e.value.error) {
                                const t = e.value.error;
                                throw n.header.forEach((e, r) => {
                                  t.metadata.append(r, e);
                                }), t;
                              }
                              e.value.metadata.forEach((e, t) => o.trailer.set(t, e));
                            } else {
                              if (c) throw new l.T("protocol error: received extra message after EndStreamResponse", a.C.InvalidArgument);
                              yield yield k(e.value);
                            }
                          }
                        } catch (e) {
                          r = {
                            error: e
                          };
                        } finally {
                          try {
                            d || t || !(s = p.return) || (yield k(s.call(p)));
                          } finally {
                            if (r) throw r.error;
                          }
                        }
                        if (!c) throw new l.T("protocol error: missing EndStreamResponse", a.C.InvalidArgument);
                      }));
                    }), {
                      propagateDownStreamError: !0
                    })
                  });
                return o;
              }
            });
          }
        };
      }
    },
    71347(e, t, r) {
      "use strict";

      r.d(t, {
        xk: () => s
      });
      const n = /^application\/grpc(?:\+(?:(json)(?:; ?charset=utf-?8)?|proto))?$/i;
      function s(e) {
        const t = null == e ? void 0 : e.match(n);
        if (!t) return;
        return {
          binary: !t[1]
        };
      }
      r.d(t, ["Bp", 0, n, "q2", 0, "application/grpc+json", "y", 0, "application/grpc+proto"]);
    },
    17849(e, t, r) {
      "use strict";

      r.d(t, ["JA", 0, "Grpc-Accept-Encoding", "LB", 0, "Grpc-Encoding", "OJ", 0, "Grpc-Status", "P7", 0, "Grpc-Status-Details-Bin", "Z_", 0, "Content-Type", "hR", 0, "Grpc-Timeout", "qy", 0, "User-Agent", "vw", 0, "Grpc-Message"]);
    },
    11316(e, t, r) {
      "use strict";

      r.d(t, {
        N: () => u,
        u: () => l
      });
      var n = r(13342);
      class s extends n.Message {
        constructor(e) {
          super(), this.code = 0, this.message = "", this.details = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new s().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new s().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new s().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(s, e, t);
        }
      }
      s.runtime = n.proto3, s.typeName = "google.rpc.Status", s.fields = n.proto3.util.newFieldList(() => [{
        no: 1,
        name: "code",
        kind: "scalar",
        T: 5
      }, {
        no: 2,
        name: "message",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "details",
        kind: "message",
        T: n.Any,
        repeated: !0
      }]);
      var o = r(16090),
        i = r(29848),
        a = r(98106),
        c = r(17849);
      function l(e, t) {
        if (t) {
          if (e.set(c.OJ, t.code.toString(10)), e.set(c.vw, encodeURIComponent(t.rawMessage)), t.details.length > 0) {
            const r = new s({
              code: t.code,
              message: t.rawMessage,
              details: t.details.map(e => "getType" in e ? n.Any.pack(e) : new n.Any({
                typeUrl: `type.googleapis.com/${e.type}`,
                value: e.value
              }))
            });
            e.set(c.P7, (0, i.Zj)(r));
          }
        } else e.set(c.OJ, "0".toString());
        return e;
      }
      function u(e) {
        var t;
        const r = e.get(c.P7);
        if (null != r) {
          const t = (0, i.by)(r, s);
          if (0 == t.code) return;
          const n = new o.T(t.message, t.code, e);
          return n.details = t.details.map(e => ({
            type: e.typeUrl.substring(e.typeUrl.lastIndexOf("/") + 1),
            value: e.value
          })), n;
        }
        const n = e.get(c.OJ);
        if (null != n) {
          if ("0" === n) return;
          const r = parseInt(n, 10);
          return r in a.C ? new o.T(decodeURIComponent(null !== (t = e.get(c.vw)) && void 0 !== t ? t : ""), r, e) : new o.T(`invalid grpc-status: ${n}`, a.C.Internal, e);
        }
      }
    }