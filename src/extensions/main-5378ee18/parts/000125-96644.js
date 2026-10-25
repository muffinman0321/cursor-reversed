96644(e, t, r) {
      "use strict";

      const {
          isUUID: n
        } = r(30021),
        o = /^([\da-z][\d\-a-z]{0,31}):((?:[\w!$'()*+,\-./:;=@]|%[\da-f]{2})+)$/iu,
        s = ["http", "https", "ws", "wss", "urn", "urn:uuid"];
      function i(e) {
        return !0 === e.secure || !1 !== e.secure && !!e.scheme && !(3 !== e.scheme.length || "w" !== e.scheme[0] && "W" !== e.scheme[0] || "s" !== e.scheme[1] && "S" !== e.scheme[1] || "s" !== e.scheme[2] && "S" !== e.scheme[2]);
      }
      function a(e) {
        return e.host || (e.error = e.error || "HTTP URIs must have a host."), e;
      }
      function l(e) {
        const t = "https" === String(e.scheme).toLowerCase();
        return e.port !== (t ? 443 : 80) && "" !== e.port || (e.port = void 0), e.path || (e.path = "/"), e;
      }
      const c = {
          scheme: "http",
          domainHost: !0,
          parse: a,
          serialize: l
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
          http: c,
          https: {
            scheme: "https",
            domainHost: c.domainHost,
            parse: a,
            serialize: l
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
              const r = e.path.match(o);
              if (r && r[0] === e.path) {
                const n = t.scheme || e.scheme || "urn";
                e.nid = r[1].toLowerCase(), e.nss = r[2];
                const o = p(`${n}:${t.nid || e.nid}`);
                e.path = void 0, o && (e = o.parse(e, t));
              } else e.error = e.error || "URN can not be parsed.";
              return e;
            },
            serialize: function (e, t) {
              if (void 0 === e.nid) throw new Error("URN without nid cannot be serialized");
              const r = t.scheme || e.scheme || "urn",
                n = e.nid.toLowerCase(),
                o = p(`${r}:${t.nid || n}`);
              o && (e = o.serialize(e, t));
              const s = e,
                i = e.nss;
              return s.path = `${n || t.nid}:${i}`, t.skipEscape = !0, s;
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
          return -1 !== s.indexOf(e);
        },
        getSchemeHandler: p
      };
    },
    30021(e) {
      "use strict";

      const t = RegExp.prototype.test.bind(/^[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}$/iu),
        r = RegExp.prototype.test.bind(/^(?:(?:25[0-5]|2[0-4]\d|1\d{2}|[1-9]\d|\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d{2}|[1-9]\d|\d)$/u),
        n = RegExp.prototype.test.bind(/^\d*$/u),
        o = RegExp.prototype.test.bind(/^[\da-f]{2}$/iu),
        s = RegExp.prototype.test.bind(/^[\da-z\-._~]$/iu),
        i = RegExp.prototype.test.bind(/^[A-Za-z0-9\-._~!$&'()*+,;=:@/]$/u),
        a = RegExp.prototype.test.bind(/^[A-Za-z0-9\-._~!$&'()*+,;=:@/?]$/u),
        l = RegExp.prototype.test.bind(/^[A-Za-z0-9\-._~!$&'()*+,;=:]$/u),
        c = new Array(256);
      {
        const e = "0123456789ABCDEF";
        for (let t = 0; t < 256; t++) c[t] = "%" + e[t >> 4] + e[15 & t];
      }
      function u(e) {
        return e < 2048 ? c[192 | e >> 6] + c[128 | 63 & e] : e < 65536 ? c[224 | e >> 12] + c[128 | e >> 6 & 63] + c[128 | 63 & e] : c[240 | e >> 18] + c[128 | e >> 12 & 63] + c[128 | e >> 6 & 63] + c[128 | 63 & e];
      }
      const d = RegExp.prototype.test.bind(/^[\dA-Fa-f]{1,4}$/),
        p = RegExp.prototype.test.bind(/^[vV][\dA-Fa-f]+\.[A-Za-z\d\-._~!$&'()*+,;=:]+$/),
        h = RegExp.prototype.test.bind(/^[A-Za-z\d\-._~]$/),
        m = RegExp.prototype.test.bind(/[^!"$&'()*+,\-.;=_`a-z{}~]/u);
      function f(e) {
        let t = -1,
          r = 0,
          n = -1,
          o = 0;
        for (let s = 0; s < e.length; s++) "0" === e[s] ? (-1 === n && (n = s), o++, o > r && (r = o, t = n)) : (n = -1, o = 0);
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
        let s = "";
        const i = n.indexOf("%");
        if (-1 !== i) {
          const t = "%25" === n.slice(i, i + 3).toLowerCase() ? 3 : 1;
          if (s = n.slice(i + t), !function (e) {
            if (0 === e.length) return !1;
            for (let t = 0; t < e.length; t++) if (!h(e[t])) {
              if (!("%" === e[t] && t + 2 < e.length && o(e.slice(t + 1, t + 3)))) return !1;
              t += 2;
            }
            return !0;
          }(s)) return {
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
            o = -1 === t ? [] : e.slice(t + 2).split(":");
          -1 !== t && (1 === n.length && "" === n[0] && (n.length = 0), 1 === o.length && "" === o[0] && (o.length = 0));
          const s = n.concat(o);
          let i = 0;
          for (let e = 0; e < s.length; e++) {
            const n = s[e];
            if ("" === n) return;
            if (-1 === n.indexOf(".")) {
              if (!d(n)) return;
              s[e] = parseInt(n, 16).toString(16), i++;
            } else {
              if (e !== s.length - 1 || -1 !== t && 0 === o.length || !r(n)) return;
              i += 2;
            }
          }
          if (-1 === t) {
            if (8 !== i) return;
            return f(s);
          }
          if (i >= 8) return;
          const a = s.slice(0, n.length);
          for (let e = i; e < 8; e++) a.push("0");
          for (let e = n.length; e < s.length; e++) a.push(s[e]);
          return f(a);
        }(n);
        return void 0 === a ? {
          host: e,
          isIPV6: !1,
          error: !0
        } : {
          host: a + (s ? "%" + s : ""),
          escapedHost: a + (s ? "%25" + s : ""),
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
        v = /[@/?#:]/g,
        w = /[@/?#]/g;
      function b(e, t) {
        const r = t ? w : v;
        return r.lastIndex = 0, e.replace(r, e => y[e]);
      }
      function _(e, t = !1) {
        if (-1 === e.indexOf("%")) return e;
        let r = "";
        for (let n = 0; n < e.length; n++) {
          if ("%" === e[n] && n + 2 < e.length) {
            const i = e.slice(n + 1, n + 3);
            if (o(i)) {
              const e = i.toUpperCase(),
                o = String.fromCharCode(parseInt(e, 16));
              t && s(o) ? r += o : r += "%" + e, n += 2;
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
          const s = e[n];
          if ("%" === s && n + 2 < e.length) {
            const t = e.slice(n + 1, n + 3);
            if (o(t)) {
              r += "%" + t.toUpperCase(), n += 2;
              continue;
            }
          }
          if (t(s)) r += s;else {
            const t = e.charCodeAt(n);
            if (t < 128) r += c[t];else if (t < 55296 || t > 57343) r += u(t);else if (t <= 56319 && n + 1 < e.length) {
              const o = e.charCodeAt(n + 1);
              o >= 56320 && o <= 57343 ? (r += u(65536 + (t - 55296 << 10) + (o - 56320)), n++) : r += u(65533);
            } else r += u(65533);
          }
        }
        return r;
      }
      function x(e) {
        return S(e, l);
      }
      function k(e) {
        return e >= 48 && e <= 57 || e >= 65 && e <= 90 || e >= 97 && e <= 122 || 42 === e || 43 === e || 45 === e || 46 === e || 47 === e || 64 === e || 95 === e;
      }
      e.exports = {
        nonSimpleDomain: m,
        recomposeAuthority: function (e) {
          const t = [];
          if (void 0 !== e.userinfo && (t.push(x(e.userinfo)), t.push("@")), void 0 !== e.host) {
            let n = e.host;
            if (!r(n)) {
              let e = g(n);
              !0 !== e.isIPV6 && !0 !== e.isIPVFuture && (n = _(n, !0), e = g(n)), n = !0 === e.isIPV6 || !0 === e.isIPVFuture ? `[${e.escapedHost}]` : b(n, !1);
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
        reescapeHostDelimiters: b,
        normalizePercentEncoding: _,
        normalizePathEncoding: function (e) {
          let t = "";
          for (let r = 0; r < e.length; r++) {
            const n = e[r];
            if ("%" === n && r + 2 < e.length) {
              const n = e.slice(r + 1, r + 3);
              if (o(n)) {
                const e = n.toUpperCase(),
                  o = String.fromCharCode(parseInt(e, 16));
                "." !== o && s(o) ? t += o : t += "%" + e, r += 2;
                continue;
              }
            }
            if (i(n)) t += n;else {
              const o = e.charCodeAt(r);
              if (o < 128) t += k(o) ? n : c[o];else if (o < 55296 || o > 57343) t += u(o);else if (o <= 56319 && r + 1 < e.length) {
                const n = e.charCodeAt(r + 1);
                n >= 56320 && n <= 57343 ? (t += u(65536 + (o - 55296 << 10) + (n - 56320)), r++) : t += u(65533);
              } else t += u(65533);
            }
          }
          return t;
        },
        serializePathEncoding: function (e, t = !1) {
          let r = "",
            n = t && "/" !== e[0];
          for (let t = 0; t < e.length; t++) {
            const s = e[t];
            if ("%" === s && t + 2 < e.length) {
              const n = e.slice(t + 1, t + 3);
              if (o(n)) {
                r += "%" + n.toUpperCase(), t += 2;
                continue;
              }
            }
            if ("/" === s && (n = !1), !i(s) || ":" === s && n) {
              const n = e.charCodeAt(t);
              if (n < 128) r += c[n];else if (n < 55296 || n > 57343) r += u(n);else if (n <= 56319 && t + 1 < e.length) {
                const o = e.charCodeAt(t + 1);
                o >= 56320 && o <= 57343 ? (r += u(65536 + (n - 55296 << 10) + (o - 56320)), t++) : r += u(65533);
              } else r += u(65533);
            } else r += s;
          }
          return r;
        },
        normalizeQueryFragmentEncoding: function (e) {
          let t = "";
          for (let r = 0; r < e.length; r++) {
            const n = e[r];
            if ("%" === n && r + 2 < e.length) {
              const n = e.slice(r + 1, r + 3);
              if (o(n)) {
                const e = n.toUpperCase(),
                  o = String.fromCharCode(parseInt(e, 16));
                s(o) ? t += o : t += "%" + e, r += 2;
                continue;
              }
            }
            if (a(n)) t += n;else {
              const o = e.charCodeAt(r);
              if (o < 128) t += k(o) ? n : c[o];else if (o < 55296 || o > 57343) t += u(o);else if (o <= 56319 && r + 1 < e.length) {
                const n = e.charCodeAt(r + 1);
                n >= 56320 && n <= 57343 ? (t += u(65536 + (o - 55296 << 10) + (n - 56320)), r++) : t += u(65533);
              } else t += u(65533);
            }
          }
          return t;
        },
        encodeUserinfo: x,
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
              if (o(n)) {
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
            o = 0;
          for (; o = t.length;) {
            if (1 === o) {
              if ("." === t) break;
              if ("/" === t) {
                r.push("/");
                break;
              }
              r.push(t);
              break;
            }
            if (2 === o) {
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
            } else if (3 === o && "/.." === t) {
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
            o = 0 | r;
          for (; o-- > 0;) n += e[Math.random() * e.length | 0];
          return n;
        }
      };
    }