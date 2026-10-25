function X(e) {
    var n, a, s, o;
    let t;
    if ("2" == e.httpVersion) {
      let n;
      n = e.sessionManager ? e.sessionManager : new B(e.baseUrl, {
        pingIntervalMs: e.pingIntervalMs,
        pingIdleConnection: e.pingIdleConnection,
        pingTimeoutMs: e.pingTimeoutMs,
        idleConnectionTimeoutMs: e.idleConnectionTimeoutMs
      }, e.nodeOptions), t = V({
        httpVersion: "2",
        sessionProvider: () => n
      });
    } else t = V({
      httpVersion: "1.1",
      nodeOptions: e.nodeOptions
    });
    return Object.assign(Object.assign(Object.assign({}, e), {
      httpClient: t,
      useBinaryFormat: null === (n = e.useBinaryFormat) || void 0 === n || n,
      interceptors: null !== (a = e.interceptors) && void 0 !== a ? a : [],
      sendCompression: null !== (s = e.sendCompression) && void 0 !== s ? s : null,
      acceptCompression: null !== (o = e.acceptCompression) && void 0 !== o ? o : [M, b]
    }), function (e, n, a) {
      if (null != n || (n = g), null != e || (e = k), null != a || (a = 1024), n < 1 || n > g) throw new _(`writeMaxBytes ${n} must be >= 1 and <= 4294967295`, T.Internal);
      if (e < 1 || e > k) throw new _(`readMaxBytes ${e} must be >= 1 and <= 4294967295`, T.Internal);
      return {
        readMaxBytes: e,
        writeMaxBytes: n,
        compressMinBytes: a
      };
    }(e.readMaxBytes, e.writeMaxBytes, e.compressMinBytes));
  }
  var $ = a(9507);
  const z = "Content-Type",
    Q = "Content-Length",
    Z = "Content-Encoding",
    ee = "Connect-Content-Encoding",
    ne = "Accept-Encoding",
    ae = "Connect-Protocol-Version",
    se = /^application\/(connect\+)?(?:(json)(?:; ?charset=utf-?8)?|(proto))$|^text\/event-stream$/i;
  function oe(e, n, a, s, o, t, r) {
    const i = function (e, n, a, s, o) {
      const t = new Headers(null != s ? s : {});
      return void 0 !== a && t.set("Connect-Timeout-Ms", `${a}`), t.set(z, e == $.MethodKind.Unary ? n ? "application/proto" : "application/json" : n ? "application/connect+proto" : "application/connect+json"), t.set(ae, "1"), o && t.set("User-Agent", "connect-es/1.6.1"), t;
    }(e, n, a, s, r);
    if (null != t) {
      const n = e == $.MethodKind.Unary ? Z : ee;
      i.set(n, t.name);
    }
    if (o.length > 0) {
      const n = e == $.MethodKind.Unary ? ne : "Connect-Accept-Encoding";
      i.set(n, o.map(e => e.name).join(","));
    }
    return i;
  }
  function te(e, n, a, s) {
    const o = s.get(z),
      t = function (e) {
        if ("text/event-stream" === e) return {
          stream: !0,
          binary: !0
        };
        const n = null == e ? void 0 : e.match(se);
        if (!n) return;
        return {
          stream: !!n[1],
          binary: !!n[3]
        };
      }(o);
    if (200 !== a) {
      const n = new _(`HTTP ${a}`, function (e) {
        switch (e) {
          case 400:
            return T.Internal;
          case 401:
            return T.Unauthenticated;
          case 403:
            return T.PermissionDenied;
          case 404:
            return T.Unimplemented;
          case 429:
          case 502:
          case 503:
          case 504:
            return T.Unavailable;
          default:
            return T.Unknown;
        }
      }(a), s);
      if (e == $.MethodKind.Unary && t && !t.binary) return {
        isUnaryError: !0,
        unaryError: n
      };
      throw n;
    }
    const r = n,
      i = e !== $.MethodKind.Unary;
    if ((null == t ? void 0 : t.binary) !== r || t.stream !== i) throw new _(`unsupported content type ${o}`, void 0 === t ? T.Unknown : T.Internal, s);
    return {
      isUnaryError: !1
    };
  }
  function re(e, n, a, s, o) {
    let t;
    const r = o.get(e == $.MethodKind.Unary ? Z : ee);
    if (null != r && "identity" !== r.toLowerCase() && (t = n.find(e => e.name === r), !t)) throw new _(`unsupported response encoding "${r}"`, T.Internal, o);
    return Object.assign({
      compression: t
    }, te(e, a, s, o));
  }
  var ie = function (e, n) {
    var a = {};
    for (var s in e) Object.prototype.hasOwnProperty.call(e, s) && n.indexOf(s) < 0 && (a[s] = e[s]);
    if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
      var o = 0;
      for (s = Object.getOwnPropertySymbols(e); o < s.length; o++) n.indexOf(s[o]) < 0 && Object.prototype.propertyIsEnumerable.call(e, s[o]) && (a[s[o]] = e[s[o]]);
    }
    return a;
  };
  function me(e, n, a) {
    var s;
    if (n && new Headers(n).forEach((e, n) => a.metadata.append(n, e)), "object" != typeof e || null == e || Array.isArray(e)) throw a;
    let o = a.code;
    "code" in e && "string" == typeof e.code && (o = null !== (s = function (e) {
      if (!u) {
        u = {};
        for (const e of Object.values(T)) "string" != typeof e && (u[p(e)] = e);
      }
      return u[e];
    }(e.code)) && void 0 !== s ? s : o);
    const t = e.message;
    if (null != t && "string" != typeof t) throw a;
    const r = new _(null != t ? t : "", o, n);
    if ("details" in e && Array.isArray(e.details)) for (const n of e.details) {
      if (null === n || "object" != typeof n || Array.isArray(n) || "string" != typeof n.type || "string" != typeof n.value) throw a;
      try {
        r.details.push({
          type: n.type,
          value: $.protoBase64.dec(n.value),
          debug: n.debug
        });
      } catch (e) {
        throw a;
      }
    }
    return r;
  }
  function le(e, n) {
    const a = {
      code: p(e.code)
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
        a = ie(e, ["value"]);
      return Object.assign(Object.assign({}, a), {
        value: $.protoBase64.enc(n).replace(/=+$/, "")
      });
    })), a;
  }
  function de(...e) {
    const n = new Headers();
    for (const a of e) a.forEach((e, a) => {
      n.append(a, e);
    });
    return n;
  }
  function ce(e) {
    const n = new TextEncoder();
    return {
      serialize(a) {
        try {
          const s = function (e, n, a) {
              const s = {};
              void 0 !== n && (s.error = le(n, a), e = de(e, n.metadata));
              let o = !1;
              const t = {};
              return e.forEach((e, n) => {
                o = !0, t[n] = [e];
              }), o && (s.metadata = t), s;
            }(a.metadata, a.error, e),
            o = JSON.stringify(s);
          return n.encode(o);
        } catch (e) {
          const n = e instanceof Error ? e.message : String(e);
          throw new _(`failed to serialize EndStreamResponse: ${n}`, T.Internal);
        }
      },
      parse(e) {
        try {
          return function (e) {
            const n = new _("invalid end stream", T.Unknown);
            let a;
            try {
              a = JSON.parse("string" == typeof e ? e : new TextDecoder().decode(e));
            } catch (e) {
              throw n;
            }
            if ("object" != typeof a || null == a || Array.isArray(a)) throw n;
            const s = new Headers();
            if ("metadata" in a) {
              if ("object" != typeof a.metadata || null == a.metadata || Array.isArray(a.metadata)) throw n;
              for (const [e, o] of Object.entries(a.metadata)) {
                if (!Array.isArray(o) || o.some(e => "string" != typeof e)) throw n;
                for (const n of o) s.append(e, n);
              }
            }
            return {
              metadata: s,
              error: "error" in a && null != a.error ? me(a.error, s, n) : void 0
            };
          }(e);
        } catch (e) {
          const n = e instanceof Error ? e.message : String(e);
          throw new _(`failed to parse EndStreamResponse: ${n}`, T.InvalidArgument);
        }
      }
    };
  }
  const Te = "application/";
  function pe(e, n, a) {
    let s = "?connect=v1";
    const o = e.header.get(z);
    0 === (null == o ? void 0 : o.indexOf(Te)) && (s += "&encoding=" + encodeURIComponent(o.slice(12)));
    const t = e.header.get(Z);
    null !== t && "identity" !== t && (s += "&compression=" + encodeURIComponent(t), a = !0), a && (s += "&base64=1"), s += "&message=" + function (e, n) {
      return n ? $.protoBase64.enc(e).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "") : encodeURIComponent(new TextDecoder().decode(e));
    }(n, a);
    const r = e.url + s,
      i = new Headers(e.header);
    return [ae, z, Q, Z, ne].forEach(e => i.delete(e)), Object.assign(Object.assign({}, e), {
      init: Object.assign(Object.assign({}, e.init), {
        method: "GET"
      }),
      url: r,
      header: i
    });
  }
  function ue(e) {
    return new _e(e);
  }
  class _e {
    constructor(e) {
      this.readMaxBytes = e, this.header = new Uint8Array(5), this.headerView = new DataView(this.header.buffer), this.buf = [];
    }
    get byteLength() {
      return this.buf.reduce((e, n) => e + n.byteLength, 0);
    }
    decode(e) {
      this.buf.push(e);
      const n = [];
      for (;;) {
        let e = this.pop();
        if (!e) break;
        n.push(e);
      }
      return n;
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
        n = this.headerView.getUint32(1);
      return f(this.readMaxBytes, n, !0), {
        flags: e,
        data: new Uint8Array(n)
      };
    }
    cons(e) {
      const n = e.byteLength;
      if (this.byteLength < n) return !1;
      let a = 0;
      for (; a < n;) {
        const s = this.buf.shift();
        s.byteLength > n - a ? (e.set(s.subarray(0, n - a), a), this.buf.unshift(s.subarray(n - a)), a += n - a) : (e.set(s, a), a += s.byteLength);
      }
      return !0;
    }
  }
  async function ke(e, n, a) {
    let {
      flags: s,
      data: o
    } = e;
    if (!(1 & ~s)) throw new _("invalid envelope, already compressed", T.Internal);
    return n && o.byteLength >= a && (o = await n.compress(o), s |= 1), {
      data: o,
      flags: s
    };
  }
  async function ge(e, n, a) {
    let {
      flags: s,
      data: o
    } = e;
    if (!(1 & ~s)) {
      if (!n) throw new _("received compressed envelope, but do not know how to decompress", T.Internal);
      o = await n.decompress(o, a), s ^= 1;
    }
    return {
      data: o,
      flags: s
    };
  }
  function fe(e, n) {
    const a = new Uint8Array(n.length + 5);
    a.set(n, 5);
    const s = new DataView(a.buffer, a.byteOffset, a.byteLength);
    return s.setUint8(0, e), s.setUint32(1, n.length), a;
  }
  var Ee = function (e) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var n,
        a = e[Symbol.asyncIterator];
      return a ? a.call(e) : (e = "function" == typeof __values ? __values(e) : e[Symbol.iterator](), n = {}, s("next"), s("throw"), s("return"), n[Symbol.asyncIterator] = function () {
        return this;
      }, n);
      function s(a) {
        n[a] = e[a] && function (n) {
          return new Promise((function (s, o) {
            (function (e, n, a, s) {
              Promise.resolve(s).then((function (n) {
                e({
                  value: n,
                  done: a
                });
              }), n);
            })(s, o, (n = e[a](n)).done, n.value);
          }));
        };
      }
    },
    ve = function (e) {
      return this instanceof ve ? (this.v = e, this) : new ve(e);
    },
    he = function (e, n, a) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var s,
        o = a.apply(e, n || []),
        t = [];
      return s = {}, r("next"), r("throw"), r("return", (function (e) {
        return function (n) {
          return Promise.resolve(n).then(e, l);
        };
      })), s[Symbol.asyncIterator] = function () {
        return this;
      }, s;
      function r(e, n) {
        o[e] && (s[e] = function (n) {
          return new Promise((function (a, s) {
            t.push([e, n, a, s]) > 1 || i(e, n);
          }));
        }, n && (s[e] = n(s[e])));
      }
      function i(e, n) {
        try {
          (a = o[e](n)).value instanceof ve ? Promise.resolve(a.value.v).then(m, l) : d(t[0][2], a);
        } catch (e) {
          d(t[0][3], e);
        }
        var a;
      }
      function m(e) {
        i("next", e);
      }
      function l(e) {
        i("throw", e);
      }
      function d(e, n) {
        e(n), t.shift(), t.length && i(t[0][0], t[0][1]);
      }
    },
    ye = function (e) {
      var n, a;
      return n = {}, s("next"), s("throw", (function (e) {
        throw e;
      })), s("return"), n[Symbol.iterator] = function () {
        return this;
      }, n;
      function s(s, o) {
        n[s] = e[s] ? function (n) {
          return (a = !a) ? {
            value: ve(e[s](n)),
            done: !1
          } : o ? o(n) : n;
        } : o;
      }
    };
  function Ne(e, ...n) {
    return he(this, arguments, (function* () {
      var a;
      const [s, o] = function (e) {
        let n;
        "function" != typeof e[e.length - 1] && (n = e.pop());
        return [e, n];
      }(n);
      let t;
      const r = e[Symbol.asyncIterator]();
      let i = {
        [Symbol.asyncIterator]: () => r
      };
      !0 === (null == o ? void 0 : o.propagateDownStreamError) && (i = t = Me(i));
      for (const e of s) i = e(i);
      const m = i[Symbol.asyncIterator]();
      try {
        for (;;) {
          const e = yield ve(m.next());
          if (!0 === e.done) break;
          if (t) try {
            yield yield ve(e.value);
          } catch (e) {
            throw yield ve(t.abort(e)), e;
          } else yield yield ve(e.value);
        }
      } finally {
        !0 === (null == o ? void 0 : o.propagateDownStreamError) && (null === (a = r.return) || void 0 === a || a.call(r).catch(() => {}));
      }
    }));
  }
  function Se(e, n, a) {
    return void 0 === n || void 0 === a ? function (n) {
      return he(this, arguments, (function* () {
        var a, s, o, t;
        try {
          for (var r, i = !0, m = Ee(n); !(a = (r = yield ve(m.next())).done); i = !0) {
            t = r.value, i = !1;
            const n = t,
              a = e.serialize(n);
            yield yield ve({
              flags: 0,
              data: a
            });
          }
        } catch (e) {
          s = {
            error: e
          };
        } finally {
          try {
            i || a || !(o = m.return) || (yield ve(o.call(m)));
          } finally {
            if (s) throw s.error;
          }
        }
      }));
    } : function (s) {
      return he(this, arguments, (function* () {
        var o, t, r, i;
        try {
          for (var m, l = !0, d = Ee(s); !(o = (m = yield ve(d.next())).done); l = !0) {
            i = m.value, l = !1;
            const s = i;
            let o,
              t = 0;
            s.end ? (t |= n, o = a.serialize(s.value)) : o = e.serialize(s.value), yield yield ve({
              flags: t,
              data: o
            });
          }
        } catch (e) {
          t = {
            error: e
          };
        } finally {
          try {
            l || o || !(r = d.return) || (yield ve(r.call(d)));
          } finally {
            if (t) throw t.error;
          }
        }
      }));
    };
  }
  function Ie(e, n, a) {
    return a && void 0 !== n ? function (s) {
      return he(this, arguments, (function* () {
        var o, t, r, i;
        try {
          for (var m, l = !0, d = Ee(s); !(o = (m = yield ve(d.next())).done); l = !0) {
            i = m.value, l = !1;
            const {
              flags: s,
              data: o
            } = i;
            (s & n) === n ? yield yield ve({
              value: a.parse(o),
              end: !0
            }) : yield yield ve({
              value: e.parse(o),
              end: !1
            });
          }
        } catch (e) {
          t = {
            error: e
          };
        } finally {
          try {
            l || o || !(r = d.return) || (yield ve(r.call(d)));
          } finally {
            if (t) throw t.error;
          }
        }
      }));
    } : function (s) {
      return he(this, arguments, (function* () {
        var o, t, r, i;
        try {
          for (var m, l = !0, d = Ee(s); !(o = (m = yield ve(d.next())).done); l = !0) {
            i = m.value, l = !1;
            const {
              flags: s,
              data: o
            } = i;
            if (void 0 === n || (s & n) !== n) yield yield ve(e.parse(o));else if (null === a) throw new _("unexpected end flag", T.InvalidArgument);
          }
        } catch (e) {
          t = {
            error: e
          };
        } finally {
          try {
            l || o || !(r = d.return) || (yield ve(r.call(d)));
          } finally {
            if (t) throw t.error;
          }
        }
      }));
    };
  }
  function Re(e, n) {
    return function (a) {
      return he(this, arguments, (function* () {
        var s, o, t, r;
        try {
          for (var i, m = !0, l = Ee(a); !(s = (i = yield ve(l.next())).done); m = !0) {
            r = i.value, m = !1;
            const a = r;
            yield yield ve(yield ve(ke(a, e, n)));
          }
        } catch (e) {
          o = {
            error: e
          };
        } finally {
          try {
            m || s || !(t = l.return) || (yield ve(t.call(l)));
          } finally {
            if (o) throw o.error;
          }
        }
      }));
    };
  }
  function Ce(e, n) {
    return function (a) {
      return he(this, arguments, (function* () {
        var s, o, t, r;
        try {
          for (var i, m = !0, l = Ee(a); !(s = (i = yield ve(l.next())).done); m = !0) {
            r = i.value, m = !1;
            const a = r;
            yield yield ve(yield ve(ge(a, e, n)));
          }
        } catch (e) {
          o = {
            error: e
          };
        } finally {
          try {
            m || s || !(t = l.return) || (yield ve(t.call(l)));
          } finally {
            if (o) throw o.error;
          }
        }
      }));
    };
  }
  async function Oe(e, n, a) {
    var s, o, t, r, i, m, l, d;
    const [c, p] = function (e) {
      if (null == e) return [!1, 0];
      const n = "string" == typeof e ? parseInt(e, 10) : e;
      if (!Number.isSafeInteger(n) || n < 0) return [!1, n];
      return [!0, n];
    }(a);
    if (c) {
      p > n && f(n, p, !0);
      const a = new Uint8Array(p);
      let i = 0;
      try {
        for (var u, k = !0, g = Ee(e); !(s = (u = await g.next()).done); k = !0) {
          r = u.value, k = !1;
          const e = r;
          if (i + e.byteLength > p) throw new _(`protocol error: promised ${p} bytes, received ${i + e.byteLength}`, T.InvalidArgument);
          a.set(e, i), i += e.byteLength;
        }
      } catch (e) {
        o = {
          error: e
        };
      } finally {
        try {
          k || s || !(t = g.return) || (await t.call(g));
        } finally {
          if (o) throw o.error;
        }
      }
      if (i < p) throw new _(`protocol error: promised ${p} bytes, received ${i}`, T.InvalidArgument);
      return a;
    }
    const E = [];
    let v = 0;
    try {
      for (var h, y = !0, N = Ee(e); !(i = (h = await N.next()).done); y = !0) {
        d = h.value, y = !1;
        const e = d;
        v += e.byteLength, f(n, v), E.push(e);
      }
    } catch (e) {
      m = {
        error: e
      };
    } finally {
      try {
        y || i || !(l = N.return) || (await l.call(N));
      } finally {
        if (m) throw m.error;
      }
    }
    const S = new Uint8Array(v);
    let I = 0;
    for (let e = E.shift(); e; e = E.shift()) S.set(e, I), I += e.byteLength;
    return S;
  }
  function Me(e) {
    const n = e[Symbol.asyncIterator]();
    if (void 0 === n.throw) throw new Error("AsyncIterable does not implement throw");
    const a = n;
    let s,
      o,
      t = {
        next: () => (o = a.next().finally(() => {
          o = void 0;
        }), o),
        throw: e => a.throw(e)
      };
    void 0 !== n.return && (t = Object.assign(Object.assign({}, t), {
      return: e => a.return(e)
    }));
    let r = !1;
    return {
      abort(e) {
        if (s) return s.state;
        const n = () => a.throw(e).then(e => !0 === e.done ? "completed" : "caught", () => "rethrown");
        return o ? (s = {
          reason: e,
          state: o.then(n, n)
        }, s.state) : (s = {
          reason: e,
          state: n()
        }, s.state);
      },
      [Symbol.asyncIterator]() {
        if (r) throw new Error("AsyncIterable cannot be re-used");
        return r = !0, t;
      }
    };
  }
  function be(e) {
    return he(this, arguments, (function* () {
      yield ve(yield* ye(Ee(e)));
    }));
  }
  function De(e, n, a) {
    const s = "string" == typeof n ? n : n.typeName,
      o = "string" == typeof a ? a : a.name;
    return e.toString().replace(/\/?$/, `/${s}/${o}`);
  }
  function Pe(e, n) {
    var a;
    return null !== (a = null == n ? void 0 : n.concat().reverse().reduce((e, n) => n(e), e)) && void 0 !== a ? a : e;
  }
  function Ae(e, n) {
    return n instanceof e ? n : new e(n);
  }
  function we(e, n) {
    function a(n) {
      return !0 === n.done ? n : {
        done: n.done,
        value: Ae(e, n.value)
      };
    }
    return {
      [Symbol.asyncIterator]() {
        const e = n[Symbol.asyncIterator](),
          s = {
            next: () => e.next().then(a)
          };
        return void 0 !== e.throw && (s.throw = n => e.throw(n).then(a)), void 0 !== e.return && (s.return = n => e.return(n).then(a)), s;
      }
    };
  }
  function Fe(e) {
    const {
        signal: n,
        cleanup: a
      } = function (e) {
        const n = new AbortController(),
          a = () => {
            n.abort(new _("the operation timed out", T.DeadlineExceeded));
          };
        let s;
        return void 0 !== e && (e <= 0 ? a() : s = setTimeout(a, e)), {
          signal: n.signal,
          cleanup: () => clearTimeout(s)
        };
      }(e.timeoutMs),
      s = function (...e) {
        const n = new AbortController(),
          a = e.filter(e => void 0 !== e).concat(n.signal);
        for (const e of a) {
          if (e.aborted) {
            s.apply(e);
            break;
          }
          e.addEventListener("abort", s);
        }
        function s() {
          n.signal.aborted || n.abort(x(this));
          for (const e of a) e.removeEventListener("abort", s);
        }
        return n;
      }(e.signal, n);
    return [s.signal, function (e) {
      const o = _.from(n.aborted ? x(n) : e);
      return s.abort(o), a(), Promise.reject(o);
    }, function () {
      a(), s.abort();
    }];
  }
  function Le(e, n, a, s) {
    const o = Ue(xe(e.I, n), s),
      t = Ue(Be(e.I, a), s),
      r = Ue(xe(e.O, n), s),
      i = Ue(Be(e.O, a), s);
    return {
      getI: e => e ? o : t,
      getO: e => e ? r : i
    };
  }
  function Ue(e, n) {
    return {
      serialize(a) {
        const s = e.serialize(a);
        return function (e, n) {
          if (n > e) throw new _(`message size ${n} is larger than configured writeMaxBytes ${e}`, T.ResourceExhausted);
        }(n.writeMaxBytes, s.byteLength), s;
      },
      parse: a => (f(n.readMaxBytes, a.byteLength, !0), e.parse(a))
    };
  }
  function xe(e, n) {
    return {
      parse(a) {
        try {
          return e.fromBinary(a, n);
        } catch (e) {
          const n = e instanceof Error ? e.message : String(e);
          throw new _(`parse binary: ${n}`, T.Internal);
        }
      },
      serialize(e) {
        try {
          return e.toBinary(n);
        } catch (e) {
          const n = e instanceof Error ? e.message : String(e);
          throw new _(`serialize binary: ${n}`, T.Internal);
        }
      }
    };
  }
  function Be(e, n) {
    var a, s;
    const o = null !== (a = null == n ? void 0 : n.textEncoder) && void 0 !== a ? a : new TextEncoder(),
      t = null !== (s = null == n ? void 0 : n.textDecoder) && void 0 !== s ? s : new TextDecoder(),
      r = function (e) {
        var n;
        const a = Object.assign({}, e);
        return null !== (n = a.ignoreUnknownFields) && void 0 !== n || (a.ignoreUnknownFields = !0), a;
      }(n);
    return {
      parse(n) {
        try {
          const a = t.decode(n);
          return e.fromJsonString(a, r);
        } catch (e) {
          throw _.from(e, T.InvalidArgument);
        }
      },
      serialize(e) {
        try {
          const n = e.toJsonString(r);
          return o.encode(n);
        } catch (e) {
          throw _.from(e, T.Internal);
        }
      }
    };
  }
  function Ge() {
    return {
      get(e) {
        return e.id in this ? this[e.id] : e.defaultValue;
      },
      set(e, n) {
        return this[e.id] = n, this;
      },
      delete(e) {
        return delete this[e.id], this;
      }
    };
  }
  var qe = function (e) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var n,
        a = e[Symbol.asyncIterator];
      return a ? a.call(e) : (e = "function" == typeof __values ? __values(e) : e[Symbol.iterator](), n = {}, s("next"), s("throw"), s("return"), n[Symbol.asyncIterator] = function () {
        return this;
      }, n);
      function s(a) {
        n[a] = e[a] && function (n) {
          return new Promise((function (s, o) {
            (function (e, n, a, s) {
              Promise.resolve(s).then((function (n) {
                e({
                  value: n,
                  done: a
                });
              }), n);
            })(s, o, (n = e[a](n)).done, n.value);
          }));
        };
      }
    },
    Ye = function (e) {
      return this instanceof Ye ? (this.v = e, this) : new Ye(e);
    },
    Ve = function (e, n, a) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var s,
        o = a.apply(e, n || []),
        t = [];
      return s = {}, r("next"), r("throw"), r("return", (function (e) {
        return function (n) {
          return Promise.resolve(n).then(e, l);
        };
      })), s[Symbol.asyncIterator] = function () {
        return this;
      }, s;
      function r(e, n) {
        o[e] && (s[e] = function (n) {
          return new Promise((function (a, s) {
            t.push([e, n, a, s]) > 1 || i(e, n);
          }));
        }, n && (s[e] = n(s[e])));
      }
      function i(e, n) {
        try {
          (a = o[e](n)).value instanceof Ye ? Promise.resolve(a.value.v).then(m, l) : d(t[0][2], a);
        } catch (e) {
          d(t[0][3], e);
        }
        var a;
      }
      function m(e) {
        i("next", e);
      }
      function l(e) {
        i("throw", e);
      }
      function d(e, n) {
        e(n), t.shift(), t.length && i(t[0][0], t[0][1]);
      }
    };