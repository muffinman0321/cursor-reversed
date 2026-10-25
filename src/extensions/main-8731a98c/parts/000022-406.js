406(e, t, n) {
      "use strict";

      var r = n(1209).Buffer,
        o = n(2411),
        i = 128;
      function s(e) {
        if (r.isBuffer(e)) return e;
        if ("string" == typeof e) return r.from(e, "base64");
        throw new TypeError("ECDSA signature must be a Base64 string or a Buffer");
      }
      function a(e, t, n) {
        for (var r = 0; t + r < n && 0 === e[t + r];) ++r;
        return e[t + r] >= i && --r, r;
      }
      e.exports = {
        derToJose: function (e, t) {
          e = s(e);
          var n = o(t),
            i = n + 1,
            a = e.length,
            u = 0;
          if (48 !== e[u++]) throw new Error('Could not find expected "seq"');
          var l = e[u++];
          if (129 === l && (l = e[u++]), a - u < l) throw new Error('"seq" specified length of "' + l + '", only "' + (a - u) + '" remaining');
          if (2 !== e[u++]) throw new Error('Could not find expected "int" for "r"');
          var c = e[u++];
          if (a - u - 2 < c) throw new Error('"r" specified length of "' + c + '", only "' + (a - u - 2) + '" available');
          if (i < c) throw new Error('"r" specified length of "' + c + '", max of "' + i + '" is acceptable');
          var p = u;
          if (u += c, 2 !== e[u++]) throw new Error('Could not find expected "int" for "s"');
          var d = e[u++];
          if (a - u !== d) throw new Error('"s" specified length of "' + d + '", expected "' + (a - u) + '"');
          if (i < d) throw new Error('"s" specified length of "' + d + '", max of "' + i + '" is acceptable');
          var f = u;
          if ((u += d) !== a) throw new Error('Expected to consume entire buffer, but "' + (a - u) + '" bytes remain');
          var m = n - c,
            h = n - d,
            g = r.allocUnsafe(m + c + h + d);
          for (u = 0; u < m; ++u) g[u] = 0;
          e.copy(g, u, p + Math.max(-m, 0), p + c);
          for (var y = u = n; u < y + h; ++u) g[u] = 0;
          return e.copy(g, u, f + Math.max(-h, 0), f + d), g = (g = g.toString("base64")).replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
        },
        joseToDer: function (e, t) {
          e = s(e);
          var n = o(t),
            u = e.length;
          if (u !== 2 * n) throw new TypeError('"' + t + '" signatures must be "' + 2 * n + '" bytes, saw "' + u + '"');
          var l = a(e, 0, n),
            c = a(e, n, e.length),
            p = n - l,
            d = n - c,
            f = 2 + p + 1 + 1 + d,
            m = f < i,
            h = r.allocUnsafe((m ? 2 : 3) + f),
            g = 0;
          return h[g++] = 48, m ? h[g++] = f : (h[g++] = 129, h[g++] = 255 & f), h[g++] = 2, h[g++] = p, l < 0 ? (h[g++] = 0, g += e.copy(h, g, 0, n)) : g += e.copy(h, g, l, n), h[g++] = 2, h[g++] = d, c < 0 ? (h[g++] = 0, e.copy(h, g, n)) : e.copy(h, g, n + c), h;
        }
      };
    },
    2411(e) {
      "use strict";

      function t(e) {
        return (e / 8 | 0) + (e % 8 == 0 ? 0 : 1);
      }
      var n = {
        ES256: t(256),
        ES384: t(384),
        ES512: t(521)
      };
      e.exports = function (e) {
        var t = n[e];
        if (t) return t;
        throw new Error('Unknown algorithm "' + e + '"');
      };
    },
    5587(e, t, n) {
      "use strict";

      const r = n(6810),
        {
          createHmac: o,
          createVerify: i,
          createSign: s,
          timingSafeEqual: a,
          createPublicKey: u,
          constants: {
            RSA_PKCS1_PSS_PADDING: l,
            RSA_PSS_SALTLEN_DIGEST: c,
            RSA_PKCS1_PADDING: p,
            RSA_PSS_SALTLEN_MAX_SIGN: d,
            RSA_PSS_SALTLEN_AUTO: f
          },
          sign: m,
          verify: h
        } = n(7598),
        {
          joseToDer: g,
          derToJose: y
        } = n(406),
        T = n(6188),
        {
          TokenError: w
        } = n(3470),
        E = /[=+/]/g,
        v = {
          "=": "",
          "+": "-",
          "/": "_"
        },
        b = /^-----BEGIN(?: (RSA|EC|ENCRYPTED))? PRIVATE KEY-----/,
        _ = /^-----BEGIN(?: (RSA))? PUBLIC KEY-----/,
        S = "-----BEGIN CERTIFICATE-----",
        N = new Set(["RSA", "EC", "OKP"]),
        k = /-----BEGIN [A-Z0-9 ]+?-----/,
        I = new T(1e3),
        O = new T(1e3),
        P = ["HS256", "HS384", "HS512"],
        M = ["RS256", "RS384", "RS512", "PS256", "PS384", "PS512"],
        F = {
          "1.2.840.10045.3.1.7": {
            bits: "256",
            names: ["P-256", "prime256v1"]
          },
          "1.3.132.0.10": {
            bits: "256",
            names: ["secp256k1"]
          },
          "1.3.132.0.34": {
            bits: "384",
            names: ["P-384", "secp384r1"]
          },
          "1.3.132.0.35": {
            bits: "512",
            names: ["P-521", "secp521r1"]
          }
        },
        R = r.define("PrivateKey", (function () {
          this.seq().obj(this.key("version").int(), this.key("algorithm").seq().obj(this.key("algorithm").objid(), this.key("parameters").optional().objid()));
        })),
        D = r.define("PublicKey", (function () {
          this.seq().obj(this.key("algorithm").seq().obj(this.key("algorithm").objid(), this.key("parameters").optional().objid()));
        })),
        A = r.define("ECPrivateKey", (function () {
          this.seq().obj(this.key("version").int(), this.key("privateKey").octstr(), this.key("parameters").explicit(0).optional().choice({
            namedCurve: this.objid()
          }));
        }));
      function B(e) {
        return v[e];
      }
      function U(e, t, n, r) {
        return e.set(t, [n, r]), n || r;
      }
      function J(e) {
        return Boolean(e) && "object" == typeof e && N.has(e.kty);
      }
      function x(e) {
        const t = e.search(k);
        return -1 === t ? {
          pem: null,
          isRawSecret: !0
        } : {
          pem: e.slice(t),
          isRawSecret: !1
        };
      }
      function L(e) {
        if (function (e) {
          const t = e[0];
          if ("{" !== t && "[" !== t) return !1;
          let n;
          try {
            n = JSON.parse(e);
          } catch {
            return !1;
          }
          return J(n) || Array.isArray(n) && n.some(J) || Array.isArray(n.keys) && n.keys.some(J);
        }(e)) throw new w(w.codes.invalidKey, "Raw asymmetric JWK/JWKS JSON cannot be used as an HMAC secret.");
      }
      e.exports = {
        base64UrlMatcher: E,
        base64UrlReplacer: B,
        hsAlgorithms: P,
        rsaAlgorithms: M,
        esAlgorithms: ["ES256", "ES384", "ES512"],
        edAlgorithms: ["EdDSA"],
        detectPrivateKeyAlgorithm: function (e, t) {
          if (e instanceof Buffer) e = e.toString("utf-8");else if ("string" != typeof e) throw new w(w.codes.invalidKey, "The private key must be a string or a buffer.");
          const [n, r] = I.get(e) || [];
          if (n) return n;
          if (r) throw r;
          try {
            const n = function (e, t) {
              const n = e.trim();
              if (P.includes(t)) return t;
              const {
                pem: r,
                isRawSecret: o
              } = x(n);
              if (o) return L(n), "HS256";
              if (r.match(_) || r.startsWith(S)) throw new w(w.codes.invalidKey, "Public keys are not supported for signing.");
              const i = r.match(b);
              if (!i) throw new w(w.codes.invalidKey, "Unsupported PEM private key.");
              let s, a, u;
              switch (i[1]) {
                case "RSA":
                  return "RS256";
                case "EC":
                  s = A.decode(r, "pem", {
                    label: "EC PRIVATE KEY"
                  }), u = s.parameters.value.join(".");
                  break;
                case "ENCRYPTED":
                  return "ENCRYPTED";
                default:
                  switch (s = R.decode(r, "pem", {
                    label: "PRIVATE KEY"
                  }), a = s.algorithm.algorithm.join("."), a) {
                    case "1.2.840.113549.1.1.1":
                      return "RS256";
                    case "1.2.840.10045.2.1":
                      u = s.algorithm.parameters.join(".");
                      break;
                    case "1.3.101.112":
                    case "1.3.101.113":
                      return "EdDSA";
                    default:
                      throw new w(w.codes.invalidKey, `Unsupported PEM PCKS8 private key with OID ${a}.`);
                  }
              }
              const l = F[u];
              if (!l) throw new w(w.codes.invalidKey, `Unsupported EC private key with curve ${u}.`);
              return `ES${l.bits}`;
            }(e, t);
            return U(I, e, "ENCRYPTED" === n ? t : n);
          } catch (t) {
            throw U(I, e, null, w.wrap(t, w.codes.invalidKey, "Unsupported PEM private key."));
          }
        },
        detectPublicKeyAlgorithms: function (e, t) {
          if (!e) return "none";
          if (t && t.length && t.every(e => P.includes(e))) return t;
          const [n, r] = O.get(e) || [];
          if (n) return n;
          if (r) throw r;
          try {
            if (e instanceof Buffer) e = e.toString("utf-8");else if ("string" != typeof e) throw new w(w.codes.invalidKey, "The public key must be a string or a buffer.");
            return U(O, e, function (e) {
              const t = e.trim(),
                {
                  pem: n,
                  isRawSecret: r
                } = x(t);
              if (r) return L(t), P;
              const o = n.match(_);
              if (n.match(b)) throw new w(w.codes.invalidKey, "Private keys are not supported for verifying.");
              if (o && "RSA" === o[1]) return M;
              if (!o && !n.startsWith(S)) throw new w(w.codes.invalidKey, "Unsupported PEM public key.");
              let i = n;
              n.startsWith(S) && (i = u(n).export({
                type: "spki",
                format: "pem"
              }));
              const s = D.decode(i, "pem", {
                  label: "PUBLIC KEY"
                }),
                a = s.algorithm.algorithm.join(".");
              let l;
              switch (a) {
                case "1.2.840.113549.1.1.1":
                  return M;
                case "1.2.840.10045.2.1":
                  l = s.algorithm.parameters.join(".");
                  break;
                case "1.3.101.112":
                case "1.3.101.113":
                  return ["EdDSA"];
                default:
                  throw new w(w.codes.invalidKey, `Unsupported PEM PCKS8 public key with OID ${a}.`);
              }
              const c = F[l];
              if (!c) throw new w(w.codes.invalidKey, `Unsupported EC public key with curve ${l}.`);
              return [`ES${c.bits}`];
            }(e));
          } catch (t) {
            throw U(O, e, null, w.wrap(t, w.codes.invalidKey, "Unsupported PEM public key."));
          }
        },
        createSignature: function (e, t, n) {
          try {
            const r = e.slice(0, 2),
              i = `sha${e.slice(2)}`;
            let a, u;
            switch (r) {
              case "HS":
                a = o(i, t).update(n).digest("base64");
                break;
              case "ES":
                a = y(m(i, Buffer.from(n, "utf-8"), t), e).toString("base64");
                break;
              case "RS":
              case "PS":
                u = {
                  key: t,
                  padding: p,
                  saltLength: d
                }, "PS" === r && (u.padding = l, u.saltLength = c), a = s(i).update(n).sign(u).toString("base64");
                break;
              case "Ed":
                a = m(void 0, Buffer.from(n, "utf-8"), t).toString("base64");
            }
            return a.replace(E, B);
          } catch (e) {
            throw new w(w.codes.signError, "Cannot create the signature.", {
              originalError: e
            });
          }
        },
        verifySignature: function (e, t, n, r) {
          try {
            const s = e.slice(0, 2),
              u = `SHA${e.slice(2)}`;
            if (r = Buffer.from(r, "base64"), "HS" === s) try {
              return a(o(u, t).update(n).digest(), r);
            } catch {
              return !1;
            } else if ("Ed" === s) {
              if ("function" == typeof h) return h(void 0, Buffer.from(n, "utf-8"), t, r);
              throw new w(w.codes.signError, "EdDSA algorithms are not supported by your Node.js version.");
            }
            const d = {
              key: t,
              padding: p,
              saltLength: f
            };
            return "PS" === s ? (d.padding = l, d.saltLength = c) : "ES" === s && (r = g(r, e)), i("RSA-" + u).update(n).verify(d, r);
          } catch (e) {
            throw new w(w.codes.verifyError, "Cannot verify the signature.", {
              originalError: e
            });
          }
        }
      };
    },
    2616(e, t, n) {
      "use strict";

      const {
          TokenError: r
        } = n(3470),
        o = /^[A-Za-z0-9_-]*$/;
      function i({
        complete: e,
        checkTyp: t
      }, n) {
        if (n instanceof Buffer) n = n.toString("utf-8");else if ("string" != typeof n) throw new r(r.codes.invalidType, "The token must be a string or a buffer.");
        const i = n.indexOf("."),
          s = n.lastIndexOf(".");
        if (-1 === i || i >= s) throw new r(r.codes.malformed, "The token is malformed.");
        const a = n.slice(0, i),
          u = n.slice(i + 1, s),
          l = n.slice(s + 1);
        if (!o.test(a)) throw new r(r.codes.malformed, "The token header is not a valid base64url serialized JSON.");
        if (!o.test(u)) throw new r(r.codes.malformed, "The token payload is not a valid base64url serialized JSON.");
        if (!o.test(l)) throw new r(r.codes.invalidSignature, "The token signature is invalid.");
        let c = !1;
        try {
          const o = JSON.parse(Buffer.from(a, "base64").toString("utf-8"));
          if (!o || "object" != typeof o || Array.isArray(o)) throw new r(r.codes.malformed, "The token header is not a valid JSON object.");
          if (t && o.typ !== t) throw new r(r.codes.invalidType, `The type must be "${t}".`, {
            header: o
          });
          c = !0;
          let i = Buffer.from(u, "base64").toString("utf-8");
          if (i = JSON.parse(i), !i || "object" != typeof i || Array.isArray(i)) throw new r(r.codes.invalidPayload, "The payload must be an object", {
            payload: i
          });
          return e ? {
            header: o,
            payload: i,
            signature: l,
            input: n.slice(0, s)
          } : i;
        } catch (e) {
          throw r.wrap(e, r.codes.malformed, `The token ${c ? "payload" : "header"} is not a valid base64url serialized JSON.`);
        }
      }
      e.exports = function (e = {}) {
        const t = e.complete || !1,
          n = e.checkTyp;
        return i.bind(null, {
          complete: t,
          checkTyp: n
        });
      };
    },
    3470(e) {
      "use strict";

      const t = {
        invalidType: "FAST_JWT_INVALID_TYPE",
        invalidOption: "FAST_JWT_INVALID_OPTION",
        invalidAlgorithm: "FAST_JWT_INVALID_ALGORITHM",
        invalidClaimType: "FAST_JWT_INVALID_CLAIM_TYPE",
        invalidClaimValue: "FAST_JWT_INVALID_CLAIM_VALUE",
        invalidKey: "FAST_JWT_INVALID_KEY",
        invalidSignature: "FAST_JWT_INVALID_SIGNATURE",
        invalidPayload: "FAST_JWT_INVALID_PAYLOAD",
        malformed: "FAST_JWT_MALFORMED",
        inactive: "FAST_JWT_INACTIVE",
        expired: "FAST_JWT_EXPIRED",
        missingKey: "FAST_JWT_MISSING_KEY",
        keyFetchingError: "FAST_JWT_KEY_FETCHING_ERROR",
        signError: "FAST_JWT_SIGN_ERROR",
        verifyError: "FAST_JWT_VERIFY_ERROR",
        missingRequiredClaim: "FAST_JWT_MISSING_REQUIRED_CLAIM",
        missingSignature: "FAST_JWT_MISSING_SIGNATURE",
        invalidCritHeader: "FAST_JWT_INVALID_CRIT_HEADER"
      };
      class n extends Error {
        constructor(e, t, n) {
          if (super(t), Error.captureStackTrace(this, this.constructor), this.code = e, n) for (const e in n) this[e] = n[e];
        }
      }
      n.codes = t, n.wrap = function (e, t, r) {
        return e instanceof n ? e : new n(t, r, {
          originalError: e
        });
      }, e.exports = {
        TokenError: n,
        TOKEN_ERROR_CODES: t
      };
    },
    6404(e, t, n) {
      "use strict";

      const {
          TokenError: r,
          TOKEN_ERROR_CODES: o
        } = n(3470),
        i = n(2616),
        s = n(8284),
        a = n(6108);
      e.exports = {
        TokenError: r,
        TOKEN_ERROR_CODES: o,
        createDecoder: i,
        createVerifier: s,
        createSigner: a
      };
    },
    6108(e, t, n) {
      "use strict";

      const {
          base64UrlMatcher: r,
          base64UrlReplacer: o,
          hsAlgorithms: i,
          esAlgorithms: s,
          rsaAlgorithms: a,
          edAlgorithms: u,
          detectPrivateKeyAlgorithm: l,
          createSignature: c
        } = n(5587),
        {
          TokenError: p
        } = n(3470),
        {
          getAsyncKey: d,
          ensurePromiseCallback: f
        } = n(6925),
        {
          createPrivateKey: m,
          createSecretKey: h
        } = n(7598),
        {
          parse: g
        } = n(8952),
        y = new Set([...i, ...s, ...a, ...u, "none"]),
        T = Array.from(y).join(", ");
      function w(e, t) {
        const n = e.slice(0, 2),
          r = t.slice(0, 2);
        let o = !0;
        if ("RS" === n || "PS" === n ? o = "RS" === r || "RS" === n && "ENCRYPTED" === t : "ES" !== n && "Ed" !== n || (o = n === r || "ES" === n && "ENCRYPTED" === t), !o) throw new p(p.codes.invalidKey, `Invalid private key provided for algorithm ${e}.`);
      }
      function E(e, t) {
        return "string" == typeof e && (e = Buffer.from(e, "utf-8")), "H" === t[0] ? h(e) : m(e);
      }
      function v({
        key: e,
        algorithm: t,
        noTimestamp: n,
        mutatePayload: i,
        clockTimestamp: s,
        expiresIn: a,
        notBefore: u,
        kid: m,
        typ: h,
        isAsync: g,
        additionalHeader: y,
        fixedPayload: T
      }, v, b) {
        const [_, S] = g ? f(b) : [];
        if (null === v || "object" != typeof v) throw new p(p.codes.invalidType, "The payload must be an object.");
        if (v.exp && (!Number.isInteger(v.exp) || v.exp < 0)) throw new p(p.codes.invalidClaimValue, "The exp claim must be a positive integer.");
        const N = {
          alg: t,
          typ: h || "JWT",
          kid: m,
          ...y
        };
        let k = "";
        const I = 1e3 * v.iat || s || Date.now(),
          O = {
            ...v,
            ...T,
            iat: n ? void 0 : Math.floor(I / 1e3),
            exp: null != a && Number.isFinite(a) ? Math.floor((I + a) / 1e3) : v.exp ? v.exp : void 0,
            nbf: null != u && Number.isFinite(u) ? Math.floor((I + u) / 1e3) : v.nbf ? v.nbf : void 0
          };
        if (i && Object.assign(v, O), k = Buffer.from(JSON.stringify(O), "utf-8").toString("base64").replace(r, o), !_) {
          const n = Buffer.from(JSON.stringify(N), "utf-8").toString("base64").replace(r, o) + "." + k;
          return n + "." + ("none" === t ? "" : c(t, e, n));
        }
        return d(e, {
          header: N,
          payload: v
        }, (e, n) => {
          if (e) {
            const t = p.wrap(e, p.codes.keyFetchingError, "Cannot fetch key.");
            return _(t);
          }
          if ("string" == typeof n) n = Buffer.from(n, "utf-8");else if (!(n instanceof Buffer)) return _(new p(p.codes.keyFetchingError, "The key returned from the callback must be a string or a buffer containing a secret or a private key."));
          let i;
          try {
            const e = l(n, t);
            t ? w(t, e) : N.alg = t = e, n = E(n, t);
            const s = Buffer.from(JSON.stringify(N), "utf-8").toString("base64").replace(r, o) + "." + k;
            i = s + "." + c(t, n, s);
          } catch (e) {
            return _(e);
          }
          _(null, i);
        }), S;
      }
      e.exports = function (e) {
        let {
          key: t,
          algorithm: n,
          noTimestamp: r,
          mutatePayload: o,
          clockTimestamp: i,
          expiresIn: s,
          notBefore: a,
          jti: u,
          aud: c,
          iss: d,
          sub: f,
          nonce: m,
          kid: h,
          typ: b,
          header: _
        } = {
          clockTimestamp: 0,
          ...e
        };
        if (n && !y.has(n)) throw new p(p.codes.invalidOption, `The algorithm option must be one of the following values: ${T}.`);
        const S = typeof t,
          N = "object" === S && t && t.key && t.passphrase;
        if ("none" === n) {
          if (t) throw new p(p.codes.invalidOption, 'The key option must not be provided when the algorithm option is "none".');
        } else {
          if (!t || !("string" === S || t instanceof Buffer || "function" === S || N)) throw new p(p.codes.invalidOption, "The key option must be a string, a buffer, an object containing key/passphrase properties or a function returning the algorithm secret or private key.");
          if (N && !n) throw new p(p.codes.invalidAlgorithm, "When using password protected key you must provide the algorithm option.");
        }
        if (t && "function" !== S) {
          const e = l(N ? t.key : t, n);
          n ? w(n, e) : n = e, t = E(t, n);
        }
        if (s && ("string" == typeof s && (s = g(s)), "number" != typeof s)) throw new p(p.codes.invalidOption, "The expiresIn option must be a positive number or a valid string.");
        if (a && ("string" == typeof a && (a = g(a)), "number" != typeof a || a < 0)) throw new p(p.codes.invalidOption, "The notBefore option must be a positive number or a valid string.");
        if (i && ("number" != typeof i || i < 0)) throw new p(p.codes.invalidOption, "The clockTimestamp option must be a positive number.");
        if (u && "string" != typeof u) throw new p(p.codes.invalidOption, "The jti option must be a string.");
        if (c && "string" != typeof c && !Array.isArray(c)) throw new p(p.codes.invalidOption, "The aud option must be a string or an array of strings.");
        if (d && "string" != typeof d) throw new p(p.codes.invalidOption, "The iss option must be a string.");
        if (f && "string" != typeof f) throw new p(p.codes.invalidOption, "The sub option must be a string.");
        if (m && "string" != typeof m) throw new p(p.codes.invalidOption, "The nonce option must be a string.");
        if (h && "string" != typeof h) throw new p(p.codes.invalidOption, "The kid option must be a string.");
        if (_ && "object" != typeof _) throw new p(p.codes.invalidOption, "The header option must be a object.");
        const k = {
            jti: u,
            aud: c,
            iss: d,
            sub: f,
            nonce: m
          },
          I = Object.entries(k).reduce((e, [t, n]) => (void 0 !== n && (e[t] = n), e), {});
        return v.bind(null, {
          key: t,
          algorithm: n,
          noTimestamp: r,
          mutatePayload: o,
          clockTimestamp: i,
          expiresIn: s,
          notBefore: a,
          kid: h,
          typ: b,
          isAsync: "function" === S,
          additionalHeader: _,
          fixedPayload: I
        });
      };
    },
    6925(e, t, n) {
      "use strict";

      const {
          createHash: r
        } = n(7598),
        o = /"alg"\s*:\s*"[HERP]S(256|384)"/m,
        i = /"alg"\s*:\s*"EdDSA"/m,
        s = /"crv"\s*:\s*"Ed448"/m;
      e.exports = {
        getAsyncKey: function (e, t, n) {
          const r = e(t, n);
          r && "function" == typeof r.then && r.then(e => {
            process.nextTick(() => n(null, e));
          }).catch(n);
        },
        ensurePromiseCallback: function (e) {
          if ("function" == typeof e) return [e];
          let t, n;
          return [function (e, r) {
            return e ? n(e) : t(r);
          }, new Promise((e, r) => {
            t = e, n = r;
          })];
        },
        hashToken: function (e) {
          const t = e.split(".", 1)[0],
            n = Buffer.from(t, "base64").toString("utf-8");
          let a;
          if (n.match(i) && n.match(s)) a = r("shake256", {
            outputLength: 114
          });else {
            const e = n.match(o);
            a = r(`sha${e ? e[1] : "512"}`);
          }
          return a.update(e).digest("hex");
        }
      };
    }