23779(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.canonicalDomain = function (e) {
        if (null == e) return;
        let t = e.trim().replace(/^\./, "");
        if (n.IP_V6_REGEX_OBJECT.test(t)) return t.startsWith("[") || (t = "[" + t), t.endsWith("]") || (t += "]"), s(t).slice(1, -1);
        if (/[^\u0001-\u007f]/.test(t)) return s(t);
        return t.toLowerCase();
      };
      const n = r(21548);
      function s(e) {
        return new URL(`http://${e}`).hostname;
      }
    },
    21548(e, t) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.IP_V6_REGEX_OBJECT = t.PrefixSecurityEnum = void 0, t.PrefixSecurityEnum = {
        SILENT: "silent",
        STRICT: "strict",
        DISABLED: "unsafe-disabled"
      }, Object.freeze(t.PrefixSecurityEnum);
      const r = "\n\\[?(?:\n(?:[a-fA-F\\d]{1,4}:){7}(?:[a-fA-F\\d]{1,4}|:)|\n(?:[a-fA-F\\d]{1,4}:){6}(?:(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)(?:\\.(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)){3}|:[a-fA-F\\d]{1,4}|:)|\n(?:[a-fA-F\\d]{1,4}:){5}(?::(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)(?:\\.(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)){3}|(?::[a-fA-F\\d]{1,4}){1,2}|:)|\n(?:[a-fA-F\\d]{1,4}:){4}(?:(?::[a-fA-F\\d]{1,4}){0,1}:(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)(?:\\.(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)){3}|(?::[a-fA-F\\d]{1,4}){1,3}|:)|\n(?:[a-fA-F\\d]{1,4}:){3}(?:(?::[a-fA-F\\d]{1,4}){0,2}:(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)(?:\\.(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)){3}|(?::[a-fA-F\\d]{1,4}){1,4}|:)|\n(?:[a-fA-F\\d]{1,4}:){2}(?:(?::[a-fA-F\\d]{1,4}){0,3}:(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)(?:\\.(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)){3}|(?::[a-fA-F\\d]{1,4}){1,5}|:)|\n(?:[a-fA-F\\d]{1,4}:){1}(?:(?::[a-fA-F\\d]{1,4}){0,4}:(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)(?:\\.(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)){3}|(?::[a-fA-F\\d]{1,4}){1,6}|:)|\n(?::(?:(?::[a-fA-F\\d]{1,4}){0,5}:(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)(?:\\.(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)){3}|(?::[a-fA-F\\d]{1,4}){1,7}|:))\n)(?:%[0-9a-zA-Z]{1,})?\\]?\n".replace(/\s*\/\/.*$/gm, "").replace(/\n/g, "").trim();
      t.IP_V6_REGEX_OBJECT = new RegExp(`^${r}$`);
    },
    95379(e, t, r) {
      "use strict";

      var n = this && this.__createBinding || (Object.create ? function (e, t, r, n) {
          void 0 === n && (n = r);
          var s = Object.getOwnPropertyDescriptor(t, r);
          s && !("get" in s ? !t.__esModule : s.writable || s.configurable) || (s = {
            enumerable: !0,
            get: function () {
              return t[r];
            }
          }), Object.defineProperty(e, n, s);
        } : function (e, t, r, n) {
          void 0 === n && (n = r), e[n] = t[r];
        }),
        s = this && this.__setModuleDefault || (Object.create ? function (e, t) {
          Object.defineProperty(e, "default", {
            enumerable: !0,
            value: t
          });
        } : function (e, t) {
          e.default = t;
        }),
        o = this && this.__importStar || function (e) {
          if (e && e.__esModule) return e;
          var t = {};
          if (null != e) for (var r in e) "default" !== r && Object.prototype.hasOwnProperty.call(e, r) && n(t, e, r);
          return s(t, e), t;
        };
      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.Cookie = void 0;
      const i = r(16098),
        a = o(r(82715)),
        c = r(95779),
        l = r(92658),
        u = r(55606),
        d = r(23779),
        p = /^[\x21\x23-\x2B\x2D-\x3A\x3C-\x5B\x5D-\x7E]+$/,
        m = /[\x20-\x3A\x3C-\x7E]+/,
        h = /[\x00-\x1F]/,
        f = ["\n", "\r", "\0"];
      function g(e, t) {
        let r,
          n,
          s = (e = function (e) {
            if (a.isEmptyString(e)) return e;
            for (let t = 0; t < f.length; t++) {
              const r = f[t],
                n = r ? e.indexOf(r) : -1;
              -1 !== n && (e = e.slice(0, n));
            }
            return e;
          }(e)).indexOf("=");
        if (t) 0 === s && (s = (e = e.substring(1)).indexOf("="));else if (s <= 0) return;
        if (s <= 0 ? (r = "", n = e.trim()) : (r = e.slice(0, s).trim(), n = e.slice(s + 1).trim()), h.test(r) || h.test(n)) return;
        const o = new v();
        return o.key = r, o.value = n, o;
      }
      function y(e) {
        if (!e || a.isEmptyString(e)) return;
        let t;
        if ("string" == typeof e) try {
          t = JSON.parse(e);
        } catch {
          return;
        } else t = e;
        const r = new v();
        return v.serializableProperties.forEach(e => {
          if (t && "object" == typeof t && (0, c.inOperator)(e, t)) {
            const n = t[e];
            if (void 0 === n) return;
            if ((0, c.inOperator)(e, w) && n === w[e]) return;
            switch (e) {
              case "key":
              case "value":
              case "sameSite":
                "string" == typeof n && (r[e] = n);
                break;
              case "expires":
              case "creation":
              case "lastAccessed":
                "number" == typeof n || "string" == typeof n || n instanceof Date ? r[e] = "Infinity" == t[e] ? "Infinity" : new Date(n) : null === n && (r[e] = null);
                break;
              case "maxAge":
                "number" != typeof n && "Infinity" !== n && "-Infinity" !== n || (r[e] = n);
                break;
              case "domain":
              case "path":
                "string" != typeof n && null !== n || (r[e] = n);
                break;
              case "secure":
              case "httpOnly":
                "boolean" == typeof n && (r[e] = n);
                break;
              case "extensions":
                Array.isArray(n) && n.every(e => "string" == typeof e) && (r[e] = n);
                break;
              case "hostOnly":
              case "pathIsDefault":
                "boolean" != typeof n && null !== n || (r[e] = n);
            }
          }
        }), r;
      }
      const w = {
        key: "",
        value: "",
        expires: "Infinity",
        maxAge: null,
        domain: null,
        path: null,
        secure: !1,
        httpOnly: !1,
        extensions: null,
        hostOnly: null,
        pathIsDefault: null,
        creation: null,
        lastAccessed: null,
        sameSite: void 0
      };
      class v {
        constructor(e = {}) {
          this.key = e.key ?? w.key, this.value = e.value ?? w.value, this.expires = e.expires ?? w.expires, this.maxAge = e.maxAge ?? w.maxAge, this.domain = e.domain ?? w.domain, this.path = e.path ?? w.path, this.secure = e.secure ?? w.secure, this.httpOnly = e.httpOnly ?? w.httpOnly, this.extensions = e.extensions ?? w.extensions, this.creation = e.creation ?? w.creation, this.hostOnly = e.hostOnly ?? w.hostOnly, this.pathIsDefault = e.pathIsDefault ?? w.pathIsDefault, this.lastAccessed = e.lastAccessed ?? w.lastAccessed, this.sameSite = e.sameSite ?? w.sameSite, this.creation = e.creation ?? new Date(), Object.defineProperty(this, "creationIndex", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: ++v.cookiesCreated
          }), this.creationIndex = v.cookiesCreated;
        }
        [Symbol.for("nodejs.util.inspect.custom")]() {
          const e = Date.now(),
            t = null != this.hostOnly ? this.hostOnly.toString() : "?",
            r = this.creation && "Infinity" !== this.creation ? `${String(e - this.creation.getTime())}ms` : "?",
            n = this.lastAccessed && "Infinity" !== this.lastAccessed ? `${String(e - this.lastAccessed.getTime())}ms` : "?";
          return `Cookie="${this.toString()}; hostOnly=${t}; aAge=${n}; cAge=${r}"`;
        }
        toJSON() {
          const e = {};
          for (const t of v.serializableProperties) {
            const r = this[t];
            if (r !== w[t]) switch (t) {
              case "key":
              case "value":
              case "sameSite":
                "string" == typeof r && (e[t] = r);
                break;
              case "expires":
              case "creation":
              case "lastAccessed":
                "number" == typeof r || "string" == typeof r || r instanceof Date ? e[t] = "Infinity" == r ? "Infinity" : new Date(r).toISOString() : null === r && (e[t] = null);
                break;
              case "maxAge":
                "number" != typeof r && "Infinity" !== r && "-Infinity" !== r || (e[t] = r);
                break;
              case "domain":
              case "path":
                "string" != typeof r && null !== r || (e[t] = r);
                break;
              case "secure":
              case "httpOnly":
                "boolean" == typeof r && (e[t] = r);
                break;
              case "extensions":
                Array.isArray(r) && (e[t] = r);
                break;
              case "hostOnly":
              case "pathIsDefault":
                "boolean" != typeof r && null !== r || (e[t] = r);
            }
          }
          return e;
        }
        clone() {
          return y(this.toJSON());
        }
        validate() {
          if (!this.value || !p.test(this.value)) return !1;
          if (!("Infinity" == this.expires || this.expires instanceof Date || (0, u.parseDate)(this.expires))) return !1;
          if (null != this.maxAge && "Infinity" !== this.maxAge && ("-Infinity" === this.maxAge || this.maxAge <= 0)) return !1;
          if (null != this.path && !m.test(this.path)) return !1;
          const e = this.cdomain();
          if (e) {
            if (e.match(/\.$/)) return !1;
            if (null == (0, i.getPublicSuffix)(e)) return !1;
          }
          return !0;
        }
        setExpires(e) {
          e instanceof Date ? this.expires = e : this.expires = (0, u.parseDate)(e) || "Infinity";
        }
        setMaxAge(e) {
          this.maxAge = e === 1 / 0 ? "Infinity" : e === -1 / 0 ? "-Infinity" : e;
        }
        cookieString() {
          const e = this.value || "";
          return this.key ? `${this.key}=${e}` : e;
        }
        toString() {
          let e = this.cookieString();
          return "Infinity" != this.expires && this.expires instanceof Date && (e += `; Expires=${(0, l.formatDate)(this.expires)}`), null != this.maxAge && this.maxAge != 1 / 0 && (e += `; Max-Age=${String(this.maxAge)}`), this.domain && !this.hostOnly && (e += `; Domain=${this.domain}`), this.path && (e += `; Path=${this.path}`), this.secure && (e += "; Secure"), this.httpOnly && (e += "; HttpOnly"), this.sameSite && "none" !== this.sameSite && (this.sameSite.toLowerCase() === v.sameSiteCanonical.lax.toLowerCase() ? e += `; SameSite=${v.sameSiteCanonical.lax}` : this.sameSite.toLowerCase() === v.sameSiteCanonical.strict.toLowerCase() ? e += `; SameSite=${v.sameSiteCanonical.strict}` : e += `; SameSite=${this.sameSite}`), this.extensions && this.extensions.forEach(t => {
            e += `; ${t}`;
          }), e;
        }
        TTL(e = Date.now()) {
          if (null != this.maxAge && "number" == typeof this.maxAge) return this.maxAge <= 0 ? 0 : 1e3 * this.maxAge;
          const t = this.expires;
          return "Infinity" === t ? 1 / 0 : (t?.getTime() ?? e) - (e || Date.now());
        }
        expiryTime(e) {
          if (null != this.maxAge) {
            const t = e || this.lastAccessed || new Date(),
              r = "number" == typeof this.maxAge ? this.maxAge : -1 / 0,
              n = r <= 0 ? -1 / 0 : 1e3 * r;
            return "Infinity" === t ? 1 / 0 : t.getTime() + n;
          }
          return "Infinity" == this.expires ? 1 / 0 : this.expires ? this.expires.getTime() : void 0;
        }
        expiryDate(e) {
          const t = this.expiryTime(e);
          return t == 1 / 0 ? new Date(2147483647e3) : t == -1 / 0 ? new Date(0) : null == t ? void 0 : new Date(t);
        }
        isPersistent() {
          return null != this.maxAge || "Infinity" != this.expires;
        }
        canonicalizedDomain() {
          return (0, d.canonicalDomain)(this.domain);
        }
        cdomain() {
          return (0, d.canonicalDomain)(this.domain);
        }
        static parse(e, t) {
          return function (e, t) {
            if (a.isEmptyString(e) || !a.isString(e)) return;
            const r = (e = e.trim()).indexOf(";"),
              n = g(-1 === r ? e : e.slice(0, r), t?.loose ?? !1);
            if (!n) return;
            if (-1 === r) return n;
            const s = e.slice(r + 1).trim();
            if (0 === s.length) return n;
            const o = s.split(";");
            for (; o.length;) {
              const e = (o.shift() ?? "").trim();
              if (0 === e.length) continue;
              const t = e.indexOf("=");
              let r, s;
              switch (-1 === t ? (r = e, s = null) : (r = e.slice(0, t), s = e.slice(t + 1)), r = r.trim().toLowerCase(), s && (s = s.trim()), r) {
                case "expires":
                  if (s) {
                    const e = (0, u.parseDate)(s);
                    e && (n.expires = e);
                  }
                  break;
                case "max-age":
                  if (s && /^-?[0-9]+$/.test(s)) {
                    const e = parseInt(s, 10);
                    n.setMaxAge(e);
                  }
                  break;
                case "domain":
                  if (s) {
                    const e = s.trim().replace(/^\./, "");
                    e && (n.domain = e.toLowerCase());
                  }
                  break;
                case "path":
                  n.path = s && "/" === s[0] ? s : null;
                  break;
                case "secure":
                  n.secure = !0;
                  break;
                case "httponly":
                  n.httpOnly = !0;
                  break;
                case "samesite":
                  switch (s ? s.toLowerCase() : "") {
                    case "strict":
                      n.sameSite = "strict";
                      break;
                    case "lax":
                      n.sameSite = "lax";
                      break;
                    case "none":
                      n.sameSite = "none";
                      break;
                    default:
                      n.sameSite = void 0;
                  }
                  break;
                default:
                  n.extensions = n.extensions || [], n.extensions.push(e);
              }
            }
            return n;
          }(e, t);
        }
        static fromJSON(e) {
          return y(e);
        }
      }
      t.Cookie = v, v.cookiesCreated = 0, v.sameSiteLevel = {
        strict: 3,
        lax: 2,
        none: 1
      }, v.sameSiteCanonical = {
        strict: "Strict",
        lax: "Lax"
      }, v.serializableProperties = ["key", "value", "expires", "maxAge", "domain", "path", "secure", "httpOnly", "extensions", "hostOnly", "pathIsDefault", "creation", "lastAccessed", "sameSite"];
    },
    85024(e, t) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.cookieCompare = function (e, t) {
        let n;
        const s = e.path ? e.path.length : 0,
          o = t.path ? t.path.length : 0;
        if (n = o - s, 0 !== n) return n;
        const i = e.creation && e.creation instanceof Date ? e.creation.getTime() : r,
          a = t.creation && t.creation instanceof Date ? t.creation.getTime() : r;
        if (n = i - a, 0 !== n) return n;
        return n = (e.creationIndex || 0) - (t.creationIndex || 0), n;
      };
      const r = 2147483647e3;
    },
    6066(e, t, r) {
      "use strict";

      var n = this && this.__createBinding || (Object.create ? function (e, t, r, n) {
          void 0 === n && (n = r);
          var s = Object.getOwnPropertyDescriptor(t, r);
          s && !("get" in s ? !t.__esModule : s.writable || s.configurable) || (s = {
            enumerable: !0,
            get: function () {
              return t[r];
            }
          }), Object.defineProperty(e, n, s);
        } : function (e, t, r, n) {
          void 0 === n && (n = r), e[n] = t[r];
        }),
        s = this && this.__setModuleDefault || (Object.create ? function (e, t) {
          Object.defineProperty(e, "default", {
            enumerable: !0,
            value: t
          });
        } : function (e, t) {
          e.default = t;
        }),
        o = this && this.__importStar || function (e) {
          if (e && e.__esModule) return e;
          var t = {};
          if (null != e) for (var r in e) "default" !== r && Object.prototype.hasOwnProperty.call(e, r) && n(t, e, r);
          return s(t, e), t;
        };
      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.CookieJar = void 0;
      const i = r(16098),
        a = o(r(82715)),
        c = r(82715),
        l = r(46595),
        u = r(56218),
        d = r(80798),
        p = r(95379),
        m = r(95779),
        h = r(23779),
        f = r(21548),
        g = r(83707),
        y = r(18128),
        w = r(85024),
        v = r(19414),
        _ = {
          loose: !1,
          sameSiteContext: void 0,
          ignoreError: !1,
          http: !0
        },
        b = {
          http: !0,
          expire: !0,
          allPaths: !1,
          sameSiteContext: void 0,
          sort: void 0
        },
        S = 'Invalid sameSiteContext option for getCookies(); expected one of "strict", "lax", or "none"';
      function k(e) {
        if (e && "object" == typeof e && "hostname" in e && "string" == typeof e.hostname && "pathname" in e && "string" == typeof e.pathname && "protocol" in e && "string" == typeof e.protocol) return {
          hostname: e.hostname,
          pathname: e.pathname,
          protocol: e.protocol
        };
        if ("string" != typeof e) throw new c.ParameterError("`url` argument is not a string or URL.");
        try {
          return new URL(decodeURI(e));
        } catch {
          return new URL(e);
        }
      }
      function I(e) {
        const t = String(e).toLowerCase();
        return "none" === t || "lax" === t || "strict" === t ? t : void 0;
      }
      function x(e) {
        const t = e.toLowerCase();
        switch (t) {
          case f.PrefixSecurityEnum.STRICT:
          case f.PrefixSecurityEnum.SILENT:
          case f.PrefixSecurityEnum.DISABLED:
            return t;
          default:
            return f.PrefixSecurityEnum.SILENT;
        }
      }
      class E {
        constructor(e, t) {
          "boolean" == typeof t && (t = {
            rejectPublicSuffixes: t
          }), this.rejectPublicSuffixes = t?.rejectPublicSuffixes ?? !0, this.enableLooseMode = t?.looseMode ?? !1, this.allowSpecialUseDomain = t?.allowSpecialUseDomain ?? !0, this.prefixSecurity = x(t?.prefixSecurity ?? "silent"), this.store = e ?? new u.MemoryCookieStore();
        }
        callSync(e) {
          if (!this.store.synchronous) throw new Error("CookieJar store is not synchronous; use async API instead.");
          let t,
            r = null;
          try {
            e.call(this, (e, n) => {
              r = e, t = n;
            });
          } catch (e) {
            r = e;
          }
          if (r) throw r;
          return t;
        }
        setCookie(e, t, r, n) {
          "function" == typeof r && (n = r, r = void 0);
          const s = (0, m.createPromiseCallback)(n),
            o = s.callback;
          let c;
          try {
            if ("string" == typeof t && a.validate(a.isNonEmptyString(t), n, (0, m.safeToString)(r)), c = k(t), "function" == typeof t) return s.reject(new Error("No URL was specified"));
            if ("function" == typeof r && (r = _), a.validate("function" == typeof o, o), !a.isNonEmptyString(e) && !a.isObject(e) && e instanceof String && 0 == e.length) return s.resolve(void 0);
          } catch (e) {
            return s.reject(e);
          }
          const l = (0, h.canonicalDomain)(c.hostname) ?? null,
            u = r?.loose || this.enableLooseMode;
          let d = null;
          if (r?.sameSiteContext && (d = I(r.sameSiteContext), !d)) return s.reject(new Error(S));
          if ("string" == typeof e || e instanceof String) {
            const t = p.Cookie.parse(e.toString(), {
              loose: u
            });
            if (!t) {
              const e = new Error("Cookie failed to parse");
              return r?.ignoreError ? s.resolve(void 0) : s.reject(e);
            }
            e = t;
          } else if (!(e instanceof p.Cookie)) {
            const e = new Error("First argument to setCookie must be a Cookie object or string");
            return r?.ignoreError ? s.resolve(void 0) : s.reject(e);
          }
          const w = r?.now || new Date();
          if (this.rejectPublicSuffixes && e.domain) try {
            const t = e.cdomain();
            if (null == ("string" == typeof t ? (0, i.getPublicSuffix)(t, {
              allowSpecialUseDomain: this.allowSpecialUseDomain,
              ignoreError: r?.ignoreError
            }) : null) && !f.IP_V6_REGEX_OBJECT.test(e.domain)) {
              const e = new Error("Cookie has domain set to a public suffix");
              return r?.ignoreError ? s.resolve(void 0) : s.reject(e);
            }
          } catch (e) {
            return r?.ignoreError ? s.resolve(void 0) : s.reject(e);
          }
          if (e.domain) {
            if (!(0, y.domainMatch)(l ?? void 0, e.cdomain() ?? void 0, !1)) {
              const t = new Error(`Cookie not in this host's domain. Cookie:${e.cdomain() ?? "null"} Request:${l ?? "null"}`);
              return r?.ignoreError ? s.resolve(void 0) : s.reject(t);
            }
            null == e.hostOnly && (e.hostOnly = !1);
          } else e.hostOnly = !0, e.domain = l;
          if (e.path && "/" === e.path[0] || (e.path = (0, g.defaultPath)(c.pathname), e.pathIsDefault = !0), !1 === r?.http && e.httpOnly) {
            const e = new Error("Cookie is HttpOnly and this isn't an HTTP API");
            return r.ignoreError ? s.resolve(void 0) : s.reject(e);
          }
          if ("none" !== e.sameSite && void 0 !== e.sameSite && d && "none" === d) {
            const e = new Error("Cookie is SameSite but this is a cross-origin request");
            return r?.ignoreError ? s.resolve(void 0) : s.reject(e);
          }
          const v = this.prefixSecurity === f.PrefixSecurityEnum.SILENT;
          if (!(this.prefixSecurity === f.PrefixSecurityEnum.DISABLED)) {
            let t,
              n = !1;
            if (!function (e) {
              return !("string" == typeof e.key && e.key.startsWith("__Secure-")) || e.secure;
            }(e) ? (n = !0, t = "Cookie has __Secure prefix but Secure attribute is not set") : function (e) {
              return !("string" == typeof e.key && e.key.startsWith("__Host-")) || Boolean(e.secure && e.hostOnly && null != e.path && "/" === e.path);
            }(e) || (n = !0, t = "Cookie has __Host prefix but either Secure or HostOnly attribute is not set or Path is not '/'"), n) return r?.ignoreError || v ? s.resolve(void 0) : s.reject(new Error(t));
          }
          const b = this.store;
          b.updateCookie || (b.updateCookie = async function (e, t, r) {
            return this.putCookie(t).then(() => r?.(null), e => r?.(e));
          });
          return b.findCookie(e.domain, e.path, e.key, (function (t, n) {
            if (t) return void o(t);
            const s = function (t) {
              t ? o(t) : o(null, "string" == typeof e ? void 0 : e);
            };
            if (n) {
              if (r && "http" in r && !1 === r.http && n.httpOnly) return t = new Error("old Cookie is HttpOnly and this isn't an HTTP API"), void (r.ignoreError ? o(null, void 0) : o(t));
              e instanceof p.Cookie && (e.creation = n.creation, e.creationIndex = n.creationIndex, e.lastAccessed = w, b.updateCookie(n, e, s));
            } else e instanceof p.Cookie && (e.creation = e.lastAccessed = w, b.putCookie(e, s));
          })), s.promise;
        }
        setCookieSync(e, t, r) {
          const n = r ? this.setCookie.bind(this, e, t, r) : this.setCookie.bind(this, e, t);
          return this.callSync(n);
        }
        getCookies(e, t, r) {
          "function" == typeof t ? (r = t, t = b) : void 0 === t && (t = b);
          const n = (0, m.createPromiseCallback)(r),
            s = n.callback;
          let o;
          try {
            "string" == typeof e && a.validate(a.isNonEmptyString(e), s, e), o = k(e), a.validate(a.isObject(t), s, (0, m.safeToString)(t)), a.validate("function" == typeof s, s);
          } catch (e) {
            return n.reject(e);
          }
          const i = (0, h.canonicalDomain)(o.hostname),
            c = o.pathname || "/",
            l = o.protocol && ("https:" == o.protocol || "wss:" == o.protocol);
          let u = 0;
          if (t.sameSiteContext) {
            const e = I(t.sameSiteContext);
            if (null == e) return n.reject(new Error(S));
            if (u = p.Cookie.sameSiteLevel[e], !u) return n.reject(new Error(S));
          }
          const f = t.http ?? !0,
            g = Date.now(),
            v = t.expire ?? !0,
            _ = t.allPaths ?? !1,
            x = this.store;
          function E(e) {
            if (e.hostOnly) {
              if (e.domain != i) return !1;
            } else if (!(0, y.domainMatch)(i ?? void 0, e.domain ?? void 0, !1)) return !1;
            if (!_ && "string" == typeof e.path && !(0, d.pathMatch)(c, e.path)) return !1;
            if (e.secure && !l) return !1;
            if (e.httpOnly && !f) return !1;
            if (u) {
              let t;
              if (t = "lax" === e.sameSite ? p.Cookie.sameSiteLevel.lax : "strict" === e.sameSite ? p.Cookie.sameSiteLevel.strict : p.Cookie.sameSiteLevel.none, t > u) return !1;
            }
            const t = e.expiryTime();
            return !(v && null != t && t <= g) || (x.removeCookie(e.domain, e.path, e.key, () => {}), !1);
          }
          return x.findCookies(i, _ ? null : c, this.allowSpecialUseDomain, (e, r) => {
            if (e) return void s(e);
            if (null == r) return void s(null, []);
            r = r.filter(E), "sort" in t && !1 !== t.sort && (r = r.sort(w.cookieCompare));
            const n = new Date();
            for (const e of r) e.lastAccessed = n;
            s(null, r);
          }), n.promise;
        }
        getCookiesSync(e, t) {
          return this.callSync(this.getCookies.bind(this, e, t)) ?? [];
        }
        getCookieString(e, t, r) {
          "function" == typeof t && (r = t, t = void 0);
          const n = (0, m.createPromiseCallback)(r);
          return this.getCookies(e, t, (function (e, t) {
            e ? n.callback(e) : n.callback(null, t?.sort(w.cookieCompare).map(e => e.cookieString()).join("; "));
          })), n.promise;
        }
        getCookieStringSync(e, t) {
          return this.callSync(t ? this.getCookieString.bind(this, e, t) : this.getCookieString.bind(this, e)) ?? "";
        }
        getSetCookieStrings(e, t, r) {
          "function" == typeof t && (r = t, t = void 0);
          const n = (0, m.createPromiseCallback)(r);
          return this.getCookies(e, t, (function (e, t) {
            e ? n.callback(e) : n.callback(null, t?.map(e => e.toString()));
          })), n.promise;
        }
        getSetCookieStringsSync(e, t = {}) {
          return this.callSync(this.getSetCookieStrings.bind(this, e, t)) ?? [];
        }
        serialize(e) {
          const t = (0, m.createPromiseCallback)(e);
          let r = this.store.constructor.name;
          a.isObject(r) && (r = null);
          const n = {
            version: `tough-cookie@${v.version}`,
            storeType: r,
            rejectPublicSuffixes: this.rejectPublicSuffixes,
            enableLooseMode: this.enableLooseMode,
            allowSpecialUseDomain: this.allowSpecialUseDomain,
            prefixSecurity: x(this.prefixSecurity),
            cookies: []
          };
          return "function" != typeof this.store.getAllCookies ? t.reject(new Error("store does not support getAllCookies and cannot be serialized")) : (this.store.getAllCookies((e, r) => {
            e ? t.callback(e) : null != r ? (n.cookies = r.map(e => {
              const t = e.toJSON();
              return delete t.creationIndex, t;
            }), t.callback(null, n)) : t.callback(null, n);
          }), t.promise);
        }
        serializeSync() {
          return this.callSync(e => {
            this.serialize(e);
          });
        }
        toJSON() {
          return this.serializeSync();
        }
        _importCookies(e, t) {
          let r;
          if (e && "object" == typeof e && (0, m.inOperator)("cookies", e) && Array.isArray(e.cookies) && (r = e.cookies), !r) return void t(new Error("serialized jar has no cookies array"), void 0);
          r = r.slice();
          const n = e => {
            if (e) t(e, void 0);else if (Array.isArray(r)) {
              if (!r.length) return void t(e, this);
              let s;
              try {
                s = p.Cookie.fromJSON(r.shift());
              } catch (e) {
                return void t(e instanceof Error ? e : new Error(), void 0);
              }
              if (void 0 === s) return void n(null);
              this.store.putCookie(s, n);
            }
          };
          n(null);
        }
        _importCookiesSync(e) {
          this.callSync(this._importCookies.bind(this, e));
        }
        clone(e, t) {
          "function" == typeof e && (t = e, e = void 0);
          const r = (0, m.createPromiseCallback)(t),
            n = r.callback;
          return this.serialize((t, s) => t ? r.reject(t) : E.deserialize(s ?? "", e, n)), r.promise;
        }
        _cloneSync(e) {
          const t = e && "function" != typeof e ? this.clone.bind(this, e) : this.clone.bind(this);
          return this.callSync(e => {
            t(e);
          });
        }
        cloneSync(e) {
          if (!e) return this._cloneSync();
          if (!e.synchronous) throw new Error("CookieJar clone destination store is not synchronous; use async API instead.");
          return this._cloneSync(e);
        }
        removeAllCookies(e) {
          const t = (0, m.createPromiseCallback)(e),
            r = t.callback,
            n = this.store;
          return "function" == typeof n.removeAllCookies && n.removeAllCookies !== l.Store.prototype.removeAllCookies ? (n.removeAllCookies(r), t.promise) : (n.getAllCookies((e, t) => {
            if (e) return void r(e);
            if (t || (t = []), 0 === t.length) return void r(null, void 0);
            let s = 0;
            const o = [],
              i = function (e) {
                e && o.push(e), s++, s !== t.length || (o[0] ? r(o[0]) : r(null, void 0));
              };
            t.forEach(e => {
              n.removeCookie(e.domain, e.path, e.key, i);
            });
          }), t.promise);
        }
        removeAllCookiesSync() {
          this.callSync(e => {
            this.removeAllCookies(e);
          });
        }
        static deserialize(e, t, r) {
          "function" == typeof t && (r = t, t = void 0);
          const n = (0, m.createPromiseCallback)(r);
          let s;
          if ("string" == typeof e) try {
            s = JSON.parse(e);
          } catch (e) {
            return n.reject(e instanceof Error ? e : new Error());
          } else s = e;
          const o = e => s && "object" == typeof s && (0, m.inOperator)(e, s) ? s[e] : void 0,
            i = e => {
              const t = o(e);
              return "boolean" == typeof t ? t : void 0;
            },
            a = new E(t, {
              rejectPublicSuffixes: i("rejectPublicSuffixes"),
              looseMode: i("enableLooseMode"),
              allowSpecialUseDomain: i("allowSpecialUseDomain"),
              prefixSecurity: x((e => {
                const t = o(e);
                return "string" == typeof t ? t : void 0;
              })("prefixSecurity") ?? "silent")
            });
          return a._importCookies(s, e => {
            e ? n.callback(e) : n.callback(null, a);
          }), n.promise;
        }
        static deserializeSync(e, t) {
          const r = "string" == typeof e ? JSON.parse(e) : e,
            n = e => r && "object" == typeof r && (0, m.inOperator)(e, r) ? r[e] : void 0,
            s = e => {
              const t = n(e);
              return "boolean" == typeof t ? t : void 0;
            },
            o = new E(t, {
              rejectPublicSuffixes: s("rejectPublicSuffixes"),
              looseMode: s("enableLooseMode"),
              allowSpecialUseDomain: s("allowSpecialUseDomain"),
              prefixSecurity: x((e => {
                const t = n(e);
                return "string" == typeof t ? t : void 0;
              })("prefixSecurity") ?? "silent")
            });
          if (!o.store.synchronous) throw new Error("CookieJar store is not synchronous; use async API instead.");
          return o._importCookiesSync(r), o;
        }
        static fromJSON(e, t) {
          return E.deserializeSync(e, t);
        }
      }
      t.CookieJar = E;
    },
    83707(e, t) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.defaultPath = function (e) {
        if (!e || "/" !== e.slice(0, 1)) return "/";
        if ("/" === e) return e;
        const t = e.lastIndexOf("/");
        if (0 === t) return "/";
        return e.slice(0, t);
      };
    },
    18128(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.domainMatch = function (e, t, r) {
        if (null == e || null == t) return;
        let o, i;
        !1 !== r ? (o = (0, n.canonicalDomain)(e), i = (0, n.canonicalDomain)(t)) : (o = e, i = t);
        if (null == o || null == i) return;
        if (o == i) return !0;
        const a = o.lastIndexOf(i);
        if (a <= 0) return !1;
        if (o.length !== i.length + a) return !1;
        if ("." !== o.substring(a - 1, a)) return !1;
        return !s.test(o);
      };
      const n = r(23779),
        s = /(?:^(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}$)|(?:^(?:(?:[a-f\d]{1,4}:){7}(?:[a-f\d]{1,4}|:)|(?:[a-f\d]{1,4}:){6}(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}|:[a-f\d]{1,4}|:)|(?:[a-f\d]{1,4}:){5}(?::(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}|(?::[a-f\d]{1,4}){1,2}|:)|(?:[a-f\d]{1,4}:){4}(?:(?::[a-f\d]{1,4}){0,1}:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}|(?::[a-f\d]{1,4}){1,3}|:)|(?:[a-f\d]{1,4}:){3}(?:(?::[a-f\d]{1,4}){0,2}:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}|(?::[a-f\d]{1,4}){1,4}|:)|(?:[a-f\d]{1,4}:){2}(?:(?::[a-f\d]{1,4}){0,3}:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}|(?::[a-f\d]{1,4}){1,5}|:)|(?:[a-f\d]{1,4}:){1}(?:(?::[a-f\d]{1,4}){0,4}:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}|(?::[a-f\d]{1,4}){1,6}|:)|(?::(?:(?::[a-f\d]{1,4}){0,5}:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}|(?::[a-f\d]{1,4}){1,7}|:)))$)/;
    },
    92658(e, t) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.formatDate = function (e) {
        return e.toUTCString();
      };
    },
    58485(e, t, r) {
      "use strict";

      t.cP = t.Hk = void 0;
      var n = r(56218);
      var s = r(80798);
      var o = r(47204);
      var i = r(16098);
      var a = r(46595);
      var c = r(82715);
      var l = r(19414);
      var u = r(23779);
      var d = r(21548);
      var p = r(95379);
      Object.defineProperty(t, "Hk", {
        enumerable: !0,
        get: function () {
          return p.Cookie;
        }
      });
      var m = r(85024);
      var h = r(6066);
      Object.defineProperty(t, "cP", {
        enumerable: !0,
        get: function () {
          return h.CookieJar;
        }
      });
      var f = r(83707);
      var g = r(18128);
      var y = r(92658);
      var w = r(55606);
      var v = r(73176);
      const _ = r(95379);
    }