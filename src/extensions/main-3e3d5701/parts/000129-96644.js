96644(e, t, r) {
      "use strict";

      const {
          isUUID: n
        } = r(30021),
        s = /^([\da-z][\d\-a-z]{0,31}):((?:[\w!$'()*+,\-./:;=@]|%[\da-f]{2})+)$/iu,
        o = ["http", "https", "ws", "wss", "urn", "urn:uuid"];
      function i(e) {
        return !0 === e.secure || !1 !== e.secure && !!e.scheme && !(3 !== e.scheme.length || "w" !== e.scheme[0] && "W" !== e.scheme[0] || "s" !== e.scheme[1] && "S" !== e.scheme[1] || "s" !== e.scheme[2] && "S" !== e.scheme[2]);
      }
      function a(e) {
        return e.host || (e.error = e.error || "HTTP URIs must have a host."), e;
      }
      function c(e) {
        const t = "https" === String(e.scheme).toLowerCase();
        return e.port !== (t ? 443 : 80) && "" !== e.port || (e.port = void 0), e.path || (e.path = "/"), e;
      }
      const l = {
          scheme: "http",
          domainHost: !0,
          parse: a,
          serialize: c
        },
        u = {
          scheme: "ws",
          domainHost: !0,
          parse: function (e) {
            return e.secure = i(e), e.resourceName = (e.path || "/") + (e.query ? "?" + e.query : ""), e.path = void 0, e.query = void 0, e;
          },
          serialize: function (e) {
            if (e.port !== (i(e) ? 443 : 80) && "" !== e.port || (e.port = void 0), "boolean" == typeof e.secure && (e.scheme = e.secure ? "wss" : "ws", e.secure = void 0), e.resourceName) {
              const t = e.resourceName.indexOf("?"),
                r = -1 === t ? e.resourceName : e.resourceName.slice(0, t);
              e.path = r && "/" !== r ? r : void 0, e.query = -1 === t ? void 0 : e.resourceName.slice(t + 1), e.resourceName = void 0;
            }
            return e.fragment = void 0, e;
          }
        },
        d = {
          http: l,
          https: {
            scheme: "https",
            domainHost: l.domainHost,
            parse: a,
            serialize: c
          },
          ws: u,
          wss: {
            scheme: "wss",
            domainHost: u.domainHost,
            parse: u.parse,
            serialize: u.serialize
          },
          urn: {
            scheme: "urn",
            parse: function (e, t) {
              if (!e.path) return e.error = "URN can not be parsed", e;
              const r = e.path.match(s);
              if (r && r[0] === e.path) {
                const n = t.scheme || e.scheme || "urn";
                e.nid = r[1].toLowerCase(), e.nss = r[2];
                const s = p(`${n}:${t.nid || e.nid}`);
                e.path = void 0, s && (e = s.parse(e, t));
              } else e.error = e.error || "URN can not be parsed.";
              return e;
            },
            serialize: function (e, t) {
              if (void 0 === e.nid) throw new Error("URN without nid cannot be serialized");
              const r = t.scheme || e.scheme || "urn",
                n = e.nid.toLowerCase(),
                s = p(`${r}:${t.nid || n}`);
              s && (e = s.serialize(e, t));
              const o = e,
                i = e.nss;
              return o.path = `${n || t.nid}:${i}`, t.skipEscape = !0, o;
            },
            skipNormalize: !0
          },
          "urn:uuid": {
            scheme: "urn:uuid",
            parse: function (e, t) {
              const r = e;
              return r.uuid = r.nss, r.nss = void 0, t.tolerant || r.uuid && n(r.uuid) || (r.error = r.error || "UUID is not valid."), r;
            },
            serialize: function (e) {
              const t = e;
              return t.nss = (e.uuid || "").toLowerCase(), t;
            },
            skipNormalize: !0
          }
        };
      function p(e) {
        return e && (d[e] || d[e.toLowerCase()]) || void 0;
      }
      Object.setPrototypeOf(d, null), e.exports = {
        wsIsSecure: i,
        SCHEMES: d,
        isValidSchemeName: function (e) {
          return -1 !== o.indexOf(e);
        },
        getSchemeHandler: p
      };
    },
    30021(e) {
      "use strict";

      const t = RegExp.prototype.test.bind(/^[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}$/iu),
        r = RegExp.prototype.test.bind(/^(?:(?:25[0-5]|2[0-4]\d|1\d{2}|[1-9]\d|\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d{2}|[1-9]\d|\d)$/u),
        n = RegExp.prototype.test.bind(/^\d*$/u),
        s = RegExp.prototype.test.bind(/^[\da-f]{2}$/iu),
        o = RegExp.prototype.test.bind(/^[\da-z\-._~]$/iu),
        i = RegExp.prototype.test.bind(/^[A-Za-z0-9\-._~!$&'()*+,;=:@/]$/u),
        a = RegExp.prototype.test.bind(/^[A-Za-z0-9\-._~!$&'()*+,;=:@/?]$/u),
        c = RegExp.prototype.test.bind(/^[A-Za-z0-9\-._~!$&'()*+,;=:]$/u),
        l = new Array(256);
      {
        const e = "0123456789ABCDEF";
        for (let t = 0; t < 256; t++) l[t] = "%" + e[t >> 4] + e[15 & t];
      }
      function u(e) {
        return e < 2048 ? l[192 | e >> 6] + l[128 | 63 & e] : e < 65536 ? l[224 | e >> 12] + l[128 | e >> 6 & 63] + l[128 | 63 & e] : l[240 | e >> 18] + l[128 | e >> 12 & 63] + l[128 | e >> 6 & 63] + l[128 | 63 & e];
      }
      const d = RegExp.prototype.test.bind(/^[\dA-Fa-f]{1,4}$/),
        p = RegExp.prototype.test.bind(/^[vV][\dA-Fa-f]+\.[A-Za-z\d\-._~!$&'()*+,;=:]+$/),
        m = RegExp.prototype.test.bind(/^[A-Za-z\d\-._~]$/),
        h = RegExp.prototype.test.bind(/[^!"$&'()*+,\-.;=_`a-z{}~]/u);
      function f(e) {
        let t = -1,
          r = 0,
          n = -1,
          s = 0;
        for (let o = 0; o < e.length; o++) "0" === e[o] ? (-1 === n && (n = o), s++, s > r && (r = s, t = n)) : (n = -1, s = 0);
        if (r < 2) return e.join(":");
        return e.slice(0, t).join(":") + "::" + e.slice(t + r).join(":");
      }
      function g(e) {
        const t = "[" === e[0] && "]" === e[e.length - 1];
        if (("[" === e[0] || "]" === e[e.length - 1]) && !t) return {
          host: e,
          isIPV6: !1,
          error: !0
        };
        let n = t ? e.slice(1, -1) : e;
        if (t && p(n)) return n = n.toLowerCase(), {
          host: `[${n}]`,
          escapedHost: n,
          isIPV6: !1,
          isIPVFuture: !0
        };
        if (function (e, t) {
          let r = 0;
          for (let n = 0; n < e.length; n++) e[n] === t && r++;
          return r;
        }(n, ":") < 2) return {
          host: e,
          isIPV6: !1,
          error: t
        };
        let o = "";
        const i = n.indexOf("%");
        if (-1 !== i) {
          const t = "%25" === n.slice(i, i + 3).toLowerCase() ? 3 : 1;
          if (o = n.slice(i + t), !function (e) {
            if (0 === e.length) return !1;
            for (let t = 0; t < e.length; t++) if (!m(e[t])) {
              if (!("%" === e[t] && t + 2 < e.length && s(e.slice(t + 1, t + 3)))) return !1;
              t += 2;
            }
            return !0;
          }(o)) return {
            host: e,
            isIPV6: !1,
            error: !0
          };
          n = n.slice(0, i);
        }
        const a = function (e) {
          const t = e.indexOf("::");
          if (-1 !== t && -1 !== e.indexOf("::", t + 1)) return;
          const n = -1 === t ? e.split(":") : e.slice(0, t).split(":"),
            s = -1 === t ? [] : e.slice(t + 2).split(":");
          -1 !== t && (1 === n.length && "" === n[0] && (n.length = 0), 1 === s.length && "" === s[0] && (s.length = 0));
          const o = n.concat(s);
          let i = 0;
          for (let e = 0; e < o.length; e++) {
            const n = o[e];
            if ("" === n) return;
            if (-1 === n.indexOf(".")) {
              if (!d(n)) return;
              o[e] = parseInt(n, 16).toString(16), i++;
            } else {
              if (e !== o.length - 1 || -1 !== t && 0 === s.length || !r(n)) return;
              i += 2;
            }
          }
          if (-1 === t) {
            if (8 !== i) return;
            return f(o);
          }
          if (i >= 8) return;
          const a = o.slice(0, n.length);
          for (let e = i; e < 8; e++) a.push("0");
          for (let e = n.length; e < o.length; e++) a.push(o[e]);
          return f(a);
        }(n);
        return void 0 === a ? {
          host: e,
          isIPV6: !1,
          error: !0
        } : {
          host: a + (o ? "%" + o : ""),
          escapedHost: a + (o ? "%25" + o : ""),
          isIPV6: !0
        };
      }
      const y = {
          "@": "%40",
          "/": "%2F",
          "?": "%3F",
          "#": "%23",
          ":": "%3A"
        },
        w = /[@/?#:]/g,
        v = /[@/?#]/g;
      function _(e, t) {
        const r = t ? v : w;
        return r.lastIndex = 0, e.replace(r, e => y[e]);
      }
      function b(e, t = !1) {
        if (-1 === e.indexOf("%")) return e;
        let r = "";
        for (let n = 0; n < e.length; n++) {
          if ("%" === e[n] && n + 2 < e.length) {
            const i = e.slice(n + 1, n + 3);
            if (s(i)) {
              const e = i.toUpperCase(),
                s = String.fromCharCode(parseInt(e, 16));
              t && o(s) ? r += s : r += "%" + e, n += 2;
              continue;
            }
          }
          r += e[n];
        }
        return r;
      }
      function S(e, t) {
        let r = "";
        for (let n = 0; n < e.length; n++) {
          const o = e[n];
          if ("%" === o && n + 2 < e.length) {
            const t = e.slice(n + 1, n + 3);
            if (s(t)) {
              r += "%" + t.toUpperCase(), n += 2;
              continue;
            }
          }
          if (t(o)) r += o;else {
            const t = e.charCodeAt(n);
            if (t < 128) r += l[t];else if (t < 55296 || t > 57343) r += u(t);else if (t <= 56319 && n + 1 < e.length) {
              const s = e.charCodeAt(n + 1);
              s >= 56320 && s <= 57343 ? (r += u(65536 + (t - 55296 << 10) + (s - 56320)), n++) : r += u(65533);
            } else r += u(65533);
          }
        }
        return r;
      }
      function k(e) {
        return S(e, c);
      }
      function x(e) {
        return e >= 48 && e <= 57 || e >= 65 && e <= 90 || e >= 97 && e <= 122 || 42 === e || 43 === e || 45 === e || 46 === e || 47 === e || 64 === e || 95 === e;
      }
      e.exports = {
        nonSimpleDomain: h,
        recomposeAuthority: function (e) {
          const t = [];
          if (void 0 !== e.userinfo && (t.push(k(e.userinfo)), t.push("@")), void 0 !== e.host) {
            let n = e.host;
            if (!r(n)) {
              let e = g(n);
              !0 !== e.isIPV6 && !0 !== e.isIPVFuture && (n = b(n, !0), e = g(n)), n = !0 === e.isIPV6 || !0 === e.isIPVFuture ? `[${e.escapedHost}]` : _(n, !1);
            }
            t.push(n);
          }
          if ("number" == typeof e.port || "string" == typeof e.port) {
            const r = String(e.port);
            if (!n(r)) throw new TypeError("URI port is malformed.");
            t.push(":"), t.push(r);
          }
          return t.length ? t.join("") : void 0;
        },
        reescapeHostDelimiters: _,
        normalizePercentEncoding: b,
        normalizePathEncoding: function (e) {
          let t = "";
          for (let r = 0; r < e.length; r++) {
            const n = e[r];
            if ("%" === n && r + 2 < e.length) {
              const n = e.slice(r + 1, r + 3);
              if (s(n)) {
                const e = n.toUpperCase(),
                  s = String.fromCharCode(parseInt(e, 16));
                "." !== s && o(s) ? t += s : t += "%" + e, r += 2;
                continue;
              }
            }
            if (i(n)) t += n;else {
              const s = e.charCodeAt(r);
              if (s < 128) t += x(s) ? n : l[s];else if (s < 55296 || s > 57343) t += u(s);else if (s <= 56319 && r + 1 < e.length) {
                const n = e.charCodeAt(r + 1);
                n >= 56320 && n <= 57343 ? (t += u(65536 + (s - 55296 << 10) + (n - 56320)), r++) : t += u(65533);
              } else t += u(65533);
            }
          }
          return t;
        },
        serializePathEncoding: function (e, t = !1) {
          let r = "",
            n = t && "/" !== e[0];
          for (let t = 0; t < e.length; t++) {
            const o = e[t];
            if ("%" === o && t + 2 < e.length) {
              const n = e.slice(t + 1, t + 3);
              if (s(n)) {
                r += "%" + n.toUpperCase(), t += 2;
                continue;
              }
            }
            if ("/" === o && (n = !1), !i(o) || ":" === o && n) {
              const n = e.charCodeAt(t);
              if (n < 128) r += l[n];else if (n < 55296 || n > 57343) r += u(n);else if (n <= 56319 && t + 1 < e.length) {
                const s = e.charCodeAt(t + 1);
                s >= 56320 && s <= 57343 ? (r += u(65536 + (n - 55296 << 10) + (s - 56320)), t++) : r += u(65533);
              } else r += u(65533);
            } else r += o;
          }
          return r;
        },
        normalizeQueryFragmentEncoding: function (e) {
          let t = "";
          for (let r = 0; r < e.length; r++) {
            const n = e[r];
            if ("%" === n && r + 2 < e.length) {
              const n = e.slice(r + 1, r + 3);
              if (s(n)) {
                const e = n.toUpperCase(),
                  s = String.fromCharCode(parseInt(e, 16));
                o(s) ? t += s : t += "%" + e, r += 2;
                continue;
              }
            }
            if (a(n)) t += n;else {
              const s = e.charCodeAt(r);
              if (s < 128) t += x(s) ? n : l[s];else if (s < 55296 || s > 57343) t += u(s);else if (s <= 56319 && r + 1 < e.length) {
                const n = e.charCodeAt(r + 1);
                n >= 56320 && n <= 57343 ? (t += u(65536 + (s - 55296 << 10) + (n - 56320)), r++) : t += u(65533);
              } else t += u(65533);
            }
          }
          return t;
        },
        encodeUserinfo: k,
        encodeQuery: function (e) {
          return S(e, a);
        },
        encodeFragment: function (e) {
          return S(e, a);
        },
        escapePreservingEscapes: function (e) {
          let t = "";
          for (let r = 0; r < e.length; r++) {
            if ("%" === e[r] && r + 2 < e.length) {
              const n = e.slice(r + 1, r + 3);
              if (s(n)) {
                t += "%" + n.toUpperCase(), r += 2;
                continue;
              }
            }
            t += escape(e[r]);
          }
          return t;
        },
        removeDotSegments: function (e) {
          let t = e;
          const r = [];
          let n = -1,
            s = 0;
          for (; s = t.length;) {
            if (1 === s) {
              if ("." === t) break;
              if ("/" === t) {
                r.push("/");
                break;
              }
              r.push(t);
              break;
            }
            if (2 === s) {
              if ("." === t[0]) {
                if ("." === t[1]) break;
                if ("/" === t[1]) {
                  t = t.slice(2);
                  continue;
                }
              } else if ("/" === t[0] && ("." === t[1] || "/" === t[1])) {
                r.push("/");
                break;
              }
            } else if (3 === s && "/.." === t) {
              0 !== r.length && r.pop(), r.push("/");
              break;
            }
            if ("." === t[0]) {
              if ("." === t[1]) {
                if ("/" === t[2]) {
                  t = t.slice(3);
                  continue;
                }
              } else if ("/" === t[1]) {
                t = t.slice(2);
                continue;
              }
            } else if ("/" === t[0] && "." === t[1]) {
              if ("/" === t[2]) {
                t = t.slice(2);
                continue;
              }
              if ("." === t[2] && "/" === t[3]) {
                t = t.slice(3), 0 !== r.length && r.pop();
                continue;
              }
            }
            if (-1 === (n = t.indexOf("/", 1))) {
              r.push(t);
              break;
            }
            r.push(t.slice(0, n)), t = t.slice(n);
          }
          return r.join("");
        },
        isIPv4: r,
        isUUID: t,
        normalizeIPv6: g,
        stringArrayToHexStripped: function (e) {
          let t = "",
            r = 0,
            n = 0;
          for (n = 0; n < e.length; n++) if (r = e[n].charCodeAt(0), 48 !== r) {
            if (!(r >= 48 && r <= 57 || r >= 65 && r <= 70 || r >= 97 && r <= 102)) return "";
            t += e[n];
            break;
          }
          for (n += 1; n < e.length; n++) {
            if (r = e[n].charCodeAt(0), !(r >= 48 && r <= 57 || r >= 65 && r <= 70 || r >= 97 && r <= 102)) return "";
            t += e[n];
          }
          return t;
        }
      };
    },
    34230(e) {
      e.exports = {
        nanoid: (e = 21) => {
          let t = "",
            r = 0 | e;
          for (; r-- > 0;) t += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict"[64 * Math.random() | 0];
          return t;
        },
        customAlphabet: (e, t = 21) => (r = t) => {
          let n = "",
            s = 0 | r;
          for (; s-- > 0;) n += e[Math.random() * e.length | 0];
          return n;
        }
      };
    },
    98106(e, t, r) {
      "use strict";

      var n;
      r.d(t, {
        C: () => n
      }), function (e) {
        e[e.Canceled = 1] = "Canceled", e[e.Unknown = 2] = "Unknown", e[e.InvalidArgument = 3] = "InvalidArgument", e[e.DeadlineExceeded = 4] = "DeadlineExceeded", e[e.NotFound = 5] = "NotFound", e[e.AlreadyExists = 6] = "AlreadyExists", e[e.PermissionDenied = 7] = "PermissionDenied", e[e.ResourceExhausted = 8] = "ResourceExhausted", e[e.FailedPrecondition = 9] = "FailedPrecondition", e[e.Aborted = 10] = "Aborted", e[e.OutOfRange = 11] = "OutOfRange", e[e.Unimplemented = 12] = "Unimplemented", e[e.Internal = 13] = "Internal", e[e.Unavailable = 14] = "Unavailable", e[e.DataLoss = 15] = "DataLoss", e[e.Unauthenticated = 16] = "Unauthenticated";
      }(n || (n = {}));
    },
    5218(e, t, r) {
      "use strict";

      r.d(t, {
        T: () => o
      });
      var n = r(98106);
      function s(e) {
        const t = n.C[e];
        return "string" != typeof t ? e.toString() : t[0].toLowerCase() + t.substring(1).replace(/[A-Z]/g, e => "_" + e.toLowerCase());
      }
      class o extends Error {
        constructor(e, t = n.C.Unknown, r, o, i) {
          super(function (e, t) {
            return e.length ? `[${s(t)}] ${e}` : `[${s(t)}]`;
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
    61667(e, t, r) {
      "use strict";

      r.d(t, {
        UU: () => h
      });
      var n = r(13342);
      var s = r(5218),
        o = r(98106),
        i = function (e) {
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
        a = function (e) {
          return this instanceof a ? (this.v = e, this) : new a(e);
        },
        c = function (e, t, r) {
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
                o.push([e, t, r, n]) > 1 || c(e, t);
              }));
            }, t && (n[e] = t(n[e])));
          }
          function c(e, t) {
            try {
              (r = s[e](t)).value instanceof a ? Promise.resolve(r.value.v).then(l, u) : d(o[0][2], r);
            } catch (e) {
              d(o[0][3], e);
            }
            var r;
          }
          function l(e) {
            c("next", e);
          }
          function u(e) {
            c("throw", e);
          }
          function d(e, t) {
            e(t), o.shift(), o.length && c(o[0][0], o[0][1]);
          }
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
                value: a(e[n](t)),
                done: !1
              } : s ? s(t) : t;
            } : s;
          }
        };
      var u = function (e) {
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
        d = function (e) {
          return this instanceof d ? (this.v = e, this) : new d(e);
        },
        p = function (e) {
          var t, r;
          return t = {}, n("next"), n("throw", (function (e) {
            throw e;
          })), n("return"), t[Symbol.iterator] = function () {
            return this;
          }, t;
          function n(n, s) {
            t[n] = e[n] ? function (t) {
              return (r = !r) ? {
                value: d(e[n](t)),
                done: !1
              } : s ? s(t) : t;
            } : s;
          }
        },
        m = function (e, t, r) {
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
              (r = s[e](t)).value instanceof d ? Promise.resolve(r.value.v).then(c, l) : u(o[0][2], r);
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
      function h(e, t) {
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
                  return f(e.stream(t, r, null == s ? void 0 : s.signal, null == s ? void 0 : s.timeoutMs, null == s ? void 0 : s.headers, function (e) {
                    return c(this, arguments, (function* () {
                      yield a(yield* l(i(e)));
                    }));
                  }([n]), null == s ? void 0 : s.contextValues), s);
                };
              }(t, e, r);
            case n.MethodKind.ClientStreaming:
              return function (e, t, r) {
                return async function (n, i) {
                  var a, c, l, d, p, m;
                  const h = await e.stream(t, r, null == i ? void 0 : i.signal, null == i ? void 0 : i.timeoutMs, null == i ? void 0 : i.headers, n, null == i ? void 0 : i.contextValues);
                  let f;
                  null === (p = null == i ? void 0 : i.onHeader) || void 0 === p || p.call(i, h.header);
                  let g = 0;
                  try {
                    for (var y, w = !0, v = u(h.message); !(a = (y = await v.next()).done); w = !0) {
                      d = y.value, w = !1;
                      f = d, g++;
                    }
                  } catch (e) {
                    c = {
                      error: e
                    };
                  } finally {
                    try {
                      w || a || !(l = v.return) || (await l.call(v));
                    } finally {
                      if (c) throw c.error;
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
                  return f(e.stream(t, r, null == s ? void 0 : s.signal, null == s ? void 0 : s.timeoutMs, null == s ? void 0 : s.headers, n, null == s ? void 0 : s.contextValues), s);
                };
              }(t, e, r);
            default:
              return null;
          }
        });
      }
      function f(e, t) {
        const r = function () {
          return m(this, arguments, (function* () {
            var r, n;
            const s = yield d(e);
            null === (r = null == t ? void 0 : t.onHeader) || void 0 === r || r.call(t, s.header), yield d(yield* p(u(s.message))), null === (n = null == t ? void 0 : t.onTrailer) || void 0 === n || n.call(t, s.trailer);
          }));
        }()[Symbol.asyncIterator]();
        return {
          [Symbol.asyncIterator]: () => ({
            next: () => r.next()
          })
        };
      }
    }