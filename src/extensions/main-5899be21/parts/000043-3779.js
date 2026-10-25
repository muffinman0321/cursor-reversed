3779(t, r, e) {
      "use strict";

      Object.defineProperty(r, "__esModule", {
        value: !0
      }), r.canonicalDomain = function (t) {
        if (null == t) return;
        let r = t.trim().replace(/^\./, "");
        if (n.IP_V6_REGEX_OBJECT.test(r)) return r.startsWith("[") || (r = "[" + r), r.endsWith("]") || (r += "]"), s(r).slice(1, -1);
        if (/[^\u0001-\u007f]/.test(r)) return s(r);
        return r.toLowerCase();
      };
      const n = e(1548);
      function s(t) {
        return new URL(`http://${t}`).hostname;
      }
    },
    1548(t, r) {
      "use strict";

      Object.defineProperty(r, "__esModule", {
        value: !0
      }), r.IP_V6_REGEX_OBJECT = r.PrefixSecurityEnum = void 0, r.PrefixSecurityEnum = {
        SILENT: "silent",
        STRICT: "strict",
        DISABLED: "unsafe-disabled"
      }, Object.freeze(r.PrefixSecurityEnum);
      const e = "\n\\[?(?:\n(?:[a-fA-F\\d]{1,4}:){7}(?:[a-fA-F\\d]{1,4}|:)|\n(?:[a-fA-F\\d]{1,4}:){6}(?:(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)(?:\\.(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)){3}|:[a-fA-F\\d]{1,4}|:)|\n(?:[a-fA-F\\d]{1,4}:){5}(?::(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)(?:\\.(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)){3}|(?::[a-fA-F\\d]{1,4}){1,2}|:)|\n(?:[a-fA-F\\d]{1,4}:){4}(?:(?::[a-fA-F\\d]{1,4}){0,1}:(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)(?:\\.(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)){3}|(?::[a-fA-F\\d]{1,4}){1,3}|:)|\n(?:[a-fA-F\\d]{1,4}:){3}(?:(?::[a-fA-F\\d]{1,4}){0,2}:(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)(?:\\.(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)){3}|(?::[a-fA-F\\d]{1,4}){1,4}|:)|\n(?:[a-fA-F\\d]{1,4}:){2}(?:(?::[a-fA-F\\d]{1,4}){0,3}:(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)(?:\\.(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)){3}|(?::[a-fA-F\\d]{1,4}){1,5}|:)|\n(?:[a-fA-F\\d]{1,4}:){1}(?:(?::[a-fA-F\\d]{1,4}){0,4}:(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)(?:\\.(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)){3}|(?::[a-fA-F\\d]{1,4}){1,6}|:)|\n(?::(?:(?::[a-fA-F\\d]{1,4}){0,5}:(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)(?:\\.(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)){3}|(?::[a-fA-F\\d]{1,4}){1,7}|:))\n)(?:%[0-9a-zA-Z]{1,})?\\]?\n".replace(/\s*\/\/.*$/gm, "").replace(/\n/g, "").trim();
      r.IP_V6_REGEX_OBJECT = new RegExp(`^${e}$`);
    },
    5379(t, r, e) {
      "use strict";

      var n = this && this.__createBinding || (Object.create ? function (t, r, e, n) {
          void 0 === n && (n = e);
          var s = Object.getOwnPropertyDescriptor(r, e);
          s && !("get" in s ? !r.__esModule : s.writable || s.configurable) || (s = {
            enumerable: !0,
            get: function () {
              return r[e];
            }
          }), Object.defineProperty(t, n, s);
        } : function (t, r, e, n) {
          void 0 === n && (n = e), t[n] = r[e];
        }),
        s = this && this.__setModuleDefault || (Object.create ? function (t, r) {
          Object.defineProperty(t, "default", {
            enumerable: !0,
            value: r
          });
        } : function (t, r) {
          t.default = r;
        }),
        i = this && this.__importStar || function (t) {
          if (t && t.__esModule) return t;
          var r = {};
          if (null != t) for (var e in t) "default" !== e && Object.prototype.hasOwnProperty.call(t, e) && n(r, t, e);
          return s(r, t), r;
        };
      Object.defineProperty(r, "__esModule", {
        value: !0
      }), r.Cookie = void 0;
      const o = e(6098),
        a = i(e(2715)),
        u = e(5779),
        c = e(2658),
        l = e(5606),
        m = e(3779),
        d = /^[\x21\x23-\x2B\x2D-\x3A\x3C-\x5B\x5D-\x7E]+$/,
        f = /[\x20-\x3A\x3C-\x7E]+/,
        p = /[\x00-\x1F]/,
        h = ["\n", "\r", "\0"];
      function g(t, r) {
        let e,
          n,
          s = (t = function (t) {
            if (a.isEmptyString(t)) return t;
            for (let r = 0; r < h.length; r++) {
              const e = h[r],
                n = e ? t.indexOf(e) : -1;
              -1 !== n && (t = t.slice(0, n));
            }
            return t;
          }(t)).indexOf("=");
        if (r) 0 === s && (s = (t = t.substring(1)).indexOf("="));else if (s <= 0) return;
        if (s <= 0 ? (e = "", n = t.trim()) : (e = t.slice(0, s).trim(), n = t.slice(s + 1).trim()), p.test(e) || p.test(n)) return;
        const i = new w();
        return i.key = e, i.value = n, i;
      }
      function _(t) {
        if (!t || a.isEmptyString(t)) return;
        let r;
        if ("string" == typeof t) try {
          r = JSON.parse(t);
        } catch {
          return;
        } else r = t;
        const e = new w();
        return w.serializableProperties.forEach(t => {
          if (r && "object" == typeof r && (0, u.inOperator)(t, r)) {
            const n = r[t];
            if (void 0 === n) return;
            if ((0, u.inOperator)(t, y) && n === y[t]) return;
            switch (t) {
              case "key":
              case "value":
              case "sameSite":
                "string" == typeof n && (e[t] = n);
                break;
              case "expires":
              case "creation":
              case "lastAccessed":
                "number" == typeof n || "string" == typeof n || n instanceof Date ? e[t] = "Infinity" == r[t] ? "Infinity" : new Date(n) : null === n && (e[t] = null);
                break;
              case "maxAge":
                "number" != typeof n && "Infinity" !== n && "-Infinity" !== n || (e[t] = n);
                break;
              case "domain":
              case "path":
                "string" != typeof n && null !== n || (e[t] = n);
                break;
              case "secure":
              case "httpOnly":
                "boolean" == typeof n && (e[t] = n);
                break;
              case "extensions":
                Array.isArray(n) && n.every(t => "string" == typeof t) && (e[t] = n);
                break;
              case "hostOnly":
              case "pathIsDefault":
                "boolean" != typeof n && null !== n || (e[t] = n);
            }
          }
        }), e;
      }
      const y = {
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
      class w {
        constructor(t = {}) {
          this.key = t.key ?? y.key, this.value = t.value ?? y.value, this.expires = t.expires ?? y.expires, this.maxAge = t.maxAge ?? y.maxAge, this.domain = t.domain ?? y.domain, this.path = t.path ?? y.path, this.secure = t.secure ?? y.secure, this.httpOnly = t.httpOnly ?? y.httpOnly, this.extensions = t.extensions ?? y.extensions, this.creation = t.creation ?? y.creation, this.hostOnly = t.hostOnly ?? y.hostOnly, this.pathIsDefault = t.pathIsDefault ?? y.pathIsDefault, this.lastAccessed = t.lastAccessed ?? y.lastAccessed, this.sameSite = t.sameSite ?? y.sameSite, this.creation = t.creation ?? new Date(), Object.defineProperty(this, "creationIndex", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: ++w.cookiesCreated
          }), this.creationIndex = w.cookiesCreated;
        }
        [Symbol.for("nodejs.util.inspect.custom")]() {
          const t = Date.now(),
            r = null != this.hostOnly ? this.hostOnly.toString() : "?",
            e = this.creation && "Infinity" !== this.creation ? `${String(t - this.creation.getTime())}ms` : "?",
            n = this.lastAccessed && "Infinity" !== this.lastAccessed ? `${String(t - this.lastAccessed.getTime())}ms` : "?";
          return `Cookie="${this.toString()}; hostOnly=${r}; aAge=${n}; cAge=${e}"`;
        }
        toJSON() {
          const t = {};
          for (const r of w.serializableProperties) {
            const e = this[r];
            if (e !== y[r]) switch (r) {
              case "key":
              case "value":
              case "sameSite":
                "string" == typeof e && (t[r] = e);
                break;
              case "expires":
              case "creation":
              case "lastAccessed":
                "number" == typeof e || "string" == typeof e || e instanceof Date ? t[r] = "Infinity" == e ? "Infinity" : new Date(e).toISOString() : null === e && (t[r] = null);
                break;
              case "maxAge":
                "number" != typeof e && "Infinity" !== e && "-Infinity" !== e || (t[r] = e);
                break;
              case "domain":
              case "path":
                "string" != typeof e && null !== e || (t[r] = e);
                break;
              case "secure":
              case "httpOnly":
                "boolean" == typeof e && (t[r] = e);
                break;
              case "extensions":
                Array.isArray(e) && (t[r] = e);
                break;
              case "hostOnly":
              case "pathIsDefault":
                "boolean" != typeof e && null !== e || (t[r] = e);
            }
          }
          return t;
        }
        clone() {
          return _(this.toJSON());
        }
        validate() {
          if (!this.value || !d.test(this.value)) return !1;
          if (!("Infinity" == this.expires || this.expires instanceof Date || (0, l.parseDate)(this.expires))) return !1;
          if (null != this.maxAge && "Infinity" !== this.maxAge && ("-Infinity" === this.maxAge || this.maxAge <= 0)) return !1;
          if (null != this.path && !f.test(this.path)) return !1;
          const t = this.cdomain();
          if (t) {
            if (t.match(/\.$/)) return !1;
            if (null == (0, o.getPublicSuffix)(t)) return !1;
          }
          return !0;
        }
        setExpires(t) {
          t instanceof Date ? this.expires = t : this.expires = (0, l.parseDate)(t) || "Infinity";
        }
        setMaxAge(t) {
          this.maxAge = t === 1 / 0 ? "Infinity" : t === -1 / 0 ? "-Infinity" : t;
        }
        cookieString() {
          const t = this.value || "";
          return this.key ? `${this.key}=${t}` : t;
        }
        toString() {
          let t = this.cookieString();
          return "Infinity" != this.expires && this.expires instanceof Date && (t += `; Expires=${(0, c.formatDate)(this.expires)}`), null != this.maxAge && this.maxAge != 1 / 0 && (t += `; Max-Age=${String(this.maxAge)}`), this.domain && !this.hostOnly && (t += `; Domain=${this.domain}`), this.path && (t += `; Path=${this.path}`), this.secure && (t += "; Secure"), this.httpOnly && (t += "; HttpOnly"), this.sameSite && "none" !== this.sameSite && (this.sameSite.toLowerCase() === w.sameSiteCanonical.lax.toLowerCase() ? t += `; SameSite=${w.sameSiteCanonical.lax}` : this.sameSite.toLowerCase() === w.sameSiteCanonical.strict.toLowerCase() ? t += `; SameSite=${w.sameSiteCanonical.strict}` : t += `; SameSite=${this.sameSite}`), this.extensions && this.extensions.forEach(r => {
            t += `; ${r}`;
          }), t;
        }
        TTL(t = Date.now()) {
          if (null != this.maxAge && "number" == typeof this.maxAge) return this.maxAge <= 0 ? 0 : 1e3 * this.maxAge;
          const r = this.expires;
          return "Infinity" === r ? 1 / 0 : (r?.getTime() ?? t) - (t || Date.now());
        }
        expiryTime(t) {
          if (null != this.maxAge) {
            const r = t || this.lastAccessed || new Date(),
              e = "number" == typeof this.maxAge ? this.maxAge : -1 / 0,
              n = e <= 0 ? -1 / 0 : 1e3 * e;
            return "Infinity" === r ? 1 / 0 : r.getTime() + n;
          }
          return "Infinity" == this.expires ? 1 / 0 : this.expires ? this.expires.getTime() : void 0;
        }
        expiryDate(t) {
          const r = this.expiryTime(t);
          return r == 1 / 0 ? new Date(2147483647e3) : r == -1 / 0 ? new Date(0) : null == r ? void 0 : new Date(r);
        }
        isPersistent() {
          return null != this.maxAge || "Infinity" != this.expires;
        }
        canonicalizedDomain() {
          return (0, m.canonicalDomain)(this.domain);
        }
        cdomain() {
          return (0, m.canonicalDomain)(this.domain);
        }
        static parse(t, r) {
          return function (t, r) {
            if (a.isEmptyString(t) || !a.isString(t)) return;
            const e = (t = t.trim()).indexOf(";"),
              n = g(-1 === e ? t : t.slice(0, e), r?.loose ?? !1);
            if (!n) return;
            if (-1 === e) return n;
            const s = t.slice(e + 1).trim();
            if (0 === s.length) return n;
            const i = s.split(";");
            for (; i.length;) {
              const t = (i.shift() ?? "").trim();
              if (0 === t.length) continue;
              const r = t.indexOf("=");
              let e, s;
              switch (-1 === r ? (e = t, s = null) : (e = t.slice(0, r), s = t.slice(r + 1)), e = e.trim().toLowerCase(), s && (s = s.trim()), e) {
                case "expires":
                  if (s) {
                    const t = (0, l.parseDate)(s);
                    t && (n.expires = t);
                  }
                  break;
                case "max-age":
                  if (s && /^-?[0-9]+$/.test(s)) {
                    const t = parseInt(s, 10);
                    n.setMaxAge(t);
                  }
                  break;
                case "domain":
                  if (s) {
                    const t = s.trim().replace(/^\./, "");
                    t && (n.domain = t.toLowerCase());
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
                  n.extensions = n.extensions || [], n.extensions.push(t);
              }
            }
            return n;
          }(t, r);
        }
        static fromJSON(t) {
          return _(t);
        }
      }
      r.Cookie = w, w.cookiesCreated = 0, w.sameSiteLevel = {
        strict: 3,
        lax: 2,
        none: 1
      }, w.sameSiteCanonical = {
        strict: "Strict",
        lax: "Lax"
      }, w.serializableProperties = ["key", "value", "expires", "maxAge", "domain", "path", "secure", "httpOnly", "extensions", "hostOnly", "pathIsDefault", "creation", "lastAccessed", "sameSite"];
    },
    5024(t, r) {
      "use strict";

      Object.defineProperty(r, "__esModule", {
        value: !0
      }), r.cookieCompare = function (t, r) {
        let n;
        const s = t.path ? t.path.length : 0,
          i = r.path ? r.path.length : 0;
        if (n = i - s, 0 !== n) return n;
        const o = t.creation && t.creation instanceof Date ? t.creation.getTime() : e,
          a = r.creation && r.creation instanceof Date ? r.creation.getTime() : e;
        if (n = o - a, 0 !== n) return n;
        return n = (t.creationIndex || 0) - (r.creationIndex || 0), n;
      };
      const e = 2147483647e3;
    },
    6066(t, r, e) {
      "use strict";

      var n = this && this.__createBinding || (Object.create ? function (t, r, e, n) {
          void 0 === n && (n = e);
          var s = Object.getOwnPropertyDescriptor(r, e);
          s && !("get" in s ? !r.__esModule : s.writable || s.configurable) || (s = {
            enumerable: !0,
            get: function () {
              return r[e];
            }
          }), Object.defineProperty(t, n, s);
        } : function (t, r, e, n) {
          void 0 === n && (n = e), t[n] = r[e];
        }),
        s = this && this.__setModuleDefault || (Object.create ? function (t, r) {
          Object.defineProperty(t, "default", {
            enumerable: !0,
            value: r
          });
        } : function (t, r) {
          t.default = r;
        }),
        i = this && this.__importStar || function (t) {
          if (t && t.__esModule) return t;
          var r = {};
          if (null != t) for (var e in t) "default" !== e && Object.prototype.hasOwnProperty.call(t, e) && n(r, t, e);
          return s(r, t), r;
        };
      Object.defineProperty(r, "__esModule", {
        value: !0
      }), r.CookieJar = void 0;
      const o = e(6098),
        a = i(e(2715)),
        u = e(2715),
        c = e(6595),
        l = e(6218),
        m = e(798),
        d = e(5379),
        f = e(5779),
        p = e(3779),
        h = e(1548),
        g = e(3707),
        _ = e(8128),
        y = e(5024),
        w = e(9414),
        J = {
          loose: !1,
          sameSiteContext: void 0,
          ignoreError: !1,
          http: !0
        },
        S = {
          http: !0,
          expire: !0,
          allPaths: !1,
          sameSiteContext: void 0,
          sort: void 0
        },
        B = 'Invalid sameSiteContext option for getCookies(); expected one of "strict", "lax", or "none"';
      function q(t) {
        if (t && "object" == typeof t && "hostname" in t && "string" == typeof t.hostname && "pathname" in t && "string" == typeof t.pathname && "protocol" in t && "string" == typeof t.protocol) return {
          hostname: t.hostname,
          pathname: t.pathname,
          protocol: t.protocol
        };
        if ("string" != typeof t) throw new u.ParameterError("`url` argument is not a string or URL.");
        try {
          return new URL(decodeURI(t));
        } catch {
          return new URL(t);
        }
      }
      function b(t) {
        const r = String(t).toLowerCase();
        return "none" === r || "lax" === r || "strict" === r ? r : void 0;
      }
      function v(t) {
        const r = t.toLowerCase();
        switch (r) {
          case h.PrefixSecurityEnum.STRICT:
          case h.PrefixSecurityEnum.SILENT:
          case h.PrefixSecurityEnum.DISABLED:
            return r;
          default:
            return h.PrefixSecurityEnum.SILENT;
        }
      }
      class k {
        constructor(t, r) {
          "boolean" == typeof r && (r = {
            rejectPublicSuffixes: r
          }), this.rejectPublicSuffixes = r?.rejectPublicSuffixes ?? !0, this.enableLooseMode = r?.looseMode ?? !1, this.allowSpecialUseDomain = r?.allowSpecialUseDomain ?? !0, this.prefixSecurity = v(r?.prefixSecurity ?? "silent"), this.store = t ?? new l.MemoryCookieStore();
        }
        callSync(t) {
          if (!this.store.synchronous) throw new Error("CookieJar store is not synchronous; use async API instead.");
          let r,
            e = null;
          try {
            t.call(this, (t, n) => {
              e = t, r = n;
            });
          } catch (t) {
            e = t;
          }
          if (e) throw e;
          return r;
        }
        setCookie(t, r, e, n) {
          "function" == typeof e && (n = e, e = void 0);
          const s = (0, f.createPromiseCallback)(n),
            i = s.callback;
          let u;
          try {
            if ("string" == typeof r && a.validate(a.isNonEmptyString(r), n, (0, f.safeToString)(e)), u = q(r), "function" == typeof r) return s.reject(new Error("No URL was specified"));
            if ("function" == typeof e && (e = J), a.validate("function" == typeof i, i), !a.isNonEmptyString(t) && !a.isObject(t) && t instanceof String && 0 == t.length) return s.resolve(void 0);
          } catch (t) {
            return s.reject(t);
          }
          const c = (0, p.canonicalDomain)(u.hostname) ?? null,
            l = e?.loose || this.enableLooseMode;
          let m = null;
          if (e?.sameSiteContext && (m = b(e.sameSiteContext), !m)) return s.reject(new Error(B));
          if ("string" == typeof t || t instanceof String) {
            const r = d.Cookie.parse(t.toString(), {
              loose: l
            });
            if (!r) {
              const t = new Error("Cookie failed to parse");
              return e?.ignoreError ? s.resolve(void 0) : s.reject(t);
            }
            t = r;
          } else if (!(t instanceof d.Cookie)) {
            const t = new Error("First argument to setCookie must be a Cookie object or string");
            return e?.ignoreError ? s.resolve(void 0) : s.reject(t);
          }
          const y = e?.now || new Date();
          if (this.rejectPublicSuffixes && t.domain) try {
            const r = t.cdomain();
            if (null == ("string" == typeof r ? (0, o.getPublicSuffix)(r, {
              allowSpecialUseDomain: this.allowSpecialUseDomain,
              ignoreError: e?.ignoreError
            }) : null) && !h.IP_V6_REGEX_OBJECT.test(t.domain)) {
              const t = new Error("Cookie has domain set to a public suffix");
              return e?.ignoreError ? s.resolve(void 0) : s.reject(t);
            }
          } catch (t) {
            return e?.ignoreError ? s.resolve(void 0) : s.reject(t);
          }
          if (t.domain) {
            if (!(0, _.domainMatch)(c ?? void 0, t.cdomain() ?? void 0, !1)) {
              const r = new Error(`Cookie not in this host's domain. Cookie:${t.cdomain() ?? "null"} Request:${c ?? "null"}`);
              return e?.ignoreError ? s.resolve(void 0) : s.reject(r);
            }
            null == t.hostOnly && (t.hostOnly = !1);
          } else t.hostOnly = !0, t.domain = c;
          if (t.path && "/" === t.path[0] || (t.path = (0, g.defaultPath)(u.pathname), t.pathIsDefault = !0), !1 === e?.http && t.httpOnly) {
            const t = new Error("Cookie is HttpOnly and this isn't an HTTP API");
            return e.ignoreError ? s.resolve(void 0) : s.reject(t);
          }
          if ("none" !== t.sameSite && void 0 !== t.sameSite && m && "none" === m) {
            const t = new Error("Cookie is SameSite but this is a cross-origin request");
            return e?.ignoreError ? s.resolve(void 0) : s.reject(t);
          }
          const w = this.prefixSecurity === h.PrefixSecurityEnum.SILENT;
          if (!(this.prefixSecurity === h.PrefixSecurityEnum.DISABLED)) {
            let r,
              n = !1;
            if (!function (t) {
              return !("string" == typeof t.key && t.key.startsWith("__Secure-")) || t.secure;
            }(t) ? (n = !0, r = "Cookie has __Secure prefix but Secure attribute is not set") : function (t) {
              return !("string" == typeof t.key && t.key.startsWith("__Host-")) || Boolean(t.secure && t.hostOnly && null != t.path && "/" === t.path);
            }(t) || (n = !0, r = "Cookie has __Host prefix but either Secure or HostOnly attribute is not set or Path is not '/'"), n) return e?.ignoreError || w ? s.resolve(void 0) : s.reject(new Error(r));
          }
          const S = this.store;
          S.updateCookie || (S.updateCookie = async function (t, r, e) {
            return this.putCookie(r).then(() => e?.(null), t => e?.(t));
          });
          return S.findCookie(t.domain, t.path, t.key, (function (r, n) {
            if (r) return void i(r);
            const s = function (r) {
              r ? i(r) : i(null, "string" == typeof t ? void 0 : t);
            };
            if (n) {
              if (e && "http" in e && !1 === e.http && n.httpOnly) return r = new Error("old Cookie is HttpOnly and this isn't an HTTP API"), void (e.ignoreError ? i(null, void 0) : i(r));
              t instanceof d.Cookie && (t.creation = n.creation, t.creationIndex = n.creationIndex, t.lastAccessed = y, S.updateCookie(n, t, s));
            } else t instanceof d.Cookie && (t.creation = t.lastAccessed = y, S.putCookie(t, s));
          })), s.promise;
        }
        setCookieSync(t, r, e) {
          const n = e ? this.setCookie.bind(this, t, r, e) : this.setCookie.bind(this, t, r);
          return this.callSync(n);
        }
        getCookies(t, r, e) {
          "function" == typeof r ? (e = r, r = S) : void 0 === r && (r = S);
          const n = (0, f.createPromiseCallback)(e),
            s = n.callback;
          let i;
          try {
            "string" == typeof t && a.validate(a.isNonEmptyString(t), s, t), i = q(t), a.validate(a.isObject(r), s, (0, f.safeToString)(r)), a.validate("function" == typeof s, s);
          } catch (t) {
            return n.reject(t);
          }
          const o = (0, p.canonicalDomain)(i.hostname),
            u = i.pathname || "/",
            c = i.protocol && ("https:" == i.protocol || "wss:" == i.protocol);
          let l = 0;
          if (r.sameSiteContext) {
            const t = b(r.sameSiteContext);
            if (null == t) return n.reject(new Error(B));
            if (l = d.Cookie.sameSiteLevel[t], !l) return n.reject(new Error(B));
          }
          const h = r.http ?? !0,
            g = Date.now(),
            w = r.expire ?? !0,
            J = r.allPaths ?? !1,
            v = this.store;
          function k(t) {
            if (t.hostOnly) {
              if (t.domain != o) return !1;
            } else if (!(0, _.domainMatch)(o ?? void 0, t.domain ?? void 0, !1)) return !1;
            if (!J && "string" == typeof t.path && !(0, m.pathMatch)(u, t.path)) return !1;
            if (t.secure && !c) return !1;
            if (t.httpOnly && !h) return !1;
            if (l) {
              let r;
              if (r = "lax" === t.sameSite ? d.Cookie.sameSiteLevel.lax : "strict" === t.sameSite ? d.Cookie.sameSiteLevel.strict : d.Cookie.sameSiteLevel.none, r > l) return !1;
            }
            const r = t.expiryTime();
            return !(w && null != r && r <= g) || (v.removeCookie(t.domain, t.path, t.key, () => {}), !1);
          }
          return v.findCookies(o, J ? null : u, this.allowSpecialUseDomain, (t, e) => {
            if (t) return void s(t);
            if (null == e) return void s(null, []);
            e = e.filter(k), "sort" in r && !1 !== r.sort && (e = e.sort(y.cookieCompare));
            const n = new Date();
            for (const t of e) t.lastAccessed = n;
            s(null, e);
          }), n.promise;
        }
        getCookiesSync(t, r) {
          return this.callSync(this.getCookies.bind(this, t, r)) ?? [];
        }
        getCookieString(t, r, e) {
          "function" == typeof r && (e = r, r = void 0);
          const n = (0, f.createPromiseCallback)(e);
          return this.getCookies(t, r, (function (t, r) {
            t ? n.callback(t) : n.callback(null, r?.sort(y.cookieCompare).map(t => t.cookieString()).join("; "));
          })), n.promise;
        }
        getCookieStringSync(t, r) {
          return this.callSync(r ? this.getCookieString.bind(this, t, r) : this.getCookieString.bind(this, t)) ?? "";
        }
        getSetCookieStrings(t, r, e) {
          "function" == typeof r && (e = r, r = void 0);
          const n = (0, f.createPromiseCallback)(e);
          return this.getCookies(t, r, (function (t, r) {
            t ? n.callback(t) : n.callback(null, r?.map(t => t.toString()));
          })), n.promise;
        }
        getSetCookieStringsSync(t, r = {}) {
          return this.callSync(this.getSetCookieStrings.bind(this, t, r)) ?? [];
        }
        serialize(t) {
          const r = (0, f.createPromiseCallback)(t);
          let e = this.store.constructor.name;
          a.isObject(e) && (e = null);
          const n = {
            version: `tough-cookie@${w.version}`,
            storeType: e,
            rejectPublicSuffixes: this.rejectPublicSuffixes,
            enableLooseMode: this.enableLooseMode,
            allowSpecialUseDomain: this.allowSpecialUseDomain,
            prefixSecurity: v(this.prefixSecurity),
            cookies: []
          };
          return "function" != typeof this.store.getAllCookies ? r.reject(new Error("store does not support getAllCookies and cannot be serialized")) : (this.store.getAllCookies((t, e) => {
            t ? r.callback(t) : null != e ? (n.cookies = e.map(t => {
              const r = t.toJSON();
              return delete r.creationIndex, r;
            }), r.callback(null, n)) : r.callback(null, n);
          }), r.promise);
        }
        serializeSync() {
          return this.callSync(t => {
            this.serialize(t);
          });
        }
        toJSON() {
          return this.serializeSync();
        }
        _importCookies(t, r) {
          let e;
          if (t && "object" == typeof t && (0, f.inOperator)("cookies", t) && Array.isArray(t.cookies) && (e = t.cookies), !e) return void r(new Error("serialized jar has no cookies array"), void 0);
          e = e.slice();
          const n = t => {
            if (t) r(t, void 0);else if (Array.isArray(e)) {
              if (!e.length) return void r(t, this);
              let s;
              try {
                s = d.Cookie.fromJSON(e.shift());
              } catch (t) {
                return void r(t instanceof Error ? t : new Error(), void 0);
              }
              if (void 0 === s) return void n(null);
              this.store.putCookie(s, n);
            }
          };
          n(null);
        }
        _importCookiesSync(t) {
          this.callSync(this._importCookies.bind(this, t));
        }
        clone(t, r) {
          "function" == typeof t && (r = t, t = void 0);
          const e = (0, f.createPromiseCallback)(r),
            n = e.callback;
          return this.serialize((r, s) => r ? e.reject(r) : k.deserialize(s ?? "", t, n)), e.promise;
        }
        _cloneSync(t) {
          const r = t && "function" != typeof t ? this.clone.bind(this, t) : this.clone.bind(this);
          return this.callSync(t => {
            r(t);
          });
        }
        cloneSync(t) {
          if (!t) return this._cloneSync();
          if (!t.synchronous) throw new Error("CookieJar clone destination store is not synchronous; use async API instead.");
          return this._cloneSync(t);
        }
        removeAllCookies(t) {
          const r = (0, f.createPromiseCallback)(t),
            e = r.callback,
            n = this.store;
          return "function" == typeof n.removeAllCookies && n.removeAllCookies !== c.Store.prototype.removeAllCookies ? (n.removeAllCookies(e), r.promise) : (n.getAllCookies((t, r) => {
            if (t) return void e(t);
            if (r || (r = []), 0 === r.length) return void e(null, void 0);
            let s = 0;
            const i = [],
              o = function (t) {
                t && i.push(t), s++, s !== r.length || (i[0] ? e(i[0]) : e(null, void 0));
              };
            r.forEach(t => {
              n.removeCookie(t.domain, t.path, t.key, o);
            });
          }), r.promise);
        }
        removeAllCookiesSync() {
          this.callSync(t => {
            this.removeAllCookies(t);
          });
        }
        static deserialize(t, r, e) {
          "function" == typeof r && (e = r, r = void 0);
          const n = (0, f.createPromiseCallback)(e);
          let s;
          if ("string" == typeof t) try {
            s = JSON.parse(t);
          } catch (t) {
            return n.reject(t instanceof Error ? t : new Error());
          } else s = t;
          const i = t => s && "object" == typeof s && (0, f.inOperator)(t, s) ? s[t] : void 0,
            o = t => {
              const r = i(t);
              return "boolean" == typeof r ? r : void 0;
            },
            a = new k(r, {
              rejectPublicSuffixes: o("rejectPublicSuffixes"),
              looseMode: o("enableLooseMode"),
              allowSpecialUseDomain: o("allowSpecialUseDomain"),
              prefixSecurity: v((t => {
                const r = i(t);
                return "string" == typeof r ? r : void 0;
              })("prefixSecurity") ?? "silent")
            });
          return a._importCookies(s, t => {
            t ? n.callback(t) : n.callback(null, a);
          }), n.promise;
        }
        static deserializeSync(t, r) {
          const e = "string" == typeof t ? JSON.parse(t) : t,
            n = t => e && "object" == typeof e && (0, f.inOperator)(t, e) ? e[t] : void 0,
            s = t => {
              const r = n(t);
              return "boolean" == typeof r ? r : void 0;
            },
            i = new k(r, {
              rejectPublicSuffixes: s("rejectPublicSuffixes"),
              looseMode: s("enableLooseMode"),
              allowSpecialUseDomain: s("allowSpecialUseDomain"),
              prefixSecurity: v((t => {
                const r = n(t);
                return "string" == typeof r ? r : void 0;
              })("prefixSecurity") ?? "silent")
            });
          if (!i.store.synchronous) throw new Error("CookieJar store is not synchronous; use async API instead.");
          return i._importCookiesSync(e), i;
        }
        static fromJSON(t, r) {
          return k.deserializeSync(t, r);
        }
      }
      r.CookieJar = k;
    },
    3707(t, r) {
      "use strict";

      Object.defineProperty(r, "__esModule", {
        value: !0
      }), r.defaultPath = function (t) {
        if (!t || "/" !== t.slice(0, 1)) return "/";
        if ("/" === t) return t;
        const r = t.lastIndexOf("/");
        if (0 === r) return "/";
        return t.slice(0, r);
      };
    },
    8128(t, r, e) {
      "use strict";

      Object.defineProperty(r, "__esModule", {
        value: !0
      }), r.domainMatch = function (t, r, e) {
        if (null == t || null == r) return;
        let i, o;
        !1 !== e ? (i = (0, n.canonicalDomain)(t), o = (0, n.canonicalDomain)(r)) : (i = t, o = r);
        if (null == i || null == o) return;
        if (i == o) return !0;
        const a = i.lastIndexOf(o);
        if (a <= 0) return !1;
        if (i.length !== o.length + a) return !1;
        if ("." !== i.substring(a - 1, a)) return !1;
        return !s.test(i);
      };
      const n = e(3779),
        s = /(?:^(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}$)|(?:^(?:(?:[a-f\d]{1,4}:){7}(?:[a-f\d]{1,4}|:)|(?:[a-f\d]{1,4}:){6}(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}|:[a-f\d]{1,4}|:)|(?:[a-f\d]{1,4}:){5}(?::(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}|(?::[a-f\d]{1,4}){1,2}|:)|(?:[a-f\d]{1,4}:){4}(?:(?::[a-f\d]{1,4}){0,1}:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}|(?::[a-f\d]{1,4}){1,3}|:)|(?:[a-f\d]{1,4}:){3}(?:(?::[a-f\d]{1,4}){0,2}:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}|(?::[a-f\d]{1,4}){1,4}|:)|(?:[a-f\d]{1,4}:){2}(?:(?::[a-f\d]{1,4}){0,3}:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}|(?::[a-f\d]{1,4}){1,5}|:)|(?:[a-f\d]{1,4}:){1}(?:(?::[a-f\d]{1,4}){0,4}:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}|(?::[a-f\d]{1,4}){1,6}|:)|(?::(?:(?::[a-f\d]{1,4}){0,5}:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}|(?::[a-f\d]{1,4}){1,7}|:)))$)/;
    },
    2658(t, r) {
      "use strict";

      Object.defineProperty(r, "__esModule", {
        value: !0
      }), r.formatDate = function (t) {
        return t.toUTCString();
      };
    },
    8485(t, r, e) {
      "use strict";

      r.cP = r.Hk = void 0;
      var n = e(6218);
      var s = e(798);
      var i = e(7204);
      var o = e(6098);
      var a = e(6595);
      var u = e(2715);
      var c = e(9414);
      var l = e(3779);
      var m = e(1548);
      var d = e(5379);
      Object.defineProperty(r, "Hk", {
        enumerable: !0,
        get: function () {
          return d.Cookie;
        }
      });
      var f = e(5024);
      var p = e(6066);
      Object.defineProperty(r, "cP", {
        enumerable: !0,
        get: function () {
          return p.CookieJar;
        }
      });
      var h = e(3707);
      var g = e(8128);
      var _ = e(2658);
      var y = e(5606);
      var w = e(3176);
      const J = e(5379);
    }