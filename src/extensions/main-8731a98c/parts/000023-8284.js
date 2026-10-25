8284(e, t, n) {
      "use strict";

      const {
          createPublicKey: r,
          createSecretKey: o
        } = n(7598),
        {
          isRegExp: i
        } = n(7975).types,
        s = n(6188),
        a = n(3017),
        {
          hsAlgorithms: u,
          verifySignature: l,
          detectPublicKeyAlgorithms: c
        } = n(5587),
        p = n(2616),
        {
          TokenError: d
        } = n(3470),
        {
          getAsyncKey: f,
          ensurePromiseCallback: m,
          hashToken: h
        } = n(6925);
      function g(e, t) {
        return e === t;
      }
      function y(e, t) {
        for (const n of e) if (t.includes(n)) return;
        throw new d(d.codes.invalidKey, `Invalid public key provided for algorithms ${e.join(", ")}.`);
      }
      function T(e, t) {
        if ("string" == typeof e && (e = Buffer.from(e, "utf-8")), t && 0 === e.length) throw new d(d.codes.invalidKey, "The key cannot be an empty string or buffer.");
        return t ? o(e) : r(e);
      }
      function w(e) {
        return i(e) || e instanceof RegExp;
      }
      function E(e, t) {
        const n = Array.isArray(e) ? e : [e];
        for (const e of n) w(e) && !a(e) && process.emitWarning(`The ${t} option contains an unsafe RegExp ${e} that may cause a ReDoS attack. Please review it. See https://github.com/nearform/fast-jwt/security/advisories/GHSA-cjw9-ghj4-fwxf for details.`, {
          code: "FAST_JWT_UNSAFE_REGEXP"
        });
      }
      function v(e) {
        return Array.isArray(e) || (e = [e]), e.filter(e => e).map(e => w(e) ? {
          test: t => {
            try {
              e.lastIndex = 0;
            } catch {}
            return e.test(t);
          }
        } : e && "function" == typeof e.test ? e : {
          test: g.bind(null, e)
        });
      }
      function b({
        cache: e,
        token: t,
        cacheTTL: n,
        payload: r,
        ignoreExpiration: o,
        ignoreNotBefore: i,
        maxAge: s,
        clockTimestamp: a = Date.now(),
        clockTolerance: u,
        errorCacheTTL: l,
        cacheKeyBuilder: c
      }, p) {
        if (!e) return p;
        const f = [p, 0, 0];
        if (p instanceof d) {
          const n = "function" == typeof l ? l(p) : l;
          return f[2] = a + u + n, e.set(c(t), f), p;
        }
        r && "number" == typeof r.iat && (f[1] = i || "number" != typeof r.nbf ? 0 : 1e3 * r.nbf - u, o || ("number" == typeof r.exp ? f[2] = 1e3 * r.exp + u : s && (f[2] = 1e3 * r.iat + s + u)));
        const m = a + u + n;
        return f[2] = 0 === f[2] ? m : Math.min(f[2], m), e.set(c(t), f), p;
      }
      function _(e, t, n, r, o) {
        const i = n ? `The ${t} claim must be a ${o} or an array of ${o}s.` : `The ${t} claim must be a ${o}.`;
        if (r && !n) throw new d(d.codes.invalidClaimValue, i);
        if (e.map(e => typeof e).some(e => e !== o)) throw new d(d.codes.invalidClaimType, i);
      }
      function S(e, t, n, r) {
        const o = r ? `None of ${t} claim values are allowed.` : `The ${t} claim value is not allowed.`;
        if (!e.some(e => n.some(t => t.test(e)))) throw new d(d.codes.invalidClaimValue, o);
      }
      function N(e, t, n, r, o, i) {
        const s = 1e3 * e + (t || 0);
        if (!(r ? n >= s : n <= s)) throw new d(d.codes[o], `The token ${i} at ${new Date(s).toISOString()}.`);
      }
      const k = new Set(["alg", "jku", "jwk", "kid", "x5u", "x5c", "x5t", "x5t#S256", "typ", "cty", "crit"]);
      function I(e, {
        input: t,
        header: n,
        payload: r,
        signature: o
      }, {
        validators: i,
        allowedAlgorithms: s,
        checkTyp: a,
        clockTimestamp: u,
        requiredClaims: c,
        allowedCritHeaders: p
      }) {
        const f = e instanceof Buffer ? e.length : !!e;
        if (f && !o) throw new d(d.codes.missingSignature, "The token signature is missing.");
        if (!f && o) throw new d(d.codes.missingKey, "The key option is missing.");
        if (function (e, t, n, r, o) {
          if (!o.includes(t.alg)) throw new d(d.codes.invalidAlgorithm, "The token algorithm is invalid.");
          if (n && !l(t.alg, r, e, n)) throw new d(d.codes.invalidSignature, "The token signature is invalid.");
        }(t, n, o, e, s), function (e, t) {
          if (!e.crit) return;
          if (!Array.isArray(e.crit) || 0 === e.crit.length) throw new d(d.codes.invalidCritHeader, "The crit header must be a non-empty array.");
          const n = new Set();
          for (const r of e.crit) {
            if ("string" != typeof r) throw new d(d.codes.invalidCritHeader, "Each crit entry must be a string.");
            if (k.has(r)) throw new d(d.codes.invalidCritHeader, `The crit header must not contain the standard header parameter name "${r}".`);
            if (n.has(r)) throw new d(d.codes.invalidCritHeader, `Duplicate entry "${r}" in crit header.`);
            if (n.add(r), !t.has(r)) throw new d(d.codes.invalidCritHeader, `Critical extension "${r}" is not supported.`);
            if (!(r in e)) throw new d(d.codes.invalidCritHeader, `Critical extension "${r}" is listed in crit but is not present in the header.`);
          }
        }(n, p), a && ("string" != typeof n.typ || a !== n.typ.toLowerCase().replace(/^application\//, ""))) throw new d(d.codes.invalidType, "Invalid typ.");
        if (c) for (const e of c) if (!(e in r)) throw new d(d.codes.missingRequiredClaim, `The ${e} claim is required.`);
        const m = u || Date.now();
        for (const {
          type: e,
          claim: t,
          allowed: n,
          array: o,
          modifier: s,
          greater: a,
          errorCode: u,
          errorVerb: l
        } of i) {
          const i = r[t],
            c = Array.isArray(i),
            p = c ? i : [i];
          t in r && (_(p, t, o, c, "date" === e ? "number" : "string"), "date" === e ? N(i, s, m, a, u, l) : S(p, t, n, c));
        }
      }
      function O({
        key: e,
        allowedAlgorithms: t,
        complete: n,
        cacheTTL: r,
        checkTyp: o,
        clockTimestamp: i,
        clockTolerance: s,
        ignoreExpiration: a,
        ignoreNotBefore: l,
        maxAge: p,
        isAsync: h,
        validators: g,
        decode: w,
        cache: E,
        requiredClaims: v,
        allowedCritHeaders: _,
        errorCacheTTL: S,
        cacheKeyBuilder: N
      }, k, O) {
        const [P, M] = h ? m(O) : [];
        if (!(k instanceof Buffer) && "string" != typeof k) {
          const e = new d(d.codes.invalidType, "The token must be a string or a buffer.");
          if (P) return P(e), M;
          throw e;
        }
        if (E) {
          const [e, t, n] = E.get(N(k)) || [void 0, 0, 0],
            r = i || Date.now();
          if (void 0 !== e && (0 === t || r < t && "FAST_JWT_INACTIVE" === e.code || r >= t && "FAST_JWT_INACTIVE" !== e.code) && (0 === n || r <= n)) return function (e, t, n) {
            if (e instanceof d) {
              if (!t) throw e;
              t(e);
            } else {
              if (!t) return e;
              t(null, e);
            }
            return n;
          }(e, P, M);
        }
        let F;
        try {
          F = w(k);
        } catch (e) {
          if (P) return P(e), M;
          throw e;
        }
        const {
            header: R,
            payload: D,
            signature: A,
            input: B
          } = F,
          U = {
            cache: E,
            token: k,
            cacheTTL: r,
            errorCacheTTL: S,
            ignoreExpiration: a,
            ignoreNotBefore: l,
            maxAge: p,
            clockTimestamp: i,
            clockTolerance: s,
            payload: D,
            cacheKeyBuilder: N
          },
          J = {
            validators: g,
            allowedAlgorithms: t,
            checkTyp: o,
            clockTimestamp: i,
            clockTolerance: s,
            requiredClaims: v,
            allowedCritHeaders: _
          };
        if (!P) try {
          return I(e, F, J), b(U, n ? {
            header: R,
            payload: D,
            signature: A,
            input: B
          } : D);
        } catch (e) {
          throw b(U, e);
        }
        return f(e, {
          header: R,
          payload: D,
          signature: A
        }, (e, r) => {
          if (e) return P(b(U, d.wrap(e, d.codes.keyFetchingError, "Cannot fetch key.")));
          if ("string" == typeof r) r = Buffer.from(r, "utf-8");else if (!(r instanceof Buffer)) return P(b(U, new d(d.codes.keyFetchingError, "The key returned from the callback must be a string or a buffer containing a secret or a public key.")));
          try {
            const e = c(r);
            J.allowedAlgorithms.length ? y(t, e) : J.allowedAlgorithms = e, I(r = T(r, e[0] === u[0]), F, J);
          } catch (e) {
            return P(b(U, e));
          }
          P(null, b(U, n ? {
            header: R,
            payload: D,
            signature: A,
            input: k
          } : D));
        }), M;
      }
      e.exports = function (e) {
        let {
          key: t,
          algorithms: n,
          complete: r,
          cache: o,
          cacheTTL: i,
          errorCacheTTL: a,
          checkTyp: l,
          clockTimestamp: f,
          clockTolerance: m,
          ignoreExpiration: g,
          ignoreNotBefore: w,
          maxAge: b,
          allowedJti: _,
          allowedAud: S,
          allowedIss: N,
          allowedSub: k,
          allowedNonce: I,
          requiredClaims: P,
          allowedCritHeaders: M,
          cacheKeyBuilder: F
        } = {
          cacheTTL: 6e5,
          clockTolerance: 0,
          errorCacheTTL: -1,
          cacheKeyBuilder: h,
          ...e
        };
        Array.isArray(n) || (n = []);
        const R = typeof t;
        if (n.length > 0 && n.every(e => "none" === e)) {
          if (t) throw new d(d.codes.invalidOption, 'The key option must not be provided when the only allowed algorithm is "none".');
        } else {
          if ("string" !== R && "object" !== R && "function" !== R) throw new d(d.codes.invalidOption, "The key option must be a string, a buffer or a function returning the algorithm secret or public key.");
          if (!t && "function" !== R) throw new d(d.codes.invalidKey, 'The key option is required unless the only allowed algorithm is "none".');
        }
        if (t && "function" !== R) {
          const e = c(t, n);
          n.length ? y(n, e) : n = e, t = T(t, u.includes(e[0]));
        }
        if (void 0 !== f && ("number" != typeof f || !Number.isFinite(f) || f < 0)) throw new d(d.codes.invalidOption, "The clockTimestamp option must be a finite, non-negative number.");
        if (void 0 !== m && ("number" != typeof m || !Number.isFinite(m) || m < 0)) throw new d(d.codes.invalidOption, "The clockTolerance option must be a finite, non-negative number.");
        if (void 0 !== i && ("number" != typeof i || Number.isNaN(i) || i < 0)) throw new d(d.codes.invalidOption, "The cacheTTL option must be a non-negative number.");
        if (a && "function" != typeof a && "number" != typeof a || a < -1) throw new d(d.codes.invalidOption, "The errorCacheTTL option must be a number greater than -1 or a function.");
        if (P && !Array.isArray(P)) throw new d(d.codes.invalidOption, "The requiredClaims option must be an array.");
        if (_ && E(_, "allowedJti"), S && E(S, "allowedAud"), N && E(N, "allowedIss"), k && E(k, "allowedSub"), I && E(I, "allowedNonce"), void 0 !== M && (!Array.isArray(M) || M.some(e => "string" != typeof e || 0 === e.length))) throw new d(d.codes.invalidOption, "The allowedCritHeaders option must be an array of strings.");
        const D = new Set(M || []),
          A = function (e) {
            const t = parseInt(!0 === e ? 1e3 : e, 10);
            return t > 0 ? new s(t) : null;
          }(o);
        A && e?.cacheKeyBuilder && process.emitWarning("A custom cacheKeyBuilder is in use with caching enabled. Cache key collisions can lead to identity/authorization bypass. Make sure your cacheKeyBuilder generates unique keys for different tokens. See https://github.com/nearform/fast-jwt/security/advisories/GHSA-rp9m-7r4c-75qg", {
          code: "FAST_JWT_CACHE_KEY_BUILDER_SECURITY_RISK"
        });
        const B = [];
        w || B.push({
          type: "date",
          claim: "nbf",
          errorCode: "inactive",
          errorVerb: "will be active",
          greater: !0,
          modifier: -m
        }), g || B.push({
          type: "date",
          claim: "exp",
          errorCode: "expired",
          errorVerb: "has expired",
          modifier: +m
        }), "number" == typeof b && B.push({
          type: "date",
          claim: "iat",
          errorCode: "expired",
          errorVerb: "has expired",
          modifier: b
        }), _ && B.push({
          type: "string",
          claim: "jti",
          allowed: v(_)
        }), S && B.push({
          type: "string",
          claim: "aud",
          allowed: v(S),
          array: !0
        }), N && B.push({
          type: "string",
          claim: "iss",
          allowed: v(N)
        }), k && B.push({
          type: "string",
          claim: "sub",
          allowed: v(k)
        }), I && B.push({
          type: "string",
          claim: "nonce",
          allowed: v(I)
        });
        const U = {
            key: t,
            allowedAlgorithms: n,
            complete: r,
            cacheTTL: i,
            errorCacheTTL: a,
            checkTyp: l ? l.toLowerCase().replace(/^application\//, "") : null,
            clockTimestamp: f,
            clockTolerance: m,
            ignoreExpiration: g,
            ignoreNotBefore: w,
            maxAge: b,
            isAsync: "function" === R,
            validators: B,
            decode: p({
              complete: !0
            }),
            cache: A,
            requiredClaims: P,
            allowedCritHeaders: D,
            cacheKeyBuilder: F
          },
          J = O.bind(null, U);
        return J.cache = U.cache, J;
      };
    },
    1505(e, t, n) {
      try {
        var r = n(9023);
        if ("function" != typeof r.inherits) throw "";
        e.exports = r.inherits;
      } catch (t) {
        e.exports = n(778);
      }
    },
    778(e) {
      "function" == typeof Object.create ? e.exports = function (e, t) {
        t && (e.super_ = t, e.prototype = Object.create(t.prototype, {
          constructor: {
            value: e,
            enumerable: !1,
            writable: !0,
            configurable: !0
          }
        }));
      } : e.exports = function (e, t) {
        if (t) {
          e.super_ = t;
          var n = function () {};
          n.prototype = t.prototype, e.prototype = new n(), e.prototype.constructor = e;
        }
      };
    },
    1027(e) {
      function t(e, t) {
        if (!e) throw new Error(t || "Assertion failed");
      }
      e.exports = t, t.equal = function (e, t, n) {
        if (e != t) throw new Error(n || "Assertion failed: " + e + " != " + t);
      };
    },
    6188(e, t, n) {
      var r = n(1969),
        o = n(3333),
        i = n(687),
        s = n(2087);
      function a(e, t, n) {
        if (arguments.length < 2 && (n = e, e = null, t = null), this.capacity = n, "number" != typeof this.capacity || this.capacity <= 0) throw new Error("mnemonist/lru-cache: capacity should be positive number.");
        if (!isFinite(this.capacity) || Math.floor(this.capacity) !== this.capacity) throw new Error("mnemonist/lru-cache: capacity should be a finite positive integer.");
        var r = i.getPointerArray(n);
        this.forward = new r(n), this.backward = new r(n), this.K = "function" == typeof e ? new e(n) : new Array(n), this.V = "function" == typeof t ? new t(n) : new Array(n), this.size = 0, this.head = 0, this.tail = 0, this.items = {};
      }
      a.prototype.clear = function () {
        this.size = 0, this.head = 0, this.tail = 0, this.items = {};
      }, a.prototype.splayOnTop = function (e) {
        var t = this.head;
        if (this.head === e) return this;
        var n = this.backward[e],
          r = this.forward[e];
        return this.tail === e ? this.tail = n : this.backward[r] = n, this.forward[n] = r, this.backward[t] = e, this.head = e, this.forward[e] = t, this;
      }, a.prototype.set = function (e, t) {
        var n = this.items[e];
        if (void 0 !== n) return this.splayOnTop(n), void (this.V[n] = t);
        this.size < this.capacity ? n = this.size++ : (n = this.tail, this.tail = this.backward[n], delete this.items[this.K[n]]), this.items[e] = n, this.K[n] = e, this.V[n] = t, this.forward[n] = this.head, this.backward[this.head] = n, this.head = n;
      }, a.prototype.setpop = function (e, t) {
        var n = null,
          r = null,
          o = this.items[e];
        return void 0 !== o ? (this.splayOnTop(o), n = this.V[o], this.V[o] = t, {
          evicted: !1,
          key: e,
          value: n
        }) : (this.size < this.capacity ? o = this.size++ : (o = this.tail, this.tail = this.backward[o], n = this.V[o], r = this.K[o], delete this.items[r]), this.items[e] = o, this.K[o] = e, this.V[o] = t, this.forward[o] = this.head, this.backward[this.head] = o, this.head = o, r ? {
          evicted: !0,
          key: r,
          value: n
        } : null);
      }, a.prototype.has = function (e) {
        return e in this.items;
      }, a.prototype.get = function (e) {
        var t = this.items[e];
        if (void 0 !== t) return this.splayOnTop(t), this.V[t];
      }, a.prototype.peek = function (e) {
        var t = this.items[e];
        if (void 0 !== t) return this.V[t];
      }, a.prototype.forEach = function (e, t) {
        t = arguments.length > 1 ? t : this;
        for (var n = 0, r = this.size, o = this.head, i = this.K, s = this.V, a = this.forward; n < r;) e.call(t, s[o], i[o], this), o = a[o], n++;
      }, a.prototype.keys = function () {
        var e = 0,
          t = this.size,
          n = this.head,
          o = this.K,
          i = this.forward;
        return new r((function () {
          if (e >= t) return {
            done: !0
          };
          var r = o[n];
          return ++e < t && (n = i[n]), {
            done: !1,
            value: r
          };
        }));
      }, a.prototype.values = function () {
        var e = 0,
          t = this.size,
          n = this.head,
          o = this.V,
          i = this.forward;
        return new r((function () {
          if (e >= t) return {
            done: !0
          };
          var r = o[n];
          return ++e < t && (n = i[n]), {
            done: !1,
            value: r
          };
        }));
      }, a.prototype.entries = function () {
        var e = 0,
          t = this.size,
          n = this.head,
          o = this.K,
          i = this.V,
          s = this.forward;
        return new r((function () {
          if (e >= t) return {
            done: !0
          };
          var r = o[n],
            a = i[n];
          return ++e < t && (n = s[n]), {
            done: !1,
            value: [r, a]
          };
        }));
      }, "undefined" != typeof Symbol && (a.prototype[Symbol.iterator] = a.prototype.entries), a.prototype.inspect = function () {
        for (var e, t = new Map(), n = this.entries(); !(e = n.next()).done;) t.set(e.value[0], e.value[1]);
        return Object.defineProperty(t, "constructor", {
          value: a,
          enumerable: !1
        }), t;
      }, "undefined" != typeof Symbol && (a.prototype[Symbol.for("nodejs.util.inspect.custom")] = a.prototype.inspect), a.from = function (e, t, n, r) {
        if (arguments.length < 2) {
          if ("number" != typeof (r = s.guessLength(e))) throw new Error("mnemonist/lru-cache.from: could not guess iterable length. Please provide desired capacity as last argument.");
        } else 2 === arguments.length && (r = t, t = null, n = null);
        var i = new a(t, n, r);
        return o(e, (function (e, t) {
          i.set(t, e);
        })), i;
      }, e.exports = a;
    },
    2087(e, t, n) {
      var r = n(3333),
        o = n(687);
      function i(e) {
        return "number" == typeof e.length ? e.length : "number" == typeof e.size ? e.size : void 0;
      }
      t.isArrayLike = function (e) {
        return Array.isArray(e) || o.isTypedArray(e);
      }, t.guessLength = i, t.toArray = function (e) {
        var t = i(e),
          n = "number" == typeof t ? new Array(t) : [],
          o = 0;
        return r(e, (function (e) {
          n[o++] = e;
        })), n;
      }, t.toArrayWithIndices = function (e) {
        var t = i(e),
          n = "number" == typeof t ? o.getPointerArray(t) : Array,
          s = "number" == typeof t ? new Array(t) : [],
          a = "number" == typeof t ? new n(t) : [],
          u = 0;
        return r(e, (function (e) {
          s[u] = e, a[u] = u++;
        })), [s, a];
      };
    },
    687(e, t) {
      var n = Math.pow(2, 8) - 1,
        r = Math.pow(2, 16) - 1,
        o = Math.pow(2, 32) - 1,
        i = Math.pow(2, 7) - 1,
        s = Math.pow(2, 15) - 1,
        a = Math.pow(2, 31) - 1;
      t.getPointerArray = function (e) {
        var t = e - 1;
        if (t <= n) return Uint8Array;
        if (t <= r) return Uint16Array;
        if (t <= o) return Uint32Array;
        throw new Error("mnemonist: Pointer Array of size > 4294967295 is not supported.");
      }, t.getSignedPointerArray = function (e) {
        var t = e - 1;
        return t <= i ? Int8Array : t <= s ? Int16Array : t <= a ? Int32Array : Float64Array;
      }, t.getNumberType = function (e) {
        return e === (0 | e) ? -1 === Math.sign(e) ? e <= 127 && e >= -128 ? Int8Array : e <= 32767 && e >= -32768 ? Int16Array : Int32Array : e <= 255 ? Uint8Array : e <= 65535 ? Uint16Array : Uint32Array : Float64Array;
      };
      var u = {
        Uint8Array: 1,
        Int8Array: 2,
        Uint16Array: 3,
        Int16Array: 4,
        Uint32Array: 5,
        Int32Array: 6,
        Float32Array: 7,
        Float64Array: 8
      };
      t.getMinimalRepresentation = function (e, n) {
        var r,
          o,
          i,
          s,
          a,
          l = null,
          c = 0;
        for (s = 0, a = e.length; s < a; s++) i = n ? n(e[s]) : e[s], o = t.getNumberType(i), (r = u[o.name]) > c && (c = r, l = o);
        return l;
      }, t.isTypedArray = function (e) {
        return "undefined" != typeof ArrayBuffer && ArrayBuffer.isView(e);
      }, t.concat = function () {
        var e,
          t,
          n,
          r = 0;
        for (e = 0, n = arguments.length; e < n; e++) r += arguments[e].length;
        var o = new arguments[0].constructor(r);
        for (e = 0, t = 0; e < n; e++) o.set(arguments[e], t), t += arguments[e].length;
        return o;
      }, t.indices = function (e) {
        for (var n = new (t.getPointerArray(e))(e), r = 0; r < e; r++) n[r] = r;
        return n;
      };
    },
    3333(e, t, n) {
      var r = n(5064),
        o = r.ARRAY_BUFFER_SUPPORT,
        i = r.SYMBOL_SUPPORT;
      e.exports = function (e, t) {
        var n, r, s, a, u;
        if (!e) throw new Error("obliterator/forEach: invalid iterable.");
        if ("function" != typeof t) throw new Error("obliterator/forEach: expecting a callback.");
        if (Array.isArray(e) || o && ArrayBuffer.isView(e) || "string" == typeof e || "[object Arguments]" === e.toString()) for (s = 0, a = e.length; s < a; s++) t(e[s], s);else if ("function" != typeof e.forEach) {
          if (i && Symbol.iterator in e && "function" != typeof e.next && (e = e[Symbol.iterator]()), "function" != typeof e.next) for (r in e) e.hasOwnProperty(r) && t(e[r], r);else for (n = e, s = 0; !0 !== (u = n.next()).done;) t(u.value, s), s++;
        } else e.forEach(t);
      };
    },
    1969(e) {
      function t(e) {
        if ("function" != typeof e) throw new Error("obliterator/iterator: expecting a function!");
        this.next = e;
      }
      "undefined" != typeof Symbol && (t.prototype[Symbol.iterator] = function () {
        return this;
      }), t.of = function () {
        var e = arguments,
          n = e.length,
          r = 0;
        return new t((function () {
          return r >= n ? {
            done: !0
          } : {
            done: !1,
            value: e[r++]
          };
        }));
      }, t.empty = function () {
        return new t((function () {
          return {
            done: !0
          };
        }));
      }, t.fromSequence = function (e) {
        var n = 0,
          r = e.length;
        return new t((function () {
          return n >= r ? {
            done: !0
          } : {
            done: !1,
            value: e[n++]
          };
        }));
      }, t.is = function (e) {
        return e instanceof t || "object" == typeof e && null !== e && "function" == typeof e.next;
      }, e.exports = t;
    },
    5064(e, t) {
      t.ARRAY_BUFFER_SUPPORT = "undefined" != typeof ArrayBuffer, t.SYMBOL_SUPPORT = "undefined" != typeof Symbol;
    },
    7029(e, t, n) {
      "use strict";

      var r = this && this.__createBinding || (Object.create ? function (e, t, n, r) {
          void 0 === r && (r = n), Object.defineProperty(e, r, {
            enumerable: !0,
            get: function () {
              return t[n];
            }
          });
        } : function (e, t, n, r) {
          void 0 === r && (r = n), e[r] = t[n];
        }),
        o = this && this.__exportStar || function (e, t) {
          for (var n in e) "default" === n || Object.prototype.hasOwnProperty.call(t, n) || r(t, e, n);
        };
      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.types = void 0;
      const i = n(7891);
      Object.defineProperty(t, "types", {
        enumerable: !0,
        get: function () {
          return i.types;
        }
      }), o(n(984), t), o(n(1579), t);
      const s = n(984),
        a = n(1579);
      o(n(7891), t), t.default = s.tokenizer, e.exports = s.tokenizer, e.exports.types = i.types, e.exports.reconstruct = a.reconstruct;
    },
    1579(e, t, n) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.reconstruct = void 0;
      const r = n(7891),
        o = n(5346),
        i = e => e.map(t.reconstruct).join(""),
        s = e => {
          if ("options" in e) return e.options.map(i).join("|");
          if ("stack" in e) return i(e.stack);
          throw new Error("options or stack must be Root or Group token");
        };
      t.reconstruct = e => {
        switch (e.type) {
          case r.types.ROOT:
            return s(e);
          case r.types.CHAR:
            {
              const t = String.fromCharCode(e.value);
              return (/[[\\{}$^.|?*+()]/.test(t) ? "\\" : "") + t;
            }
          case r.types.POSITION:
            return "^" === e.value || "$" === e.value ? e.value : `\\${e.value}`;
          case r.types.REFERENCE:
            return `\\${e.value}`;
          case r.types.SET:
            return o.writeSetTokens(e);
          case r.types.GROUP:
            return `(${e.name ? `?<${e.name}>` : e.remember ? "" : e.followedBy ? "?=" : e.notFollowedBy ? "?!" : "?:"}${s(e)})`;
          case r.types.REPETITION:
            {
              const {
                min: n,
                max: r
              } = e;
              let o;
              return o = 0 === n && 1 === r ? "?" : 1 === n && r === 1 / 0 ? "+" : 0 === n && r === 1 / 0 ? "*" : r === 1 / 0 ? `{${n},}` : n === r ? `{${n}}` : `{${n},${r}}`, `${t.reconstruct(e.value)}${o}`;
            }
          case r.types.RANGE:
            return `${o.setChar(e.from)}-${o.setChar(e.to)}`;
          default:
            throw new Error(`Invalid token type ${e}`);
        }
      };
    },
    4695(e, t, n) {
      "use strict";

      var r = this && this.__createBinding || (Object.create ? function (e, t, n, r) {
          void 0 === r && (r = n), Object.defineProperty(e, r, {
            enumerable: !0,
            get: function () {
              return t[n];
            }
          });
        } : function (e, t, n, r) {
          void 0 === r && (r = n), e[r] = t[n];
        }),
        o = this && this.__setModuleDefault || (Object.create ? function (e, t) {
          Object.defineProperty(e, "default", {
            enumerable: !0,
            value: t
          });
        } : function (e, t) {
          e.default = t;
        }),
        i = this && this.__importStar || function (e) {
          if (e && e.__esModule) return e;
          var t = {};
          if (null != e) for (var n in e) "default" !== n && Object.prototype.hasOwnProperty.call(e, n) && r(t, e, n);
          return o(t, e), t;
        };
      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.NOTANYCHAR = t.WHITESPACE = t.WORDS = t.INTS = void 0;
      const s = i(n(5148)),
        a = n(7891);
      function u(e) {
        let t = {},
          n = 0;
        for (const r of e) r.type === a.types.CHAR && (t[r.value] = !0), r.type === a.types.RANGE && (t[`${r.from}-${r.to}`] = !0), n += 1;
        return {
          lookup: () => Object.assign({}, t),
          len: n
        };
      }
      t.INTS = u(s.ints().set), t.WORDS = u(s.words().set), t.WHITESPACE = u(s.whitespace().set), t.NOTANYCHAR = u(s.anyChar().set);
    },
    5148(e, t, n) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.anyChar = t.notWhitespace = t.whitespace = t.notInts = t.ints = t.notWords = t.words = void 0;
      const r = n(7891),
        o = () => [{
          type: r.types.RANGE,
          from: 48,
          to: 57
        }],
        i = () => [{
          type: r.types.CHAR,
          value: 95
        }, {
          type: r.types.RANGE,
          from: 97,
          to: 122
        }, {
          type: r.types.RANGE,
          from: 65,
          to: 90
        }, {
          type: r.types.RANGE,
          from: 48,
          to: 57
        }],
        s = () => [{
          type: r.types.CHAR,
          value: 9
        }, {
          type: r.types.CHAR,
          value: 10
        }, {
          type: r.types.CHAR,
          value: 11
        }, {
          type: r.types.CHAR,
          value: 12
        }, {
          type: r.types.CHAR,
          value: 13
        }, {
          type: r.types.CHAR,
          value: 32
        }, {
          type: r.types.CHAR,
          value: 160
        }, {
          type: r.types.CHAR,
          value: 5760
        }, {
          type: r.types.RANGE,
          from: 8192,
          to: 8202
        }, {
          type: r.types.CHAR,
          value: 8232
        }, {
          type: r.types.CHAR,
          value: 8233
        }, {
          type: r.types.CHAR,
          value: 8239
        }, {
          type: r.types.CHAR,
          value: 8287
        }, {
          type: r.types.CHAR,
          value: 12288
        }, {
          type: r.types.CHAR,
          value: 65279
        }];
      t.words = () => ({
        type: r.types.SET,
        set: i(),
        not: !1
      }), t.notWords = () => ({
        type: r.types.SET,
        set: i(),
        not: !0
      }), t.ints = () => ({
        type: r.types.SET,
        set: o(),
        not: !1
      }), t.notInts = () => ({
        type: r.types.SET,
        set: o(),
        not: !0
      }), t.whitespace = () => ({
        type: r.types.SET,
        set: s(),
        not: !1
      }), t.notWhitespace = () => ({
        type: r.types.SET,
        set: s(),
        not: !0
      }), t.anyChar = () => ({
        type: r.types.SET,
        set: [{
          type: r.types.CHAR,
          value: 10
        }, {
          type: r.types.CHAR,
          value: 13
        }, {
          type: r.types.CHAR,
          value: 8232
        }, {
          type: r.types.CHAR,
          value: 8233
        }],
        not: !0
      });
    }