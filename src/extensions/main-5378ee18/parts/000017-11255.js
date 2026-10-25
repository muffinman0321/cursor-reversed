11255(e, t, r) {
      const {
        SMITHY_CONTEXT_KEY: n
      } = r(42909);
      function o(e, t) {
        return Object.prototype.hasOwnProperty.call(e, t);
      }
      class s {
        method;
        protocol;
        hostname;
        port;
        path;
        query;
        headers;
        username;
        password;
        fragment;
        body;
        constructor(e) {
          this.method = e.method || "GET", this.hostname = e.hostname || "localhost", this.port = e.port, this.query = e.query || {}, this.headers = e.headers || {}, this.body = e.body, this.protocol = e.protocol ? ":" !== e.protocol.slice(-1) ? `${e.protocol}:` : e.protocol : "https:", this.path = e.path ? "/" !== e.path.charAt(0) ? `/${e.path}` : e.path : "/", this.username = e.username, this.password = e.password, this.fragment = e.fragment;
        }
        static clone(e) {
          const t = new s({
            ...e,
            headers: {
              ...e.headers
            }
          });
          var r;
          return t.query && (t.query = (r = t.query, Object.keys(r).reduce((e, t) => {
            const n = r[t];
            return {
              ...e,
              [t]: Array.isArray(n) ? [...n] : n
            };
          }, {}))), t;
        }
        static isInstance(e) {
          if (!e) return !1;
          const t = e;
          return "method" in t && "protocol" in t && "hostname" in t && "path" in t && "object" == typeof t.query && "object" == typeof t.headers;
        }
        clone() {
          return s.clone(this);
        }
      }
      const i = new RegExp("^(?!.*-$)(?!-)[a-zA-Z0-9-]{1,63}$"),
        a = (e, t = !1) => {
          if (!t) return i.test(e);
          const r = e.split(".");
          for (const e of r) if (!a(e)) return !1;
          return !0;
        };
      function l(e) {
        const t = {};
        if (e = e.replace(/^\?/, "")) for (const r of e.split("&")) {
          let [e, n = null] = r.split("=");
          e = decodeURIComponent(e), n && (n = decodeURIComponent(n)), e in t ? Array.isArray(t[e]) ? t[e].push(n) : t[e] = [t[e], n] : t[e] = n;
        }
        return t;
      }
      const c = e => {
        if ("string" == typeof e) return c(new URL(e));
        const {
          hostname: t,
          pathname: r,
          port: n,
          protocol: o,
          search: s
        } = e;
        let i;
        return s && (i = l(s)), {
          hostname: t,
          port: n ? parseInt(n) : void 0,
          protocol: o,
          path: r,
          query: i
        };
      };
      t.HttpRequest = s, t.HttpResponse = class {
        statusCode;
        reason;
        headers;
        body;
        constructor(e) {
          this.statusCode = e.statusCode, this.reason = e.reason, this.headers = e.headers || {}, this.body = e.body;
        }
        static isInstance(e) {
          if (!e) return !1;
          const t = e;
          return "number" == typeof t.statusCode && "object" == typeof t.headers;
        }
      }, t.getSmithyContext = e => e[n] || (e[n] = {}), t.hasOwn = o, t.isValidHostLabel = a, t.isValidHostname = function (e) {
        return /^[a-z0-9][a-z0-9.-]*[a-z0-9]$/.test(e);
      }, t.normalizeProvider = e => {
        if ("function" == typeof e) return e;
        const t = Promise.resolve(e);
        return () => t;
      }, t.parseQueryString = l, t.parseUrl = c, t.toEndpointV1 = e => {
        if ("object" == typeof e) {
          if ("url" in e) {
            const t = c(e.url);
            if (e.headers) {
              t.headers = {};
              for (const r in e.headers) o(e.headers, r) && (t.headers[r.toLowerCase()] = e.headers[r].join(", "));
            }
            return t;
          }
          return e;
        }
        return c(e);
      };
    },
    63725(e, t, r) {
      "use strict";

      r.d(t, {
        C: () => o
      });
      var n = r(38353);
      class o extends n.m {
        name = "CredentialsProviderError";
        constructor(e, t = !0) {
          super(e, t), Object.setPrototypeOf(this, o.prototype);
        }
      }
    },
    38353(e, t, r) {
      "use strict";

      r.d(t, {
        m: () => n
      });
      class n extends Error {
        name = "ProviderError";
        tryNextLink;
        constructor(e, t = !0) {
          let r,
            o = !0;
          "boolean" == typeof t ? (r = void 0, o = t) : null != t && "object" == typeof t && (r = t.logger, o = t.tryNextLink ?? !0), super(e), this.tryNextLink = o, Object.setPrototypeOf(this, n.prototype), r?.debug?.(`@smithy/property-provider ${o ? "->" : "(!)"} ${e}`);
        }
        static from(e, t = !0) {
          return Object.assign(new this(e.message, t), e);
        }
      }
    },
    34661(e, t, r) {
      "use strict";

      var n = r(38353);
      r.d(t, ["c", 0, (...e) => async () => {
        if (0 === e.length) throw new n.m("No providers in chain");
        let t;
        for (const r of e) try {
          return await r();
        } catch (e) {
          if (t = e, e?.tryNextLink) continue;
          throw e;
        }
        throw t;
      }]);
    },
    76964(e, t, r) {
      "use strict";

      const n = "AWS_PROFILE";
      r.d(t, ["Bz", 0, e => e.profile || process.env[n] || "default", "Ch", 0, n]);
    },
    67857(e, t, r) {
      "use strict";

      var n;
      r.d(t, {
        U: () => n
      }), function (e) {
        e.HTTP = "http", e.HTTPS = "https";
      }(n || (n = {}));
    },
    30338(e, t, r) {
      "use strict";

      var n;
      r.d(t, {
        dB: () => n
      }), function (e) {
        e.MD5 = "md5", e.CRC32 = "crc32", e.CRC32C = "crc32c", e.SHA1 = "sha1", e.SHA256 = "sha256";
      }(n || (n = {}));
    },
    42909(e, t, r) {
      "use strict";

      var n;
      r.d(t, {
        AlgorithmId: () => i.dB,
        EndpointURLScheme: () => s.U,
        FieldPosition: () => o,
        HttpApiKeyAuthLocation: () => n,
        IniSectionType: () => l.I,
        SMITHY_CONTEXT_KEY: () => a.V
      }), function (e) {
        e.HEADER = "header", e.QUERY = "query";
      }(n || (n = {}));
      var o,
        s = r(67857),
        i = r(30338);
      !function (e) {
        e[e.HEADER = 0] = "HEADER", e[e.TRAILER = 1] = "TRAILER";
      }(o || (o = {}));
      var a = r(85264),
        l = r(65835);
    },
    85264(e, t, r) {
      "use strict";

      r.d(t, ["V", 0, "__smithy_context"]);
    },
    65835(e, t, r) {
      "use strict";

      var n;
      r.d(t, {
        I: () => n
      }), function (e) {
        e.PROFILE = "profile", e.SSO_SESSION = "sso-session", e.SERVICES = "services";
      }(n || (n = {}));
    },
    90443(e, t, r) {
      "use strict";

      r.d(t, {
        Q: () => o,
        s: () => s
      });
      var n = r(20181);
      const o = (e, t = 0, r = e.byteLength - t) => {
          if (o = e, !("function" == typeof ArrayBuffer && o instanceof ArrayBuffer || "[object ArrayBuffer]" === Object.prototype.toString.call(o))) throw new TypeError(`The "input" argument must be ArrayBuffer. Received type ${typeof e} (${e})`);
          var o;
          return n.Buffer.from(e, t, r);
        },
        s = (e, t) => {
          if ("string" != typeof e) throw new TypeError(`The "input" argument must be of type string. Received type ${typeof e} (${e})`);
          return t ? n.Buffer.from(e, t) : n.Buffer.from(e);
        };
    },
    2909(e, t, r) {
      "use strict";

      r.d(t, {
        a: () => s,
        n: () => i
      });
      const n = {},
        o = {};
      for (let e = 0; e < 256; e++) {
        let t = e.toString(16).toLowerCase();
        1 === t.length && (t = `0${t}`), n[e] = t, o[t] = e;
      }
      function s(e) {
        if (e.length % 2 != 0) throw new Error("Hex encoded strings must have an even number length");
        const t = new Uint8Array(e.length / 2);
        for (let r = 0; r < e.length; r += 2) {
          const n = e.slice(r, r + 2).toLowerCase();
          if (!(n in o)) throw new Error(`Cannot decode unrecognized sequence ${n} as hexadecimal`);
          t[r / 2] = o[n];
        }
        return t;
      }
      function i(e) {
        let t = "";
        for (let r = 0; r < e.byteLength; r++) t += n[e[r]];
        return t;
      }
    },
    6846(e, t, r) {
      "use strict";

      var n = r(90443);
      r.d(t, ["a", 0, e => {
        const t = (0, n.s)(e, "utf8");
        return new Uint8Array(t.buffer, t.byteOffset, t.byteLength / Uint8Array.BYTES_PER_ELEMENT);
      }]);
    },
    86507(e, t, r) {
      "use strict";

      var n = r(90443);
      r.d(t, ["P", 0, e => {
        if ("string" == typeof e) return e;
        if ("object" != typeof e || "number" != typeof e.byteOffset || "number" != typeof e.byteLength) throw new Error("@smithy/util-utf8: toUtf8 encoder function only accepts string | Uint8Array.");
        return (0, n.Q)(e.buffer, e.byteOffset, e.byteLength).toString("utf8");
      }]);
    },
    63401(e, t) {
      "use strict";

      function r(e, t) {
        return {
          validate: e,
          compare: t
        };
      }
      t.formatNames = t.fastFormats = t.fullFormats = void 0, t.fullFormats = {
        date: r(s, i),
        time: r(l(!0), c),
        "date-time": r(p(!0), h),
        "iso-time": r(l(), u),
        "iso-date-time": r(p(), m),
        duration: /^P(?!$)((\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+S)?)?|(\d+W)?)$/,
        uri: function (e) {
          return f.test(e) && g.test(e);
        },
        "uri-reference": /^(?:[a-z][a-z0-9+\-.]*:)?(?:\/?\/(?:(?:[a-z0-9\-._~!$&'()*+,;=:]|%[0-9a-f]{2})*@)?(?:\[(?:(?:(?:(?:[0-9a-f]{1,4}:){6}|::(?:[0-9a-f]{1,4}:){5}|(?:[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){4}|(?:(?:[0-9a-f]{1,4}:){0,1}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){3}|(?:(?:[0-9a-f]{1,4}:){0,2}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){2}|(?:(?:[0-9a-f]{1,4}:){0,3}[0-9a-f]{1,4})?::[0-9a-f]{1,4}:|(?:(?:[0-9a-f]{1,4}:){0,4}[0-9a-f]{1,4})?::)(?:[0-9a-f]{1,4}:[0-9a-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?))|(?:(?:[0-9a-f]{1,4}:){0,5}[0-9a-f]{1,4})?::[0-9a-f]{1,4}|(?:(?:[0-9a-f]{1,4}:){0,6}[0-9a-f]{1,4})?::)|[Vv][0-9a-f]+\.[a-z0-9\-._~!$&'()*+,;=:]+)\]|(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?)|(?:[a-z0-9\-._~!$&'"()*+,;=]|%[0-9a-f]{2})*)(?::\d*)?(?:\/(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})*)*|\/(?:(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})*)*)?|(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})*)*)?(?:\?(?:[a-z0-9\-._~!$&'"()*+,;=:@/?]|%[0-9a-f]{2})*)?(?:#(?:[a-z0-9\-._~!$&'"()*+,;=:@/?]|%[0-9a-f]{2})*)?$/i,
        "uri-template": /^(?:(?:[^\x00-\x20"'<>%\\^`{|}]|%[0-9a-f]{2})|\{[+#./;?&=,!@|]?(?:[a-z0-9_]|%[0-9a-f]{2})+(?::[1-9][0-9]{0,3}|\*)?(?:,(?:[a-z0-9_]|%[0-9a-f]{2})+(?::[1-9][0-9]{0,3}|\*)?)*\})*$/i,
        url: /^(?:https?|ftp):\/\/(?:\S+(?::\S*)?@)?(?:(?!(?:10|127)(?:\.\d{1,3}){3})(?!(?:169\.254|192\.168)(?:\.\d{1,3}){2})(?!172\.(?:1[6-9]|2\d|3[0-1])(?:\.\d{1,3}){2})(?:[1-9]\d?|1\d\d|2[01]\d|22[0-3])(?:\.(?:1?\d{1,2}|2[0-4]\d|25[0-5])){2}(?:\.(?:[1-9]\d?|1\d\d|2[0-4]\d|25[0-4]))|(?:(?:[a-z0-9\u{00a1}-\u{ffff}]+-)*[a-z0-9\u{00a1}-\u{ffff}]+)(?:\.(?:[a-z0-9\u{00a1}-\u{ffff}]+-)*[a-z0-9\u{00a1}-\u{ffff}]+)*(?:\.(?:[a-z\u{00a1}-\u{ffff}]{2,})))(?::\d{2,5})?(?:\/[^\s]*)?$/iu,
        email: /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/i,
        hostname: /^(?=.{1,253}\.?$)[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[-0-9a-z]{0,61}[0-9a-z])?)*\.?$/i,
        ipv4: /^(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)$/,
        ipv6: /^((([0-9a-f]{1,4}:){7}([0-9a-f]{1,4}|:))|(([0-9a-f]{1,4}:){6}(:[0-9a-f]{1,4}|((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3})|:))|(([0-9a-f]{1,4}:){5}(((:[0-9a-f]{1,4}){1,2})|:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3})|:))|(([0-9a-f]{1,4}:){4}(((:[0-9a-f]{1,4}){1,3})|((:[0-9a-f]{1,4})?:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9a-f]{1,4}:){3}(((:[0-9a-f]{1,4}){1,4})|((:[0-9a-f]{1,4}){0,2}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9a-f]{1,4}:){2}(((:[0-9a-f]{1,4}){1,5})|((:[0-9a-f]{1,4}){0,3}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9a-f]{1,4}:){1}(((:[0-9a-f]{1,4}){1,6})|((:[0-9a-f]{1,4}){0,4}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(:(((:[0-9a-f]{1,4}){1,7})|((:[0-9a-f]{1,4}){0,5}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:)))$/i,
        regex: function (e) {
          if (w.test(e)) return !1;
          try {
            return new RegExp(e), !0;
          } catch (e) {
            return !1;
          }
        },
        uuid: /^(?:urn:uuid:)?[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i,
        "json-pointer": /^(?:\/(?:[^~/]|~0|~1)*)*$/,
        "json-pointer-uri-fragment": /^#(?:\/(?:[a-z0-9_\-.!$&'()*+,;:=@]|%[0-9a-f]{2}|~0|~1)*)*$/i,
        "relative-json-pointer": /^(?:0|[1-9][0-9]*)(?:#|(?:\/(?:[^~/]|~0|~1)*)*)$/,
        byte: function (e) {
          return y.lastIndex = 0, y.test(e);
        },
        int32: {
          type: "number",
          validate: function (e) {
            return Number.isInteger(e) && e <= 2147483647 && e >= -2147483648;
          }
        },
        int64: {
          type: "number",
          validate: function (e) {
            return Number.isInteger(e);
          }
        },
        float: {
          type: "number",
          validate: v
        },
        double: {
          type: "number",
          validate: v
        },
        password: !0,
        binary: !0
      }, t.fastFormats = {
        ...t.fullFormats,
        date: r(/^\d\d\d\d-[0-1]\d-[0-3]\d$/, i),
        time: r(/^(?:[0-2]\d:[0-5]\d:[0-5]\d|23:59:60)(?:\.\d+)?(?:z|[+-]\d\d(?::?\d\d)?)$/i, c),
        "date-time": r(/^\d\d\d\d-[0-1]\d-[0-3]\dt(?:[0-2]\d:[0-5]\d:[0-5]\d|23:59:60)(?:\.\d+)?(?:z|[+-]\d\d(?::?\d\d)?)$/i, h),
        "iso-time": r(/^(?:[0-2]\d:[0-5]\d:[0-5]\d|23:59:60)(?:\.\d+)?(?:z|[+-]\d\d(?::?\d\d)?)?$/i, u),
        "iso-date-time": r(/^\d\d\d\d-[0-1]\d-[0-3]\d[t\s](?:[0-2]\d:[0-5]\d:[0-5]\d|23:59:60)(?:\.\d+)?(?:z|[+-]\d\d(?::?\d\d)?)?$/i, m),
        uri: /^(?:[a-z][a-z0-9+\-.]*:)(?:\/?\/)?[^\s]*$/i,
        "uri-reference": /^(?:(?:[a-z][a-z0-9+\-.]*:)?\/?\/)?(?:[^\\\s#][^\s#]*)?(?:#[^\\\s]*)?$/i,
        email: /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)*$/i
      }, t.formatNames = Object.keys(t.fullFormats);
      const n = /^(\d\d\d\d)-(\d\d)-(\d\d)$/,
        o = [0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
      function s(e) {
        const t = n.exec(e);
        if (!t) return !1;
        const r = +t[1],
          s = +t[2],
          i = +t[3];
        return s >= 1 && s <= 12 && i >= 1 && i <= (2 === s && function (e) {
          return e % 4 == 0 && (e % 100 != 0 || e % 400 == 0);
        }(r) ? 29 : o[s]);
      }
      function i(e, t) {
        if (e && t) return e > t ? 1 : e < t ? -1 : 0;
      }
      const a = /^(\d\d):(\d\d):(\d\d(?:\.\d+)?)(z|([+-])(\d\d)(?::?(\d\d))?)?$/i;
      function l(e) {
        return function (t) {
          const r = a.exec(t);
          if (!r) return !1;
          const n = +r[1],
            o = +r[2],
            s = +r[3],
            i = r[4],
            l = "-" === r[5] ? -1 : 1,
            c = +(r[6] || 0),
            u = +(r[7] || 0);
          if (c > 23 || u > 59 || e && !i) return !1;
          if (n <= 23 && o <= 59 && s < 60) return !0;
          const d = o - u * l,
            p = n - c * l - (d < 0 ? 1 : 0);
          return (23 === p || -1 === p) && (59 === d || -1 === d) && s < 61;
        };
      }
      function c(e, t) {
        if (!e || !t) return;
        const r = new Date("2020-01-01T" + e).valueOf(),
          n = new Date("2020-01-01T" + t).valueOf();
        return r && n ? r - n : void 0;
      }
      function u(e, t) {
        if (!e || !t) return;
        const r = a.exec(e),
          n = a.exec(t);
        return r && n ? (e = r[1] + r[2] + r[3]) > (t = n[1] + n[2] + n[3]) ? 1 : e < t ? -1 : 0 : void 0;
      }
      const d = /t|\s/i;
      function p(e) {
        const t = l(e);
        return function (e) {
          const r = e.split(d);
          return 2 === r.length && s(r[0]) && t(r[1]);
        };
      }
      function h(e, t) {
        if (!e || !t) return;
        const r = new Date(e).valueOf(),
          n = new Date(t).valueOf();
        return r && n ? r - n : void 0;
      }
      function m(e, t) {
        if (!e || !t) return;
        const [r, n] = e.split(d),
          [o, s] = t.split(d),
          a = i(r, o);
        return void 0 !== a ? a || c(n, s) : void 0;
      }
      const f = /\/|:/,
        g = /^(?:[a-z][a-z0-9+\-.]*:)(?:\/?\/(?:(?:[a-z0-9\-._~!$&'()*+,;=:]|%[0-9a-f]{2})*@)?(?:\[(?:(?:(?:(?:[0-9a-f]{1,4}:){6}|::(?:[0-9a-f]{1,4}:){5}|(?:[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){4}|(?:(?:[0-9a-f]{1,4}:){0,1}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){3}|(?:(?:[0-9a-f]{1,4}:){0,2}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){2}|(?:(?:[0-9a-f]{1,4}:){0,3}[0-9a-f]{1,4})?::[0-9a-f]{1,4}:|(?:(?:[0-9a-f]{1,4}:){0,4}[0-9a-f]{1,4})?::)(?:[0-9a-f]{1,4}:[0-9a-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?))|(?:(?:[0-9a-f]{1,4}:){0,5}[0-9a-f]{1,4})?::[0-9a-f]{1,4}|(?:(?:[0-9a-f]{1,4}:){0,6}[0-9a-f]{1,4})?::)|[Vv][0-9a-f]+\.[a-z0-9\-._~!$&'()*+,;=:]+)\]|(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?)|(?:[a-z0-9\-._~!$&'()*+,;=]|%[0-9a-f]{2})*)(?::\d*)?(?:\/(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*|\/(?:(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*)?|(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*)(?:\?(?:[a-z0-9\-._~!$&'()*+,;=:@/?]|%[0-9a-f]{2})*)?(?:#(?:[a-z0-9\-._~!$&'()*+,;=:@/?]|%[0-9a-f]{2})*)?$/i;
      const y = /^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/gm;
      function v() {
        return !0;
      }
      const w = /[^\\]\\Z/;
    },
    90545(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      });
      const n = r(63401),
        o = r(79130),
        s = r(95183),
        i = new s.Name("fullFormats"),
        a = new s.Name("fastFormats"),
        l = (e, t = {
          keywords: !0
        }) => {
          if (Array.isArray(t)) return c(e, t, n.fullFormats, i), e;
          const [r, s] = "fast" === t.mode ? [n.fastFormats, a] : [n.fullFormats, i];
          return c(e, t.formats || n.formatNames, r, s), t.keywords && (0, o.default)(e), e;
        };
      function c(e, t, r, n) {
        var o, i;
        null !== (o = (i = e.opts.code).formats) && void 0 !== o || (i.formats = s._`require("ajv-formats/dist/formats").${n}`);
        for (const n of t) e.addFormat(n, r[n]);
      }
      l.get = (e, t = "full") => {
        const r = ("fast" === t ? n.fastFormats : n.fullFormats)[e];
        if (!r) throw new Error(`Unknown format "${e}"`);
        return r;
      }, e.exports = t = l, Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.default = l;
    },
    79130(e, t, r) {
      "use strict";

      t.A = void 0;
      const n = r(97712),
        o = r(95183),
        s = o.operators,
        i = {
          formatMaximum: {
            okStr: "<=",
            ok: s.LTE,
            fail: s.GT
          },
          formatMinimum: {
            okStr: ">=",
            ok: s.GTE,
            fail: s.LT
          },
          formatExclusiveMaximum: {
            okStr: "<",
            ok: s.LT,
            fail: s.GTE
          },
          formatExclusiveMinimum: {
            okStr: ">",
            ok: s.GT,
            fail: s.LTE
          }
        },
        a = {
          message: ({
            keyword: e,
            schemaCode: t
          }) => o.str`should be ${i[e].okStr} ${t}`,
          params: ({
            keyword: e,
            schemaCode: t
          }) => o._`{comparison: ${i[e].okStr}, limit: ${t}}`
        };
      t.A = {
        keyword: Object.keys(i),
        type: "string",
        schemaType: "string",
        $data: !0,
        error: a,
        code(e) {
          const {
              gen: t,
              data: r,
              schemaCode: s,
              keyword: a,
              it: l
            } = e,
            {
              opts: c,
              self: u
            } = l;
          if (!c.validateFormats) return;
          const d = new n.KeywordCxt(l, u.RULES.all.format.definition, "format");
          function p(e) {
            return o._`${e}.compare(${r}, ${s}) ${i[a].fail} 0`;
          }
          d.$data ? function () {
            const r = t.scopeValue("formats", {
                ref: u.formats,
                code: c.code.formats
              }),
              n = t.const("fmt", o._`${r}[${d.schemaCode}]`);
            e.fail$data((0, o.or)(o._`typeof ${n} != "object"`, o._`${n} instanceof RegExp`, o._`typeof ${n}.compare != "function"`, p(n)));
          }() : function () {
            const r = d.schema,
              n = u.formats[r];
            if (!n || !0 === n) return;
            if ("object" != typeof n || n instanceof RegExp || "function" != typeof n.compare) throw new Error(`"${a}": format "${r}" does not define "compare" function`);
            const s = t.scopeValue("formats", {
              key: r,
              ref: n,
              code: c.code.formats ? o._`${c.code.formats}${(0, o.getProperty)(r)}` : void 0
            });
            e.fail$data(p(s));
          }();
        },
        dependencies: ["format"]
      };
      t.default = e => (e.addKeyword(t.A), e);
    },
    97712(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.MissingRefError = t.ValidationError = t.CodeGen = t.Name = t.nil = t.stringify = t.str = t._ = t.KeywordCxt = t.Ajv = void 0;
      const n = r(44968),
        o = r(90414),
        s = r(93819),
        i = r(88345),
        a = ["/properties"],
        l = "http://json-schema.org/draft-07/schema";
      class c extends n.default {
        _addVocabularies() {
          super._addVocabularies(), o.default.forEach(e => this.addVocabulary(e)), this.opts.discriminator && this.addKeyword(s.default);
        }
        _addDefaultMetaSchema() {
          if (super._addDefaultMetaSchema(), !this.opts.meta) return;
          const e = this.opts.$data ? this.$dataMetaSchema(i, a) : i;
          this.addMetaSchema(e, l, !1), this.refs["http://json-schema.org/schema"] = l;
        }
        defaultMeta() {
          return this.opts.defaultMeta = super.defaultMeta() || (this.getSchema(l) ? l : void 0);
        }
      }
      t.Ajv = c, e.exports = t = c, e.exports.Ajv = c, Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.default = c;
      var u = r(21188);
      Object.defineProperty(t, "KeywordCxt", {
        enumerable: !0,
        get: function () {
          return u.KeywordCxt;
        }
      });
      var d = r(95183);
      Object.defineProperty(t, "_", {
        enumerable: !0,
        get: function () {
          return d._;
        }
      }), Object.defineProperty(t, "str", {
        enumerable: !0,
        get: function () {
          return d.str;
        }
      }), Object.defineProperty(t, "stringify", {
        enumerable: !0,
        get: function () {
          return d.stringify;
        }
      }), Object.defineProperty(t, "nil", {
        enumerable: !0,
        get: function () {
          return d.nil;
        }
      }), Object.defineProperty(t, "Name", {
        enumerable: !0,
        get: function () {
          return d.Name;
        }
      }), Object.defineProperty(t, "CodeGen", {
        enumerable: !0,
        get: function () {
          return d.CodeGen;
        }
      });
      var p = r(98532);
      Object.defineProperty(t, "ValidationError", {
        enumerable: !0,
        get: function () {
          return p.default;
        }
      });
      var h = r(4989);
      Object.defineProperty(t, "MissingRefError", {
        enumerable: !0,
        get: function () {
          return h.default;
        }
      });
    },
    77442(e, t) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.regexpCode = t.getEsmExportName = t.getProperty = t.safeStringify = t.stringify = t.strConcat = t.addCodeArg = t.str = t._ = t.nil = t._Code = t.Name = t.IDENTIFIER = t._CodeOrName = void 0;
      class r {}
      t._CodeOrName = r, t.IDENTIFIER = /^[a-z$_][a-z$_0-9]*$/i;
      class n extends r {
        constructor(e) {
          if (super(), !t.IDENTIFIER.test(e)) throw new Error("CodeGen: name must be a valid identifier");
          this.str = e;
        }
        toString() {
          return this.str;
        }
        emptyStr() {
          return !1;
        }
        get names() {
          return {
            [this.str]: 1
          };
        }
      }
      t.Name = n;
      class o extends r {
        constructor(e) {
          super(), this._items = "string" == typeof e ? [e] : e;
        }
        toString() {
          return this.str;
        }
        emptyStr() {
          if (this._items.length > 1) return !1;
          const e = this._items[0];
          return "" === e || '""' === e;
        }
        get str() {
          var e;
          return null !== (e = this._str) && void 0 !== e ? e : this._str = this._items.reduce((e, t) => `${e}${t}`, "");
        }
        get names() {
          var e;
          return null !== (e = this._names) && void 0 !== e ? e : this._names = this._items.reduce((e, t) => (t instanceof n && (e[t.str] = (e[t.str] || 0) + 1), e), {});
        }
      }
      function s(e, ...t) {
        const r = [e[0]];
        let n = 0;
        for (; n < t.length;) l(r, t[n]), r.push(e[++n]);
        return new o(r);
      }
      t._Code = o, t.nil = new o(""), t._ = s;
      const i = new o("+");
      function a(e, ...t) {
        const r = [u(e[0])];
        let n = 0;
        for (; n < t.length;) r.push(i), l(r, t[n]), r.push(i, u(e[++n]));
        return function (e) {
          let t = 1;
          for (; t < e.length - 1;) {
            if (e[t] === i) {
              const r = c(e[t - 1], e[t + 1]);
              if (void 0 !== r) {
                e.splice(t - 1, 3, r);
                continue;
              }
              e[t++] = "+";
            }
            t++;
          }
        }(r), new o(r);
      }
      function l(e, t) {
        var r;
        t instanceof o ? e.push(...t._items) : t instanceof n ? e.push(t) : e.push("number" == typeof (r = t) || "boolean" == typeof r || null === r ? r : u(Array.isArray(r) ? r.join(",") : r));
      }
      function c(e, t) {
        if ('""' === t) return e;
        if ('""' === e) return t;
        if ("string" == typeof e) {
          if (t instanceof n || '"' !== e[e.length - 1]) return;
          return "string" != typeof t ? `${e.slice(0, -1)}${t}"` : '"' === t[0] ? e.slice(0, -1) + t.slice(1) : void 0;
        }
        return "string" != typeof t || '"' !== t[0] || e instanceof n ? void 0 : `"${e}${t.slice(1)}`;
      }
      function u(e) {
        return JSON.stringify(e).replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
      }
      t.str = a, t.addCodeArg = l, t.strConcat = function (e, t) {
        return t.emptyStr() ? e : e.emptyStr() ? t : a`${e}${t}`;
      }, t.stringify = function (e) {
        return new o(u(e));
      }, t.safeStringify = u, t.getProperty = function (e) {
        return "string" == typeof e && t.IDENTIFIER.test(e) ? new o(`.${e}`) : s`[${e}]`;
      }, t.getEsmExportName = function (e) {
        if ("string" == typeof e && t.IDENTIFIER.test(e)) return new o(`${e}`);
        throw new Error(`CodeGen: invalid export name: ${e}, use explicit $id name mapping`);
      }, t.regexpCode = function (e) {
        return new o(e.toString());
      };
    }